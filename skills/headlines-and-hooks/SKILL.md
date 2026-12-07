---
name: headlines-and-hooks
disable-model-invocation: true
description: >-
  Generates and ranks headline and opening-line options for articles,
  newsletters, posts and subject lines: reads the piece first, extracts the
  promise it actually pays off, writes varied options by pattern, and screens
  each for accuracy, specificity and length. Use when the user asks for titles,
  headlines, subject lines, hooks or a stronger opening. Rejects clickbait and
  any claim the text does not support.
---

# Headlines and Hooks

A headline is a promise and the piece is the delivery. This skill reads the finished text, finds the most specific true thing it offers, writes a spread of options for the channel, and removes every option the text cannot pay off. The author picks; the agent supplies choices with reasons.

**Ground rules.**

- A headline or hook may claim only what the piece delivers. No invented numbers, quotes, urgency, scarcity or outcomes.
- A quote in a headline is verbatim from the piece and attributed there. A number in a headline matches the body exactly.
- No withheld-referent bait ("this one habit", "you won't believe"), no implied scandal the text does not report, no question whose honest answer is "no".
- Borrow headline patterns, never another publication's actual headline or tagline.
- Where the publication requires disclosure of AI assistance, note that display copy was assisted. The author or editor approves the final choice.

## When to use

- "Give me ten headline options", "write a subject line", "this intro is flat", "what should I call this post?"
- Titles, deks and subheads for articles and reports; email subject lines and preview text; first lines of social posts; opening sentences.
- Auditing an existing headline that over-promises or says nothing.

## When not to use

- The piece itself is not written or has no angle: `article-writing`, `opinion-writing` or `technical-blogging` first.
- Landing-page hero copy and calls to action: `copywriting`. Meta titles as part of a site audit: `seo-audit`.
- Running a newsletter or its subject-line testing programme: `newsletters`, `ab-testing`.
- Rewriting the whole text: `editing` or `de-slop-prose`.

## Workflow

1. **Read the whole piece.** Open it with `view_file`. If only an outline exists, write provisional options and mark them "re-check against the final text".

   **Check:** You can summarise the piece in two sentences without looking.

2. **Extract the payoff and the specifics.** Write one sentence: what the reader gets or learns. Then list the three to five strongest specifics with their paragraph: numbers, named people or organisations, the surprising fact, the concrete outcome.

   **Check:** Each specific is quoted or located in the text. If there are none, the problem is the piece; say so.

3. **Fix the channel constraints.** Record where the line will appear and what gets cut off, using the table below. Platform limits change, so confirm the current ones in the platform's own preview. Note the audience's register and the house style (sentence case or title case, colons allowed or not).

   **Check:** You have a target length in characters and know what the reader sees next to the line (preview text, image, byline).

4. **Generate ten to fifteen options across patterns.** Use at least five different patterns from the table. Vary the angle as well as the wording: lead with the outcome, the number, the person, the tension. Put the most informative words first.

   **Check:** No two options are the same sentence with a synonym swapped.

5. **Run the pay-off test on every option.** For each claim, scope word and number in the option, point to the passage that delivers it. Strike options that fail. The screen is the table "Pay-off test" below.

   **Check:** Every surviving option has a passage reference for each claim it makes.

6. **Measure and score.** Count characters, then score the survivors on: specific, clear without context, accurate in tone, right length, strong first three words.

   ```bash
   awk '{ print length($0) "\t" $0 }' headlines.txt
   ```

   ```powershell
   Get-Content headlines.txt | ForEach-Object { "{0}`t{1}" -f $_.Length, $_ }
   ```

   Some `awk` builds count bytes, so accented characters and emoji may count more than once; the PowerShell form counts UTF-16 units.

   **Check:** Each shortlisted option fits the channel's visible length or is deliberately front-loaded so the cut-off part is expendable.

7. **Write the opening lines.** Offer two or three openings of different types (table below), each from material in the piece. The opening should start delivering what the headline promised and should not repeat the headline's words. Keep the first sentence under about 25 words.

   **Check:** Headline plus first two sentences, read together, tell the reader what they will get and why to continue.

8. **Present the shortlist.** Three to five headlines, each with its character count, pattern and a one-line reason, plus a recommended pick and a contrasting runner-up for testing. Pair each with a dek, preview text or opening where the channel has one.

   **Check:** The author can choose without rereading the piece.

9. **Test one variable, if the channel allows.** Change only the headline or subject line, split the audience randomly, decide the success measure before sending (opens are a weak signal; prefer clicks or read-through), and record the result for next time.

   **Check:** The winning line still passes the pay-off test. A line that wins clicks by misleading is rejected.

## Patterns

### Channel constraints (confirm current limits in the platform preview)

| Channel | What is visible | Guidance |
| :--- | :--- | :--- |
| Article headline | Full on page; shortened in search and social cards | Aim for roughly 50 to 70 characters; key terms early |
| Search title | Truncated by width | Keep the essential words in the first 50 to 60 characters |
| Dek or subhead | One or two lines under the headline | Adds the second fact; never repeats the headline |
| Email subject | Cut early on phones | Roughly 30 to 50 characters; the first words carry it |
| Email preview text | Shown beside or under the subject | Continue the thought; do not leave it to default to "View in browser" |
| Social post first line | Text before the "more" fold | The first sentence must work alone |
| Push notification | A line or two | Lead with the fact |

### Headline patterns

| Pattern | Shape | Works when |
| :--- | :--- | :--- |
| Outcome with number | "How a three-person team cut invoice errors by half" | The piece documents the result and how |
| Plain statement | "The city's bus lanes are faster than its metro at rush hour" | The finding is surprising on its own |
| How-to | "How to read a clinical trial abstract in five minutes" | The piece teaches a procedure completely |
| Question the piece answers | "Why do repaired roads fail in the same place?" | The answer is in the piece and is not "no" |
| Named subject | "Inside the workshop that still repairs mechanical typewriters" | The person or place is the draw |
| Tension | "Remote teams ship faster. Their new hires learn slower." | The piece holds both sides with evidence |
| Number list | "Seven questions to ask before signing a commercial lease" | The count is exact and each item is real |
| Verbatim quote | A short quote with its speaker | The words are in the piece exactly and are fair in context |
| Label plus claim | "Battery recycling: the bottleneck is collection, not chemistry" | A topic label helps scanning or search |

The examples show form only.

### Pay-off test

| Question | Fail example | Action |
| :--- | :--- | :--- |
| Does the piece deliver every claim? | "The fix" when the piece offers a hypothesis | Narrow to what is shown |
| Are scope words true (all, never, first, best, only, every)? | "Every founder" from three interviews | Replace with the real scope |
| Do numbers match the body exactly? | "Doubled" for a 60% rise | Use the body's figure |
| Is causation shown, not implied? | "Coffee prevents..." from a correlation | "linked to", or drop |
| Is the referent named? | "This one setting" | Name the setting |
| Is the certainty the same as the body's? | "Will" where the piece says "may" | Match the body's hedge |
| Is the tone right for the subject? | A pun on a piece about layoffs | Plain statement |
| Would the subject of the piece call it fair? | A headline harsher than the reporting | Soften to the evidence |

### Curiosity without bait

| Bait | Honest version |
| :--- | :--- |
| "You're doing stand-ups wrong" | "What changed when one team moved stand-ups to writing" |
| "The shocking truth about cloud bills" | "Where a typical cloud bill goes: the three largest lines" (only if the piece shows them) |
| "This changes everything" | State what changes and for whom |
| "Is this the end of email?" | "Why two large teams stopped using internal email" |

Curiosity is honest when the headline names the subject and the open question is one the piece closes.

### Opening lines

| Type | Shape | Source required |
| :--- | :--- | :--- |
| Scene | A person doing something specific at a specific place and time | Observed or documented detail in the piece |
| Fact | The most surprising number or finding, stated flat | The sourced figure |
| Stakes | What the reader stands to lose or gain | The piece's argument |
| Reader's question | The question they arrived with, then the start of the answer | The piece answers it |
| Contrast | What people assume, then what the piece found | Evidence for the second half |

Cut openers that could begin any piece: dictionary definitions, "In today's world", "Have you ever wondered".

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Write headlines before reading the piece | Read it, then extract the payoff | Headlines written from a topic promise a different piece |
| Promise more than the text delivers | Run the pay-off test and narrow the claim | The reader feels cheated and stops opening |
| Hide the subject to force a click | Name it; let the specific fact pull | Withheld referents are the mark of bait |
| Offer ten variants of one sentence | Vary pattern and angle | The author needs real choices |
| Add a number the piece does not contain | Use the body's numbers or none | An invented figure in display type is the most visible error possible |
| Use fake urgency or "RE:" in subject lines | State the content | Deceptive subject lines breach anti-spam rules in many jurisdictions and burn trust |
| Repeat the headline in the first sentence | Start delivering | The reader has already read the headline |
| Choose by click rate alone | Keep accuracy as a gate, then compare engagement | A misleading winner costs later opens |
| Copy a famous headline | Borrow the pattern, write new words | It is someone else's work, and readers recognise it |

## Verification checklist

- [ ] The full piece was read before writing options.
- [ ] Options span at least five patterns.
- [ ] Every shortlisted option has a passage reference for each claim, scope word and number.
- [ ] Quotes used in display copy are verbatim and fair in context.
- [ ] Character counts are given and fit the channel's current visible length.
- [ ] The opening begins to deliver the headline and does not repeat it.
- [ ] No bait, false urgency or implied claims the piece does not support.
- [ ] The author or editor chose the final line; disclosure handled where required.

## Related

- Knowledge: `article-writing`, `opinion-writing`, `press-release-writing`, `fact-checking`, `newsletters`, `copywriting`, `technical-blogging`, `social-media`, `ab-testing`, `seo-audit`, `editing`.
- Agents: `technical-writer`, `marketing-strategist`.
