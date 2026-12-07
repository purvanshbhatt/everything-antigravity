---
name: legal-research-memo
disable-model-invocation: true
description: >-
  Researches a legal question and writes an objective memo: question presented,
  brief answer, facts, IRAC or CREAC discussion and a verified authority table.
  Works from primary sources for the stated jurisdiction and date and checks
  that every case, statute and regulation exists, says what is claimed and is
  still good law. Use for research memos, case-law questions, moot problems
  and coursework. Not legal advice.
---

# Legal Research Memo

Answer a legal question the way a careful junior lawyer would: frame the issue,
find the governing rule in primary sources, apply it to the facts, and say how
confident the answer is and why. The memo is only as good as its authorities,
so every one is read at source and logged before it is cited.

**Ground rules.**

- **Not legal advice.** This is research support for a lawyer, student or founder preparing to brief one. Always ask for the jurisdiction and the as-of date (and the date of the events, if different). A licensed lawyer reviews anything that will be relied on.
- **Never invent authority.** No case, statute, regulation, rule, quotation or citation appears in the memo unless its full text was read at a primary or official source in this session. A remembered or suggested authority is a lead, not a source; if it cannot be read it is marked `unverified` or removed.
- **Confidential by default.** Client facts and documents may be privileged. Do not put names or identifying facts into public search engines or external services without the user's consent; search on the legal concepts instead.

## When to use

- "Research whether ...", "write a memo on ...", "what is the test for ... in <jurisdiction>?"
- Predictive office memos, research notes for a supervising lawyer, moot and coursework problems.
- Updating an older memo: checking whether its authorities are still good law.
- Building the authority table behind an advice note or a brief.

## When not to use

- Formatting citations or building a table of authorities: `legal-citations`.
- Summarizing one contract, filing or judgment: `legal-document-summary`.
- Academic literature surveys with screening and synthesis: `literature-review`.
- Chronologies, privilege logs and deposition outlines: `litigation-support`.
- A request to decide what the user should do: the memo sets out the law and the options; the decision belongs to the user and their lawyer.

## Workflow

1. **Intake.** Record the jurisdiction and forum (country, state, court or tribunal), the as-of date, the date of the relevant events, the audience, the purpose (objective memo or persuasive draft), the facts sorted into known, assumed and missing, and which research databases the user can reach.

   **Check:** The header shows jurisdiction, as-of date and events date, and the missing facts are listed.

2. **Frame the question presented.** One sentence per issue: "Under <governing law>, does/is/can <legal question> when <legally significant facts>?" Split a compound question into issues and each issue into the elements or factors of its test. Confirm the framing with the user before researching.

   **Check:** Each issue can be answered yes, no or probably, and names the facts it turns on.

3. **Plan the search.** Orient with a secondary source (treatise, practice guide, law commission report, law review) to learn the vocabulary and the leading authorities. Then go to primary law in order of weight: constitution or treaty, statute, regulation, binding decisions of the highest court, then lower binding courts, then persuasive authority. Record search terms and synonyms in a research log.

   **Check:** The plan lists the sources to search, in order, and what counts as binding in this forum.

4. **Find and read the primary sources.** Use the sources table below or the user's subscription database. For legislation, read the version in force on the events date as well as the current one, and note commencement dates and amendments. For cases, read the whole decision, not the headnote, syllabus or a search snippet. A bounded search may be delegated to the `deep-researcher` subagent with instructions to return links and exact passages, not conclusions; every returned source is still read here.

   **Check:** Each authority has a row in the authority log with the place it was read and the date accessed.

5. **Verify every authority.** Fill the remaining log columns:

   - *Exists and matches:* party names, court, date and citation agree with the source.
   - *Says it:* the pinpoint passage supports the proposition, in the majority's reasoning, not a dissent or a party's argument.
   - *Weight:* binding or persuasive; holding or obiter.
   - *Still good law:* run a citator (KeyCite, Shepard's, or the free "cited by" and note-up tools on CourtListener, CanLII or AustLII) for reversal, overruling or amendment. Free tools do not reliably flag negative treatment, so record "citator: partial" when that is all that was available.

   **Check:** Every log row has a status of `verified`, `secondary only`, `unverified` or `not found`. Rows marked `not found` are deleted from the memo.

6. **Write the discussion.** Use CREAC per issue for a memo, IRAC for exam-style answers (see Patterns). State the rule in the source's terms, explain it through the leading authorities, apply it to the facts element by element, then address the strongest counter-argument and any contrary authority. Use calibrated words ("likely", "probably", "unsettled") and say what drives the uncertainty.

   **Check:** Every statement of law carries a citation with a pinpoint, and every application sentence refers to a fact from the facts section.

7. **Check quotations and pinpoints.** Compare each quotation with the source character by character, mark alterations with brackets and ellipses, and confirm every pinpoint page or paragraph.

   **Check:** A second pass finds no quotation or pinpoint that differs from the source.

8. **Deliver the memo** in the format below, with the authority table, the research log and a "Limits of this research" section (databases not available, citator coverage, facts assumed, issues not researched). Flag unverified items at the top, not in a footnote.

   **Check:** The memo opens with the not-legal-advice line, the jurisdiction and the as-of date, and no `unverified` authority supports a conclusion without saying so in the text.

## Patterns

### IRAC or CREAC

| Form | Order | Use for |
| :--- | :--- | :--- |
| IRAC | Issue, Rule, Application, Conclusion | Exam answers and short single-issue notes |
| CREAC | Conclusion, Rule, Explanation of the rule through authorities, Application, Conclusion | Office memos and briefs, where the reader wants the answer first |

### Authority log

```markdown
| # | Authority | Read at (source, date) | Pinpoint | Proposition, in own words | Weight | Good-law check | Status |
| 1 | <case name, citation> | <official court site>, 2026-03-02 | [45]-[48] | <one sentence> | Binding; holding | Citator: full, no negative treatment | verified |
| 2 | <statute, section> | <official legislation site>, 2026-03-02 | s 12(3) | <one sentence> | Binding | In force on events date; amended later | verified |
| 3 | <case named in a treatise> | not yet read | | | | | unverified |
```

### Where to read primary law free of charge

| Jurisdiction | Legislation | Case law |
| :--- | :--- | :--- |
| US federal | uscode.house.gov, govinfo.gov; ecfr.gov for current regulations (a convenience edition, not the official one) | supremecourt.gov, court websites, CourtListener |
| US states | State legislature and agency sites | State court sites, CourtListener |
| United Kingdom | legislation.gov.uk (read the banner on outstanding changes) | caselaw.nationalarchives.gov.uk, BAILII, supremecourt.uk |
| European Union | EUR-Lex (the Official Journal text is authentic; consolidated versions are for reference) | curia.europa.eu, EUR-Lex |
| Canada | laws-lois.justice.gc.ca, provincial sites | CanLII, court websites |
| Australia | legislation.gov.au, state registers | AustLII, court websites |
| India | indiacode.nic.in | Supreme Court and eCourts judgment portals |

For any other jurisdiction, ask the user which official gazette and court
sites to use. Do not substitute a blog, a news report or an encyclopedia.

### Memo format

```markdown
MEMORANDUM (draft research; not legal advice)
To / From / Date / Re
Jurisdiction and forum · As-of date · Events date

Question(s) presented
Brief answer(s)        <answer in one or two sentences, with the confidence word and the reason>
Facts                  <known · assumed · missing>
Discussion             <one CREAC block per issue, counter-arguments included>
Conclusion and next steps
Limits of this research
Authority table        <from the log, with status>
Research log           <sources searched, terms, dates>
```

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Cite a case because it "sounds right" | Read the full text at source, then log it | Recalled citations are often wrong or non-existent, and courts have sanctioned filings that contained them |
| Rely on a headnote, syllabus or snippet | Read the reasoning and find the pinpoint | Summaries are not the holding and are sometimes wrong |
| Quote a case from another case or a textbook | Check the original, or cite it as quoted | Secondary quotations drop context and qualifiers |
| Apply today's statute to past events | Read the version in force on the events date | Amendments and commencement dates change the answer |
| Present only the helpful authorities | Include contrary authority and distinguish it | An objective memo that hides the weak points misleads the reader |
| Write "the law is clear" | Use calibrated words and give the reason | Certainty is rarely warranted and hides the risk |
| Borrow the answer from another jurisdiction | Mark it persuasive and say so | Similar wording does not mean the same law |
| Paste client facts into a public search tool | Search on the legal concepts | Confidentiality and privilege |

## Verification checklist

- [ ] Jurisdiction, forum, as-of date and events date are stated at the top.
- [ ] Each question presented names the governing law and the decisive facts.
- [ ] Every authority was read at a primary or official source and has a log row.
- [ ] Each cited proposition has a confirmed pinpoint in the court's own reasoning.
- [ ] Good-law status is recorded with the tool used and its coverage.
- [ ] Quotations match the source exactly.
- [ ] Contrary authority and counter-arguments are addressed.
- [ ] `unverified` and `secondary only` items are flagged where they are used.
- [ ] Limits of the research are stated, and the memo says a licensed lawyer must review it.
- [ ] No client-identifying information was sent to an external service without consent.

## Related

- Knowledge: `legal-citations`, `legal-document-summary`, `litigation-support`, `literature-review`, `research-synthesis`, `recency-research`, `editing`.
- Agents: `deep-researcher` (bounded source gathering that returns links and exact passages).
