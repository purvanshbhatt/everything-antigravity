'use strict';
/**
 * Dedicated Security & Containment entry point (`everything-antigravity/security`).
 *
 * Exposes AgentShield (command/secret/injection guard), Cordon (MCP config &
 * July 2027 DCR deprecation scanner), signed hash-chained audit logging,
 * policy mode resolution (advisory vs fail-closed enforce), and multi-harness
 * hook adapters (Antigravity, Gemini CLI, Claude Code, Cursor).
 *
 *   const sec = require('everything-antigravity/security');
 *   sec.cordonScan('.').passed;
 *   sec.verifyAuditLog().ok;
 */
const path = require('node:path');
const shield = require('./scripts/lib/shield');
const cordon = require('./scripts/lib/cordon');
const audit = require('./scripts/lib/audit');
const config = require('./scripts/lib/config');
const harness = require('./scripts/lib/harness');
const { readVersion } = require('./scripts/lib/install');

module.exports = {
  version: readVersion(__dirname),
  HOOK_RUNNER: path.join(__dirname, 'scripts', 'hooks', 'run.js'),
  // AgentShield
  classifyCommand: shield.classifyCommand,
  scanSecrets: shield.scanSecrets,
  scanInjection: shield.scanInjection,
  DENY_RULES: shield.DENY_RULES,
  ASK_RULES: shield.ASK_RULES,
  SECRET_RULES: shield.SECRET_RULES,
  // Cordon MCP & DCR scanner
  cordonScan: cordon.cordonScan,
  scanMcpConfig: cordon.scanMcpConfig,
  scanMcpFile: cordon.scanMcpFile,
  findMcpFiles: cordon.findMcpFiles,
  MCP_DEPRECATIONS: cordon.MCP_DEPRECATIONS,
  // Signed human-agent-tool audit log
  appendReceipt: audit.appendReceipt,
  verifyAuditLog: audit.verifyAuditLog,
  readAuditLog: audit.readAuditLog,
  auditStatus: audit.auditStatus,
  auditLogFile: audit.auditLogFile,
  resolveHumanUser: audit.resolveHumanUser,
  computeReceiptHash: audit.computeReceiptHash,
  // Policy mode & profile
  PROFILES: config.PROFILES,
  MODES: config.MODES,
  resolveConfig: config.resolveConfig,
  setProfile: config.setProfile,
  setMode: config.setMode,
  // Multi-harness adapters
  HARNESSES: harness.HARNESSES,
  normalize: harness.normalize,
  renderPreTool: harness.renderPreTool,
  renderInject: harness.renderInject,
  renderContinue: harness.renderContinue,
};
