---
name: coordinated-disclosure
disable-model-invocation: true
description: >-
  Guides responsible reporting of a vulnerability to the vendor or
  maintainer: finding the security contact, writing a clear report with a
  minimal proof, agreeing a timeline and embargo, requesting a CVE and
  publishing an advisory. Use when the user found a security bug in
  software they own or were authorized to test, is preparing a bug bounty
  submission, or needs to draft a security advisory.
---

# Coordinated Vulnerability Disclosure

Get a vulnerability fixed with the least risk to users: tell the people who
can fix it, privately and clearly, agree when details become public, and
publish an advisory that lets everyone else protect themselves. The agent
drafts; the user sends.

**Authorization gate.** Before drafting, ask how the issue was found and for
(1) the written scope that covered the research: ownership, a local copy under
its licence, or the bug bounty or disclosure policy naming the target, (2) the
rules that applied, including any safe-harbour terms, and (3) the named
security contact, or the instruction to find one in step 3. If the scope or
rules are missing, stop and ask. If the finding involved access to systems or
data without permission, do not test further and do not keep the data; suggest
the user take legal advice before reporting. This skill never extends access
"to confirm impact".

## When to use

- The user found a security bug in an open source project, a product run locally, or an asset inside a bug bounty or disclosure programme's scope.
- Preparing a bug bounty submission that triagers can verify in one pass.
- Requesting a CVE ID and agreeing a publication date with a vendor.
- Drafting a security advisory, as reporter or as maintainer of the user's own project.
- A vendor has not answered and the user needs the escalation path.

## When not to use

- Findings from a contracted assessment: deliver them to the client with `pentest-reporting`.
- The bug is not yet understood or reproduced: use `vulnerability-research` first.
- Setting up a project's own security policy and release process: use `open-source-maintenance`.
- An attack is in progress against the user's own systems: use `incident-response`.
- The user wants to publish details immediately to pressure a vendor, or to trade details for payment outside a programme: decline and explain the coordinated path.

## Workflow

1. **Pass the authorization gate.** Record the basis for the research, the policy URL with the date it was read, and the target version. Note any safe-harbour wording exactly; do not paraphrase it into a promise.

   **Check:** You can state what gave the user the right to test and which policy governs disclosure. If not, stop.

2. **Stop testing and secure the evidence.** Once the bug is proven, stop. Keep the minimal reproducer, the affected version and timestamps in a private location. Delete any third-party data that was captured incidentally and note that it was deleted.

   **Check:** Evidence shows the bug with test data only, and nothing about it is in a public repository, issue or chat.

3. **Find the right contact**, in this order: `security.txt`, the repository's security policy or private vulnerability reporting, the vendor's bug bounty or disclosure page, the product security team page, then a coordinator. Use the browser agent to read policy pages.

   ```bash
   curl -s https://example.com/.well-known/security.txt
   ```

   PowerShell: `(Invoke-WebRequest https://example.com/.well-known/security.txt).Content`. On GitHub, look for `SECURITY.md` and the "Report a vulnerability" button under the repository's Security tab. If no private channel exists, ask a coordinator such as CERT/CC or the national CSIRT to make contact. Never open a public issue containing details; a public "please provide a security contact" request with no details is acceptable.

   **Check:** The contact comes from the vendor's own published source, and the channel is private.

4. **Read the policy before writing.** Scope, prohibited testing, report format, encryption key, disclosure terms and whether public discussion needs the programme's consent. A bounty platform's terms bind the user once they submit.

   **Check:** The asset and the bug class are in scope, or the report states plainly that it is sent outside a programme.

5. **Write the report** using [the templates](references/templates.md). One vulnerability per report. Include: title naming component and impact, affected versions and configuration, numbered reproduction steps from a clean install, a minimal harmless proof, observed versus expected behaviour, impact stated without exaggeration, CVSS vector and CWE, a suggested fix if known, and the proposed disclosure date.

   **Check:** Someone unfamiliar with the research can reproduce the issue from the report alone in under 30 minutes, and the proof does no damage.

6. **Send privately, after the user confirms.** Show the draft and the recipient as an artifact and wait for the user's approval; the user sends it from their own account. Encrypt when the vendor publishes a key. Ask for an acknowledgement and a tracking ID. Start the disclosure log.

   **Check:** The log records the date sent, the channel and the recipient.

7. **Agree the timeline.** Propose a date; 90 days from the report is the common default (see the table). Extend when a fix is demonstrably in progress; shorten when there is evidence of exploitation. Follow up on a schedule: no acknowledgement after 7 days, resend and try a second published contact; after 14 days, involve a coordinator.

   **Check:** A disclosure date is written in the log and was communicated to the vendor.

8. **Arrange the CVE ID.** The vendor assigns it when the vendor is a CVE Numbering Authority (search the partner list on cve.org). For a GitHub-hosted project, the maintainer can request one from the repository security advisory. Otherwise use the CVE Program's request form. Have ready: product, affected and fixed versions, weakness type, impact, and a reference URL.

   **Check:** The CVE ID is reserved before publication, and the vendor and reporter agree on its description.

9. **Hold the embargo.** Share details only with people who need them to fix or ship. No hints in public commit messages, issues or posts. If details leak or exploitation is seen, tell the vendor at once and agree an earlier date.

   **Check:** Everyone who knows the details is listed in the log.

10. **Publish and close.** At the fix release or the agreed date, publish the advisory: summary, affected and fixed versions, severity, mitigation, credit and timeline. Give users time to update before releasing full reproduction detail. Retest the fix on a local instance and record the result.

    **Check:** The advisory states what to upgrade to or how to mitigate, and the log is complete.

## Reference

### Where to find the contact

| Source | Where | Notes |
| :--- | :--- | :--- |
| `security.txt` (RFC 9116) | `/.well-known/security.txt` | `Contact` and `Expires` are required fields; `Encryption` and `Policy` are optional |
| Repository policy | `SECURITY.md`, Security tab | GitHub private vulnerability reporting keeps the thread private |
| Bug bounty or disclosure programme | Vendor site or platform listing | Its terms govern testing and publication |
| Product security team | Vendor "security" or "PSIRT" page | Often lists a PGP key |
| Package registry metadata | Maintainer contact on the package page | For libraries without a policy |
| Coordinator | CERT/CC, national CSIRT | When the vendor is unreachable or many vendors are affected |

### Timelines in common use

| Policy | Default deadline | Notes |
| :--- | :--- | :--- |
| Google Project Zero | 90 days | Technical details held a further 30 days after a patch; 7 days when actively exploited |
| CERT/CC | 45 days | Coordinator publishes with or without vendor response |
| Zero Day Initiative | 120 days | Vendor-facing programme |
| Bug bounty programmes | Per programme | Publication usually needs the programme's consent |

Policies change; read the current text before quoting a number to a vendor. ISO/IEC 29147 (disclosure) and ISO/IEC 30111 (handling) describe the process from the vendor side.

### What triagers look for in a report

| Element | Good | Weak |
| :--- | :--- | :--- |
| Title | "Stored XSS in comment preview allows session takeover" | "Critical bug found!!" |
| Scope | Names the in-scope asset and version | Leaves the reader to guess |
| Steps | Numbered, from a fresh account, exact requests | "Go to the page and inject a payload" |
| Proof | Harmless marker, own test accounts | Real user data, destructive action |
| Impact | What was shown, and what is inferred, separately | Worst case stated as fact |
| Severity | CVSS vector with the reasoning | A label with no basis |
| Tone | Factual and brief | Demands, deadlines as threats |

### Advisory contents

Identifier (CVE, GHSA), title, summary in two sentences, affected and fixed versions, severity with CVSS vector, weakness (CWE), impact, mitigation or workaround, how to check exposure, credit, timeline, references. Machine-readable formats in common use: GitHub Security Advisories, OSV, CSAF.

### Disclosure log fields

Date, event (found, reported, acknowledged, fix proposed, CVE reserved, fix released, advisory published), channel, people involved, next action and its due date.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Post details in a public issue or on social media first | Private channel, then coordinated publication | Users are exposed before a fix exists |
| Keep testing to "prove impact" | Stop at the minimal proof | Further access is harm, and may be unlawful |
| Ask for payment before sharing details | Report through the programme or without conditions | It reads as extortion and voids safe harbour |
| Send scanner output to many vendors hoping for a bounty | One verified, reproducible issue per report | Unverified reports burn the channel for everyone |
| Guess a security contact's address | Use the vendor's published contact | Details may reach the wrong person |
| Include real user data as evidence | Test accounts and a harmless marker | It creates a second incident |
| Go silent after reporting | Follow the schedule and keep the log | Unanswered reports stall without a nudge |
| Publish the day the deadline passes without warning | Tell the vendor the date in advance, and again before publishing | Surprises damage users and relationships |
| Describe a safe-harbour clause as legal protection | Quote it and suggest legal advice when unsure | The agent cannot assess legal risk |

## Verification checklist

- [ ] The basis for the research and the governing policy are recorded.
- [ ] Testing stopped at the minimal proof; no third-party data is retained.
- [ ] The contact came from the vendor's published source, and the channel is private.
- [ ] The report has one issue, exact steps, a harmless proof, a CVSS vector, a CWE and a proposed date.
- [ ] The user approved the draft and recipient before anything was sent.
- [ ] A disclosure date and follow-up schedule are in the log.
- [ ] A CVE ID is reserved, or the reason none applies is recorded.
- [ ] The embargo list is current, and nothing public hints at the issue.
- [ ] The advisory tells users what to do, credits correctly, and the fix was retested.

## Related

- Knowledge: `vulnerability-research`, `fuzzing`, `pentest-reporting`, `open-source-maintenance`, `supply-chain-security`, `incident-response`, `release-management`.
- Workflows: `/security-scan`.
- Agents: `security-guard` (check the draft for leaked secrets or excess detail), `technical-writer` (advisory clarity).
