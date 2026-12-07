---
name: editorial-council
disable-model-invocation: true
description: >-
  Reviews a draft with separate editor subagents, each with its own brief:
  structure, line edit, facts and claims, audience fit, and legal or
  sensitivity. Their notes are merged, deduplicated and ranked into one
  prioritized edit list that the author accepts or rejects item by item before
  any text changes. Use before publishing an article, report, announcement or
  docs page that matters. Invoke with /editorial-council.
---

# Editorial Council

One editor reading for everything at once finds the easy problems and misses
the rest. This council gives each kind of problem its own reader: five editors
with separate briefs read the same draft independently and return notes in one
format. The lead agent merges those notes into a single ranked list, the
author rules on every item, and only accepted edits are applied. The author
keeps the voice and the final say.

Usage: `/editorial-council <path to draft>`, with the audience and where it will be published.

## When to use

- A draft that will be published or sent widely: article, report, launch post, newsletter, policy, README or docs page.
- The piece makes factual claims, cites numbers, or mentions real people, customers or competitors.
- The author says "tear this apart", "is this ready to publish?", "review this before it goes out".
- Earlier feedback was contradictory or shallow and needs organizing into decisions.

## When not to use

- A quick tidy of a short text: use `editing` directly.
- Removing generic machine-sounding phrasing only: use `de-slop-prose`.
- The document does not exist yet or is an outline: `/doc-co-writing`.
- Reviewing code or a diff: `/code-review`.
- Checking the analysis behind a data report rather than its writing: `analysis-reports` and `statistical-inference`.

## Workflow

1. **Take in the draft and the brief.** Read the draft with `view_file`. Record: purpose (what the reader should know or do afterwards), audience, channel, length limit, style guide, deadline, and what is fixed and must not be edited (quotations, legal wording, code). Ask at most three questions where the answer changes the review. Save a snapshot of the draft, and number its paragraphs (para 1, para 2, ...) in the copy the editors receive so notes can point at exact places.

   **Check:** Purpose, audience and channel are written in one line each, and an untouched copy of the draft exists.

2. **Seat the editors for this stage.** Use the seat table under Reference. An early draft gets Structure, Audience and Facts only, because polishing sentences that may be cut wastes effort. A near-final draft gets all five. Add a domain seat (security, medical, finance) when the subject needs a specialist reader.

   **Check:** Each seat has a one-line focus and a list of what it must leave to others.

3. **Run the independent round.** Delegate each seat to its own subagent, in parallel, with the shared brief, the numbered draft, its seat instructions and the note format. Editors are read-only: they return notes, never an edited file, and they do not see each other's notes. Cap each seat at about twelve notes so it must rank. The Facts editor lists every checkable claim with a status and may use only sources it actually opened; it never invents a citation. The Legal and sensitivity editor flags risks for a qualified human to review and does not give legal advice.

   **Check:** Every seat returned notes in the format, each with a paragraph number, a severity and a reason.

4. **Merge into one list.** Combine all notes. Merge duplicates that target the same passage and keep every seat that raised them (agreement between seats is a signal). Where two seats conflict, for example one wants a section cut and another wants it expanded, keep both as a single item marked "conflict" with each side's reason; do not resolve it silently. Rank by the priority rules under Reference: correctness and harm first, then structure, then audience, then line edits.

   **Check:** No note was dropped without being merged, every conflict is visible, and the list is ordered by priority.

5. **Put the list to the author.** Present the edit list as a table: id, priority, location, proposed change, reason, seats. Ask the author to mark each item accept, reject or modify; allow shortcuts such as "accept all P1 and P2". Recommend a ruling on conflicts but leave the choice to the author. Change nothing before the author answers.

   **Check:** Every item has an explicit ruling from the author, or is recorded as deferred.

6. **Apply accepted edits only, in order.** Apply structural changes first, then content and fact corrections, then line edits, using `replace_file_content`. Keep the author's voice: where a suggestion gave exact wording, use what the author approved; otherwise make the smallest change that fixes the issue. Record each applied item in the change log.

   **Check:** The diff against the snapshot contains only accepted or modified items, and fixed passages are unchanged.

7. **Verify the result.** Re-check every claim that was edited, and any number that appears in more than one place. Read the final text once for errors introduced by editing: broken transitions, orphaned references, repeated words, length limit. Deliver the final draft, the change log and the list of rejected items so the author can revisit them.

   **Check:** No unresolved "must-fix" remains without an explicit author decision, and the final read found no new errors.

## Reference

### Seats

| Seat | Reads for | Leaves alone |
| :--- | :--- | :--- |
| Structure | Purpose in the opening, order of ideas, missing or redundant sections, headings, length against the limit | Sentence wording |
| Line edit | Clarity, concision, active verbs, jargon, consistency of terms, grammar and punctuation | What the piece argues |
| Facts and claims | Every number, date, name, quotation and causal claim; whether the evidence shown supports the wording | Style |
| Audience | What this reader already knows, what they need defined, tone, the one action or takeaway, objections they will raise | Fact checking |
| Legal and sensitivity | Defamation risk, unlicensed quotes or images, confidential or personal data, claims about competitors, regulated claims (health, finance), inclusive language, required disclosures | Everything else |

Existing subagents can take seats where they fit: `technical-writer` for Structure or Line edit, `deep-researcher` for Facts, `compliance-auditor` for Legal and sensitivity. See `subagent-delegation` for writing briefs.

### Editor brief and note format

```markdown
You are the <Seat> editor on an editorial council. Read only for your focus: <focus>.
Leave to other editors: <list>. You cannot edit the file; return notes only.
Piece: <purpose> for <audience>, to appear in <channel>. Fixed text: <what must not change>.
Draft (paragraphs numbered para 1, para 2, ...): <text>

Return at most 12 notes, most important first, each as:
- Location: para <n> (quote up to 10 words so it can be found)
  Severity: must-fix | should-fix | consider
  Issue: <what is wrong, in one sentence>
  Change: <exact replacement text, or the specific action>
  Reason: <why this helps this reader>
Then one line: "Overall: <ready | ready after must-fixes | needs restructuring>".
```

Facts editor adds a claims table:

```markdown
| Claim (location) | Status | Source or reason |
| :--- | :--- | :--- |
| "<claim>" (para 4) | verified, unsupported, wrong or cannot verify | <source opened, or what is missing> |
```

"Cannot verify" is a valid and useful status; a guessed confirmation is not.

### Priority rules for the merged list

| Priority | Contains | Default handling |
| :--- | :--- | :--- |
| P1 | Wrong or unsupported facts, legal or privacy risks, anything that could harm a person or mislead | Author must rule before publishing |
| P2 | Structural problems: buried purpose, missing section, wrong order | Resolve before line edits |
| P3 | Audience fit: undefined terms, tone, missing takeaway | Resolve after structure |
| P4 | Line edits: clarity, concision, consistency | Batch accept is reasonable |
| Conflict | Two seats disagree | Show both; author chooses |

### Edit list and change log

```markdown
| ID | Pri | Location | Proposed change | Reason | Seats | Ruling |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| E1 | P1 | para 4 | Remove the growth figure or add its source | No source given; cannot verify | Facts | accept, reject or modify |
| E2 | Conflict | para 7-9 | Cut the history section (Structure) or keep and shorten it (Audience) | Length versus context for new readers | Structure, Audience | author's choice |

## Change log
- E1 accepted: sentence in para 4 removed.
- E2 modified by author: kept, shortened to two sentences.
Rejected: E5 (author prefers the original opening).
```

### Personal data and sensitive content

- Remove or mask personal data about private individuals unless it is necessary and the author confirms consent or another clear basis.
- Quotations from customers, employees or interviewees need permission or de-identification.
- If the draft contains secrets or credentials, stop and tell the author before sending it to any subagent; run `eag shield --file <path>` (or `node <plugin-root>/bin/eag.js shield --file <path>`) when unsure.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Ask one reviewer to check everything | One seat per concern, run independently | A single pass anchors on the first kind of problem it sees |
| Let editors rewrite the file | Notes only; edits follow the author's rulings | Rewrites erase the author's voice and hide what changed |
| Polish sentences before fixing structure | Structure, then content, then line edits | Edited paragraphs get cut |
| Hand the author five separate reports | One merged, ranked list | Sorting overlapping feedback is the work the council exists to do |
| Resolve seat conflicts quietly | Show both views and let the author choose | The trade-off is an authorial decision |
| Mark a claim verified without opening a source | Use "cannot verify" | A false confirmation is worse than an open question |
| Present legal flags as legal conclusions | Flag for qualified review | The council spots risk; it does not give legal advice |
| Apply everything by default | Apply only what the author accepted | The piece belongs to the author |

## Verification checklist

- [ ] Purpose, audience, channel and fixed text were recorded, and a snapshot of the draft was kept.
- [ ] Each seat ran as its own subagent with an independent brief and returned notes in the format.
- [ ] Every checkable claim has a status, and no source was cited that was not opened.
- [ ] Notes were merged into one ranked list with duplicates combined and conflicts shown.
- [ ] The author ruled on every item before any text changed.
- [ ] The final diff contains only accepted or modified edits, applied structure first.
- [ ] Edited claims were re-checked, and the change log and rejected items were delivered.

## Related

- Workflows: `/doc-co-writing`, `/cross-model-review`, `/research-synthesis`, `/advisor-council`, `/debate-council`, `/update-docs`.
- Knowledge: `editing`, `de-slop-prose`, `documentation-writing`, `technical-blogging`, `analysis-reports`, `subagent-delegation`, `gdpr-privacy`.
- Agents: `technical-writer`, `deep-researcher`, `compliance-auditor`.
