---
name: purple-team-exercise
disable-model-invocation: true
description: >-
  Runs a collaborative purple team exercise: red and blue work through
  agreed ATT&CK techniques one at a time, record whether each was blocked,
  alerted, logged or missed, classify the detection gap, fix it and retest.
  Use when planning or facilitating a purple team session, tracking
  detection gaps, validating new detection rules, or turning red team
  findings into measured detection coverage.
---

# Purple Team Exercise

Run attack and detection as one open loop: execute a known technique, look
together at what the defenders saw, fix the gap, run it again. The output is
not a list of compromises but a tracked set of detections that were proven to
fire, with dates.

**Authorization gate.** Before scheduling anything, ask for (1) the written
scope naming the hosts, accounts and time window, (2) the rules of engagement,
including what is prohibited, and (3) a named contact who owns the environment
and can halt the session. If any is missing, stop and ask;
`red-team-engagement-planning` produces them. A purple team is cooperative, but
it still executes attack techniques on real systems and needs the same
sign-off.

## When to use

- Planning or facilitating a purple team session with security operations and an offensive tester.
- Converting red team or penetration test findings into detections that are proven to fire.
- Validating a new or changed detection rule, log source or endpoint policy.
- Building a recurring detection regression run after pipeline or tooling changes.

## When not to use

- Written scope, RoE or a named owner is missing: stop and get them first.
- Selecting techniques from a threat profile: do that in `adversary-emulation`, then bring the plan here.
- An unannounced test of the response process: that is a red team engagement, see `red-team-engagement-planning`.
- A real alert is being investigated: use `incident-response`.
- Reviewing how a past incident was handled: use `/postmortem`.
- General instrumentation and tracing of applications: use `observability-otel`.

## Workflow

1. **Pass the authorization gate.** Record the scope, RoE and owner in the exercise tracker header. Confirm the test hosts carry the same sensors, log forwarding and policies as production; otherwise results do not transfer.

   **Check:** The tracker header names the authorizer, window, hosts and stop contact.

2. **Set the detection questions.** Choose 10 to 20 techniques from the threat model, an `adversary-emulation` plan or past incidents. Phrase each as a question: "Do we alert when a new local administrator is created on a server?" Agree the time box; a first session is usually one day.

   **Check:** Every technique has an ATT&CK ID, a reviewed test procedure and a cleanup step.

3. **Baseline before executing.** For each technique the blue team writes its prediction: which log source, which rule, which outcome. Map existing rules to ATT&CK IDs. This baseline is the "before" in the report.

   **Check:** The predicted outcome column is complete, including honest "no detection expected" entries.

4. **Prepare roles, tools and the room.** Assign the roles in the table below. Open one shared channel. Use a tracker (VECTR, or a table kept with `write_to_file` in the repository) with the fields listed below. Prove the log pipeline with a benign canary event.

   **Check:** The canary event appears in the SIEM, and everyone can see the tracker.

5. **Run the loop, one technique at a time.**

   1. Red announces the technique, host and time.
   2. Red executes the reviewed procedure, with the owner's go.
   3. Blue searches: was telemetry produced, did it arrive centrally, did a rule fire, did the alert carry enough context to triage?
   4. Record the outcome with UTC times and evidence links.
   5. Classify the gap using the table below.
   6. Fix now if it takes under about 30 minutes; otherwise open a ticket with an owner.
   7. Retest after the fix, then clean up and verify removal.

   Do not start the next technique until the current one is cleaned up.

   **Check:** Each tracker row has execution time, outcome, gap class and cleanup confirmation.

6. **Engineer detections as code.** Each new or changed rule is a reviewed change containing: the rule (Sigma or the SIEM's native format), the ATT&CK tag, the test case that triggers it, a false-positive check against recent historical data, severity, and a link to the triage runbook. Open it as a pull request.

   **Check:** The rule fires on the test and produced an acceptable alert volume over the look-back period the team agreed.

7. **Retest properly.** Rerun the identical procedure, then one variation of the same technique. A rule that matches only the test tool's file name or a fixed string has detected the test, not the behaviour.

   **Check:** The tracker records the retest date and result for both the original and the variation.

8. **Measure and report.** Report coverage before and after, time from execution to alert, alerts that were triaged correctly, and open gaps with owners and due dates. Present it as a walkthrough artifact; ask before sending it outside the team.

   **Check:** Every "Logged only" or "Missed" row has a ticket, an owner and a date, or a recorded risk acceptance.

9. **Close and schedule regression.** Verify cleanup against the baseline. Pick the safe subset of tests to rerun after detection pipeline changes or on a fixed cadence, and record who runs it.

   **Check:** The environment owner confirms cleanup, and the next regression date is on the calendar.

## Reference

### Roles

| Role | During the loop |
| :--- | :--- |
| Facilitator | Keeps the pace, enforces one technique at a time, maintains the tracker |
| Red operator | Executes the reviewed procedure, logs times, runs cleanup |
| Blue analyst | Searches telemetry and alerts, judges whether triage would succeed |
| Detection engineer | Writes or fixes rules, runs the false-positive check |
| Log or platform engineer | Fixes missing telemetry and forwarding |
| Environment owner | Gives the go, holds stop authority, confirms cleanup |

### Gap classes and fixes

| Class | Evidence | Typical fix | Owner |
| :--- | :--- | :--- | :--- |
| No telemetry | Nothing recorded on the host or service | Enable the audit policy, sensor or log source | Platform |
| Not centralized | Event exists locally, not in the SIEM | Forwarding, parsing, field mapping, retention | Log pipeline |
| No analytic | Event is searchable, no rule covers it | Write the detection with its test | Detection engineering |
| Analytic did not fire | A rule exists but missed | Fix logic, field names or an over-broad exclusion | Detection engineering |
| Alert not actionable | Fired with low severity or missing context | Severity, enrichment, runbook | Security operations |
| Response too slow or wrong | Alert handled late or incorrectly | Playbook, training, automation | Incident response |
| Blocked | A preventive control stopped it | Confirm the block is logged and alerted | Control owner |

Fix in pipeline order: telemetry first, then centralization, then analytics, then triage. A rule cannot fire on data that never arrives.

### Tracker fields

| Field | Notes |
| :--- | :--- |
| Technique | ATT&CK ID, name, tactic |
| Procedure | Library test and number, host, privilege |
| Predicted outcome | Written by blue before execution |
| Execution time | UTC start and end |
| Actual outcome | Blocked, Alerted, Logged only or Missed |
| Evidence | Query, alert ID or screenshot link; redact secrets |
| Gap class | From the table above |
| Fix | Pull request or ticket, owner, due date |
| Retest | Date and result, original and variation |
| Cleanup | Command or revert, verified by whom |

### Metrics that mean something

| Metric | Definition | Caution |
| :--- | :--- | :--- |
| Detection coverage | Techniques with outcome Alerted or Blocked, over techniques tested | Coverage of tested procedures only; say so |
| Time to alert | Execution time to alert creation | Report the median and the worst case |
| Triage success | Alerts an analyst correctly classified from the alert alone | Needs an honest analyst, not the rule author |
| Gap closure | Gaps fixed and retested, over gaps found | Count only retested fixes |
| Regression rate | Previously passing tests that now fail | The reason to rerun on a schedule |

### Tooling commonly used

Atomic Red Team and MITRE Caldera for reviewed test procedures, ATT&CK Navigator for coverage layers, VECTR for tracking, Sigma for portable rules. Read any test definition with `view_file` before it runs, and confirm current usage in each project's documentation.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Red runs a whole chain, then debriefs | One technique, observe, record, then the next | The learning is in the immediate comparison |
| Mark a gap "fixed" when the rule is merged | Retest and record the date | Unverified fixes fail quietly |
| Key a rule to the test tool's name or path | Detect the behaviour; retest with a variation | The first real variation walks past |
| Keep score as red versus blue | Score the detections, not the people | Blame stops analysts from admitting misses |
| Test on hosts without production sensors | Mirror production logging and policy | Results from a different stack do not transfer |
| Skip the baseline prediction | Record expectations first | Without "before" there is no measured improvement |
| Ship a rule without a false-positive check | Run it over historical data first | A noisy rule is disabled within a week |
| Leave test artifacts for "next time" | Clean up after each technique | Leftovers become real exposure and false alerts |
| Report coverage as a single percentage | State which procedures were tested | One procedure per technique is a sample, not proof |

## Verification checklist

- [ ] Written scope, RoE and a named environment owner are recorded in the tracker.
- [ ] Every technique had a reviewed procedure, a prediction and a cleanup step before it ran.
- [ ] The log pipeline was proven with a canary event.
- [ ] Each row has an outcome, evidence, gap class and cleanup confirmation.
- [ ] Every fix is a reviewed change with a test case and a false-positive check.
- [ ] Fixed gaps were retested with the original procedure and a variation.
- [ ] Open gaps have a ticket, an owner and a date, or a recorded risk acceptance.
- [ ] The report was shared only after user confirmation, and a regression run is scheduled.

## Related

- Knowledge: `adversary-emulation`, `red-team-engagement-planning`, `pentest-reporting`, `incident-response`, `observability-otel`, `runbooks-oncall`, `meeting-facilitation`.
- Workflows: `/postmortem`, `/threat-modeling`.
- Agents: `security-guard`, `sre-engineer` (log pipeline fixes), `incident-commander`.
