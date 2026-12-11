---
name: fundraising-process
disable-model-invocation: true
description: >-
  Runs a startup fundraising round as a managed process: readiness check, a
  qualified and tiered investor list, pipeline tracking, warm intros and
  forwardable outreach, meeting flow, follow-ups, diligence and closing
  mechanics. Use when a founder is planning or running a round, building an
  investor list, drafting intro requests or reviving a stalled process. Not
  legal, financial or investment advice.
---

# Fundraising Process

A round is a sales process with a deadline: a qualified list, conversations run
in parallel, fast follow-ups and a clean close. This skill organises that
process and drafts the messages. The founder sends them, takes the meetings and
makes every decision.

**Ground rules.** This is not legal, tax, financial or investment advice.
Securities law (who may be approached, how a round may be advertised, which
filings follow) differs by jurisdiction, so ask where the company is
incorporated and where the investors are, and route instrument, terms and
documents to a qualified lawyer. Never invent or inflate traction, metrics,
customer quotes or investor interest; every number comes from the founder's own
data. Do not send the deck, model or any confidential file to an external
service or recipient without the founder's consent.

## When to use

- "Help me run my seed round", "build an investor list", "who should I pitch first?".
- Drafting intro requests, forwardable emails, follow-ups or a reply to a pass.
- A round has stalled and the pipeline needs triage.
- Preparing for diligence, a term sheet conversation or the close.

## When not to use

- The deck itself: `pitch-deck`.
- The forecast, use of funds and months of cash: `financial-modeling`, `runway-and-burn-planning`.
- Diligence documents and access: `startup-data-room`.
- Updates to existing investors after the close: `investor-updates`.
- Whether to accept a valuation, instrument or term: a qualified lawyer and financial adviser.

## Workflow

1. **Confirm readiness and the ask.** Ask for jurisdiction and entity, stage, amount, the instrument under discussion, the milestone the money reaches, months of runway today, and how many weeks the founder can spend mostly on the raise. Read the deck, metrics sheet and model from local files with `view_file`.

   **Check:** One sentence states amount, milestone and date, and the founder confirms that counsel knows a round is starting.

2. **Build the target list.** Sources, in order: existing investors and angels, founders in the network who raised recently, investors in adjacent non-competing companies, and public portfolio pages. Delegate public-web research to the `deep-researcher` subagent with stage, sector and geography only; give it no confidential material. Qualify every name with the table below and drop anyone who fails stage, cheque size or conflict.

   **Check:** Every row names a person (not just a firm), a reason for fit and a source link.

3. **Tier and size the list.** Tier A is best fit and can lead; Tier B is good fit; Tier C is plausible. Do not size the list from a rule of thumb. After the first batch, use the founder's own conversion from first meeting to second to estimate how many more names are needed.

   **Check:** The list has enough potential leads (investors who set terms) to close without depending on one firm.

4. **Set up the tracker.** One row per investor in a Sheet, a workspace CSV or the tool described in `crm-pipeline`. Use the columns and stages below. Only the founder's notes and real replies move a row forward.

   **Check:** Every row has a stage, an owner, a next step and a next-step date; no date is in the past.

5. **Find the way in.** Rank intro paths: a founder the investor has backed, another portfolio founder, an existing investor, a respected operator, then cold. Use the double opt-in: ask the connector whether they are willing, then send a short forwardable email they can pass on unchanged. Go cold only when no path exists, and then say why this investor specifically.

   **Check:** Each Tier A row has a named connector who agreed, or is marked "cold" on purpose.

6. **Sequence the meetings.** Send intros in batches so first meetings fall inside a few weeks and decisions land close together. Start with a few Tier B meetings to tune the pitch, then Tier A. Report momentum only when it is true; never imply another investor's interest or a deadline that does not exist.

   **Check:** The calendar shows first meetings clustered, not spread across months.

7. **Run each meeting.** Before: read the partner's recent investments and stated thesis, and note any competing portfolio company. During: pitch briefly, leave time for questions, and ask the four process questions in the reference below. After: log notes, objections and promised items in the tracker the same day.

   **Check:** The tracker row records the investor's stated next step and timing in their words.

8. **Follow up.** Same day: thanks plus exactly what was promised. Later: write only when there is real news (a signed customer, a shipped milestone, a metric the founder can source). After two unanswered follow-ups, ask plainly for a yes or no and move the row to Passed if none comes. Record the reason for every pass.

   **Check:** No open row has gone more than a week without a logged touch or a decision to drop it.

9. **Handle diligence and terms.** Open the data room in stages (`startup-data-room`). Ask customers for permission before giving their names as references. When a term sheet arrives, send it to counsel before replying, compare offers on more than valuation (see reference), and treat any "sign today" pressure as a reason to slow down. Explain what terms mean in general; do not advise which to accept.

   **Check:** Counsel has reviewed the term sheet and the founder can explain each economic and control term in their own words.

10. **Close.** Work through the closing list below with counsel. The round is closed when the money is in the company's bank account and the cap table reflects it, not when someone says yes.

    **Check:** Every investor's signed documents and received funds reconcile to the bank statement and the updated cap table.

## Reference

### Qualifying an investor

| Criterion | Question | Drop if |
| :--- | :--- | :--- |
| Stage | Do they invest at this stage now? | Their recent deals are all much later or earlier |
| Cheque size | Does their usual cheque fit the round? | Minimum is larger than the round can absorb |
| Lead or follow | Will they set terms, or only join a lead? | Nothing; record it, because followers cannot start a round |
| Sector and geography | Have they backed this kind of company in this region? | They state they do not |
| Conflict | Do they hold a direct competitor? | Yes; do not share the deck |
| Activity | Have they made new investments recently? | No visible new deals; ask a portfolio founder |

### Pipeline stages and tracker columns

| Stage | Entered when | Next step owner |
| :--- | :--- | :--- |
| Researching | Name qualified | Founder: find the path |
| Intro requested | Connector asked | Connector |
| Contacted | Email forwarded or sent | Investor |
| First meeting | Meeting held | Founder: send follow-up |
| Deep dive | Second meeting, partner meeting or data request | Both |
| Diligence | Data room opened, references requested | Founder and counsel |
| Term sheet | Written offer received | Counsel |
| Committed | Amount confirmed in writing | Counsel: documents |
| Closed | Documents signed and funds received | Founder: cap table |
| Passed | Explicit no, or silence after the final ask | None; log the reason |

Columns: firm, partner, tier, lead or follow, cheque range, intro path, connector, stage, last contact, next step, next-step date, objections, materials sent (with date), reason passed.

### Four process questions for every first meeting

1. What does your process look like from here, and how long does it usually take?
2. Who else needs to be involved in the decision?
3. Do you lead rounds at this stage, and what size cheque do you usually write?
4. What would you need to see to get to a yes?

### Message skeletons

Fill these only with facts the founder supplies. The founder reviews and sends.

```text
To the connector (ask first):
Subject: Intro to <partner> at <firm>?
We are raising <amount> for <company> (<one-line description>). <Partner> backed
<relevant company>, which is why I think we fit. Would you be comfortable
introducing us? If yes, I will send a short note you can forward.

Forwardable note (stands alone, under 120 words):
<Company> does <what> for <whom>. <One sourced fact about progress, with a date>.
We are raising <amount> to reach <milestone>. I would like to talk with
<partner> because <specific reason>. Deck attached / available on request.

Final ask:
I want to be respectful of your time. Is this a fit for <firm> right now? A
clear no is helpful too.
```

### Comparing term sheets (take every line to counsel)

Valuation and amount, instrument, option pool size and whether it is counted before or after the money, liquidation preference, board composition, protective provisions, pro-rata rights, founder vesting changes, exclusivity period, conditions to closing, and who pays legal fees.

### Closing list

- Lead confirmed and allocation table agreed (who invests how much).
- Definitive documents drafted and reviewed by counsel; board and shareholder approvals obtained.
- Signatures collected from every party; wire details confirmed by a second channel to guard against payment fraud.
- Funds received and matched to the bank statement, investor by investor.
- Cap table updated; securities issued or recorded; post-closing filings handled by counsel.
- Data room access revoked for those who passed; a snapshot of what investors saw is archived.
- Announcement only with each investor's consent; first investor update scheduled.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Pitch investors one at a time | Run batches in parallel | Serial processes lose momentum and leverage |
| Claim interest or a deadline that is not real | State only confirmed facts | Investors talk to each other; one false claim ends the round |
| Ask a connector to "just intro us" | Double opt-in with a forwardable note | Respects the connector and gets a warmer reception |
| Treat "keep us posted" as progress | Ask for the next step or a clear no | Soft maybes fill the pipeline with dead rows |
| Sign a term sheet without counsel | Lawyer review first, however friendly the investor | Control terms outlast the valuation |
| Stop outreach when one firm seems keen | Keep the process running until funds arrive | Deals fail late |

## Verification checklist

- [ ] Jurisdiction, entity and instrument were asked, and counsel is engaged on terms and documents.
- [ ] Every investor row is qualified, tiered and has a next step with a date.
- [ ] Every figure in outreach traces to the founder's own data; nothing is invented or rounded up.
- [ ] No statement of investor interest, competition or deadline is untrue.
- [ ] Each message was reviewed and sent by the founder; each document share was confirmed by the founder.
- [ ] Customer references were asked before their names were given.
- [ ] Funds received reconcile to signed documents and the updated cap table.

## Related

- Knowledge: `pitch-deck`, `startup-data-room`, `runway-and-burn-planning`, `founder-equity-and-vesting`, `investor-updates`, `financial-modeling`, `crm-pipeline`, `sales-outreach`, `accelerator-applications`.
- Agents: `deep-researcher`, `chief-of-staff`.
