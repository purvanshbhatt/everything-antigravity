---
name: go-to-market-plan
disable-model-invocation: true
description: >-
  Builds a go-to-market plan for a new product or segment: an ideal customer
  profile drawn from real customers, positioning against the true alternative,
  a sales motion, two or three channel bets with budgets and stop rules, a
  pricing hook, a staged launch sequence and leading metrics. Use when a
  founder asks how to win first customers, choose channels or plan a launch.
  Uses only the founder's own data.
---

# Go-to-Market Plan

A go-to-market plan answers four questions on one page: who buys first, why
they choose this over what they do today, how the company reaches them, and
which early numbers show it is working. This skill turns the founder's evidence
into that page and a short list of time-boxed bets.

**Ground rules.** Every customer fact, conversion rate, price point and quote
comes from the founder's own data; never invent them, and label anything that
is an assumption. Benchmarks from elsewhere are context, not targets. Pricing,
promotions, outbound email, advertising claims and reseller terms are regulated
differently by country: ask for the target markets and flag those points for a
lawyer or accountant. This is not legal, tax or financial advice. Customer
lists and call notes stay local unless the founder agrees to share them.

## When to use

- "How do we get our first customers?", "which channel should we bet on?".
- Entering a new segment or geography with an existing product.
- The plan is "do some marketing" and needs focus, owners and numbers.
- Before a launch, to decide audience, offer and sequence.

## When not to use

- There is no evidence yet that anyone wants the product: `startup-idea-validation`.
- Detailed packaging, tiers and price levels: `pricing-strategy`.
- Executing the launch itself with assets and a day-by-day runbook: `/marketing-launch`.
- Experiment loops on an existing funnel: `growth-marketing`, `ab-testing`.
- Writing outbound sequences: `sales-outreach`.
- A full plan for a lender or board: `business-plan`.

## Workflow

1. **Collect the evidence.** Ask for the customer list with plan, price, source and start date; won and lost deals; interview notes; funnel analytics. Read exports with `view_file`. If there are no customers, use interviews and commitments from `startup-idea-validation`, and mark the whole plan as a hypothesis.

   **Check:** A short evidence list states what data exists, for what period, and what is missing.

2. **Define the ideal customer profile.** Start from the best current customers: fastest to buy, most active, least support, still paying. Find what they share (table below). Write one profile, plus an explicit "not for" list. One profile at a time; a second comes only after the first is working.

   **Check:** The founder can name at least five real customers or prospects that match, and one tempting group that is excluded on purpose.

3. **Write the positioning.** Identify the true alternative, which is usually a spreadsheet, an agency, an internal tool or doing nothing rather than a named competitor (`competitive-analysis`). Fill the statement in the reference section. Read it to a few people in the profile and ask them to say it back.

   **Check:** People in the profile can repeat who it is for and why it is better than their current approach, without the founder's help.

4. **Choose the sales motion.** Match the motion to price and buyer using the table below. The price has to fund the motion: a field sales process cannot be paid for by a low monthly subscription. Check the arithmetic with the founder's own numbers in `unit-economics`.

   **Check:** The plan states the motion, the expected deal size and who in the customer signs.

5. **Place two or three channel bets.** List candidate channels where the profile already spends attention. Score each for reach into the profile, cost and time to a first signal, and any unfair advantage the founder has. Pick at most three and write a bet card for each. Everything else waits.

   **Check:** Each bet has a hypothesis, an owner, a budget, an end date, a success metric and a stop rule.

6. **Design the pricing hook.** Decide the first offer that makes "yes" easy without giving the product away: a time-limited trial, a free tier with a clear limit, a paid pilot with a success criterion, a design-partner price in exchange for feedback and a reference. State what it converts into and when.

   **Check:** The offer names the price after the hook ends and the event that triggers the conversation.

7. **Sequence the launch.** Move through the stages below in order and write entry and exit criteria for each. A public launch amplifies what already works; it does not create product-market fit.

   **Check:** The current stage is named, with the evidence that satisfied the previous stage's exit criteria.

8. **Pick leading metrics.** Choose a few numbers per funnel step that move within days or weeks. Record the baseline from the founder's data; the founder sets the targets. Review weekly, and keep, change or stop each bet at its end date.

   **Check:** Each metric has a definition, a data source, a baseline with a date and an owner.

9. **Write the one-page plan.** Produce it as an artifact for the founder to review: profile, positioning, motion, bets, hook, stage, metrics, risks, next review date.

   **Check:** A new team member could read the page and know what to do on Monday and what not to do.

## Reference

### Ideal customer profile fields

| Field | Question |
| :--- | :--- |
| Who | Company type and size, or person and situation |
| Trigger | What event makes them look for a solution now? |
| Pain | What does the problem cost them, in their words? |
| Current alternative | What do they use today, and what do they dislike about it? |
| Buyer and user | Who pays, who uses, who can block? |
| Budget | Which budget pays, and roughly what they already spend |
| Where they are | Communities, publications, tools, events, search terms |
| Disqualifiers | Signs that a prospect looks similar but will not succeed |

### Positioning statement

```text
For <ideal customer> who <trigger or pain>,
<product> is a <category the buyer already understands>
that <main outcome, measurable where the founder has data>.
Unlike <true alternative>, it <key difference>,
because <proof the founder can show: a result, a customer, a mechanism>.
```

### Motion by deal size

| Motion | Fits when | First steps |
| :--- | :--- | :--- |
| Self-serve | Low price, single user decides, value visible in minutes | Sign-up flow, onboarding, in-product upgrade |
| Sales-assisted | Mid price, small team decides, some setup | Trial plus a human for qualified accounts |
| Sales-led | High price, several stakeholders, security or legal review | Founder-led selling, pilots, references |
| Partner or channel | Buyers already trust an intermediary | One partner, clear terms, shared pipeline (`partnerships`) |
| Community or open source | Users adopt before a buyer exists | Useful free core, paid team or hosting features |

Founders sell the first customers themselves in every motion; hire sales only after the founder can describe a repeatable path to a close.

### Channel bet card

```text
Channel:        <for example: outbound email to operations leads at logistics firms>
Hypothesis:     <why the profile is reachable here>
Owner:          <one person>
Budget:         <money and hours>
Timebox:        <start and end dates>
Success metric: <for example: qualified calls booked per 100 contacted>
Stop rule:      <result at the end date that ends the bet>
Baseline:       <founder's current number and date, or "none yet">
```

### Launch sequence

| Stage | Goal | Exit criteria (founder sets the numbers) |
| :--- | :--- | :--- |
| Design partners | Prove the product solves the problem for a handful | Partners use it unprompted and at least some pay or commit |
| Private beta | Prove onboarding works without the founder in the room | New users reach first value on their own; retention holds |
| Public launch | Tell the whole profile, concentrate attention | Assets ready, capacity to respond, tracking in place |
| Repeatable | One channel produces customers predictably | Cost and time to acquire are known and affordable |

### Leading and lagging metrics

| Funnel step | Leading (days to weeks) | Lagging (months) |
| :--- | :--- | :--- |
| Reach | Replies, qualified visits, demo requests | Share of profile aware |
| Activation | Time to first value, setup completion | Activated accounts per cohort |
| Conversion | Trial-to-paid starts, pilots signed | Revenue, payback period |
| Retention | Weekly use by new accounts | Churn, net revenue retention |
| Referral | Invites sent, introductions offered | Customers from referral |

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Target "everyone who could use it" | One narrow profile and a "not for" list | Broad targeting makes messages vague and channels expensive |
| Position against a famous competitor nobody replaces | Position against what buyers do today | The real competition is usually the status quo |
| Try six channels at once | Two or three bets with stop rules | Thin effort produces no signal anywhere |
| Run a channel with no end date | Timebox and decide at the end | Sunk cost keeps weak channels alive |
| Launch publicly to find out if it works | Earn the launch through design partners and beta | A launch only amplifies what exists |
| Give a permanent free plan to win logos | A hook with a defined conversion | Free users rarely teach you about buyers |
| Copy a benchmark as a target | Baseline from own data; founder sets targets | Benchmarks come from other products and stages |
| Report totals (signups, impressions) | Report rates and cohorts | Totals rise even when the funnel is failing |
| Quote customers or show logos without permission | Get written approval | Contracts and privacy law may forbid it |

## Verification checklist

- [ ] The evidence used is listed, dated and from the founder's own data; assumptions are labelled.
- [ ] One ideal customer profile exists, with named matches and an explicit exclusion.
- [ ] Positioning names the true alternative and a proof the founder can show.
- [ ] The motion fits the deal size and the unit economics were checked.
- [ ] At most three channel bets, each with owner, budget, timebox, metric and stop rule.
- [ ] The pricing hook states what it converts into and when.
- [ ] The launch stage is named, with exit criteria.
- [ ] Leading metrics have definitions, sources, baselines and owners.
- [ ] Target markets were asked; advertising, outbound and pricing rules are flagged for a lawyer where relevant.
- [ ] The founder reviewed the one-page plan.

## Related

- Workflows: `/marketing-launch`.
- Knowledge: `startup-idea-validation`, `pricing-strategy`, `competitive-analysis`, `market-research`, `unit-economics`, `growth-marketing`, `sales-outreach`, `partnerships`, `product-analytics`, `copywriting`, `business-plan`, `runway-and-burn-planning`.
- Agents: `marketing-strategist`, `product-manager`.
