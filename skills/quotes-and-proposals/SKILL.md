---
name: quotes-and-proposals
disable-model-invocation: true
description: >-
  Prepares estimates, quotes and proposals for service businesses: scope with
  acceptance criteria, assumptions and exclusions, pricing options built from
  the owner's own rates, payment terms, a validity date and a follow-up
  cadence. Use when the user asks to quote a job, write a proposal or
  estimate, price a project in tiers, or chase a proposal that went quiet.
  Drafts only: the owner approves and sends, and terms go to a lawyer.
---

# Quotes and Proposals

A proposal wins when the client sees their problem in it, understands exactly what they get, and can say yes without another meeting. This skill builds that document from the owner's real notes and rates: a tight scope, its assumptions, priced options, terms, an expiry date, and follow-ups that turn silence into an answer.

**Ground rules.**

- Never invent figures. Rates, costs, effort and discounts come from the owner; if a number is missing, ask for it or leave `[TK: owner to supply]`. Never invent clients, case studies, testimonials, logos or results.
- What makes a quote binding, what it must state, how tax is shown, and what cancellation rights a consumer has all differ by jurisdiction. Ask where the business and the client are and whether the client is a company or a consumer. Flag terms for a lawyer and tax treatment for an accountant.
- The agent prepares documents and follow-up drafts. The owner approves each one and sends it.

## When to use

- "Quote this job", "write a proposal for this client", "turn my call notes into an estimate".
- Pricing a project as good, better and best options.
- A proposal was sent and the client has gone quiet.
- Building a reusable quote or proposal template.

## When not to use

- Deciding the business's price list or packaging in general: `pricing-strategy`.
- The contract that follows a yes (statement of work, master agreement): `contract-drafting`; reading the client's paper: `contract-review`.
- Finding and approaching prospects who have not asked for anything: `sales-outreach`.
- Tracking deals and forecasting: `crm-pipeline`.

## Workflow

1. **Pick the document and confirm the basics.** Choose estimate, quote or proposal from the table below. Ask for the jurisdiction of both parties, business or consumer client, currency, who decides on the client side and by when. Ask for the owner's rate card, standard terms and any earlier quote to this client.

   **Check:** Document type, jurisdictions, currency and decision maker are recorded. No rate card means the pricing step waits for the owner's numbers.

2. **Capture the client's situation in their words.** Read the brief, emails and call notes with `view_file`. Extract the problem, the outcome wanted, the deadline and its reason, constraints, anything said about budget, and what else they are considering. Quote their phrasing where possible. List what is still unknown as questions for the owner to ask.

   **Check:** Every statement about the client traces to a note or message; open questions are listed, not guessed at.

3. **Define the scope as deliverables.** Write each deliverable with what it is, its acceptance criterion, the number of revision rounds included, and its place in the timeline. Describe results, not hours. Add milestones with dates relative to the start ("week 3"), since the start depends on the client's yes.

   **Check:** A stranger could tell from each line whether the deliverable has been delivered.

4. **Write assumptions, exclusions and client responsibilities.** For each assumption, state what happens if it proves false ("content supplied by the client by week 2; later delivery moves the launch date by the same amount"). List what is explicitly out of scope, especially things a client might reasonably expect. List what the client must provide and by when: access, content, approvals within a stated number of days, one named decision maker.

   **Check:** Every risk the owner mentioned appears as an assumption, an exclusion or a priced item.

5. **Build the price from the owner's numbers.** In a private worksheet, estimate effort per deliverable with the owner, multiply by their rates, add expenses and the contingency they choose. Then shape two or three options, each a complete job, that differ in scope, speed or risk carried, not the same work at three prices. Mark one as recommended and say why in terms of the client's goal. Recompute every total with a command, not by eye:

   ```bash
   node -e "console.log((38*120 + 450).toFixed(2))"
   ```

   Show tax as the accountant advises for that client and place. For an estimate, give a range and say what drives the low and high ends.

   **Check:** Each option's total equals the sum of its lines, the owner confirmed every figure, and the internal worksheet is not in the client document.

6. **Set the terms and the validity date.** Use the terms checklist below, drawing on the owner's standard terms; where none exist, draft plain-language terms and mark them for a lawyer's review before first use. State validity as a calendar date and say what happens after it (price and start date reconfirmed). Say exactly how to accept: sign, reply in writing, or pay the deposit.

   **Check:** Payment schedule, change process, validity date and acceptance method are all present, and unreviewed terms are flagged.

7. **Add proof that is real and permitted.** One or two relevant past projects, with the client's permission to be named, the measured result and its source. Team members who will actually do the work. If the owner has no permitted example, leave the section out.

   **Check:** Every name, figure and quote in this section was supplied by the owner and cleared for use.

8. **Assemble, review and hand to the owner.** Follow the skeleton below, with a first page that stands alone: their goal, the recommended option, the price, the start date and how to say yes. Deliver it as an Antigravity artifact. List every `[TK]` and every flag for the lawyer or accountant. The owner edits, approves and sends.

   **Check:** No `[TK]` remains in the approved version, the summary page matches the detail, and the owner sent it.

9. **Draft the follow-up cadence.** Prepare the messages in the cadence table below, each short, each adding something, each with one question. Record sent dates and replies in the pipeline (`crm-pipeline`). Stop on a no. After the closing note, mark the deal lost with the reason; if the answer is yes, hand over to `contract-drafting`.

   **Check:** Each follow-up is a draft awaiting the owner's send, has a date, and none is sent after the client declines.

## Patterns

### Estimate, quote or proposal

| Document | What it says | Use when | Watch for |
| :--- | :--- | :--- | :--- |
| Estimate | A likely cost range, stated as approximate | Scope is still uncertain; the client needs a budget figure | Label it clearly as an estimate and state what could change it |
| Quote | A fixed price for a defined scope, open until a date | Scope is clear and repeatable | Acceptance may form a contract; rules vary, so check terms with a lawyer |
| Proposal | The problem, the approach, options, price and terms | The client is comparing providers or the work needs explaining | Length: lead with a one-page summary |

### Scope line

```text
D<n>  <deliverable>
      Includes: <what is in it>
      Accepted when: <observable criterion>
      Revisions: <n> rounds; further rounds at <owner's rate>
      Due: week <n> after start, given <client input> by week <n>
```

### Pricing models

| Model | Fits | Risk sits with | Say in the document |
| :--- | :--- | :--- | :--- |
| Fixed price | Well-defined deliverables | Provider | The scope and the change process |
| Time and materials | Open-ended or exploratory work | Client, or shared with a cap | Rates, reporting rhythm, any cap |
| Retainer | Ongoing work | Shared | Monthly allowance, rollover rule, notice period |
| Staged | Large or unclear projects | Shared | A paid discovery stage, then a firm price for the rest |

### Terms checklist

| Term | Decide |
| :--- | :--- |
| Payment | Deposit, milestones or monthly; due dates; accepted methods |
| Validity | The date the offer lapses |
| Changes | Written change request, priced and approved before work starts |
| Timeline | Start date depends on acceptance and deposit; client delays move the dates |
| Ownership | When work product transfers; what the provider keeps |
| Cancellation | Notice, fees for work done, non-refundable items |
| Late payment, warranty, liability | From the owner's standard terms, reviewed by a lawyer |
| Tax | As the accountant advises for this client and place |

### Proposal skeleton

```markdown
# <Project> for <Client> | <date> | Valid until <date>
## Summary: your goal, our recommendation, price, start, how to accept
## What we heard (the situation in your words)
## Approach
## Scope and deliverables
## Timeline and what we need from you
## Options and pricing
## Assumptions and exclusions
## Relevant work and team
## Terms
## Acceptance
```

A quote uses the summary, scope, price, assumptions, terms and acceptance sections on one or two pages.

### Follow-up cadence

| When | Message | Purpose |
| :--- | :--- | :--- |
| Day 0 | Send with a two-line summary; propose a walkthrough call | Make sure it is read |
| Day 2 to 3 | "Any questions I can answer?" plus one clarification worth having | Surface objections early |
| Day 7 | Something useful: an answer to a likely concern, a relevant example | Stay helpful, not pushy |
| 3 days before validity ends | Reminder of the date and what changes after it | A real reason to decide |
| After expiry | Closing note: "Shall I close this, or is the timing later?" | Get a yes, a no or a not-yet |

Adjust the spacing to the client's stated decision date. One channel, one thread, one question per message.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Guess a rate or a "market price" | Use the owner's numbers or leave a `[TK]` | A wrong price is a commitment or a lost deal |
| Scope as a list of hours | Deliverables with acceptance criteria | Hours invite haggling and hide the result |
| One take-it-or-leave-it price | Two or three complete options | The choice becomes which, not whether |
| Discount for nothing | Trade it for scope, term or payment speed | An unearned discount resets the price |
| Invent a testimonial or client logo | Real, permitted proof or none | It is false and it is checkable |
| Send, or follow up, for the owner | Drafts for approval | The offer binds the business |
| "Just checking in" three times | Each follow-up adds something and asks one question | Empty nudges train clients to ignore you |

## Verification checklist

- [ ] Document type, jurisdictions, client type and currency are recorded; statements about the client come from their own messages.
- [ ] Every deliverable has an acceptance criterion and revision limit.
- [ ] Assumptions state their consequence; exclusions and client responsibilities are listed.
- [ ] All figures came from the owner; totals were recomputed; the internal worksheet is not included.
- [ ] Options are complete and distinct, with one recommended.
- [ ] Payment terms, change process, a validity date and the acceptance method are present.
- [ ] Terms are flagged for a lawyer and tax for an accountant where not already reviewed.
- [ ] No invented clients, results or testimonials; no `[TK]` in the approved version.
- [ ] The owner approved and sent the document; follow-ups are dated drafts.

## Related

- Knowledge: `pricing-strategy`, `contract-drafting`, `contract-review`, `crm-pipeline`, `sales-outreach`, `copywriting`, `case-study-writing`, `brand-messaging`, `docx-documents`, `pdf-toolkit`.
- Agents: `marketing-strategist`, `technical-writer`.
