---
name: assessment-design
disable-model-invocation: true
description: >-
  Designs quizzes, tests and exams from a blueprint that maps objectives and
  cognitive levels to items and points, writes multiple-choice, short-answer
  and performance-task items with answer keys and rationales, organizes
  question banks, and exports to QTI, GIFT, Aiken or a forms CSV. Use when a
  teacher needs a quiz, test, exam, item bank, parallel versions, an LMS quiz
  import file or an item analysis.
---

# Assessment Design

Build assessments from a blueprint, so that the points students can earn match
what was taught and at the level it was taught. Every item carries its
objective, its key and the reason each wrong answer is wrong, which makes the
test reviewable, reusable and exportable.

**Ground rules.** Protect student privacy (FERPA in the US, GDPR for minors in
the EU and UK): no student names, responses tied to a person, or records go to
external services; item analysis uses de-identified or aggregated data, and
examples use placeholders. Items, keys and any suggested scores are drafts; the
teacher reviews them and decides. Check every item and key for accuracy, bias
and age-appropriateness before use.

## When to use

- "Write a 20-mark quiz on photosynthesis", "make a unit test with an answer key", "I need versions A and B".
- Building or cleaning a question bank with consistent metadata.
- Converting questions into a file that Moodle, Canvas or Google Forms can load.
- Reviewing an existing test for alignment, ambiguity or bias, or reading item statistics after it was sat.

## When not to use

- Scoring criteria for essays, projects and performances: `rubrics-and-grading`.
- Practice sheets that are not graded: `worksheets-and-handouts`.
- Code assignments graded by tests: `programming-autograders`.
- Placing the quiz in a course shell and gradebook: `lms-course-setup`.
- Course-level alignment of objectives and assessments: `curriculum-design`.

## Workflow

1. **Fix purpose and conditions.** Formative or summative, stakes, minutes available, paper or online, open or closed book, calculators, grade level, the objectives covered, and the accommodations the delivery must allow (extra time, read-aloud, large print).

   **Check:** You can state what decision the results will inform (reteach, grade, placement).

2. **Build the blueprint.** One row per objective, columns for cognitive level, cells holding item counts and points (example below). Weight objectives by teaching time and importance. Budget time: roughly one minute per multiple-choice item, two to three per short answer and ten or more per extended response, adjusted for age. Plan to use about 80% of the time available.

   **Check:** Points per objective match its share of teaching; no objective has zero items; estimated time fits.

3. **Choose the item type per cell** with the selection table. Use the cheapest type that still demands the objective's verb.

   **Check:** No "analyze" or "evaluate" objective is assessed only by recall items.

4. **Write the items.** Follow the item rules below. Take distractors from real misconceptions and common errors, never from filler. Give each item an id and metadata as you write it.

   **Check:** Each stem can be answered with the options covered, and each item tests one objective.

5. **Write the key with the item.** Multiple choice: the answer plus a rationale for each distractor. Short answer: accepted answers and variants, units, rounding and spelling policy, and points per element. Performance tasks: a rubric from `rubrics-and-grading`.

   **Check:** A second marker could score every response from the key alone.

6. **Review blind.** Delegate to a subagent that receives the items without the key, has it answer them, and compare. Disagreement means an ambiguous item or a wrong key. Then check: the position of correct options is spread, no item cues another, reading load fits the grade, and images have alt text. Review names, contexts and assumed background knowledge for bias, stereotypes and age-appropriateness.

   **Check:** The blind answers match the key on every item, or the item was fixed.

7. **Assemble the forms.** Clear instructions, points shown per item, easier items first within each section. For parallel versions shuffle item order within sections and option order within items, but keep numeric options in order and "none of the above" last. Produce a key per version.

   **Check:** Each version's key was generated from the same source as the version, not typed by hand.

8. **Export and test the import.** Pick the format from the table and follow [export formats](references/export-formats.md). Import into a sandbox or unpublished course, preview as a student, and answer one attempt to confirm scoring.

   **Check:** A test attempt with all-correct answers earns full marks in the target system.

9. **Analyse after use.** With de-identified responses, compute difficulty, discrimination and distractor counts (thresholds below). Present flagged items to the teacher, who decides whether to keep, rekey, give credit or retire them. Record statistics, never student data, in the bank.

   **Check:** Every flagged item has a decision made by the teacher.

## Patterns

### Blueprint (table of specifications)

| Objective | Recall or understand | Apply | Analyze or higher | Points | Share |
| :--- | :--- | :--- | :--- | :--- | :--- |
| O1 Identify the inputs and outputs of photosynthesis | 3 MC (3) | 1 short answer (2) | | 5 | 25% |
| O2 Explain how light intensity affects the rate | 1 MC (1) | 2 short answer (4) | 1 data question (4) | 9 | 45% |
| O3 Plan a fair test | | | 1 performance task (6) | 6 | 30% |
| Total | 4 | 6 | 10 | 20 | 100% |

### Item type selection

| Type | Good for | Weak at | Marking cost |
| :--- | :--- | :--- | :--- |
| Multiple choice | Broad coverage, diagnosing misconceptions | Producing, organising ideas | None after writing |
| Multiple select, matching, ordering | Classification, sequences | Partial-credit rules get complicated | Low |
| Short answer or numeric | Recall without cues, calculation | Extended reasoning | Low to medium |
| Extended response | Explaining, arguing, evaluating | Coverage; reliability without a rubric | High |
| Performance task | Doing the real thing: experiment, speech, program, product | Time and consistency | High; needs a rubric |

### Item-writing rules

- **Multiple choice.** The stem is a complete question. There is one best answer among three or four options. Options are parallel in grammar and length and sit in logical or numerical order. No "all of the above"; avoid "none of the above". Avoid negatives, or emphasise the NOT. No absolutes ("always", "never") that give the answer away.
- **Short answer.** State the form of the answer expected (unit, number of points, word or sentence). Ask one thing per item. List accepted variants in the key.
- **Performance task.** Give the situation, the product, the conditions (time, resources, group or solo) and the criteria students will be judged on. Share the rubric with the task.
- **All items.** Test the objective, not reading stamina, trick wording or cultural knowledge that was never taught.

### Bank record

```yaml
id: SCI7-PHOTO-014
objective: O2
level: apply
type: multiple_choice
stem: A plant is moved from dim light to bright light. What happens to its rate of photosynthesis at first?
options: {A: It increases, B: It decreases, C: It stays the same, D: It stops}
answer: A
rationales:
  B: Reverses the relationship between light and rate.
  C: Treats light as irrelevant to the rate.
  D: Confuses bright light with damage to the plant.
points: 1
est_seconds: 60
status: draft            # draft | reviewed | used | retired
stats: {}                # difficulty and discrimination after use; no student data
```

### Item analysis thresholds

| Statistic | How to compute | Flag when | Usual cause |
| :--- | :--- | :--- | :--- |
| Difficulty (p) | Proportion answering correctly | Below 0.30 or above 0.90 | Ambiguous, not taught, or too easy or cued |
| Discrimination | Correlation of item score with total score, or upper-group p minus lower-group p | Below 0.20 | Weak item; a negative value suggests a wrong key |
| Distractor use | Proportion choosing each option | Below 0.05 | Implausible distractor |

With fewer than about 30 students, treat these numbers as prompts for a second look, not as verdicts.

### Export targets

| Target | Format | Note |
| :--- | :--- | :--- |
| Moodle question bank | GIFT or Moodle XML | GIFT is plain text and covers most item types |
| Moodle, multiple choice only | Aiken | The simplest format |
| Canvas | QTI package (zip) | Generate it with a converter; do not hand-write the XML |
| Another LMS | QTI | Versions 1.2, 2.x and 3.0 are not interchangeable; check which one it imports |
| Google Forms | CSV in a Sheet plus Apps Script | Forms has no native question import |
| Paper | Markdown to DOCX or PDF | See `worksheets-and-handouts` |

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Write items first and count marks afterwards | Blueprint first | Tests drift toward what is easy to write, usually recall |
| Filler distractors | Distractors from known misconceptions | Implausible options turn four choices into two |
| "All of the above" or trick wording | One clearly best answer | Rewards test-taking skill, not learning |
| Key typed separately from the items | Key and rationale stored in the item record | Shuffled versions with a hand-typed key get miskeyed |
| Paste a class response sheet with names into the session | Use ids or aggregate counts | Responses are education records |
| Drop flagged items automatically | Show the statistics; the teacher decides | Statistics on one class are noisy |
| Import straight into the live course | Sandbox import and a student preview | Broken imports are visible to students at once |

## Verification checklist

- [ ] Purpose, conditions and accommodations recorded.
- [ ] Blueprint covers every objective; points match teaching emphasis; time fits.
- [ ] Every item has an id, objective, level, key and rationale or marking notes.
- [ ] Blind solve matched the key on all items.
- [ ] Bias, reading-load and age-appropriateness review done; images have alt text.
- [ ] Version keys generated from the same source as the versions.
- [ ] Export imported into a sandbox, previewed as a student and scored correctly.
- [ ] No student-identifying data in the bank, the prompts or the exports.
- [ ] The teacher reviewed the draft and made the decision on every flagged item.

## Related

- Knowledge: `curriculum-design`, `lesson-planning`, `rubrics-and-grading`, `worksheets-and-handouts`, `programming-autograders`, `lms-course-setup`, `google-apps-script`, `docx-documents`.
- Agents: `technical-writer`, `data-analyst`.
