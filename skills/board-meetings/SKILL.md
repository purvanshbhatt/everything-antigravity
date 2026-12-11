---
name: board-meetings
disable-model-invocation: true
description: >-
  Prepares a startup board meeting end to end: the pre-read deck built from
  sourced numbers, a time-boxed agenda, decision memos, draft minutes, an
  action log, and consent resolutions flagged for counsel.
  Use when the user asks to prepare a board meeting or board deck, write board
  minutes, list what needs board approval, or track board action items. The
  agent drafts; the CEO approves and sends, and counsel finalises legal text.
---

# Board Meetings

A board meeting works when directors arrive having read the numbers, spend the time on the questions that matter, make the decisions the company needs, and leave a clean record. This skill runs that cycle: governance facts, decisions, agenda, pre-read, minutes and follow-through.

**Ground rules.**

- Notice periods, quorum, voting thresholds, who may attend, and whether the board can act by written consent come from the law where the company is incorporated and from its own documents (articles or bylaws, shareholder and investor agreements). Ask for the jurisdiction and read the documents; never state these from memory.
- Never invent figures, customers or quotes. Every number in the pre-read has a named source and an as-of date; a missing number is `[TK: owner]`, not an estimate.
- Resolutions, consents and minutes are legal records. The agent drafts inputs marked "for counsel"; the company's lawyer settles wording and formalities.
- Board materials are confidential. The agent prepares them; the CEO or chair approves and sends.

## When to use

- "Prepare our board meeting", "build the board deck", "what do we need the board to approve?"
- "Write up the minutes from these notes" or "track the action items from the last board meeting".
- A first board meeting after a funding round.
- An approval is needed between meetings and the company wants to act by written consent.

## When not to use

- The monthly or quarterly email to investors: `investor-updates`.
- A fundraising deck for new investors: `pitch-deck`.
- Building the forecast or the metrics themselves: `financial-modeling`, `unit-economics`.
- Running team meetings, workshops or retrospectives: `meeting-facilitation`.
- Legal advice on directors' duties or what the law requires: the company's lawyer.

## Workflow

1. **Establish the governance facts.** Ask for the jurisdiction of incorporation, then read the governing documents with `view_file` and `grep_search` for `notice`, `quorum`, `written consent`, `observer` and `protective`. Record directors and observers, the chair, the secretary, the notice period and method, quorum, voting thresholds, matters that also need investor or shareholder approval, and the lawyer's name, quoting the clause for each.

   **Check:** Each fact cites a document and clause, or is listed as a question for counsel.

2. **Set the timeline backwards from the meeting date.** Start from the table below; the pre-read goes out no later than the documents require and early enough to be read. Put each milestone and its owner in an Antigravity task list.

   **Check:** The notice date satisfies the clause found in step 1, and every milestone has an owner.

3. **List the decisions needed, before any slides.** Ask the CEO and finance lead what requires a board decision this cycle, and check the list of commonly board-level matters below against the documents. For each, write a decision memo: the question, background, options, management's recommendation, financial effect with its source, the approval required under the documents, and the resolution wording status (with counsel, drafted, final).

   **Check:** Every decision has a memo and a counsel status, and the required approval cites a clause.

4. **Agree the agenda with the chair.** Build a time-boxed agenda (pattern below). Routine approvals go on a consent agenda taken in one vote, reporting stays in the pre-read, and most of the time goes to one or two strategic topics, each phrased as a question. Include a closed session if the board holds one.

   **Check:** Every item has a time, a lead and a stated outcome (decide, advise or note), and reporting takes a small share of the time.

5. **Build the pre-read from sources.** Follow the outline below. Pull each figure from the finance system, the metrics dashboard or a file the owner provides, and write the source and as-of date under every table. Show actuals against plan and against the previous meeting, with the same metric definitions as last time; if a definition changed, say so and restate the prior numbers. Put bad news in the CEO summary, in plain words. If the workspace holds the source data, delegate cross-checking to the `data-analyst` subagent.

   **Check:** No figure lacks a source and date, variances are explained, and no `[TK]` remains.

6. **Reconcile, then hand over for sending.** Search the deck with `grep_search` for each headline figure (cash, runway, revenue, headcount) and confirm it reads the same everywhere it appears. Mark preliminary or unaudited figures as such and every page "Confidential". Deliver the pack as an Antigravity artifact for the CEO's review. The CEO sends it and calls directors beforehand about anything contentious, so nothing in the room is a surprise.

   **Check:** Headline figures agree across pages, the CEO approved the pack, and the CEO sent it.

7. **Draft the minutes.** From the secretary's notes, write minutes using the template below: who attended and that a quorum was present, how notice was given or waived, each topic at summary level, each resolution with the vote, abstentions and recusals, and the time of adjournment. Record that the board discussed and decided, not who said what. Mark any part where the lawyer gave legal advice so counsel can decide how it is recorded. Send the draft to the secretary and counsel, not to the board. Once the board approves the minutes (usually at its next meeting), note where the signed copy is filed.

   **Check:** Every resolution in the minutes matches the wording counsel settled, attendance and quorum are stated, and no opinion is attributed to a named person.

8. **Issue the action log.** Within a day or two, list every commitment made: action, owner, due date, and the agenda item it came from. Keep it apart from the minutes. The CEO sends it, and it opens the next pre-read with a status per item.

   **Check:** Each action has one owner and a date, and the previous meeting's actions all show a status.

9. **Prepare written consents when the board acts between meetings.** First confirm with counsel that the documents and local law allow it and whether every director must sign. Prepare only the factual schedule (for an equity grant: recipient, number, type and vesting terms from the owner's records) and a plain-language description. Counsel drafts the resolution and directs how signatures are collected and filed.

   **Check:** The consent package is labelled "draft for counsel", its schedule matches the owner's records line by line, and nothing was circulated for signature by the agent.

## Patterns

### Timeline (typical practice, adjust to the documents)

| When | Milestone |
| :--- | :--- |
| 3 weeks before | Topics and decisions agreed with the chair; counsel told what needs resolutions |
| 2 weeks before | Data cut-off set; section owners assigned |
| 5 to 7 days before | CEO calls each director on contentious items |
| 3 to 5 business days before, and within the notice period | Pre-read and agenda sent by the CEO |
| 1 to 2 days after | Action log sent |
| Within a week | Draft minutes to secretary and counsel |
| Next meeting | Minutes approved and signed |

### Matters that commonly go to the board

A prompt list, not an answer; confirm each against the documents and with counsel: the annual budget and material changes to it; issuing shares or options, equity plans and the valuations used to price options; financings, debt and guarantees; appointing or removing officers, and executive pay; acquisitions, disposals and contracts above a size the documents set; bank signatories and auditors; related-party transactions and conflicts of interest.

### Decision memo

```markdown
## Decision <n>: <question in one sentence>
- Background: <three to five lines>
- Options: A <...> / B <...> / do nothing <...>
- Recommendation: <option and why>
- Financial effect: <figure> (source: <system or file>, as of <date>)
- Approval required: <threshold> per <document, clause>; further consents: <...>
- Resolution wording: with counsel / drafted / final
```

### Agenda (example for two hours)

| Time | Item | Lead | Outcome |
| :--- | :--- | :--- | :--- |
| 0:00 | Open, quorum, approve prior minutes, consent agenda | Chair | Decide |
| 0:10 | CEO summary and questions on the pre-read | CEO | Note |
| 0:25 | Strategic topic 1: `<question>` | CEO | Advise |
| 1:05 | Strategic topic 2: `<question>` | Exec lead | Advise |
| 1:35 | Decisions requiring a vote | Chair | Decide |
| 1:50 | Closed session, if held | Chair | As counsel advises |

### Pre-read outline

1. CEO summary on one page: what is working, what is not, what worries me, what I need from the board.
2. Decisions requested, with memos.
3. Scorecard: key metrics against plan and the last meeting, with definitions.
4. Financials: results against budget, cash, burn, runway, forecast changes and why.
5. Customers and pipeline: wins, losses, churn, with reasons.
6. Product and engineering: shipped, slipped, next.
7. People: hires, departures, open roles, organisation changes.
8. Strategic topics: context for each question on the agenda.
9. Risks, legal and compliance matters, as counsel directs.
10. Appendix: detailed tables, status of prior actions.

### Minutes

```markdown
# Minutes of a meeting of the board of directors of <Company>
Date, time, place or video link:
Present (directors): | Also attending: | Absent:
Chair: | Secretary:
Notice and quorum: <how notice was given or waived; quorum present>
1. Prior minutes: <approved / approved as amended>
2. <Topic>: The board received <report> and discussed <subject>.
3. <Resolution title>: RESOLVED, <wording from counsel>.
   Vote: <for / against / abstained>; recused: <name, reason>
Arrivals and departures during the meeting: <name, time>
Adjourned at: | Signed: <secretary> | Approved on: <date>
```

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| State a notice period or quorum from memory | Quote the company's documents; ask counsel | They differ by company and jurisdiction |
| Smooth, round or estimate a number | Source and date every figure; mark `[TK]` | Directors rely on the pack |
| Write minutes as a transcript | Record topics, decisions and votes | Minutes are a legal record, not a narrative |
| Draft resolution wording as final | Inputs for counsel; counsel settles the text | Defective approvals can be costly to fix |

## Verification checklist

- [ ] Jurisdiction recorded; notice, quorum, thresholds and consent rules quoted from the documents or raised with counsel; dates satisfy them.
- [ ] Every decision has a memo, a required-approval citation and a counsel status.
- [ ] Agenda is time-boxed with outcomes; discussion outweighs reporting.
- [ ] Every figure has a source and as-of date and matches across pages; nothing invented; bad news is in the summary.
- [ ] Minutes state attendance, quorum, resolutions and votes, with no attributed opinions; draft went to secretary and counsel.
- [ ] Action log issued with one owner and a date per item; written consents prepared as drafts for counsel only.
- [ ] The CEO approved and sent everything that went to the board.

## Related

- Knowledge: `investor-updates`, `pitch-deck`, `financial-modeling`, `unit-economics`, `okrs`, `meeting-facilitation`, `presentation-slides`, `data-storytelling`, `business-compliance-calendar`, `contract-review`.
- Agents: `data-analyst`, `chief-of-staff`.
