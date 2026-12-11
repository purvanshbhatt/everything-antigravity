---
name: cap-table-modeling
disable-model-invocation: true
description: >-
  Models startup cap tables: priced rounds, SAFEs and convertible notes
  converting at cap or discount, option pool top-ups, dilution by holder and
  liquidation waterfalls, in a spreadsheet or the bundled script with
  reconciliation checks. Use when computing post-round ownership, comparing
  round structures, or showing who receives what at exit. Illustrative model
  for professionals, not legal, tax or investment advice.
---

# Cap Table Modeling

A cap table model answers three questions: who owns what today, who owns what
after the next financing, and who receives what at a given exit. Build it from
the signed documents, write down every definition the price depends on, and
make the model prove itself with reconciliation checks before anyone reads a
percentage from it.

**Ground rules.** This is analysis support for professionals, not investment,
legal or tax advice. Never recommend buying or selling a security and never
give a personal investment recommendation; the investor decides. Every share
count, price and term comes from a document the user provided, with a pointer;
nothing is estimated silently. Deal documents are confidential and are not sent
to external services without consent. The model is illustrative and is not the
legal share ledger: conversion definitions, rounding and preference terms are
flagged for counsel to confirm against the definitive documents.

## When to use

- Computing post-round ownership for a term sheet with SAFEs, notes and a pool increase.
- Comparing structures: different pre-money, round size, pool size or conversion treatment.
- Showing founders or a committee the dilution path across future rounds.
- Building a liquidation waterfall across exit values.
- Tying a company's cap table spreadsheet back to its legal documents in diligence.

## When not to use

- Deciding what the pre-money should be: `startup-valuation`.
- Judging whether the terms are acceptable: `term-sheet-review`.
- Operating forecasts and runway: `financial-modeling`.
- General workbook structure and formula hygiene: `spreadsheet-modeling`.
- Maintaining the official ledger, issuing shares or tax elections: counsel and the company's equity administrator.

## Workflow

1. **Build the instrument register.** One row per document with a pointer: charter (authorized shares, classes, conversion ratios, preferences), share ledger, option plan and grant ledger, every SAFE and note (amount, date, cap, discount, interest, maturity, pre-money or post-money form, most-favoured clause), warrants, side letters, and the term sheet. Use `find_by_name` on the data room so none is missed.

   **Check:** Every row cites a file and page, and terms are copied, not paraphrased.

2. **Rebuild the current table.** Holder by class, issued and outstanding first, then fully diluted: options granted, unissued pool, warrants. Keep converting instruments in their own block.

   **Check:** Totals tie to the share ledger, issued shares do not exceed authorized shares, and granted options do not exceed the pool.

3. **Write down the definitions.** For each instrument and for the term sheet, record what its capitalization definition counts: outstanding shares, granted options, unissued pool, the round's pool increase, other converting instruments, itself. Record whether the pre-money includes the converting instruments and the pool top-up.

   **Check:** Each definition quotes the clause; ambiguous or conflicting ones are listed as questions for counsel before modeling continues.

4. **Convert SAFEs and notes.** Each converts at the lower of its cap price and its discount price. Accrue note interest to the expected closing date. Resolve most-favoured clauses first. Use the formulas below or the script.

   **Check:** For every instrument the model shows both candidate prices and marks the lower one.

5. **Price the round.** Solve price, new shares and the pool top-up together, because each depends on the others. Use the closed form, an iterative solve, or `scripts/captable.js`. Allocate new shares among investors, including pro rata participation by existing holders.

   **Check:** Price x fully diluted post-round shares equals the post-money, and new money / price equals new shares.

6. **Show dilution.** Before and after ownership per holder, the change in percentage points, and a forward path under assumed future rounds (assumptions labelled and approved by the user).

   **Check:** Both columns sum to 100%, and each holder's share count is unchanged unless they bought or converted.

7. **Build the waterfall.** For a range of exit values: deduct debt and transaction costs the user specifies, pay preferences by seniority, let each non-participating series choose between its preference and converting, share the remainder among common and participating holders, and apply caps. Treat unconverted SAFEs and notes as their own terms state.

   **Check:** Payouts sum to net proceeds at every exit value, and at a very high exit each holder's share approaches fully diluted ownership.

8. **Run the reconciliation checks** in the list below on a dedicated tab or with the script's exit code.

   **Check:** A master flag reads OK, and deliberately changing one share count makes it fail.

9. **Run scenarios.** Vary pre-money, round size, pool target, closing date (note interest) and conversion treatment. Present a comparison table and the model as a walkthrough artifact.

   **Check:** Each scenario passes the same checks, and differences are explained by the changed input.

10. **Hand off.** Label outputs "illustrative, subject to definitive documents", list open questions for counsel, and record version, date and source documents.

    **Check:** The user knows which figures are waiting on counsel.

## Reference

### Formulas

```text
Existing shares (E)   = outstanding shares + granted options + unissued pool, before conversion
Post-money SAFE       = owns amount / cap of the capitalization that includes all converting instruments
   company capitalization = E + all conversion shares;  cap price = cap / company capitalization
Pre-money SAFE or note: cap price = cap / capitalization excluding converting instruments (read the form)
Discount price        = round price x (1 - discount)
Conversion price      = lower of cap price and discount price;  shares = amount / conversion price
Note amount           = principal + principal x rate x days / 365      (simple interest; the note governs)
Round price           = pre-money / (E + conversion shares if inside the pre-money + pool top-up)
New shares            = new money / round price
Pool top-up           = target % x post-round fully diluted shares - existing unissued pool   (not below zero)
Post-money            = round price x post-round fully diluted shares
Closed form, all at cap, converts inside the pre-money:
   post-round shares  = (E + conversion shares - old unissued pool) / (1 - pool % - new money / post-money)
```

Post-money SAFEs fix each holder's percentage before the new money, so they dilute founders and not each other. Pre-money SAFEs and most notes dilute each other. Many post-money forms count the existing unissued pool but not the round's pool increase; read each definition.

### Script

Zero-dependency Node. `<skill-dir>` is the folder holding this file.

```bash
node <skill-dir>/scripts/captable.js --self-test
node <skill-dir>/scripts/captable.js deal/captable-input.json --exit 5000000,20000000,80000000
```

```json
{
  "holders": [{ "name": "Founders", "shares": 8000000 },
              { "name": "Seed preferred", "shares": 1500000, "pref": 1500000, "seniority": 0 }],
  "optionsGranted": 600000,
  "poolUnissued": 400000,
  "safes": [{ "name": "SAFE 1", "amount": 500000, "cap": 8000000, "discount": 0, "type": "post" }],
  "notes": [{ "name": "Note 1", "principal": 300000, "rate": 0.06, "days": 400, "cap": 10000000, "discount": 0.2 }],
  "round": { "preMoney": 16000000, "newMoney": 4000000, "poolPostPct": 0.1, "convertsInPreMoney": true,
             "liqMultiple": 1, "participating": false, "seniority": 1 }
}
```

These numbers only show the format; replace each from the instrument register. The script prints JSON (price, post-round rows, checks, waterfalls) and exits 1 if a check fails. Its limits are listed at the top of [captable.js](scripts/captable.js): fractional shares, options counted as common without strike, no dividends, capped participation or warrants. Converted SAFEs and notes get a preference equal to the amount converted; if the documents give them the full round price per share, change it and tell counsel.

### Spreadsheet layout

Tabs: `README` (purpose, version, sources, questions for counsel), `Instruments` (the register), `Inputs` (round terms, scenario selector), `Ledger` (current holders), `Conversion` (cap price, discount price, shares), `ProForma` (post-round ownership and dilution), `Waterfall` (payout by class across exit values), `Checks` (every test and one master flag).

The pool top-up and conversions make the price circular. Solve it with the closed form or the script, or enable iterative calculation with a convergence check; never leave an unexplained circular reference.

### Reconciliation checks

| Check | Test |
| :--- | :--- |
| Ledger tie | Model shares by class = share ledger; issued <= authorized |
| Shares | Sum of post-round rows = fully diluted total |
| Ownership | Percentages sum to 100% |
| Price | Price x post-round shares = post-money |
| Money | New shares x price = new money; each instrument's shares x its conversion price = amount converted |
| Investor share | New investors' percentage = new money / post-money |
| Pool | Unissued pool / post-round shares = target |
| Conversion | Each instrument uses the lower of cap and discount price |
| Post-money SAFE | Shares / company capitalization = amount / cap when the cap applies |
| Waterfall | Payouts sum to net proceeds; none negative; no converted series would do better on its preference |
| Rounding | Whole-share rounding differences are listed and follow the documents |

### Waterfall rules

| Term | Effect |
| :--- | :--- |
| Non-participating preferred | Takes the greater of its preference or its as-converted share; a single series converts when the exit exceeds preference / as-converted ownership |
| Participating preferred | Takes its preference, then shares pro rata with common; a cap forces a choice at high exits |
| Seniority | Stacked: later series first. Pari passu: preferred series share a shortfall pro rata |
| Multiple and dividends | Preference = multiple x amount invested, plus accrued dividends if the charter says so |
| Options and warrants | Count only if the payout per share exceeds the strike; exercise proceeds add to the pot |
| Debt and carve-outs | Paid before equity when the documents provide for them |

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Model from the company's spreadsheet alone | Tie every row to a signed document | Informal cap tables are often wrong |
| Assume "fully diluted" has one meaning | Quote each definition and flag conflicts | The definition sets the price per share |
| Convert every SAFE at its cap | Compute cap and discount prices and take the lower | The discount can win in a low-priced round |
| Treat pre-money and post-money SAFEs alike | Model each form's capitalization | Ownership differs materially |
| Hard-code the pool top-up | Solve it with the price | It moves the price and everyone's share |
| Read exit proceeds off ownership | Run the waterfall | Preferences decide low and middle exits |
| Present outputs as the official table | Label them illustrative, pending counsel | Only the definitive documents and ledger govern |

## Verification checklist

- [ ] The instrument register cites a document for every share count and term.
- [ ] Capitalization definitions are quoted, and conflicts are listed for counsel.
- [ ] Each converting instrument shows cap price, discount price and the lower one used.
- [ ] All reconciliation checks pass, and a deliberate error makes the master flag fail.
- [ ] Before and after ownership each sum to 100%.
- [ ] Waterfall payouts sum to net proceeds at every exit value tested.
- [ ] Scenario assumptions are labelled and approved by the user.
- [ ] Outputs are marked illustrative, not the legal ledger, and not investment, legal or tax advice.
- [ ] No deal document left the workspace without consent.

## Related

- Knowledge: `startup-valuation`, `term-sheet-review`, `startup-due-diligence`, `investment-memo`, `portfolio-monitoring`, `spreadsheet-modeling`, `financial-modeling`.
- Agents: `data-analyst`, `code-reviewer`.
