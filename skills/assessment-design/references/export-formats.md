# Export formats for question banks

Keep one source of truth (the bank records) and generate every export from it.
After any export, import into a sandbox and preview as a student.

## GIFT (Moodle)

Plain text, UTF-8, one blank line between questions. Import through the
question bank's import page and choose "GIFT format".

```text
// Lines starting with two slashes are comments.
$CATEGORY: Science7/Photosynthesis

::PHOTO-001::Which gas do plants take in for photosynthesis? {
  =Carbon dioxide #Correct. It supplies the carbon for glucose.
  ~Oxygen #Oxygen is released, not taken in.
  ~Nitrogen
  ~Hydrogen
}

::PHOTO-002::Chlorophyll absorbs mostly green light. {FALSE #It reflects green light, which is why leaves look green.}

::PHOTO-003::Photosynthesis happens in an organelle called the {=chloroplast =chloroplasts}.

::PHOTO-004::How many carbon atoms are in one glucose molecule? {#6}

// Numeric answer with a tolerance: 3.14 plus or minus 0.01.
::MATH-005::What is pi to two decimal places? {#3.14:0.01}

::PHOTO-006::Match each structure to its job. {
  =Stomata -> Gas exchange
  =Xylem -> Water transport
  =Phloem -> Sugar transport
}

::PHOTO-007::Which of these are products of photosynthesis? {
  ~%50%Glucose
  ~%50%Oxygen
  ~%-100%Carbon dioxide
}

::PHOTO-008::Explain why a plant kept in the dark loses mass. {}
```

Rules that cause most failed imports:

- `=` marks a correct answer, `~` a wrong one, `#` starts feedback for the option before it.
- `::name::` is the question title. Use the bank id so re-imports are traceable.
- The characters `~ = # { } :` must be escaped with a backslash when they appear in question or answer text, for example `2 \= 2` or `ratio 3\:1`.
- An empty `{}` makes an essay question; a `{}` in the middle of a sentence makes a fill-in-the-blank.
- Percent weights for multiple-answer questions must use values Moodle accepts and should sum to 100 across the correct options.

## Aiken (Moodle, multiple choice only)

```text
Which gas do plants take in for photosynthesis?
A. Carbon dioxide
B. Oxygen
C. Nitrogen
D. Hydrogen
ANSWER: A
```

The question is on one line, option letters are capitals followed by `.` or
`)`, and `ANSWER:` is in capitals. There is no feedback, no points and no other
item type; use GIFT when you need them.

## QTI package (Canvas and others)

QTI is an XML standard packaged as a zip with a manifest. Hand-written QTI
rarely imports cleanly, so generate it. One open-source converter for Canvas is
`text2qti`, which reads a plain text file:

```text
Quiz title: Photosynthesis check
Quiz description: Ten minutes, closed book.

1.  Which gas do plants take in for photosynthesis?
*a) Carbon dioxide
b)  Oxygen
c)  Nitrogen
d)  Hydrogen

2.  How many carbon atoms are in one glucose molecule?
*a) 6
b)  12
c)  1
```

```bash
python -m pip install text2qti
text2qti quiz.txt          # writes quiz.zip next to the source file
```

The asterisk marks the correct option. Feedback, points per question and other
question types have their own markers: read the project's README for the
current syntax instead of guessing. In Canvas, import the zip from the course
settings (import course content, content type "QTI .zip file").

Before sending a QTI file to any other LMS, check which QTI version it imports.
A package built for one version or vendor often fails silently in another:
questions import with no correct answer set, or images go missing.

## Forms CSV (Google Forms through Apps Script)

Google Forms cannot import questions from a file. Keep the questions in a Sheet
(or a CSV opened as a Sheet) and build the form with a bound script.

```csv
id,type,question,option_a,option_b,option_c,option_d,answer,points,feedback_incorrect,objective,level
PHOTO-001,mc,Which gas do plants take in for photosynthesis?,Carbon dioxide,Oxygen,Nitrogen,Hydrogen,a,1,Review the word equation for photosynthesis.,O1,recall
```

```javascript
function buildQuiz() {
  const rows = SpreadsheetApp.getActiveSheet().getDataRange().getValues();
  const head = rows.shift();
  const col = (name) => head.indexOf(name);
  const form = FormApp.create('Photosynthesis check (DRAFT)');
  form.setIsQuiz(true);
  rows.forEach((r) => {
    if (r[col('type')] !== 'mc') return;              // extend for other types as needed
    const item = form.addMultipleChoiceItem()
      .setTitle(String(r[col('question')]))
      .setPoints(Number(r[col('points')]))
      .setRequired(true);
    const answer = String(r[col('answer')]).toLowerCase();
    item.setChoices(['a', 'b', 'c', 'd']
      .filter((k) => r[col('option_' + k)] !== '')
      .map((k) => item.createChoice(String(r[col('option_' + k)]), k === answer)));
    const note = String(r[col('feedback_incorrect')]);
    if (note) item.setFeedbackForIncorrect(FormApp.createFeedback().setText(note).build());
  });
  Logger.log(form.getEditUrl());
}
```

The teacher runs the script from their own school account, reviews the form and
decides the settings that affect students: whether email addresses are
collected, when scores are released and whether answers are shown. See
`google-apps-script` for scopes, quotas and deployment.

## Paper

Render the same bank records to Markdown and build DOCX or PDF as described in
`worksheets-and-handouts`. Generate the key file in the same run as the paper.
