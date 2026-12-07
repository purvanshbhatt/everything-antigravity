# Note skeletons

Use the organisation's template when one exists. Otherwise copy a skeleton and
replace each bracketed marker with a supplied fact. A marker with no supplied
fact stays as `[not provided]`. Do not delete a heading to hide a gap.

All examples use placeholders. Never put a real identifier in a skeleton.

## SOAP note

```text
DRAFT - not reviewed by clinician

Patient: [PATIENT]   Record: [MRN]   Date: [DATE-1]   Author: [ROLE]

S - Subjective
  Reason for contact: [not provided]
  History since last review (patient's account): [not provided]
  Symptoms asked about and reported absent: [not provided]
  Medicines taken as reported, adherence, side effects: [not provided]

O - Objective
  Vital signs (value, unit, time): [not provided]
  Examination findings: [not provided]
  Results (test, value, unit, reference range if supplied, date): [not provided]

A - Assessment (clinician's words)
  1. [assessment not provided]

P - Plan (clinician's words, one line per problem)
  1. [not provided]
  Pending results and owner: [not provided]
  Follow-up and safety-net advice given: [not provided]
```

## History and physical

```text
DRAFT - not reviewed by clinician

Chief complaint (patient's words): [not provided]
History of present illness: onset, course, character, severity, modifying
  factors, associated symptoms, relevant negatives as reported: [not provided]
Past medical history: [not provided]
Past surgical history: [not provided]
Medicines (name, dose, unit, route, frequency, source of list): [not provided]
Allergies and reaction: [not provided]
Family history: [not provided]
Social history: [not provided]
Review of systems (only systems the clinician reviewed): [not provided]
Examination (only systems the clinician examined): [not provided]
Results: [not provided]
Assessment (clinician's words): [assessment not provided]
Plan by problem (clinician's words): [not provided]
```

## Discharge summary

```text
DRAFT - not reviewed by clinician

Admitted: [DATE-1]   Discharged: [DATE-2]   Discharging clinician: [ROLE]
Reason for admission: [not provided]
Diagnoses at discharge (clinician's words): [not provided]
Significant findings and results: [not provided]
Procedures and treatment given: [not provided]
Hospital course in brief, by problem: [not provided]
Condition at discharge: [not provided]

Medicines
  Started (with reason): [not provided]
  Changed (old and new, with reason): [not provided]
  Stopped (with reason): [not provided]
  Continued unchanged: [not provided]

Results pending at discharge and who will act on them: [not provided]
Follow-up (service, timeframe, who books it): [not provided]
Requests to the receiving clinician: [not provided]
Information and instructions given to the patient: [not provided]
```

## Referral letter

```text
DRAFT - not reviewed by clinician

To: [SERVICE]   From: [ROLE]   Date: [DATE-1]   Urgency: [not provided]

Question for the receiving service: [not provided]
Relevant history: [not provided]
Examination findings: [not provided]
Results so far (with dates): [not provided]
Treatment tried and response: [not provided]
Current medicines and allergies: [not provided]
Relevant social circumstances, communication or access needs: [not provided]
What the patient has been told and expects: [not provided]
```

## Handover

```text
Illness severity (stable, watch, unstable - as stated): [not provided]
Patient summary: [not provided]
Action list with owner and time: [not provided]
Contingency plan (if X happens, do Y - as stated): [not provided]
Receiver read-back completed: [not provided]
```

## Gap and flag report (always returned with the draft)

```text
Gaps: <number> elements marked [not provided]
  - <element>: <what is needed>
Flags raised before drafting:
  - <red flag or conflict, quoting the supplied text>
Wording changed from the source:
  - <original> -> <draft> (<reason>)
```
