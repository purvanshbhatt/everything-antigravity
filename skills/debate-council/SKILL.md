---
name: debate-council
disable-model-invocation: true
description: >-
  Runs a structured debate on one proposition: an affirmative subagent and a
  negative subagent each build their best case in isolation, a rebuttal round
  makes each answer the other's strongest points, and a judge subagent scores
  the arguments, gives a verdict and names the evidence that would change it.
  The user makes the final call. Use to test a claim, proposal or belief
  against real opposition. Invoke with /debate-council.
---

# Debate Council

A debate tests one statement by giving each side an advocate whose only job is
to win, then making them answer each other. It differs from `/advisor-council`,
which weighs several options through different lenses: here there is a single
proposition, two assigned sides, direct rebuttal and a judge who scores the
arguments actually made. The output is a verdict on the proposition as argued,
the clash that decided it, and what evidence would overturn it. The human
decides what to do with that.

Usage: `/debate-council <proposition>`, for example `/debate-council "We should replace the nightly batch job with streaming this quarter"`.

## When to use

- A yes-or-no proposition where reasonable people disagree: "we should do X", "claim Y is true", "this plan will hit its date".
- The user or the team already believes one side and wants the best opposing case made in earnest.
- A proposal, memo or forecast needs an adversarial test before it goes to decision makers.
- Two people disagree and want their positions argued fairly with a neutral reading.

## When not to use

- Several options to choose between, or a trade-off needing many perspectives: `/advisor-council`.
- A factual question that sources can settle: `/research-synthesis` or `/recency-research`.
- A design that needs gaps found by questioning its author: `/design-interrogation`.
- A second opinion on a diff or plan: `/cross-model-review`.
- A low-stakes or easily reversed choice: answer directly.

## Workflow

1. **Word the proposition and set the rules.** Turn the topic into one declarative sentence that can be affirmed or negated, with defined terms, scope and time frame. State the status quo, who carries the burden of proof (normally the affirmative, since it asks for change or asserts the claim) and the standard: "more likely true than not" for claims, "benefits outweigh costs and risks" for proposals. If the topic hides several propositions, split it and debate the one that matters most. Confirm the wording with the user, and do not ask which side they favour.

   **Check:** The proposition is one sentence, both sides could argue it in good faith, and burden and standard are written down.

2. **Assemble a shared evidence pack.** Gather the facts both sides may use: documents, data, measurements, constraints and links the user supplies, read with `view_file` or summarized with their source. Both debaters get the same pack. Claims beyond it must be labelled as assumptions; nobody may invent statistics, quotations or sources. Remove personal data that the argument does not need.

   **Check:** The pack lists each item with its source, and facts are separated from assumptions.

3. **Run the constructive round in isolation.** Delegate the affirmative and the negative to two separate subagents, started in parallel, each with the debater brief under Reference and no view of the other. Each returns up to four contentions in the fixed format, within about 300 words. Give both the same model and the same word limit so neither side wins on resources. Without subagents, write the affirmative case fully, then the negative, and do not revise the first afterwards.

   **Check:** Both cases follow the format, every piece of evidence cites the pack or is marked as an assumption, and neither refers to the other.

4. **Run the rebuttal round.** Send each side the opponent's constructive case with the rebuttal brief. Each must answer every opposing contention directly (refute with evidence, concede, or argue it is outweighed), then defend its own contentions. No new contentions are allowed; new evidence is allowed only in direct response. Limit about 250 words. Run both rebuttals in parallel so neither sees the other's rebuttal.

   **Check:** Every contention from the constructive round has a response from the other side, or is recorded as unanswered.

5. **Add one closing exchange only if a clash is still open.** If the two rebuttals talk past each other on the point that would decide the debate, give each side one final statement of at most 100 words on that point alone. Never run more than this; further rounds add words, not information.

   **Check:** Either the key clash was already joined, or one closing statement per side addresses it.

6. **Hand everything to an independent judge.** Delegate to a fresh subagent that has seen none of the preparation, with the proposition, burden, standard, evidence pack, both cases and both rebuttals, and the judge brief. The judge fills in the flow table (each contention, the response, and whether it stands, is weakened, is refuted or was conceded), scores each side on the rubric, and returns a verdict: affirmed, negated, or not resolved on the evidence. The judge rules on the arguments made, does not add arguments for either side, and penalizes unsupported claims.

   **Check:** The flow table covers every contention, scores come with one-line reasons, and the verdict names the deciding clash.

7. **Present the verdict and return the decision to the user.** Show the verdict card first, then the flow table, then full speeches on request. State plainly that the verdict reflects the arguments and evidence available, not certainty about the world. Offer next steps: collect the evidence the judge named, rerun the debate with a revised proposition, or record a technical decision with `/architecture-decision`. Take no action on the proposition without the user's instruction.

   **Check:** The user can see the verdict, the margin, the deciding clash, what would change it, and that the choice remains theirs.

## Reference

### Debater brief (constructive)

```markdown
You are the <AFFIRMATIVE | NEGATIVE> in a formal debate. Argue your side as strongly as honesty allows,
whatever you would personally conclude. You cannot see your opponent's case.
Proposition: <one sentence>
Burden and standard: <who must prove what>
Evidence pack: <items with sources>
Rules: cite the pack for facts; label anything else "assumption"; invent no numbers, quotes or sources.

Return at most 4 contentions, about 300 words in total, each as:
C<n> Claim: <one sentence>
Because: <the reasoning that links evidence to claim>
Evidence: <pack item, or "assumption: ...">
Impact: <why this matters to the proposition, and how much>
```

### Rebuttal brief

```markdown
Opponent's case: <their contentions>
For each opposing contention, in order, give one of:
  Refute: <why it is false or unsupported, with evidence>
  Concede: <accepted>, but <why it does not decide the debate>
  Outweigh: <true, but smaller than our C<n> because ...>
Then defend your own contentions you expect to be attacked. No new contentions. About 250 words.
Finish with: "The debate turns on: <the single clash you think decides it>".
```

### Judge brief and rubric

```markdown
You are the judge. You have no stake in the outcome. Rule only on arguments and evidence presented;
do not supply arguments a side failed to make. An unanswered contention stands, at the weight its
evidence supports. Assertions without evidence or reasoning carry little weight, however confident.
1. Fill in the flow table for every contention.
2. Score each side 1-5 on each rubric line, with a one-line reason.
3. Apply the burden and standard, and give the verdict.
4. Name the deciding clash, the margin (narrow | clear | decisive) and what evidence would reverse it.
5. List anything important that neither side raised, clearly marked as outside the scoring.
```

| Rubric line | 1 | 3 | 5 |
| :--- | :--- | :--- | :--- |
| Evidence | Assertions or assumptions only | Mixed; some claims sourced | Each key claim tied to the pack |
| Reasoning | Gaps between evidence and claim | Mostly sound, some leaps | Each step follows; no fallacies |
| Responsiveness | Ignored the opponent's best points | Answered some directly | Answered every contention head-on |
| Weighing | No comparison of impacts | Some comparison | Clear case for why its impacts matter more |

### Flow table and verdict card

```markdown
| Contention | Opponent's response | Reply | Status | Weight |
| :--- | :--- | :--- | :--- | :--- |
| A-C1 <claim> | <refute, concede or outweigh> | <defence> | stands, weakened, refuted or conceded | high, medium or low |

## Verdict: <proposition>
Result: <AFFIRMED | NEGATED | NOT RESOLVED ON THE EVIDENCE>. Margin: <narrow | clear | decisive>.
Burden: <who carried it; met or not met, and why>
Deciding clash: <the point of disagreement that settled it>
Scores: Affirmative E<n> R<n> Resp<n> W<n> · Negative E<n> R<n> Resp<n> W<n>
Strongest surviving argument of the losing side: <...>
Would change the verdict: <specific evidence or result>
Not argued by either side: <...>
Decision: yours. This is a ruling on the arguments, not a guarantee about the outcome.
```

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Let one context write both sides in turn while reading both | Separate subagents, isolated in the constructive round | The second case bends around the first |
| Debate a vague topic ("is AI good?") | One declarative, scoped proposition | Sides argue different questions and never clash |
| Tell debaters which side the user prefers | Keep the lean out of every brief | Advocates and judges drift toward the expected answer |
| Allow invented statistics to carry a point | Evidence pack only; assumptions labelled | A fabricated number wins debates and loses decisions |
| Let rebuttals introduce fresh contentions | New material only in direct response | The other side cannot answer, so the flow is unfair |
| Have the judge fill gaps for the weaker side | Judge rules on what was argued, and lists omissions separately | Otherwise the judge is a third debater |
| Score on length or confident tone | Rubric tied to evidence, reasoning and response | Fluency is not correctness |
| Treat the verdict as the decision | Present it; the user decides | A debate win shows the better argument today, not the truth |
| Run round after round | Constructive, rebuttal, at most one closing | Later rounds repeat and cost context |

## Verification checklist

- [ ] The proposition is one scoped sentence with burden and standard stated and confirmed by the user.
- [ ] Both sides received the same evidence pack, limits and model, and wrote their cases in isolation.
- [ ] Every contention was answered in rebuttal or recorded as unanswered; no new contentions appeared late.
- [ ] An independent judge produced the flow table, rubric scores with reasons, and a verdict with margin.
- [ ] The verdict names the deciding clash, the losing side's best surviving argument and what would reverse it.
- [ ] No fact in the debate was invented; assumptions are labelled.
- [ ] The final decision was left to the user, and no action was taken on the proposition.

## Related

- Workflows: `/advisor-council`, `/research-synthesis`, `/recency-research`, `/design-interrogation`, `/cross-model-review`, `/architecture-decision`.
- Knowledge: `subagent-delegation`, `prompt-engineering`.
- Agents: `deep-researcher`, `product-manager`, `code-architect`.
