---
name: startup-idea-validation
disable-model-invocation: true
description: >-
  Validates a startup idea before anything is built: a falsifiable hypothesis,
  the riskiest assumption first, problem interviews about past behaviour,
  smoke tests and pre-sales, evidence thresholds written down in advance, and
  a dated kill, pivot or continue decision. Use when a founder asks whether an
  idea is worth pursuing, wants an interview script or a landing-page test, or
  has mixed early signals. Never invents demand.
---

# Startup Idea Validation

Validation is a series of cheap tests designed so that the idea can fail. The
founder decides in advance what result would stop the work, runs the test, and
then honours the decision. This skill writes the hypothesis, the test plan, the
scripts and the decision memo. The evidence comes only from real people.

**Ground rules.** Never invent interviews, quotes, signups, conversion rates or
market demand, and never fill a gap with a "typical" figure presented as the
founder's result. Numbers come from the founder's own tests. Taking deposits or
pre-orders, collecting emails and recording calls are regulated differently in
each country: ask for the jurisdiction and flag payment terms, consumer rules,
tax on pre-sales and privacy notices for a lawyer or accountant. This is not
legal, tax or financial advice. Do not send interview recordings or customer
lists to external services without consent.

## When to use

- "Is this idea any good?", "how do I validate before I quit my job?".
- Planning problem interviews, a landing-page test or a pre-sale.
- Early signals are mixed and the founder needs a decision rule.
- A founder has built for months and has no evidence of demand.

## When not to use

- De-risking a feature inside a product that already has users: `product-discovery`.
- Market sizing and industry structure: `market-research`.
- Formal usability studies or large surveys: `ux-research`, `survey-analysis`.
- The idea is validated and needs a route to customers: `go-to-market-plan`.
- Measuring a change in a live product: `ab-testing`.

## Workflow

1. **Write the hypothesis so it can be wrong.** Use this form: "*<specific segment>* has *<problem>* at least *<how often>*, today solves it with *<workaround>*, and will *<commitment: pay X, switch, sign>* for *<outcome>*." Vague segments ("small businesses") cannot be tested; narrow until the founder can name twenty real people or companies in it.

   **Check:** The sentence names a segment, a frequency, a current workaround and a commitment.

2. **List the assumptions and rank them.** Typical ones: the segment exists and is reachable; the problem is frequent and costly; the current workaround is bad enough to switch; someone holds a budget; the price covers the cost to serve; it can be built; it is lawful to offer. Score each by "how likely to be false" and "how fatal if false". Test the worst one first, with the cheapest test that could disprove it.

   **Check:** One assumption is marked as the current riskiest, with a reason.

3. **Set thresholds before collecting evidence.** For each test, write a card (template below) with the metric, sample, pass line, fail line, deadline and budget, and what happens on each outcome. Derive the pass line from the founder's own economics, for example the conversion the business needs at the intended price, not from a benchmark the agent supplies. Date the card and save it as an artifact so it cannot drift.

   **Check:** The card is saved and dated before the test starts, and the founder has said "if we miss the fail line, we stop or change".

4. **Run problem interviews.** Recruit from the segment, not from friends or people who know the idea. Ask about the last time the problem happened, what they did, what it cost and what they have already tried or paid for (script below). Do not pitch. Take verbatim notes; record only with consent. Continue until several consecutive interviews add nothing new, then stop.

   **Check:** Each interview has a row in the evidence log with a verbatim quote and three yes or no fields: has the problem, has an active workaround, has spent money or serious time on it.

5. **Run a smoke test of demand.** Build one page with one promise and one call to action, and bring visitors from the channel the business would really use. Measure visitors, clicks on the call to action and completed commitments. Be honest on the page: if the product does not exist, say so after the click ("we are not live yet; join the list") and state what happens to the email address.

   **Check:** The traffic source, visitor count and conversions are recorded from the founder's analytics, and the sample reached the size on the card.

6. **Ask for commitment.** Move the most interested people up the commitment ladder below: a second meeting, an introduction to the budget holder, a signed letter of intent, a refundable deposit, a paid pilot. Put the price in front of them. Put deposit and pilot terms in writing, including the refund rule.

   **Check:** Commitments are counted by rung, and compliments are counted as zero.

7. **Read the evidence against the card.** Fill the result next to the pre-set lines. Keep facts and quotes in one column and interpretation in another. If the threshold is changed after seeing data, log that as a new test with a new date; the old test failed.

   **Check:** Every claim in the summary links to a row in the evidence log or to an analytics export.

8. **Decide and write it down.** Kill, pivot or continue. A pivot changes one variable (segment, problem, solution, channel or price) and gets a new hypothesis and card. Continue means the next riskiest assumption, not "start building everything". Write a one-page decision memo artifact: hypothesis, tests, results against thresholds, decision, next test.

   **Check:** The memo has a date, a decision and the name of the person who made it.

## Reference

### Test card

```text
Assumption:        <the belief being tested>
Test:              <interviews | landing page | pre-sale | concierge | ...>
Who and how many:  <segment, sample size, how recruited>
Metric:            <exact definition, numerator and denominator>
Pass line:         <result that justifies the next step>
Fail line:         <result that stops or changes the idea>
Between the lines: <what we do if the result is ambiguous>
Deadline, budget:  <date, money and hours>
Written on:        <date, before the test starts>
```

### Assumption to cheapest test

| Assumption | Cheapest honest test | Strong signal | Weak signal |
| :--- | :--- | :--- | :--- |
| The problem is real and frequent | Problem interviews | Unprompted stories, existing workaround, money already spent | "That would be nice" |
| We can reach the segment | Outreach or a small ad test in the real channel | Replies and booked calls at a sustainable effort | Opens and likes |
| They want this solution | Landing page, demo of a mock-up | Click-through to a priced call to action, request for access | Time on page |
| They will pay this price | Pre-sale, deposit, paid pilot | Money or a signed commitment | Verbal "I would pay" |
| We can deliver the value | Concierge: do it by hand for a few customers | Repeat use, referral, renewal | Polite thanks |
| It is lawful and insurable | A short consultation with a lawyer in the target market | Written answer | A forum thread |

### Problem interview script

1. "Tell me about the last time *<situation>* came up. What happened?"
2. "What did you do about it? Walk me through the steps."
3. "What did that cost you in time, money or risk?"
4. "What else have you tried? What did you pay for it? Why did you stop?"
5. "Who else is involved when this happens? Who decides what gets bought?"
6. "If this were solved tomorrow, what would change for you?"
7. "Who else should I talk to about this?"

Avoid "would you use", "would you pay" and "do you like"; answers to hypotheticals are not evidence.

### Commitment ladder

| Rung | What they give | Evidence value |
| :--- | :--- | :--- |
| Compliment | Kind words | None |
| Contact | Email address, follow | Low |
| Time | A second meeting, a workflow walkthrough | Medium |
| Reputation | Introduction to their boss or peers | Medium to high |
| Signature | Letter of intent, pilot agreement | High |
| Money | Deposit, pre-order, paid pilot | Highest |

### Evidence log columns

Date, source (interview, page, pre-sale), person or company (coded if confidential), segment, verbatim quote or metric, has problem, has workaround, has spent, rung reached, link to note or export.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Ask "would you use this?" | Ask what they did last time | People are polite about the future and accurate about the past |
| Interview friends and family | Recruit strangers in the segment | People who like you protect your feelings |
| Set the pass line after seeing results | Write the card first and date it | Any result can be explained as a success afterwards |
| Count signups from a giveaway or from your own network | Count commitments from the real channel | Incentives and friendship are not demand |
| Pitch for the first twenty minutes | Listen first; show the idea last, if at all | Pitching turns an interview into a courtesy |
| Build the product to "see if people want it" | Test the riskiest assumption with a cheaper artefact | Building is the most expensive test available |
| Take payment with no disclosure or refund rule | State clearly what is being bought and when; write the refund terms | Consumer and payment rules apply to pre-sales |
| Present a guess as a finding | Label assumptions, and report only collected data | Decisions and later investor claims rest on this record |

## Verification checklist

- [ ] The hypothesis names a segment, frequency, workaround and commitment.
- [ ] The riskiest assumption was identified and tested first.
- [ ] Each test card was written and dated before the test began.
- [ ] Pass and fail lines came from the founder's own economics.
- [ ] Every quote and number traces to the evidence log or an export; nothing was invented.
- [ ] Interviews asked about past behaviour and were recorded only with consent.
- [ ] Pages and pre-sales were honest about what exists; jurisdiction-specific payment, tax and privacy points were flagged for a lawyer or accountant.
- [ ] A dated decision memo records kill, pivot or continue.

## Related

- Knowledge: `product-discovery`, `go-to-market-plan`, `market-research`, `competitive-analysis`, `ux-research`, `survey-analysis`, `pricing-strategy`, `unit-economics`, `accelerator-applications`, `business-plan`.
- Agents: `product-manager`, `deep-researcher`.
