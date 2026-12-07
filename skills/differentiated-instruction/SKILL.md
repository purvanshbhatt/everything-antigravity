---
name: differentiated-instruction
disable-model-invocation: true
description: >-
  Adapts lessons, texts and tasks so every learner can reach the same
  objective: tiered scaffolds with a fade plan, reading-level adaptation with
  readability checks, supports for language learners, accommodations versus
  modifications, and universal design for learning options. Use when a teacher
  asks to level a text, scaffold or extend a task, support multilingual
  learners, or apply accommodations to materials.
---

# Differentiated Instruction

Hold the objective steady and change the route: how information is presented,
how much support surrounds the task and how students show what they learned.
Remove barriers that are not what the lesson is assessing, and keep the
thinking the objective demands.

**Ground rules.** Protect student privacy (FERPA in the US, GDPR for minors in
the EU and UK): describe needs as anonymous profiles ("reads about two grades
below", "new to English"), never paste support plans, diagnoses or names, and
send no student records to external services. Adapted materials are drafts; the
teacher reviews them and decides who gets what. Check every adaptation for
accuracy, bias and age-appropriateness, including that simplified text still
says what the original says.

## When to use

- "Rewrite this article for a lower reading level", "make three versions of this task".
- Planning support for multilingual learners in a content lesson.
- Applying accommodations a student already has to a worksheet, test or lesson.
- A lesson where some students finish in five minutes and others cannot start.
- Building choice into a unit using universal design for learning (UDL).

## When not to use

- Planning the lesson itself: `lesson-planning`. The unit or course: `curriculum-design`.
- Full translation of materials: `translation`.
- Deciding whether a student is eligible for a plan or a diagnosis: that belongs to the school's specialist team and the family, never to the agent.
- Technical accessibility of web pages and apps: `accessibility-a11y`.

## Workflow

1. **Fix the objective and name the barrier.** Decide what the task is really assessing. Anything else is a candidate for change. If the objective is "explain the causes of the war", reading level is a barrier and the text can be simplified. If the objective is "read a grade-level text", the text stays and the support goes around it.

   **Check:** You can state the objective in one sentence and list which features of the task are essential to it.

2. **Describe needs as profiles, not people.** Ask the teacher for the range in the room in general terms: reading levels, language proficiency bands, accommodations in use, students ready for more. The teacher keeps the mapping from profile to student offline.

   **Check:** The working notes contain no names, ids, diagnoses or plan documents.

3. **Design for everyone first.** Before making separate versions, add UDL options to the core material: a second representation, a glossary, a choice of response format, clear success criteria. Many individual adaptations become unnecessary.

   **Check:** The core version offers at least one option for each UDL principle in the table.

4. **Tier the task.** Produce a supported, a core and an extended version of the same objective. Pick scaffolds from the menu that match the barrier. Extension asks for depth (generalise, justify, critique, create a new case), not volume. Write the fade plan: which scaffold is removed next, and when.

   **Check:** All three tiers require the objective's verb, and a student could move up a tier mid-lesson without new instructions.

5. **Adapt reading level without losing content.** Keep every fact and every subject term the lesson teaches. Shorten sentences to one idea each, prefer active voice and concrete subjects, define terms where they first appear, add headings and break the text into chunks with one question each. Measure before and after:

   ```bash
   python -m pip install textstat
   python -c "import sys, textstat; print(round(textstat.flesch_kincaid_grade(open(sys.argv[1], encoding='utf-8').read()), 1))" passage.txt
   ```

   Use `python3` on Linux and macOS. Flesch-Kincaid grade is `0.39 x (words / sentences) + 11.8 x (syllables / words) - 15.59`. Treat it as a rough guide: it is unreliable on passages under about 100 words, on lists and outside English.

   **Check:** A fact list extracted from the adapted text matches the original's, and the measured grade moved toward the target.

6. **Support language learners.** Write a language objective beside the content objective (the vocabulary and sentence structures the task needs). Choose supports by proficiency band from the table, using the scale the school uses, for example WIDA or CEFR. Keep the cognitive demand: simplify the language, not the idea. Mark any machine-translated glossary "check with a fluent speaker".

   **Check:** Each band has a way to take in the content and a way to show understanding that fits its language level.

7. **Apply accommodations; do not invent them.** Accommodations change access, modifications change the expectation (table below). Apply the accommodations the teacher says are documented. If a request would change what is being assessed, say so and let the teacher take it to the people responsible for the student's plan.

   **Check:** Every accommodation applied was named by the teacher, and no modification was made silently.

8. **Produce accessible formats.** Large print means re-flowed text at 18 point or more, not a photocopy enlargement. Use real headings, alt text, high contrast and left-aligned text; add captions or a transcript for audio and video. Hand layout work to `worksheets-and-handouts`.

   **Check:** Each version opens and reads in order with text-to-speech or a screen reader.

9. **Check dignity and equivalence, then hand over.** Versions look alike and carry neutral labels (a shape or a letter, not "low" or "easy"). Re-solve each version's tasks, compare what each one asks against the objective, and give the teacher a table of versions with intended use.

   **Check:** The teacher has reviewed the versions and decides the allocation.

## Patterns

### UDL options

| Principle | Guiding question | Options to build in |
| :--- | :--- | :--- |
| Engagement | Why would a student start and keep going? | Choice of context or topic, visible goals and success criteria, defined group roles, checkpoints with feedback |
| Representation | How is the information presented? | Text with a diagram and a spoken explanation, captions, glossary, worked example, adjustable text size |
| Action and expression | How can students show what they learned? | Write, record, draw a diagram, build or present; planning templates; assistive technology allowed |

### Scaffold menu

| Barrier | Scaffold | Fade by |
| :--- | :--- | :--- |
| Getting started | Worked example; first step completed | Partly completed examples, then none |
| Multi-step process | Checklist or flow chart | Student writes the checklist |
| Vocabulary | Word bank with definitions and pictures; pre-teach five to seven terms | Remove pictures, then the bank |
| Writing | Sentence frames, paragraph frame, graphic organizer | Starters only, then a blank page |
| Reading | Chunked text with a question per chunk; audio version | Longer chunks, fewer prompts |
| Working memory | Formula sheet, number line, multiplication grid | Teacher judgment, per objective |
| Time and organisation | Task split into timed parts | Student plans the timing |
| Ready for more | Generalise, justify, find the exception, write a new problem | Not applicable |

### Language supports by proficiency band

| Band | Students can typically | Supports |
| :--- | :--- | :--- |
| Beginning | Use words and short phrases; label, match and point | Visuals and labelled diagrams, word bank with home-language gloss, either-or questions, one-gap sentence frames, answers by sorting or drawing |
| Intermediate | Write and say simple connected sentences | Sentence starters, paragraph frames, glossary, partner talk before writing, a model answer |
| Advanced | Produce extended text with some errors | List of academic connectives, feedback on precision and register, exemplars |

For all bands: avoid idioms, point out cognates, and let students think and plan in their home language.

### Accommodation or modification

| | Accommodation | Modification |
| :--- | :--- | :--- |
| Changes | How the student accesses the task or shows learning | What the student is expected to learn |
| Objective | The same | Different or reduced |
| Examples | Extra time, read-aloud, large print, quiet room, speech-to-text, rest breaks | Fewer or different standards, a reduced-complexity task, a below-grade text when reading level is the target |
| Decided by | The student's documented plan; the teacher applies it | The team responsible for the plan, with the family |
| Grading | Same criteria as peers | Reported as the plan specifies |

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Give the supported group an easier objective | Same objective, more scaffolding | Lower expectations widen the gap |
| Extension as extra questions | Deeper thinking on the same content | More volume is a penalty, not a challenge |
| Simplify a text by deleting the hard ideas | Keep the ideas; simplify sentences and define terms | The cut content is what was being taught |
| Trust a readability score alone | Score plus a fact-by-fact comparison | Formulas count syllables, not meaning |
| Label versions "low", "middle", "high" | Neutral codes; similar appearance | Labels stick to students |
| Permanent scaffolds | A fade plan with a date | Unfaded support becomes dependence |
| Paste a support plan into the session | Summarise needs as anonymous profiles | Plans are among the most sensitive education records |
| Publish machine-translated glossaries unreviewed | Have a fluent speaker check them | Subject terms mistranslate easily |

## Verification checklist

- [ ] Objective stated; essential and non-essential task features separated.
- [ ] Needs described as anonymous profiles; no names, diagnoses or plans in the session.
- [ ] Core material includes UDL options for engagement, representation and expression.
- [ ] Supported, core and extended tiers all require the objective's verb.
- [ ] Adapted text keeps every fact and key term; readability measured before and after.
- [ ] Language supports cover each proficiency band without lowering cognitive demand.
- [ ] Only teacher-named accommodations applied; possible modifications flagged, not made.
- [ ] Versions are accessible, look alike and carry neutral labels.
- [ ] Content checked for accuracy, bias and age-appropriateness; the teacher reviewed and decides the allocation.

## Related

- Knowledge: `lesson-planning`, `worksheets-and-handouts`, `assessment-design`, `rubrics-and-grading`, `curriculum-design`, `translation`, `accessibility-a11y`, `socratic-tutor`.
- Agents: `accessibility-auditor`.
