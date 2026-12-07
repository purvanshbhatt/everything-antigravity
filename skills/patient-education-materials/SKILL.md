---
name: patient-education-materials
disable-model-invocation: true
description: >-
  Drafts plain-language patient handouts and after-visit information for a
  clinician to approve: one clear purpose, action-first structure, a measured
  reading level, honest numbers, teach-back prompts, cultural and language
  fit, a source for every claim and a recorded sign-off. Use when a clinician
  or health educator asks for a leaflet, discharge instructions or a rewrite
  of dense medical text. Not medical advice.
---

# Patient Education Materials

Write health information that a person with limited health literacy can read
once and act on. The clinician supplies or approves the clinical content, every
claim has a source, and nothing reaches a patient until a named clinician has
signed it off.

**Safety rules.**

- Drafting support for qualified clinicians, educators and students. Not medical advice and no substitute for clinical judgment. The approving clinician owns the content and decides who receives it.
- Never invent a fact, statistic, dose, schedule or citation. Doses and medicine instructions appear only when the clinician supplies them from a named authoritative source checked at the time of use (see `drug-information-lookup`), and the handout records that source.
- Write for a condition or procedure, not for a named person. De-identify any case detail first, and never send identifiable data to an external service such as a translation or readability website.
- Every handout says when to seek urgent help. If a member of the public asks this skill about their own symptoms, tell them to see a clinician or call emergency services; do not write them a personal handout.

## When to use

- Drafting a leaflet, discharge instruction sheet, procedure preparation guide or medicine information sheet for clinician approval.
- Rewriting dense clinical text or a consent information sheet in plain language.
- Measuring and lowering the reading level of existing material.
- Adding teach-back prompts, or adapting approved material for another language or community.

## When not to use

- The clinical record itself (notes, discharge summaries, referrals): use `clinical-documentation`.
- Deciding what the right dose or interaction advice is: use `drug-information-lookup`, then bring the result here.
- Finding or appraising the evidence behind the content: use `medical-literature-search` and `evidence-based-medicine`.
- Translating the final approved text: use `translation`, with the review steps below.
- Web accessibility of a patient portal page: use `accessibility-a11y`.

## Workflow

1. **Define the audience and the one purpose.** Ask: who will read it, in what setting, in which language, and what they must *do* after reading. Write the purpose as one sentence. Limit the handout to three to five key messages; everything else is cut or moved to a second sheet.

   **Check:** The purpose sentence names an action, and the key messages fit on one line each.

2. **Collect the clinical content and its sources.** Take content from the clinician, the local guideline, or a named authoritative patient-information source they accept (for example MedlinePlus, the NHS website, CDC, WHO or a specialty society). Build a claim table: each statement, its source, the source's date, and the date accessed. A statement with no source is a question for the clinician, not a line in the draft.

   **Check:** Every clinical statement has a row in the claim table. No row says "general knowledge".

3. **Draft action-first.** Use this order unless the local template differs:

   ```text
   Title in plain words (what this is about and who it is for)
   What you need to do            - numbered steps, one action each
   When to get help               - urgent signs and who to call
   Why this matters               - two or three sentences
   Common questions               - short answers
   Who to contact                 - [CLINIC PHONE] [HOURS]
   Reviewed by [CLINICIAN ROLE] on [DATE]. Review due [DATE]. Sources: ...
   ```

   Writing rules: address the reader as "you"; active voice; one idea per sentence; aim for sentences under 20 words; everyday words ("high blood pressure" before "hypertension", and if the medical word is needed, define it once). Headings can be the reader's questions. Lists hold three to seven items. Use placeholders for phone numbers and names; the clinic fills them in.

   **Check:** The first screen or half-page tells the reader what to do. No paragraph is longer than four lines.

4. **Write the "When to get help" section with the clinician.** List the specific warning signs the clinician supplies, in plain words, split into "call emergency services now" and "call the clinic today". Use the local emergency number placeholder `[EMERGENCY NUMBER]`. Do not compose the list of warning signs from memory.

   **Check:** Each warning sign is traceable to the clinician or a source in the claim table, and the section sits on the first page.

5. **Present numbers honestly.** Give absolute numbers with a time frame and the same denominator throughout: "3 out of 100 people who take this medicine for a year". Give both sides ("97 out of 100 will not"). Avoid relative risk alone, percentages under 1 and mixed denominators. Use the numbers from the source, with their source in the claim table.

   **Check:** Every number has a denominator, a time frame and a source row.

6. **Measure readability, then fix the text.** Target a reading grade of about 6 to 8, or the organisation's own standard. Compute at least one formula on a sample of 30 or more sentences, with medical terms the reader must learn left in:

   ```text
   Flesch-Kincaid grade = 0.39 x (words / sentences) + 11.8 x (syllables / words) - 15.59
   SMOG grade           = 1.043 x sqrt(polysyllabic words x 30 / sentences) + 3.1291
   ```

   Run the calculation locally (a short script through `run_command`), not on a website, if the text contains anything sensitive. A formula counts syllables and sentence length only: a low score does not prove the text is clear, so also score it with a structured tool such as AHRQ's PEMAT (understandability and actionability) or the CDC Clear Communication Index when the organisation uses one.

   **Check:** The grade and the formula used are recorded. Sentences that pushed the score up were rewritten, not just split.

7. **Add teach-back prompts for the clinician.** On a separate clinician page, write two to four open prompts that ask the patient to explain or show the key actions in their own words, for example: "To make sure I explained this clearly, can you tell me how you will take this medicine tomorrow?" Avoid "Do you understand?". Teach-back tests the explanation, not the patient.

   **Check:** Each key message from step 1 has a matching teach-back prompt.

8. **Check cultural, language and access fit.** Review examples (food, family roles, work, faith practices, cost), images and reading direction for the intended community, ideally with someone from it. For other languages, translate from the approved plain-language master, have a qualified medical translator or bilingual clinician review it, and re-check numbers, units and medicine names. Machine translation alone is not acceptable for clinical instructions. For print: 12-point type or larger, strong contrast, left-aligned text, no blocks of capitals or italics. Offer large-print and audio routes where the service has them.

   **Check:** A named reviewer for each language version is recorded, and the numbers match the master.

9. **Obtain and record clinician sign-off.** Present the draft, the claim table, the readability score and open questions in a walkthrough artifact. The clinician approves, edits or rejects. Record the approver's role, date, version and next review date in the footer. Until then the file is headed `DRAFT - not approved for patient use`.

   **Check:** The footer shows approver role, date, version and review date. The agent has not sent the handout to any patient.

## Reference

### Plain-word swaps

| Instead of | Write |
| :--- | :--- |
| administer, utilise | give, use |
| adverse event | side effect, problem |
| contraindicated | should not be used |
| prior to, subsequent to | before, after |
| orally, topically | by mouth, on the skin |
| monitor | check, watch |
| benign, malignant | not cancer, cancer |
| twice daily | 2 times a day (say when: morning and evening) |
| negative result | the test did not find ... (say what that means) |

### Quality tools

| Tool | What it scores | Typical use |
| :--- | :--- | :--- |
| Flesch-Kincaid, SMOG | Estimated reading grade | Quick screen while drafting |
| PEMAT (AHRQ) | Understandability and actionability, as percentages | Formal review of print or audiovisual material |
| CDC Clear Communication Index | Main message, call to action, numbers, risk | Public-facing material |
| Reader testing | Whether real readers can find and act on information | Before wide release |

Take pass marks from the tool's current user guide or the organisation's policy; do not quote them from memory.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Start with anatomy and causes | Start with what to do | Readers stop early; the action must come first |
| Add a dose or schedule from memory | Use only what the clinician supplies from a named source | A wrong number in a leaflet is repeated at home |
| Write "seek help if symptoms worsen" | Name the specific signs and who to call | Vague advice delays care |
| Report "50% lower risk" | Give "2 out of 100 instead of 4 out of 100, over 5 years" | Relative figures mislead |
| Trust a readability score alone | Add a structured review or reader testing | Short words can still be unclear |
| Machine-translate and print | Translate from the master with qualified review | Dosing and negation errors are common |
| Personalise with a patient's name or history | Write for the condition; the clinician personalises in the visit | Privacy, and the agent is not treating anyone |
| Hand the draft to a patient | Wait for recorded clinician approval | Accountability sits with the clinician |

## Verification checklist

- [ ] One purpose sentence and no more than five key messages.
- [ ] Every clinical statement and number has a dated source in the claim table.
- [ ] No dose or medicine instruction appears without a clinician-supplied, named source.
- [ ] "What you need to do" and "When to get help" are on the first page.
- [ ] Numbers use absolute terms, one denominator and a time frame.
- [ ] Reading grade is measured and recorded, and meets the target.
- [ ] Teach-back prompts cover each key message.
- [ ] Language versions were reviewed by a qualified person.
- [ ] No patient-identifying detail appears in the handout or in any tool call.
- [ ] The footer records approver role, date, version and review date.

## Related

- Knowledge: `clinical-documentation`, `drug-information-lookup`, `medical-literature-search`, `evidence-based-medicine`, `translation`, `accessibility-a11y`.
- Agents: `technical-writer` (plain-language editing), `accessibility-auditor` (digital versions of the handout).
