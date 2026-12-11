'use strict';
/**
 * Toolkits: a short, per-field plan of what to add to Antigravity.
 *
 * A toolkit is a checklist, not an installer. Every MCP server costs part of Antigravity's
 * shared 20,000-token budget, so nothing is added in bulk: each server is one separate
 * `eag mcp add <id>` (which previews, backs up and never writes a secret), marketplace plugins
 * are installed by the user from their card, and apps are links. This module only reads.
 */
const fs = require('node:fs');
const path = require('node:path');

const MAX_CORE_SERVERS = 3;
const MAX_SERVERS = 6;
const KEBAB = /^[a-z0-9]+(-[a-z0-9]+)*$/;

/** @returns {{toolkits: object, note: string, catalog: object, skills: string[]}} */
function loadToolkits(root) {
  const read = (rel) => JSON.parse(fs.readFileSync(path.join(root, rel), 'utf8'));
  const data = read(path.join('mcp-configs', 'toolkits.json'));
  let skills = [];
  try {
    skills = fs.readdirSync(path.join(root, 'skills'), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
  } catch {
    skills = [];
  }
  return { toolkits: data.toolkits || {}, note: data.note || '', catalog: read(path.join('mcp-configs', 'catalog.json')), skills };
}

/**
 * @param {object} toolkits id → toolkit
 * @param {{servers: object}} catalog the MCP catalog
 * @param {string[]} skillNames skills that exist in the pack
 * @returns {string[]} problems; empty when every toolkit is sound
 */
function checkToolkits(toolkits, catalog, skillNames) {
  const errors = [];
  const servers = (catalog && catalog.servers) || {};
  const skills = new Set(skillNames);
  for (const [id, t] of Object.entries(toolkits || {})) {
    const err = (msg) => errors.push(`${id}: ${msg}`);
    if (!KEBAB.test(id)) err('id must be kebab-case');
    if (!t.title || !t.for) err('needs a title and a "for" line');
    const mcp = t.mcp || [];
    for (const s of mcp) {
      if (!servers[s.id]) err(`MCP server "${s.id}" is not in the catalog`);
      if (!['core', 'optional'].includes(s.tier)) err(`MCP server "${s.id}" needs tier core or optional`);
      if (!s.why) err(`MCP server "${s.id}" needs a "why"`);
    }
    const core = mcp.filter((s) => s.tier === 'core').length;
    if (core > MAX_CORE_SERVERS) err(`${core} core MCP servers (max ${MAX_CORE_SERVERS}); each one costs context budget`);
    if (mcp.length > MAX_SERVERS) err(`${mcp.length} MCP servers (max ${MAX_SERVERS})`);
    // Fields that handle client or patient data ship skills only: no server may receive that data.
    if (t.noServers && mcp.length) err('is marked noServers but lists MCP servers');
    if (t.noServers && !t.notice) err('noServers toolkits need a notice');
    if (!(t.skills || []).length) err('needs at least one pack skill');
    for (const s of t.skills || []) if (!skills.has(s)) err(`skill "${s}" does not exist`);
    for (const p of t.plugins || []) if (!p.name || !p.marketplace || !p.why) err(`plugin entries need name, marketplace and why (${JSON.stringify(p.name || p)})`);
    const inToolkit = new Set([...mcp.map((s) => s.id), ...(t.skills || [])]);
    for (const a of t.apps || []) {
      // An app the agent cannot drive is a shopping list, so each one names what uses it.
      if (!inToolkit.has(a.usedBy)) err(`app "${a.name}" must name a server or skill in this toolkit that uses it`);
      if (!/^https:\/\//.test(a.url || '')) err(`app "${a.name}" needs an https download page`);
      if (!a.why) err(`app "${a.name}" needs a "why"`);
    }
  }
  return errors;
}

/**
 * Turns a toolkit into steps, each with who does it.
 * @param {object} toolkit
 * @param {{servers: object}} catalog
 * @param {object} currentServers the user's mcpServers map (to mark what is already added)
 */
function planToolkit(toolkit, catalog, currentServers = {}) {
  const servers = (catalog && catalog.servers) || {};
  return {
    title: toolkit.title,
    for: toolkit.for,
    skills: [...(toolkit.skills || [])],
    mcp: (toolkit.mcp || []).map((s) => {
      const entry = servers[s.id] || {};
      return {
        id: s.id,
        tier: s.tier,
        why: s.why,
        what: entry.description || '',
        official: entry.official !== false,
        needsSecret: entry.requiresSecret || null,
        security: entry.security || null,
        already: Object.prototype.hasOwnProperty.call(currentServers, s.id),
        who: 'eag, one server at a time, after you confirm',
        command: `eag mcp add ${s.id}`,
      };
    }),
    plugins: (toolkit.plugins || []).map((p) => ({ ...p, who: 'you', how: 'Install it from its card in the Antigravity Marketplace.' })),
    apps: (toolkit.apps || []).map((a) => ({ ...a, who: 'you', how: 'Download it from the official page.' })),
  };
}

module.exports = { loadToolkits, checkToolkits, planToolkit, MAX_CORE_SERVERS, MAX_SERVERS };
