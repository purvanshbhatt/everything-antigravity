'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { loadToolkits, checkToolkits, planToolkit, MAX_CORE_SERVERS } = require('../../scripts/lib/toolkit');

const ROOT = path.join(__dirname, '..', '..');
const EAG = path.join(ROOT, 'bin', 'eag.js');
const tmp = (p) => fs.mkdtempSync(path.join(os.tmpdir(), p));

function run(args, home) {
  const res = spawnSync(process.execPath, [EAG, ...args, '--home', home], {
    encoding: 'utf8', timeout: 30000,
    env: { ...process.env, EAG_HOME: path.join(home, '.gemini', 'eag'), EAG_NO_AGY: '1', ANTIGRAVITY_LS_ADDRESS: '', ANTIGRAVITY_CSRF_TOKEN: '' },
  });
  return { code: res.status, out: res.stdout, err: res.stderr };
}

const catalog = {
  servers: {
    alpha: { description: 'A', official: true, config: { command: 'npx', args: ['-y', 'alpha'] } },
    beta: { description: 'B', official: false, requiresSecret: 'BETA_KEY', config: { url: 'https://example.com/mcp' } },
    gamma: { description: 'C', official: true, config: { command: 'npx', args: ['-y', 'gamma'] } },
    delta: { description: 'D', official: true, config: { command: 'npx', args: ['-y', 'delta'] } },
  },
};
const good = {
  title: 'Demo', for: 'people who demo',
  mcp: [{ id: 'alpha', tier: 'core', why: 'x' }, { id: 'beta', tier: 'optional', why: 'y' }],
  plugins: [{ name: 'some-plugin', marketplace: 'antigravity-plugins-official', why: 'z' }],
  skills: ['skill-one'],
  apps: [{ name: 'Alpha App', why: 'the server drives it', url: 'https://example.com/download', usedBy: 'alpha' }],
};

test('the shipped toolkits reference real servers and skills and stay small', () => {
  const { toolkits, catalog: shipped, skills } = loadToolkits(ROOT);
  assert.deepEqual(checkToolkits(toolkits, shipped, skills), []);
  assert.ok(Object.keys(toolkits).length >= 10, `only ${Object.keys(toolkits).length} toolkits`);
});

test('checkToolkits catches every way a toolkit can mislead', () => {
  const bad = {
    'Bad Id': good,
    ghost: { ...good, mcp: [{ id: 'nope', tier: 'core', why: 'x' }], apps: [] },
    greedy: { ...good, mcp: ['alpha', 'beta', 'gamma', 'delta'].map((id) => ({ id, tier: 'core', why: 'x' })), apps: [] },
    skillless: { ...good, skills: ['missing-skill'] },
    shopping: { ...good, apps: [{ name: 'Loose App', why: 'nice to have', url: 'https://example.com', usedBy: 'not-in-toolkit' }] },
    insecure: { ...good, apps: [{ name: 'App', why: 'x', url: 'http://example.com', usedBy: 'alpha' }] },
    clinic: { ...good, noServers: true, notice: 'Keep patient data out.' },
  };
  const errors = checkToolkits(bad, catalog, ['skill-one']);
  const has = (re) => assert.ok(errors.some((e) => re.test(e)), `expected ${re}\n${errors.join('\n')}`);
  has(/Bad Id: id must be kebab-case/);
  has(/ghost: MCP server "nope" is not in the catalog/);
  has(new RegExp(`greedy: 4 core MCP servers \\(max ${MAX_CORE_SERVERS}\\)`));
  has(/skillless: skill "missing-skill" does not exist/);
  has(/shopping: app "Loose App" must name a server or skill in this toolkit that uses it/);
  has(/insecure: app "App" needs an https download page/);
  has(/clinic: is marked noServers but lists MCP servers/);
  assert.deepEqual(checkToolkits({ fine: good }, catalog, ['skill-one']), []);
});

test('planToolkit lists one step per item and says who does it', () => {
  const plan = planToolkit(good, catalog, { alpha: {} });
  const alpha = plan.mcp.find((s) => s.id === 'alpha');
  const beta = plan.mcp.find((s) => s.id === 'beta');
  assert.equal(alpha.already, true);
  assert.equal(beta.already, false);
  assert.equal(beta.command, 'eag mcp add beta');
  assert.equal(beta.needsSecret, 'BETA_KEY');
  assert.equal(beta.official, false);
  assert.equal(beta.tier, 'optional');
  assert.equal(plan.plugins[0].who, 'you');
  assert.equal(plan.apps[0].who, 'you');
  assert.deepEqual(plan.skills, ['skill-one']);
});

test('eag toolkit list and plan change nothing on disk', () => {
  const home = tmp('eag-tk-');
  const list = run(['toolkit', 'list'], home);
  assert.equal(list.code, 0, list.err);
  assert.match(list.out, /game-dev/);
  const plan = run(['toolkit', 'plan', 'game-dev', '--json'], home);
  assert.equal(plan.code, 0, plan.err);
  const j = JSON.parse(plan.out);
  assert.equal(j.id, 'game-dev');
  assert.ok(j.mcp.length >= 1 && j.skills.length >= 1);
  assert.ok(j.mcp.every((s) => s.command === `eag mcp add ${s.id}`));
  assert.equal(fs.existsSync(path.join(home, '.gemini', 'config', 'mcp_config.json')), false, 'plan must not write MCP config');
  const unknown = run(['toolkit', 'plan', 'no-such-field'], home);
  assert.notEqual(unknown.code, 0);
});

test('eag mcp remove previews first, then removes with a backup', () => {
  const home = tmp('eag-tk-');
  const file = path.join(home, '.gemini', 'config', 'mcp_config.json');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify({ mcpServers: { keep: { command: 'a' }, drop: { command: 'b' } } }));
  const preview = run(['mcp', 'remove', 'drop'], home);
  assert.equal(preview.code, 0, preview.err);
  assert.ok(JSON.parse(fs.readFileSync(file, 'utf8')).mcpServers.drop, 'preview must not remove');
  const done = run(['mcp', 'remove', 'drop', '--yes'], home);
  assert.equal(done.code, 0, done.err);
  assert.deepEqual(Object.keys(JSON.parse(fs.readFileSync(file, 'utf8')).mcpServers), ['keep']);
  assert.ok(fs.readdirSync(path.join(home, '.gemini', 'eag', 'backups')).some((f) => f.startsWith('mcp_config.')), 'backup written');
  assert.notEqual(run(['mcp', 'remove', 'never-there', '--yes'], home).code, 0);
});
