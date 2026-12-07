---
name: lesson-planning
disable-model-invocation: true
description: >-
  Plans a single lesson or a short lesson sequence by backward design: one or
  two measurable objectives at a chosen Bloom's level, the evidence of
  mastery, a minute-by-minute activity plan with scripted checks for
  understanding, materials, a cut list and standards alignment. Use when a
  teacher asks for a lesson plan, a class period outline, a cover lesson, a
  starter and exit ticket, or wants an overrunning plan tightened.
---

# Lesson Planning

Plan one class period backward from what students must be able to do when it
ends: fix the objective, design the exit evidence, then fill the minutes. The
output is a plan a colleague could teach from without a briefing: exact
questions, timings, materials and what to do when the class does not get it.

**Ground rules.** Protect student privacy (FERPA in the US, GDPR for minors in
the EU and UK): keep student names, grades and support plans out of prompts,
searches and external services, and describe needs with placeholders such as
"Student A" or "three students reading below grade level". The plan is a draft;
the teacher reviews it and decides what is taught. Check every fact, worked
example and answer for accuracy, and every context for bias and
age-appropriateness.

## When to use

- "Plan a 50-minute lesson on equivalent fractions", "write a lesson plan for Year 8 on photosynthesis", "I need a starter and an exit ticket".
- Turning a standard, a textbook section or a slide deck into a teachable period or a 2-5 lesson sequence.
- A cover or substitute lesson that must run without the usual teacher.
- Fixing a plan that ran out of time, or whose exit tickets showed the class missed the point.

## When not to use

- A whole course, unit map or term plan: `curriculum-design`.
- The quiz or test itself: `assessment-design`. Scoring criteria: `rubrics-and-grading`.
- Printable practice sheets: `worksheets-and-handouts`. Slides: `presentation-slides`.
- Detailed adaptation for specific learner needs: `differentiated-instruction`.

## Workflow

1. **Collect the constraints.** Age or grade, subject, real teaching minutes (not the timetable slot), class size, room and devices, the standard or syllabus statement, what the last lesson's evidence showed, and the school's plan template if one is required. Ask one round of questions at most; otherwise write the assumptions at the top of the plan.

   **Check:** The header states grade, duration, prior knowledge and every assumption made.

2. **Write one or two objectives.** Form: "Students will be able to" + observable verb + content + condition or criterion. Pick the Bloom's level on purpose, because it fixes the kind of practice and the kind of check (table below). Add a student-facing "I can" version and 2-4 success criteria.

   **Check:** Each objective can be assessed in five minutes at the end of this lesson, and none uses "understand", "know" or "learn about".

3. **Align to the standard.** Copy the code and wording from the document the teacher supplies or from the official published source. Do not reconstruct codes from memory. State which part of the standard this lesson covers, since one standard usually spans many lessons.

   **Check:** Every code in the plan can be traced to a source the teacher can open; anything unconfirmed is marked "verify".

4. **Design the exit evidence before the activities.** Write the exit ticket: 2-4 items at the objective's level, a mastery threshold (for example 3 of 4 correct), and the plan for tomorrow at each outcome (most mastered, split class, most did not).

   **Check:** A student who only copied notes could not pass the exit ticket; it demands the objective's verb.

5. **Anticipate misconceptions.** List the two or three most likely errors and write a hinge question for each: a multiple-choice question in which every wrong option corresponds to one specific error.

   **Check:** For each wrong option you can name the misconception that produces it.

6. **Sequence the blocks.** Default to gradual release: retrieval starter, modelling ("I do"), guided practice ("we do"), independent practice ("you do"), exit ticket. For each block write minutes, teacher action, student action and the evidence collected. Budget transitions explicitly.

   **Check:** Minutes sum exactly to the period; students produce something observable in every block; no stretch of teacher talk is longer than about one minute per year of age, capped near 15.

7. **Script the checks for understanding.** At least one whole-class check after modelling and one during guided practice. Each has the exact question, an every-student response method (mini whiteboards, hand signals, a poll, or a written answer followed by cold call) and a decision rule.

   **Check:** Every check says what happens below the threshold (reteach with a different example or representation) and above it (move on and pull a small group).

8. **List materials and logistics.** Handouts with copy counts, slides, manipulatives, devices and logins, links, safety notes for practical work, room layout and preparation time.

   **Check:** A colleague could set up the room from the list alone.

9. **Add support, extension and a cut list.** For each practice block give a supported version (worked example, sentence frames, fewer steps per item), the core task, and an extension that goes deeper rather than longer. Write what to drop if ten minutes are lost and what to do if the class finishes early.

   **Check:** Support and extension address the same objective, and the cut list never removes the exit ticket.

10. **Verify and hand over.** Re-solve every worked example and exit-ticket item independently of the key. Review examples, names and contexts for bias and age-appropriateness. Save the plan with `write_to_file` (for example `lessons/2027-02-10-equivalent-fractions.md`) or present it as an artifact, and list what the teacher still has to confirm.

    **Check:** The teacher has reviewed the plan, and no answer in it is unverified.

## Patterns

### Bloom's level drives the lesson

| Level | Objective verbs | Practice that fits | Quick check |
| :--- | :--- | :--- | :--- |
| Remember | recall, label, list | Retrieval quiz, flashcards | Closed questions on whiteboards |
| Understand | explain, classify, give an example | Sorting, explaining to a partner | "Which of these is an example, and why?" |
| Apply | solve, calculate, use | Worked, then independent problems | One fresh problem, answer shown to the teacher |
| Analyze | compare, find the error, infer | Error analysis, source comparison | "Spot and fix the mistake" |
| Evaluate | justify, rank, critique | Debate, peer review against criteria | Pick a position and give one reason |
| Create | design, compose, plan | Drafting, building, composing | Outline checked against the success criteria |

### Time budget

Scale the shares to the period length. The 50-minute column is the worked case.

| Block | Share | 50 min | Purpose |
| :--- | :--- | :--- | :--- |
| Retrieval starter | 10% | 5 | Activates prior knowledge and settles the room |
| Modelling | 20% | 10 | Worked example with the thinking said aloud |
| Guided practice | 25% | 12 | Class works the steps with prompts; hinge question |
| Independent practice | 30% | 15 | Students work alone; teacher circulates and notes errors |
| Exit ticket and close | 10% | 5 | Evidence against the objective |
| Transitions | 5% | 3 | Handing out, moving, packing up |

### Other lesson structures

- **5E** (engage, explore, explain, elaborate, evaluate): inquiry science, where students meet the phenomenon before the explanation.
- **Workshop** (mini-lesson, long work time with conferences, share): writing and studio subjects.
- **Present, practise, produce**: language lessons that move from controlled to free use.

Whichever structure is used, steps 2-5 and 7 still apply.

### Plan template

```markdown
# <Topic> | <Grade> | <Minutes> min | Lesson <n> of <N>   (DRAFT for teacher review)
Standard: <code and wording, with source>     Assumptions: <...>
Objective: Students will be able to ...
I can: ...     Success criteria: 1) ... 2) ...
Prior knowledge: ...     Misconceptions: 1) ... 2) ...
Materials: ...

| Min | Block | Teacher does | Students do | Check and decision rule |
| :--- | :--- | :--- | :--- | :--- |
| 0-5 | Starter | ... | ... | ... |

Exit ticket: <items>   Mastery: <threshold>   Tomorrow if not met: <...>
Support: ...   Extension: ...   Cut if short: ...   If early: ...
```

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Start from an activity or a video | Start from the objective and the exit ticket | An engaging lesson can still teach nothing measurable |
| "Any questions?" as the check | An every-student response to a specific question | Silence is not evidence of understanding |
| Three or more objectives in one period | One or two, practised to mastery | Coverage crowds out practice |
| Plan to the last minute | Budget transitions and write a cut list | Real lessons lose five to ten minutes |
| Extension that is more of the same | A deeper task on the same objective | Extra volume punishes fast finishers |
| Standards codes from memory | Codes and wording copied from the source | A wrong code misleads colleagues and fails audits |
| Named students in the plan file | Placeholders or group descriptions | Plans get shared; student records must not be |
| Present the plan as final | Label it a draft and list open questions | The teacher knows the class and carries the responsibility |

## Verification checklist

- [ ] Header lists grade, duration, prior knowledge and assumptions.
- [ ] One or two objectives with observable verbs, an "I can" version and success criteria.
- [ ] Standards codes and wording copied from a named source, or marked "verify".
- [ ] Exit ticket written before the activities, with a mastery threshold and a next-day plan.
- [ ] Each likely misconception has a diagnostic question.
- [ ] Block minutes sum to the period, including transitions.
- [ ] Every check for understanding has a question, an every-student response method and a decision rule.
- [ ] Materials list is complete, with copy counts and safety notes.
- [ ] Support, extension, cut list and early-finish task are present.
- [ ] Worked examples and answers were re-solved; contexts reviewed for bias and age-appropriateness.
- [ ] No student names or records appear; the teacher has reviewed the draft.

## Related

- Knowledge: `curriculum-design`, `assessment-design`, `differentiated-instruction`, `worksheets-and-handouts`, `rubrics-and-grading`, `presentation-slides`, `socratic-tutor`.
- Agents: `technical-writer`.
