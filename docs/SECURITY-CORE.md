# Security & Containment Core (`everything-antigravity/security`)

Everything Antigravity ships its zero-dependency Security & Containment engine as a dedicated entry point so security teams, CI pipelines, and enterprise reviewers can adopt the guardrails without pulling in any productivity skills.

```js
const sec = require('everything-antigravity/security');

// 1. Pre-execution command, secret, and prompt-injection checks
sec.classifyCommand('git push --force origin main', { profile: 'standard' });
sec.scanSecrets(sourceCode);
sec.scanInjection(untrustedText);

// 2. Static .mcp.json & July 2027 DCR deprecation scan
const report = sec.cordonScan('.', { failOn: 'high' });
if (!report.passed) process.exit(1);

// 3. Cryptographic human-agent-tool audit receipts
sec.appendReceipt({
  human_user: sec.resolveHumanUser(),
  agent_id: 'claude:sess-42',
  tool_name: 'Bash',
  target_resource: 'npm test',
  policy_verdict: 'allow',
  policy_mode: 'enforce',
});
const check = sec.verifyAuditLog(); // { ok: true, count, headHash, keyId }
```

## Components

| Surface | Entry point | Purpose |
| :--- | :--- | :--- |
| **AgentShield CLI** | `eag shield --cmd \| --text \| --file [--mode enforce]` | CI/pre-commit exit-code-1 gate for destructive commands, credential leaks, and prompt injection |
| **Cordon MCP Scanner** | `eag cordon scan [path] [--fail-on high] [--json]` | Scans `.mcp.json`, `mcp_config.json`, `claude_desktop_config.json`, and `catalog.json` for supply-chain, transport, credential, and deprecation risks |
| **Policy Hooks** | `scripts/hooks/run.js <event> --harness <h> [--mode <m>]` | Unified `PreToolUse` / `PostToolUse` / `Stop` enforcement across Antigravity, Gemini CLI, Claude Code, and Cursor |
| **Signed Audit Log** | `eag audit status \| verify \| tail \| export` | Ed25519-signed (or HMAC-SHA256 via `EAG_AUDIT_KEY`), SHA-256 hash-chained JSONL receipts |
| **Policy Mode** | `eag mode get \| set <advisory\|enforce>` | Toggles fail-open advisory mode vs. strict fail-closed enforce mode |

## Fail-closed mode (`--mode enforce`)

Default mode is `advisory` (fail-open on internal hook crashes and unparseable input, preserving backwards compatibility with Antigravity's verified hook contract).

Opt into strict fail-closed enforcement per command, via `EAG_MODE=enforce`, via `eag mode set enforce`, or at install time (`eag install --target antigravity,claude,cursor --mode enforce`):

| Condition | `advisory` (default) | `enforce` (fail-closed) |
| :--- | :--- | :--- |
| Catastrophic command (`rm -rf /`, `mkfs`, fork bomb) | `deny` | `deny` |
| Risky command (`git reset --hard`, `curl \| sh`, `terraform destroy`) | `force_ask` / `ask` / `warn` | `deny` (escalated) |
| High-confidence credential in write/MCP args | `deny` | `deny` |
| Medium-confidence credential in write/MCP args | `force_ask` / `ask` / `warn` | `deny` (escalated) |
| Private credential read (`~/.ssh/id_rsa`, `.aws/credentials`) | `ask` / `warn` | `deny` (escalated) |
| Malformed hook payload JSON | fail-open (exit 0) | `deny` + stderr + exit `2` |
| Missing/broken hook library | fail-open (exit 0) | `deny` + stderr + exit `2` |
| Cursor `hooks.json` `failClosed` flag | `false` | `true` on `before*` hooks |
| Signed audit receipt logging | On (`standard`/`strict`) | Mandatory (cannot disable) |

## Multi-harness hook parity

| Harness | Install target | Hook config file | `PreToolUse` / `Before*` | `PostToolUse` / `After*` | `Stop` gate |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Google Antigravity** | `--target antigravity` | `hooks.json` | `deny` / `force_ask` / silent | Tracker + signed receipt | `decision: "continue"` |
| **Gemini CLI** | `--target gemini` | `hooks/hooks.json` | `deny` / `systemMessage` warning | Tracker + signed receipt | `decision: "deny"` |
| **Claude Code** | `--target claude` | `~/.claude/settings.json` | `permissionDecision: deny \| ask` | Tracker + signed receipt | `decision: "block"` |
| **Cursor** | `--target cursor` | `~/.cursor/hooks.json` | `permission: deny \| ask \| allow` + `failClosed` | Tracker + signed receipt | `followup_message` |

Ready-to-copy templates live in [hooks/claude-settings.json](../hooks/claude-settings.json) and [hooks/cursor-hooks.json](../hooks/cursor-hooks.json).

## Cordon scan & July 28, 2027 MCP DCR deprecation

The **MCP 2026-07-28** specification formally deprecated **Dynamic Client Registration (RFC 7591)** in favor of **Client ID Metadata Documents (CIMD)**, with earliest removal on **July 28, 2027**. Run `eag cordon deprecations` for the full tracked registry.

Checks performed by `eag cordon scan`:

| Rule ID | Severity | What it catches |
| :--- | :--- | :--- |
| `mcp-hardcoded-secret` | critical / high | Real-looking API keys, tokens, or private keys embedded in MCP configs (never echoed) |
| `mcp-dcr-deprecated` | high | `registration_endpoint` (RFC 7591), `dcr: true`, `dynamicClientRegistration: true`, or `client_registration: "dynamic"` (earliest removal **2027-07-28**) |
| `mcp-dcr-missing-app-type` | medium | DCR config missing required `application_type` (MCP `2026-07-28`) |
| `mcp-cimd-missing` | medium | OAuth metadata exposing `registration_endpoint` without `client_id_metadata_document_supported: true` |
| `mcp-insecure-http` | high | Non-loopback plaintext `http://` remote MCP endpoints |
| `mcp-shell-wrapper` | high | Direct `sh -c`, `bash -c`, `cmd /c`, or `powershell -Command` wrappers |
| `mcp-dangerous-command` | critical / high | Commands flagged by AgentShield `classifyCommand` |
| `mcp-broad-fs` | high | Arguments exposing `/`, `~`, `$HOME`, `/etc`, `.ssh`, `.aws`, or Docker socket |
| `mcp-sse-deprecated` | medium | Legacy HTTP+SSE transport (`type: "sse"` or `/sse` endpoint; migrate to Streamable HTTP) |
| `mcp-unpinned-package` | medium | `npx`/`uvx`/`bunx`/`pnpx` invoking `@latest` or unpinned package versions |
| `mcp-auto-approve` | medium | Wildcard `autoApprove: ["*"]`, `alwaysAllow: ["*"]`, or `trust: true` |
| `mcp-deprecated-roots` / `sampling` / `logging` | low / medium | SEP-2577 / SEP-2596 deprecated capabilities (`2027-07-28`) and `includeContext: "thisServer" \| "allServers"` |

### DCR → CIMD migration checklist

1. Run `eag cordon scan . --json` in CI to inventory every server still using `registration_endpoint` or legacy HTTP+SSE.
2. Confirm your authorization server supports Client ID Metadata Documents (HTTPS URL `client_id`) and RFC 9207 `iss` validation.
3. For transitional DCR clients, set `application_type` and require an initial access token on registration.
4. Disable open DCR before **2027-07-28**.

## Signed human-agent-tool audit receipts

Every `pre-tool` block/prompt and every `post-tool` execution appends one JSONL line to `${EAG_HOME}/audit/receipts.jsonl` (override with `EAG_AUDIT_LOG`):

```json
{
  "version": 1,
  "seq": 2,
  "timestamp": "2026-12-26T02:58:00.000Z",
  "human_user": "purvansh",
  "agent_id": "claude:session-8f1a",
  "harness": "claude",
  "event": "pre-tool",
  "tool_name": "Bash",
  "target_resource": "rm -rf /",
  "policy_verdict": "deny",
  "policy_mode": "enforce",
  "policy_profile": "strict",
  "rule_ids": ["rm-root"],
  "error": null,
  "prev_hash": "e3b0c44298fc...",
  "sig_alg": "ed25519",
  "key_id": "9a1c4d2e8f01",
  "receipt_hash": "7f38c9a01b2d...",
  "signature": "Base64Ed25519Signature=="
}
```

- **Asymmetric by default**: generates an Ed25519 keypair at `${EAG_HOME}/audit/signing.pem` (`0600`) and `signing.pub.pem` (`0644`). Auditors verify with `eag audit verify --pubkey signing.pub.pem` without access to the private key.
- **CI / collector mode**: set `EAG_AUDIT_KEY` to sign with HMAC-SHA256.
- **Secret redaction**: any `target_resource` matching `scanSecrets()` is replaced with `[redacted:<sha256-prefix>]` before hashing or writing.
- **Identity binding**: set `EAG_HUMAN_USER` and `EAG_AGENT_ID` (defaults to payload `user_email`/`GITHUB_ACTOR`/`USER` and `<harness>:<conversationId>`).
