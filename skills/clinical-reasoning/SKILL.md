---
name: clinical-reasoning
disable-model-invocation: true
description: >-
  An educational aid for diagnostic reasoning: one-sentence problem
  representations, illness scripts, structured differentials with must-not-miss
  diagnoses, red-flag screening, Bayesian updating with likelihood ratios, and
  a cognitive-bias check. Use when a student or clinician wants to practise or
  structure thinking about a de-identified or teaching case, prepare a case
  presentation or run a diagnostic time-out. Not medical advice.
---

# Clinical Reasoning

Help a learner or clinician make their diagnostic thinking explicit so it can
be examined: what the problem is, what could explain it, what must not be
missed, and how each new finding should move the probabilities. The output is
a structured aid for discussion, never a diagnosis.

**Safety rules.**

- Education and decision support for qualified professionals and students. Not medical advice and no substitute for clinical judgment or supervision. The treating clinician owns every diagnosis and decision.
- Never invent a finding, result, prevalence, likelihood ratio, dose or citation. Reason only from the case as given; a number without a named source is not used.
- Cases are synthetic or de-identified before they are discussed, and identifiable patient data is never sent to an external service.
- Red-flag or emergency features are named first and the user is told to escalate to a senior clinician or the emergency pathway at once; teaching waits. A member of the public describing their own symptoms is told to see a clinician or call emergency services, and gets no differential.

## When to use

- Practising with a teaching case, exam vignette or de-identified case.
- Writing a problem representation or assessment paragraph for a case presentation.
- Building or stress-testing a differential, including "what else could this be?"
- Working through pre-test and post-test probability for a test, with sourced likelihood ratios.
- Running a structured diagnostic time-out or a reflection on a diagnostic error.

## When not to use

- A person asking what is wrong with them or a family member: give the safety message; do not reason about the case.
- Writing the note that records the encounter: use `clinical-documentation`.
- Choosing or dosing treatment: use `drug-information-lookup` and current guidelines.
- Appraising the study a likelihood ratio came from: use `evidence-based-medicine`.
- Open-ended tutoring by questions on any subject: use `socratic-tutor`.

## Workflow

1. **Confirm the context.** Ask whether the case is synthetic, a published teaching case or a real case that has been de-identified, and what the user's role and level are. If identifiers are present, ask the user to remove them before continuing (names, dates, record numbers, locations, rare identifying details).

   **Check:** The case type and the learner's level are stated, and the text carries no identifiers.

2. **Screen for red flags before anything else.** Read the case for features that signal a time-critical condition for that presentation: unstable vital signs, altered consciousness, a new focal neurological deficit, chest pain with ischaemic features, signs of sepsis, airway compromise, severe pain out of proportion, significant bleeding, suicidal intent, or a safeguarding concern. If any are present in a real case, say so first and advise immediate escalation through the local pathway. Then continue only as teaching.

   **Check:** Red flags are listed with the case text that shows them, or the output states "none identified in the information given", which is not the same as "none present".

3. **Write the problem representation.** One sentence with three parts: who the patient is (age band, sex, key risk factors), the time course, and the syndrome in abstract terms. Convert raw findings into semantic qualifiers: acute or chronic, constant or episodic, unilateral or bilateral, mono- or polyarticular, localised or diffuse, mild or severe. Ask the learner to write it first, then compare.

   ```text
   Template: A [age band] [sex] with [relevant background] presents with
   [tempo] [qualified key symptom or syndrome], with [key positive findings]
   and without [key negative findings].
   ```

   **Check:** The sentence uses only facts from the case, contains at least two semantic qualifiers, and would let a colleague start a differential without reading the case.

4. **Build the differential with a structure, not a list from recall.** Use at least one framework, then sort the result into three bins.

   | Framework | How it generates candidates |
   | :--- | :--- |
   | Anatomical | Every structure in the region or along the pathway that could produce the symptom |
   | Pathophysiological | Vascular, infectious, neoplastic, drugs and toxins, inflammatory or autoimmune, congenital, iatrogenic, traumatic, endocrine or metabolic |
   | Symptom-specific schema | A branching scheme for that complaint (for example pre-renal, renal, post-renal) |

   | Bin | Question |
   | :--- | :--- |
   | Most likely | What best fits the representation and local epidemiology? |
   | Must not miss | What is dangerous and treatable if found now, even when unlikely? |
   | Other plausible | What explains the findings but is less probable or less urgent? |

   **Check:** The must-not-miss bin is filled or explicitly empty with a reason. Drugs and toxins were considered as a cause.

5. **Compare illness scripts.** For the leading three to five candidates, lay out the script and set the case against it. Mark each finding as fits, against, or missing information.

   | Script element | Content |
   | :--- | :--- |
   | Who gets it | Epidemiology and predisposing conditions |
   | Why | The pathophysiological insult in a phrase |
   | How it presents | Typical tempo, symptoms, signs, basic results |
   | What discriminates | Features that separate it from its closest mimics |

   Spend most effort on discriminating features and on findings that do *not* fit the leading diagnosis. State uncertainty about script content plainly; for anything beyond core teaching knowledge, cite a source or mark it "verify in a current reference".

   **Check:** Each candidate has at least one finding for and one finding against or missing, and the case's unexplained findings are listed.

6. **Update probabilities explicitly.** Estimate pre-test probability from a named source (a validated prediction rule, a prevalence study for that setting) or state that it is the learner's qualitative estimate. Apply a likelihood ratio only if it comes from a cited source such as a systematic review of the test's accuracy.

   ```text
   pre-test odds  = p / (1 - p)
   post-test odds = pre-test odds x LR
   post-test p    = odds / (1 + odds)
   ```

   Illustrative arithmetic, not data about any real test: pre-test probability 20% is odds of 0.25. With LR+ 6, post-test odds are 1.5 and probability 60%. With LR- 0.1, odds are 0.025 and probability about 2.4%. As a bedside approximation for pre-test probabilities between about 10% and 90%, LRs of 2, 5 and 10 raise probability by roughly 15, 30 and 45 percentage points, and LRs of 0.5, 0.2 and 0.1 lower it by the same amounts.

   Then ask the threshold question: is the post-test probability below the level at which the diagnosis can be set aside, above the level at which treatment starts, or between them, where more testing is needed? The thresholds depend on the harm of missing the disease and the harm of treating it, and they belong to the clinician.

   **Check:** Every probability and LR is labelled as sourced (with the citation) or as a qualitative estimate. The arithmetic is shown.

7. **Run the bias check.** Ask the questions in the debiasing table below against the working diagnosis. Record any answer that changes the differential.

   **Check:** At least "what else could this be?", "what does not fit?" and "what is the worst case?" were answered in writing.

8. **Summarise for discussion.** Return: the problem representation, the binned differential with for and against, red flags, the next information that would discriminate best (history, examination or test, as options for the clinician to weigh), and open questions for a supervisor. Label it `Teaching aid - not a diagnosis`. Do not recommend treatment.

   **Check:** The summary contains no finding that was not in the case and no instruction addressed to a patient.

## Reference

### Cognitive biases and counter-questions

| Bias | What happens | Counter-question |
| :--- | :--- | :--- |
| Anchoring | First impression holds despite new data | "If I saw this case fresh with today's findings, what would I think?" |
| Premature closure | Search stops once one diagnosis fits | "What else could this be? Could there be two things?" |
| Availability | A recent or vivid case makes a diagnosis seem likely | "What is the actual base rate here?" |
| Confirmation | Only supporting evidence is sought | "What finding would prove me wrong, and have I looked for it?" |
| Framing and diagnostic momentum | A label from triage or a colleague is accepted | "What was the evidence for the label I inherited?" |
| Base-rate neglect | A striking feature outweighs prevalence | "How common is this in this setting?" |
| Representativeness | Atypical presentations are dismissed | "How does this present in older, immunosuppressed or pregnant patients?" |
| Search satisficing | One abnormality found, others missed | "Have I finished the systematic review of the data?" |
| Affective bias | Feelings about the patient shape the judgement | "Would I reason the same way for a different patient?" |

### Fast and slow thinking

Pattern recognition is fast and usually right for experienced clinicians with typical cases. Switch deliberately to analytic reasoning when the case is atypical, the stakes are high, the patient is not improving as expected, findings do not fit, or you are tired, rushed or interrupted.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Answer "what does this patient have?" with a diagnosis | Return a structured differential for discussion | The aid supports reasoning; it does not diagnose |
| Give a differential to a member of the public | Advise seeing a clinician or emergency services | No examination, no accountability, real risk of harm |
| Quote a likelihood ratio or prevalence from memory | Cite a source or reason qualitatively | Invented numbers give false precision |
| Add "typical" findings the case did not state | Mark them as missing information to seek | Assumed findings are fabricated data |
| List twenty diagnoses unsorted | Bin into most likely, must not miss, other | An unsorted list does not guide the next step |
| Continue a teaching discussion past a red flag in a real case | Stop and advise escalation now | Time-critical conditions come before learning |
| Ignore the finding that does not fit | List it and ask what would explain it | The outlier often points to the right diagnosis |
| Paste an identifiable case | De-identify or use a synthetic case | Privacy |

## Verification checklist

- [ ] The case is synthetic or de-identified, and the user is a learner or clinician.
- [ ] Red flags were screened first and escalation advised where relevant.
- [ ] The problem representation uses only case facts and semantic qualifiers.
- [ ] The differential came from a named framework and is binned, with must-not-miss considered.
- [ ] Each leading candidate shows findings for, against and missing.
- [ ] Every number is sourced or labelled as a qualitative estimate, with arithmetic shown.
- [ ] The bias questions were answered.
- [ ] The output is labelled as a teaching aid and contains no treatment recommendation.

## Related

- Knowledge: `evidence-based-medicine`, `clinical-documentation`, `drug-information-lookup`, `medical-literature-search`, `socratic-tutor`.
