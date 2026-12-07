---
name: social-content-calendar
disable-model-invocation: true
description: >-
  Plans a social content calendar a real team can keep: content pillars with a
  target mix, a cadence worked out from available hours, a batch production
  plan for a week or a month, and a one-page brief for every post. Use when
  the user asks for a content calendar, a posting schedule, a monthly content
  plan, a batch day, or post briefs for Instagram, TikTok, LinkedIn, X,
  Threads or YouTube Shorts.
---

# Social Content Calendar

A calendar is a promise about capacity, not a wish list. Work out how many
posts the team can actually make, spread them across a few pillars, batch the
production, and give every slot a brief that someone else could execute
without a meeting.

**Ground rules.** Nothing is scheduled or published without the user's
explicit confirmation. Plan from data the user provides (an analytics export,
a list of past posts); the agent cannot see platform analytics, so label
anything else as a hypothesis, never as a result. Do not plan fake engagement,
bought followers, engagement pods, impersonation or undisclosed sponsorship:
mark every sponsored, gifted or affiliate slot in the calendar so the
disclosure is written into the brief. Platform limits and best posting times
change; confirm them in each platform's own documentation and the account's
own analytics before relying on them.

## When to use

- "Build me a content calendar for next month", "what should we post this week?"
- The team posts in bursts and then goes quiet, and needs a cadence it can hold.
- Turning a launch, event or long-form asset into a sequence of scheduled posts.
- Writing briefs so a designer, editor or freelancer can produce posts unaided.

## When not to use

- Choosing platforms, goals and a reply playbook: use `social-media` first.
- Formatting a finished post for a platform: use `social-post-formatting`.
- Writing the script for a short video: use `short-form-video-scripts`.
- Long-form editorial planning for blogs and SEO: use `content-marketing`.
- Paid campaign flighting and budgets: use `paid-advertising`.

## Workflow

1. **Collect the inputs.** Ask for: platforms in scope, the goal per platform, who makes content and how many hours per week each person has, fixed dates (launches, events, holidays the audience observes, blackout days), existing assets, and an analytics export if one exists. Read any files with `view_file`; do not guess numbers that were not provided.

   **Check:** You can state hours available per week and at least one fixed date, or the user has confirmed there are none.

2. **Set three to five pillars with a target mix.** A pillar is a recurring theme the audience wants and the brand can credibly deliver. Give each a share of the calendar and one example post. Keep direct promotion to roughly one post in five unless the user decides otherwise.

   | Pillar | Share | Audience gets | Example |
   | :--- | :--- | :--- | :--- |
   | Teach | 40% | A skill or answer | "Three ways to fix X" carousel |
   | Show the work | 20% | Trust, behind the scenes | Packing-day Reel |
   | Proof | 20% | Evidence from customers | Customer story with permission |
   | Opinion | 10% | A point of view | Short text post on an industry habit |
   | Offer | 10% | A reason to act | Launch post with one call to action |

   **Check:** Each pillar has a share, the shares total 100%, and none is a format ("Reels") or a platform.

3. **Work out the cadence from capacity.** Use the effort table under Patterns, replacing the defaults with the team's own timings when known.

   ```text
   weekly capacity (hours) x 0.8  = planned hours      (20% held for reactive posts and overruns)
   planned hours / hours per post = posts per week, per format
   ```

   Start at a cadence the team can hold for twelve weeks; a steady three posts a week beats a daily plan abandoned in week three. Reuse counts: one recorded video can become a clip, a carousel and a text post.

   **Check:** Planned production hours fit inside 80% of stated capacity, and the user has agreed the cadence.

4. **Lay out the grid.** Create the calendar as a CSV in the workspace with `write_to_file` (it opens in Google Sheets and Excel), one row per post per platform:

   ```csv
   id,date,time_local,platform,pillar,format,working_title,hook,cta,asset_owner,copy_owner,sponsored,status,brief_path
   2026-W03-01,2026-01-13,09:00,linkedin,Teach,document carousel,Five onboarding mistakes,"We lost 30% of trials on day one",comment,Ana,Raj,no,idea,briefs/2026-W03-01.md
   ```

   Place fixed dates first, then anchor formats on fixed weekdays (for example a tutorial every Tuesday), then fill the gaps to match the pillar mix. Leave at least one open slot a week for reactive posts. Times are placeholders until the account's own analytics say otherwise.

   **Check:** Count rows per pillar; the mix is within ten points of the target and no pillar is missing for more than a week.

5. **Write a brief per post** using the template under Patterns, one Markdown file per row. A brief is finished when a person who was not in the planning session could produce the post from it.

   **Check:** Every row's `brief_path` exists and each brief names one audience, one message, one call to action and its disclosure status.

6. **Plan the batch.** Group work by kind, not by post, so setup happens once: all scripts, then all filming, then all editing, then all captions and alt text, then review. Put the batch plan in an Antigravity task list artifact with an owner and a due date per block, working back from the first publish date and leaving two working days for review.

   **Check:** Each block's hours match step 3, and the review block ends before the first scheduled publish time.

7. **Review and approve.** Present the calendar and briefs as an implementation plan artifact. For a second opinion on mix and sequencing, delegate to the `marketing-strategist` subagent with the pillars, goals and grid. Change `status` to `approved` only when the user says so, and record who approved. Scheduling in a platform or third-party tool is done by the user, or by the agent only after explicit confirmation of that batch.

   **Check:** No row is `scheduled` without an `approved` status and an approver's name.

8. **Close the loop.** At the end of the period, ask the user for an analytics export. Compare by pillar and format, not post by post, then change one thing in the next calendar: a pillar share, a format or a slot. If no export is provided, say that performance was not reviewed.

   **Check:** The next calendar's notes cite the data file each change came from, or state that it is an untested hypothesis.

## Patterns

### Effort per format (defaults; replace with the team's real timings)

| Format | Typical hours, idea to approved | Reuses well as |
| :--- | :--- | :--- |
| Text post or single image | 0.5-1 | Thread opener, Story |
| Carousel or document (6-10 slides) | 2-4 | Text post, short video script |
| Short video, talking head (30-60 s) | 1.5-3 | Clips for three platforms, quote card |
| Short video with b-roll and edits | 3-6 | Carousel of key frames |
| Stories sequence (4-6 frames) | 0.5-1.5 | Highlight |
| Thread (5-10 posts) | 1-2 | Carousel, newsletter section |

### Statuses

`idea` -> `briefed` -> `in production` -> `in review` -> `approved` -> `scheduled` -> `published`, plus `parked` with a reason. Only the user moves a row to `approved`.

### Post brief template

```markdown
# <id> <working title>
- Platform and format:            - Publish: <date, local time>
- Pillar:                         - Goal of this post: <one metric>
- Audience: <one specific person and their situation>
- Single message: <one sentence the viewer should remember>
- Hook: <first line, or first two seconds on screen>
- Outline: <3-6 beats or slides>
- Call to action: <exactly one>
- Assets needed: <footage, photos, logos, screenshots> and who supplies them
- Rights: <music licence, people who appear and their consent, image sources>
- Disclosure: <none | sponsored by X | gifted | affiliate link | AI-generated voice or imagery>
- Link and tracking: <URL with UTM parameters, or "no link">
- Accessibility: <captions for video, alt text for images>
- Reviewer and deadline:
- Reuse plan: <what this becomes on other platforms>
```

### Month shape for a small team

| Week | Focus | Notes |
| :--- | :--- | :--- |
| Week before | Plan, brief, batch-record | One recording session feeds two weeks |
| 1 | Anchor posts plus one reactive slot | Review comments daily |
| 2 | Anchor posts; second batch edit | Mid-month check against the mix |
| 3 | Anchor posts plus launch or event content | Fixed dates take priority |
| 4 | Anchor posts; request the analytics export | Draft next month from what the data shows |

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Plan daily posts because a blog said so | Derive cadence from hours available | Over-planned calendars collapse and the gaps are visible |
| Fill every slot | Hold 20% of capacity and one open slot a week | News, replies and overruns always arrive |
| Calendar rows with only a topic | A brief per row | "Post about the launch" produces a meeting, not a post |
| The same asset pasted to every platform | A reuse plan with a native version for each | Formats, lengths and audiences differ |
| "Best time to post is 9 am" stated as fact | Placeholder times, corrected from the account's analytics | Generic timing tables do not describe this audience |
| Reporting "engagement was up" with no data | Ask for the export, or say it was not reviewed | The agent cannot see platform analytics |
| Sponsored slot with no flag | `sponsored` column and a disclosure line in the brief | Undisclosed sponsorship breaks platform rules and advertising law |
| Giveaway loops, pods or bought followers in the plan | Collaborations and useful posts | Fake engagement gets accounts restricted and corrupts the data |

## Verification checklist

- [ ] Hours available, fixed dates and goals came from the user, not from assumption.
- [ ] Three to five pillars with shares that total 100%; the grid matches the mix within ten points.
- [ ] Planned production fits in 80% of capacity and the user agreed the cadence.
- [ ] Every row has a brief with one audience, one message and one call to action.
- [ ] Sponsored, gifted, affiliate and AI-generated content is flagged in the grid and the brief.
- [ ] Rights for music, images and people are named in each brief.
- [ ] Batch blocks have owners and end before the first publish time.
- [ ] Nothing was scheduled or published without explicit user confirmation.
- [ ] Performance claims cite a data file the user supplied, or are labelled as hypotheses.

## Related

- Knowledge: `social-media`, `social-post-formatting`, `short-form-video-scripts`, `instagram-content`, `tiktok-content`, `linkedin-content`, `x-and-threads-posts`, `content-marketing`, `copywriting`, `community-management`.
- Agents: `marketing-strategist` (pillar mix and sequencing review).
