---
name: article-writing
disable-model-invocation: true
description: >-
  Plans and drafts long-form features and explainers: a defensible angle, a
  named reader, an outline built on the reporting, a lede and nut graf,
  sections that each do one job, attributed evidence, an ending that lands and
  separate revision passes. Use when the user wants to write, outline or rescue
  a magazine-style feature, explainer, profile or long read. Never invents
  quotes, sources or scenes.
---

# Article Writing

A long piece holds a reader only when it has a point, a path and proof. This skill turns a topic and the writer's reporting into a feature or explainer with one angle, a structure chosen on purpose, and evidence a reader can trace. The agent organises and drafts from material that exists; it does not manufacture reporting.

**Ground rules.**

- Never invent a quote, source, statistic, anecdote, scene or byline. A gap becomes a visible marker, `[TK: what is needed and from whom]`, and stays in the draft until the writer fills it.
- Attribute every fact that is not common knowledge and link to the primary source.
- Quote other people's published work briefly and credit it. A paraphrase restates the idea in new structure and still carries attribution.
- If the publication requires disclosure of AI assistance, add the disclosure note to the handover and let the editor place it.
- The author reads and approves the final text before it runs under their name.

## When to use

- "Write a feature on...", "outline a long read", "turn these interview notes into an article", "explain X for a general reader".
- Profiles, trend pieces, explainers, narrative features and reported essays of roughly 1,200 words and up.
- A draft that has good material and no shape: the reader gets lost or stops halfway.

## When not to use

- An engineering post with code samples and benchmarks: `technical-blogging`.
- An argument for a position under the author's opinion byline: `opinion-writing`.
- A customer story or a vendor report: `case-study-writing`, `whitepaper-writing`.
- Polishing a finished draft: `editing`. Checking its claims: `fact-checking`. Titles only: `headlines-and-hooks`.
- Gathering the sources in the first place: `research-synthesis`.

## Workflow

1. **Take the brief and inventory the material.** Record the publication, section, reader, word count, deadline, house style and the AI-disclosure policy. List what reporting exists with `list_dir` and read it with `view_file`: transcripts, notes, documents, data, earlier drafts.

   **Check:** You can state the publication, the length and one specific reader, and you have a list of every source file.

2. **Turn the topic into an angle.** A topic is a noun ("urban heat"). An angle is a sentence with a verb that a reader could doubt or be surprised by ("Cities are painting roofs white, and the first measurements say it works less well than promised"). Complete: "This piece shows that ___, which matters to ___ now because ___."

   **Check:** The angle fits in one sentence, could be the headline, and the material in hand can support it. If the material points elsewhere, change the angle, not the material.

3. **Build the source table before the outline.** One row per usable item: the fact, scene or quote; who or what it comes from; type (interview, document, data, observation); on the record or not; link or file and line. Mark holes as TK rows.

   **Check:** Every part of the angle rests on at least one sourced row, and the writer has seen the TK list.

4. **Choose a structure and outline it.** Pick a shape from the table below. Give each section a one-line job ("show the cost to one family", "explain the mechanism") and list the source rows it uses. Put the outline in an artifact for the writer to approve before any drafting.

   **Check:** Read in order, the section jobs summarise the piece. No section's job is "background" or "more detail".

5. **Write the lede and the nut graf.** The lede earns the next paragraph; the nut graf, within roughly the first tenth of the piece, tells the reader what the story is, why now, and why it is worth their time. Draft two or three ledes of different types and let the writer choose.

   **Check:** Someone who stops after the nut graf can say what the piece is about and why it matters. Every detail in the lede appears in the source table.

6. **Draft section by section.** Rules that matter most:
   - Move between the particular (a person, a place, a number) and the general (what it means). Long stretches at one level lose readers.
   - Use direct quotes for voice, feeling and opinion; paraphrase facts and attribute them. Attribution verb: "said".
   - Introduce each person once with name, role and why they are in the story.
   - Give every number a comparison, a denominator or a date.
   - Let content carry transitions: end a section on the question the next one answers.

   **Check:** Each paragraph traces to source rows or carries a TK. Every direct quote is verbatim in a transcript or document you opened.

7. **End on purpose.** Options: a scene that answers the opening, a fact that looks forward, a quote that earns the last word. Do not summarise or deliver a moral. Test: delete the final paragraph. If the piece is better, the previous paragraph was the ending.

   **Check:** The last paragraph adds something or closes the opening image, and makes no claim the body did not support.

8. **Revise in separate passes.**
   1. Structure: write a reverse outline (one line per paragraph) and compare it with the plan.
   2. Evidence: run `fact-checking` on the draft.
   3. Lines: run `editing`, then `de-slop-prose` if it reads generic.
   4. Length: cut to the word count, losing whole weak sections before trimming strong ones.
   5. Display copy: headline, dek and subheads with `headlines-and-hooks`.

   **Check:** The reverse outline matches the approved outline or the differences are deliberate.

9. **Hand over for approval.** Deliver the draft, the source table, the open TK list, the disclosure note if required, and any wording the writer should look at twice (legal risk, unnamed sources, strong characterisations of people).

   **Check:** The author has explicitly approved the text. Nothing is submitted or published by the agent without that yes.

## Patterns

### Structures

| Structure | Use when | Shape |
| :--- | :--- | :--- |
| Narrative with zoom-outs | There is a central person or event | Scene, nut graf, then alternate story beats with context sections; end back in the story |
| Question-led explainer | The reader arrives confused | The question, a short answer, then how it works, why it is contested, what happens next |
| Chronology | Sequence is the insight | Start at the turning point, go back to the beginning, run forward past the start |
| Braided | Two threads illuminate each other | Alternate A and B in sections of similar weight; they meet near the end |
| Case then pattern | A trend with one strong example | One case in detail, the evidence that it is widespread, the exceptions, the consequences |
| Profile | One person is the subject | A revealing scene, why this person now, the history, the tension, other voices on them, a closing scene |

### Ledes

| Type | What it does | Risk |
| :--- | :--- | :--- |
| Scene | Puts the reader somewhere specific with someone doing something | Needs observed or documented detail; never reconstruct a scene from imagination |
| Anecdote | A short story that contains the theme | Must be true, sourced and representative |
| Startling fact | One number or fact that reframes the topic | The rest of the piece must explain it |
| Plain statement | Says the news or the claim directly | Dull if the claim is not sharp |
| Question | Asks what the reader is already wondering | Avoid questions with a yes-or-no answer |

### Nut graf template

> [What is happening, in one sentence.] [Why now: the event, number or decision that makes this timely.] [What is at stake and for whom.] [What this piece will show.]

Write it as prose, not as a list, and cut any of the four parts the lede already covered.

### Quote, paraphrase or cut

| Material | Treatment |
| :--- | :--- |
| A vivid, opinionated or emotional sentence from an interview | Direct quote, verbatim, with speaker and context |
| A fact or figure a source stated | Paraphrase, attribute, and confirm against a document where possible |
| A long explanation in clumsy words | Paraphrase with attribution; never tidy it and keep the quote marks |
| Something said off the record or on background | Follow the agreed terms exactly; ask the writer when unsure |
| A passage from someone else's article or book | A short quotation with credit and a link, or a paraphrase with credit |

### TK markers

Use one format so they can be found and counted: `[TK: age of the shop owner, from interview]`, `[TK: source for the 40% figure]`. List them with `grep_search` for `[TK` before every handover.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Draft from a topic with no angle | Write the one-sentence angle first | Without it every fact seems equally relevant and the piece sprawls |
| Invent a composite character or a "typical" scene | Use a real, sourced person or mark a TK | Fabrication ends careers and discredits the publication |
| Smooth a quote into better English inside quote marks | Quote verbatim or paraphrase without marks | Quote marks promise the exact words |
| Open with history or a dictionary definition | Open with the scene, fact or claim | Readers decide in the first two sentences |
| Bury the nut graf after 800 words of scene | Place it within the first tenth | Readers need to know why they are reading |
| Use "experts say" or "studies show" | Name the expert and link the study | Unnamed authority cannot be checked |
| End with a summary or a lesson | End on a scene, a fact or an earned quote | The reader just read the piece |
| Edit lines before fixing structure | Structure, then evidence, then lines | Polished paragraphs are hard to cut |

## Verification checklist

- [ ] One-sentence angle approved by the writer; the piece delivers it.
- [ ] Outline approved before drafting; each section has one job.
- [ ] Nut graf within the first tenth and understandable on its own.
- [ ] Every fact attributed and linked; every quote verbatim from a source that was opened.
- [ ] No invented people, scenes, numbers or sources; every gap is a `[TK: ...]` on the delivered list.
- [ ] Quoted third-party text is brief and credited.
- [ ] Fact-check and edit passes done after the structure was settled.
- [ ] AI-assistance disclosure handled per the publication's policy.
- [ ] The author approved the final text.

## Related

- Knowledge: `fact-checking`, `headlines-and-hooks`, `editing`, `de-slop-prose`, `opinion-writing`, `voice-matching`, `technical-blogging`, `research-synthesis`, `data-storytelling`.
- Agents: `deep-researcher` (source gathering), `technical-writer` (long documents).
