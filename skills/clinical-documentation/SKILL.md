---
name: clinical-documentation
disable-model-invocation: true
description: >-
  Drafts SOAP notes, history and physical write-ups, discharge summaries and
  referral letters strictly from facts the clinician supplies, marks every gap
  instead of filling it, and flags conflicts and unsafe abbreviations for
  review. Use when a clinician or student asks to structure dictation, tidy a
  note, or prepare a handover or referral. Drafting support only: the
  clinician reviews, edits and signs.
---

# Clinical Documentation

Turn the clinician's own facts into a clear, structured draft. The draft holds
only what was supplied: a missing fact stays visibly missing, and the clinician
reviews, edits and signs before anything enters the record.

**Safety rules.**

- Drafting support for qualified clinicians and students. Not medical advice and no substitute for clinical judgment. The clinician owns the note and every decision in it.
- Never invent a finding, result, dose, code or citation. A fact that was not supplied is written as `[not provided]`, never as "normal".
- De-identify the input before it goes anywhere. Identifiable patient data is never sent to an external service: no web search, hosted tool or MCP server.
- Red-flag or emergency features in the source are raised to the clinician at once, before drafting continues. A member of the public describing their own symptoms is told to see a clinician or call emergency services, and no note is drafted.

## When to use

- Structuring dictation, shorthand or bullet notes into a SOAP note, H&P, discharge summary, referral letter or handover.
- Tightening an existing draft: removing duplication, ordering the problem list, making plan items actionable.
- Checking a note for internal conflicts, missing required elements and ambiguous abbreviations.
- Teaching note structure to students with synthetic or de-identified cases.

## When not to use

- Choosing diagnosis or procedure codes: use `medical-coding`.
- Confirming a dose, interaction or contraindication: use `drug-information-lookup`.
- Building or challenging a differential: use `clinical-reasoning`.
- Plain-language instructions for the patient: use `patient-education-materials`.
- Mapping notes to FHIR resources or building EHR integrations: use `healthcare-fhir`. PHI handling policy for software: use `hipaa-compliance`.

## Workflow

1. **Confirm the requester and the document.** Ask for the author's role, the care setting, the document type, the recipient and any local template. If the requester is a patient or carer asking about their own symptoms, stop and give the safety message above.

   **Check:** Document type, author role, recipient and template (or "none") are stated.

2. **De-identify the input.** Scan for direct identifiers before working on the text: names, record numbers, dates of birth, addresses, phone numbers, email addresses, exact dates, insurance or national ID numbers, and photographs. Ask the clinician to replace them with placeholders such as `[PATIENT]`, `[MRN]`, `[DOB]` and `[DATE-1]`, to give age in years (write "90 or older" above 89) and to use relative dates such as "hospital day 3". The clinician re-inserts identifiers inside the record system.

   **Check:** No direct identifier remains in the working text, and each placeholder is used consistently.

3. **Build a fact ledger.** List every supplied fact with where it came from (dictation line, pasted result, earlier note) under four headings: reported by the patient, measured or observed, assessment stated by the clinician, plan stated by the clinician. Anything you inferred is not a fact and does not go in. For a long case, put the ledger in a task list artifact so the clinician can correct it first.

   **Check:** Every ledger line traces to supplied text. Nothing was added.

4. **Screen for red flags and conflicts before drafting.** Look for supplied facts that suggest a time-critical problem the stated plan does not address (for example chest pain with ECG change, signs of sepsis or stroke, suicidal intent, a safeguarding concern), critical results, an allergy that conflicts with a listed medicine, a dose that differs between two places, and left-right or date mismatches. Report them first and ask the clinician to act through the normal escalation route. Do not resolve them yourself.

   **Check:** Flags and conflicts are listed, or the draft states "none found in the supplied text".

5. **Draft into the template.** Use the local template if one was given, otherwise the skeletons in [templates](references/templates.md).

   - Keep what the patient reports apart from what was measured or observed.
   - Write the assessment and plan only as the clinician stated them. With no assessment supplied, write `[assessment not provided]`; do not propose one in this skill.
   - Give every required element with no supplied fact the marker `[not provided]`. Never write "unremarkable", "within normal limits", "no acute distress" or "denies" unless those words were supplied.
   - Copy each medicine exactly as given: name, dose, unit, route, frequency. Flag a missing component; do not complete it.
   - Record who is responsible for each pending result and follow-up action, and by when, if supplied.

   **Check:** Every sentence in the draft maps to a ledger line, and the number of `[not provided]` markers is reported.

6. **Run the quality pass.** Compare the draft with the required elements table below. Remove copied-forward text that the clinician did not restate for this encounter. Apply the abbreviation rules. Read the draft once as the recipient: can they act on it without phoning the author?

   **Check:** Each required element is present or marked, and no item from the abbreviation table remains.

7. **Hand back for sign-off.** Return four things: the draft headed `DRAFT - not reviewed by clinician`, the gap list, the flag list from step 4, and a list of wording you changed. The clinician reviews, edits and signs in the record system. Never file the note, send the letter or message the patient yourself.

   **Check:** The clinician has confirmed review. The agent filed and sent nothing.

## Reference

### Required elements by document

| Document | Purpose | Must contain |
| :--- | :--- | :--- |
| SOAP note | Progress within an episode of care | Subjective, Objective, Assessment, Plan; date and author; changes since the last note |
| History and physical | Baseline at admission or first visit | Chief complaint, history of present illness, past medical and surgical history, medicines, allergies with reaction, family and social history, review of systems, examination, results, assessment, plan |
| Discharge summary | Safe transfer to the next clinician | Reason for admission, significant findings, procedures and treatment given, condition at discharge, medicines reconciled (started, changed, stopped, with reasons), pending results and who follows them up, follow-up arrangements, instructions given to the patient |
| Referral letter | A specific request to another service | The question being asked, urgency, relevant history and findings, results so far, treatment tried, current medicines and allergies, what the patient has been told |
| Handover | Continuity across shifts | Illness severity, patient summary, action list with owners, contingency plan, read-back by the receiver |

### Abbreviation and number rules

| Write | Not | Reason |
| :--- | :--- | :--- |
| "units" | U, IU | Read as 0, 4, cc or IV |
| "daily", "every other day" | QD, QOD | Mistaken for each other and for QID |
| 5 mg | 5.0 mg | A missed point gives a tenfold overdose |
| 0.5 mg | .5 mg | Same risk in the other direction |
| "morphine sulfate", "magnesium sulfate" | MS, MSO4, MgSO4 | Confused with one another |
| "mcg" or "micrograms", per local policy | the Greek mu symbol with g | Misread as mg |
| The full drug name | Invented or local shortenings | Look-alike names cause wrong-drug errors |

The first five rows follow the Joint Commission "Do Not Use" list. Apply the organisation's own list if it is stricter.

### Wording that keeps attribution honest

- "Patient reports ..." for history; "On examination ..." or the measured value for findings.
- "Per [source], ..." for facts carried from another document, with its date placeholder.
- "Not assessed at this visit" only when the clinician said so. Otherwise `[not provided]`.
- State uncertainty in the clinician's words. Do not harden "possible" into a diagnosis or soften a stated diagnosis.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Fill unsupplied examination fields with normal findings | Mark `[not provided]` and list the gap | A templated normal is a fabricated finding and a legal record of an exam that was not done |
| Add an assessment because the facts "obviously" point to it | Leave the marker; offer `clinical-reasoning` as a separate teaching step | The diagnosis belongs to the clinician |
| Complete a medicine line from memory | Flag the missing dose, route or frequency | Guessed doses reach patients |
| Paste the full identifiable note into a web tool | De-identify first; keep identifiers in the record system | Disclosure of patient data |
| Carry forward yesterday's text unchanged | Use only facts restated for this encounter | Copy-forward spreads stale and wrong information |
| Smooth over a conflict between two supplied facts | Report both versions and ask | The conflict may be the clinically important part |
| Send the referral or file the note | Return a draft for signature | Authorship and accountability stay with the clinician |
| Draft a note for a member of the public about themselves | Advise seeing a clinician or emergency services | This is not a diagnostic or advice service |

## Verification checklist

- [ ] The requester is a clinician or student, and the document type and recipient are known.
- [ ] No direct identifier appears in the working text or in any tool call.
- [ ] Every statement in the draft traces to a supplied fact.
- [ ] Every missing required element carries `[not provided]`, and the gaps are listed.
- [ ] Red flags and conflicts were reported before the draft, or "none found" is stated.
- [ ] Medicines appear exactly as supplied, with the abbreviation rules applied.
- [ ] Assessment and plan are the clinician's words, not the agent's.
- [ ] The output is headed as an unreviewed draft, and nothing was filed or sent.

## Related

- Knowledge: `medical-coding`, `drug-information-lookup`, `clinical-reasoning`, `patient-education-materials`, `healthcare-fhir`, `hipaa-compliance`.
- Agents: `technical-writer` (structure and clarity of non-clinical wording), `compliance-auditor` (privacy review of the workflow around the note).
