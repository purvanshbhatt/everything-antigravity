---
name: clinical-research-protocols
disable-model-invocation: true
description: >-
  Structures clinical research protocols: matching design to question, primary
  endpoints and estimands, bias control, sample size with stated assumptions,
  analysis plans, ethics review, prospective registration, and reporting to
  CONSORT, STROBE, PRISMA and SPIRIT. Use when a researcher, clinician or
  student is planning a trial, cohort study or systematic review, or checking
  a draft against a reporting guideline. Not medical or regulatory advice.
---

# Clinical Research Protocols

Help a research team write a protocol that answers its question, protects
participants and can be reported completely. Every assumption carries its
source, and nothing starts before ethics approval and registration.

**Safety rules.**

- Planning support and education for qualified researchers, clinicians and students. Not medical, statistical or regulatory advice and no substitute for the investigator's judgment, a statistician or the ethics committee. The principal investigator owns every decision.
- Never invent pilot data, effect sizes, event rates, doses, results or citations. Each planning assumption cites a real source or is labelled as the team's assumption. Intervention doses come from a named authoritative source checked at the time of use (see `drug-information-lookup`).
- Participant data is de-identified before it is used here, and identifiable data is never sent to an external service.
- A possible serious adverse event or safety signal in study material is escalated to the principal investigator and sponsor at once, under the protocol's reporting timelines. A member of the public asking about their own symptoms or whether to join a trial is told to speak to their clinician, or emergency services if unwell.

## When to use

- Choosing a study design for a clinical question and drafting the protocol outline.
- Defining primary and secondary endpoints, estimands and the analysis population.
- Estimating sample size and stating the assumptions behind it.
- Preparing for ethics review and trial or review registration.
- Checking a protocol or manuscript against SPIRIT, CONSORT, STROBE or PRISMA.

## When not to use

- Searching for the evidence that justifies the study: use `medical-literature-search`.
- Appraising a published study: use `evidence-based-medicine`.
- Running the screening and synthesis of a review: use `literature-review`.
- Writing the funding application: use `grant-writing`.
- Data protection design for the study database: use `hipaa-compliance` or `gdpr-privacy`.

## Workflow

1. **State the question and pick the design.** Write the question as PICO with a time frame and choose the least biased feasible design.

   | Question | Preferred design | Protocol guideline | Reporting guideline |
   | :--- | :--- | :--- | :--- |
   | Does an intervention work? | Randomised controlled trial (parallel, cluster, crossover, factorial, non-inferiority) | SPIRIT | CONSORT and its extension for that design |
   | Is an exposure linked to an outcome, or how common is it? | Cohort, case-control or cross-sectional | Dated protocol and analysis plan | STROBE |
   | How accurate is a test? | Diagnostic accuracy study | As above | STARD |
   | What does all the evidence show? | Systematic review with or without meta-analysis | PRISMA-P | PRISMA |

   Download the current checklist from the EQUATOR Network (`https://www.equator-network.org`). Versions change (CONSORT and SPIRIT were updated in 2025), so never work from a remembered item list.

   **Check:** The question, the design and why a stronger design is not feasible are written down, and the checklist file is in the project.

2. **Define participants, intervention and comparator so someone else could repeat them.** Inclusion and exclusion criteria with reasons; recruitment setting; the intervention in enough detail to replicate (what, who delivers it, how, where, when and how much); and a comparator that reflects current care.

   **Check:** Every criterion has a reason, and the intervention description needs no phone call to the authors.

3. **Fix the primary endpoint and the estimand.** One primary outcome that matters to patients, with its measurement method, time point and metric. Then state the estimand: population, treatment conditions compared, the variable, how intercurrent events (stopping treatment, rescue medication, death) are handled, and the summary measure. Name the safety outcomes, check the COMET database for a core outcome set, and justify any surrogate.

   **Check:** The primary outcome fits in one sentence with a time point, and the sample size, the analysis and the registry entry all name the same one.

4. **Design out bias.** For trials: a computer-generated allocation sequence concealed from recruiters (central or web-based), stratification on a few strong prognostic factors only, and blinding of participants, clinicians and outcome assessors, or at least of outcome assessment. For observational studies: define time zero, eligibility and exposure as in the trial you would have run; list confounders before seeing outcome data, ideally from a causal diagram; plan for missing data, immortal time and selection bias.

   **Check:** The protocol names who generates the sequence, who enrols and who assesses outcomes, as separate roles; or, for observational work, lists each confounder with its reason.

5. **Estimate the sample size with every input visible.** Inputs: type I error, power, the smallest effect worth detecting and the outcome variability or control-group event rate (each with its source), allocation ratio, expected loss to follow-up, and any clustering or multiplicity.

   ```text
   Two means (per group):        n = 2 x (z_alpha/2 + z_beta)^2 x SD^2 / difference^2
   Two proportions (per group):  n = (z_alpha/2 + z_beta)^2 x [p1(1 - p1) + p2(1 - p2)] / (p1 - p2)^2
   With 5% two-sided alpha and 80% power, (z_alpha/2 + z_beta)^2 is about 7.85.
   Inflate for attrition:        n / (1 - expected dropout)
   Cluster design effect:        1 + (cluster size - 1) x ICC
   ```

   Illustrative inputs, not from any study: control risk 10%, intervention risk 7%, 5% two-sided alpha and 80% power give about 1,353 per group, or 1,504 after 10% dropout. A standardised difference of 0.5 between two means gives about 63 per group. Confirm with validated software, which may differ by a few participants:

   ```bash
   Rscript -e "power.prop.test(p1 = 0.10, p2 = 0.07, power = 0.80, sig.level = 0.05)"
   Rscript -e "power.t.test(delta = 0.5, sd = 1, power = 0.80, sig.level = 0.05)"
   ```

   Non-inferiority, time-to-event, repeated-measures and adaptive designs need their own methods and a statistician.

   **Check:** Each input has a citation or the label "team assumption", the calculation is reproducible from the protocol text, and a statistician is named as reviewer.

6. **Write the analysis plan before any data are seen.** Analysis populations (intention to treat by default for superiority trials), the primary-outcome model with pre-specified covariates, missing-data handling, a few pre-specified subgroups with interaction tests, multiplicity control, interim analyses with stopping rules, and sensitivity analyses. Date and version the plan.

   **Check:** Two analysts would write the same code from the plan, and it is dated before unblinding or data access.

7. **Prepare ethics and governance.** Cover: scientific justification and equipoise; risks and how they are minimised; the consent process and a plain-language information sheet (see `patient-education-materials`); protection of participants who cannot consent; privacy, de-identification and retention; adverse event definitions and reporting timelines; an independent data monitoring committee when risk or size warrants; funding and conflicts of interest. Follow the Declaration of Helsinki, ICH Good Clinical Practice and local law. The ethics committee or review board decides; this skill only prepares the submission.

   **Check:** No participant contact, screening or data access is planned before written approval, and the approval reference will be recorded in the protocol.

8. **Register before the first participant.** Trials: ClinicalTrials.gov, ISRCTN or another WHO primary registry, at or before first enrolment, as the ICMJE requires. Systematic reviews: PROSPERO or a public protocol repository before screening starts. Registry and protocol must agree on primary outcome, time point and sample size. Check the registry's current results-reporting rules.

   **Check:** The registration number is in the protocol, and the registry entry and protocol agree on the primary outcome.

9. **Assemble and version the protocol.** Work through the SPIRIT (or PRISMA-P) checklist item by item, record the page for each, and log amendments with date, change and reason. Keep the checklist in a task list artifact so reviewers see what is missing.

   **Check:** Every checklist item has a page number or "not applicable" with a reason.

10. **Plan the report now.** Create the empty flow diagram (CONSORT: enrolled, allocated, followed up, analysed; PRISMA: identified, screened, included) and shell tables. Plan to report every pre-specified outcome, protocol deviations with reasons, harms, and absolute as well as relative effects with confidence intervals.

    **Check:** Shell tables exist for every pre-specified outcome.

## Reference

- [Reporting guideline finder and endpoint choices](references/reporting-guidelines.md): the checklist for each study type, its extensions, and how to choose between clinical and surrogate, single and composite outcomes.
- Read at source, in the current version: the Declaration of Helsinki; ICH E6 (Good Clinical Practice) and E9 with its estimands addendum; the Cochrane Handbook; local research law and the ethics committee's guidance.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Pick the sample size from the budget, then find an effect size that fits | Start from the smallest important effect and report the power actually achievable | Retro-fitted assumptions give underpowered studies |
| Invent a control event rate or cite a paper not read | Cite the source table, or label a team assumption | Fabricated inputs invalidate the design |
| Register after enrolment has begun | Register before the first participant | Retrospective registration blocks publication and hides outcome switching |
| Recruit or review records while approval is pending | Wait for written approval | Unapproved research harms participants and is unpublishable |
| Share an identifiable dataset to "check the numbers" | Use de-identified or simulated data | Privacy and ethics approval terms |

## Verification checklist

- [ ] Question, design and justification are stated; eligibility, intervention and comparator are replicable.
- [ ] There is one primary outcome with time point and estimand, identical across protocol, sample size and registry.
- [ ] Randomisation, concealment and blinding (or confounding control) are specified.
- [ ] Every sample size input is sourced or labelled, the calculation is reproducible, and a statistician reviewed it.
- [ ] The analysis plan is dated before data access.
- [ ] Ethics approval is required before any participant contact, and safety reporting is defined.
- [ ] Registration precedes enrolment or screening.
- [ ] Every item of the current reporting checklist has a page number or a reason.
- [ ] No identifiable participant data and no invented figure appears anywhere.

## Related

- Knowledge: `evidence-based-medicine`, `medical-literature-search`, `patient-education-materials`, `drug-information-lookup`, `literature-review`, `grant-writing`, `hipaa-compliance`, `gdpr-privacy`.
- Agents: `data-analyst` (sample size checks), `deep-researcher` (sources for assumptions), `compliance-auditor` (data protection).
