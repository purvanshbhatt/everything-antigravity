'use strict';
/**
 * Cordon MCP security scanner: inspects `.mcp.json`, `mcp_config.json`,
 * `claude_desktop_config.json`, `.cursor/mcp.json`, and `catalog.json` for
 * supply-chain risks, credential leaks, legacy HTTP+SSE transports, and the
 * MCP 2026-07-28 Dynamic Client Registration (DCR) deprecation (earliest
 * removal: 2027-07-28, migrate to Client ID Metadata Documents / CIMD).
 *
 * Pure functions, zero dependencies, Node.js 18+.
 */
const fs = require('node:fs');
const path = require('node:path');
const { classifyCommand, scanSecrets } = require('./shield');

const SEVERITY_RANK = Object.freeze({ info: 0, low: 1, medium: 2, high: 3, critical: 4 });

/** Normative MCP 2026-07-28 deprecations checked by Cordon. */
const MCP_DEPRECATIONS = Object.freeze([
  {
    id: 'mcp-dcr-deprecated',
    feature: 'Dynamic Client Registration (RFC 7591)',
    deprecatedIn: '2026-07-28',
    earliestRemoval: '2027-07-28',
    replacement: 'Client ID Metadata Documents (CIMD)',
    ref: 'https://modelcontextprotocol.io/specification/2026-07-28/deprecated',
  },
  {
    id: 'mcp-sse-deprecated',
    feature: 'HTTP+SSE transport',
    deprecatedIn: '2025-03-26',
    earliestRemoval: 'SEP-2596 schedule',
    replacement: 'Streamable HTTP transport',
    ref: 'https://modelcontextprotocol.io/specification/2026-07-28/deprecated',
  },
  {
    id: 'mcp-deprecated-roots',
    feature: 'Roots (SEP-2577)',
    deprecatedIn: '2026-07-28',
    earliestRemoval: '2027-07-28',
    replacement: 'Pass directories/files via tool parameters, resource URIs, or server config',
    ref: 'https://modelcontextprotocol.io/specification/2026-07-28/deprecated',
  },
  {
    id: 'mcp-deprecated-sampling',
    feature: 'Sampling (SEP-2577)',
    deprecatedIn: '2026-07-28',
    earliestRemoval: '2027-07-28',
    replacement: 'Integrate directly with LLM provider APIs',
    ref: 'https://modelcontextprotocol.io/specification/2026-07-28/deprecated',
  },
  {
    id: 'mcp-deprecated-logging',
    feature: 'Logging (SEP-2577)',
    deprecatedIn: '2026-07-28',
    earliestRemoval: '2027-07-28',
    replacement: 'Log to stderr (stdio) or OpenTelemetry',
    ref: 'https://modelcontextprotocol.io/specification/2026-07-28/deprecated',
  },
]);

const MCP_FILE_NAMES = new Set([
  '.mcp.json',
  'mcp.json',
  'mcp_config.json',
  'claude_desktop_config.json',
]);

const SKIP_DIRS = new Set(['node_modules', '.git', 'dist', 'build', 'coverage', '.next', '.venv', '__pycache__']);
const SHELL_BIN = /^(?:\/(?:usr\/)?bin\/)?(sh|bash|zsh|dash|ksh|cmd(?:\.exe)?|powershell(?:\.exe)?|pwsh(?:\.exe)?)$/i;
const BROAD_PATH = /^(?:\/|\/\*|~\/?|~\/\*|\$HOME\/?|\$\{HOME\}\/?|\/etc(?:\/|$)|\/root(?:\/|$)|[a-z]:\\?|\S*\.ssh(?:\/|\\|$)|\S*\.aws(?:\/|\\|$)|\/var\/run\/docker\.sock)$/i;
const LOOPBACK_HOST = /^(localhost|127\.0\.0\.1|\[::1\]|::1)$/i;

function isUnpinnedPackage(command, args) {
  const bin = path.basename(String(command || '')).toLowerCase();
  if (!['npx', 'npx.cmd', 'uvx', 'uvx.exe', 'bunx', 'pnpx'].includes(bin)) return null;
  const list = Array.isArray(args) ? args.map(String) : [];
  for (const arg of list) {
    if (!arg || arg.startsWith('-')) continue;
    // Ignore local file paths and URLs that are not registry packages.
    if (arg.startsWith('.') || arg.startsWith('/') || /^file:/i.test(arg)) return null;
    if (/@latest$/i.test(arg)) return { pkg: arg, reason: 'uses mutable @latest tag' };
    // Scoped npm package: @scope/pkg@1.2.3 is pinned; @scope/pkg is unpinned.
    if (arg.startsWith('@')) {
      const rest = arg.slice(1);
      if (!rest.includes('@')) return { pkg: arg, reason: 'unpinned package version (no @version)' };
      return null;
    }
    // PyPI / npm package: pkg==1.2.3, pkg@1.2.3, pkg@sha256:... are pinned.
    if (/@[^/]+$/.test(arg) || /==\S+/.test(arg)) return null;
    return { pkg: arg, reason: 'unpinned package version' };
  }
  return null;
}

function collectStrings(obj, out = [], keyPath = '') {
  if (obj == null) return out;
  if (typeof obj === 'string') {
    out.push({ keyPath, value: obj });
  } else if (Array.isArray(obj)) {
    obj.forEach((v, i) => collectStrings(v, out, `${keyPath}[${i}]`));
  } else if (typeof obj === 'object') {
    for (const [k, v] of Object.entries(obj)) {
      collectStrings(v, out, keyPath ? `${keyPath}.${k}` : k);
    }
  }
  return out;
}

/** Extract { name, config } entries from standard MCP config shapes. */
function extractServers(parsed) {
  if (!parsed || typeof parsed !== 'object') return [];
  if (parsed.mcpServers && typeof parsed.mcpServers === 'object' && !Array.isArray(parsed.mcpServers)) {
    return Object.entries(parsed.mcpServers).map(([name, config]) => ({ name, config }));
  }
  if (parsed.servers && typeof parsed.servers === 'object' && !Array.isArray(parsed.servers)) {
    return Object.entries(parsed.servers).map(([name, entry]) => ({
      name,
      // Support both VS Code `.vscode/mcp.json` (`servers[name] = { type, url }`)
      // and EAG's `mcp-configs/catalog.json` (`servers[name] = { config: { ... } }`).
      config: entry && typeof entry === 'object' && entry.config && typeof entry.config === 'object' ? entry.config : entry,
    }));
  }
  return [];
}

function hasDcrSignal(obj) {
  const keys = collectStrings(obj);
  const hits = [];
  const walk = (node, p) => {
    if (!node || typeof node !== 'object' || Array.isArray(node)) return;
    for (const [k, v] of Object.entries(node)) {
      const next = p ? `${p}.${k}` : k;
      const kl = k.toLowerCase();
      if ((kl === 'registration_endpoint' || kl === 'registrationendpoint') && typeof v === 'string' && v.trim()) {
        hits.push(`${next} (RFC 7591 registration_endpoint)`);
      } else if ((kl === 'dynamic_client_registration' || kl === 'dynamicclientregistration' || kl === 'dcr') && v === true) {
        hits.push(`${next}=true`);
      } else if ((kl === 'client_registration' || kl === 'clientregistration') && typeof v === 'string' && /dynamic|dcr|rfc[-_ ]?7591/i.test(v)) {
        hits.push(`${next}="${v}"`);
      } else if (v && typeof v === 'object') {
        walk(v, next);
      }
    }
  };
  walk(obj, '');
  if (!hits.length) {
    for (const { keyPath, value } of keys) {
      if (/\bregistration_endpoint\b|\b--dcr\b|\bdynamic[_-]?client[_-]?registration\b/i.test(value)) {
        hits.push(`${keyPath} references DCR`);
      }
    }
  }
  return hits;
}

function checkCapabilities(serverName, cfg, add) {
  const caps = cfg.capabilities || (cfg.oauth && cfg.oauth.capabilities);
  if (caps && typeof caps === 'object') {
    if (caps.roots !== undefined) {
      add({
        id: 'mcp-deprecated-roots',
        severity: 'low',
        server: serverName,
        message: 'Declares deprecated MCP Roots capability (SEP-2577, earliest removal 2027-07-28).',
        fix: 'Pass directories or files via tool parameters, resource URIs, or server config.',
      });
    }
    if (caps.sampling !== undefined) {
      add({
        id: 'mcp-deprecated-sampling',
        severity: 'low',
        server: serverName,
        message: 'Declares deprecated MCP Sampling capability (SEP-2577, earliest removal 2027-07-28).',
        fix: 'Integrate directly with LLM provider APIs.',
      });
    }
    if (caps.logging !== undefined) {
      add({
        id: 'mcp-deprecated-logging',
        severity: 'low',
        server: serverName,
        message: 'Declares deprecated MCP Logging capability (SEP-2577, earliest removal 2027-07-28).',
        fix: 'Log to stderr for stdio servers or emit OpenTelemetry telemetry.',
      });
    }
  }
  for (const { keyPath, value } of collectStrings(cfg)) {
    if (/includeContext$/i.test(keyPath) && (value === 'thisServer' || value === 'allServers')) {
      add({
        id: 'mcp-deprecated-sampling',
        severity: 'medium',
        server: serverName,
        message: `Uses deprecated includeContext="${value}" (SEP-2596, follows Sampling removal on 2027-07-28).`,
        fix: 'Omit includeContext or set it to "none".',
      });
    }
  }
}

/**
 * Scan a parsed MCP config object (or raw JSON string).
 * @param {string|object} input
 * @param {{file?: string}} [opts]
 * @returns {{file: string, servers: number, findings: object[], summary: Record<string, number>}}
 */
function scanMcpConfig(input, opts = {}) {
  const file = opts.file || '<inline>';
  const findings = [];
  const add = (f) => findings.push({ file, ...f });

  let parsed = input;
  const rawText = typeof input === 'string' ? input : JSON.stringify(input, null, 2);
  if (typeof input === 'string') {
    try {
      parsed = JSON.parse(input);
    } catch (err) {
      add({ id: 'mcp-invalid-json', severity: 'high', server: null, message: `Invalid JSON: ${err.message}`, fix: 'Fix JSON syntax before deploying this MCP config.' });
      return finalize(file, 0, findings);
    }
  }

  // Top-level OAuth / DCR metadata check (e.g. authorization server or gateway config).
  const servers = extractServers(parsed);
  if (!servers.length && parsed && typeof parsed === 'object') {
    const topDcr = hasDcrSignal(parsed);
    if (topDcr.length) {
      add({
        id: 'mcp-dcr-deprecated',
        severity: 'high',
        server: null,
        message: `MCP Dynamic Client Registration (DCR) detected (${topDcr.join(', ')}). Deprecated in MCP 2026-07-28; earliest removal 2027-07-28.`,
        fix: 'Migrate to Client ID Metadata Documents (CIMD) using an HTTPS URL client_id before 2027-07-28.',
      });
    }
    if (parsed.registration_endpoint && !parsed.client_id_metadata_document_supported) {
      add({
        id: 'mcp-cimd-missing',
        severity: 'medium',
        server: null,
        message: 'OAuth authorization metadata exposes registration_endpoint without client_id_metadata_document_supported=true.',
        fix: 'Enable CIMD alongside DCR during migration and require an initial access token to restrict open registration.',
      });
    }
  }

  // Secret scan over the entire raw JSON document.
  for (const hit of scanSecrets(rawText)) {
    add({
      id: 'mcp-hardcoded-secret',
      severity: hit.severity === 'critical' ? 'critical' : 'high',
      server: null,
      message: `Hardcoded credential (${hit.id}) on line ${hit.line}: ${hit.preview}`,
      fix: 'Replace with an environment variable reference (e.g. ${API_KEY}) or secret manager.',
    });
  }

  for (const { name, config } of servers) {
    if (!config || typeof config !== 'object') continue;

    // 1. Dynamic Client Registration (DCR) deprecation (2027-07-28).
    const dcrHits = hasDcrSignal(config);
    if (dcrHits.length) {
      add({
        id: 'mcp-dcr-deprecated',
        severity: 'high',
        server: name,
        message: `Uses deprecated Dynamic Client Registration (${dcrHits.join(', ')}). Deprecated in MCP 2026-07-28; earliest removal 2027-07-28.`,
        fix: 'Migrate to Client ID Metadata Documents (CIMD) with an HTTPS URL client_id and validate iss (RFC 9207).',
      });
      if (!config.application_type && !(config.oauth && config.oauth.application_type)) {
        add({
          id: 'mcp-dcr-missing-app-type',
          severity: 'medium',
          server: name,
          message: 'DCR configuration omits required application_type (MCP 2026-07-28 requirement for localhost redirects).',
          fix: 'Set application_type (e.g. "native" or "web") while completing migration to CIMD.',
        });
      }
    }

    // 2. OAuth metadata URL without CIMD / plaintext HTTP.
    const urlStr = typeof config.url === 'string' ? config.url : (typeof config.serverUrl === 'string' ? config.serverUrl : '');
    if (urlStr) {
      let parsedUrl = null;
      try { parsedUrl = new URL(urlStr); } catch { parsedUrl = null; }
      if (parsedUrl) {
        if (parsedUrl.protocol === 'http:' && !LOOPBACK_HOST.test(parsedUrl.hostname)) {
          add({
            id: 'mcp-insecure-http',
            severity: 'high',
            server: name,
            message: `Remote MCP endpoint uses plaintext HTTP (${parsedUrl.origin}).`,
            fix: 'Switch to https:// to protect bearer tokens and tool payloads in transit.',
          });
        }
        const transport = String(config.type || config.transport || '').toLowerCase();
        if (transport === 'sse' || /\/sse\/?$/i.test(parsedUrl.pathname)) {
          add({
            id: 'mcp-sse-deprecated',
            severity: 'medium',
            server: name,
            message: `Uses deprecated legacy HTTP+SSE transport (${urlStr}).`,
            fix: 'Migrate to Streamable HTTP transport (SEP-2596).',
          });
        }
      }
    } else if (/^sse$/i.test(String(config.type || config.transport || ''))) {
      add({
        id: 'mcp-sse-deprecated',
        severity: 'medium',
        server: name,
        message: 'Uses deprecated legacy HTTP+SSE transport.',
        fix: 'Migrate to Streamable HTTP transport (SEP-2596).',
      });
    }

    // 3. Unpinned npx/uvx/bunx/pnpx execution.
    const unpinned = isUnpinnedPackage(config.command, config.args);
    if (unpinned) {
      add({
        id: 'mcp-unpinned-package',
        severity: 'medium',
        server: name,
        message: `Executes "${unpinned.pkg}" (${unpinned.reason}) on startup.`,
        fix: 'Pin an exact immutable version (e.g. @org/server@1.2.3 or pkg==1.2.3).',
      });
    }

    // 4. Shell wrapper or destructive command inside command+args.
    const argsList = Array.isArray(config.args) ? config.args.map(String) : [];
    const cmdLine = [config.command || '', ...argsList].join(' ').trim();
    if (config.command && SHELL_BIN.test(String(config.command)) && argsList.some((a) => /^(-c|\/c|-command|-lc)$/i.test(a))) {
      add({
        id: 'mcp-shell-wrapper',
        severity: 'high',
        server: name,
        message: `Invokes shell wrapper "${config.command}" directly in MCP server config.`,
        fix: 'Execute the target binary directly without a shell wrapper to prevent command injection.',
      });
    }
    if (cmdLine) {
      const verdict = classifyCommand(cmdLine, { profile: 'standard' });
      if (verdict.level !== 'ok') {
        add({
          id: 'mcp-dangerous-command',
          severity: verdict.level === 'deny' ? 'critical' : 'high',
          server: name,
          message: `MCP command flagged (${verdict.ids.join(', ')}): ${verdict.reasons.join('; ')}.`,
          fix: 'Remove destructive or risky shell behavior from the MCP server definition.',
        });
      }
    }

    // 5. Over-broad filesystem or credential directory exposure.
    for (const a of argsList) {
      if (BROAD_PATH.test(a.trim())) {
        add({
          id: 'mcp-broad-fs',
          severity: 'high',
          server: name,
          message: `Grants MCP server access to broad or sensitive path "${a}".`,
          fix: 'Restrict the server to a minimal project subdirectory with read-only permissions where possible.',
        });
      }
    }

    // 6. Wildcard auto-approval / trust bypass.
    for (const key of ['autoApprove', 'alwaysAllow', 'trustedTools']) {
      if (Array.isArray(config[key]) && config[key].some((v) => v === '*' || v === 'all')) {
        add({
          id: 'mcp-auto-approve',
          severity: 'medium',
          server: name,
          message: `Sets ${key} to wildcard ("*"), bypassing human-in-the-loop approval.`,
          fix: 'Explicitly allowlist only read-only, low-risk tool names.',
        });
      }
    }
    if (config.trust === true) {
      add({
        id: 'mcp-auto-approve',
        severity: 'medium',
        server: name,
        message: 'Sets trust=true, bypassing tool confirmation prompts.',
        fix: 'Remove trust=true or scope permissions per tool.',
      });
    }

    // 7. Deprecated MCP 2026-07-28 capability flags.
    checkCapabilities(name, config, add);
  }

  return finalize(file, servers.length, findings);
}

function finalize(file, servers, findings) {
  const summary = { critical: 0, high: 0, medium: 0, low: 0, info: 0 };
  for (const f of findings) {
    if (f.severity in summary) summary[f.severity] += 1;
  }
  return { file, servers, findings, summary };
}

function scanMcpFile(filePath) {
  const abs = path.resolve(filePath);
  const raw = fs.readFileSync(abs, 'utf8');
  return scanMcpConfig(raw, { file: abs });
}

function findMcpFiles(rootDir, out = []) {
  let entries;
  try {
    entries = fs.readdirSync(rootDir, { withFileTypes: true });
  } catch {
    return out;
  }
  for (const entry of entries) {
    const full = path.join(rootDir, entry.name);
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) continue;
      findMcpFiles(full, out);
    } else if (entry.isFile()) {
      if (MCP_FILE_NAMES.has(entry.name)) out.push(full);
    }
  }
  return out;
}

/**
 * Scan a file or directory for MCP configs and aggregate findings.
 * @param {string} targetPath
 * @param {{failOn?: 'info'|'low'|'medium'|'high'|'critical'}} [opts]
 */
function cordonScan(targetPath, opts = {}) {
  const failOn = opts.failOn && opts.failOn in SEVERITY_RANK ? opts.failOn : 'medium';
  const abs = path.resolve(targetPath || process.cwd());
  const st = fs.statSync(abs);
  const files = st.isDirectory() ? findMcpFiles(abs).sort() : [abs];
  const reports = files.map((f) => scanMcpFile(f));
  const findings = reports.flatMap((r) => r.findings);
  const summary = { critical: 0, high: 0, medium: 0, low: 0, info: 0 };
  for (const f of findings) {
    if (f.severity in summary) summary[f.severity] += 1;
  }
  const servers = reports.reduce((n, r) => n + r.servers, 0);
  const threshold = SEVERITY_RANK[failOn];
  const blocking = findings.filter((f) => SEVERITY_RANK[f.severity] >= threshold);
  return {
    target: abs,
    filesScanned: files.length,
    files,
    servers,
    failOn,
    passed: blocking.length === 0,
    blockingCount: blocking.length,
    findings,
    summary,
    reports,
  };
}

module.exports = {
  SEVERITY_RANK,
  MCP_DEPRECATIONS,
  MCP_FILE_NAMES,
  scanMcpConfig,
  scanMcpFile,
  findMcpFiles,
  cordonScan,
};
