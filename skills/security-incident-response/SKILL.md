---
name: security-incident-response
disable-model-invocation: true
description: >-
  Guides response to a security incident (intrusion, account compromise,
  malware, data exposure), not an outage: triage, evidence preservation with
  hashes and chain of custody, scoping, human-approved containment, a UTC
  timeline, eradication, recovery and lessons learned. Use when an alert looks
  real, credentials or data may be exposed, or someone says "we have been
  breached" or "this account is compromised".
---

# Security Incident Response

A security incident has an adversary and may end in legal, regulatory or
disciplinary action, so the order is different from an outage: preserve
evidence, understand scope, then contain and remove, with every action logged.
For availability incidents with no adversary, use `incident-response`; when an
outage turns out to be an attack, run both and let this skill govern evidence.

**Approval rule.** The agent drafts, queries and documents. It never isolates a
host, disables an account, revokes tokens, blocks traffic, deletes anything or
runs live-response commands on a production system on its own. Each such action
is proposed with target, effect and rollback, then run only after the incident
lead's explicit yes, and logged with the UTC time and the approver.

## When to use

- A detection, user report or third party indicates unauthorised access, malware, data exposure or a leaked credential.
- A hunt or log review found probable compromise and needs a structured response.
- You need an evidence log, chain-of-custody record or incident timeline.
- Planning containment, eradication and recovery steps for approval.

## When not to use

- Service is down with no sign of an adversary: use `incident-response`.
- Writing the review after closure: use `/postmortem` with the timeline from this skill.
- You only have a suspicious file or email to assess: use `malware-triage` or `phishing-analysis`.
- Searching for unknown activity with no trigger: use `threat-hunting`.
- A leaked key in a repository with no evidence of use: start with `secrets-management`, escalate here if it was used.

## Workflow

1. **Declare and organise.** Open a case with an ID, a severity and named roles: incident lead (decides), investigator, communications, scribe. Notify legal and privacy early; notification deadlines can be short (for example 72 hours under GDPR) and counsel decides how they apply. If mail or chat may be compromised, move coordination to a separate channel.

   **Check:** Case ID, severity, roles and the coordination channel are written at the top of the incident record.

2. **Triage: is it real, and how bad?** Establish what was observed, where, when (UTC) and how you know. Classify the type from the table below and state confidence. Do not log in to the suspect system to "have a look".

   **Check:** One paragraph states the observation, the affected entity, the first known time and a confidence level.

3. **Preserve before you change anything.** Extend log retention and export the relevant logs now. Capture in order of volatility: memory, running state, then disk. Prefer provider snapshots and EDR collection to manual copying. Hash every item at collection and record it in the evidence log.

   ```bash
   sha256sum evidence/host01-auth.log.gz              # PowerShell: Get-FileHash -Algorithm SHA256 <path>
   aws ec2 create-snapshot --volume-id VOLUME_ID --description "CASE-ID host01 root"
   gcloud compute snapshots create CASE-ID-host01 --source-disk=DISK --source-disk-zone=ZONE
   az snapshot create --resource-group RG --name CASE-ID-host01 --source DISK_ID
   ```

   Snapshots are low risk but still production actions: ask first. Store evidence in a restricted location with write-once or versioned storage, and analyse copies only.

   **Check:** Every item has an evidence ID, a SHA-256, a collector, a UTC time and a storage path. Re-hashing a copy gives the same value.

4. **Scope in loops.** From each confirmed indicator (account, host, address, hash, token) search all relevant logs for other uses, then repeat with what you find. Look for the earliest evidence, the entry point, privilege changes, lateral movement and what data was reachable or read. Use `siem-log-analysis` for queries and delegate bounded log sweeps to the `security-guard` subagent with the indicator list and time range.

   **Check:** A scope table lists every affected account, host and data set with first and last activity, and the last loop found nothing new.

5. **Contain, with approval, in one coordinated move.** Propose the smallest set of actions that cuts off access from the containment table. Prefer network isolation to powering off, so memory survives. Containing piecemeal before scope is known warns the intruder and leaves footholds, so act on all known footholds together unless active damage forces an earlier step.

   **Check:** Each action has an approver and UTC time in the log, and a follow-up query shows the access path is closed.

6. **Keep one timeline.** Every event and every responder action goes into a single UTC table: time, source of the fact, what happened, confidence. Distinguish event time from the time you learned it.

   **Check:** Any statement in a status update can be traced to a timeline row with a source.

7. **Eradicate.** Remove the cause, not the symptom: close the entry point (patch, configuration, exposed service), remove persistence, rebuild compromised hosts from known-good images instead of cleaning them, and rotate every credential and key the intruder could have reached, including service accounts and API tokens.

   **Check:** Each foothold in the scope table has a removal action marked done and verified by a second person or query.

8. **Recover and watch.** Restore services in stages from clean sources, with heightened monitoring for the indicators and behaviours seen. Agree closure criteria in advance, for example 14 days with no recurrence and all credentials rotated.

   **Check:** Monitoring for the incident's indicators is live, and the closure criteria are met and recorded.

9. **Learn.** Within two weeks, hold a blameless review: how they got in, why it was not seen sooner, what slowed the response. Each finding becomes an owned, dated action: a rule (`detection-engineering`), a baseline change (`system-hardening`), a patch process fix (`vulnerability-management`).

   **Check:** The review document exists, actions are tracked, and evidence retention and disposal were decided with legal.

## Patterns

### Incident types and first questions

| Type | First questions |
| :--- | :--- |
| Account compromise | Which sessions and tokens are live? What did the account access? Any new MFA methods, mail rules or app grants? |
| Malware on a host | How did it arrive? What did it run, contact or drop? Which other hosts have the same hash or behaviour? |
| Data exposure | What data, how many records, whose? Who accessed it and from where? Is it still exposed? |
| Ransomware | Is encryption still spreading? Are backups intact and offline? What was the entry point? |
| Leaked credential | Was it used? From where? What can it reach? |
| Insider or policy breach | Involve HR and legal before any technical action. |

### Containment options (all need approval)

| Action | Cuts off | Cost and caution |
| :--- | :--- | :--- |
| Network-isolate host through EDR | Lateral movement, command channel | Service on that host stops; memory preserved |
| Disable account and revoke sessions | Use of the identity | Owner locked out; check service dependencies |
| Rotate key or token | Use of the secret | Deploy the new secret first or the service breaks |
| Block address or domain at proxy, DNS or firewall | One channel | Easily bypassed alone; pair with host actions |
| Remove public access or sharing link | Ongoing exposure | Record the configuration before changing it |
| Power off | Everything | Destroys memory evidence; last resort |

### Evidence log and chain of custody

```markdown
| ID | Item | Source | Collected by | Time (UTC) | Method | SHA-256 | Stored at |
| E-001 | Memory image | host01 | A. Analyst | 2026-01-15T10:42Z | EDR collection | <sha256> | evidence store, case folder |

Transfers: E-001 | from A. Analyst | to B. Forensics | 2026-01-15T14:05Z | reason: analysis | hash verified: yes
```

Rules: originals are never opened or modified; analysis happens on verified copies; every hand-over is a row; access to the evidence store is limited and logged; notes are written at the time, not reconstructed later.

### Timeline format

```markdown
| Time (UTC) | Source | Event | Confidence |
| 2026-01-15T08:13:22Z | IdP sign-in log | Successful sign-in for user A from new ASN | High |
| 2026-01-15T10:40:00Z | Responder action | Snapshot of host01 disk approved by incident lead | Fact |
```

### Status update

State what is known, what is not known, what was done, what happens next and when the next update comes. Share indicators defanged. Keep details need-to-know until scope is clear, and route external statements through communications and legal.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Reboot, reimage or "clean up" first | Preserve memory, disk and logs, then act | The fastest fix destroys the evidence of how it happened |
| Log in to the suspect host with admin credentials | Collect through EDR or snapshots | You expose stronger credentials and alter the system |
| Contain one foothold as soon as you see it | Scope, then contain all together | Partial containment warns the intruder |
| Analyse the original evidence | Hash, copy, verify, work on the copy | Integrity must be provable later |
| Clean a compromised host in place | Rebuild from a known-good image | You cannot prove you found every change |
| Reset only the password | Revoke sessions and tokens, review MFA methods and grants | Live sessions outlast a password change |
| Reconstruct the timeline from memory afterwards | Scribe in real time, in UTC | Recollection is wrong in the details that matter |
| Speculate about attribution or impact in updates | Report facts with confidence levels | Early guesses become quoted statements |
| Let the agent act because it is urgent | Propose, get the lead's yes, then act and log | Urgency is when unreviewed actions do most damage |

## Verification checklist

- [ ] Case ID, severity, roles and coordination channel recorded; legal and privacy informed.
- [ ] Evidence preserved before changes; every item hashed and logged with custody history.
- [ ] Analysis done on verified copies; originals untouched.
- [ ] Scope table complete; final scoping loop found nothing new.
- [ ] Every containment and live-response action approved by the incident lead and logged in UTC.
- [ ] Single UTC timeline with sources and confidence.
- [ ] Entry point closed, persistence removed, affected hosts rebuilt, reachable credentials rotated.
- [ ] Recovery monitored against agreed closure criteria.
- [ ] Review held; actions owned and dated; evidence retention decided.

## Related

- Agents: `incident-commander` (coordination and updates), `security-guard` (log sweeps and scoping), `compliance-auditor` (notification and evidence requirements).
- Workflows: `/postmortem`, `/root-cause`.
- Knowledge: `incident-response`, `siem-log-analysis`, `malware-triage`, `phishing-analysis`, `threat-hunting`, `detection-engineering`, `system-hardening`, `vulnerability-management`, `secrets-management`, `backup-dr`, `gdpr-privacy`.
