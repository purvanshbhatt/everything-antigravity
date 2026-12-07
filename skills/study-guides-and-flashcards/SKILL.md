---
name: study-guides-and-flashcards
disable-model-invocation: true
description: >-
  Turns notes, readings and slides into study material built for active recall:
  a study guide organised by learning objective, a concept map, and atomic
  flashcards exported as an Anki-importable file, with a spaced-repetition
  plan. Every item traces back to the source material. Use when the user says
  "make a study guide", "make flashcards", "Anki deck", "summarise this chapter
  for revision" or "help me memorise".
---

# Study Guides and Flashcards

Re-reading feels productive and does little. Pulling an answer out of memory, repeatedly and at widening intervals, is what makes it stay. This skill turns source material into things the student can be tested on, adds no facts the sources do not contain, and leaves a share of the card writing to the student, because writing a good question is itself study.

**Integrity rule.** Ask what the course allows. Study aids made from your own notes are normally fine. Slides, textbooks and past papers are usually copyrighted or restricted: summarise instead of copying long passages, and keep decks and guides built from them private unless the instructor permits sharing. If the "study guide" is itself a graded submission, the student writes it; switch to coaching as in `essay-coaching`.

## When to use

- A chapter, a set of lecture notes or a slide deck must become a revision guide.
- Flashcards or an Anki deck are wanted from notes, vocabulary, definitions or formulas.
- A concept map is needed to show how the topics of a course connect.
- A review schedule must be laid out up to an exam date.
- An existing deck is too large, too wordy or not sticking.

## When not to use

- The raw material is a recording or slides not yet turned into notes: run `lecture-notes` first.
- Practice questions under exam conditions, mock exams and an error log: `exam-prep`.
- Being taught a concept interactively: `/socratic-tutor`.
- Designing a course or teaching materials for other people: `curriculum-design`.
- Synthesising research papers: `literature-review`.
- Building a long-term personal notes system: `knowledge-management`.

## Workflow

1. **Collect the sources and the target.** Ask for the course, the exam date and format (recall, problem solving, essays), the syllabus or learning objectives, and which files are the source of truth. Read them with `view_file`; use `pdf-toolkit` for PDFs and `image-to-text-and-code` for photos. Ask which tool the student reviews with: Anki, another app, or paper.

   **Check:** Each source has a short ID (`L3` for lecture 3, `Ch5` for chapter 5), and the exam date and format are known.

2. **Build the objective map.** List the learning objectives from the syllabus. With no syllabus, derive them from the headings and have the user confirm. For each objective, note where the sources cover it and what kind of knowledge it is, using the first Reference table.

   **Check:** Every objective has a source location or is flagged "not covered in the material provided". Gaps are not filled from general knowledge.

3. **Write the study guide.** One section per objective: the key idea in two or three plain sentences, definitions and formulas with the conditions under which they hold, one worked example taken from the source, the usual confusions (X versus Y), and three to five self-test questions whose answers sit at the end of the file. Every claim ends with a source tag such as `[L3 p.12]`. Keep to one or two pages per lecture hour; a guide as long as the notes is a copy.

   **Check:** Open the cited page for five randomly chosen claims and confirm each one says that. One miss means re-auditing the section.

4. **Draw the concept map.** Write it in Mermaid: nodes are concepts, and every edge carries a verb ("causes", "is a kind of", "is measured by"). Keep a map to 10 to 25 nodes and split larger ones. Render it to prove it parses:

   ```bash
   npx -y @mermaid-js/mermaid-cli -i map.mmd -o map.png
   ```

   **Check:** The map renders, every edge is labelled and no node is disconnected.

5. **Write the flashcards.** Follow the card rules below and choose the card type by knowledge kind. Aim for 10 to 20 cards per lecture hour. Write cards for the first half of the objectives, then have the student write cards for the rest and review theirs against the rules. Tag each card with course and lecture.

   **Check:** Every card passes the card rules and carries a source tag, and no two cards ask nearly the same thing.

6. **Export for Anki and validate the file.** Save a tab-separated UTF-8 text file with `write_to_file`, using the header lines shown below. Validate it, then tell the student to use File > Import in Anki desktop, confirm the field mapping in the dialog, and import into a test deck first.

   ```bash
   python -c "import sys; rows=[l.rstrip('\n') for l in open(sys.argv[1], encoding='utf-8') if not l.startswith('#')]; n={r.count('\t') for r in rows}; print(len(rows), 'notes, tabs per line:', n); sys.exit(len(n) != 1)" cards.txt
   ```

   **Check:** Every data line has the same number of tabs, no field contains a raw tab or line break, and the test import shows the expected number of notes.

7. **Plan the reviews.** With Anki, let its scheduler decide and set a daily new-card limit that fits the time available; daily reviews grow to several times the new-card count within weeks. Without software, use the interval table below, counted back from the exam. Add a weekly blank-page recall: write everything about one topic from memory, then compare with the guide.

   **Check:** A schedule exists, it ends before the exam, and the student agreed the daily load is realistic.

8. **Close the loop after the first reviews.** Ask which cards keep failing. Rewrite them: split the card, add context or add a mnemonic. If the student cannot explain the answer, it is a comprehension gap, so go back to the guide or to `/socratic-tutor`.

   **Check:** Each repeatedly failed card was rewritten or retired, not left to fail again.

## Reference

### Item type by knowledge kind

| Knowledge | Example | Best item |
| :--- | :--- | :--- |
| Fact or term | A definition, a date, a formula | Basic card or cloze deletion |
| Concept | Why X causes Y | "Explain why" card with a one- or two-sentence answer; a labelled concept-map edge |
| Discrimination | X versus Y | "How does X differ from Y?" card; comparison table in the guide |
| Procedure | Solving a type of problem | Worked example in the guide plus practice problems (`exam-prep`); cards only for "when do you use this?" and the order of steps |
| Judgement | Evaluating an argument | Outline prompts in the guide, not flashcards |

### Card rules

- One fact per card. An answer containing "and" is usually two cards.
- The prompt has exactly one defensible answer; add context ("In TCP, ...").
- The answer is at most about fifteen words, or one formula.
- No lists to recall whole: one card per item, or a mnemonic card plus one cloze per item.
- Understand first. Do not make cards for material the student cannot yet explain.
- Use the course's wording and notation, not another textbook's.
- Make the reverse card only when both directions will be asked.
- Ask "why" and "how" at least as often as "what". No yes/no prompts.

| Weak card | Better card |
| :--- | :--- |
| Q: Describe photosynthesis. A: (a paragraph) | Q: In photosynthesis, which molecule is the source of the O2 released? A: Water |
| Q: What are the stages of mitosis? A: (a list of four) | A mnemonic card for the order, plus "Which stage of mitosis separates the sister chromatids? A: Anaphase" |

### Anki import file

Columns are separated by a real tab character. Header lines start with `#`.

```text
#separator:tab
#html:true
#notetype:Basic
#deck:BIO101::Photosynthesis
#tags column:3
Which molecule is the source of the O<sub>2</sub> released in photosynthesis?	Water, split in the light-dependent reactions [L3 p.12]	bio101 lecture03
Where in the chloroplast does the Calvin cycle run?	The stroma [L3 p.15]	bio101 lecture03
```

- Cloze cards go in a separate file with `#notetype:Cloze` and text such as `The Calvin cycle runs in the {{c1::stroma}}.` in the first column.
- With `#html:true`, use `<br>` for line breaks and MathJax delimiters `\( ... \)` for formulas.
- Tags in one column are separated by spaces. `::` in a deck name creates a subdeck.
- Other apps usually import CSV with front and back columns; check the app's import page for its format instead of guessing.

### Review intervals without software

| Review | When | Rule |
| :--- | :--- | :--- |
| 1 | Same day | Recall from memory before looking |
| 2 | 1 day later | A failed card goes back to review 1 |
| 3 | 3 days later | |
| 4 | 7 days later | |
| 5 | 14 days later | |
| 6 | 30 days later | Shorten the last gaps so everything is seen 1 to 2 days before the exam |

A paper version is the Leitner box: five boxes reviewed daily, every 2 days, every 4 days, weekly and fortnightly. A correct card moves up one box and a failed card returns to box 1.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Shorten every paragraph and call it a guide | Organise by objective and add self-test questions | A shorter copy is still passive re-reading |
| Add helpful facts from general knowledge | Use the sources; label any addition `[added, not in course material]` and ask first | The exam follows the course, and the addition may conflict with it |
| Produce 300 cards from one chapter | 10 to 20 per lecture hour | Review load compounds and the deck gets abandoned |
| Put a paragraph on the back of a card | Atomic answers | The student cannot grade a paragraph honestly |
| Write every card for the student | Have the student write a share and review it | Formulating questions is where much of the learning happens |
| Make cards for material not yet understood | Explain first, then memorise | Memorised noise does not transfer to exam questions |
| Export without validating | Count columns and import into a test deck | One stray tab shifts every field silently |
| Review the whole deck the night before | Schedule back from the exam date | Spacing is the mechanism |
| Publish a deck built from the instructor's slides | Keep it private unless permitted | Copyright and course policy |

## Verification checklist

- [ ] Course rules on materials and sharing were asked and respected.
- [ ] Every objective maps to a source location or is flagged as not covered.
- [ ] Every claim and card carries a source tag, and a five-claim sample was checked against the pages.
- [ ] Nothing was added from outside the sources without a visible label and the user's agreement.
- [ ] The concept map renders, with labelled edges and no orphan nodes.
- [ ] Cards pass the card rules, and the student wrote a share of them.
- [ ] The import file passed the tab-count check and a test import.
- [ ] A review schedule ends before the exam with an agreed daily load.

## Related

- Workflows: `/socratic-tutor`, `/deep-work`.
- Knowledge: `lecture-notes`, `exam-prep`, `essay-coaching`, `image-to-text-and-code`, `pdf-toolkit`, `diagrams-as-code`, `curriculum-design`, `literature-review`, `knowledge-management`.
