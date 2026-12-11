---
name: term-sheet-review
disable-model-invocation: true
description: >-
  Reviews a venture term sheet term by term: explains economic terms (price,
  option pool, liquidation preference, anti-dilution, dividends) and control
  terms (board, protective provisions, drag-along, pro rata, information
  rights), builds an issues table with quoted clauses and modelled effects, and
  lists questions for counsel. Use when a term sheet arrives or changes.
  Analysis support, not legal or investment advice.
---

# Term Sheet Review

A term sheet fixes who gets paid first and who decides what. Read it as two
sets of terms, economics and control, quote every clause before interpreting
it, model the terms that move money, and turn every legal uncertainty into a
written question for counsel.

**Ground rules.** This is analysis support for investment professionals, not
legal, investment or tax advice. Never recommend buying or selling a security
and never give a personal investment recommendation: explain the terms, show
their effects and options, and the investor decides with counsel. Every figure
comes from the term sheet, another document the user provided, or a cited
source; nothing is estimated silently. The term sheet is confidential and is
not sent to external services without consent. Every legal term is flagged for
counsel, who gives the legal view.

## When to use

- A term sheet arrived, or the fund is preparing one, and the user wants it explained.
- Building a term-by-term issues table for the deal lead and counsel.
- Comparing two term sheets, or two versions of one, clause by clause.
- Quantifying what a preference, pool or anti-dilution clause does to outcomes.
- Preparing the terms section of an `investment-memo`.

## When not to use

- Definitive agreements (purchase agreement, charter, investor rights): counsel leads; `legal-document-summary` can help the user read them.
- Commercial contracts with customers or suppliers: `contract-review`.
- Choosing the price: `startup-valuation`. Share-level arithmetic: `cap-table-modeling`.
- Verifying the company's statements: `startup-due-diligence`.
- Legal research on enforceability in a jurisdiction: counsel, supported by `legal-research-memo`.

## Workflow

1. **Record the frame.** Version and date, who drafted it, which side the user is on (lead, follower or existing holder), instrument, jurisdiction and governing law, expiry, and the baseline the fund compares against (its own standard terms, or the model forms used in the jurisdiction, such as the NVCA model documents in the United States or the BVCA model documents in the United Kingdom).

   **Check:** The header of the review states version, side, jurisdiction and baseline.

2. **Keep it local.** Read the file with `view_file`. Do not paste clauses into external tools without the user's consent.

   **Check:** The review notes how the document was handled.

3. **Extract every term into the issues table.** One row per term with the clause quoted verbatim and its section or page. Where the term sheet says nothing on a term in the reference table, add a row marked `silent`.

   **Check:** Every numbered section of the term sheet appears in at least one row, and no row paraphrases without a quote.

4. **Explain each term in plain language** and label it economic, control or process. Mark which sections are stated to be binding (often exclusivity, confidentiality and costs).

   **Check:** A reader who has not seen the term sheet can tell from each row what the clause does.

5. **Compare with the baseline.** Mark each row `standard`, `off-baseline`, `unusual` or `silent` against the fund's baseline. Do not write "market" unless a dated, cited survey or the fund's own closed deals support it.

   **Check:** Every off-baseline mark names the baseline clause it differs from.

6. **Model the economics.** Run the price, pool and converting instruments through `cap-table-modeling`; run the preference stack through a waterfall at several exit values; show anti-dilution in one down-round scenario the user specifies. Put the result in the row's effect column.

   **Check:** Each economic row has a modelled figure with its inputs, or states why none applies.

7. **Check interactions.** Read terms together: preference multiple with participation and seniority; drag-along threshold with board seats and protective provisions; pay-to-play with pro rata rights; automatic conversion with the preference; redemption with cumulative dividends.

   **Check:** The review lists each interaction examined and what it changes.

8. **Grade issues and write questions for counsel.** Grade each row high, medium, low or none by its effect on money or decision rights for the user's side. Write one precise question for counsel per uncertain row.

   **Check:** Every high issue has a modelled effect or a counsel question, and no row contains a legal conclusion by the agent.

9. **Summarize for the deal lead.** Top issues, the options for each (accept, clarify, propose a change) with the trade-off, and the list for counsel. Present it as a walkthrough artifact. The user and counsel decide the response.

   **Check:** The summary fits one page and links each issue to its table row.

10. **Track versions.** Convert each version to text and compare. Update the table with what changed and who asked for it.

    ```bash
    git diff --no-index --word-diff term-sheet-v1.txt term-sheet-v2.txt
    ```

    **Check:** Every changed clause has an updated row and a dated note.

## Reference

### Issues table format

```text
# | Term | Type | Clause (verbatim, section) | What it does | Baseline | Effect (modelled) | Issue | Question for counsel or proposed ask
7 | Liquidation preference | economic | "1x non-participating, senior to Common" s.4
  | Investor takes the greater of its money back or its as-converted share
  | standard | At exit of X: investor receives Y, common Z (waterfall v2) | none | Which transactions count as a liquidation event?
```

### Economic terms

| Term | What it does | What to check |
| :--- | :--- | :--- |
| Valuation and price | Sets price per share from pre-money and the share count | Definition of fully diluted; whether converting instruments and the pool increase sit in the pre-money |
| Amount and tranches | Size of the round; money released at once or on milestones | Milestone wording, who judges it, price of later tranches |
| Option pool | Shares reserved for staff, usually topped up before the round | Size after closing; who bears the dilution |
| Liquidation preference | Order and amount paid to preferred before common | Multiple, participating or not, cap, seniority against earlier series, what counts as a liquidation |
| Dividends | Return accruing on preferred | Cumulative or only when declared; rate; added to the preference or not |
| Anti-dilution | Lowers the conversion price after a cheaper later issue | Broad-based weighted average, narrow-based or full ratchet; excluded issuances |
| Pay-to-play | Penalizes investors who skip later rounds | Trigger, penalty (conversion to common or loss of rights) |
| Conversion | Preferred becomes common by choice or automatically | Automatic conversion thresholds (offering size and price, or a vote) |
| Redemption | Investor can demand its money back after a date | Whether it exists, timing, funding source, local law limits |
| Pro rata rights | Right to buy in later rounds to keep ownership | Who qualifies (major investor threshold), over-allotment rights |
| Founder vesting | Founder shares earned over time after closing | Schedule, credit for time served, acceleration triggers |
| Fees | Company pays investor legal costs | Cap; payable if the deal fails? |

```text
Broad-based weighted average:  CP2 = CP1 x (A + B) / (A + C)
  A = shares outstanding before the new issue (fully diluted when broad-based)
  B = shares the new money would have bought at CP1      C = shares actually issued
Full ratchet:                  CP2 = price of the new issue
```

### Control terms

| Term | What it does | What to check |
| :--- | :--- | :--- |
| Board composition | Who holds seats and who appoints them | Seat count by class, independent seat selection, observer rights, what happens after the next round |
| Protective provisions | Actions that need preferred holders' consent | The list, the voting threshold, whether votes are by series or by all preferred |
| Drag-along | Majority can force a sale on all holders | Thresholds (board, preferred, common), minimum price, limits on liability for dragged holders |
| Right of first refusal and co-sale | Company or investors can buy, or join, a founder's sale | Who holds the rights, exempt transfers |
| Information rights | Financial statements, budgets, inspection | Frequency, deadlines, who qualifies |
| Exclusivity (no-shop) | Company stops talking to other investors | Length, binding status, what ends it |
| Confidentiality | Terms cannot be disclosed | Binding status, carve-outs for advisers and investors' own reporting |
| Conditions to closing | What must happen before money moves | Diligence, approvals, key hires, legal opinions |
| Founder covenants | IP assignment, full-time commitment, restrictive covenants | Enforceability varies by jurisdiction: counsel |

### Standing questions for counsel

1. Which sections are binding, from when, and what are the remedies?
2. How is fully diluted capitalization defined for the price, and does it match the SAFEs' and notes' own definitions?
3. Which transactions are treated as a liquidation event, and can the preferred waive that treatment?
4. Is the anti-dilution formula broad-based, and which issuances are carved out?
5. Do protective provisions and amendments vote by series or by all preferred together, and can a later round change this series' rights without its consent?
6. Under the drag-along, what representations, indemnities and liability caps bind a dragged investor?
7. Are redemption, dividends and founder restrictive covenants enforceable under the governing law?
8. Do any terms conflict with the fund's own governing documents or side letters, and what tax or structuring points arise for the fund?
9. Which points must be settled now because they are hard to reopen in the definitive documents?

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Summarize from memory of "typical" terms | Quote the clause and its section | Small wording changes alter the meaning |
| Call a term "market" without a source | Compare with a named baseline or a dated survey | "Market" claims are silent estimates |
| Review terms one by one only | Add the interaction pass | Preference, participation and seniority compound |
| Describe a preference in words | Show the waterfall at several exit values | Money effects are not obvious from text |
| Focus on valuation alone | Give control terms and `silent` rows equal attention | Control decides outcomes when things go badly, and gaps get filled by the other side's draft |
| Tell the user a clause is enforceable or fine | Write the question for counsel | The agent does not give legal opinions |
| Tell the user to sign or walk away | Lay out options and trade-offs | The investor decides |
| Paste the term sheet into an online tool | Keep it local unless the user consents | Term sheets carry confidentiality clauses |

## Verification checklist

- [ ] Header states version, date, side, jurisdiction, governing law, expiry and baseline.
- [ ] Every section of the term sheet is in the table with a verbatim quote; silent terms are listed.
- [ ] Each term is explained in plain language and typed economic, control or process.
- [ ] Baseline comparisons name the baseline; no unsourced "market" claims.
- [ ] Economic terms carry modelled effects with inputs from the user's documents.
- [ ] Interactions between terms were examined and recorded.
- [ ] Every uncertain or legal point has a written question for counsel.
- [ ] The summary gives options, not a decision; it states this is not legal, investment or tax advice.
- [ ] The term sheet was not sent to any external service without consent.

## Related

- Knowledge: `cap-table-modeling`, `startup-valuation`, `investment-memo`, `startup-due-diligence`, `vc-deal-screening`, `portfolio-monitoring`, `contract-review`, `legal-document-summary`, `legal-research-memo`.
- Agents: `data-analyst`.
