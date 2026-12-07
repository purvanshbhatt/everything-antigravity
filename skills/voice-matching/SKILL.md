---
name: voice-matching
disable-model-invocation: true
description: >-
  Builds a written voice profile from an author's or brand's real samples and
  drafts new text in that voice: sample selection, measurable traits (sentence
  length, vocabulary, person, rhythm, punctuation, humour), do and don't lists,
  a calibration test and a drift check. Use for ghostwriting, executive
  communications, brand voice guides or making a draft sound like its author.
  The named author approves everything published as theirs.
---

# Voice Matching

Voice is a set of habits that can be observed, counted and written down. This skill reads real samples, turns them into a one-page profile with evidence for every trait, tests the profile against the author's ear, and then drafts and checks new text against it. Voice governs how something is said; what is said still comes from the author.

**Ground rules.**

- Match a voice only for the person or organisation that asked, or with their consent. Do not imitate someone else to pass text off as theirs.
- Never invent the author's opinions, experiences, anecdotes, credentials or quotes. Content the author has not supplied becomes `[TK: author to supply]`.
- Facts in voiced text are sourced and linked exactly as in any other piece.
- Learn habits from samples; do not lift their sentences. Third-party writers' samples are for analysis only, and their distinctive lines are never reused.
- Follow the publication's rules on ghostwriting and AI-assistance disclosure.
- The named author reads and approves every piece published under their name.

## When to use

- "Write this so it sounds like me", "ghostwrite a post for our CEO", "build a brand voice guide from our best pieces", "why does this draft not sound like us?"
- Executive bylines, founder newsletters, speeches, social posts, company blogs with a house voice.
- Keeping several writers or agents consistent across one publication.

## When not to use

- Deciding what the brand should stand for and sound like from scratch: `brand-discovery`.
- Fixing clarity or grammar while keeping the voice: `editing`. Removing generic machine phrasing: `de-slop-prose`.
- Carrying a voice into another language: `translation`.
- Imitating a real person without their consent, or producing text meant to deceive readers about who wrote it. Decline.

## Workflow

1. **Confirm authorisation and the brief.** Record whose voice it is, that they asked or agreed, the content type, channel, audience, and the publication's ghostwriting and disclosure rules. Ask who gives final approval; it must be the named author or someone they delegate in writing.

   **Check:** You can name the voice owner, their consent and the approver.

2. **Collect the right samples.** Ask for five to ten pieces totalling a few thousand words that the person wrote themselves, in the same channel and register as the target, and recent. Exclude pieces that were ghostwritten or heavily edited by others, and anything generated. Keep registers apart: emails, essays, talks and social posts get separate sample sets. Read them with `view_file`.

   **Check:** Every sample is confirmed as the owner's own writing and is tagged with channel and date. With fewer than three samples, tell the user the profile will be provisional.

3. **Measure what can be counted.** Combine one register's samples into a text file and take the numbers: sentence length and spread, paragraph length, contractions, first and second person, questions, punctuation habits.

   ```bash
   node -e "const t=require('fs').readFileSync(process.argv[1],'utf8');const s=t.split(/(?<=[.!?])\s+/).filter(x=>x.trim());const n=s.map(x=>x.trim().split(/\s+/).length).sort((a,b)=>a-b);console.log('sentences',n.length,'median words',n[n.length>>1],'shortest',n[0],'longest',n[n.length-1])" samples.txt
   ```

   The same line runs in PowerShell. Count marks and words with search:

   ```bash
   rg --count-matches -i "\b(I|we|you)\b" samples.txt
   rg --count-matches -i "\b\w+n't\b|\b\w+'(re|ve|ll|d)\b" samples.txt
   ```

   ```powershell
   (Select-String -Path samples.txt -Pattern "\b\w+n't\b|\b\w+'(re|ve|ll|d)\b" -AllMatches).Matches.Count
   ```

   Samples with typographic apostrophes need that character in the pattern too. Treat the figures as ranges, not targets to hit exactly.

   **Check:** The profile's numeric traits come from these counts, not from impression.

4. **Describe what cannot be counted.** Read for stance and habit: how they open and close, how they disagree, how they use evidence, where humour appears and what kind, which fields their comparisons come from, how formal they are with the reader, which words they favour and which they never use. Quote a short example from the samples for each trait.

   **Check:** Every trait has at least two supporting examples from different samples. A habit seen once is not a trait.

5. **Write the profile.** One page, using the template below, saved in the workspace (for example `docs/voice/<owner>-<register>.md`) so later sessions can load it. Include "sounds like" and "does not sound like" pairs, because contrasts steer drafting better than adjectives.

   **Check:** A writer who has never read the samples could use the page alone to choose between two phrasings.

6. **Calibrate with the owner.** Draft a short piece (150 to 250 words) on a subject they have already written about, using only their stated views. Ask them to mark each line: "I'd say that", "close" or "not me", with a word on why. Update the profile from the marks.

   **Check:** The owner accepts most lines unchanged, and every "not me" produced a profile change.

7. **Get the content from the owner, then draft.** Interview them or use their notes for the position, the examples and the facts. Draft in the profile's voice. Where the piece needs an opinion or story they have not given, insert a TK and ask.

   **Check:** Every claim, opinion and anecdote in the draft traces to the owner's input or a cited source.

8. **Check for drift and caricature.** Rerun the step 3 counts on the draft and compare with the profile's ranges. Search the draft for the "never uses" list with `grep_search`. Check that signature moves appear about as often as in the samples; a catchphrase in every paragraph is parody. Run `de-slop-prose` for generic phrasing that belongs to nobody.

   **Check:** Counts fall inside the profile's ranges or the difference is deliberate, and no banned term appears.

9. **Hand over for approval and learn from the edits.** Deliver the draft, the TK list and any disclosure note. After the owner edits, diff their version against yours and add recurring changes to the profile.

   ```bash
   git diff --no-index --word-diff draft.md draft.approved.md
   ```

   **Check:** The owner approved the final text explicitly, and the profile records what their edits taught.

## Patterns

### Trait dimensions

| Dimension | What to record | How to find it |
| :--- | :--- | :--- |
| Sentence length | Median, shortest and longest; whether short and long alternate | Count |
| Paragraphs | Typical sentences per paragraph; one-line paragraphs | Count |
| Person | "I", "we", "you" or impersonal; who "we" is | Count and read |
| Contractions | Frequent, occasional, never | Count |
| Punctuation | Semicolons, parentheses, dashes, exclamation marks, ellipses | Count |
| Vocabulary | Plain or technical; favourite words; words never used | Frequency and reading |
| Openings | Anecdote, claim, question, context | Read the first two sentences of each sample |
| Closings | Ask, image, summary, joke | Read the last two sentences |
| Stance | Certain or exploratory; how disagreement is voiced | Read |
| Evidence | Numbers, stories, analogies, authorities | Read |
| Humour | None, dry, self-deprecating, playful; how often | Read |
| Reader relationship | Peer, teacher, host, critic | Read |

### Profile template

```markdown
# Voice profile: <owner>, <register> (v<n>, <date>)

Samples: <count> pieces, <words> words, <date range>. Approver: <name>.

## In one sentence
<How this voice comes across, in plain words.>

## Numbers
- Sentence length: median <n> words; range <a>-<b>; <pattern>
- Paragraphs: <n> sentences typical
- Person: <I / we / you>; contractions: <frequent / rare>
- Punctuation: <habits>

## Traits
| Trait | Sounds like (from samples) | Does not sound like |
| :--- | :--- | :--- |
| <trait> | "<short quote>" | "<contrast phrasing>" |

## Words
Uses: <list>     Never uses: <list>

## Structure habits
Opens with: <...>   Closes with: <...>   Evidence: <...>

## Off limits
<Topics, claims or jokes the owner does not make.>

## Changes learned from edits
<Dated notes.>
```

### Person or brand

| Aspect | Individual voice | Brand voice |
| :--- | :--- | :--- |
| Source | The person's own writing | The pieces the team agrees are most "us" |
| Variation | Mood and occasion | Tone shifts by context (error message, launch, apology); the voice stays |
| Approval | The person | The brand owner or editor |
| Profile extras | Biography facts that must be right | Tone-by-context table, terminology list, inclusive-language rules |
| Risk | Putting words in their mouth | Blandness from averaging many writers |

### Register shifts

One person writes differently by channel. Keep one profile per register and note what holds across all of them (stance, humour, favourite words) and what changes (length, formality, person).

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Describe voice with adjectives only ("warm, bold") | Record counts and quoted examples | Adjectives fit everyone and guide no choice |
| Build the profile from one sample | Use several and require two examples per trait | One piece reflects one day |
| Mix emails, essays and posts in one sample set | One profile per register | Averages match no real register |
| Exaggerate signature tics | Match their frequency in the samples | Overuse reads as parody, and the owner notices first |
| Invent an anecdote that "sounds like them" | Ask for a real one or mark a TK | It is a false statement under their name |
| Supply the opinion as well as the wording | Get the position from the owner | The byline vouches for the view |
| Reuse sentences from the samples | Reuse habits, write new sentences | Recycled lines are noticed, and third-party lines are not yours to use |
| Skip calibration | Test a short piece with the owner first | A wrong profile repeats its error in every draft |
| Publish without the owner reading it | Explicit approval each time | They answer for every word |
| Imitate a public figure without consent | Decline, or write in a clearly labelled pastiche | Impersonation deceives readers and harms the person |

## Verification checklist

- [ ] Voice owner, consent and approver are recorded.
- [ ] Samples are the owner's own writing, in the target register.
- [ ] Numeric traits come from counts; each qualitative trait has two quoted examples.
- [ ] The profile is saved in the workspace and includes "does not sound like" contrasts and a never-uses list.
- [ ] A calibration piece was marked by the owner and the profile updated.
- [ ] All opinions, anecdotes and facts in the draft come from the owner or a cited source; gaps are `[TK: ...]`.
- [ ] Drift check run: counts in range, no banned terms, signature moves not overused.
- [ ] No sentences copied from samples or from other writers.
- [ ] Disclosure rules followed; the owner approved the final text.

## Related

- Knowledge: `brand-discovery`, `de-slop-prose`, `editing`, `article-writing`, `opinion-writing`, `press-release-writing`, `case-study-writing`, `headlines-and-hooks`, `fact-checking`, `copywriting`, `newsletters`, `social-media`, `translation`.
- Agents: `technical-writer`, `marketing-strategist`.
