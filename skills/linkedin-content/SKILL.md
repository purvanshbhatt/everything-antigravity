---
name: linkedin-content
disable-model-invocation: true
description: >-
  Writes LinkedIn content in a professional voice without jargon: personal
  posts built on a real experience, document (PDF) carousels, company page
  posts, material colleagues can share in their own words, and comments that
  add something. Use when drafting a LinkedIn post, turning an article or talk
  into a carousel, planning company page content, replying to comments, or
  removing buzzwords from a draft.
---

# LinkedIn Content

LinkedIn readers are at work and deciding quickly whether a post is worth
their attention. What earns it is a specific point from real experience, said
plainly, by a person they can place. This skill drafts posts, carousels, page
updates and comments that sound like a competent colleague, not a press
release.

**Ground rules.** Character limits, document limits and features are typical
current values that LinkedIn changes: confirm them in LinkedIn Help before
relying on them. Nothing is posted, commented, sent or scheduled without the
user's explicit confirmation, and no automation tool posts, comments or
connects on the user's behalf. Never invent experiences, clients, numbers,
quotes or testimonials; ask the user for the real ones. No engagement pods,
bought followers or reactions, impersonation, or undisclosed sponsorship:
paid and gifted posts say so, and people promoting their own employer make
that relationship clear. Do not publish confidential employer or client
information. Post analytics are visible only to the author or page admins, so
work from what the user exports and never state numbers you were not shown.

## When to use

- "Write a LinkedIn post about ...", "make this less corporate".
- Turning a blog post, talk, report or thread into a document carousel.
- Planning what a company page should post and what staff should share.
- Drafting replies to comments or thoughtful comments on other people's posts.

## When not to use

- Limits and pre-publish checks across several platforms: use `social-post-formatting`.
- The month's schedule and briefs: use `social-content-calendar`.
- X or Threads versions of the same idea: use `x-and-threads-posts`.
- Long articles, newsletters and SEO content: use `content-marketing` or `newsletters`.
- Sponsored content and lead-generation ads: use `paid-advertising`.
- Positioning and voice not yet defined: use `brand-discovery` first.

## Workflow

1. **Decide who is speaking.** A person and a page do different jobs (table under Patterns). Opinions, lessons and stories come from a named person; announcements, proof and reference material can come from the page. If the post is for a person, write in their voice from their material, and they approve it.

   **Check:** The draft is assigned to one author, and that author supplied or confirmed the facts in it.

2. **Find the point and the evidence.** Ask the user for the raw material: what happened, the number, the mistake, the decision, what they would tell a peer. Reduce it to one claim a reader could disagree with or act on, plus the specific evidence. If there is no evidence, it is not ready.

   **Check:** You can write the post's point as one sentence, and every fact in it came from the user.

3. **Write the opening.** Only about the first 200 characters (roughly three lines) show before "see more". Start with the result, the tension or the claim, in concrete terms. No "I'm excited to announce", no scene-setting, no question the reader cannot answer.

   **Check:** The first two lines make sense alone and contain a specific noun or number.

4. **Write the body and the ending.** Pick a skeleton from Patterns. Short paragraphs of one to three sentences, but real paragraphs: do not put every sentence on its own line. Aim for 600 to 1,500 characters; the limit is about 3,000. End with the takeaway or a genuine question you want answered, not "Agree?" or "Thoughts?". Add zero to three specific hashtags at the end. Tag only people who were involved and would welcome it.

   **Check:** Reading it aloud sounds like the author talking to a peer, and removing any paragraph would lose something.

5. **Run the jargon pass.** Replace every phrase in the plain-words table, cut adverbs of enthusiasm, and replace abstractions with what actually happened. Search the draft:

   ```bash
   grep -n -i -E "leverag|synerg|thrilled|humbled|excited to|game.chang|thought leader|passionate|unlock|empower|journey|delve" post.md
   ```

   ```powershell
   Select-String -Path post.md -Pattern "leverag|synerg|thrilled|humbled|excited to|game.chang|thought leader|passionate|unlock|empower|journey|delve"
   ```

   **Check:** The search returns nothing, or each hit was kept on purpose.

6. **Build a document carousel** when the idea has steps, a framework or data worth saving. Outline first: a title page that states the promise, one idea per page in large type, a summary page, a final page with one call to action. Defaults: PDF, portrait 4:5 at 1080 x 1350 or square, 8 to 12 pages, real text rather than flattened images, a short descriptive document title. Typical upload limits are generous (around 100 MB and 300 pages). The post text above it must make sense without opening the document and should summarise it for people who cannot read the pages.

   **Check:** Each page is readable on a phone, the PDF's text is selectable, and the post text carries the main point on its own.

7. **Prepare page and colleague versions.** For the company page, write the factual version: what, for whom, proof, link. For colleagues, provide the facts, an image and two or three angles they might take, and ask them to write in their own words; never hand out identical text to paste. Anyone posting about their employer's product should make the relationship clear.

   **Check:** The page post contains no first-person opinion, and the colleague pack contains prompts and facts rather than a script.

8. **Plan the conversation, get approval, review.** Draft replies the author can adapt for likely comments, and note that replying in the first hours is their job, not a tool's. For comments on other people's posts, see Patterns. Present everything in an artifact; the user publishes or explicitly confirms. Later, ask for the post or page analytics export before drawing conclusions.

   **Check:** Approval is recorded per item, and any performance statement cites the user's data.

## Patterns

### Person or page

| | Personal profile | Company page |
| :--- | :--- | :--- |
| Voice | First person, one human | "We", factual |
| Suits | Lessons, opinions, stories, hiring from a manager | Launches, customer proof, reports, events, jobs |
| Formats | Text, text plus image, document, short video, poll | Document, image, video, link, event |
| Comments | The author replies personally | Reply as the page, sign with a name where possible |

### Post skeletons

| Type | Structure |
| :--- | :--- |
| Lesson | What happened (two lines), what we expected, what we learned, what we do now |
| Contrarian | The common advice, why it failed for us with evidence, what works instead, the limit of this claim |
| How-to | The outcome, three to five steps with one line each, the pitfall, an offer to share detail |
| Data point | One number, where it came from, what it means, what to do about it |
| Announcement | What changed for the reader, proof, how to get it, thanks to named people |

### Plain words

| Instead of | Write |
| :--- | :--- |
| "Thrilled / humbled / excited to announce" | Say the news |
| "Leverage", "utilise" | Use |
| "Synergies", "alignment" | What each side gets |
| "Thought leadership" | What you actually think |
| "Passionate about" | What you have done |
| "Game-changing", "revolutionary" | The measured difference |
| "Reach out", "circle back" | Email, call, reply |
| "Learnings", "key takeaways" | Lessons, or just list them |

### Comments that add something

| Kind | Shape |
| :--- | :--- |
| Example | "We saw the same in <context>: <specific detail>." |
| Counterpoint | "This held for us until <condition>; then <what changed>." |
| Question | A specific question about method or limits |
| Resource | A relevant source, with one line on why it helps |

Skip "Great post!", pasted templates and comments whose purpose is to drop a link. Comment only where the author would be glad to see it. The limit is roughly 1,250 characters; two to four sentences is usually right.

### Links, media and extras

- A link in the post is clickable and gets a preview card. Whether links in the body reduce distribution is debated and changes; do not present either view as fact. Make the post worth reading without the click.
- Images: landscape about 1200 x 627 or portrait 1080 x 1350, with alt text.
- Video: upload natively, vertical or 4:5 for phones, with captions (a caption file can usually be attached).
- Polls: use for a real decision, with options that are not leading.
- Use the platform's brand-partnership label for sponsored posts, and say it in words.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Invent a story with a tidy moral | Use a real event the author can stand behind | Readers spot fiction, and colleagues know the truth |
| One sentence per line for the whole post | Short real paragraphs | It reads as a formula and tires the eye |
| "Agree?" or "Comment YES for the PDF" | A genuine question, or the PDF attached | Engagement bait erodes credibility |
| Buzzwords and enthusiasm adverbs | Concrete verbs, nouns and numbers | Jargon hides whether anything happened |
| Identical posts pasted by every employee | Facts plus angles; each person writes their own | Looks coordinated and is ignored |
| Tagging twenty people for reach | Tag those involved | Unwanted tags are spam |
| Automation that comments, messages or connects | The author engages by hand | It breaks LinkedIn's terms and risks the account |
| Engagement pods, bought reactions or followers | Useful posts and real comments | Fake engagement distorts the data and the reputation |
| Client names, figures or screenshots without permission | Ask first, or anonymise properly | Confidentiality and trust |
| A carousel of flattened text images with a one-word caption | Selectable text and a summary in the post | Accessibility and search |
| "This post format gets three times the reach" | Ask for the analytics export | The agent cannot see performance data |

## Verification checklist

- [ ] One named author; every fact, number and quote came from or was confirmed by the user.
- [ ] The first two lines stand alone and are specific.
- [ ] The jargon search is clean, and the post reads naturally aloud.
- [ ] Zero to three hashtags; only involved people are tagged.
- [ ] Carousel pages are readable on a phone, text is selectable, and the post text summarises the document.
- [ ] Images have alt text and videos have captions.
- [ ] Sponsorship and employer relationships are disclosed; nothing confidential is included.
- [ ] Colleague material is facts and angles, not a script.
- [ ] Limits were confirmed in LinkedIn Help or flagged as unverified.
- [ ] Nothing was posted, commented or sent without explicit user confirmation; no automation was used.
- [ ] Performance statements cite data the user supplied.

## Related

- Knowledge: `social-post-formatting`, `social-content-calendar`, `x-and-threads-posts`, `social-media`, `copywriting`, `content-marketing`, `brand-discovery`, `community-management`, `newsletters`.
- Agents: `marketing-strategist` (point and positioning review), `technical-writer` (plain-language edit).
