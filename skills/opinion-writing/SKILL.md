---
name: opinion-writing
disable-model-invocation: true
description: >-
  Drafts op-eds, columns and guest essays built on one arguable claim: a thesis
  test, the strongest counter-argument answered fairly, sourced evidence, a
  concrete ask and strict length discipline for the target outlet. Use when the
  user wants to write, sharpen, cut or pitch an op-ed, column, commentary or
  letter to the editor. The position and byline stay the author's; nothing is
  invented to support it.
---

# Opinion Writing

An opinion piece wins or loses on one claim, argued honestly, in the space the outlet allows. This skill sharpens the author's position into a thesis, tests it against the best opposing case, supports it with checkable evidence and ends on a specific ask. The agent shapes the argument; the author owns the opinion.

**Ground rules.**

- The position is the author's. Ask for it; do not pick a side for them or drift the thesis to make it easier to argue.
- Never invent a statistic, study, quote, anecdote or personal experience. Missing support becomes `[TK: what the author must supply]`.
- Attribute and link every factual claim. Opinion editors check them, and one wrong number sinks the piece.
- State opposing views in words their holders would accept. Do not attribute a view to a named person without a source.
- Quote published work briefly with credit. Disclose AI assistance and conflicts of interest where the outlet requires it.
- The author approves the final text and submits it themselves.

## When to use

- "Write an op-ed arguing...", "help me pitch a guest essay", "turn this rant into a column", "cut this to 750 words".
- Newspaper and trade-press op-eds, recurring columns, commentary for a company or personal blog, letters to the editor.
- A draft that has several arguments and no single claim.

## When not to use

- Reported pieces that inform without taking a side: `article-writing`.
- Persuasion aimed at a sale or signup: `copywriting`. A position paper with data and methodology: `whitepaper-writing`.
- An internal memo arguing for a decision: `doc-co-writing` or `internal-comms`.
- Making the piece sound like its author: `voice-matching`. Verifying its facts: `fact-checking`.

## Workflow

1. **Take the brief.** Record the target outlet, its stated word limit and submission rules (read the outlet's own guidelines; do not guess), the news peg, the deadline, exclusivity terms, and why this author is the one to write it: experience, role or stake. Ask about conflicts of interest now.

   **Check:** You can state the outlet, the limit, the peg and the author's standing in one sentence each. If there is no peg, note that the piece must be evergreen or wait.

2. **Reduce the position to a thesis.** One sentence in the form "[Who] should [do what], because [reason]." Run the four tests in the table below. Offer two or three sharper wordings and let the author choose.

   **Check:** A reasonable, informed person could disagree with the sentence, and the author says "yes, that is what I think".

3. **Write the strongest counter-argument first.** In two or three sentences, state the best case against the thesis: the one a thoughtful opponent would actually make, not the weakest version. Then choose the reply: concede, rebut, outweigh or narrow the thesis.

   **Check:** An opponent would accept the wording as fair. If the reply is weak, the thesis changes before drafting, not after.

4. **Gather the evidence.** Two to four supports, each a row: the claim, the fact behind it, the primary source and link. Add at most one personal experience, supplied by the author in their own words. Prefer one precise number to three vague ones.

   **Check:** Every support has a source you opened, or a TK the author has agreed to fill. No support depends on "many people say".

5. **Define the ask.** Name who must act, what exactly they should do, and by when or at what decision point. An ask can be a vote, a policy change, a purchase decision, a practice to stop, or a question the reader should put to someone with power.

   **Check:** A reader who agrees knows what to do or demand next. "We need a conversation about" is not an ask.

6. **Outline with a word budget.** Allocate words per part using the budget table, scaled to the outlet's limit. Put the outline in an artifact for the author to approve.

   **Check:** The thesis appears by the third paragraph, the counter-argument has its own slot, and the budget sums to the limit.

7. **Draft.** Open on the peg or a concrete moment, state the thesis early, give each argument one paragraph or two, answer the counter-argument without sneering, and close on the ask. Use first person where the author's experience is evidence. Short paragraphs, concrete nouns, active verbs. Keep one precise qualifier where uncertainty is real and delete the rest.

   **Check:** Each paragraph advances the thesis or answers the objection. Nothing is there because it was interesting to research.

8. **Cut to length and verify.** Count words and cut to the limit: remove the weakest argument whole before trimming the strong ones. Run `fact-checking` on every number, name and quote. Draft display copy with `headlines-and-hooks`, knowing most outlets write their own headline.

   ```bash
   wc -w op-ed.md
   ```

   ```powershell
   (Get-Content op-ed.md -Raw | Measure-Object -Word).Words
   ```

   **Check:** The count is at or under the limit, and every factual claim has a link in the source notes.

9. **Prepare the pitch and hand over.** Write a pitch note: the thesis in one sentence, why now, why this author, the word count, and whether the piece is exclusive. Add a one- or two-line bio and any required disclosures. The author reviews everything, approves, and sends it.

   **Check:** The author approved the final text in writing. The agent has not submitted, emailed or posted anything.

## Patterns

### Thesis tests

| Test | Fails | Passes |
| :--- | :--- | :--- |
| Arguable | "Cybersecurity matters" | "Boards should tie executive bonuses to breach disclosure times" |
| Specific | "We must rethink education" | "The state should fund one year of paid apprenticeships in place of the final school year" |
| Timely | No reason to run this week | Tied to a vote, ruling, report, anniversary or event the reader has heard of |
| Standing | Anyone could have written it | The author has done, seen or decided something that bears on the claim |

The examples are illustrations of form, not positions to adopt.

### Handling the counter-argument

| Move | Use when | Shape |
| :--- | :--- | :--- |
| Concede and limit | The objection is right in some cases | "Critics are right that... That is why this should apply only to..." |
| Rebut | The objection rests on a factual error | State it fairly, then give the sourced fact that contradicts it |
| Outweigh | The cost is real but smaller than the benefit | Name the cost in plain terms, then show the comparison |
| Reframe | The objection answers a different question | Show what the real choice is, without mocking the other framing |

### Word budget (750-word op-ed; scale to the limit)

| Part | Words | Job |
| :--- | :--- | :--- |
| Lede | 60-100 | The peg or a concrete moment |
| Thesis | 30-60 | The claim, by paragraph two or three |
| Argument one | 130-170 | The strongest support, with its evidence |
| Argument two | 110-150 | A different kind of support (cost, fairness, precedent) |
| Counter-argument and reply | 110-150 | The best objection, answered |
| Ask and close | 70-110 | Who should do what; end on a line worth quoting |

Typical ranges, to be replaced by the outlet's own rules: op-eds often run 600 to 900 words, letters to the editor 150 to 250, columns whatever the slot is. Always check the current guidelines.

### Pitch note skeleton

```text
Subject: Op-ed pitch: <thesis in under ten words>

<Thesis in one sentence.> <Why now: the peg.>
<Why me: one sentence of standing.>
<Length> words, <exclusive to you / also offered elsewhere>. Draft below.

<Name>, <one-line bio>. <Disclosure of any interest in the subject.>
```

Fill every angle-bracket field from the author; none is invented.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Argue three theses in one piece | Pick one; save the others for later pieces | Readers remember one claim at most |
| Attack a straw man | State the best opposing case and answer it | Informed readers spot a weak opponent and stop trusting the author |
| Add an invented anecdote "for colour" | Ask the author for a real one or mark a TK | A fabricated story under a byline is a firing offence |
| Open with three paragraphs of context | Peg, then thesis by paragraph three | Editors stop reading when they cannot find the claim |
| Write "studies show" | Name the study, link it, give the number | Opinion desks fact-check and reject unsourced claims |
| Hedge every sentence | One qualifier where the uncertainty is real | An opinion piece exists to commit |
| End with "only time will tell" | End on the ask | The reader wants to know what to do |
| Send the same piece to several outlets as exclusive | Follow each outlet's exclusivity rule | Double publication damages the author with both editors |
| Run over the limit and let the editor cut | Cut it yourself | The author should choose what goes |

## Verification checklist

- [ ] One thesis, stated by paragraph three, approved by the author as their view.
- [ ] The strongest counter-argument is stated fairly and answered.
- [ ] Every factual claim has a primary source and link; no invented statistics, quotes or anecdotes.
- [ ] Personal experience comes from the author, in substance and in fact.
- [ ] The ask names who should do what.
- [ ] Word count is within the outlet's current limit.
- [ ] Conflicts of interest and AI assistance are disclosed where required.
- [ ] Remaining `[TK: ...]` markers are listed for the author, and none is left in the submitted text.
- [ ] The author approved the final text and is the one who submits it.

## Related

- Knowledge: `fact-checking`, `headlines-and-hooks`, `voice-matching`, `article-writing`, `editing`, `de-slop-prose`, `copywriting`, `research-synthesis`.
- Agents: `deep-researcher` (evidence and opposing views), `technical-writer`.
