---
name: adversary-emulation
disable-model-invocation: true
description: >-
  Turns a publicly documented threat profile into a lab or explicitly
  authorized test plan mapped to MITRE ATT&CK, where every technique is
  paired with the telemetry and detection it should trigger and with its
  cleanup. Use when building an emulation plan from threat intelligence,
  choosing ATT&CK techniques to validate detections, or preparing test
  cases with Atomic Red Team or Caldera for a lab.
---

# Adversary Emulation

Translate what is publicly known about a threat group into a small, safe set of
test cases, each written as a prediction: "when this technique runs, this log
appears and this detection fires". The value is the measured gap between the
prediction and the result, so nothing here is tuned to avoid being seen.

**Authorization gate.** Emulation runs only in a lab the user controls or in an
environment covered by written authorization. Before writing procedures, ask
for (1) the written scope naming the lab or the authorized hosts, (2) the rules
of engagement, and (3) a named contact who owns the environment and can stop
the test. If any is missing, stop and ask; `red-team-engagement-planning`
produces all three. Building the paper plan from public sources may proceed
meanwhile, execution may not.

## When to use

- Building a test plan from a threat intelligence report, an advisory or an ATT&CK group page.
- Choosing which techniques to run to validate detections for a sector-relevant threat.
- Preparing technique test cases for a lab with Atomic Red Team, MITRE Caldera or a published emulation plan.
- Producing an ATT&CK coverage layer that shows what is detected, logged or missed.

## When not to use

- No lab and no written authorization: stop at the paper plan.
- Scoping, legal sign-off and safety stops for a whole engagement: use `red-team-engagement-planning`.
- Running the plan side by side with defenders and tuning rules: use `purple-team-exercise`.
- Testing one web application: use `web-pentest-authorized`.
- Analyzing a design for threats with no execution: use `/threat-modeling`.
- Requests for new attack tooling, ways to avoid detection, or material aimed at real people: out of scope for this skill.

## Workflow

1. **Pass the authorization gate and fix the environment.** Record the scope document, RoE and contact. Prefer a lab: isolated network, snapshots, synthetic data, no production credentials, and the same logging and endpoint policy as production so results transfer.

   **Check:** You can name the hosts, the owner and how to revert them. If not, stop.

2. **Choose the threat profile from public sources.** Pick a group that plausibly targets the organization's sector and platforms. Use MITRE ATT&CK group and software pages, government advisories (for example CISA), vendor reports, and the Center for Threat-Informed Defense Adversary Emulation Library. Record each source and its date; old reporting describes old behaviour.

   **Check:** The plan lists at least two independent public sources, each with a date.

3. **Extract techniques.** For every reported behaviour write one row: tactic, ATT&CK technique and sub-technique ID, the behaviour as the source describes it, and the citation. Build an ATT&CK Navigator layer from the rows.

   **Check:** Every row has an ATT&CK ID and a citation. Behaviours you could not map are listed separately, not dropped.

4. **Filter for relevance and safety.** Keep techniques that match the platforms in scope and that the RoE allows. Apply the "what stays out" table below: destructive, real-person and evasion-development items are replaced by safer stand-ins or by a tabletop discussion. Aim for 10 to 25 techniques across the kill chain rather than everything reported.

   **Check:** Each dropped technique has a reason and, where possible, a safe stand-in.

5. **Select a reviewed public procedure for each technique.** Use an existing test from Atomic Red Team, Caldera's abilities or a published emulation plan instead of writing new tooling. Open the test definition with `view_file` and read it fully: what it executes, what it changes, which prerequisites it needs and what its cleanup does.

   **Check:** For every test you can state in one sentence what it runs and what it leaves behind.

6. **Pair each technique with its expected detection, before running anything.** Fill the plan row: expected telemetry (data source and event), expected analytic (rule name or query), expected outcome on the scale below, and the owner of that detection. Write "none expected: gap" when there is no detection; an honest empty prediction is a finding.

   **Check:** No row has an empty detection or cleanup cell.

7. **Prepare and prove the lab.** Take snapshots. Restrict outbound traffic to lab-controlled hosts. Run one benign canary action and confirm its event reaches the SIEM, so a later "missed" result means a detection gap and not a broken log pipeline.

   **Check:** The canary event is visible centrally with the correct host and time.

8. **Write the run sheet and execute one technique at a time.** Order by kill-chain phase. For each: announce, run, wait for telemetry, record the outcome with UTC times, clean up, verify cleanup. Ask the user to confirm each execution; use `run_command` only on lab hosts.

   ```powershell
   # Invoke-AtomicRedTeam on a lab host only
   Invoke-AtomicTest T1082 -ShowDetailsBrief              # list the tests for a technique
   Invoke-AtomicTest T1082 -TestNumbers 1 -CheckPrereqs   # verify prerequisites
   Invoke-AtomicTest T1082 -TestNumbers 1                 # run one test
   Invoke-AtomicTest T1082 -TestNumbers 1 -Cleanup        # run its cleanup
   ```

   **Check:** The run sheet has a start time, outcome and cleanup confirmation for every executed row.

9. **Score and hand over.** Colour the Navigator layer by outcome, list every gap with its class (no telemetry, no analytic, analytic did not fire, alert not triaged) and pass the gaps to `purple-team-exercise` for fixing and retest. Report with `pentest-reporting` conventions.

   **Check:** Predicted and actual outcomes are both recorded, and each difference has an owner.

10. **Clean up and restore.** Revert snapshots or run every cleanup, then verify: no test accounts, files, scheduled jobs, services or firewall changes remain, and lab credentials are rotated.

    **Check:** A second person, or a scripted comparison against the pre-test baseline, confirms the environment is clean.

## Reference

### Plan row (one per technique)

| Field | Content |
| :--- | :--- |
| ID and tactic | ATT&CK technique or sub-technique ID, tactic |
| Source | Public report or page, with date |
| Procedure | Library test name and number; one-sentence description |
| Preconditions | Host, privilege level, prerequisites |
| Expected telemetry | Data source and event that should be produced |
| Expected detection | Rule or query name, severity, owner |
| Expected outcome | Blocked, Alerted, Logged only or Missed |
| Actual outcome | Filled during the run, with UTC time and evidence link |
| Cleanup | Command or snapshot revert, plus how removal is verified |

### Outcome scale

| Outcome | Meaning | Follow-up |
| :--- | :--- | :--- |
| Blocked | A control stopped the action | Confirm the block is logged and alerted |
| Alerted | An alert reached the analyst queue with the right context | Check severity and runbook |
| Logged only | Telemetry exists centrally but no alert | Detection engineering backlog |
| Missed | No central telemetry | Logging backlog first, then detection |

### Telemetry to expect by ATT&CK data component

| Data component | Windows examples | Linux and cloud examples |
| :--- | :--- | :--- |
| Process creation | Security event 4688 with command line; Sysmon event 1 | auditd `execve` records; eBPF-based sensors |
| Script execution | PowerShell script block logging, event 4104 | Shell auditing through auditd |
| Network connection | Sysmon event 3; host firewall logs | VPC flow logs; eBPF sensors |
| File creation | Sysmon event 11 | auditd file watches |
| Logon session | Security event 4624 | `sshd` and PAM authentication logs |
| Cloud API call | Azure Activity Log | AWS CloudTrail; Google Cloud Audit Logs |

Confirm event IDs and field names against the current vendor documentation and what the environment actually collects.

### What stays out, and the safe stand-in

| Technique class | Handling in this skill |
| :--- | :--- |
| Impact: encryption, wiping, service disruption | Tabletop discussion, or an inert simulation on throwaway lab data; never on shared systems |
| Initial access through real people | Not emulated; start from a foothold the environment owner provides |
| Credential access | Lab accounts created for the test only; never real user credentials or real secrets |
| Defense evasion | No custom evasion is developed; record the technique as a detection requirement for the blue team |
| Persistence | Library tests with a cleanup step only; removal verified against the baseline |
| Exfiltration | Synthetic data to a lab-controlled destination |
| New malware or implants | Not written; use reviewed public test libraries |

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Run tests on a workstation "just to see" | Lab or written authorization, every time | A harmless test still alters hosts and triggers response |
| Execute a library test without reading it | Read the definition and its cleanup first | Tests download tools, add accounts or change settings |
| Write detections' expectations after the run | Predict first, then compare | Post-hoc expectations always match |
| Emulate everything ever reported | 10 to 25 techniques chosen for relevance | Depth per technique beats a wide unchecked list |
| Treat one passing test as coverage of a technique | Note which procedure was tested | One technique has many procedures |
| Tune a procedure until nothing fires | Record the outcome as observed | The goal is to measure detection, not to defeat it |
| Skip the canary check | Prove the log pipeline before testing | Otherwise "missed" is ambiguous |
| Attribute activity to a named group in the report | Say "emulated behaviours reported for the group" | Emulation is not attribution |

## Verification checklist

- [ ] Written scope, RoE and a named environment owner are recorded.
- [ ] The threat profile cites dated public sources.
- [ ] Every technique row has an ATT&CK ID, a reviewed procedure, expected telemetry, expected detection and cleanup.
- [ ] Destructive, real-person and evasion-development items were excluded or replaced with safe stand-ins.
- [ ] The log pipeline was proven with a canary before execution.
- [ ] Predicted and actual outcomes are recorded for every executed technique.
- [ ] Gaps were handed over with a class and an owner.
- [ ] Cleanup was verified against the pre-test baseline and lab credentials rotated.

## Related

- Knowledge: `red-team-engagement-planning`, `purple-team-exercise`, `pentest-reporting`, `sandbox-isolation`, `observability-otel`, `incident-response`.
- Workflows: `/threat-modeling`.
- Agents: `security-guard` (review each test definition before it runs), `sre-engineer` (lab and log pipeline).
