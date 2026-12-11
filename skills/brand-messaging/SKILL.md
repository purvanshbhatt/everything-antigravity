---
name: brand-messaging
disable-model-invocation: true
description: >-
  Builds a brand messaging document from settled positioning: positioning
  statement, value propositions, a proof-point inventory with sources, tagline
  options, a message hierarchy per audience and boilerplate in three lengths.
  Use when the user asks for a messaging framework, message house, value
  props, a tagline, an "about us" paragraph or company boilerplate. Claims
  come only from supplied evidence; the owner approves what is published.
---

# Brand Messaging

Messaging is the small set of sentences everyone in the company is supposed to say the same way. This skill turns a positioning decision and a pile of evidence into one document: what we claim, who we say it to, in what order, and what proves it. Copy for pages, decks and ads is then written from that document, not from memory.

**Ground rules.**

- Every claim needs proof the owner supplied. Never invent figures, customers, testimonials, awards or quotes; a missing proof is written as `[PROOF NEEDED: ...]` and the claim stays out of anything published.
- Customer names, logos and quotes are used only with the customer's permission on record.
- Taglines and phrasing are the brand's own. Do not echo another brand's slogan, name or distinctive phrasing, and treat any tagline search as a first pass, not legal clearance.
- Comparative and superlative claims ("faster than X", "the only", "number one") are flagged for the owner's legal review before use.
- The agent prepares the document. The owner approves it and publishes.

## When to use

- "Write our messaging framework", "we need value props", "give me tagline options", "write the boilerplate for the press release".
- Website, sales deck and social bios each describe the company differently.
- A launch, a new audience or a new product line needs its messages mapped before copy is written.
- Sales, support and marketing need one page they can all quote.

## When not to use

- Nobody has decided who the product is for or what it replaces: run `brand-discovery` first.
- The messages are settled and the task is the page, email or ad itself: `copywriting`.
- How the words should sound: `voice-matching` for a measured profile, `brand-guidelines` for the published summary.
- Naming a company or product: `brand-naming`.
- Researching competitors' claims: `competitive-analysis`.

## Workflow

1. **Collect the inputs and build the proof inventory first.** Find the brand brief and existing copy (`find_by_name` for `*brief*`, `README*`, landing-page sources; `grep_search` for the current tagline). Ask the owner for metrics, case studies, reviews, certifications and customer quotes. Log each item in the inventory table below with its source, date and permission status.

   **Check:** The inventory exists before any claim is written, and every row has a source. If positioning is undecided, stop and route to `brand-discovery`.

2. **Write the positioning statement.** One internal sentence using the template below. Run the substitution test: replace the brand with its nearest alternative; if the sentence is still true, it is a category description, not a position, so sharpen the differentiator or the audience.

   **Check:** The statement fails the substitution test for every alternative listed in the brief.

3. **Write three value propositions.** For each: the audience's outcome, the capability that produces it, and the proof. Climb from feature to outcome by asking "so what?" until the answer is something the audience would say in their own words. Three is the limit; a fourth means two overlap.

   **Check:** Each proposition cites an inventory row. One with no proof is labelled unproven and held back.

4. **Attach proof points.** Two or three per proposition, strongest first, mixing types (table below). Quote figures exactly with their date and conditions ("median of 40 accounts, Q3"), never rounded up. Mark each as cleared for external use, internal only, or awaiting permission.

   **Check:** No figure appears without source and date; no customer is named without permission on record.

5. **Generate tagline options.** Produce twelve to twenty candidates spread across the types below, then cut to three to five. For each survivor give the rationale, the proposition it carries and the risk. Search the exact phrase in quotes on the web and in the trademark registers of the launch markets, and record what turned up. This is a first pass; counsel clears the final choice.

   **Check:** Each shortlisted line is under about eight words, survives being read aloud, makes sense without the logo beside it, and has its search result logged.

6. **Map the message hierarchy per audience.** One row per audience (buyer, user, partner, investor, press, candidate, as relevant): what they care about, the lead message, the order of the propositions, the proof they trust, their main objection with the answer, and the next step asked of them. The propositions stay the same; order and proof change.

   **Check:** Every audience leads with one message, and no row introduces a claim missing from steps 3 and 4.

7. **Write the boilerplate in three lengths.** About 25, 50 and 100 words, third person, present tense, factual. Each shorter version is a strict subset in meaning of the longer one. Include what the company does, for whom and one proven differentiator; at 100 words add verified facts such as founding year, location or scale. Count the words:

   ```bash
   node -e "console.log(require('fs').readFileSync(process.argv[1],'utf8').trim().split(/\s+/).length)" boilerplate-50.txt
   ```

   **Check:** Counts are within ten percent of target, no superlatives remain, and every fact traces to the inventory.

8. **Assemble, test and hand over.** Build the document from the template below as an Antigravity artifact. Ask the owner to test the lead message on two or three real members of the audience: show it for five seconds, then ask what the company does and for whom. Record their words. Revise, then get explicit approval and stamp a version.

   **Check:** The owner approved the version; unproven claims and pending permissions are listed with an owner and a date.

## Patterns

### Positioning statement

```text
For <specific audience> who <situation or need>, <brand> is the <category>
that <primary outcome>, because <differentiator backed by proof>.
Unlike <main alternative>, <brand> <the difference that matters to them>.
```

### Proof inventory

| ID | Proof | Type | Source and date | Permission | Supports |
| :--- | :--- | :--- | :--- | :--- | :--- |
| P1 | `<exact figure and conditions>` | Metric | `<report or dashboard, date>` | Internal data, cleared | VP1 |
| P2 | `<customer quote, verbatim>` | Customer evidence | `<email or call, date>` | Awaiting written consent | VP2 |

| Proof type | Examples | Rule |
| :--- | :--- | :--- |
| Metric | Measured result, benchmark, usage number | State method, sample and date |
| Customer evidence | Named case, quote, review | Written permission; quote verbatim |
| Third party | Certification, audit, award, press, analyst mention | Link to the issuing source |
| Demonstration | Live demo, free trial, public sample, open source | The audience can verify it themselves |
| Commitment | Guarantee, service level, refund policy | Must match the actual terms |
| Credentials | Team experience, years operating, partnerships | Verifiable facts only |

### Value proposition

```text
VP<n>: <audience> can <outcome in their words>
How: <capability, one line>
Proof: <P-ids>
Avoid saying: <the feature-first or jargon version>
```

### Tagline types

| Type | Shape | Suits |
| :--- | :--- | :--- |
| Descriptive | Says what it is | New or unfamiliar categories |
| Benefit | Names the outcome | Crowded categories with a clear win |
| Imperative | A short command | Consumer and action-led brands |
| Contrast | "X without Y" | A known pain in the alternative |
| Belief | A point of view | Brands with a real stance to defend |
| Question | Poses the problem | Awareness campaigns; rarely permanent |

A tagline carries one idea. If it needs a second clause to make sense, it is a headline.

### Message hierarchy

| Audience | Cares about | Lead message | Proposition order | Proof they trust | Objection and answer | Ask |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Economic buyer | Cost, risk | `<one sentence>` | VP2, VP1, VP3 | P1, P4 | `<objection>`: `<answer>` | Book a review |
| Daily user | Time, friction | `<one sentence>` | VP1, VP3, VP2 | P3 | `<objection>`: `<answer>` | Start a trial |

### Boilerplate

| Length | Contains | Used in |
| :--- | :--- | :--- |
| About 25 words | What it is, for whom | Social bios, directory listings, speaker intros |
| About 50 words | Adds the differentiator and one proof | Email footers, partner pages, app stores |
| About 100 words | Adds verified company facts and a contact line | Press releases, proposals, "About" pages |

### Messaging document

```markdown
# <Brand> messaging (v<n>, <date>) | Owner: <name> | Status: draft / approved
## Positioning statement (internal)
## Value propositions with proof
## Proof inventory (with permission status)
## Tagline: chosen line, alternates, search log
## Message hierarchy by audience
## Boilerplate: 25 / 50 / 100 words
## Words we use / words we avoid
## Unproven claims and pending permissions
## Changelog
```

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Write claims, then look for proof | Build the inventory first | Claims drift toward what sounds good |
| Invent a number or a quote as a placeholder | `[PROOF NEEDED]` and hold the claim | Placeholders get published |
| "Leading", "best-in-class", "revolutionary" | The specific, proven difference | Unverifiable words are skipped by readers and risky as claims |
| Different propositions for each audience | Same three, reordered with different proof | Otherwise the company tells conflicting stories |
| Tagline first | Positioning, propositions, then tagline | A line with nothing under it locks in guesswork |
| A tagline that echoes a famous slogan | Original phrasing, searched before shortlisting | Confusion with another brand and legal risk |
| One boilerplate cut down by hand each time | Three approved lengths | Ad hoc cuts drop the differentiator |
| Listing features as value | Ask "so what?" until an outcome appears | Audiences buy outcomes |

## Verification checklist

- [ ] Proof inventory built first; each item has source, date and permission status.
- [ ] Positioning statement fails the substitution test for every named alternative.
- [ ] Three value propositions, each tied to at least one cleared proof or marked unproven.
- [ ] No invented figures, customers, testimonials or awards anywhere in the document.
- [ ] Comparative and superlative claims flagged for legal review.
- [ ] Tagline shortlist has rationale, risk and a logged first-pass search; clearance left to counsel.
- [ ] Hierarchy covers every audience with one lead message and one ask each.
- [ ] Boilerplate exists at about 25, 50 and 100 words, counted, with consistent facts.
- [ ] The owner approved the version; nothing was published by the agent.

## Related

- Knowledge: `brand-discovery`, `brand-guidelines`, `brand-naming`, `voice-matching`, `copywriting`, `competitive-analysis`, `headlines-and-hooks`, `press-release-writing`, `case-study-writing`, `fact-checking`, `intellectual-property`.
- Workflows: `/marketing-launch`.
- Agents: `marketing-strategist`, `deep-researcher`.
