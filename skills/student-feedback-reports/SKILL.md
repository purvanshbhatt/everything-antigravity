---
name: student-feedback-reports
disable-model-invocation: true
description: >-
  Drafts report card comments, progress reports and messages to parents or
  guardians that are specific, kind and grounded in evidence: a strength, a
  growth area, a next step and how home can help, in plain language and within
  character limits. Use when a teacher needs report comments, a progress
  summary, a difficult email home, conference notes or a comment bank; names
  stay as placeholders and the teacher edits and sends.
---

# Student Feedback Reports

Write to families the way a careful teacher would speak to them: say what the
student can do, show the evidence, name the next step and make it possible to
help. Every sentence rests on something the teacher recorded, and nothing goes
out until the teacher has read and approved it.

**Ground rules.** Protect student privacy (FERPA in the US, GDPR for minors in
the EU and UK): work from pseudonymous ids and placeholders such as
`{{first_name}}`; real names are merged in locally by the teacher, and no
student names or records are sent to external services. Comments and messages
are drafts; the teacher reviews, edits, decides and sends from the school's
own system. Check each draft for accuracy against the evidence, for bias, and
for wording appropriate to the student's age and the family.

## When to use

- "Write report comments for my Year 7 science class", "progress report for a student who has improved a lot".
- An email or letter home about missing work, behaviour, attendance or a concern about progress.
- Notes for a parent-teacher conference, or a positive message home.
- Building or refreshing a comment bank that does not read like one.

## When not to use

- Feedback on a single piece of work against criteria: `rubrics-and-grading`.
- Deciding the grade itself: the teacher, with `rubrics-and-grading` or `assessment-design` for evidence.
- Safeguarding or child-protection concerns: follow the school's designated procedure at once; do not draft an email.
- Whole-school newsletters and staff notices: `internal-comms`. Full translation of a letter: `translation`.

## Workflow

1. **Set up privacy-safe inputs.** Ask the teacher for a table keyed by pseudonymous id, with evidence notes and no names (format below). The roster that maps ids to names stays in the teacher's own files. If names appear in pasted notes, stop, ask for a de-identified version, and do not repeat them.

   **Check:** The working table contains ids and evidence only: no names, contact details, health or family information.

2. **Collect the requirements.** Report type and audience, the school's style guide (person and tense, character limit, grade descriptors, phrases to avoid), the grading scale, and the languages families read.

   **Check:** You know the character limit and whether comments address the family or the student.

3. **Use the four-part frame.** Strength with evidence; one growth area described as the next thing to learn; a next step saying what the student and the teacher will do; an optional home-support line with one concrete, free action. For short limits keep the first three.

   **Check:** Each part can be traced to a cell in the evidence table.

4. **Draft from evidence only.** Write one comment per id. Where the notes are too thin to support a part, output a question for the teacher instead of filler. Vary the openings, and keep the meaning consistent for students with the same level of achievement.

   **Check:** No sentence makes a claim the evidence table does not support.

5. **Do the language pass** with the swap table: behaviours instead of character labels, criteria instead of comparisons with classmates, descriptions instead of diagnoses or predictions. Aim for short sentences and everyday words; explain any school term. Write pronoun-proof sentences (see Patterns).

   **Check:** A family member with no teaching background could say what the student should do next.

6. **Check against the grade.** The tone of the comment matches the grade or level in the table, and a serious concern does not appear for the first time in a report. Flag mismatches and first-time concerns so the teacher can contact the family first.

   **Check:** Every mismatch is listed for the teacher by id.

7. **Check for bias across the set.** Compare comments for length, for the number of evidence statements and for the kind of words used (achievement words such as "analyses" against personality words such as "quiet" or "helpful"). Report the outliers. Comparisons by student group need identity data, so the teacher runs those locally.

   **Check:** The set summary shows length range, evidence count per comment and any flagged wording.

8. **Draft messages home with care.** Use the concern-message structure below. Choose the channel: sensitive news is best given by phone or in person, with an email to confirm what was agreed. Name no other student. For families who read another language, write plain English first and mark any machine translation "to be checked by a fluent speaker or the school's translation service".

   **Check:** The first sentence states the purpose, the message contains dated observations, and it ends with a specific invitation to talk.

9. **Hand over for merge and sending.** Give the teacher the drafts keyed by id. The teacher merges names locally, for example in a spreadsheet with `=SUBSTITUTE(SUBSTITUTE(C2,"{{first_name}}",B2),"{{they}}",D2)`, re-checks character limits after the merge, edits and sends. The agent never sends messages or writes to the student information system.

   **Check:** The teacher confirmed they reviewed every comment, and no draft left the session with a real name in it.

## Patterns

### Evidence table

| id | level | strength (with evidence) | growth area (with evidence) | agreed next step | notes |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S01 | Meeting | Explained rate and light intensity using practical data | Listed sources of error without linking them to results | Evaluation checklist for each write-up | Positive call home made in October |
| S02 | Working towards | Accurate diagrams; asks precise questions | 3 of 8 homework tasks handed in | Homework club on Tuesdays offered | Family not yet contacted about homework |

### Comment example

> {{first_name}} can explain how light intensity changes the rate of photosynthesis and used data from the pondweed practical to support the conclusion. The next step is evaluating methods: in the last report, sources of error were listed but not linked to the results. Next term {{first_name}} will use a short checklist for each practical write-up, and I will give feedback on that section first. At home, asking "how do you know?" about any claim builds the same habit.

### Pronoun-proof sentences

Take pronouns from the school record, never from a guess based on a name. Build sentences that stay grammatical whichever pronoun is merged: use the name token, modal verbs and the past tense ("{{they}} can", "{{they}} will", "{{they}} explained"), and avoid "{{they}} is" or "{{they}} has", which break for singular they.

### Language swaps

| Instead of | Write | Why |
| :--- | :--- | :--- |
| "is lazy" or "lacks motivation" | "handed in 3 of 8 homework tasks this term" | Describes behaviour, not character |
| "is a pleasure to teach" | "explains reasoning clearly in discussion, for example when comparing the two sources" | Specific praise shows what to keep doing |
| "struggles with maths" | "adds fractions securely and is now working on unlike denominators" | Locates the next step |
| "weak", "low ability", "bright" | A description against the criteria | Ability labels sound fixed |
| "must try harder" | "Next step: plan each paragraph before writing; we will practise this in class" | Gives an action |
| "below the class average" | "has not yet met the expected standard for this unit" | Compare with criteria, not classmates |
| "may have ADHD" or "seems dyslexic" | "finds it hard to stay with a task for more than five minutes; I would like to talk about what helps" | Teachers describe; they do not diagnose |
| "is doing well, but..." | "is doing well, and the next step is..." | "But" cancels the praise |

### Concern message structure

```text
Subject: {{first_name}} - science homework, and a plan

Dear {{guardian_name}},

I am writing about {{first_name}}'s science homework so that we can agree a plan together.

What I have seen: 3 of the last 8 tasks were handed in (set on <dates>). In lessons
{{first_name}} takes part well, most recently when <specific example>.
Why it matters: the homework is the practice for the assessment on <date>.
What we are doing in school: <support offered>.
How you could help: <one concrete, low-effort action>.

Could we speak this week? I am free <times>, by phone or in person.

Kind regards,
<teacher name>
```

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Paste a named class list or gradebook into the session | Ids and evidence notes; the teacher merges names locally | Reports are education records |
| Generic praise ("works hard", "a pleasure") | A strength with an example | Generic comments tell families nothing and read as automated |
| List every weakness | One priority and one next step | Families act on one thing, not six |
| Invent detail to fill the frame | Ask the teacher for the missing evidence | A fabricated specific is worse than a gap |
| A report comment as the first mention of a serious concern | Flag it so the teacher contacts the family first | Reports should hold no surprises |
| Mention other students or compare siblings | Write only about this student | Privacy, and comparison does not help |
| Speculate about causes, home life or diagnoses | Describe what was observed in school | It is outside the teacher's role and may be wrong |
| Send machine translation unchecked | Review by a fluent speaker; never use the student as interpreter for sensitive news | Errors here damage trust |
| Send automatically | Teacher reads, edits and sends | The teacher's name is on the message |

## Verification checklist

- [ ] Inputs keyed by pseudonymous id; no names or sensitive personal data in the session.
- [ ] Style guide, character limit, audience and languages known.
- [ ] Every comment has a strength, a growth area and a next step, each traceable to evidence.
- [ ] Language pass done: behaviours, criteria, plain words, pronoun-proof sentences.
- [ ] Comment and grade agree; first-time concerns flagged for prior contact.
- [ ] Set-level bias check reported: length, evidence count, wording.
- [ ] Messages home state their purpose, cite dated observations and invite a conversation.
- [ ] Translations marked for human review.
- [ ] The teacher reviewed, merged names locally and sent; the agent sent nothing.

## Related

- Knowledge: `rubrics-and-grading`, `assessment-design`, `differentiated-instruction`, `translation`, `editing`, `internal-comms`.
- Agents: `technical-writer`.
