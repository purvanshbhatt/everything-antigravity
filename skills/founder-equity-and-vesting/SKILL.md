---
name: founder-equity-and-vesting
disable-model-invocation: true
description: >-
  Prepares co-founders for equity decisions: a structured split conversation,
  vesting schedules and cliffs, what happens when a founder leaves, option
  pool basics with dilution arithmetic, and a question list for counsel. Use
  when founders are agreeing a split, adding a late co-founder, setting
  vesting or sizing an option pool. Educational only: not legal, tax or
  financial advice, and the rules differ by jurisdiction.
---

# Founder Equity and Vesting

Equity disputes end more young companies than competitors do. The fix is to
have the hard conversation early, write down the reasons, put every founder on
vesting and have a lawyer document it. This skill structures the conversation,
explains the concepts, runs the arithmetic and prepares the questions for
counsel. It does not decide the split and it does not draft legal documents.

**Ground rules.** This is general education, not legal, tax, financial or
investment advice. How shares, vesting, options and their taxation work differs
greatly by country and entity type, so ask where the company is or will be
incorporated and where each founder is tax-resident, and flag every structural
and tax point for a lawyer or accountant before anything is signed. Share
counts, valuations and contributions come from the founders' own records; any
figures in examples are illustrative only. Cap tables and founder agreements
are confidential and stay local unless the founders agree to share them.

## When to use

- "How should we split equity?", "is 50/50 a mistake?".
- A co-founder is joining late, going part-time or leaving.
- Setting or explaining vesting, cliffs and acceleration.
- Sizing an option pool before hiring or before a round.
- Preparing for the first meeting with a startup lawyer.

## When not to use

- Forming the entity and issuing the shares: `startup-incorporation-checklist`, then a lawyer.
- Negotiating a round and its terms: `fundraising-process`.
- Compensation and offers for employees: `hiring`.
- Drafting or reviewing the actual agreement: a lawyer (`contract-review` only helps a founder read a draft).
- Modelling the company's finances: `financial-modeling`.

## Workflow

1. **Establish the context.** Ask: country and entity type (or planned ones); whether shares have already been issued and to whom; each founder's tax residence; any investors, advisers or early employees with promised equity; and whether anyone has stopped working on the company.

   **Check:** A short context note lists jurisdiction, entity, current holders and every promise made so far, including verbal ones.

2. **Prepare separately.** Each founder fills in the contribution sheet (fields below) alone and writes down the split they think is fair and why. Collect the sheets without showing them to the others yet.

   **Check:** Every founder has submitted a sheet and a proposed split before the joint conversation.

3. **Hold the split conversation.** Use the agenda below. Reveal the proposals together, then discuss the differences factor by factor. Weight what each person will do over the next several years more than who had the idea or what happened so far. The agent keeps the notes and asks the questions; the founders decide.

   **Check:** The outcome is written down with reasons, each founder's commitment and what would cause a review.

4. **Agree vesting for everyone.** Every founder vests, including the one with the idea and the one with the money. A widely used convention is four years with a one-year cliff and monthly vesting after it; it is a convention, not a rule, and the founders may agree credit for time already worked. The legal mechanism (a company right to buy back unvested shares, or options that vest) depends on the jurisdiction.

   **Check:** The vesting start date, length, cliff and interval are written for each founder.

5. **Walk through the leaver scenarios.** Use the scenario table and answer each row together: who keeps what, at what price unvested or vested shares can be bought back, and what happens on a sale of the company. Define acceleration terms the founders want to ask counsel about.

   **Check:** Each scenario has an agreed answer or is on the counsel list as an open question.

6. **Size the option pool from the hiring plan.** List the roles to hire before the next round and a grant for each, using ranges from the founders' advisers or investors. The sum is the pool, plus a small margin. Do not pick a round percentage first. Note whether the pool is created before or after an investment, because that decides who is diluted.

   **Check:** The pool size traces to a list of roles and grants, not to a default percentage.

7. **Model the dilution.** Build a fully diluted cap table in a sheet: founders, pool, any convertible instruments, new investors. Show ownership before and after each event. Use the worked example in the reference to check the formulas, then replace the figures with the founders' own (`spreadsheet-modeling`).

   **Check:** Percentages sum to 100 at every stage and share counts reconcile to the signed records.

8. **Take it to counsel.** Hand the lawyer the context note, the agreed outcome and the question list below. Ask about tax filings with short deadlines first; in some countries an election must be filed within days or weeks of receiving shares, and missing it cannot be fixed later. The founders sign only documents a lawyer has prepared or reviewed.

   **Check:** Each question has a written answer from counsel, and deadlines are in the calendar with an owner.

9. **Record the result.** Update the cap table and the company's share records on the day documents are signed, and file the signed copies in the corporate records folder (`startup-incorporation-checklist`).

   **Check:** The cap table, the share register and the signed agreements show the same holders, numbers and vesting terms.

## Reference

### Contribution sheet

| Factor | Question |
| :--- | :--- |
| Commitment | Full-time from when? For how long without salary? |
| Role | What will this person be accountable for? Who is chief executive? |
| Past work | What has each built or done so far, and over how many months? |
| Money and assets | Cash invested, equipment, code or IP brought in (and who owns it legally) |
| Opportunity cost | Salary or position given up |
| Skills and network | What can this person do that is hard to hire for? |
| Risk | Personal financial situation and how long each can continue |
| Future | Expectations on pay, location, outside work, exit |

### Conversation agenda

1. Agree the purpose: a split everyone will still think fair in three years.
2. Reveal each proposed split and the reasoning at the same time.
3. Discuss the factors where the proposals differ most.
4. Agree roles and the decision rule for disagreements, including a tie-break if ownership is equal.
5. Agree vesting and the leaver scenarios.
6. Write the outcome and date it. Sleep on it before confirming.

Equal and unequal splits both work when the reasons are stated; a split one founder quietly resents does not.

### Terms to understand

| Term | Plain meaning |
| :--- | :--- |
| Vesting | Earning the right to keep equity over time |
| Cliff | The first period in which nothing vests; leaving before it means keeping nothing |
| Reverse vesting | Shares are held from the start but the company can buy back the unvested part |
| Good and bad leaver | Contract categories that set the buyback price depending on why someone leaves |
| Single-trigger acceleration | Unvested equity vests on one event, usually a sale of the company |
| Double-trigger acceleration | Vests only if the company is sold and the founder is then dismissed or demoted |
| Option pool | Equity reserved for future employees and advisers |
| Fully diluted | Counting all shares, the whole pool and everything that can convert into shares |

### Leaver scenarios to answer

| Scenario | Questions |
| :--- | :--- |
| Leaves before the cliff | Keeps nothing? Any credit for work before incorporation? |
| Leaves after eighteen months | Keeps the vested part; who may buy the rest and at what price? |
| Asked to leave by the board | Same as resigning, or different? |
| Long illness or death | Does vesting pause, continue or accelerate? |
| Goes part-time | Does vesting slow or stop? |
| Company is sold | Does anything accelerate; single or double trigger? |

### Worked dilution example (illustrative figures only)

Two founders hold 5,000,000 shares each. An investor will own 20 percent after the round, and a 10 percent pool is required.

```text
Pool created before the money (counted in the pre-money):
  Founders 70% -> total = 10,000,000 / 0.70 = 14,285,714 shares
  Pool      10% = 1,428,571    Investor 20% = 2,857,143
  Each founder: 35.0%

Pool created after the money (everyone diluted):
  After investment: total = 10,000,000 / 0.80 = 12,500,000; investor 2,500,000
  After pool: total = 12,500,000 / 0.90 = 13,888,889; pool 1,388,889
  Each founder: 36.0%    Investor: 18.0%
```

The same headline pool costs the founders more when it sits in the pre-money. Which applies is a term to negotiate with counsel's help.

### Questions for counsel

- Which mechanism implements founder vesting here, and what are the tax effects at grant, at vesting and at sale?
- Are there elections or filings with deadlines after shares are issued, and who files them?
- At what price must founders buy their shares, and how is that documented?
- How should good and bad leaver terms and buyback prices be set?
- Is acceleration advisable, and how do investors in this market view it?
- What option plan suits employees in each country where the company will hire, and is a formal valuation needed before granting?
- What happens to pre-incorporation work and IP, and to promises made to advisers or early helpers?
- Which decisions need unanimous founder consent, and how are deadlocks resolved?

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Split on a handshake and move on | Structured conversation, written reasons | Unspoken assumptions surface at the worst time |
| Skip vesting because "we trust each other" | Vest every founder | A departed founder with a large stake can make the company unfundable |
| Reward only the past (the idea, the first prototype) | Weight future commitment | Most of the work is still ahead |
| Promise equity verbally to helpers and advisers | Write it down or do not promise it | Verbal promises become disputed claims in diligence |
| Choose a pool percentage because it is "standard" | Build it from the hiring plan | An oversized pool dilutes founders for no reason |
| Let the agent decide the split | Founders decide; the agent structures and records | It is a judgement about people and commitment |

## Verification checklist

- [ ] Jurisdiction, entity and each founder's tax residence were asked.
- [ ] Each founder prepared a contribution sheet and a proposal independently.
- [ ] The split, the reasons and the roles are written and dated.
- [ ] Every founder has a vesting start, length, cliff and interval.
- [ ] Leaver scenarios have answers or are on the counsel list.
- [ ] The option pool traces to a hiring plan.
- [ ] The cap table is fully diluted, sums to 100 percent and uses the founders' real figures.
- [ ] The question list went to a lawyer; tax deadlines are in the calendar.
- [ ] Nothing was signed without legal review, and no advice on what to accept was given.

## Related

- Knowledge: `startup-incorporation-checklist`, `fundraising-process`, `startup-data-room`, `hiring`, `spreadsheet-modeling`, `financial-modeling`, `contract-review`, `meeting-facilitation`.
- Agents: `chief-of-staff`.
