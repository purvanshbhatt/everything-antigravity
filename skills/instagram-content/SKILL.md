---
name: instagram-content
disable-model-invocation: true
description: >-
  Creates Instagram content format by format: Reels for reach, carousels for
  teaching and saves, Stories for existing followers, captions that work
  before the fold, and the profile basics (name, bio, links, highlights,
  pinned posts). Use when planning or drafting a Reel, carousel, Story
  sequence or caption, choosing which format fits an idea, tidying an
  Instagram profile, or preparing a post for review.
---

# Instagram Content

Instagram is four products behind one profile: Reels are shown mostly to
people who do not follow you, carousels reward depth, Stories talk to people
who already follow, and the profile converts a visitor into a follower. Pick
the format for the job, build it to that format's rules, and get the user's
approval before anything is posted.

**Ground rules.** Sizes, length limits, hashtag caps and feature names are
typical current values and Instagram changes them often, sometimes per account
type or country: confirm them in Instagram's Help Centre and its creator
guidance before relying on them. Nothing is posted, sent or scheduled without
the user's explicit confirmation. No bought followers, bots, follow-unfollow,
engagement pods or impersonation. Paid, gifted and affiliate content uses the
paid partnership label and a plain-word disclosure. Use only music the account
type is licensed to use, footage and photos you have rights to, and people who
consented; label realistic AI-generated images, video or voice where Instagram
or the law requires it. Insights are visible only to the account owner, so
work from what the user exports or screenshots and never state numbers you
were not shown.

## When to use

- "Write a Reel / carousel / Story / caption for ...".
- Deciding whether an idea should be a Reel, a carousel, a single image or a Story.
- A profile that does not say who it is for, or a bio and link that need rewriting.
- Reviewing a batch of drafts before the user approves them.

## When not to use

- Cross-platform strategy and reply playbooks: use `social-media`.
- The month's schedule and briefs: use `social-content-calendar`.
- The shot-by-shot video script: use `short-form-video-scripts`.
- Exact limits and a pre-publish check for several platforms: use `social-post-formatting`.
- Paid placements and boosted posts: use `paid-advertising`.
- Managing comments and direct messages at scale: use `community-management`.

## Workflow

1. **Check the profile first.** A post that works sends people to the profile, so fix it before making content.

   | Element | Default guidance |
   | :--- | :--- |
   | Username | Short, pronounceable, same as other platforms where possible (limit about 30 characters) |
   | Name field | Searchable: name plus what you do, for example "Mara Lopez, Sourdough Teacher" |
   | Bio | About 150 characters: who it is for, what they get, one proof point, one call to action |
   | Links | One primary destination first; several links are allowed, the first gets most taps |
   | Photo | A face or a simple logo that reads at thumbnail size inside a circle |
   | Highlights | Three to six, named by visitor question: Start here, Prices, Reviews, FAQ |
   | Pinned posts | Up to three: the best introduction, the best proof, the current offer |
   | Account type | Professional (creator or business) for Insights; note that business accounts usually get a restricted, commercially licensed music library |

   **Check:** A stranger reading only the name, bio and pinned posts can say who the account is for and what to do next.

2. **Choose the format by job,** using the table under Patterns. If the idea needs motion or a voice, it is a Reel; if it needs to be read or saved, it is a carousel; if it is timely, informal or asks a question of existing followers, it is a Story.

   **Check:** The draft names one format and the reason, and the idea was not forced into a Reel because "Reels get reach".

3. **Build a Reel.** Script it with `short-form-video-scripts`. Defaults: 9:16 at 1080 x 1920, a hook visible in frame one, speech captioned, important content inside the safe area (clear of the top strip, the right-hand buttons and the bottom caption area). Keep it as short as the idea allows; Reels up to about three minutes are typically eligible for recommendation. Export without another app's watermark. Choose a cover whose centre still works when the profile grid crops it to a portrait tile.

   **Check:** The video plays correctly with sound off, the cover text sits in the centre, and the file's size and length match the current spec.

4. **Build a carousel.** Outline before designing:

   - Slide 1: the promise, in large type, readable in the feed.
   - Slide 2: the first real piece of value, because the post may be re-shown opening on it.
   - Middle slides: one idea per slide, a consistent layout, a visual cue to keep swiping.
   - Last slide: a summary and one call to action (save, share, follow, comment).

   Defaults: 4:5 portrait at 1080 x 1350 (3:4 is also accepted), up to 20 slides, the first slide sets the ratio for all. Seven to ten slides suits most teaching posts. Verify exports:

   ```bash
   ffprobe -v error -show_entries stream=width,height -of csv=p=0 slide-01.png
   ```

   **Check:** Every slide has the same dimensions, body text is readable on a phone at arm's length, and each slide has alt text.

5. **Build a Story sequence.** Three to seven frames with a beginning, a middle and an ask: context, the point, proof or a look behind the scenes, then one interactive sticker (poll, question, quiz, link). Stories last 24 hours unless saved to a Highlight; a video frame runs up to about 60 seconds. Keep text out of roughly the top 14% and bottom 20% of the frame.

   **Check:** The sequence makes sense if the viewer sees only frame one, and exactly one frame asks for an action.

6. **Write the caption.** The first line (about 125 characters) is all most people see: make it a second hook, not a repeat of the cover. Then the value in short paragraphs, then one call to action. Use plain words people search for; Instagram search reads captions, the name field and alt text. Add a few specific hashtags at the end and no more (the allowed number has been reduced sharply from the old 30; check the current cap). Links in captions are not clickable, so point to the bio or a Story link sticker.

   **Check:** The first line stands alone, the caption is under the limit (about 2,200 characters), and any disclosure appears before the fold.

7. **Clear rights and disclosure.** Confirm the music source matches the account type, every person shown agreed to appear, reposted content has the owner's permission (credit alone is not permission), partnerships use the paid partnership label, and AI-generated media is labelled where required.

   **Check:** The draft lists the source of each asset and the disclosure status in one line.

8. **Present for approval, then review with the user's data.** Show drafts in an artifact. Post or schedule only after the user confirms. Afterwards, ask for Insights screenshots or an export and compare by format: views and watch time for Reels, saves and shares for carousels, replies and sticker taps for Stories.

   **Check:** Approval is recorded per post, and any performance statement cites what the user supplied.

## Patterns

### What each format is for

| Format | Job | Mostly seen by | Lasts | Judge it by (from the user's Insights) |
| :--- | :--- | :--- | :--- | :--- |
| Reel | Reach new people, show a process or personality | Non-followers and followers | Weeks | Views, watch time, shares, follows |
| Carousel | Teach, compare, tell a step-by-step story | Followers, then others if it is saved and shared | Weeks | Saves, shares, swipe-through |
| Single image | A strong photo, an announcement, a quote | Followers | Days | Likes, shares |
| Story | Daily contact, questions, links, behind the scenes | Existing followers | 24 hours | Replies, sticker taps, link taps |
| Highlight | Permanent answers for profile visitors | Profile visitors | Until removed | Whether visitors stop asking the question |
| Live | Launches, question and answer sessions | Followers who are notified | During, plus the replay | Peak viewers, comments |
| Collab post | Shared audience with a real partner | Both audiences | Weeks | Follows from the partner's audience |

### Caption skeleton

```text
<Second hook: the result, the problem or the opinion, in under 125 characters>

<Two to four short paragraphs of value, one idea each>

<One call to action: save, share, comment with a real question, or link in bio>

#SpecificTag #AnotherSpecificTag #BrandOrSeriesTag
```

### Carousel types that earn saves

| Type | Slide pattern |
| :--- | :--- |
| Checklist | Promise, one item per slide, full list on the last slide |
| Before and after | Result, starting point, each change, result again |
| Mistakes | The cost of the mistake, one mistake and fix per slide |
| Mini guide | Problem, steps in order, common pitfall, summary |
| Myth and truth | Myth on one slide, truth and evidence on the next |

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Make everything a Reel | Pick the format by job | A reading-heavy idea fails as video and thrives as a carousel |
| Repost a video with another app's watermark | Export a clean master | Recycled content with watermarks is recommended less |
| Thirty hashtags or a hashtag comment block | A few specific tags in the caption | The cap has been cut and stuffing reads as spam |
| "Link below" in a caption | Bio link or Story link sticker, kept current | Caption links are plain text |
| Tiny text on carousel slides | Large type, one idea per slide | Most viewing is on a phone |
| Reposting someone's content with "credit to owner" | Ask permission first, or use a collab post | Credit is not a licence |
| Follow-unfollow, pods, giveaways that demand mass follows, bought followers | Collaborations and genuinely useful posts | Fake engagement breaks the rules and ruins the account's data |
| Hiding a partnership in hashtags | Paid partnership label plus "Ad" or "Gifted" up front | Disclosure must be clear and immediate |
| A trending song on a brand's post | Music the account type is licensed for | Commercial use needs commercial rights |
| "This will get more reach" or quoting Insights you have not seen | Ask for the export; label guesses as guesses | Only the account owner can see Insights |

## Verification checklist

- [ ] Name, bio, link, highlights and pinned posts tell a stranger who this is for and what to do.
- [ ] Each post names its format and the reason for choosing it.
- [ ] Reels are 9:16, captioned, watermark-free, with a cover that survives the grid crop.
- [ ] Carousel slides share one size, carry one idea each, and have alt text.
- [ ] Story sequences have one ask and keep text out of the top and bottom strips.
- [ ] Captions lead with a standalone first line and end with one call to action.
- [ ] Sizes, lengths and hashtag limits were confirmed in Instagram's documentation or flagged as unverified.
- [ ] Music, footage, photos and people are licensed or consented; reposts have permission.
- [ ] Partnerships are labelled; AI-generated media is labelled where required.
- [ ] Nothing was posted or scheduled without explicit user confirmation.
- [ ] Performance statements cite data the user supplied.

## Related

- Knowledge: `short-form-video-scripts`, `social-post-formatting`, `social-content-calendar`, `video-captions-and-clipping`, `social-voiceover-and-audio`, `tiktok-content`, `social-media`, `community-management`, `copywriting`, `visual-identity`.
- Agents: `marketing-strategist` (positioning and bio review), `multimedia-producer` (Reel and carousel production).
