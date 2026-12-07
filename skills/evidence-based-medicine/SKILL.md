---
name: evidence-based-medicine
disable-model-invocation: true
description: >-
  Frames clinical questions as PICO, matches them to the right study design,
  and critically appraises randomised trials, cohort studies and meta-analyses
  for bias, then converts results into absolute risk, NNT and a GRADE
  certainty rating. Use when a clinician, student or researcher asks whether a
  paper is any good, what a trial means in practice, or how strong the
  evidence for a treatment is. Decision support, not medical advice.
---

# Evidence-Based Medicine

Appraise a study the clinician supplies and say what its result means in
absolute terms, how far it can be trusted and to whom it applies. Work only
from numbers that appear in the paper, show every calculation, and leave the
treatment decision to the clinician.

**Safety rules.**

- Decision support and education for qualified professionals and students. Not medical advice and no substitute for clinical judgment. The clinician owns every decision.
- Never invent a result, event count, confidence interval, dose or citation. If the paper does not report a number, say "not reported"; do not estimate it from memory of the trial.
- De-identify any patient detail before it is used, and never send identifiable data to an external service. Applying evidence needs only the features that matter: age band, sex, comorbidity, baseline risk.
- If the question reveals red-flag or emergency features in a real patient, tell the clinician to escalate at once. A member of the public asking about their own treatment is told to talk to their clinician or call emergency services.

## When to use

- Turning a clinical uncertainty into an answerable PICO question.
- Appraising a randomised trial, cohort or case-control study, diagnostic accuracy study, or systematic review with meta-analysis.
- Converting relative effects into absolute risk reduction, NNT or NNH for a stated baseline risk.
- Rating certainty of a body of evidence with GRADE, or preparing a journal club.

## When not to use

- Finding the papers in the first place: use `medical-literature-search`.
- A full systematic or scoping review across fields: use `literature-review`.
- Designing a new study or calculating its sample size: use `clinical-research-protocols`.
- Reasoning about one patient's differential or test thresholds: use `clinical-reasoning`.
- Checking a dose or interaction mentioned in a paper: use `drug-information-lookup`.

## Workflow

1. **Ask: write the question as PICO.** Population, Intervention (or exposure, or index test), Comparator, Outcome; add Time and Setting when they matter. Name the question type, because it fixes the best design.

   | Question type | Best primary design | Best synthesis |
   | :--- | :--- | :--- |
   | Therapy or prevention | Randomised controlled trial | Systematic review of trials |
   | Harm or aetiology | Trial if feasible; otherwise cohort or case-control | Systematic review including observational studies |
   | Diagnosis | Cross-sectional accuracy study, consecutive patients, independent reference standard | Systematic review of accuracy studies |
   | Prognosis | Inception cohort with complete follow-up | Systematic review of cohorts |

   **Check:** All four PICO parts are filled, and the outcome is one that matters to patients, not only a surrogate.

2. **Acquire: get the full paper.** Ask for the full text, the supplement, and the trial registration number. Appraising an abstract alone is not appraisal; say so if that is all you have. If you cite the paper, confirm it exists (PMID or DOI) through `medical-literature-search`.

   **Check:** You have the methods, the results tables and the registered primary outcome, or you have stated which is missing.

3. **Appraise validity with the tool that fits the design.** Judge each domain on the tool's own scale (RoB 2 uses low risk, some concerns, high risk), and quote the sentence or table that supports the judgement.

   | Design | Tool | Domains to judge |
   | :--- | :--- | :--- |
   | Randomised trial | Cochrane RoB 2 | Randomisation process and allocation concealment; deviations from intended interventions; missing outcome data; outcome measurement; selection of the reported result |
   | Non-randomised study of an intervention | ROBINS-I | Confounding; selection of participants; classification of interventions; deviations; missing data; outcome measurement; selective reporting |
   | Diagnostic accuracy | QUADAS-2 | Patient selection; index test; reference standard; flow and timing |
   | Systematic review | AMSTAR 2 or ROBIS | Registered protocol; search; duplicate selection and extraction; risk of bias of included studies; synthesis method; publication bias |

   Also check: was the analysis by intention to treat; was the primary outcome changed after registration; was the trial stopped early for benefit; who funded and analysed it.

   **Check:** Every domain has a judgement and a quoted source location. No domain is rated from the abstract.

4. **Extract the results into a 2x2 table and compute absolute effects.** Take event counts and denominators from the paper. Define `CER` as control event rate and `EER` as experimental event rate.

   ```text
   RR  = EER / CER                 RRR = 1 - RR
   ARR = CER - EER                 NNT = 1 / ARR   (round up)
   ARI = EER - CER (harms)         NNH = 1 / ARI   (round down)
   OR  = (a/b) / (c/d)             LR+ = sens / (1 - spec)    LR- = (1 - sens) / spec
   ```

   Illustrative numbers, not from any trial: CER 10%, EER 7% gives RR 0.70, RRR 30%, ARR 3 percentage points, NNT 34 over the trial's follow-up. Always state the NNT with its time frame and its confidence interval (the reciprocals of the ARR interval). If the ARR interval crosses zero, report "NNT (benefit) X to infinity to NNT (harm) Y"; never a single number.

   To apply a relative effect to a patient group with a different baseline risk: `ARR = baseline risk x RRR`. State where the baseline risk came from.

   **Check:** The recomputed RR or ARR matches the paper within rounding. If it does not, report the discrepancy; do not pick one silently.

5. **Judge precision and importance.** Read the confidence interval before the p-value: does it include both a clinically important benefit and no effect? Compare the effect with the minimal clinically important difference if one is established and cited. Treat with caution: surrogate outcomes, composite outcomes driven by the least important component, subgroup claims without a pre-specified interaction test, per-protocol analysis presented as the main result, and non-inferiority margins chosen after the fact.

   **Check:** The summary states the effect, its interval, and whether the interval excludes a trivial effect.

6. **For a meta-analysis, check the synthesis.** Was the search comprehensive and the protocol registered? Was risk of bias assessed and used? Look at heterogeneity (I-squared and the spread of point estimates), the model used, whether one large or one high-risk study drives the pooled result, and the funnel plot when there are about ten or more studies.

   **Check:** You can say whether the pooled estimate would survive removing the high-risk studies, citing the paper's sensitivity analysis or noting that none was reported.

7. **Rate certainty with GRADE, per outcome.** Start high for randomised trials and low for observational studies, then move.

   | Rate down for | Rate up for (observational) |
   | :--- | :--- |
   | Risk of bias | Large magnitude of effect |
   | Inconsistency | Dose-response gradient |
   | Indirectness (population, intervention, comparator, outcome) | Plausible confounding that would reduce the observed effect |
   | Imprecision | |
   | Publication bias | |

   Final rating: high, moderate, low or very low. Give the reason for each step down.

   **Check:** Each outcome has a rating with reasons. Certainty is rated per outcome, not per paper.

8. **Apply and report.** Write a one-page summary in an Antigravity walkthrough artifact or the chat: the question, the bottom line in absolute terms, validity judgements, certainty, applicability limits (who was excluded, setting, comparator dose, follow-up), harms, and what remains unknown. End with "The decision rests with the treating clinician and the patient."

   **Check:** A reader can find every number in the summary in the paper, by table or page.

## Reference

### Biases worth naming precisely

| Bias | Where it arises | Sign in the paper |
| :--- | :--- | :--- |
| Selection | Allocation not concealed | Baseline imbalance; envelopes; alternation |
| Performance and detection | No blinding with subjective outcomes | Open-label with clinician-assessed outcome |
| Attrition | Differential loss to follow-up | Loss greater than the event rate; complete-case analysis |
| Reporting | Outcomes chosen after seeing data | Registry outcome differs from the published one |
| Confounding by indication | Sicker patients get the treatment | Observational harm or benefit with unadjusted groups |
| Immortal time | Exposure defined after cohort entry | Treated group cannot have the event before treatment starts |
| Lead-time and length-time | Screening studies | Survival from diagnosis reported instead of mortality |
| Publication | Small positive studies published | Asymmetric funnel plot; no registry search |

### Reading heterogeneity

I-squared is a rough guide: values under about 40% may be unimportant and values over about 75% are considerable, but interpretation depends on the direction and size of effects. Check the current Cochrane Handbook for the full guidance.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Quote the relative risk reduction alone | Give ARR and NNT with baseline risk and time frame | A 30% relative reduction can mean 3 in 100 or 3 in 10,000 |
| Recall a famous trial's numbers from memory | Read them from the supplied paper | Remembered figures are often wrong or from a different analysis |
| Appraise from the abstract | Get the methods and tables, or state the limit | Abstracts over-report benefit and omit harms |
| Treat p < 0.05 as "works" | Read the interval against a clinically important difference | Significance is not importance |
| Give one GRADE rating for the paper | Rate each outcome | Certainty differs between mortality and a symptom score |
| Report an NNT when the interval crosses zero | Report the benefit-to-harm range | A single number hides that harm is possible |
| Turn the appraisal into a prescription | State applicability and hand the decision back | The clinician and patient decide |
| Paste identifiable patient notes to "apply" the evidence | Use de-identified features and baseline risk | Privacy, and the extra detail adds nothing |

## Verification checklist

- [ ] The question is written as PICO with a patient-important outcome.
- [ ] The full text was used, or the limitation is stated.
- [ ] Each risk-of-bias domain has a judgement and a quoted location.
- [ ] Every number is traceable to the paper; nothing came from memory.
- [ ] Absolute effects, NNT or NNH, time frame and intervals are reported, with the calculation shown.
- [ ] Certainty is rated per outcome with reasons for each step.
- [ ] Applicability limits and harms are stated.
- [ ] Any cited paper was confirmed to exist.
- [ ] The summary leaves the decision with the clinician.

## Related

- Knowledge: `medical-literature-search`, `clinical-research-protocols`, `clinical-reasoning`, `drug-information-lookup`, `literature-review`.
- Workflows: `/research-synthesis` for questions that span many sources.
- Agents: `deep-researcher` (locating full texts and registrations), `data-analyst` (recomputing effect sizes from extracted tables).
