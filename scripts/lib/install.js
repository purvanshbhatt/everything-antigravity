'use strict';
/**
 * One-stop installer for Antigravity (native plugin), Gemini CLI (extension),
 * Claude Code (hooks), Cursor (hooks + skill mirror), and Codex (skill mirror).
 *
 * Safety properties (covered by tests/js/install.test.js):
 *  - only removes symlinks/junctions whose target is an everything-antigravity checkout;
 *    never deletes a link target or a real directory it does not own;
 *  - refuses to overwrite a foreign plugin/extension with the same directory name;
 *  - backs up previous EAG copies and hook config files before replacing/merging;
 *  - `--dry-run` performs no writes;
 *  - records everything it created in install-state.json so uninstall is exact.
 */
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const REPO_ROOT = path.resolve(__dirname, '..', '..');
const NAME = 'everything-antigravity';

const ANTIGRAVITY_PAYLOAD = ['plugin.json', 'hooks.json', 'README.md', 'LICENSE', 'assets', 'skills', 'agents', 'rules', 'scripts/hooks', 'scripts/lib', 'bin/eag.js', 'security.js', 'mcp-configs'];
const GEMINI_PAYLOAD = ['gemini-extension.json', 'README.md', 'LICENSE', 'skills', 'rules', 'hooks/hooks.json', 'scripts/hooks', 'scripts/lib', 'bin/eag.js', 'security.js', 'mcp-configs'];
const HOOK_BUNDLE_PAYLOAD = ['scripts/hooks', 'scripts/lib', 'bin/eag.js', 'security.js', 'plugin.json'];
const SKIP = new Set(['node_modules', '__pycache__', '.DS_Store', '.git', 'Thumbs.db']);

// Where v1 left symlinks/junctions, per harness. Only the harnesses being installed are cleaned.
const V1_LINK_DIRS = {
  antigravity: ['.gemini/config/skills', '.gemini/antigravity/skills', '.gemini/config/rules', '.gemini/config/plugins', '.agents/skills', '.agents/rules', '.agents/workflows'],
  cursor: ['.cursor/skills'],
};

const VALID_TARGETS = ['antigravity', 'gemini', 'claude', 'cursor', 'codex'];
const MIRRORS = { cursor: '.cursor/skills', codex: '.codex/skills' };
const MARKER = '.eag-managed';
const EAG_HOOK_TAG = 'eag-hooks';

function which(cmd) {
  const exts = process.platform === 'win32' ? (process.env.PATHEXT || '.EXE;.CMD;.BAT').split(';') : [''];
  for (const dir of (process.env.PATH || '').split(path.delimiter)) {
    for (const ext of exts) {
      const p = path.join(dir, cmd + ext.toLowerCase());
      const q = path.join(dir, cmd + ext);
      if (dir && fs.existsSync(p)) return p;
      if (dir && fs.existsSync(q)) return q;
    }
  }
  return null;
}

function findAgy(home) {
  if (process.env.EAG_NO_AGY) return null;
  const local = path.join(home, '.gemini', 'bin', process.platform === 'win32' ? 'agy.exe' : 'agy');
  return fs.existsSync(local) ? local : which('agy');
}

function isLink(p) {
  try {
    return fs.lstatSync(p).isSymbolicLink();
  } catch {
    return false;
  }
}

function linkTarget(p) {
  try {
    return path.resolve(path.dirname(p), fs.readlinkSync(p));
  } catch {
    return '';
  }
}

function removeLink(p) {
  try {
    fs.unlinkSync(p);
  } catch {
    fs.rmdirSync(p);
  }
}

function readName(manifest) {
  try {
    return JSON.parse(fs.readFileSync(manifest, 'utf8')).name || null;
  } catch {
    return null;
  }
}

function stamp() {
  return new Date().toISOString().replace(/[:.]/g, '-');
}

function quoteCmd(p) {
  return `"${String(p).replace(/"/g, '\\"')}"`;
}

function isEagCommand(cmd) {
  return typeof cmd === 'string' && cmd.includes(EAG_HOOK_TAG) && /run\.js/.test(cmd);
}

/** Find v1-style links (into any everything-antigravity checkout) in the given targets' folders. */
function findV1Links(home, targets = ['antigravity']) {
  const found = [];
  const groups = new Set(targets.map((t) => (t === 'gemini' ? 'antigravity' : t)));
  const dirs = [...groups].flatMap((g) => V1_LINK_DIRS[g] || []);
  for (const rel of dirs) {
    const dir = path.join(home, ...rel.split('/'));
    let entries = [];
    try {
      entries = fs.readdirSync(dir);
    } catch {
      continue;
    }
    for (const e of entries) {
      const p = path.join(dir, e);
      if (!isLink(p)) continue;
      const t = linkTarget(p);
      if (/everything-antigravity/i.test(t) && path.resolve(t) !== REPO_ROOT) found.push({ path: p, target: t });
    }
  }
  return found;
}

function copyPayload(items, src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const rel of items) {
    const from = path.join(src, ...rel.split('/'));
    if (!fs.existsSync(from)) continue;
    const to = path.join(dest, ...rel.split('/'));
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.cpSync(from, to, { recursive: true, dereference: true, filter: (s) => !SKIP.has(path.basename(s)) && !s.endsWith('.pyc') });
  }
}

/** Remove entries in `dst` that do not exist in `src` (recursively). */
function pruneExtraneous(src, dst) {
  for (const entry of fs.readdirSync(dst, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dst, entry.name);
    if (!fs.existsSync(s)) {
      fs.rmSync(d, { recursive: true, force: true });
    } else if (entry.isDirectory() !== fs.statSync(s).isDirectory()) {
      fs.rmSync(d, { recursive: true, force: true });
    } else if (entry.isDirectory()) {
      pruneExtraneous(s, d);
    }
  }
}

/**
 * Install a payload into `dest`. Updates in place when `dest` already exists so
 * running processes on Windows do not fail rename/delete with EBUSY.
 */
function installPayload(items, dest, writeMarker = false) {
  const staging = fs.mkdtempSync(path.join(os.tmpdir(), 'eag-stage-'));
  try {
    copyPayload(items, REPO_ROOT, staging);
    if (writeMarker) fs.writeFileSync(path.join(staging, MARKER), `${NAME}\n`);
    if (fs.existsSync(dest) && !isLink(dest)) {
      pruneExtraneous(staging, dest);
      fs.cpSync(staging, dest, { recursive: true, force: true });
    } else {
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.cpSync(staging, dest, { recursive: true });
    }
  } finally {
    fs.rmSync(staging, { recursive: true, force: true });
  }
}

function defaultTargets(home) {
  const t = ['antigravity'];
  if (fs.existsSync(path.join(home, '.gemini', 'extensions')) || (!process.env.EAG_NO_AGY && which('gemini'))) t.push('gemini');
  return t;
}

/** Build Claude Code settings.json hook entries pointing to the installed hook runner. */
function buildClaudeHooks(runnerPath, mode) {
  const modeFlag = mode === 'enforce' ? ' --mode enforce' : '';
  const cmd = (ev) => `node ${quoteCmd(runnerPath)} ${ev} --harness claude${modeFlag}`;
  const tools = 'Bash|Write|Edit|MultiEdit|NotebookEdit|Read|mcp__.*';
  return {
    SessionStart: [{ matcher: '*', hooks: [{ type: 'command', command: cmd('session-start'), timeout: 10 }] }],
    PreToolUse: [{ matcher: tools, hooks: [{ type: 'command', command: cmd('pre-tool'), timeout: 10 }] }],
    PostToolUse: [{ matcher: tools, hooks: [{ type: 'command', command: cmd('post-tool'), timeout: 20 }] }],
    Stop: [{ matcher: '*', hooks: [{ type: 'command', command: cmd('stop'), timeout: 15 }] }],
    SessionEnd: [{ matcher: '*', hooks: [{ type: 'command', command: cmd('session-end'), timeout: 15 }] }],
  };
}

/** Merge or strip EAG hooks in Claude Code's settings.json without touching user hooks. */
function mergeClaudeSettings(settingsPath, runnerPath, mode, eagHome) {
  let current = {};
  if (fs.existsSync(settingsPath)) {
    const raw = fs.readFileSync(settingsPath, 'utf8');
    current = JSON.parse(raw || '{}');
    const backup = path.join(eagHome, 'backups', stamp(), 'claude-settings.json');
    fs.mkdirSync(path.dirname(backup), { recursive: true });
    fs.writeFileSync(backup, raw);
  }
  const hooks = current.hooks && typeof current.hooks === 'object' ? { ...current.hooks } : {};
  const generated = buildClaudeHooks(runnerPath, mode);
  for (const [ev, entries] of Object.entries(generated)) {
    const existing = Array.isArray(hooks[ev]) ? hooks[ev] : [];
    const kept = existing.filter((entry) => {
      if (!entry || !Array.isArray(entry.hooks)) return true;
      const nonEag = entry.hooks.filter((h) => !isEagCommand(h && h.command));
      return nonEag.length > 0;
    }).map((entry) => ({
      ...entry,
      hooks: Array.isArray(entry.hooks) ? entry.hooks.filter((h) => !isEagCommand(h && h.command)) : entry.hooks,
    }));
    hooks[ev] = [...kept, ...entries];
  }
  fs.mkdirSync(path.dirname(settingsPath), { recursive: true });
  fs.writeFileSync(settingsPath, `${JSON.stringify({ ...current, hooks }, null, 2)}\n`);
}

function stripClaudeSettings(settingsPath) {
  if (!fs.existsSync(settingsPath)) return;
  let current;
  try { current = JSON.parse(fs.readFileSync(settingsPath, 'utf8') || '{}'); } catch { return; }
  if (!current.hooks || typeof current.hooks !== 'object') return;
  const hooks = {};
  for (const [ev, list] of Object.entries(current.hooks)) {
    if (!Array.isArray(list)) { hooks[ev] = list; continue; }
    const kept = list.map((entry) => {
      if (!entry || !Array.isArray(entry.hooks)) return entry;
      const nonEag = entry.hooks.filter((h) => !isEagCommand(h && h.command));
      return nonEag.length ? { ...entry, hooks: nonEag } : null;
    }).filter(Boolean);
    if (kept.length) hooks[ev] = kept;
  }
  const next = { ...current };
  if (Object.keys(hooks).length) next.hooks = hooks;
  else delete next.hooks;
  fs.writeFileSync(settingsPath, `${JSON.stringify(next, null, 2)}\n`);
}

/** Build Cursor v1 hooks.json hook entries pointing to the installed hook runner. */
function buildCursorHooks(runnerPath, mode) {
  const modeFlag = mode === 'enforce' ? ' --mode enforce' : '';
  const cmd = (ev) => `node ${quoteCmd(runnerPath)} ${ev} --harness cursor${modeFlag}`;
  const failClosed = mode === 'enforce';
  return {
    beforeShellExecution: [{ command: cmd('pre-tool'), timeout: 10, failClosed }],
    beforeMCPExecution: [{ command: cmd('pre-tool'), timeout: 10, failClosed }],
    beforeReadFile: [{ command: cmd('pre-tool'), timeout: 10, failClosed }],
    afterShellExecution: [{ command: cmd('post-tool'), timeout: 20 }],
    afterFileEdit: [{ command: cmd('post-tool'), timeout: 20 }],
    afterMCPExecution: [{ command: cmd('post-tool'), timeout: 20 }],
    stop: [{ command: cmd('stop'), timeout: 15 }],
  };
}

function mergeCursorHooks(hooksPath, runnerPath, mode, eagHome) {
  let current = { version: 1, hooks: {} };
  if (fs.existsSync(hooksPath)) {
    const raw = fs.readFileSync(hooksPath, 'utf8');
    current = JSON.parse(raw || '{}');
    const backup = path.join(eagHome, 'backups', stamp(), 'cursor-hooks.json');
    fs.mkdirSync(path.dirname(backup), { recursive: true });
    fs.writeFileSync(backup, raw);
  }
  const hooks = current.hooks && typeof current.hooks === 'object' ? { ...current.hooks } : {};
  const generated = buildCursorHooks(runnerPath, mode);
  for (const [ev, entries] of Object.entries(generated)) {
    const existing = Array.isArray(hooks[ev]) ? hooks[ev] : [];
    const kept = existing.filter((h) => !isEagCommand(h && h.command));
    hooks[ev] = [...kept, ...entries];
  }
  fs.mkdirSync(path.dirname(hooksPath), { recursive: true });
  fs.writeFileSync(hooksPath, `${JSON.stringify({ ...current, version: current.version || 1, hooks }, null, 2)}\n`);
}

function stripCursorHooks(hooksPath) {
  if (!fs.existsSync(hooksPath)) return;
  let current;
  try { current = JSON.parse(fs.readFileSync(hooksPath, 'utf8') || '{}'); } catch { return; }
  if (!current.hooks || typeof current.hooks !== 'object') return;
  const hooks = {};
  for (const [ev, list] of Object.entries(current.hooks)) {
    if (!Array.isArray(list)) { hooks[ev] = list; continue; }
    const kept = list.filter((h) => !isEagCommand(h && h.command));
    if (kept.length) hooks[ev] = kept;
  }
  fs.writeFileSync(hooksPath, `${JSON.stringify({ ...current, version: current.version || 1, hooks }, null, 2)}\n`);
}

/** Ownership-checked destination preparation. Returns actions or throws. */
function planDest(dest, manifestName, opts, actions) {
  if (isLink(dest)) {
    const t = linkTarget(dest);
    if (!/everything-antigravity/i.test(t) && !opts.force) throw new Error(`${dest} is a link to ${t}, which is not Everything Antigravity. Re-run with --force to replace it.`);
    actions.push({ type: 'remove-link', path: dest, detail: `previous link → ${t}` });
  } else if (fs.existsSync(dest)) {
    const owner = readName(path.join(dest, manifestName));
    if (owner !== NAME && !opts.force) throw new Error(`${dest} exists and belongs to "${owner || 'unknown'}". Refusing to overwrite; move it or re-run with --force.`);
    actions.push({ type: 'backup', path: dest, detail: path.join(opts.eagHome, 'backups', stamp(), path.basename(dest)) });
  }
}

/**
 * Compute the install plan.
 * @returns {{actions: object[], targets: string[], agy: string|null}}
 */
function plan(opts) {
  const { home } = opts;
  const targets = opts.targets && opts.targets.length ? opts.targets : defaultTargets(home);
  const unknown = targets.filter((t) => !VALID_TARGETS.includes(t));
  if (unknown.length) throw new Error(`Unknown target(s): ${unknown.join(', ')}. Use ${VALID_TARGETS.join(', ')}.`);
  const actions = [];
  const agDest = path.join(home, '.gemini', 'config', 'plugins', NAME);
  const v1Paths = new Set();
  for (const l of findV1Links(home, targets)) {
    if (path.resolve(l.path) === path.resolve(agDest) && targets.includes('antigravity')) continue;
    actions.push({ type: 'remove-link', path: l.path, detail: `v1 link → ${l.target}` });
    v1Paths.add(path.resolve(l.path));
  }
  if (targets.includes('antigravity')) {
    if (path.resolve(agDest) !== REPO_ROOT) {
      planDest(agDest, 'plugin.json', opts, actions);
      actions.push(opts.link
        ? { type: 'link', path: agDest, detail: REPO_ROOT, target: 'antigravity' }
        : { type: 'copy', path: agDest, detail: 'Antigravity plugin', items: ANTIGRAVITY_PAYLOAD, target: 'antigravity' });
    }
  }
  if (targets.includes('gemini')) {
    const gDest = path.join(home, '.gemini', 'extensions', NAME);
    planDest(gDest, 'gemini-extension.json', opts, actions);
    actions.push(opts.link
      ? { type: 'link', path: gDest, detail: REPO_ROOT, target: 'gemini' }
      : { type: 'copy', path: gDest, detail: 'Gemini CLI extension', items: GEMINI_PAYLOAD, target: 'gemini' });
  }
  if (targets.includes('claude')) {
    const cDest = path.join(home, '.claude', EAG_HOOK_TAG);
    actions.push({ type: 'hook-bundle', path: cDest, detail: 'Claude Code hooks bundle', items: HOOK_BUNDLE_PAYLOAD, target: 'claude' });
    actions.push({ type: 'claude-settings', path: path.join(home, '.claude', 'settings.json'), detail: 'merge EAG hooks', runner: path.join(cDest, 'scripts', 'hooks', 'run.js'), target: 'claude' });
  }
  if (targets.includes('cursor')) {
    const cuDest = path.join(home, '.cursor', EAG_HOOK_TAG);
    actions.push({ type: 'hook-bundle', path: cuDest, detail: 'Cursor hooks bundle', items: HOOK_BUNDLE_PAYLOAD, target: 'cursor' });
    actions.push({ type: 'cursor-hooks', path: path.join(home, '.cursor', 'hooks.json'), detail: 'merge EAG hooks (v1)', runner: path.join(cuDest, 'scripts', 'hooks', 'run.js'), target: 'cursor' });
  }
  for (const [t, rel] of Object.entries(MIRRORS)) {
    if (!targets.includes(t)) continue;
    const base = path.join(home, ...rel.split('/'));
    for (const skill of fs.readdirSync(path.join(REPO_ROOT, 'skills'))) {
      const dest = path.join(base, skill);
      if (fs.existsSync(dest) && !fs.existsSync(path.join(dest, MARKER)) && !v1Paths.has(path.resolve(dest))) {
        actions.push({ type: 'skip', path: dest, detail: 'a skill with this name already exists and is not managed by EAG' });
        continue;
      }
      actions.push({ type: 'mirror', path: dest, detail: `${t} skill`, skill, target: t });
    }
  }
  return { actions, targets, agy: findAgy(home) };
}

function smokeTest(pluginDir, eagHome, harness = 'antigravity') {
  const run = path.join(pluginDir, 'scripts', 'hooks', 'run.js');
  const tmpAudit = path.join(os.tmpdir(), `eag-smoke-audit-${process.pid}-${Date.now()}.jsonl`);
  const call = (payload) => spawnSync(process.execPath, [run, 'pre-tool', '--harness', harness], {
    input: JSON.stringify(payload),
    encoding: 'utf8',
    timeout: 15000,
    env: { ...process.env, EAG_HOME: eagHome, EAG_HOOK_PROFILE: '', EAG_MODE: 'advisory', EAG_AUDIT_LOG: tmpAudit },
  });
  try {
    const base = { conversationId: 'eag-smoke', workspacePaths: [os.tmpdir()], cwd: os.tmpdir() };
    const bad = call({ ...base, toolCall: { name: 'run_command', args: { CommandLine: 'rm -rf /' } } });
    const good = call({ ...base, toolCall: { name: 'run_command', args: { CommandLine: 'echo ok' } } });
    let deny = false;
    try { deny = JSON.parse(bad.stdout).decision === 'deny'; } catch { deny = false; }
    return { pass: bad.status === 0 && good.status === 0 && deny && good.stdout.trim() === '', detail: { badOut: bad.stdout, goodOut: good.stdout, stderr: bad.stderr + good.stderr } };
  } finally {
    try { fs.rmSync(tmpAudit, { force: true }); } catch { /* ignore */ }
    try { fs.rmSync(`${tmpAudit}.lock`, { force: true }); } catch { /* ignore */ }
  }
}

/**
 * Execute the plan.
 * @param {object} opts {home, eagHome, targets, link, dryRun, force, profile, mode, log}
 */
function install(opts) {
  const log = opts.log || console.log;
  const p = plan(opts);
  const cfgFile = path.join(opts.eagHome, 'config.json');
  let prevCfg = {};
  try { prevCfg = JSON.parse(fs.readFileSync(cfgFile, 'utf8')); } catch { prevCfg = {}; }
  const mode = opts.mode || prevCfg.mode || 'advisory';
  const profile = opts.profile || prevCfg.profile || 'standard';

  log(`Everything Antigravity installer · targets: ${p.targets.join(', ')} · mode: ${mode}${opts.link ? ' · link (development)' : ''}`);
  for (const a of p.actions) log(`  ${a.type.padEnd(15)} ${a.path}${a.detail ? `  (${a.detail})` : ''}`);
  if (opts.dryRun) {
    log('Dry run: no changes made.');
    return { ...p, mode, profile, dryRun: true };
  }

  const state = {
    name: NAME,
    version: readVersion(),
    installedAt: new Date().toISOString(),
    source: REPO_ROOT,
    targets: {},
    removedLinks: [],
    mirrors: [],
    hookConfigs: [],
  };

  for (const a of p.actions) {
    if (a.type === 'remove-link') {
      removeLink(a.path);
      state.removedLinks.push(a.path);
    } else if (a.type === 'backup') {
      fs.mkdirSync(path.dirname(a.detail), { recursive: true });
      fs.cpSync(a.path, a.detail, { recursive: true });
    } else if (a.type === 'copy') {
      installPayload(a.items, a.path);
      state.targets[a.target] = { path: a.path, mode: 'copy' };
    } else if (a.type === 'link') {
      if (fs.existsSync(a.path) && !isLink(a.path)) fs.rmSync(a.path, { recursive: true, force: true });
      fs.mkdirSync(path.dirname(a.path), { recursive: true });
      fs.symlinkSync(REPO_ROOT, a.path, process.platform === 'win32' ? 'junction' : 'dir');
      state.targets[a.target] = { path: a.path, mode: 'link' };
    } else if (a.type === 'hook-bundle') {
      installPayload(a.items, a.path, true);
      if (a.target === 'claude') state.targets.claude = { path: a.path, mode: 'hooks' };
      else state.hookBundles = [...(state.hookBundles || []), a.path];
    } else if (a.type === 'claude-settings') {
      mergeClaudeSettings(a.path, a.runner, mode, opts.eagHome);
      state.hookConfigs.push({ target: 'claude', path: a.path });
    } else if (a.type === 'cursor-hooks') {
      mergeCursorHooks(a.path, a.runner, mode, opts.eagHome);
      state.hookConfigs.push({ target: 'cursor', path: a.path });
    } else if (a.type === 'mirror') {
      if (fs.existsSync(a.path)) fs.rmSync(a.path, { recursive: true, force: true });
      fs.cpSync(path.join(REPO_ROOT, 'skills', a.skill), a.path, { recursive: true });
      fs.writeFileSync(path.join(a.path, MARKER), `${NAME}\n`);
      state.mirrors.push(a.path);
      state.targets[a.target] = { path: path.dirname(a.path), mode: 'mirror' };
    }
  }

  const cfg = { ...prevCfg, profile, mode };
  fs.mkdirSync(opts.eagHome, { recursive: true });
  fs.writeFileSync(cfgFile, `${JSON.stringify(cfg, null, 2)}\n`);
  fs.writeFileSync(path.join(opts.eagHome, 'install-state.json'), `${JSON.stringify(state, null, 2)}\n`);

  const pluginDir = (state.targets.antigravity || state.targets.gemini || state.targets.claude || {}).path;
  let smoke = null;
  if (pluginDir) {
    smoke = smokeTest(pluginDir, opts.eagHome);
    log(`Hook smoke test: ${smoke.pass ? 'pass' : 'FAIL'}${smoke.pass ? '' : ` ${JSON.stringify(smoke.detail)}`}`);
  }
  if (p.agy && state.targets.antigravity) {
    const v = spawnSync(p.agy, ['plugin', 'validate', state.targets.antigravity.path], { encoding: 'utf8', timeout: 60000 });
    const summary = (v.stdout || '').split('\n').filter((l) => /skills \d+|✔|✗|⚠|Error/.test(l)).join('\n');
    log(`agy plugin validate:\n${summary || (v.stderr || '').trim()}`);
  }
  log(`Profile: ${cfg.profile} · Mode: ${cfg.mode} (change with: eag profile set <...> | eag mode set <advisory|enforce>)`);
  log(state.targets.antigravity ? 'Done. Antigravity loads the plugin on its next turn; open Customizations to review or toggle it.' : 'Done.');
  return { ...p, state, smoke };
}

function uninstall(opts) {
  const log = opts.log || console.log;
  const stateFile = path.join(opts.eagHome, 'install-state.json');
  let state;
  try {
    state = JSON.parse(fs.readFileSync(stateFile, 'utf8'));
  } catch {
    throw new Error(`No install record at ${stateFile}; nothing to uninstall.`);
  }
  const removals = [];
  for (const [target, t] of Object.entries(state.targets || {})) {
    if (t.mode === 'mirror') continue;
    removals.push({ target, path: t.path, link: t.mode === 'link', mode: t.mode });
  }
  for (const b of state.hookBundles || []) removals.push({ target: 'hook-bundle', path: b });
  for (const m of state.mirrors || []) removals.push({ target: 'mirror', path: m });
  for (const r of removals) log(`  remove ${r.path}`);
  for (const hc of state.hookConfigs || []) log(`  strip  ${hc.path} (${hc.target} EAG hooks)`);
  if (opts.dryRun) {
    log('Dry run: no changes made.');
    return removals;
  }
  for (const r of removals) {
    if (!fs.existsSync(r.path) && !isLink(r.path)) continue;
    if (isLink(r.path)) {
      removeLink(r.path);
      continue;
    }
    const isMarker = r.target === 'mirror' || r.target === 'hook-bundle' || r.mode === 'hooks';
    const manifest = r.target === 'gemini' ? 'gemini-extension.json' : isMarker ? MARKER : 'plugin.json';
    const owned = isMarker ? fs.existsSync(path.join(r.path, MARKER)) : readName(path.join(r.path, manifest)) === NAME;
    if (!owned) {
      log(`  skipped ${r.path} (no longer owned by Everything Antigravity)`);
      continue;
    }
    fs.rmSync(r.path, { recursive: true, force: true });
  }
  for (const hc of state.hookConfigs || []) {
    if (hc.target === 'claude') stripClaudeSettings(hc.path);
    else if (hc.target === 'cursor') stripCursorHooks(hc.path);
  }
  fs.rmSync(stateFile, { force: true });
  if (opts.purge) {
    fs.rmSync(opts.eagHome, { recursive: true, force: true });
    log('Purged learned data (sessions, instincts, audit log, config).');
  } else {
    log(`Kept learned data & audit log in ${opts.eagHome} (use --purge to delete it).`);
  }
  return removals;
}

function readVersion(root = REPO_ROOT) {
  for (const f of ['plugin.json', 'gemini-extension.json', 'package.json']) {
    try {
      const v = JSON.parse(fs.readFileSync(path.join(root, f), 'utf8')).version;
      if (v) return v;
    } catch { /* try next */ }
  }
  return '0.0.0';
}

module.exports = {
  REPO_ROOT,
  NAME,
  VALID_TARGETS,
  ANTIGRAVITY_PAYLOAD,
  GEMINI_PAYLOAD,
  HOOK_BUNDLE_PAYLOAD,
  buildClaudeHooks,
  buildCursorHooks,
  plan,
  install,
  uninstall,
  findV1Links,
  findAgy,
  which,
  smokeTest,
  readVersion,
  isLink,
};
