---
name: x-and-threads-posts
disable-model-invocation: true
description: >-
  Writes single posts and multi-post threads for X and for Threads: opening
  lines that carry the idea, thread structure where every post stands alone,
  replies that add something, and quote posts used fairly. Use when drafting a
  tweet, an X thread or a Threads post, turning an article into a thread,
  tightening a post to fit the character limit, or planning replies and quote
  posts for an account.
---

# X and Threads Posts

On text-first platforms the opening words are the whole pitch, and the
conversation under a post matters as much as the post. This skill drafts
single posts and threads for X and for Threads, sized to each platform, and
plans replies and quote posts that a reasonable person would welcome.

**Ground rules.** Character limits, media limits, edit windows and features
differ between X and Threads, by account tier, and over time: the values here
are typical defaults, so confirm them in each platform's own help centre
before relying on them. Nothing is posted, replied, quoted or sent without the
user's explicit confirmation. No bought followers, reply bots, engagement
groups, sock-puppet accounts or impersonation; parody accounts are labelled as
the platform requires. Sponsored and gifted posts say "Ad" or "Gifted" at the
start and use the paid-partnership label where one exists. Label realistic
AI-generated media where required. Do not invent quotes, statistics or
sources. Analytics are visible only to the account owner: use what the user
exports and never state numbers you were not shown.

## When to use

- "Write a tweet / X post / Threads post about ...", "turn this into a thread".
- A draft is over the limit or buries its point.
- Planning how an account should reply, and when a quote post is appropriate.
- Adapting one idea for both X and Threads without pasting it twice.

## When not to use

- LinkedIn posts and carousels: use `linkedin-content`.
- Limits and pre-publish checks across all platforms: use `social-post-formatting`.
- The calendar and briefs: use `social-content-calendar`.
- Handling a complaint storm or crisis: use `social-media` and `community-management`.
- Long-form essays and newsletters: use `content-marketing` or `newsletters`.

## Workflow

1. **Confirm platform, account and voice.** Ask which platform, whether the X account is on a paid tier (it changes the length limit), and for two or three past posts that sound right. The two audiences differ (table under Patterns): do not assume one draft serves both.

   **Check:** You know the per-post limit you are writing to on each platform, confirmed or flagged as a default.

2. **Reduce the idea to one sentence.** One post carries one idea: an observation, a fact with a source, a tip, an opinion or a question. If the user has given a long source, list the distinct ideas in it and pick one for a single post, or order several for a thread.

   **Check:** The sentence could be understood by someone with no context, and any fact in it has a source the user provided.

3. **Draft the single post in three shapes** from the opening-line table, then keep the best. Put the important words first; the reader decides in the first line. Cut qualifiers, throat-clearing and hashtags used as decoration. On X use zero to two hashtags; on Threads use at most the one topic tag.

   **Check:** Deleting the first five words would not improve it, and it fits the limit with any link included (a URL counts as 23 characters on X).

4. **Decide whether it needs a thread.** Use a thread only when the idea has steps, evidence or a story that will not fit, and each part is worth reading. Otherwise post the single version and link to the long form.

   **Check:** You can list what each post in the thread adds; if two say the same thing, merge them.

5. **Write the thread** to the skeleton under Patterns. The first post must work alone because it is the one that gets shared. Every later post should make sense if seen out of order: repeat the noun instead of writing "this". Five to ten posts is usually enough. Keep the draft in a text file with `---` on its own line between posts and count each one:

   ```bash
   node -e "require('fs').readFileSync(process.argv[1],'utf8').split(/\r?\n---\r?\n/).forEach((p,i)=>console.log(i+1,[...p.trim()].length))" thread.txt
   ```

   The command works in bash and PowerShell and counts Unicode code points. X weights emoji and CJK characters as two and every URL as 23, so leave headroom.

   **Check:** Every post is under the limit, and post one states the promise the last post delivers.

6. **Add media, alt text and the link.** One relevant image or short clip on the first post earns more attention than text alone; add alt text to every image and captions to video. Put the link where it serves the reader: in the post it supports, or in the final post with the call to action. Whether links reduce distribution is debated and changes; do not state it as fact.

   **Check:** Every image has alt text, the link was tested, and the thread is still complete without clicking it.

7. **Plan replies and quote posts.** Draft replies the user can adapt for likely responses, using the tables under Patterns, and note which comments to leave alone. If a factual error is found after posting, the correction goes in a visible reply or edit note, not a silent delete.

   **Check:** Each drafted reply adds information, answers a question or thanks someone specific.

8. **Present, approve, post.** Show the drafts per platform in an artifact with character counts. The user posts, or confirms explicitly before the agent does. For review, ask for the account's analytics export; do not infer performance.

   **Check:** Approval is recorded for the exact text, and any performance statement cites the user's data.

## Patterns

### X and Threads side by side (typical values; confirm)

| | X | Threads |
| :--- | :--- | :--- |
| Post length | 280 characters on standard accounts; much longer on paid tiers, truncated in the feed | 500 characters, with an optional long text attachment |
| Media | Up to 4 images, or video, or a poll | Carousel of up to about 20 images or videos |
| Hashtags | 0-2 | One topic tag per post |
| Links | Clickable; count as 23 characters | Clickable |
| Editing | Limited, and tied to paid tiers | Short window after posting |
| Feel | Fast, news-driven, niche circles, blunt | Conversational, question-friendly, less combative |
| Multi-post | Reply chain to yourself | Reply chain to yourself |

### Opening-line shapes

| Shape | Example |
| :--- | :--- |
| Plain claim | "Most onboarding emails are sent a day too late." |
| Number with source | "We cut support tickets 31% by deleting one settings page. Here's which one." |
| How-to promise | "How to read a contract in ten minutes without missing the three clauses that matter:" |
| Contrast | "Junior writers add words. Senior writers remove them." |
| Question you will answer | "Why do cheap umbrellas flip inside out? It's the rib count." |
| Story start | "A customer emailed at 2 am to say our invoice had the wrong company name. It was ours." |

### Thread skeleton

| Post | Job |
| :--- | :--- |
| 1 | The claim or promise, concrete, with the best image; no "a thread" filler |
| 2 | Why it matters or the context, in one idea |
| 3 to n-1 | One point each: a step, an example, a piece of evidence; each readable alone |
| n | The summary in one or two lines, one call to action, the link |

Numbering ("2/7") is optional; it helps readers who land mid-thread. Do not split a sentence across two posts.

### Replies

| Situation | Do |
| :--- | :--- |
| Genuine question | Answer it directly; link only if it helps |
| Thoughtful disagreement | Acknowledge the point, give your evidence, concede what is right |
| Praise | Thank them by name, add one small extra |
| Complaint about the product | Apologise once, move to a private channel for details, follow up publicly when fixed |
| Abuse, bait or bad faith | Do not reply; mute, block or report |
| Replying to someone else's post | Add an example, a source or a question; never drop your own link uninvited |

### Quote posts

- Quote when you add context, evidence, a counter-example or an update; otherwise repost or reply.
- Quote your own earlier post to correct it or show what changed.
- Do not quote to mock a small account in front of a larger audience; it invites a pile-on.
- Do not quote a post with the original cropped or the meaning changed.
- Screenshots of posts remove the author's control and the link: quote or link instead, and never screenshot private messages without consent.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Paste the same text on X and Threads | Adjust length, tone and tags for each | Limits and manners differ |
| "A thread" as the first post | Open with the claim itself | The first post is the only one most people see |
| A thread that should have been one post | Post the one line, link to the rest | Padding wastes the reader's time |
| "This is huge" with no noun | Say what it is | Vague hooks read as bait |
| Hashtags in every sentence | None, or one or two at the end | They clutter and add little |
| Engagement bait: "RT if you agree", "follow for part 2" on every post | A real question or nothing | Bait is downranked and cheapens the account |
| Reply bots, engagement groups, alternate accounts praising you | Reply by hand to real people | Fake engagement breaks platform rules |
| Statistics or quotes without a source | Cite, or cut | Errors spread faster than corrections |
| Deleting a wrong post silently | Correct visibly | Silent deletion looks like concealment |
| Dunking on individuals for reach | Argue with the idea | Pile-ons harm people and the brand |
| Sponsored post with the disclosure at the end | "Ad" first, plus the platform label | Disclosure must be seen without effort |
| "Threads favours posts with questions" stated as fact | Call it a hypothesis; check the user's analytics | The agent cannot see ranking or performance data |

## Verification checklist

- [ ] Platform, account tier and voice samples were confirmed with the user.
- [ ] Each post carries one idea and leads with its most important words.
- [ ] Every post is under its platform's limit, counted with a tool, with link weight allowed for.
- [ ] Thread post one stands alone; later posts are readable out of order; the last has one call to action.
- [ ] Facts, numbers and quotes have sources the user supplied.
- [ ] Images have alt text; video has captions; links were tested.
- [ ] X and Threads versions are different where the platforms differ.
- [ ] Drafted replies add something; quote posts add context and target ideas, not people.
- [ ] Sponsorship is disclosed first; parody and AI-generated media are labelled where required.
- [ ] Limits were confirmed in each platform's help centre or flagged as unverified.
- [ ] Nothing was posted, replied or quoted without explicit user confirmation.

## Related

- Knowledge: `social-post-formatting`, `social-content-calendar`, `linkedin-content`, `social-media`, `community-management`, `copywriting`, `content-marketing`, `newsletters`.
- Agents: `marketing-strategist` (voice and angle review).
