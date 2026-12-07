---
name: short-form-video-scripts
disable-model-invocation: true
description: >-
  Writes scripts for Instagram Reels, TikTok and YouTube Shorts: a hook for the
  first two seconds, a beat outline, spoken lines sized to a word budget,
  on-screen text, pacing, one call to action and a timed shot list ready to
  film. Use when the user asks for a Reel, TikTok or Shorts script, a hook, a
  shot list, a storyboard for a vertical video, or wants a long idea cut down
  to 30 or 60 seconds.
---

# Short-Form Video Scripts

A short vertical video has about two seconds to earn the next ten. This skill
turns one idea into a script a person can film today: a hook that is seen,
heard and read at once, a few beats that each change the picture, and a shot
list with times.

**Ground rules.** Length limits, safe zones and feature names differ by
platform and change often; the numbers here are working defaults, so confirm
them in each platform's own documentation before relying on them. The hook
must be paid off in the video: no bait-and-switch, invented results, fake
urgency or engagement bait. Sponsored or gifted videos say so in the first
seconds and use the platform's disclosure tool. Use only music and sounds
licensed for this account type, and voices and faces whose owners consented;
an AI-generated voice or likeness is disclosed where the platform or law
requires it. The agent cannot see retention or view data, so it predicts
nothing and reports nothing it was not given.

## When to use

- "Write me a Reel / TikTok / Short about X", "give me five hooks for this".
- Turning a blog post, podcast answer or product demo into a 15-90 second video.
- A draft feels slow, rambles, or has no clear opening and ending.
- Preparing a shot list so one filming session covers several videos.

## When not to use

- Long-form YouTube scripts, titles and thumbnails: use `youtube-channel`.
- Recording and cleaning the voiceover: use `social-voiceover-and-audio`.
- Captions, safe zones and cutting clips from long footage: use `video-captions-and-clipping`.
- Deciding which videos to make this month: use `social-content-calendar`.
- Animated explainers built in code: use `remotion-motion-graphics`.

## Workflow

1. **Fix the viewer, the promise and the length.** Write one line: "For <specific person>, this video shows <one result> in <length>." One idea per video; a second idea is a second video. Choose length by job: 15-30 seconds for a single tip or reveal, 30-60 for a how-to, 60-90 for a story.

   **Check:** The promise fits in one sentence with no "and".

2. **Write the hook as three layers.** The first two seconds carry a spoken line, a visual that already shows the subject or the result, and on-screen text of seven words or fewer, all at once. Draft at least five hooks from different patterns in the table below and pick the one the rest of the video proves.

   **Check:** With the sound off, frame one still tells the viewer what the video is about; with the picture off, the first line does.

3. **Outline the beats.** Hook, then a one-line reason to keep watching, then two to four beats that each deliver one step or fact, then the payoff, then the call to action. Change something on screen every two to four seconds: angle, crop, b-roll, text card or prop.

   **Check:** Each beat can be said in one breath and delivers something new; deleting any beat would lose information.

4. **Write the spoken lines for the ear.** Short sentences, contractions, concrete nouns, the important word last. No greeting, no "in this video I will". Size it to the word budget below, then read it aloud against a timer and cut until it fits with room to breathe.

   **Check:** A timed read-through lands within two seconds of the target without rushing.

5. **Add on-screen text.** Text supports the voice; it does not transcribe it (captions do that). At most seven words per card, on screen for at least a second and a half, and roughly one second per three words. Keep it inside the safe area, clear of the caption line and the interface.

   **Check:** Every card can be read twice in the time it is on screen.

6. **Choose one call to action** that matches the goal: follow for the next part, save for later, comment with a real question, or visit the link in the bio. Put it in the last two or three seconds, spoken and on screen. If the video is part of a series, name the next part.

   **Check:** There is exactly one call to action and it asks for something the viewer can do in one tap.

7. **Build the timed shot list** using the table format below, one row per shot, with times that add up to the target length. Mark which rows are a-roll (speaking to camera) and which are b-roll, so filming can be batched. Save it with `write_to_file` and present it as an artifact for review.

   **Check:** Row times are contiguous, the last row ends at the target length, and every row names its shot, line and text.

8. **Note the platform differences.** One master script, exported separately for each platform without another platform's watermark. Add trending or library music inside each app, since a licence in one app does not cover another. Write the title or caption per platform with `social-post-formatting`.

   **Check:** The handover lists per-platform length, caption and audio source, with unverified limits flagged.

## Patterns

### Hook patterns

| Pattern | Spoken line shape | Works when |
| :--- | :--- | :--- |
| Result first | "This is the loaf. Here's the one change that got it." | The outcome is visual |
| Problem callout | "If your sourdough comes out flat, check this." | The audience shares a specific pain |
| Mistake | "Stop adding flour when the dough is sticky." | There is a common wrong habit |
| Number | "Three settings I change on every new phone." | The content is a list |
| Question | "Why does restaurant rice taste better?" | The answer is surprising and true |
| In progress | Start mid-action with no introduction | The process is satisfying to watch |
| Opinion | "You don't need a content calendar. You need this." | You can defend the claim in the video |

### Word budget

Natural delivery is about 2.5 words a second; fast short-form delivery is about 3.

| Length | Words spoken | Beats after the hook |
| :--- | :--- | :--- |
| 15 s | 35-45 | 1-2 |
| 30 s | 70-90 | 2-3 |
| 45 s | 110-135 | 3-4 |
| 60 s | 140-180 | 4-5 |
| 90 s | 210-270 | 5-7 |

### Structures

| Type | Beat order |
| :--- | :--- |
| How-to | Result, why it matters, step 1, step 2, step 3, result again, call to action |
| Story | The moment of tension, how we got here, the turn, the outcome, the lesson |
| List | Promise the number, items in rising order of value, call to action |
| Myth and truth | State the myth, why people believe it, what is true, proof, what to do instead |
| Before and after | After, before, the one change, after again |

### Timed shot list (30-second example)

| Time | Shot | Spoken line | On-screen text | Sound |
| :--- | :--- | :--- | :--- | :--- |
| 0:00-0:02 | Close-up, hand lifts lid off a tall loaf | "Flat sourdough? It's probably this." | Flat loaf? Check this | Lid clink |
| 0:02-0:05 | To camera, medium, kitchen | "Your starter isn't ready when it's bubbly. It's ready when it floats." | Bubbly is not ready | Voice |
| 0:05-0:11 | B-roll, spoon of starter dropped in a glass of water, sinks | "Drop a spoonful in water. If it sinks, wait." | Sinks = wait | Voice |
| 0:11-0:17 | B-roll, second glass, starter floats | "If it floats, it's full of gas and it will lift your dough." | Floats = bake | Voice |
| 0:17-0:24 | Split screen, flat loaf and tall loaf | "Same recipe, same oven. The only change was timing." | Same recipe | Voice |
| 0:24-0:30 | To camera, holding the loaf | "Save this for your next bake. Part two is shaping." | Save for bake day | Voice |

About 65 words, six shots, two filmed to camera and four as b-roll.

### Pacing rules

- No dead air at the start: cut the breath before the first word.
- Front-load the proof; do not save the result for the end unless the hook promised a reveal.
- Remove filler words and pauses, but leave one beat of silence before the payoff.
- If the last line links back to the first, the video loops cleanly on replay.
- Film the hook three ways; it is the cheapest thing to test.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| "Hey guys, welcome back, today..." | Start on the result or the problem | The first two seconds decide whether anyone stays |
| A hook the video never pays off | Promise only what the video shows | Bait loses trust and invites reports |
| Two or three ideas in one video | One idea per video, a series for the rest | Each extra idea dilutes the promise |
| On-screen text that repeats every spoken word | Short cards for emphasis, captions for the transcript | Double text crowds a small screen |
| A script written to be read, not said | Read aloud with a timer and rewrite | Written sentences sound stiff and run long |
| Three calls to action | One, at the end | Each added ask lowers the chance of any |
| "Comment YES if you agree" | Ask a real question | Engagement bait is penalised and hollow |
| Claiming "this hook gets more retention" | Say it is a hypothesis; test and read the user's own analytics | The agent has no access to performance data |
| A chart-topping song under a brand video | The platform's commercial library or licensed music | Business use of popular tracks is usually not licensed |
| Cloned voice of a real person without consent | A consenting voice, disclosed if synthetic | Likeness rights and platform rules apply |

## Verification checklist

- [ ] One viewer, one promise, one length, stated in a single sentence.
- [ ] Hook works with sound off and with picture off, and the video pays it off.
- [ ] Spoken word count fits the budget and a timed read-through confirmed it.
- [ ] Something changes on screen at least every four seconds.
- [ ] On-screen text is seven words or fewer per card and inside the safe area.
- [ ] Exactly one call to action, in the final seconds.
- [ ] Shot list times are contiguous and total the target length.
- [ ] Sponsorship is disclosed early; AI-generated voice or likeness is labelled where required.
- [ ] Music, sounds, footage and people shown are licensed or consented for this account.
- [ ] Platform limits were confirmed in current documentation or flagged as unverified.
- [ ] No performance claim was made without data the user supplied.

## Related

- Knowledge: `social-voiceover-and-audio`, `video-captions-and-clipping`, `social-post-formatting`, `social-content-calendar`, `tiktok-content`, `instagram-content`, `youtube-channel`, `video-production-pipeline`, `copywriting`.
- Agents: `multimedia-producer` (filming and edit plan from the shot list).
