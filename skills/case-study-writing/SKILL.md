---
name: case-study-writing
disable-model-invocation: true
description: >-
  Writes customer and project case studies from real interviews and data: an
  interview guide, the problem in the customer's words, the approach, a
  measured result with baseline and time frame, and quotes the customer has
  approved in writing. Use when the user wants a customer story, success story,
  project write-up or portfolio case study, or has a transcript to turn into
  one. Never invents metrics or testimonials.
---

# Case Study Writing

A case study is evidence: a named customer or project, a specific problem, what was done and what changed, in numbers the customer stands behind. This skill gets the facts from interviews and records, builds the story around one measured result, and runs the approvals that make it publishable.

**Ground rules.**

- Never invent a metric, quote, customer name, logo use or anecdote. Missing facts become `[TK: what is needed, from whom]`.
- Every number carries its baseline, time frame and source. No source, no number.
- A quote is either verbatim from a recorded interview or proposed wording clearly labelled as a draft. It becomes a quote only when the named person approves it in writing.
- Name the customer, show the logo or cite figures only with their written permission. Respect NDAs and anonymise when asked.
- Attribute third-party data and link it. Quote other publications briefly with credit.
- Disclose AI assistance where the publisher or the customer requires it. The publishing team and the customer both approve the final version.

## When to use

- "Write a case study about our work with...", "turn this customer call into a success story", "write up this project for our portfolio".
- Sales and marketing case studies, agency and freelance portfolio pieces, internal project retrospectives written for an outside audience.
- Preparing interview questions for a customer story.

## When not to use

- A short testimonial or review request: `customer-support` or `email-marketing` flows collect those.
- An announcement of a new customer or partnership: `press-release-writing`.
- A data-heavy report across many customers: `whitepaper-writing`.
- A blameless account of an incident: `postmortem`. A technical deep dive for engineers: `technical-blogging`.

## Workflow

1. **Set scope and permissions.** Record who the customer is, the contact who can approve on their side, whether they will be named, whether the logo and figures may be used, any NDA or regulated-industry limits, and where the piece will be used (website, sales deck, proposal). Agree the format from the table below.

   **Check:** You know the approver's name on both sides and whether the customer is named. If permission is unknown, write the draft anonymised and flag it.

2. **Collect the material.** Read what exists with `view_file`: call transcripts, emails, tickets, project plans, dashboards, the original proposal. If there is no interview, prepare one from the guide below; the writer runs it and records it with the customer's consent.

   **Check:** There is at least one first-hand customer source (interview or written answers), not only the vendor's account.

3. **Build the fact sheet.** One row per fact: what it is, the value, the source (file and line, dashboard, email), and whether the customer has confirmed it. Include company facts (industry, size, region) that will appear in the piece.

   **Check:** Every fact you intend to use has a source. Vendor-only claims about the customer's results are marked "needs customer confirmation".

4. **Pin the headline result.** Choose the one outcome that matters most to the reader and record it in full: metric, baseline, result, time frame, how it was measured and by whom. Note what else changed in the period that could explain it. If there is no number, state the qualitative outcome plainly and do not estimate one.

   **Check:** The result can be written as "[metric] went from [baseline] to [result] over [period], measured by [method]", with every bracket filled from the fact sheet.

5. **Select and prepare quotes.** Pull candidates verbatim from the transcript with their location. Aim for one quote on the problem, one on the experience and one on the result. Trim filler words only; do not merge sentences from different answers or improve the wording inside quote marks. If the customer prefers to approve written wording, offer it labelled `[DRAFT QUOTE for <name> to edit and approve]`.

   **Check:** Each quote matches the transcript word for word, or is labelled as a draft awaiting the speaker's approval.

6. **Outline and draft.** Use the spine: customer and context, problem and stakes, why they chose this approach, what was done, result, what is next. The customer is the protagonist; the vendor is the tool they used. Lead with the result in the headline. Add an at-a-glance box. Put the outline in an artifact for approval before drafting long formats.

   **Check:** A reader who sees only the headline, the at-a-glance box and the pull quote knows who, what problem and what result.

7. **Review internally.** Run `fact-checking` against the fact sheet, then `editing`. Have the account owner confirm nothing breaches the contract or the customer's confidence. Scan for internal names, hostnames and private figures: `eag shield --file case-study.md` (or `node <plugin-root>/bin/eag.js shield --file case-study.md`).

   **Check:** Zero unsourced numbers, zero shield findings, and the account owner signed off.

8. **Get customer approval, then publish with confirmation.** The writer sends the draft to the customer approver. Record each approval in the log below. Any change to a quote, number or the customer's description after approval goes back for re-approval. Publishing is the user's action: show the final version and channel and wait for an explicit yes.

   **Check:** Written customer approval of the exact published version is on file, and the user confirmed publication.

## Patterns

### Formats

| Format | Length | Use |
| :--- | :--- | :--- |
| One-page snapshot | 300-500 words | Sales follow-ups, proposals; result, three bullets, one quote |
| Standard story | 800-1,200 words | Website; full spine with two or three quotes |
| Long-form or technical | 1,500-2,500 words | Complex projects; adds architecture, timeline and lessons |
| Slide | 1 slide | Decks; logo, problem, approach, result, quote |
| Portfolio piece | 600-1,500 words | Agencies and freelancers; adds role, constraints and process artefacts |

### Interview guide

Ask about what happened, not for praise. Send the questions ahead and ask the customer to bring numbers.

| Stage | Questions |
| :--- | :--- |
| Context | What does your team do, and what is your role? Who is affected by the problem we are going to talk about? |
| Problem | What was happening before? What did it cost you in time, money or risk? What had you already tried? What made you decide to act when you did? |
| Decision | What options did you consider? What made you choose this one? What nearly stopped you? |
| Approach | What did the rollout or project look like, week by week? What was harder than expected? Who was involved? |
| Result | What changed, and how do you measure it? What was the number before and after, and over what period? What can your team do now that it could not before? |
| Next | What are you planning next? What would you tell a peer who is where you were? |
| Close | Is there anything we must not publish? Who needs to approve the final text, your name and your logo? |

Follow up every general answer with "Can you give me an example?" and every claim of improvement with "How do you know?"

### At-a-glance box

```text
Customer:   <name or "A European logistics company" if anonymised>
Industry:   <industry>          Size: <employees or revenue band, if approved>
Challenge:  <one line>
Approach:   <one line>
Result:     <metric> from <baseline> to <result> in <period>
```

### Result statements

| Weak | Strong |
| :--- | :--- |
| "Dramatically improved efficiency" | "Month-end close went from nine working days to four within two quarters, per the finance team's close calendar" |
| "Saved thousands of hours" | "Support agents handle 31 tickets a day, up from 22, averaged over the 90 days before and after launch" |
| "Up to 80% faster" | The typical figure with its range, or the single best case labelled as such |
| A result with no number available | "The team no longer runs the weekly manual export", stated as the customer described it |

The figures above show the form only. Real figures come from the fact sheet.

### Approval log

| Item | Approver | Version | Date | Evidence |
| :--- | :--- | :--- | :--- | :--- |
| Quote 1 | Named speaker | v3 | TK | Email or signed form |
| Headline metric | Customer data owner | v3 | TK | Email |
| Company name and logo | Customer marketing or legal | v3 | TK | Release form |
| Final text | Customer approver; internal owner | v3 | TK | Email |

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Write a quote and publish it as said | Use verbatim words, or a labelled draft the speaker approves | A fabricated testimonial is deceptive and can breach advertising rules |
| Publish a percentage with no baseline | Give before, after and period | "50% faster" means nothing without the starting point |
| Use the best single data point as typical | Report the typical result; label best cases | Prospects feel misled when their result differs |
| Make the vendor the hero | Tell it from the customer's side | Readers identify with the customer |
| Skip the problem to get to the product | Spend real space on the before state and its cost | The result only matters against the problem |
| Use a logo because the customer is "obviously happy" | Get written permission | Logo and name use are contractual matters |
| Edit after approval without telling the customer | Re-approve any change to quotes, numbers or description | The approval covers a specific version |
| Claim sole credit for an outcome | Note other contributing changes | Overclaiming is the first thing the customer's reviewer strikes |

## Verification checklist

- [ ] Permission status for name, logo, figures and quotes is recorded.
- [ ] At least one first-hand customer source was used.
- [ ] Every number has baseline, time frame, method and source in the fact sheet.
- [ ] Quotes are verbatim or approved drafts; none is invented.
- [ ] No `[TK: ...]` markers remain in the version sent for approval, or each is listed for the customer to fill.
- [ ] Fact-check, edit and shield scan done; account owner signed off.
- [ ] Written customer approval covers the exact published version.
- [ ] AI-assistance disclosure handled where required; the user confirmed publication.

## Related

- Knowledge: `fact-checking`, `headlines-and-hooks`, `voice-matching`, `press-release-writing`, `whitepaper-writing`, `copywriting`, `editing`, `ux-research` (interview technique), `data-storytelling`, `content-marketing`.
- Agents: `marketing-strategist`, `technical-writer`.
