---
name: vc-deal-screening
disable-model-invocation: true
description: >-
  Screens venture deals at first look: tests a deck or intro against the fund's
  written thesis and hard filters, builds a one-page screen with every figure
  cited, logs the deal in a pipeline tracker with stages and reason codes, and
  drafts a respectful pass or next-step note. Use when a new pitch arrives, when
  cleaning up deal flow, or before a pipeline review. Analysis support, not
  investment advice.
---

# VC Deal Screening

Turn inbound and sourced opportunities into fast, consistent first-look
decisions. The screen tests fit against the fund's own written thesis, records
only what the company supplied or what a cited public source says, and leaves a
tracked trail from first contact to a reply the founder can use.

**Ground rules.** This is analysis support for investment professionals, not
investment, legal or tax advice. Never recommend buying or selling a security
and never give a personal investment recommendation: lay out the evidence and
the options, and the investor decides. Every number comes from a document the
user provided or a cited source; nothing is estimated silently. Deal materials
are confidential and are not sent to external services without the user's
consent. Legal terms are flagged for counsel.

## When to use

- A deck, intro email or data-room link arrived and the user wants a first look.
- Turning a fund mandate into a thesis-fit rubric with hard filters.
- Building or cleaning a pipeline tracker: stages, owners, reason codes, revisit dates.
- Summarizing deal flow for a partner meeting from the tracker.
- Drafting a pass note, a "not yet" note with a concrete trigger, or first-call questions.

## When not to use

- Writing the committee document after meetings: `investment-memo`.
- Verifying claims once the deal is live: `startup-due-diligence`.
- Pricing the round or reading its terms: `startup-valuation`, `term-sheet-review`.
- The founder's side of the table: `pitch-deck`.
- Deep market sizing or competitor mapping: `market-research`, `competitive-analysis`.
- A sales pipeline rather than deal flow: `crm-pipeline`.

## Workflow

1. **Load the mandate.** Read the fund's thesis file (for example `thesis.md`) with `view_file`: stage, check size, ownership target, sectors, geography, exclusions from the fund documents, and reserves policy. If none exists, interview the user, draft one, and get it confirmed before screening anything.

   **Check:** Hard filters are written as yes/no tests, each with its origin (fund document section or partner decision).

2. **Log before reading.** Add a tracker row first: company, domain, date received, source and referrer, materials received (file names), owner. Search the tracker with `grep_search` for the company name and domain to catch duplicates and earlier passes.

   **Check:** The row exists with source and date, and any earlier contact is linked.

3. **Set the handling rule.** Keep materials in the deal folder. Do not paste deck content into web searches, enrichment tools or any other external service unless the user consents. Outside lookups use only the company name and facts that are already public. Note any confidentiality legend on the deck.

   **Check:** The tracker row records the handling note and whether consent for external tools was given.

4. **Apply hard filters.** Mark each filter pass, fail or unknown with a pointer (deck page, email line). One failed hard filter ends the screen unless the user overrides it; record the override and who made it.

   **Check:** No filter is marked without an evidence pointer.

5. **Extract the company's claims with citations.** Problem, product, customer, business model, traction (with period and definition), team, round ask (amount, instrument, valuation ask if stated) and use of funds. Write "not provided" where the materials are silent.

   **Check:** Every figure carries document, page and as-of date; a search of the draft finds no uncited number.

6. **Run a short public check.** Delegate to the `deep-researcher` subagent with the company name only: registry record, founders' public history, named competitors, recent funding news. Each fact comes back with a URL and access date. Compare against the fund's portfolio list for conflicts.

   **Check:** Outside facts are listed separately from company claims, and the conflict check names the list it used.

7. **Fill the one-page screen** from the template below. Keep three columns of truth apart: claimed, verified, unknown. Score thesis fit with the rubric, quoting the evidence for each score. A score describes fit with the mandate; it does not predict returns.

   **Check:** The screen fits one page, and each rubric score cites a line of evidence.

8. **Present options; the investor decides.** Offer pass, track (with a dated trigger), first call (with five questions) or move to diligence, and state what each would cost in time. Do not state which to choose as an investment view.

   **Check:** The tracker shows decision, decider, date and reason code.

9. **Close the loop.** Draft the reply for the user to send. Never send it yourself. Reply within the response time the fund sets for itself.

   **Check:** The user approved the wording, and the tracker shows the reply date.

## Reference

### One-page screen

```text
COMPANY / DATE / OWNER / SOURCE (who, how)        MATERIALS: deck v3 (D1), intro email (D2)
One-line description (company's words, D1 p.2)
Round: amount, instrument, valuation ask          [D1 p.14] or "not provided"

HARD FILTERS   stage | sector | geography | check size | exclusions | conflict   pass/fail/unknown + pointer

                 CLAIMED (cited)          VERIFIED (URL, date)       UNKNOWN
Team
Problem/customer
Product
Traction         metric, period, definition
Market
Competition
Economics

THESIS FIT       dimension: score 1-5, evidence line
WHAT WOULD HAVE TO BE TRUE   three statements that can be tested
REASONS TO SPEND TIME (3)    REASONS TO PASS (3)
OPEN QUESTIONS for a first call (5)
OPTIONS          pass | track until <trigger, date> | first call | diligence      DECISION: <investor>, <date>
```

### Funnel stages

| Stage | Exit criterion | Record |
| :--- | :--- | :--- |
| Sourced | Materials received or a meeting requested | Source, referrer, date |
| Screened | Hard filters and one-page screen done | Screen file, fit scores |
| First meeting | Call held, notes filed | Notes, open questions |
| Partner review | Discussed at pipeline meeting | Decision and owner |
| Diligence | Plan approved by the deal lead | Link to diligence log |
| Term sheet | Issued or received | Link to term review |
| Closed, Passed or Tracking | Final or dated state | Reason code, revisit date |

Tracker columns (CSV or sheet): `company, domain, source, referrer, received, stage, stage_entered, owner, sector, round, ask, materials, decision, decided_by, decided_on, reason_code, revisit_on, replied_on, notes`.

Funnel metrics are computed from the tracker only: count per stage, conversion between stages, median days in stage, share of deals by source, and reply time. Report them with the date range and the row count behind each figure.

### Reason codes

| Code | Meaning | How to say it to the founder |
| :--- | :--- | :--- |
| `mandate` | Outside stage, sector, geography or check size | State the mandate limit plainly |
| `timing` | Too early or too late for this fund | Name the milestone that would change it |
| `conflict` | Overlaps a portfolio company | Say there is a conflict; give no details of the other company |
| `market` | The fund is not convinced by the market | Give the single question that stayed open |
| `traction` | Evidence is not yet at the fund's bar | Name the metric and level the fund looks for |
| `terms` | Price or structure does not fit | Say so without negotiating by email |
| `capacity` | No partner time this quarter | Say so and do not imply interest |

### Pass note

Keep it short and prompt: thank the founder for the specific material, give one real reason in plain words, say whether and when to come back (only if the fund means it, with a concrete trigger), and offer nothing the fund will not do. Do not critique the product unless asked, do not quote other companies' confidential information, and never give a reason tied to a personal characteristic.

```text
Subject: <Company> and <Fund>

Hi <Name>, thank you for sending the deck and for the time on <date>.
We are going to pass on this round. The main reason is <one honest reason>.
<Optional: If you reach <specific milestone>, we would like to look again.>
<Optional, if asked for feedback: one observation, labelled as one fund's view.>
Wishing you a strong close. <Signature>
```

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Screen against instinct | Screen against the written thesis and filters | Decisions become consistent and reviewable |
| Copy deck numbers as facts | Label them as claims with page and date | Screens get quoted later as if verified |
| Fill gaps with typical figures | Write "not provided" and add a question | Silent estimates become the fund's record |
| Paste the deck into an external tool | Keep it local, or ask for consent first | Founders share materials in confidence |
| Let deals sit without a reply | Reply inside the fund's response time | Silence costs founders weeks and costs the fund its reputation |
| "Keep us posted" with no trigger | Give a dated or milestone trigger, or a clean no | False hope wastes both sides' time |
| Rate the founder's personality | Rate evidence of fit between team and problem | Personal judgments are biased and unhelpful |
| State "invest" or "do not invest" | Present evidence and options | The investor decides |

## Verification checklist

- [ ] The thesis and hard filters were confirmed by the user before screening.
- [ ] The tracker row was created first and shows source, owner, stage and dates.
- [ ] Every figure in the screen has a document pointer or a URL with access date.
- [ ] Claims, verified facts and unknowns are separated.
- [ ] Nothing confidential left the workspace without consent.
- [ ] The portfolio conflict check was run against a named list.
- [ ] The decision, decider and reason code are recorded, and the investor made the call.
- [ ] The reply was drafted, approved by the user and not sent by the agent.
- [ ] The output states that it is not investment, legal or tax advice.

## Related

- Knowledge: `investment-memo`, `startup-due-diligence`, `startup-valuation`, `term-sheet-review`, `cap-table-modeling`, `portfolio-monitoring`, `market-research`, `competitive-analysis`, `crm-pipeline`, `pitch-deck`.
- Agents: `deep-researcher`, `data-analyst`.
