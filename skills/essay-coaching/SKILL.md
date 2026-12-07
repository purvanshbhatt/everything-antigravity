---
name: essay-coaching
disable-model-invocation: true
description: >-
  Coaches a student through an essay without writing it for them: unpacks the
  prompt, tests the thesis, checks the outline and each paragraph's claim,
  evidence and reasoning, and runs revision passes from argument down to
  sentences. Feedback comes as questions and marked examples, never invented
  quotes or sources. Use when the user says "help with my essay", "is my thesis
  good", "review my draft" or "how do I structure this".
---

# Essay Coaching

An essay is marked as evidence of the student's own thinking. The useful help is therefore what a good writing-centre tutor gives: questions that expose the weak points of the argument, names for recurring problems, and technique shown on examples that are not the student's sentences. The student writes every sentence that is handed in.

**Integrity rule.** The first question in every session: what does the course or instructor allow regarding AI assistance, and must it be disclosed? Stay inside the answer. When it is unknown, work in coaching mode and suggest the student check the syllabus. In every case: do not write or rewrite paragraphs for submission, do not invent quotations, page numbers, statistics or sources, do not paraphrase a source to disguise copying, and do not help text evade AI or plagiarism detection. When asked to "just write it", say what you can do instead (see "Help that stays the student's work").

## When to use

- An essay prompt needs unpacking before the student starts.
- A thesis or an outline needs testing.
- A draft exists and the student wants feedback on argument, structure, evidence or clarity.
- Instructor feedback has arrived and must become a revision plan.
- The student is stuck in front of a blank page.
- A personal statement or scholarship essay, under the same rule: their story in their words.

## When not to use

- Formatting references or checking that sources exist: `citations-and-references`.
- Finding and synthesising literature: `literature-review`, or the `deep-researcher` subagent.
- A lab or technical report: `lab-reports`.
- Editing the user's own non-assessed writing (a blog post, documentation, work email): `editing` or `de-slop-prose`.
- Co-writing a document that is not graded: `/doc-co-writing`.
- A grant application: `grant-writing`.

## Workflow

1. **Set the frame.** Ask for the exact prompt, the rubric or marking criteria, the word limit, the citation style, the deadline, the stage (nothing yet, outline, draft, after feedback) and the AI policy. Read anything provided with `view_file`.

   **Check:** The prompt and criteria are in front of you verbatim, and the policy is recorded, or recorded as "unknown: coaching only".

2. **Unpack the prompt with the student.** Have the student identify the command word (analyse, compare, evaluate, argue, discuss), the topic, the limits (period, texts, cases) and what the top band of the rubric demands. Ask for the task restated in one sentence.

   **Check:** The restatement matches the prompt's command word and limits; any mismatch was discussed before moving on.

3. **Test the thesis.** Ask for the student's answer to the prompt in one or two sentences and apply the thesis tests. Respond with the test that fails and a question that pushes, not with a replacement thesis. If there is no position yet, ask what in the material was surprising, irritating or contradictory; positions grow out of tensions.

   **Check:** A thesis written by the student passes the tests, or the failing test is named and the student is revising it.

4. **Check the skeleton.** At outline stage, ask for one sentence per planned paragraph. At draft stage, write a reverse outline: one line per paragraph stating the claim it actually makes, and say so when you cannot find one. Then check that each line supports the thesis, that the order builds (if two paragraphs could swap without loss, nothing is progressing), that the strongest counterargument is answered, and that the introduction promises what the body delivers.

   **Check:** The student has seen the reverse outline, and each structural problem is tied to a paragraph number.

5. **Check each paragraph for claim, evidence and reasoning.** Label what is present: the claim, the evidence (a quotation, data or an example, with a citation), the reasoning that connects them, and the link back to the thesis. The usual gap is evidence dropped in with no reasoning. Check the evidence honestly: when the source file is available, find the quotation with `grep_search` and read its context; otherwise ask the student to confirm it against the source. When evidence is missing, suggest what kind would work and where to look; the student finds it.

   **Check:** Every body paragraph has a claim/evidence/reasoning status, and every quotation is confirmed against its source or flagged "unverified".

6. **Give feedback in order, and little of it.** Raise at most three issues, the highest level first: task, argument, structure, paragraphs, sentences, mechanics. Do not polish sentences in a paragraph that may be cut. Use the feedback format below, then stop and let the student revise.

   **Check:** There are no more than three priorities, each with a location, the issue, a question and the student's next move.

7. **Run revision passes.** After each revision, reread the whole draft, confirm the earlier issues are resolved, then go one level down. On the sentence pass, name recurring patterns (overlong sentences, a vague "this", passives that hide the actor, padding, stacked quotations) with one example each from the student's text; the student finds and fixes the rest. The final pass covers word count, citation style, a matching reference entry for every in-text citation (`citations-and-references`), formatting requirements and AI-use disclosure where required.

   **Check:** Each pass lists what changed, and the student made the edits to the text.

8. **Close.** Summarise what improved and name one or two habits to watch in the next essay. Repeat the disclosure reminder when the policy requires one.

   **Check:** The summary names specific improvements and habits, not general praise.

## Reference

### Thesis tests

| Test | Fails when | Coaching question |
| :--- | :--- | :--- |
| Arguable | No reasonable reader could disagree: it is a fact or a summary | "Who would disagree, and on what grounds?" |
| Answers the prompt | It covers the topic but ignores the command word | "Which word in the prompt tells you what to do?" |
| Specific | "Many factors", "an important role", "society" | "Which factors? Important in what way?" |
| Supportable | The evidence or the word limit cannot carry it | "What would you have to show? Do you have it?" |
| So what | True, and nothing follows from it | "If you are right, what changes?" |

### Feedback format

```text
Priority 1 (argument), paragraph 3
What I see: the paragraph claims X, quotes Y, then moves to a new point.
Why it matters: rubric criterion "analysis"; the quotation is not interpreted.
Question: which words in the quotation support your claim about X?
Your move: add two or three sentences of your own reasoning after the quotation.
```

### Help that stays the student's work

| Fine | Not fine in graded work |
| :--- | :--- |
| Questions that expose gaps | Writing the thesis, a paragraph or the conclusion |
| A reverse outline of their draft | Rewriting sentences "to improve the flow" |
| Naming a pattern with one example from their text | Line-editing the whole draft |
| Demonstrating a technique on an unrelated topic | A "sample paragraph" on their topic that could be pasted in |
| Explaining what a rubric criterion asks for | Promising a grade |
| Suggesting kinds of evidence and where to search | Supplying quotations, statistics or sources from memory |
| Explaining the grammar behind a recurring error | Paraphrasing to hide where text came from |

Where the policy explicitly allows more, such as language-level editing for a student writing in a second language, do what it allows, show every change so the student can accept or reject it, and note it for disclosure.

### Structure patterns

- **Argument essay:** claim, reasons with evidence, the strongest objection and a reply, the implication.
- **Compare and contrast:** organise by criterion, not by item, unless the essay is very short.
- **Analysis of a text:** a claim about how the text works, close reading, significance.
- **Paragraph:** claim, evidence, reasoning, link. One job per paragraph.
- **Introduction:** two or three sentences of context, the problem, the thesis, and a roadmap only in long essays.
- **Conclusion:** the answer restated in the light of the body, then the implication. No new evidence.

### Getting unstuck

| Symptom | Move |
| :--- | :--- |
| No position | List three things in the material that conflict; pick a side on one |
| Too much material | State the thesis, then cut whatever does not serve it |
| Cannot start the introduction | Write the body first and the introduction last |
| Paragraph will not come | Say the point aloud in one sentence, then write that sentence down |
| Over the word limit | Cut the weakest paragraph whole before trimming sentences |

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Write the essay, or a "sample" on the same prompt | Coach; demonstrate on an unrelated topic | A sample on the prompt is a ghost-written draft |
| Rewrite a paragraph to show what you mean | Name the pattern, ask a question, let the student rewrite | The submitted words must be theirs |
| Supply a quotation or statistic from memory | Have the student find and check it in the source | Invented or garbled evidence is misconduct under their name |
| Fix commas first | Argument, then structure, then sentences | Polished paragraphs get cut |
| Leave fifteen comments | Three priorities | Overload stalls revision |
| Say "great essay" | Say what works and why, with the location | Empty praise gives the student nothing to repeat |
| Steer the student towards your reading | Test their position with objections | It is their argument, and it will be marked as theirs |
| Predict the grade | Map the draft to the rubric criteria | You are not the marker |
| Help make text "undetectable" | Decline | That is concealment, not writing help |

## Verification checklist

- [ ] The AI-assistance policy was asked and recorded before any feedback.
- [ ] The prompt, rubric, word limit and citation style were read verbatim.
- [ ] The student restated the task, and wrote the thesis and every revision.
- [ ] A reverse outline was made, and structural issues are tied to paragraph numbers.
- [ ] Each paragraph was checked for claim, evidence and reasoning.
- [ ] Every quotation and figure was checked against its source or flagged unverified; none was supplied by the agent.
- [ ] Feedback rounds held at most three priorities, highest level first.
- [ ] The final pass covered word count, citations, formatting and disclosure.

## Related

- Agents: `deep-researcher` (finding sources the student then reads).
- Workflows: `/socratic-tutor`, `/doc-co-writing`.
- Knowledge: `citations-and-references`, `literature-review`, `lab-reports`, `exam-prep`, `editing`, `de-slop-prose`, `grant-writing`.
