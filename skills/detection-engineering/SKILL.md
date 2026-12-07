---
name: detection-engineering
disable-model-invocation: true
description: >-
  Builds and maintains detections as code: Sigma rules with test events,
  conversion to SIEM queries, MITRE ATT&CK coverage mapping, backtesting,
  staged rollout and false-positive tuning. Use when writing or reviewing a
  detection rule, converting Sigma to SPL or KQL, measuring ATT&CK coverage,
  fixing a noisy or silent alert, or setting up a detection repository with CI.
---

# Detection Engineering

Treat detections like software: a written requirement, a rule in Git, test
events that prove it fires and stays quiet, a reviewed merge and a staged
rollout. A rule that nobody has tested is a hope, not a control.

**Approval rule.** Defensive use only. Attack simulation runs in a lab or an
authorised test window, never on production without the system owner's written
approval. Enabling, disabling or deleting rules in the production SIEM or EDR
is proposed first and applied only after the user's explicit yes.

## When to use

- Writing, reviewing or converting a Sigma rule or a native SIEM or EDR rule.
- Mapping existing rules to MITRE ATT&CK and finding real coverage gaps.
- An alert is too noisy, never fires, or broke after a log-source change.
- Setting up a detection-as-code repository, tests and a CI pipeline.
- Turning a hunt finding, incident lesson or threat report into a durable rule.

## When not to use

- Exploring data for unknown activity with no rule in mind: use `threat-hunting`.
- Field parsing, time zones or missing logs: use `siem-log-analysis`.
- An alert fired and looks real: use `security-incident-response`.
- Identifying one specific sample with YARA: use `malware-triage`.
- Preventing the behaviour instead of detecting it: use `system-hardening`.

## Workflow

1. **Write the detection requirement** before any query: the behaviour (ATT&CK technique and sub-technique), why it matters in this environment, the log source that should show it, the expected response and the owner of the alert. Save it next to the rule or in the implementation plan artifact.

   **Check:** The requirement describes a behaviour, not one hash or IP address, and a named team will act on the alert.

2. **Confirm the telemetry exists.** Query the SIEM read-only for the log source and the exact fields the rule needs over the last 7 days, grouped by host or account. A rule on a field that is empty for half the fleet is half a rule.

   **Check:** Required fields are populated on the in-scope hosts. Any gap is recorded as a logging ticket, not silently accepted.

3. **Write the rule in Sigma** so it stays portable and reviewable. Name selections for what they match, keep exclusions in separate `filter_*` blocks, and list known benign causes.

   ```yaml
   title: Scheduled Task Created To Run PowerShell
   id: 00000000-0000-4000-8000-000000000001   # generate: uuidgen or New-Guid
   status: experimental
   description: Detects schtasks.exe creating a task whose action launches PowerShell.
   references:
     - https://attack.mitre.org/techniques/T1053/005/
   author: Detection Team
   date: 2026-01-15
   tags:
     - attack.persistence
     - attack.t1053.005
   logsource:
     category: process_creation
     product: windows
   detection:
     selection_img:
       Image|endswith: '\schtasks.exe'
     selection_cli:
       CommandLine|contains|all:
         - '/create'
         - 'powershell'
     filter_main_deploy:
       ParentImage|endswith: '\CcmExec.exe'
     condition: all of selection_* and not 1 of filter_main_*
   falsepositives:
     - Software deployment tools that register maintenance tasks
   level: medium
   ```

   **Check:** The rule has a unique `id`, ATT&CK tags, a `logsource` that matches step 2 and at least one documented false-positive source.

4. **Lint and convert.** Field names differ per SIEM, so conversion needs a backend plus a processing pipeline. List what is installed instead of guessing names.

   ```bash
   python -m pip install sigma-cli
   sigma plugin install splunk
   sigma list targets
   sigma list pipelines
   sigma check rules/
   sigma convert -t splunk -p splunk_windows rules/windows/process_creation/schtasks_powershell.yml
   ```

   **Check:** `sigma check` reports no errors, and you have read the converted query and it uses fields that exist in your index or table.

5. **Prove it with events.** Keep two fixtures per rule: a positive event that must match and a near-miss negative that must not. Produce the positive in an isolated lab with a published emulation such as Atomic Red Team, export the resulting event, remove real hostnames and usernames, and commit it.

   ```powershell
   Invoke-AtomicTest T1053.005 -ShowDetailsBrief        # lab VM only
   Invoke-AtomicTest T1053.005 -TestNumbers 1
   Invoke-AtomicTest T1053.005 -TestNumbers 1 -Cleanup
   ```

   Evaluate fixtures in CI with a Sigma engine that reads event files (for example Chainsaw or Zircolite on EVTX), or replay them into a test index and run the converted query.

   **Check:** The positive fixture matches, the negative does not, and the test fails when you break the rule on purpose.

6. **Backtest on production data, read-only.** Run the converted query over 14 to 30 days. Record hits per day and classify a sample (all hits, or 50 if there are more) as malicious, benign-expected or unknown.

   **Check:** Expected alert volume and precision are written in the pull request. Unknown hits are handed to `threat-hunting` or the incident process, not tuned away.

7. **Roll out in stages.** Merge through review, then deploy as log-only for one to two weeks, then ticket, then page. A rule may page only when it has a runbook: what the alert means, how to confirm, how to scope, who to call.

   **Check:** The deployed rule matches the Git version, links to its runbook, and the user approved each promotion.

8. **Tune from evidence, narrowly.** For each false-positive cluster choose the smallest fix from the tuning table. Add a negative fixture for every exclusion so it cannot widen unnoticed.

   **Check:** After tuning, the positive fixture still matches and the backtest volume dropped for the stated reason.

9. **Map coverage and review on a schedule.** Generate an ATT&CK Navigator layer from rule tags and score each technique by evidence, not by rule count. Review every rule at least twice a year: still firing or still passing its test, still owned, still relevant.

   **Check:** Every technique marked covered has a rule with a passing test and working telemetry. Rules with no owner or no test are listed for repair or retirement.

## Patterns

### Repository layout and pipeline

```text
detections/
  rules/<product>/<category>/<rule>.yml
  tests/<rule-id>/positive.json, negative.json
  pipelines/            # field mappings per SIEM
  runbooks/<rule-id>.md
  coverage/attack-layer.json
```

CI order: lint (`sigma check`), unique-id and metadata check, fixture tests, convert for each target, then a manual approval gate before deployment through the SIEM API. Deployment credentials live in the CI secret store, never in the repository.

### Choosing what to detect

| Signal type | Durability | Use it for |
| :--- | :--- | :--- |
| Hash, IP, domain | Hours to days | Short-lived blocklists and retro-hunts, with an expiry date |
| Tool artefact (file name, default string) | Weeks | Cheap early warning, low severity |
| Behaviour (process lineage, API call, persistence write) | Long | The core rule set |
| Sequence or correlation (failed logons then success, new admin then log clear) | Long | High-severity alerts with low volume |

### Coverage scoring

| Score | Meaning |
| :--- | :--- |
| 0 | No telemetry for the technique |
| 1 | Telemetry exists, no rule |
| 2 | Rule exists, untested or log-only |
| 3 | Rule tested with a positive fixture and alerting |
| 4 | Tested end to end in an authorised exercise, with a runbook |

### Tuning false positives

| Symptom | Fix | Avoid |
| :--- | :--- | :--- |
| One management tool causes most hits | Exclude on several fields together: signer, full path, parent and account | Excluding a process name or a whole directory |
| Benign admins do this daily | Route by asset or account tier, or lower severity for the admin group | Excluding all admins |
| Bursts of duplicates | Aggregate or suppress per host and rule for a fixed window | Raising the threshold until it is quiet |
| Low value alone, strong in combination | Make it a building block and alert on the correlation | Paging on the weak signal |
| Field parsed differently on some hosts | Fix parsing at ingestion, see `siem-log-analysis` | Adding variants to every rule |

### Health metrics

Track per rule: alerts per week, share closed as true positive, time from event to alert, last successful test and last fire. Track for the program: techniques at score 3 or higher, rules without owner, rules without runbook, log sources with gaps.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Count rules as coverage | Score techniques by tested rules and telemetry | Ten untested rules on one technique cover nothing |
| Edit rules in the SIEM console | Change Git, review, deploy from CI | Console edits drift and vanish on redeploy |
| Ship an alert with no runbook | Write confirm, scope and escalate steps first | The analyst at 03:00 cannot read your mind |
| Copy community rules straight to paging | Backtest and run log-only first | Volume and field names differ in every environment |
| Build the rule set on hashes and IPs | Detect behaviour; give indicators an expiry | Indicators change faster than rules are reviewed |
| Mark everything `critical` | Severity from impact and confidence | Uniform severity trains people to ignore alerts |
| Tune a hit away without knowing what it was | Classify it, then exclude narrowly | The unknown hit may be the intrusion |
| Emulate attacks on production to "test" | Lab, or an approved window with the owner present | A test that breaks production is an incident |

## Verification checklist

- [ ] Requirement written: behaviour, ATT&CK ID, log source, owner, response.
- [ ] Telemetry and field population confirmed on in-scope systems.
- [ ] Rule passes `sigma check`; converted query read and understood.
- [ ] Positive and negative fixtures committed and run in CI.
- [ ] Backtest volume and precision recorded in the pull request.
- [ ] Runbook linked; staged rollout followed; each promotion approved by the user.
- [ ] Every exclusion is narrow, justified and covered by a negative fixture.
- [ ] Coverage layer regenerated; no emulation ran outside a lab or approved window.

## Related

- Agents: `security-guard` (rule and exclusion review), `data-engineer` (ingestion and parsing fixes).
- Workflows: `/code-review` for rule pull requests.
- Knowledge: `threat-hunting`, `siem-log-analysis`, `security-incident-response`, `malware-triage`, `threat-modeling`, `ci-cd-github-actions`.
