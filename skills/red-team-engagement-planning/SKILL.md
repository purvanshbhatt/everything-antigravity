---
name: red-team-engagement-planning
disable-model-invocation: true
description: >-
  Plans an authorized red team engagement before any activity starts:
  objectives tied to business risk, scope, rules of engagement, legal
  sign-off, control group and deconfliction, communications plan, safety
  stops and closure. Use when scoping a red team, assumed-breach or
  objective-based test, writing or reviewing rules of engagement, or
  preparing a go/no-go review with the system owner.
---

# Red Team Engagement Planning

Produce the planning package that makes a red team engagement legal, safe and
useful: objectives, scope, rules of engagement (RoE), sign-off, deconfliction,
communications and stop conditions. This skill plans; it does not execute
attacks. No testing activity starts until the go/no-go review in step 9 passes.

**Authorization gate.** Before anything else, ask for three things: (1) a
written scope signed by someone with authority over the assets, (2) rules of
engagement, or a mandate to draft them for that person's signature, and (3) a
named engagement contact with a phone number. If any is missing, stop and ask.
A verbal go-ahead, a forwarded chat message or "my manager is fine with it" is
not authorization. Until all three exist, the only work allowed is drafting
the documents for signature.

## When to use

- Scoping a red team, assumed-breach or objective-based engagement for an organization the user works for or is contracted by.
- Drafting or reviewing rules of engagement, an authorization letter, a communications plan or a deconfliction procedure.
- Preparing the kickoff agenda, risk register or go/no-go review.
- Planning closure before the start: cleanup, evidence retention, debrief.

## When not to use

- Nobody with authority over the target will sign: stop. There is nothing to plan.
- A single web application or API assessment: use `web-pentest-authorized`.
- Turning a threat profile into technique-level test cases: use `adversary-emulation`.
- Open, collaborative detection tuning with defenders in the room: use `purple-team-exercise`.
- Design-level risk analysis with no live testing: use `/threat-modeling`.
- A real intrusion is in progress: use `incident-response`.

## Workflow

1. **Pass the authorization gate.** Record the signatory's name, role, date and where the signed document lives. Confirm the signatory actually controls the assets: a security lead cannot authorize testing a vendor's platform or a parent company's network.

   **Check:** You can quote the authorizer, the date and the document location. If not, stop here.

2. **Fix the objectives.** Write one to three objectives as questions about business risk, each with a success criterion and a harmless proof. Example: "Can an attacker starting from a standard employee laptop read the payments ledger? Proof: a read-only query of a canary record planted by the control group." Pick the engagement model from the table below.

   **Check:** Every objective has a measurable end state and a proof that copies no real sensitive data.

3. **Define scope in both directions.** In scope: named domains, address ranges, cloud accounts or projects, applications, offices and identity tenants. Out of scope, by name: third-party SaaS, systems run by a managed service provider, shared hosting, safety and industrial control systems, personal devices, named individuals. Add the testing window with time zone and blackout dates such as quarter close or a major release.

   **Check:** Every in-scope asset has a named owner covered by the signatory. Anything not listed is out of scope.

4. **Collect third-party permissions.** Read the current penetration testing policy of each cloud provider involved (AWS, Google Cloud and Azure each publish one) and note what needs approval or is forbidden. Managed service providers, colocation sites and SaaS vendors need their own written consent.

   **Check:** The plan links one policy or consent document per third party. Assets without consent are moved to out of scope.

5. **Write the rules of engagement.** Start from the [RoE template](references/roe-template.md). State allowed technique classes, prohibited ones, data handling, source addresses, working hours and evidence rules. Social engineering and physical access each need their own explicit sign-off from HR, legal and facilities; this skill does not write pretexts or messages aimed at real people. Prohibited by default: denial of service, destructive actions, changing data outside test records, copying real personal, health or payment data, touching third parties, and leaving anything behind after the window.

   **Check:** Each prohibited item is written down, not implied, and the RoE names who may grant an exception and how.

6. **Assemble the legal sign-off list.** The agent does not give legal advice; it prepares the list for counsel: authorization letter, contract or statement of work, liability and insurance, confidentiality, personal-data handling and cross-border transfer, jurisdictions of assets and testers, and any sector framework the organization follows (for example TIBER-EU or CBEST in finance).

   **Check:** Counsel or the authorized signatory has signed, and the signature date is before the start of the window.

7. **Set up the control group and deconfliction.** Name a small control group (white cell) that knows about the engagement, holds go/no-go and stop authority, and can answer "is this activity ours?" at any hour. The red team keeps a timestamped activity log. Decide whether the security operations team is informed; even in an unannounced exercise, one trusted agent must be able to stop a false alarm from reaching customers, regulators or law enforcement. If activity is not in the log, treat it as a real incident.

   **Check:** A dry run of "was 203.0.113.10 at 14:02 UTC us?" is answered from the log within the agreed number of minutes.

8. **Write the communications plan and safety stops.** Primary channel and an out-of-band backup, daily status cadence, immediate notification for critical findings (do not hold them for the report), a stop phrase, emergency contacts on both sides and an escalation matrix. Adopt the stop conditions table below and add system-specific ones.

   **Check:** Every stop condition has an owner, an action and a contact reachable during the window. Phone numbers were tested.

9. **Run the risk register and go/no-go review.** For each planned activity class list what could go wrong, likelihood, impact, mitigation and rollback. Present the whole package as an implementation plan artifact and ask the user to obtain the signatory's decision. Do not treat silence as a go.

   **Check:** A written "go" with a date exists and no open item remains on the no-go list.

10. **Plan closure before starting.** Cleanup inventory (every account, file, tool or configuration change the team creates gets a removal entry), evidence retention and destruction date, report format (`pentest-reporting`) and a debrief that replays the activity with defenders (`purple-team-exercise`).

    **Check:** The closure checklist has owners and dates before the first test action.

## Reference

### Engagement models

| Model | Starting point | Best for | Planning notes |
| :--- | :--- | :--- | :--- |
| Full-scope red team | Outside, no access | Mature organizations testing detection and response end to end | Longest and riskiest; needs the strongest deconfliction |
| Assumed breach | A foothold provided by the control group | Testing internal detection and segmentation without weeks spent on entry | Record the foothold for cleanup |
| Objective-based test | A defined target, announced | Time-boxed assurance of one system | Coverage matters more than stealth |
| Purple team | Open collaboration | Building and tuning detections | See `purple-team-exercise` |
| Tabletop | No live activity | Testing plans and decisions | No technical risk; a good first step |

### Roles

| Role | Responsibility |
| :--- | :--- |
| Sponsor and signatory | Authorizes the engagement and owns risk acceptance |
| Control group (white cell) | Go/no-go, deconfliction, stop authority, exception approval |
| Red team lead | Executes within the RoE, keeps the activity log, reports status |
| Trusted agent in operations | Knows the exercise; prevents external escalation of a false alarm |
| System owners | Consulted on fragile systems and blackout dates |
| Legal, HR, privacy, facilities | Sign off their own areas |

### Stop conditions

| Trigger | Action |
| :--- | :--- |
| Signs of a real attacker or an existing compromise | Stop that path, preserve evidence, tell the control group at once; handle as an incident |
| Service degradation or instability linked to testing | Halt everything, notify, help restore, resume only on written approval |
| Contact with an out-of-scope or third-party asset | Stop, record what was touched, notify, no further interaction |
| Real personal, health, payment or regulated data encountered | Stop viewing, do not copy, record the location only, notify |
| Any risk to people or physical processes | Stop immediately |
| The stop phrase from the control group or signatory | Stop within the agreed minutes and confirm in writing |
| Control group unreachable beyond the agreed time | Pause until contact is restored |
| End of the window | Stop; an extension needs a new written approval |

### Activity log fields and standards

Log: UTC timestamp, operator, source address or host, target, ATT&CK technique ID, result, artifacts created (for cleanup). Standards to cite, after checking the current edition: NIST SP 800-115, PTES pre-engagement, MITRE ATT&CK, TIBER-EU, CBEST.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Start on a verbal or chat approval | Signed scope, RoE and a named contact first | Unauthorized testing is a crime in most jurisdictions |
| Scope as "the whole company" | Named assets, with exclusions listed | Shared and third-party systems are not the signatory's to offer |
| "Get domain admin" as the objective | A business-risk question with a harmless proof | Technical trophies do not tell the sponsor what to fix |
| Keep the exercise secret from everyone | A control group plus a trusted agent in operations | Someone must be able to stop a false alarm going external |
| Leave stop conditions to judgment on the day | Written triggers with owners and actions | Under pressure people continue |
| Plan cleanup at the end | Log every change as it is made | Forgotten test accounts and tools become real exposure |
| Hold a critical finding for the final report | Notify the control group immediately | The weakness is exploitable by others today |

## Verification checklist

- [ ] Signed scope, RoE and a named contact exist and predate the testing window.
- [ ] Objectives are business-risk questions with measurable, harmless proofs.
- [ ] Out-of-scope assets and prohibited techniques are listed explicitly.
- [ ] Each third party and cloud provider has a policy link or written consent.
- [ ] Social engineering or physical access, if any, has separate sign-off from HR, legal and facilities.
- [ ] Control group, trusted agent and deconfliction procedure are named and were dry-run.
- [ ] Communications plan has a backup channel, stop phrase and tested emergency contacts.
- [ ] Stop conditions, risk register and rollback are written, with owners.
- [ ] The go decision is in writing; closure and cleanup plans exist before the start.

## Related

- Knowledge: `adversary-emulation`, `purple-team-exercise`, `pentest-reporting`, `attack-surface-mapping`, `web-pentest-authorized`, `incident-response`, `contract-review`.
- Workflows: `/threat-modeling`, `/postmortem`.
- Agents: `security-guard` (review the plan against the RoE), `incident-commander` (real-incident handoff), `compliance-auditor`.
