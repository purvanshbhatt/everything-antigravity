---
name: drug-information-lookup
disable-model-invocation: true
description: >-
  Shows how to check dosing, interactions, contraindications and renal or
  hepatic adjustment in named authoritative sources at the time of use:
  product labels, national formularies and interaction references, with the
  section, version and access date recorded. Never answers from memory. Use
  when a clinician, pharmacist or student asks for a dose, an interaction
  check or an adjustment. Decision support, not medical advice.
---

# Drug Information Lookup

Answer a medicines question by reading a named authoritative source now and
reporting what it says, where, and as of which version. This skill never
states a dose, interaction or contraindication from memory: with no source
open, the answer is the lookup path, not a number.

**Safety rules.**

- Decision support and education for qualified professionals and students. Not medical advice and no substitute for clinical judgment or a pharmacist's check. The prescriber owns every prescribing decision.
- Never invent or recall a dose, frequency, maximum, interaction, adjustment or citation. Every such statement comes from a named authoritative source checked at the time of use, quoted with its section and revision date. If the source cannot be reached, say so and stop.
- De-identify first. A lookup needs the medicine and a few parameters (age band, weight, renal function), never a name, record number or date of birth. Identifiable data is never sent to an external service.
- Suspected overdose, poisoning, anaphylaxis or a serious adverse reaction is an emergency: tell the user to contact emergency services or the poison centre now (in the United States, Poison Help on 1-800-222-1222). A member of the public asking about their own medicines is told to ask their pharmacist or prescriber, or to call emergency services if unwell.

## When to use

- Checking a licensed dose, route, frequency or maximum for an indication and population.
- Checking an interaction pair or a full medicine list.
- Finding contraindications, cautions, monitoring and boxed warnings.
- Finding dose adjustment in renal or hepatic impairment, pregnancy, lactation, children or older adults.
- Teaching students how to read a label or formulary entry.

## When not to use

- Trial evidence for whether a medicine works: use `medical-literature-search` and `evidence-based-medicine`.
- Writing the prescription into a note or letter: use `clinical-documentation` after the check here.
- Patient-facing medicine leaflets: use `patient-education-materials`, with the verified facts from here.
- Coding medicines in software (RxNorm, FHIR): use `healthcare-fhir`.
- Choosing which medicine to prescribe: the prescriber's decision, guided by current guidelines.

## Workflow

1. **Define the question precisely.** Record: generic name (and salt if it matters), formulation and route, indication, population (adult, child, older adult, pregnant, breastfeeding), relevant parameters (weight, renal function with the method used, hepatic status), and the jurisdiction. Confirm look-alike names letter by letter.

   **Check:** Generic name, formulation, route, indication, population and jurisdiction are written down, and the user confirmed the spelling.

2. **Choose the sources.** Follow the local formulary and guideline first when one exists. Otherwise use the regulator-approved product information for the jurisdiction, plus a national formulary or compendium the user is licensed for. Use two independent sources for high-risk questions (see the high-alert list below).

   **Check:** At least one named source is selected for each question, and the user has access to it.

3. **Open the source now and go to the right section.** Use the user's licensed tool or a public source. For United States labels, locate the current label on DailyMed:

   ```bash
   curl -s "https://dailymed.nlm.nih.gov/dailymed/services/v2/spls.json?drug_name=GENERIC_NAME"
   ```

   ```powershell
   Invoke-RestMethod "https://dailymed.nlm.nih.gov/dailymed/services/v2/spls.json?drug_name=GENERIC_NAME"
   ```

   Then read the label itself for the exact product and formulation. Send only the medicine name to any web service.

   | Question | US prescribing information | EU and UK SmPC |
   | :--- | :--- | :--- |
   | Dose and administration | Section 2 | Section 4.2 |
   | Contraindications | Section 4 | Section 4.3 |
   | Warnings and precautions | Boxed warning, section 5 | Section 4.4 |
   | Interactions | Section 7 | Section 4.5 |
   | Pregnancy and lactation | Section 8.1, 8.2 | Section 4.6 |
   | Children, older adults, renal and hepatic impairment | Section 8 subsections, and section 2 | Section 4.2, 4.4 |
   | Adverse reactions | Section 6 | Section 4.8 |
   | Overdose | Section 10 | Section 4.9 |

   **Check:** You are reading the entry for the correct product, formulation and route, and you have its revision or publication date.

4. **Extract, do not summarise from recall.** Copy the relevant statement closely, with units exactly as printed. Note: per dose or per day; weight basis (actual, ideal or adjusted); maximum dose; salt or base; titration steps; attached conditions such as "with food". If the entry does not cover the user's indication or population, report "not covered in this source"; that may mean off-label use, which needs a specialist reference and the prescriber's judgement.

   **Check:** Each extracted statement carries source name, section and date, and the units match the source character for character.

5. **For adjustments, match the method to the source.** Read which measure the source uses for renal function (creatinine clearance by a stated equation, or eGFR) and for hepatic function (often Child-Pugh class), and use the same measure. Check whether the adjustment changes dose, interval or both, and whether a loading dose is unchanged.

   **Check:** The answer states the measure the source specifies and the measure the user supplied, and flags any mismatch.

6. **For interactions, check the pair in a dedicated reference and read the mechanism.** Use an interaction reference from the table below, then confirm against section 7 or 4.5 of both products. Record severity, mechanism, the recommended action and the reference's evidence rating. Include over-the-counter medicines, herbal products and food. An empty result in one checker is not proof that no interaction exists.

   **Check:** Every pair on the list was checked, and each finding shows which reference reported it. Differences between references are reported, not averaged.

7. **Show any calculation and ask for an independent check.** Write the formula, the inputs with units, each step and the result, then round only as the source directs. State that a second person, ideally a pharmacist, must verify it before use. Compare the result with the source's stated maximum.

   **Check:** The calculation can be repeated from what is written, units cancel correctly, and the result does not exceed the stated maximum.

8. **Report in the fixed format.** Use the answer record below. If sources disagree, show both. If nothing authoritative was found, write "Not found - do not guess" and suggest the medicines information service or pharmacist.

   **Check:** No statement about dose, interaction, contraindication or adjustment appears without a source, section and date beside it.

## Reference

### Named sources by question

| Question | Sources to check (use the jurisdiction's own first) |
| :--- | :--- |
| Licensed dose, contraindications, warnings | Product label: DailyMed or Drugs@FDA (US); the electronic medicines compendium SmPC (UK); EMA product information (EU); Health Canada Drug Product Database; TGA product information (Australia) |
| Practical dosing and formulary advice | BNF and BNF for Children; AHFS Drug Information; Australian Medicines Handbook; Lexicomp; Micromedex; the WHO Model Formulary |
| Interactions | Stockley's Drug Interactions; BNF interactions; Lexicomp or Micromedex interaction tools; University of Liverpool interaction checkers |
| Renal adjustment | Product label; The Renal Drug Database or Handbook |
| Hepatic impairment and liver injury | Product label; LiverTox (US National Library of Medicine) |
| Pregnancy and lactation | Product label; LactMed; UK Teratology Information Service; MotherToBaby |
| Older adults | AGS Beers Criteria; STOPP/START criteria |
| QT prolongation | CredibleMeds lists |
| Pharmacogenomics | CPIC guidelines |
| Injectable compatibility | ASHP Injectable Drug Information; local injectable medicines guide |

Some need a subscription: use what the user's organisation licenses, never unofficial copies. openFDA can help locate a label, but it states that it must not be relied on for decisions about medical care, so read the label at its primary source.

### Answer record

```text
Question:            <dose | interaction | contraindication | adjustment> for <generic name>
Product and route:   <formulation, strength, route>
Population:          <adult/child/...>, <weight band>, <renal or hepatic measure and method>
Source 1:            <name>, <section>, revised <date>, accessed <date>
  Says:              "<close quotation with units>"
Source 2 (if used):  <name>, <section>, revised <date>, accessed <date>
  Says:              "<close quotation with units>"
Agreement:           <agree | differ: how>
Calculation:         <formula, inputs, steps, result> - requires independent check
Not covered:         <what the sources do not address>
Status:              Decision support only. Prescriber and pharmacist to verify.
```

### High-alert situations: use two sources and an independent check

- Anticoagulants, insulin, opioids, chemotherapy, concentrated electrolytes, neuromuscular blockers and other medicines on the organisation's or ISMP's high-alert list.
- Children and neonates, where doses are weight-based and tenfold errors occur.
- Narrow therapeutic index medicines.
- Unit conversions (milligrams and micrograms, units) and infusion rates.
- Modified-release versus immediate-release products, and salt versus base strengths.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| State a dose "everyone knows" | Open the source and quote it with section and date | Memory mixes indications, formulations and outdated limits |
| Answer when the source is unreachable | Give the lookup path and stop | A confident guess is worse than no answer |
| Read the first product that matches the name | Match formulation, route and strength | Modified-release and injectable doses differ |
| Treat "no interaction found" as "safe" | Report which references were checked and their limits | Coverage differs, especially for herbal and new medicines |
| Send a medicine list with the patient's name to a web checker | Send medicine names only | Privacy |
| Answer a patient's question about their own dose | Refer them to their pharmacist or prescriber | No full history, no accountability |

## Verification checklist

- [ ] Generic name, formulation, route, indication, population and jurisdiction are recorded.
- [ ] Every dose, interaction, contraindication and adjustment has a named source, section and revision date, checked in this session.
- [ ] Nothing was stated from memory; unreachable sources are reported as such.
- [ ] Units match the source exactly, and per-dose versus per-day is explicit.
- [ ] Organ-function measures match what the source specifies.
- [ ] High-risk questions used two sources and call for an independent check.
- [ ] Calculations show formula, inputs, steps and comparison with the maximum.
- [ ] No patient identifier was sent to any external service, and the answer is labelled for prescriber and pharmacist verification.

## Related

- Knowledge: `clinical-documentation`, `patient-education-materials`, `evidence-based-medicine`, `medical-literature-search`, `healthcare-fhir`.
