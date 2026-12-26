# Changelog

All notable changes to Everything Antigravity (EAG) are documented in this file. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses [Semantic Versioning](https://semver.org/).

## [2.4.1] - 2026-12-26

Security & Containment Core release: dedicated `everything-antigravity/security` entry point, Cordon MCP/DCR scanner, opt-in fail-closed `--mode enforce`, Claude Code & Cursor hook parity, and Ed25519-signed hash-chained audit logs.

### Added

- **Dedicated security entry point (`everything-antigravity/security`).** Exports AgentShield, Cordon, audit logging, policy mode helpers, and multi-harness adapters without requiring any skills. Documented in [docs/SECURITY-CORE.md](docs/SECURITY-CORE.md).
- **Cordon MCP & DCR scanner (`eag cordon scan` / `eag cordon deprecations`).** Scans `.mcp.json`, `mcp_config.json`, `claude_desktop_config.json`, and `catalog.json` for hardcoded secrets, plaintext HTTP, unpinned `@latest` packages, shell wrappers, broad `/` or `.ssh` mounts, wildcard `autoApprove`, legacy HTTP+SSE transport, and **MCP 2026-07-28 Dynamic Client Registration (DCR) deprecation** (earliest removal **2027-07-28**, migrate to CIMD).
- **Fail-closed policy mode (`--mode enforce`, `EAG_MODE=enforce`, `eag mode set enforce`).** Unparseable input and hook errors deny and exit `2`, risky/`ask` commands, medium-confidence secrets, and private-credential reads escalate to `deny`, Cursor `failClosed: true` is configured, and signed audit logging is mandatory.
- **Claude Code & Cursor hook parity.** Full `PreToolUse`/`PostToolUse`/`Stop` adapter support in `scripts/lib/harness.js`, templates in `hooks/claude-settings.json` and `hooks/cursor-hooks.json`, and `eag install --target claude,cursor` merging cleanly with backups and exact uninstall.
- **Signed human-agent-tool audit log (`eag audit status|verify|tail|export`).** `PreToolUse` blocks/prompts and `PostToolUse` executions append Ed25519-signed (or HMAC-SHA256 via `EAG_AUDIT_KEY`), SHA-256 hash-chained JSONL receipts binding `(human_user, agent_id, tool_name, target_resource, policy_verdict, timestamp)` with automatic secret redaction.
- **Private credential read & MCP secret guards.** Blocks leaking credentials into outbound MCP tool arguments and flags reading `~/.ssh/id_*`, `.aws/credentials`, ADC JSON, and `.npmrc`.

### Changed

- **README leads with Security & Containment**; the 473-skill / 17-toolkit productivity pack is positioned cleanly below as an optional surface.
- `eag doctor` now reports policy mode, signed audit chain verification status, and Claude Code / Cursor hook installations.
- `npm-publish.yml` handles already-published race responses gracefully on consecutive `push` + `release` runs.

## [2.4.0] - 2026-12-10

Toolkits for each field, skills for investors, founders and small businesses, and automatic publishing.

### Added

- **Toolkits.** `eag toolkit list` and `eag toolkit plan <field>` print a per-field checklist: the skills to start with, up to three core MCP servers, Marketplace plugins and the apps those servers drive. There are 17 toolkits.
  - A plan adds nothing. It shows the live context budget first, and each server is added on its own with `eag mcp add <name>`.
  - The law and medicine toolkits list no MCP servers, so client and patient data stays local.
  - `/toolkit-setup` walks through the same plan inside Antigravity, one approved item at a time.
- **`eag mcp remove <name>`** undoes an added server after a preview and a backup.
- **MCP catalog: 53 → 66 servers** (57 official, 9 community), adding servers for game engines, 3D, design, audio and research.
- **Venture capital (7 skills):** deal screening, investment memos, due diligence, valuation, cap table modeling, term sheet review and portfolio monitoring.
- **Startups (9 skills):** fundraising process, data room, idea validation, go-to-market plan, runway and burn planning, accelerator applications, founder equity and vesting, incorporation checklist and board meetings.
- **Small business (10 skills):**
  - Money: bookkeeping, invoicing and collections, cash flow forecasting, quotes and proposals.
  - Customers: local SEO, reviews and reputation, small business marketing.
  - Operations: standard operating procedures, inventory and ordering, compliance calendar.
- **Brand (3 skills):** brand guidelines with a design-tokens file, brand messaging and brand naming.
- **A new `eag-startups-smb` index** for the venture, startup and small business skills.

### Changed

- **npm publishing is automatic.** When a new version reaches `main`, the publish workflow checks the registry and publishes it if it is not there yet. It uses npm trusted publishing when the repository is set as a trusted publisher, and the `NPM_TOKEN` secret otherwise.
- `api-design` is now slash-only, reached through `eag-backend-apis`, to keep the visible footprint flat.
- The finance skills state their limits up front: no investment, tax or legal advice, and no invented figures.

### Fixed

- `eag budget` no longer fails with a connection error when Antigravity leaves a stale daemon file behind. It tries the next one and says plainly when Antigravity is not running.

## [2.3.0] - 2026-12-06

76 new skills for security teams, medicine, law, students, teachers, social media, article writing and data analysis.

### Added

- **Security: red team, blue team and research (17 skills).**
  - Red team, for authorized engagements only: engagement planning, adversary emulation, purple-team exercises, pentest reporting and attack-surface mapping.
  - Research: vulnerability research, fuzzing, coordinated disclosure and CTF methodology.
  - Blue team: detection engineering, threat hunting, security incident response, SIEM log analysis, malware triage, phishing analysis, vulnerability management and system hardening.
- **Medicine (8 skills):** clinical documentation, evidence-based medicine, literature search, patient education, clinical reasoning, drug information lookup, medical coding and research protocols.
- **Law (8 skills):** contract drafting, research memos, document summaries, privacy policies and terms, intellectual property, litigation support, citations and open-source licensing.
- **Students (9 skills):** image to text and code, code translation, study guides and flashcards, exam prep, essay coaching, citations, math problem solving, lecture notes and lab reports.
- **Teachers (8 skills):** lesson planning, assessment design, rubrics and grading, differentiated instruction, worksheets, student feedback reports, programming autograders and LMS course setup.
- **Social media (10 skills) with a new `eag-social-media` index:**
  - Planning and formatting: content calendar, post formatting and analytics reporting.
  - Platforms: Instagram, TikTok, LinkedIn, X and Threads.
  - Video and audio: short-form video scripts, voiceover and audio, captions and clipping.
- **Article writing (8 skills):** articles, opinion pieces, case studies, whitepapers, press releases, headlines and hooks, fact-checking and voice matching.
- **Data analysis (5 skills):** data cleaning, statistical inference, regression modeling, survey analysis and analysis reports.
- **Councils (3 workflows):** `/debate-council`, `/editorial-council` and `/go-no-go-council`.

### Changed

- The medicine, law and red-team skills state their limits up front:
  - no medical or legal advice;
  - no invented doses, cases or citations;
  - written authorization before any offensive security step.
- `social-media` and `community-management` moved from the business index to the new social media index.
- `/skill-finder` knows the new index and the new fields.

## [2.2.0] - 2026-11-23

Fits Antigravity's context budget, plus 40 new skills and 46 new MCP servers.

### Fixed

- **EAG no longer pushes skills out of the agent's view.** Antigravity shares a 20,000-token budget across every plugin's model-visible skills, subagents and MCP tools, and drops the most expensive skills when it overflows. EAG 2.1 alone used about 64k tokens, so on a typical install most of its skills, and many from other plugins, were silently dropped. EAG now uses about 4.7k.

### Added

- **Index skills.** 16 generated `eag-*` skills, one per category plus `eag-workflows`. Each one lists its slash-only skills with paths, so the agent reads the right playbook on demand.
- **Slash-only skills.** 351 skills now carry `disable-model-invocation: true`. They still run as `/<name>` commands.
- **`eag budget`.** Reads the live budget from Antigravity's local language server. It shows the cost per plugin and which skills are being dropped. It talks only to 127.0.0.1 and never prints the session token.
- **40 new skills (367 in total, 66 workflows).** New workflows:
  - `/skill-finder`, `/idea-to-design`, `/design-interrogation`, `/slice-into-tickets`, `/throwaway-prototype`, `/context-driven-tracks` and `/fresh-context-loop`.
  - `/git-worktrees`, `/merge-conflict-resolution`, `/review-feedback-response`, `/regression-bisect`, `/bug-variant-hunt`, `/test-suite-audit` and `/cross-model-review`.
  - `/ci-failure-triage`, `/post-deploy-canary`, `/human-step-wizard`, `/recency-research`, `/advisor-council`, `/doc-co-writing` and `/docs-to-skill`.
  - Session modes: `/terse-mode`, `/focus-friendly-output`, `/yagni-minimalism` and `/socratic-tutor`.
- **15 new knowledge skills:**
  - Current-docs lookup, file-backed planning, PDF and Word documents, diagrams as code and interactive CLI driving.
  - Flaky-test triage, property-based testing and mutation testing.
  - Deep module design and defense-in-depth validation.
  - De-slopping AI prose, internal comms, generative art and AI search visibility.
- **MCP catalog: 7 → 53 servers**, grouped by category, with 50 official and 3 community servers.
  - Reference servers: filesystem, git, fetch and time.
  - Search, docs lookup, project management, observability and databases.
  - Cloud, design, payments and coding tools.
  - Remote servers use the `url` key, and community servers are marked in `eag mcp list`.
- **Validator budget gate.** The build fails when:
  - a visible skill's description is over 220 characters;
  - a subagent description is over 160 characters;
  - a slash-only skill is in no index;
  - EAG's visible footprint passes 6,000 tokens.

### Changed

- Subagent and core-skill descriptions are shorter, at most 160 and 220 characters.
- CI now also checks that the generated index skills are up to date.
- `docs/AUTHORING.md` documents the visibility rules, and `docs/TROUBLESHOOTING.md` covers two new problems:
  - skills that never get used;
  - Antigravity reloading mid-task.

## [2.1.0] - 2026-11-22

Coverage for every major field, not just software engineering.

### Added

- **248 new skills (327 in total), in 15 catalog categories.** Highlights:
  - 32 language and runtime skills.
  - 23 frontend and 9 mobile/desktop skills.
  - 22 backend and API skills, and 17 data and database skills.
  - 29 AI and ML skills.
  - 29 cloud, DevOps and SRE skills (Google Cloud first, plus AWS and Azure essentials).
  - 16 security and compliance skills.
  - 10 industry verticals, 15 games skills and 14 media and design skills.
  - 35 product, growth and business skills.
  - 10 writing, research and education skills.
- **15 new slash-command workflows (41 in total):** `/write-spec`, `/explain-code`, `/framework-migration`, `/dockerize`, `/perf-audit`, `/a11y-audit`, `/postmortem`, `/architecture-decision`, `/api-scaffold`, `/ui-polish`, `/research-synthesis`, `/threat-modeling`, `/issue-triage`, `/release-management` and `/dependency-upgrades`.
- **30 new subagents (53 in total):**
  - Language reviewers for Java, Kotlin, Rust, C++, C#, Swift, Dart, PHP, Ruby, React and SQL.
  - Build resolvers for JVM, Rust, C++, .NET and mobile.
  - Frontend, backend, mobile, data, ML and SRE engineers.
  - Incident commander, product manager, UX designer, technical writer, data analyst, compliance auditor, migration specialist and deep researcher.
- **9 new glob-scoped rules (30 in total):** Ruby, PHP, React, Elixir, Scala, Protobuf, GraphQL, notebooks and Markdown docs.
- `scripts/categories.json` drives the catalog grouping in `docs/CATALOG.md`.

### Fixed

- The secret scanner no longer flags values that are only an environment-variable reference, such as `--password="$DB_PASSWORD"`, `%DB_PASSWORD%` or `$env:API_KEY`.

## [2.0.0] - 2026-11-20

A ground-up rebuild as a native Antigravity plugin.

### Added

- **Native plugin.**
  - The repository root is now a valid Antigravity plugin: `plugin.json` with logo and suggested prompts, plus `hooks.json`, `skills/`, `agents/` and `rules/`.
  - In v1 the installed plugin contained no components at all.
- **Skills: 79 in total.**
  - 26 slash-command workflows: `/blueprint`, `/feature-dev`, `/tdd`, `/code-review`, `/build-fix`, `/verify`, `/root-cause`, `/refactor-clean`, `/test-coverage`, `/e2e`, `/codebase-onboard`, `/checkpoint`, `/session-save`, `/session-resume`, `/deep-work`, `/orchestrate`, `/instinct-capture`, `/instincts`, `/harness-audit`, `/skill-create`, `/pr-ready`, `/update-docs`, `/security-scan`, `/game-build`, `/video-render` and `/marketing-launch`.
  - New knowledge skills: `gemini-api`, `google-adk`, `antigravity-customization`, `mcp-server-development`, `prompt-engineering`, `agent-evals`, `rag-pipelines`, `llm-cost-routing`, `frontend-react-nextjs`, `web-performance`, `accessibility-a11y`, `auth-patterns`, `python-fastapi`, `golang-services`, `rust-systems`, `browser-automation`, `docker-containers`, `kubernetes-gke`, `terraform-iac`, `ci-cd-github-actions`, `observability-otel`, `git-workflow` and `documentation-writing`.
- **Subagents: 23 in total.** Each has Antigravity frontmatter, a least-privilege tool set and a model tier (`flash`, `pro` or `inherit`). New agents:
  - `planner`, `build-error-resolver`, `refactor-cleaner`, `doc-updater`, `e2e-runner` and `performance-optimizer`.
  - `silent-failure-hunter`, `codebase-explorer`, `typescript-reviewer`, `python-reviewer` and `go-reviewer`.
  - `gemini-ai-engineer` and `accessibility-auditor`.
- **Rules.**
  - An always-on core, `rules/AGENTS.md`, at about 1.1k tokens.
  - 16 glob-scoped language rules and 4 `model_decision` rules.
- **Hooks**, verified against a live `agy` agent:
  - A PreToolUse guard that denies catastrophic commands and force-asks before risky ones.
  - The guard also blocks real-looking keys in source files (`.env` files are allowed) and asks on low-confidence matches.
  - A PostToolUse tracker.
  - SessionStart memory and instinct injection.
  - A Stop hook that saves session summaries and runs the verify gate.
  - A PreInvocation compaction nudge.
- **Hook profiles:** `minimal`, `standard` and `strict`, set with `eag profile set`, plus `EAG_DISABLED_HOOKS` for single features.
- **Continuous learning:** confidence-weighted instincts (`eag instincts …`), with promotion to project skills and team export and import.
- **`eag` CLI** (Node, zero dependencies): `install`, `uninstall`, `doctor`, `status`, `update`, `validate`, `list`, `profile`, `sessions`, `instincts`, `shield`, `compact` and `mcp`.
- **One-stop installer:**
  - Installs a clean plugin bundle, and the Gemini CLI extension when Gemini CLI is detected.
  - Can optionally mirror skills into Cursor or Codex.
  - Supports dry runs, safely migrates v1 installs, backs up previous copies, refuses to overwrite foreign plugins, smoke-tests the hooks, and records its own files so uninstall is exact.
- **Gemini CLI support (beta):** `gemini-extension.json` and `hooks/hooks.json` with a snake_case payload adapter.
- **Vetted MCP catalog** (`eag mcp list|show|add`), which always previews and backs up your config before writing.
- **Tooling for contributors:** a repository validator (`npm run validate`), a catalog generator (`docs/CATALOG.md`), `docs/AUTHORING.md`, `docs/ARCHITECTURE.md`, and a `node:test` suite for hooks, installer, CLI and validator.

### Changed

- v1 slash commands became workflow skills, renamed so they don't shadow Antigravity built-ins:

  | v1 | v2 |
  | :--- | :--- |
  | `/plan` | `/blueprint` |
  | `/boost` | `/deep-work` |
  | `/learn` | `/instinct-capture` |
  | `/review` | `/code-review` |
  | `/audit` | `/security-scan` |

- Every v1 skill was rewritten. Each went from about 1.2 KB to 7–11 KB, with workflows, Check steps, anti-patterns, a verification checklist and references.
- `bin/eag.js` is now a Node CLI. Node.js 18+ is the only requirement.
- `index.js` exposes the new libraries; the v1 function names still work as aliases.

### Removed

- `commands/`: replaced by workflow skills. Antigravity workflows are deprecated.
- `plugins/everything-antigravity/`: the root is now the plugin.
- `.antigravity/marketplace.json`: undocumented format, and it pointed at the wrong organization.
- The v1 MCP configs that referenced packages that don't exist. They are replaced by `mcp-configs/catalog.json`.
- `bin/eag.sh`.
- The Python toolkit (`src/`, `pyproject.toml`, Python tests) and the v1 Python `examples/`. The Node CLI covers the scanner (`eag shield`) and the compactor (`eag compact`).
- `marketing/`, `Makefile` and `.npmignore`. The `files` list in `package.json` defines the npm package.

## [1.0.0] - Initial release

### Added

- **Core engine:** the `AgentShield` security scanner, `ContextCompactor` and `AntigravityOrchestrator`.
- **Skills:** 30 across business and marketing, security, engineering, game development, multimedia and video, and Antigravity orchestration.
- **Subagents:** 10 agent definitions.
- **Workflow commands:** `/boost`, `/review`, `/audit`, `/feature-dev`, `/game-build`, `/video-render`, `/marketing-launch` and `/checkpoint`.
- **Installers:** symlink-based installers for POSIX and Windows.
