# Rules of Engagement Template

Fill every field. A blank field is a reason to delay the start, not a detail to
settle later. Replace the bracketed placeholders; do not reuse values from an
earlier engagement without re-confirming them.

```markdown
# Rules of Engagement: [engagement name]

Version: [n]    Date: [YYYY-MM-DD]    Classification: [confidential]

## 1. Authorization
- Sponsor and signatory: [name, role]
- Authority over the assets confirmed by: [how]
- Authorization letter location: [path or document ID]
- Third-party consents: [provider or vendor: document link], ...

## 2. Objectives
| # | Objective (business-risk question) | Success criterion | Harmless proof |
| - | --- | --- | --- |
| 1 | | | |

## 3. Scope
- In scope: [domains, address ranges, cloud accounts or projects, applications, sites, identity tenants]
- Out of scope: [named assets, third parties, safety systems, personal devices, named people]
- Rule: anything not listed as in scope is out of scope.

## 4. Schedule
- Window: [start] to [end], time zone [TZ]
- Working hours for active testing: [hours]
- Blackout dates: [dates and reason]

## 5. Permitted activity
- Technique classes allowed: [list, by ATT&CK tactic where possible]
- Source addresses and hosts used by the team: [list]
- Accounts provided for testing: [reference only; never write passwords here]

## 6. Prohibited activity
- Denial of service or resource exhaustion
- Destructive actions; changing or deleting data outside designated test records
- Copying real personal, health, payment or regulated data
- Interaction with out-of-scope or third-party assets
- Social engineering: [not permitted | permitted only as described in annex A, signed by HR and legal]
- Physical access: [not permitted | permitted only as described in annex B, signed by facilities and legal]
- Leaving any account, tool, file or configuration change in place after the window
- Additional: [system-specific prohibitions]

## 7. Data handling
- Evidence storage location and encryption: [where, how]
- Minimum-necessary rule: capture proof of access, not the data itself
- Redaction before reporting: credentials, tokens, personal data
- Retention period and destruction date: [date], destruction confirmed by [name]

## 8. Roles and contacts
| Role | Name | Primary contact | Backup contact | Hours |
| --- | --- | --- | --- | --- |
| Sponsor | | | | |
| Control group lead | | | | |
| Red team lead | | | | |
| Trusted agent in operations | | | | |
| Emergency contact (24x7) | | | | |

## 9. Communications
- Primary channel: [channel]    Out-of-band backup: [channel]
- Status cadence: [daily at HH:MM TZ]
- Critical finding notification: immediately to [name], by [channel]
- Stop phrase: [phrase]    Acknowledgement required within: [minutes]

## 10. Deconfliction
- Activity log location: [path], fields: UTC time, operator, source, target, technique ID, result, artifacts
- "Is this ours?" request: [who may ask, how, response time]
- If activity is not in the log: treat as a real incident and invoke [incident process]

## 11. Stop conditions
| Trigger | Action | Owner |
| --- | --- | --- |
| Signs of a real attacker | Stop path, preserve evidence, notify control group | |
| Service degradation linked to testing | Halt all activity, notify, assist restore | |
| Out-of-scope contact | Stop, record, notify | |
| Regulated data encountered | Stop viewing, record location, notify | |
| Risk to people or physical processes | Stop immediately | |
| Stop phrase received | Stop and confirm in writing | |

## 12. Exceptions
- Who may approve a deviation: [name, role]
- How: in writing, before the action, recorded in the activity log

## 13. Closure
- Cleanup inventory owner: [name]    Cleanup verified by: [name]
- Report due: [date]    Debrief with defenders: [date]

## Signatures
| Name | Role | Signature | Date |
| --- | --- | --- | --- |
```

## Review questions before signing

1. Could a tester read this page alone at 02:00 and know whether an action is allowed?
2. Does every in-scope asset belong to the signatory, with third parties covered by their own consent?
3. Is there a person, not a team alias, behind each contact, and has each number been tested?
4. Is the destruction date for evidence set, and who confirms it?
5. Do annexes for social engineering or physical access carry their own signatures?
