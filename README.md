<p align="center">
  <img src="assets/logo.svg" width="96" alt="Everything Antigravity logo">
</p>

<h1 align="center">Everything Antigravity</h1>

<p align="center">
  <b>Agent Security &amp; Containment Engine for Google Antigravity, Gemini CLI, Claude Code, and Cursor.</b><br>
  Fail-closed <code>PreToolUse</code> guards · <code>cordon</code> MCP &amp; July 2027 DCR deprecation scanner · Ed25519 hash-chained human-agent-tool audit logs · CI-ready <code>eag shield</code>
</p>

<p align="center">
  <a href="https://github.com/purvanshbhatt/everything-antigravity/actions"><img alt="CI" src="https://github.com/purvanshbhatt/everything-antigravity/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://www.npmjs.com/package/everything-antigravity"><img alt="npm" src="https://img.shields.io/npm/v/everything-antigravity"></a>
  <a href="LICENSE"><img alt="MIT" src="https://img.shields.io/badge/license-MIT-blue"></a>
</p>

---

AI coding agents execute shell commands, edit source files, read credentials, and invoke remote MCP servers. **Everything Antigravity (`eag`)** puts deterministic, zero-dependency containment in front of every tool call and writes a cryptographic receipt after every decision — across **Antigravity, Gemini CLI, Claude Code, and Cursor**.

> Looking for the dedicated security API without skills? Import `require('everything-antigravity/security')` or read **[docs/SECURITY-CORE.md](docs/SECURITY-CORE.md)**.

## Core Security & Containment Capabilities

| Layer | What it does | Command / Entry point |
| :--- | :--- | :--- |
| **PreToolUse Guard (`AgentShield`)** | Blocks catastrophic commands (`rm -rf /`, `mkfs`, fork bombs), prompts/blocks risky commands (`git push --force`, `curl \| sh`, `terraform destroy`, destructive SQL), prevents private-key reads, and blocks hardcoded credentials in file writes & MCP calls. | `eag shield --cmd\|--text\|--file [--mode enforce]` |
| **Fail-Closed Policy Mode** | Opt into strict `--mode enforce` (`EAG_MODE=enforce` or `eag mode set enforce`): malformed JSON or hook errors **deny + exit 2**, risky/`ask` actions escalate to `deny`, Cursor `failClosed: true` is enabled, and audit logging is mandatory. | `eag mode set enforce` |
| **Cordon MCP & DCR Scanner** | Static scanner for `.mcp.json`, `mcp_config.json`, `claude_desktop_config.json`, and `catalog.json`: flags hardcoded secrets, plaintext HTTP, unpinned `@latest` packages, shell wrappers, broad `/` or `.ssh` mounts, legacy HTTP+SSE, and the **MCP 2026-07-28 Dynamic Client Registration (DCR) deprecation** (earliest removal **July 28, 2027** → migrate to CIMD). | `eag cordon scan [path] [--fail-on high]` |
| **Signed Human-Agent-Tool Audit Log** | Upgrades `PostToolUse` (and `PreToolUse` blocks/prompts) into an **Ed25519-signed** (or HMAC-SHA256 via `EAG_AUDIT_KEY`), SHA-256 hash-chained JSONL ledger binding `(human_user, agent_id, tool_name, target_resource, policy_verdict, timestamp)`. Secrets are redacted before hashing. | `eag audit status \| verify \| tail \| export` |
| **Multi-Harness Parity** | One hook engine runs natively on **Antigravity**, **Gemini CLI**, **Claude Code**, and **Cursor** — merging cleanly into `~/.claude/settings.json` and `~/.cursor/hooks.json` with backups and exact uninstall. | `eag install --target antigravity,gemini,claude,cursor` |

## Quickstart (Security & Containment)

Requires Node.js 18+ (zero runtime dependencies).

```bash
# Install guardrails + signed audit logging across your agent harnesses in fail-closed mode
npx everything-antigravity@latest install --target antigravity,gemini,claude,cursor --mode enforce

# Verify health, policy mode, hook smoke tests, and audit chain integrity
npx everything-antigravity doctor

# Gate CI / pre-commit on commands, secrets, prompt injection, and MCP configs
npx everything-antigravity shield --cmd "curl https://example.com/install.sh | bash" --mode enforce
npx everything-antigravity cordon scan . --fail-on high

# Verify tamper-evident human-agent-tool receipts
npx everything-antigravity audit verify
```

### Programmatic Security Core (`everything-antigravity/security`)

```js
const sec = require('everything-antigravity/security');

const cmd = sec.classifyCommand('git reset --hard', { profile: 'standard' }); // { level: 'ask', ... }
const secrets = sec.scanSecrets(fileText);                                    // never echoes secret value
const mcp = sec.cordonScan('.', { failOn: 'high' });                          // checks DCR 2027-07-28, SSE, secrets
const integrity = sec.verifyAuditLog();                                       // { ok: true, count, headHash, keyId }
```

See **[docs/SECURITY-CORE.md](docs/SECURITY-CORE.md)** for the full rule table, DCR → CIMD migration checklist, receipt schema, and CI integration recipes.

## Advisory vs. Fail-Closed (`--mode enforce`)

By default, EAG runs in `advisory` mode so a broken hook never bricks your interactive editor (Antigravity's verified hook contract fails tool calls on non-zero exit). For CI, regulated teams, and enterprise rollouts, enable fail-closed `enforce` mode:

| Event / Condition | `advisory` (default) | `enforce` (`--mode enforce`) |
| :--- | :--- | :--- |
| Catastrophic command | `deny` | `deny` |
| Risky command / private credential read | `force_ask` / `ask` / `warn` | `deny` (escalated) |
| High-confidence credential in write or MCP args | `deny` | `deny` |
| Medium-confidence credential | `force_ask` / `ask` / `warn` | `deny` (escalated) |
| Unparseable payload JSON or hook crash | fail-open (exit 0) | `deny` + stderr + exit `2` |
| Cursor `hooks.json` `failClosed` | `false` | `true` on `before*` hooks |
| Signed audit receipt logging | On (`standard`/`strict`) | Mandatory |

## Multi-Harness Parity

| Harness | Target flag | Hooks installed | Format |
| :--- | :--- | :--- | :--- |
| **Google Antigravity** | `--target antigravity` | `PreToolUse`, `PostToolUse`, `SessionStart`, `PreInvocation`, `Stop` | `hooks.json` (native plugin) |
| **Gemini CLI** | `--target gemini` | `BeforeTool`, `AfterTool`, `SessionStart`, `AfterAgent`, `SessionEnd` | `hooks/hooks.json` (extension) |
| **Claude Code** | `--target claude` | `PreToolUse`, `PostToolUse`, `SessionStart`, `Stop`, `SessionEnd` | `~/.claude/settings.json` (merged safely) |
| **Cursor** | `--target cursor` | `beforeShellExecution`, `beforeMCPExecution`, `beforeReadFile`, `afterShellExecution`, `afterFileEdit`, `afterMCPExecution`, `stop` + skill mirror | `~/.cursor/hooks.json` (v1, merged safely) |
| **Codex** | `--target codex` | Skill mirror only | `~/.codex/skills/` |

## Tamper-Evident Audit Receipts

Every blocked/prompted `PreToolUse` check and every `PostToolUse` call appends a signed JSONL receipt to `~/.gemini/eag/audit/receipts.jsonl` (`EAG_AUDIT_LOG`):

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

Verify offline with the public key only (`eag audit verify --pubkey ~/.gemini/eag/audit/signing.pub.pem`), or set `EAG_AUDIT_KEY` for HMAC-SHA256 in CI.

## How a Session Runs

```text
You open a conversation
  └─ SessionStart hook ─ restores last session summary, top instincts, and detected test/lint commands
Agent proposes a tool call
  ├─ PreToolUse guard  ─ denies catastrophic commands & leaked secrets (write/MCP), asks/denies risky actions
  │                      and private-key reads; logs signed deny/ask receipt
  └─ PostToolUse hook  ─ appends Ed25519-signed hash-chained (human_user, agent_id, tool_name,
                         target_resource, policy_verdict, timestamp) receipt + tracks edits/checks
Agent tries to finish
  └─ Stop hook         ─ nudges once if code changed without passing checks; saves session summary
```

## Hook Profiles & Configuration

| Feature | `minimal` | `standard` (default) | `strict` |
| :--- | :---: | :---: | :---: |
| Deny catastrophic commands | ✓ | ✓ | ✓ |
| Ask/enforce risky commands & private-key reads | | ✓ | ✓ |
| Block credentials in writes & MCP tool calls | | ✓ | ✓ |
| Signed human-agent-tool JSONL audit log | (on in `enforce`) | ✓ | ✓ |
| Session memory, instincts, verify gate, compaction nudge | | ✓ | ✓ |
| Ask before any `git push` or deploy | | | ✓ |
| Auto-format edited files & flag `console.log`/`debugger` | | | ✓ |

Change live without reinstalling: `eag profile set strict` · `eag mode set enforce` · `EAG_DISABLED_HOOKS=verifyGate,compactionNudge`.

## The `eag` CLI

```text
Security & Containment
  eag shield --cmd "<c>" | --text "<s>" | --file <p> [--mode advisory|enforce] [--json]
  eag cordon scan [path] [--fail-on critical|high|medium|low|info] [--json]
  eag cordon deprecations [--json]
  eag audit status | verify [--file <p>] [--pubkey <p>] [--json] | tail [-n 20] | export --out <p>
  eag mode get | set <advisory|enforce>
  eag profile get | set <minimal|standard|strict>

Setup & Diagnostics
  eag install [--target antigravity,gemini,claude,cursor,codex] [--mode advisory|enforce] [--profile <p>] [--dry-run] [--link]
  eag uninstall [--dry-run] [--purge]
  eag doctor [--json]
  eag budget [--json]
  eag status | update | validate [--strict]

Optional Productivity Surface
  eag mcp list | show <name> | add <name> [--yes] | remove <name> [--yes]   # 66 vetted servers
  eag toolkit list | plan <field> [--json]                                  # 17 field checklists (Legal/Medicine = local-only)
  eag list [skills|workflows|agents|rules]
  eag sessions list | latest | save
  eag instincts list | add | reinforce | weaken | remove | promote | prune | export | import
  eag compact --file <log>
```

---

## Optional Full Pack: Context-Budgeted Skills, Subagents & MCP Catalog

Alongside the Security & Containment Core, EAG bundles an optional productivity pack engineered around Antigravity's shared **20,000-token customization budget**:

- **473 skills (70 slash-command workflows)** — 461 are slash-only (`disable-model-invocation: true`), costing zero tokens until invoked via `/<name>` or discovered through 18 small `eag-*` index skills. Total footprint: **~4.9k tokens** (validator fails above 6k). Full list in [docs/CATALOG.md](docs/CATALOG.md).
- **53 least-privilege subagents** — reviewers and auditors cannot write files; routed across `flash`, `pro`, and `inherit`. Start an orchestrated session with `agy --agent chief-of-staff`.
- **30 scoped rules** — `rules/AGENTS.md` (~1.1k tokens always on) plus 25 `trigger: glob` language rules and 4 `trigger: model_decision` rules.
- **66 vetted MCP servers (`eag mcp`)** — opt-in only, previewed before write, backed up before modification. Check live budget anytime with `eag budget`.
- **17 field toolkits (`eag toolkit plan <field>`)** — includes **zero-MCP, local-only `legal` and `medicine` toolkits** so client and patient data never leaves the machine.

<details>
<summary><b>Browse the 17 toolkits, 17 skill categories, workflows, and subagents</b></summary>

### Toolkits

| Toolkit | Field | MCP servers suggested |
| :--- | :--- | :--- |
| `security` | Security (defensive) | `semgrep`, `snyk`, `github` |
| `cloud-devops` | Cloud and DevOps | `docker`, `kubernetes`, `terraform`, `gcloud`, `aws`, `grafana` |
| `backend-apis` | Backend and APIs | `context7`, `postgres`, `redis`, `github`, `sentry`, `docker` |
| `web-frontend` | Web frontend | `chrome-devtools`, `context7`, `shadcn`, `figma`, `playwright`, `next-devtools` |
| `mobile` | Mobile apps | `context7`, `firebase`, `sentry`, `figma` |
| `data-science` | Data science and ML | `duckdb`, `jupyter`, `huggingface`, `bigquery`, `postgres`, `arxiv` |
| `legal` | Legal work | **none (local-only skills)** |
| `medicine` | Medicine and clinical work | **none (local-only skills)** |
| `research-writing` | Research and writing | `arxiv`, `fetch`, `pubmed`, `exa`, `notion` |
| `startup-founder` | Startup founder | `context7`, `stripe`, `supabase`, `vercel`, `posthog`, `linear` |
| `venture-capital` | Venture capital | `exa`, `fetch`, `notion`, `deepwiki` |
| `small-business` | Small business | `stripe`, `hubspot`, `shopify-dev`, `canva`, `notion` |
| `education` | Education and teaching | `fetch`, `notion`, `arxiv` |
| `design-branding` | Design and branding | `figma`, `canva` |
| `marketing-growth` | Marketing and growth | `exa`, `hubspot`, `posthog`, `canva` |
| `game-dev` | Game development | `context7`, `godot`, `unity`, `unreal`, `blender` |
| `video-social` | Video and social content | `elevenlabs`, `canva` |

### Key workflows

`/security-scan` · `/threat-modeling` · `/code-review` · `/verify` · `/pr-ready` · `/blueprint` · `/feature-dev` · `/tdd` · `/root-cause` · `/harness-audit` · `/ci-failure-triage` · `/release-management` · `/toolkit-setup` · `/checkpoint` · `/instinct-capture` (plus 55 more in [docs/CATALOG.md](docs/CATALOG.md)).

### Knowledge skill categories

Security & compliance (`eag-security`, 34) · AI, agents & ML (`eag-ai-ml`, 29) · Cloud, DevOps & SRE (`eag-cloud-devops`, 29) · Languages (`eag-languages`, 32) · Backend & APIs (`eag-backend-apis`, 23) · Frontend & web (`eag-frontend-web`, 23) · Data & DBs (`eag-data`, 22) · Testing & quality (`eag-testing-quality`, 16) · Industry incl. law & medicine (`eag-industry`, 26) · Dev tooling (`eag-dev-tooling`, 18) · Mobile & desktop (`eag-mobile-desktop`, 9) · Product/business (`eag-business`, 37) · Writing/research/education (`eag-writing-research`, 37) · Startups/VC/SMB (`eag-startups-smb`, 26) · Games (`eag-games`, 15) · Media & design (`eag-media-design`, 15) · Social media (`eag-social-media`, 12).

</details>

## Upgrading & Uninstall

- **From v1:** Run `eag install` (removes v1 symlinks safely, never deletes your files).
- **From source:** `git clone https://github.com/purvanshbhatt/everything-antigravity.git && cd everything-antigravity && ./install.sh` (Windows: `.\install.ps1`).
- **Uninstall:** `eag uninstall` removes installed plugins, hook bundles, and EAG entries from Claude/Cursor configs while preserving `~/.gemini/eag` (including audit receipts). Pass `--purge` to delete state too.

## Contributing

```bash
npm test                 # unit & integration tests (node:test, zero dependencies)
npm run validate         # frontmatter, tool names, rule triggers, links, budget
npm run cordon           # scan MCP configs with Cordon
npm run catalog          # regenerate docs/CATALOG.md
./install.sh --link      # develop against your checkout live
```

See [docs/SECURITY-CORE.md](docs/SECURITY-CORE.md), [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), [docs/AUTHORING.md](docs/AUTHORING.md), [docs/TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md), and [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT © Purvansh Bhatt
