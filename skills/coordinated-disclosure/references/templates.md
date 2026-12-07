# Disclosure Templates

Fill the bracketed fields. Keep each message short; attach the reproducer
rather than pasting long output. The user sends every message from their own
account after reviewing it.

## Vulnerability submission

```markdown
Subject: Security issue in [product] [version]: [weakness] in [component]

Hello [security team],

I am reporting a vulnerability in [product]. I tested only [my own
installation | my own test accounts within your programme's scope], and I have
not shared these details with anyone else.

**Summary.** [Two sentences: what is wrong and what it allows.]

**Affected.** [Product, versions or commit, configuration. State whether the
default configuration is affected.]

**Steps to reproduce.**
1. [Starting state: fresh install or new test account.]
2. [Exact action or request.]
3. [Observed result that proves the issue.]

**Expected behaviour.** [What should have happened.]

**Proof.** Attached: [file name]. It [triggers a sanitizer report | shows a
harmless marker] and does nothing else.

**Impact.** Demonstrated: [what the proof shows]. Likely but not demonstrated:
[what you infer, and why].

**Severity.** [CVSS version and vector], [score]. Weakness: [CWE ID].

**Suggested fix.** [Optional: the missing check and where it belongs.]

**Disclosure.** I would like to coordinate publication. I propose
[YYYY-MM-DD], which is 90 days from today, and I am glad to adjust it if a fix
is in progress. Please confirm receipt and share a tracking ID.

**Credit.** [Name or handle as it should appear, or "no credit".]

Regards,
[Name]
```

## Request for a security contact (public channel, no details)

```markdown
Hello, I would like to report a security issue in [product] privately. Could
you tell me the right contact or enable private vulnerability reporting for
this repository? I will not post details here.
```

## Follow-up when there is no acknowledgement

```markdown
Subject: Re: Security issue in [product] [version]

Hello, I am following up on the report sent on [date] through [channel]. I
have not received an acknowledgement. Could you confirm it reached the right
team? The proposed publication date remains [date]. If there is a better
contact, please point me to it.
```

## Notice before publication

```markdown
Subject: Planned publication on [date]: [tracking ID]

Hello, as agreed on [date], I plan to publish an advisory for [tracking ID] on
[date]. It will contain: [summary, affected and fixed versions, mitigation].
[Reproduction details will follow on [later date].] Please tell me before
[date] if the fixed version or the wording should change.
```

## Advisory

```markdown
# [CVE-YYYY-NNNNN]: [Weakness] in [product] [component]

**Severity:** [rating] ([CVSS version, vector, score])
**Weakness:** [CWE ID and name]
**Affected versions:** [range]
**Fixed versions:** [versions]

## Summary
[Two sentences a non-specialist administrator can understand.]

## Impact
[Who can do what, under which conditions. Say if the default configuration is
affected and whether authentication is required.]

## What to do
- Upgrade to [version].
- If you cannot upgrade: [workaround or mitigation, and its limits].
- To check whether you are affected: [command, setting or version check].

## Details
[Root cause in one paragraph. Keep reproduction detail proportionate; link the
fix commit.]

## Credit
Reported by [name or handle].

## Timeline
- [date]: reported to the vendor
- [date]: acknowledged
- [date]: fix released in [version]
- [date]: advisory published

## References
- [Fix commit or release notes]
- [CVE record]
```

## Disclosure log

```markdown
| Date (UTC) | Event | Channel | People | Next action | Due |
| --- | --- | --- | --- | --- | --- |
| | Issue found on [version] | | | Write up and find contact | |
| | Submitted | | | Await acknowledgement | +7 days |
| | Acknowledged, ID [x] | | | Agree date | |
| | CVE reserved | | | | |
| | Fix released | | | Retest locally | |
| | Advisory published | | | Close | |

People who know the details: [list, kept current]
```

## security.txt for the user's own project

```text
Contact: mailto:security@example.com
Expires: 2027-12-31T23:59:59Z
Encryption: https://example.com/pgp-key.txt
Policy: https://example.com/security-policy
Preferred-Languages: en
Canonical: https://example.com/.well-known/security.txt
```

Serve it at `/.well-known/security.txt` over HTTPS and renew `Expires` before
it lapses; an expired file tells reporters the contact may be stale.

## Pre-send review

1. Is there exactly one vulnerability in the message?
2. Could the recipient reproduce it from a clean install with only this text and the attachment?
3. Does the proof avoid real data, real users and any lasting change?
4. Are "demonstrated" and "inferred" impact separated?
5. Is the proposed date explicit, with an offer to adjust?
6. Has the user reviewed and approved the recipient and the wording?
