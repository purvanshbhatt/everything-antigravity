# Security Policy

## Supported versions

| Version | Supported |
| :--- | :--- |
| 2.x | Yes |
| 1.x | No. Upgrade with `eag install`, which migrates a v1 install safely. |

## Reporting a vulnerability

Please report vulnerabilities privately through [GitHub Security Advisories](https://github.com/purvanshbhatt/everything-antigravity/security/advisories/new). Do not open a public issue for anything security-sensitive.

Include the following:

- the affected file or command;
- the hook profile (`eag profile get`);
- the agent surface: Antigravity App, IDE, `agy` CLI, or Gemini CLI;
- a minimal reproduction.

Guard bypasses are in scope. An example is a destructive command or a real credential that the pre-tool hook lets through under the `standard` profile.

## What EAG protects against, and what it doesn't

EAG's hooks are a safety net for agent mistakes, not a sandbox.

- **What they do.** They deny a short list of catastrophic commands, ask before risky ones, and block real-looking credentials from being written into source files.
- **What they can't do.** A determined process can bypass them, for example by encoding a command or writing through another tool.
- **Untrusted code.** For that, use isolation as well. See the `sandbox-isolation` skill and the `agy --sandbox` flag.

To check a command, file, MCP config, or audit log yourself:

```bash
eag shield --cmd "<command>" [--mode enforce]
eag shield --file <path>
eag cordon scan . --fail-on high       # checks secrets, SSE, and July 2027 MCP DCR deprecation
eag audit verify                       # verifies Ed25519 / HMAC-SHA256 hash-chained receipts
```

All commands exit `1` on findings or tampered receipts, so they can gate CI or pre-commit hooks.

## Fail-closed enforcement (`--mode enforce`)

By default EAG hooks run in `advisory` mode (fail-open on hook errors so interactive editors never stall). For CI, enterprise deployments, or stricter containment, enable fail-closed mode with `eag mode set enforce`, `EAG_MODE=enforce`, or `eag install --target antigravity,claude,cursor --mode enforce`. In `enforce` mode, malformed payloads and internal hook errors deny the tool call and exit `2`, risky/`ask` actions escalate to `deny`, Cursor `failClosed` is set to `true`, and signed audit logging is mandatory. See [docs/SECURITY-CORE.md](docs/SECURITY-CORE.md).
