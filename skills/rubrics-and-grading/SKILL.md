---
name: rubrics-and-grading
disable-model-invocation: true
description: >-
  Builds analytic rubrics with observable criteria and level descriptors, then
  helps apply them consistently: anchor samples, calibration, scoring one
  criterion at a time with quoted evidence, draft feedback comments, and
  checks for halo, drift, length and language bias. Use when a teacher needs
  a rubric or marking scheme, draft scores or comments on student work, or a
  consistency check; the teacher always makes the final call.
---

# Rubrics and Grading

Write criteria that describe quality in observable terms, then use them the
same way on the first paper and the last. The agent proposes scores with the
evidence behind them and drafts comments; the teacher confirms, changes or
rejects each one.

**Ground rules.** Protect student privacy (FERPA in the US, GDPR for minors in
the EU and UK): work only on de-identified submissions, send no student names
or records to external services, and use placeholders in examples. Every score
and comment is a draft; the teacher reviews it, makes the final call and enters
the grade. Check drafted feedback for accuracy, bias and age-appropriateness.

## When to use

- "Make a rubric for this lab report", "turn these success criteria into a marking scheme".
- "Help me mark these essays against the rubric" or "draft comments for these projects".
- Two markers disagree, or scores seem to drift across a pile of work.
- Converting rubric levels into the school's grade scale.

## When not to use

- Writing the test or task itself: `assessment-design`.
- Code graded by test suites: `programming-autograders`.
- End-of-term report comments and messages home: `student-feedback-reports`.
- Entering grades or weights in the LMS gradebook: `lms-course-setup`.

## Workflow

1. **Start from the task and its objectives.** Read the task sheet and the objectives it assesses. Choose the rubric type from the table. Default to analytic when feedback matters.

   **Check:** Each objective the task assesses is written down before any criterion is drafted.

2. **Choose three to six criteria.** Each maps to an objective, does not overlap another, and names a quality of the learning, not compliance. Neatness, length and effort belong only if they are objectives.

   **Check:** No piece of evidence would be rewarded or penalised under two criteria.

3. **Write the level descriptors.** Use three to five levels; four avoids a middle level that absorbs everything. Write the "meets the standard" level first, from the objective, then the levels above and below. Descriptors are observable, parallel across levels and say what is present, not only what is missing.

   **Check:** Reading one row left to right, the same feature changes at each level, and no cell relies on "good", "some" or "adequate" alone.

4. **Set weights and the conversion to grades.** Agree points per criterion and an explicit conversion table with the teacher, following school policy. Do not convert raw rubric points to percentages without checking the effect: on a four-level rubric, "developing" on every row is 50%, which many scales treat as failing.

   **Check:** The teacher confirmed what grade "meets the standard on every criterion" produces.

5. **Trial the rubric.** Score three to five de-identified samples that span the quality range. Where a sample fits two levels, tighten the descriptor. Keep one anchor sample per level, annotated with the reason for its score.

   **Check:** Each level has an anchor, and the descriptors were edited at least once after the trial.

6. **Calibrate with the teacher.** The teacher scores five to ten samples; the agent scores the same ones independently; compare by criterion. Common working targets are exact agreement on about 70% of scores and agreement within one level on 90%. Discuss each gap and record the ruling as a note under the rubric.

   **Check:** Agreement is reported per criterion, and every disagreement has a recorded ruling.

7. **Score for consistency.** Remove names from text, headers and file names and refer to submissions by id (`S01`, `S02`). Score one criterion across all submissions before the next, in a different random order each time. For each score, quote the evidence. Mark borderline and low-confidence scores. Write one record per submission in the format below.

   **Check:** Every score has a quotation or a specific location in the work, and every borderline score is flagged.

8. **Draft feedback.** Per submission: one specific strength with its evidence, one or two priorities tied to criteria, and one next step the student can act on. Write to the student, at the student's reading level. Reuse comment-bank wording for common issues, then make it specific to the work.

   **Check:** No comment could be pasted unchanged onto a different student's work.

9. **Run the bias and drift checks** from the table: re-score a random tenth, compare scores with scoring order and with word count, and look for identical levels across all criteria.

   **Check:** Each check has a result, and any pattern found is reported to the teacher with the affected ids.

10. **Hand the decision to the teacher.** Present a review table as an artifact: id, proposed level per criterion, evidence, flags and draft comment. The teacher edits and approves. Do not write grades into an LMS or send feedback to students without the teacher's explicit confirmation for that batch.

    **Check:** Every recorded grade was approved by the teacher, and the changes they made are fed back into the rulings.

## Patterns

### Rubric types

| Type | Shape | Use when | Trade-off |
| :--- | :--- | :--- | :--- |
| Analytic | Criteria in rows, levels in columns, a descriptor per cell | Feedback and consistency matter | Slower to write |
| Holistic | One overall descriptor per level | Fast sorting, large volumes | Says little about what to improve |
| Single-point | The proficient descriptor only, with space for "not yet" and "beyond" notes | Formative work | Needs written comments every time |
| Checklist | Present or absent | Required elements, safety steps | No sense of quality |

### Analytic rubric example (scientific explanation)

| Criterion | 4 Extending | 3 Proficient | 2 Developing | 1 Beginning |
| :--- | :--- | :--- | :--- | :--- |
| Claim | Answers the question precisely and states the limits of the claim | Answers the question with a clear, complete claim | Claim relates to the question but is partial or vague | No claim, or it does not address the question |
| Evidence | Sufficient relevant data, including data that could count against the claim | Sufficient relevant data from the investigation | Some relevant data, with gaps or irrelevant data | Evidence missing or unrelated to the claim |
| Reasoning | Links each piece of evidence to the claim with the correct principle and weighs an alternative explanation | Links the evidence to the claim with the correct principle | States a principle, but the link is incomplete or partly incorrect | Restates the claim or the evidence without linking them |

### Score record

```json
{
  "submission": "S07",
  "scores": [
    {"criterion": "evidence", "level": 2, "evidence": "\"the plant grew more\" - no measurements cited", "confidence": "high"},
    {"criterion": "reasoning", "level": 3, "evidence": "\"because light provides the energy to make glucose\"", "confidence": "low"}
  ],
  "flags": ["reasoning is borderline between 2 and 3"],
  "draft_comment": "You link light to energy for making glucose, which is the key idea. Next, quote your measurements so the reader can check your claim.",
  "status": "draft - awaiting teacher review"
}
```

### Feedback comment formula

1. **Strength:** what the work does, with the evidence ("Your second paragraph compares both sources directly").
2. **Priority:** the criterion with the most to gain, described as the next thing to learn.
3. **Next step:** one action, small enough for the next piece of work.

Leave out a justification of the grade, comparisons with other students and remarks about the person instead of the work.

### Bias and consistency checks

| Risk | What it looks like | Check |
| :--- | :--- | :--- |
| Halo | One strong or weak feature colours every criterion | Score by criterion; count submissions with the same level on every row |
| Drift and fatigue | Later work is marked harder or softer | Re-score the first five at the end; compare mean score by scoring order |
| Contrast | Work read after an excellent piece is marked down | New random order for each criterion |
| Length and presentation | Longer or neater work scores higher | Compare totals with word count; ignore handwriting and layout unless they are criteria |
| Language | Grammar errors lower the content scores | Judge language only under the language criterion |
| Expectation | A name or a student's history shifts the score | Ids only; no names or earlier grades in view |
| Severity or leniency | Scores bunch at the top, bottom or middle | Compare the distribution with the anchors |

Comparisons between student groups need identity data, so the teacher runs them locally if school policy allows; the agent sees ids only.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Descriptors such as "good", "fair", "poor" | Observable features that change by level | Vague words move the judgment back into the marker's head |
| Criteria that count things ("uses three quotes") | Describe the quality of use | Counting rewards padding |
| Score a whole paper at once | One criterion across all papers | Reduces halo and drift |
| Scores without evidence | A quotation or location for every score | The teacher cannot review an unsupported number |
| Write the rubric after marking starts | Trial, anchor and calibrate first | Criteria that change mid-pile are unfair to early papers |
| Let the agent's score stand unreviewed | Teacher approves every grade | The teacher is accountable and knows the context |
| Paste named work into the session | Strip names, use ids, keep the key locally | Student work is an education record |
| Push grades to the LMS in bulk on approval of a few | Confirm the specific batch before any write | Released grades are hard to take back |

## Verification checklist

- [ ] Each criterion maps to an objective; no overlaps; three to six criteria.
- [ ] Descriptors are observable and parallel; the proficient level matches the standard.
- [ ] Weights and grade conversion agreed with the teacher and consistent with school policy.
- [ ] Anchors exist for every level; calibration agreement reported per criterion.
- [ ] Submissions de-identified; no student names or records sent to any external service.
- [ ] Every score has quoted evidence; borderline scores flagged.
- [ ] Comments name a strength, a priority and a next step, and were checked for accuracy and tone.
- [ ] Bias and drift checks run and reported.
- [ ] The teacher reviewed and approved every grade before anything was recorded or released.

## Related

- Knowledge: `assessment-design`, `student-feedback-reports`, `lesson-planning`, `differentiated-instruction`, `programming-autograders`, `lms-course-setup`, `curriculum-design`.
- Agents: `data-analyst`.
