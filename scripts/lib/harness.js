'use strict';
/**
 * Harness adapters. Normalizes Antigravity (camelCase protojson), Gemini CLI
 * (snake_case), Claude Code (snake_case), and Cursor (v1 hooks.json) payloads
 * into one shape, and renders harness-specific verdicts back.
 *
 * Antigravity contract facts verified empirically with `agy` (2026-11-19):
 *  - PreToolUse: printing NOTHING = no opinion; printing `{}` DENIES the tool;
 *    a non-zero exit fails the tool call. So advisory hooks always exit 0.
 *  - SessionStart / PreInvocation `injectSteps[].systemMessage.systemMessage` is honoured.
 *
 * Enforce mode (`--mode enforce`):
 *  - Unparseable input or hook crashes emit a deny verdict and exit 2 across all harnesses.
 */
const fs = require('node:fs');

const HARNESSES = Object.freeze(['antigravity', 'gemini', 'claude', 'cursor']);
const PATH_KEYS = ['Path', 'TargetFile', 'AbsolutePath', 'FilePath', 'File', 'file_path', 'filePath', 'path', 'absolute_path', 'target_file'];
const COMMAND_KEYS = ['CommandLine', 'commandLine', 'command', 'Command', 'cmd'];

function readStdin() {
  try {
    return fs.readFileSync(0, 'utf8');
  } catch {
    return '';
  }
}

function parse(raw) {
  try {
    const v = JSON.parse(raw || '{}');
    return v && typeof v === 'object' ? v : null;
  } catch {
    return null;
  }
}

function normalizeHarness(name) {
  const h = String(name || 'antigravity').toLowerCase();
  return HARNESSES.includes(h) ? h : 'antigravity';
}

/** @returns {object|null} normalized event, or null when the payload is unusable */
function normalize(payload, harness = 'antigravity', cliEvent = '') {
  if (!payload || typeof payload !== 'object') return null;
  const h = normalizeHarness(harness);

  if (h === 'gemini') {
    const ws = process.env.GEMINI_PROJECT_DIR || payload.cwd || process.cwd();
    const resp = payload.tool_response || {};
    return {
      harness: h,
      event: payload.hook_event_name || cliEvent || '',
      conversationId: payload.session_id || 'gemini-unknown',
      workspace: ws,
      cwd: payload.cwd || ws,
      humanUser: payload.user_email || payload.user || '',
      lastUserInput: payload.prompt || '',
      tool: payload.tool_name || '',
      args: payload.tool_input || {},
      error: resp.error || (typeof resp.exit_code === 'number' && resp.exit_code !== 0 ? `exit ${resp.exit_code}` : ''),
      terminationReason: payload.hook_event_name === 'AfterAgent' ? 'NO_TOOL_CALL' : '',
      continuationActive: !!payload.stop_hook_active,
      transcriptPath: payload.transcript_path || '',
      invocationNum: 0,
    };
  }

  if (h === 'claude') {
    const ws = process.env.CLAUDE_PROJECT_DIR || payload.cwd || process.cwd();
    const resp = payload.tool_response || {};
    const err = typeof resp === 'object' && resp !== null
      ? (resp.error || (resp.is_error ? (resp.message || 'tool error') : '') || (typeof resp.exit_code === 'number' && resp.exit_code !== 0 ? `exit ${resp.exit_code}` : ''))
      : '';
    return {
      harness: h,
      event: payload.hook_event_name || cliEvent || '',
      conversationId: payload.session_id || 'claude-unknown',
      workspace: ws,
      cwd: payload.cwd || ws,
      humanUser: payload.user_email || payload.user || '',
      lastUserInput: payload.prompt || '',
      tool: payload.tool_name || '',
      args: payload.tool_input || {},
      error: err,
      terminationReason: payload.hook_event_name === 'Stop' ? 'NO_TOOL_CALL' : '',
      continuationActive: !!payload.stop_hook_active,
      transcriptPath: payload.transcript_path || '',
      invocationNum: 0,
    };
  }

  if (h === 'cursor') {
    const ws = (Array.isArray(payload.workspace_roots) && payload.workspace_roots[0]) || payload.cwd || process.cwd();
    const rawEvent = payload.hook_event_name || cliEvent || '';
    let tool = payload.tool_name || '';
    let args = payload.tool_input && typeof payload.tool_input === 'object' ? { ...payload.tool_input } : {};

    if (!tool) {
      if (rawEvent === 'beforeShellExecution' || rawEvent === 'afterShellExecution' || typeof payload.command === 'string') {
        tool = 'shell';
        args = { command: payload.command || '', ...(payload.cwd ? { cwd: payload.cwd } : {}) };
      } else if (rawEvent === 'afterFileEdit') {
        tool = 'edit_file';
        args = { file_path: payload.file_path || '', edits: payload.edits || [] };
      } else if (rawEvent === 'beforeReadFile' || rawEvent === 'beforeTabFileRead') {
        tool = 'read_file';
        args = { file_path: payload.file_path || '', content: payload.content || '' };
      } else if (rawEvent === 'beforeMCPExecution' || rawEvent === 'afterMCPExecution') {
        tool = payload.tool_name || 'mcp_tool';
        args = payload.tool_input || payload.arguments || {};
      }
    }

    const resp = payload.result_json || payload.tool_output || {};
    const err = payload.error || (resp && typeof resp === 'object' && resp.error ? String(resp.error) : '') || (payload.status === 'error' ? 'error' : '');
    return {
      harness: h,
      event: rawEvent,
      conversationId: payload.conversation_id || payload.generation_id || payload.session_id || 'cursor-unknown',
      workspace: ws,
      cwd: payload.cwd || ws,
      humanUser: payload.user_email || payload.user || '',
      lastUserInput: payload.prompt || '',
      tool,
      args,
      isMcp: rawEvent === 'beforeMCPExecution' || rawEvent === 'afterMCPExecution',
      error: err,
      terminationReason: rawEvent === 'stop' ? 'NO_TOOL_CALL' : '',
      continuationActive: Number(payload.loop_count || 0) > 0,
      transcriptPath: payload.transcript_path || '',
      invocationNum: Number(payload.loop_count || 0),
    };
  }

  const ws = (Array.isArray(payload.workspacePaths) && payload.workspacePaths[0]) || payload.cwd || process.cwd();
  const call = payload.toolCall || {};
  return {
    harness: 'antigravity',
    event: payload.hookEventName || cliEvent || '',
    conversationId: payload.conversationId || 'antigravity-unknown',
    workspace: ws,
    cwd: payload.cwd || ws,
    humanUser: payload.userEmail || payload.user || '',
    lastUserInput: payload.lastUserInput || '',
    tool: call.name || '',
    args: call.args || {},
    error: payload.error || '',
    terminationReason: payload.terminationReason || '',
    continuationActive: !!payload.continuationActive,
    transcriptPath: payload.transcriptPath || '',
    invocationNum: Number(payload.invocationNum || 0),
  };
}

const isCommandTool = (name) => /(^|_)(run_command|run_shell_command|execute_command|shell|bash|terminal|exec)(_|$)/i.test(name || '');
const isWriteTool = (name) => /(write|replace|edit|multiedit|notebookedit|create_file|insert|patch)/i.test(name || '') && !/^(read|view)/i.test(name || '');
const isReadTool = (name) => /^(read|read_file|view_file|view|cat|open_file)$/i.test(name || '');
const isMcpTool = (name) => /^mcp(__|_|[:/])/i.test(name || '') || /^mcp_tool$/i.test(name || '');

function commandOf(args) {
  if (!args || typeof args !== 'object') return '';
  for (const k of COMMAND_KEYS) if (typeof args[k] === 'string') return args[k];
  return '';
}

function pathsOf(args) {
  if (!args || typeof args !== 'object') return [];
  const out = [];
  for (const k of PATH_KEYS) if (typeof args[k] === 'string' && args[k]) out.push(args[k]);
  return [...new Set(out)];
}

/** All string content in the tool args (bounded), for secret scanning. */
function textOf(args, limit = 2_000_000) {
  const parts = [];
  let size = 0;
  const walk = (v) => {
    if (size > limit || v == null) return;
    if (typeof v === 'string') {
      parts.push(v);
      size += v.length;
    } else if (Array.isArray(v)) v.forEach(walk);
    else if (typeof v === 'object') Object.values(v).forEach(walk);
  };
  walk(args);
  return parts.join('\n');
}

/** Each string value in the tool args (excluding paths), so findings keep content-relative line numbers. */
function stringsOf(args, limit = 2_000_000) {
  const out = [];
  let size = 0;
  const walk = (v, key) => {
    if (size > limit || v == null) return;
    if (typeof v === 'string') {
      if (PATH_KEYS.includes(key)) return;
      out.push(v);
      size += v.length;
    } else if (Array.isArray(v)) v.forEach((x) => walk(x, key));
    else if (typeof v === 'object') Object.entries(v).forEach(([k, x]) => walk(x, k));
  };
  walk(args, '');
  return out;
}

/** Render a PreToolUse verdict. Returns null for "no opinion" (print nothing on Antigravity). */
function renderPreTool(harness, verdict) {
  const h = normalizeHarness(harness);
  if (!verdict || verdict.level === 'ok') {
    if (h === 'antigravity') return null;
    if (h === 'cursor') return { permission: 'allow' };
    return {};
  }
  const reason = `EAG AgentShield: ${verdict.reason}`;
  if (h === 'claude') {
    return {
      hookSpecificOutput: {
        hookEventName: 'PreToolUse',
        permissionDecision: verdict.level === 'deny' ? 'deny' : 'ask',
        permissionDecisionReason: reason,
      },
    };
  }
  if (h === 'cursor') {
    return {
      permission: verdict.level === 'deny' ? 'deny' : 'ask',
      user_message: reason,
      agent_message: reason,
    };
  }
  if (verdict.level === 'deny') return { decision: 'deny', reason };
  if (h === 'gemini') return { systemMessage: `${reason} (review before approving).` };
  return { decision: 'force_ask', reason };
}

function renderInject(harness, eventName, text) {
  if (!text) return {};
  const h = normalizeHarness(harness);
  if (h === 'gemini' || h === 'claude') return { hookSpecificOutput: { hookEventName: eventName, additionalContext: text } };
  if (h === 'cursor') return { additional_context: text };
  return { injectSteps: [{ systemMessage: { systemMessage: text } }] };
}

function renderContinue(harness, reason) {
  const h = normalizeHarness(harness);
  if (h === 'gemini') return { decision: 'deny', reason };
  if (h === 'claude') return { decision: 'block', reason };
  if (h === 'cursor') return { followup_message: reason };
  return { decision: 'continue', reason };
}

module.exports = {
  HARNESSES,
  normalizeHarness,
  readStdin,
  parse,
  normalize,
  isCommandTool,
  isWriteTool,
  isReadTool,
  isMcpTool,
  commandOf,
  pathsOf,
  textOf,
  stringsOf,
  renderPreTool,
  renderInject,
  renderContinue,
};
