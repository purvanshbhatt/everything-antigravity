---
name: go-no-go-council
disable-model-invocation: true
description: >-
  Runs a release or launch readiness review: engineering, QA, security,
  operations, support and legal or compliance seats each get their own
  subagent, check agreed criteria against real evidence and report go,
  conditional or no-go. A chair compiles one decision record with blockers,
  conditions, owners and rollback readiness, and the human decides. Use before
  a production release, launch or migration cutover. Invoke with
  /go-no-go-council.
---

# Go/No-Go Council

Launches fail most often on something nobody was asked about: an unrehearsed
rollback, an unbriefed support team, an unreviewed data flow. This council asks each function the same
question, "are your criteria met, and what is the evidence?", in separate
subagents so one seat's optimism cannot colour another's. A chair turns the
answers into one record ending in go, go with conditions or no-go.
The council recommends; a named human decides, and nothing is deployed by this
workflow.

Usage: `/go-no-go-council <release or launch>`, for example `/go-no-go-council "v3.2 to production on Thursday, 10% rollout first"`.

## When to use

- Before a production release with user-visible, data or infrastructure changes.
- Before a public launch, a migration cutover, a pricing or billing change, or enabling a feature flag for everyone.
- "Are we ready to ship?", "run a launch readiness review", "go/no-go for Thursday".
- A release that needs a written sign-off record for audit or absent stakeholders.

## When not to use

- A routine change behind normal checks: `/verify` and `/pr-ready` are enough.
- Cutting the version, changelog and tag: `/release-management` (run this council first when the release is risky).
- Watching the deploy once it is out: `/post-deploy-canary`.
- Choosing between options: `/advisor-council`. Testing one claim: `/debate-council`.
- A live outage: `incident-response`.

## Workflow

1. **Scope the launch and name the decision owner.** Record what ships (version, commit range, flags, migrations, configuration), when, to whom (percent rollout, regions, customer tiers), what cannot be undone, and the person who will make the call. For a low-risk change say so and suggest `/verify` instead; drop seats that plainly do not apply and note why.

   **Check:** The scope fits in a short paragraph, the irreversible parts are listed, and the decision owner is a named person.

2. **Agree the exit criteria before gathering evidence.** For each seat, list criteria from the table under Reference, adapted to this launch, each marked must-have or should-have with a threshold where one applies ("no open severity-1 defects", "rollback rehearsed in staging"). The user confirms the list. Criteria do not change after evidence comes in; if one must change, record who changed it and why.

   **Check:** Every seat has written criteria with must-have marks, confirmed by the user, dated before the review round.

3. **Collect evidence pointers.** Gather where proof lives: CI runs, test and coverage reports, scan output, load-test results, dashboards, runbooks, the rollback plan, release notes, support articles, privacy or contract reviews. Evidence is something a seat can open and read: a file, a command's output, or a link or export the user supplies. An assurance with nothing to open counts as unverified.

   **Check:** Each must-have criterion has an evidence pointer or is marked "no evidence yet".

4. **Run the seat reviews independently.** Delegate each seat to its own subagent, in parallel, with the scope, only that seat's criteria, the evidence pointers and the report format. Seats read with `view_file` and `grep_search` and may run read-only checks with `run_command` (tests, scans, `git log`, dry runs); they never deploy, migrate, change flags or edit files. Matching subagents can take seats: `code-reviewer` or `backend-engineer` for engineering, `test-engineer` for QA, `security-guard` for security, `sre-engineer` for operations, `compliance-auditor` for legal or compliance. Each seat returns a status per criterion with its evidence, then its seat status.

   **Check:** Every seat reported each criterion as met, not met or unverified with a cited artifact, and no seat saw another's report.

5. **Compile as chair, without averaging.** Apply the decision rules under Reference: one unmet must-have is a no-go regardless of how many seats said go. Convert each gap into a blocker (must be fixed first) or a condition (specific action, owner, deadline, and how it will be verified). Assess rollback on its own line: is there a tested path back, how long does it take, and what about data written in the meantime? Where seats disagree on a fact, show both; the stricter reading holds.

   **Check:** The recommendation follows mechanically from the rules, and every blocker and condition has an owner and a date.

6. **Present the decision record to the decision owner.** Show the recommendation, the seat table, blockers, conditions, accepted risks and rollback triggers. The owner decides go, go with conditions or no-go. If the owner proceeds against an unmet must-have, record it as an explicit risk acceptance with their name, the reason and the date; never mark the criterion as met. Do not tag, deploy, publish or enable anything as part of this workflow.

   **Check:** The record states the decision, who made it and when, and distinguishes the council's recommendation from the human's decision.

7. **Record and follow through.** Save the record where the user wants it (for example `docs/releases/go-no-go-<version>.md`) with `write_to_file`. Turn conditions into tracked tasks. When a condition closes, re-run only the affected seat and update the record. On a go, hand over to `/release-management` and `/post-deploy-canary` with the rollback triggers; on a no-go, list what must change before the next review.

   **Check:** The record is saved, conditions are tracked with owners, and the next step for either outcome is stated.

## Reference

### Seats, typical criteria and evidence

| Seat | Typical must-have criteria | Evidence to open |
| :--- | :--- | :--- |
| Engineering | Scope frozen and merged; CI green on the release commit; migrations reversible or forward-compatible; feature flags and defaults set; no known severity-1 defect | CI run for the commit, migration files, flag configuration, issue tracker export |
| QA | Test plan executed; regression and critical-path end-to-end tests pass; open defects triaged with severities; performance within the agreed budget | Test reports, defect list, load-test output |
| Security | Dependency and secret scans clean or triaged; authentication and authorization changes reviewed; threat model updated for new surfaces; no secrets in the diff | Scan output, review notes, `/security-scan` report |
| Operations | Dashboards and alerts cover the change; runbook updated; rollback rehearsed with a measured time; capacity checked; on-call aware and staffed; staged rollout plan | Dashboards the user exports, runbook file, rollback rehearsal notes, rota |
| Support | Help articles and internal notes ready; support team briefed; known issues and workarounds listed; customer communication drafted; status page plan | Draft articles, briefing note, announcement draft |
| Legal or compliance | Personal data flows reviewed and minimized; terms, licences and third-party notices updated; regulated claims checked; accessibility and regional requirements considered | Privacy review, licence report, checklist signed by a qualified person |

The legal or compliance seat checks that the required reviews happened and flags gaps for a qualified person; it does not give legal advice.

### Seat brief and report format

```markdown
You hold the <Seat> seat in a launch readiness review. Judge only your criteria, only from evidence
you can open. Be conservative: if you cannot open proof, the status is "unverified", not "met".
Read-only: do not deploy, migrate, change flags or edit files.
Launch: <scope, date, rollout, irreversible parts>
Criteria: <id, text, must-have or should-have, threshold>
Evidence pointers: <paths, commands, user-supplied exports>

Return:
| Criterion | Must-have | Status | Evidence | Note |
| :--- | :--- | :--- | :--- | :--- |
| ENG-1 CI green on release commit | yes | met, not met or unverified | <file or command and what it showed> | ... |
Seat status: GO | GO WITH CONDITIONS | NO-GO
Conditions: <action; suggested owner; needed by; how to verify>
Risks for the decision owner: <up to 3>
```

### Decision rules

| Situation | Outcome |
| :--- | :--- |
| Any must-have is "not met" | NO-GO until fixed, or explicit risk acceptance by the decision owner |
| Any must-have is "unverified" | GO WITH CONDITIONS only if it can be verified before launch; otherwise NO-GO |
| No tested rollback for a change that can be rolled back | NO-GO |
| Irreversible step (data migration, public announcement) | Needs its own explicit confirmation and a recovery plan |
| All must-haves met; should-haves open | GO WITH CONDITIONS, each with an owner and date |
| Everything met with evidence | GO |

### Decision record

```markdown
# Go/No-Go: <launch> on <date>
Scope: <what ships, to whom, rollout plan>. Irreversible: <list or none>.
Council recommendation: <GO | GO WITH CONDITIONS | NO-GO>, because <one line>.

| Seat | Status | Must-haves met | Unverified | Key evidence |
| :--- | :--- | :--- | :--- | :--- |
| Engineering | GO | 5 of 5 | 0 | <link or path> |

Blockers (fix before launch): <id, description, owner, date>
Conditions: <id, action, owner, due, verification>
Accepted risks: <risk, accepted by, reason, date>
Rollback: <method, rehearsed on, time to complete, data caveats>
Rollback triggers: <metric and threshold that mean "roll back">, watched by <owner> for <window>
Decision: <GO | GO WITH CONDITIONS | NO-GO> by <name> on <date and time>
Next review: <when, and which seats>
```

The row shows the format only; real records contain only statuses the seats reported.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Ask "is everyone ready?" in one conversation | Separate subagent per seat, independent briefs | Readiness is contagious in a shared context |
| Accept "tests pass" without opening the run | Cite the artifact and what it showed | Unopened evidence is a hope |
| Define criteria after seeing the evidence | Agree criteria first; log any change | Moving goalposts always produces a go |
| Average seat statuses into a score | One unmet must-have blocks | Six "mostly fine" seats can hide one fatal gap |
| Let the agent ship on a "go" | Hand over to the human | The decision and the action belong to people |
| Include customer records as evidence | Aggregates and redacted samples only | Evidence files get shared widely |

## Verification checklist

- [ ] Scope, irreversible steps and a named decision owner are recorded.
- [ ] Exit criteria with must-have marks were agreed before evidence was reviewed.
- [ ] Each seat ran as its own subagent, read-only, and cited evidence for every criterion.
- [ ] Nothing is marked met without an opened artifact, and the recommendation follows the decision rules.
- [ ] Every blocker and condition has an owner, a date and a verification method.
- [ ] Rollback method, rehearsal and triggers are stated.
- [ ] A human made and signed the decision, and the workflow deployed nothing.

## Related

- Workflows: `/release-management`, `/post-deploy-canary`, `/verify`, `/pr-ready`, `/security-scan`, `/threat-modeling`, `/advisor-council`, `/debate-council`.
- Knowledge: `runbooks-oncall`, `incident-response`, `feature-flags`, `load-testing`, `database-migrations`, `customer-support`, `gdpr-privacy`, `soc2-compliance`, `subagent-delegation`.
- Agents: `sre-engineer`, `security-guard`, `test-engineer`, `code-reviewer`, `backend-engineer`, `compliance-auditor`, `incident-commander`.
