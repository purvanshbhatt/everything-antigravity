---
name: medical-coding
disable-model-invocation: true
description: >-
  Supports ICD-10-CM, CPT and SNOMED CT coding from clinical documentation:
  abstracts only what is documented, codes to the highest supported
  specificity, applies code-set conventions, drafts compliant queries for
  gaps, and verifies every code against the current release before it is
  suggested. Use when a coder, clinician or student asks to code a note, check
  a code or find documentation gaps. Coding support, not billing or medical
  advice.
---

# Medical Coding

Suggest codes that the documentation supports and the current code set
contains. Each suggestion shows the words in the record that justify it and
the release it was checked against; a credentialed coder or the clinician
makes the final assignment.

**Safety rules.**

- Coding support and education for qualified coders, clinicians and students. Not medical, legal or billing advice and no substitute for professional judgment. The coder and the documenting clinician own the final codes and the claim.
- Never invent a diagnosis, finding, procedure, code or guideline citation. Code only what is documented, and suggest a code only after it was found in the current code set at the time of use; never from memory.
- De-identify the documentation before it is used. Identifiable patient data is never sent to an external service; code lookups send search terms only, never note text.
- If the documentation shows red-flag or emergency features that appear unaddressed, tell the user to alert the responsible clinician at once. A member of the public asking what a code on their record means for their health is told to ask their clinician.

## When to use

- Suggesting ICD-10-CM diagnosis codes, CPT or HCPCS procedure and service codes, or SNOMED CT concepts from a de-identified note.
- Checking whether an existing code is valid, current and as specific as the documentation allows.
- Finding documentation gaps and drafting a compliant, non-leading query to the clinician.
- Teaching code-set structure, conventions and sequencing.

## When not to use

- Writing or tidying the clinical note itself: use `clinical-documentation`.
- Building terminology services, value sets or FHIR `CodeableConcept` mappings: use `healthcare-fhir`.
- Payer contract terms, appeals strategy or legal questions about claims: outside this skill; refer to compliance staff.
- PHI safeguards for coding software: use `hipaa-compliance`.
- Deciding what the diagnosis is: that is the clinician's role; see `clinical-reasoning` for teaching.

## Workflow

1. **Fix the context.** Record the country and code sets in use, the setting (inpatient facility, outpatient facility, professional), the date of service or discharge, and the payer if known. The date decides which release applies. This skill describes United States use of ICD-10-CM and CPT; other countries use their own modifications and procedure systems, so confirm before proceeding.

   **Check:** Jurisdiction, setting and date of service are stated, and the applicable release of each code set is named.

2. **De-identify and read the whole record.** Confirm that names, record numbers, dates of birth, addresses and exact dates were replaced with placeholders. Read the full encounter, not only the assessment: the supporting detail (laterality, acuity, stage, cause) is often elsewhere.

   **Check:** No direct identifier remains, and every section supplied has been read.

3. **Abstract codable statements with their evidence.** List each diagnosis, sign or symptom, procedure and service that the treating clinician documented, with a quotation and its location. Do not abstract from results alone: an abnormal value is not a diagnosis until the clinician documents its significance.

   **Check:** Every item in the list has a quotation from the clinician's documentation.

4. **Look up each term in the current code set.** For ICD-10-CM, start in the Alphabetic Index, then confirm in the Tabular List and read every instructional note at the code, category and chapter level. Use a current source: the organisation's encoder, the CDC or CMS release files, or a public lookup such as the US National Library of Medicine Clinical Tables service:

   ```bash
   curl -sG "https://clinicaltables.nlm.nih.gov/api/icd10cm/v3/search" \
     --data-urlencode "sf=code,name" --data-urlencode "terms=SEARCH_TERM"
   ```

   ```powershell
   Invoke-RestMethod ("https://clinicaltables.nlm.nih.gov/api/icd10cm/v3/search?sf=code,name&terms=" + [uri]::EscapeDataString("SEARCH_TERM"))
   ```

   For CPT, use the organisation's licensed CPT source; the code set is copyrighted by the American Medical Association, so do not reproduce descriptors in bulk. For SNOMED CT, use a browser or terminology server for the edition in use and record the concept identifier and fully specified name.

   **Check:** Each candidate code was found in a named source for the applicable release, and its description was read there, not recalled.

5. **Code to the highest specificity the documentation supports.** Use all required characters, including the seventh character and placeholder `X` where the Tabular List requires them. Apply laterality, acuity, type, stage and cause when documented. If the documentation lacks a required detail, use the "unspecified" code only when that is accurate, and raise a query when the clinician is likely to know the detail.

   **Check:** No code is truncated, and no code states more than the documentation says.

6. **Apply conventions and sequencing.** Follow the instructional notes and the ICD-10-CM Official Guidelines for Coding and Reporting for the applicable year.

   | Convention | Meaning |
   | :--- | :--- |
   | Excludes1 | The two conditions are not coded together |
   | Excludes2 | Not included here; both may be coded if both are documented |
   | Code first / Use additional code | Fixed sequencing of underlying condition and manifestation |
   | Code also | Two codes may be needed; sequencing depends on the encounter |
   | "With" in the Index | A presumed link between two conditions unless the documentation says otherwise |
   | Combination code | One code captures two diagnoses or a diagnosis with a complication; do not split it |

   Uncertain diagnoses ("probable", "suspected", "rule out"): in outpatient and professional settings, code the documented signs or symptoms. For inpatient facility coding, the guidelines allow a diagnosis still uncertain at discharge to be coded as if established, with specific exceptions listed in the guidelines. Read the current section; do not rely on this summary.

   **Check:** Each sequencing decision cites the instructional note or guideline section that supports it, from the applicable year.

7. **Check procedure and service coding rules.** For CPT and HCPCS: the code describes what was documented as done; components included in a comprehensive code are not reported separately; modifiers are supported by the documentation; evaluation and management levels follow the current rules for medical decision making or time. Check the pair against the current National Correct Coding Initiative edits published by CMS, and check payer policy where relevant.

   **Check:** Each procedure or service code has documented support, and edit checks were run against the current quarter's files or the organisation's software.

8. **Draft queries for gaps and conflicts.** A compliant query gives the clinical indicators from the record, asks an open question or offers clinically supported options including "other" and "unable to determine", and never suggests a preferred answer or mentions payment.

   ```text
   Clinical indicators: <quotations with location>
   Question: Can the type and acuity of <condition> be further specified,
   based on your clinical judgment?
   Options: <clinically supported options> / other / unable to determine
   ```

   **Check:** The query quotes the record, contains no leading wording, and does not refer to reimbursement.

9. **Return a reviewable table.** One row per suggestion, then the open queries. Head the output `Coding suggestions - for review by a credentialed coder`.

   | Code | Description (from source) | Supporting documentation | Specificity or sequencing note | Verified in |
   | :--- | :--- | :--- | :--- | :--- |
   | `<code>` | `<as read>` | "`<quotation>`" (section) | `<note>` | `<source, release, date checked>` |

   **Check:** Every row has a quotation and a verification source. Suggestions that could not be verified are listed separately as unverified.

## Reference

### Code sets at a glance

| Code set | Used for | Maintained by | Update rhythm (confirm the current release) |
| :--- | :--- | :--- | :--- |
| ICD-10-CM | Diagnoses, all US settings | CDC National Center for Health Statistics | Annual, effective 1 October; a second update may take effect 1 April |
| ICD-10-PCS | US inpatient hospital procedures | CMS | Same cycle as ICD-10-CM |
| CPT | Professional and outpatient procedures and services | American Medical Association | Annual, effective 1 January, with interim releases for some sections |
| HCPCS Level II | Supplies, drugs and services not in CPT | CMS | Quarterly |
| SNOMED CT | Clinical terms in the record: findings, disorders, procedures | SNOMED International, with national editions | International and national releases on their own schedules |

SNOMED CT records clinical meaning; ICD-10-CM classifies for reporting. A published map from SNOMED CT to ICD-10-CM gives candidates, but classification rules still apply and each mapped code needs checking against the documentation.

### Authoritative guidance

- ICD-10-CM Official Guidelines for Coding and Reporting, for the applicable fiscal year.
- AHA Coding Clinic for ICD-10-CM and ICD-10-PCS advice.
- CPT codebook guidelines and CPT Assistant, through the organisation's licence.
- CMS National Correct Coding Initiative edits and policy manual.
- AHIMA and ACDIS guidance on compliant query practice.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Produce a code from memory | Find it in the current release and read its notes | Codes are added, deleted and revised every cycle |
| Code a diagnosis from a laboratory value | Code what the clinician documented; query if indicators suggest more | Coders do not diagnose |
| Code "suspected" as confirmed in an outpatient note | Code the sign or symptom | The outpatient guidelines require it |
| Choose the code that pays more | Choose the code the documentation supports | Unsupported coding is a compliance and fraud risk |
| Write "documentation supports sepsis, please confirm" | Give indicators and neutral options | Leading queries are non-compliant |
| Paste an identifiable note into a web lookup | Send search terms only | Privacy |
| Present suggestions as final | Label them for credentialed review | Accountability stays with the coder and clinician |

## Verification checklist

- [ ] Jurisdiction, setting, date of service and applicable releases are recorded.
- [ ] The documentation was de-identified, and no note text went to an external service.
- [ ] Every suggested code has a supporting quotation from the treating clinician's documentation.
- [ ] Every code was found and read in a named current source in this session.
- [ ] Codes carry all required characters and no unsupported specificity.
- [ ] Instructional notes and the applicable guideline sections were applied and cited.
- [ ] Procedure codes passed current edit checks, with modifiers supported.
- [ ] Gaps were turned into non-leading queries.
- [ ] Output is labelled as suggestions for credentialed review, with unverified items separate.

## Related

- Knowledge: `clinical-documentation`, `healthcare-fhir`, `hipaa-compliance`, `clinical-reasoning`.
- Agents: `compliance-auditor` (review of the coding workflow and audit trail).
