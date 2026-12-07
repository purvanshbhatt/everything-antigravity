---
name: social-post-formatting
disable-model-invocation: true
description: >-
  Formats a finished post for each social platform: text length and where it
  truncates, image and video aspect ratios, line breaks, hashtags, alt text,
  link and UTM handling, disclosure placement and a pre-publish checklist. Use
  when adapting one post for Instagram, TikTok, LinkedIn, X, Threads, Facebook
  or YouTube Shorts, when a caption is cut off, an image is cropped badly, or
  before anything is scheduled.
---

# Social Post Formatting

The same idea needs a different shape on every platform: a different length,
crop, first line and link treatment. This skill takes approved copy and assets
and produces one ready-to-paste version per platform, then runs a checklist
before anything goes out.

**Ground rules.** Every limit and size below is a typical current value, given
as a working default. Platforms change them without notice and some differ by
account type or region, so confirm each one in the platform's own help centre
or creator documentation before relying on it, and say which ones you could
not confirm. Nothing is published or scheduled without the user's explicit
confirmation. Sponsored, gifted and affiliate posts carry a clear disclosure;
realistic AI-generated or altered media carries the platform's AI label where
the platform or law requires it. No impersonation of people or brands, and no
tagging of accounts to fake an association.

## When to use

- One approved post has to go out on several platforms.
- A caption is cut off mid-sentence, a link is dead text, or a crop hides the subject.
- Checking a batch of drafts against length, size, alt-text and disclosure rules.
- Building a reusable formatting sheet for a team or a scheduler.

## When not to use

- Deciding what to post and when: use `social-content-calendar`.
- Writing the copy itself: use `copywriting`, or the platform skills `instagram-content`, `tiktok-content`, `linkedin-content` and `x-and-threads-posts`.
- Scripting video: use `short-form-video-scripts`.
- Encoding, cropping or captioning video files: use `video-captions-and-clipping` and `ffmpeg-multimedia`.
- Designing the graphics: use `visual-identity` or `ai-image-generation`.

## Workflow

1. **Gather the source.** Collect the approved master copy, the assets, the destination link, the list of target platforms, and the disclosure status (none, sponsored, gifted, affiliate, AI-generated). Read files with `view_file`.

   **Check:** Each target platform is named and the disclosure status is stated, not assumed.

2. **Confirm the specs you will rely on.** For each target platform, open its help centre or creator documentation and check the limits in the Reference table that matter for this post. Note the date checked. If you cannot reach the documentation, tell the user the values are unverified defaults.

   **Check:** The output lists, per platform, "confirmed on <date>" or "unverified default".

3. **Fit the text.** Put the hook and any disclosure inside the part shown before truncation. Cut, do not squeeze: write a shorter version rather than abbreviating. Count characters with a tool, not by eye:

   ```bash
   node -e "const s=require('fs').readFileSync(process.argv[1],'utf8').trim();console.log([...s].length)" post-x.txt
   ```

   This counts Unicode code points and works in bash and PowerShell. X counts differently: every URL counts as 23 characters, and emoji and CJK characters count as two, so leave headroom.

   **Check:** Every version is under its limit with the link included, and the first line makes sense on its own.

4. **Set line breaks and structure.** One idea per paragraph, one to three lines each, with a blank line between paragraphs. Use plain hyphens or numbers for lists. Keep emoji few and at line ends, where a screen reader will not interrupt a sentence. Never use Unicode "fancy font" characters for bold or italics.

   **Check:** Paste the text into a plain-text editor; it still reads correctly with no styling.

5. **Size the media.** Export each asset at the platform's ratio rather than letting the platform crop it. Verify the real dimensions:

   ```bash
   ffprobe -v error -select_streams v:0 -show_entries stream=codec_name,width,height,r_frame_rate -show_entries format=duration -of default=nw=1 clip.mp4
   ```

   Keep faces, text and logos inside the central safe area of vertical video (see `video-captions-and-clipping`). Upload H.264 video with AAC audio in an MP4 container unless the platform says otherwise.

   **Check:** Width, height and duration match the target platform's row, and nothing important sits under interface elements.

6. **Add hashtags, mentions and alt text.** Follow the Reference tables. Write alt text for every image and a caption file or burned-in captions for every video with speech.

   **Check:** Every image has alt text that would let someone who cannot see it understand the post; hashtags are in CamelCase and within the platform's count.

7. **Handle the link.** Add UTM parameters, then test the full URL in a private browser window. Place the link where that platform makes it clickable (Reference table) and make sure any "link in bio" really points to the destination today.

   ```text
   https://example.com/guide?utm_source=linkedin&utm_medium=social&utm_campaign=spring-guide&utm_content=carousel-01
   ```

   **Check:** The tagged URL loads the right page, and the link preview shows the intended title and image.

8. **Run the pre-publish checklist** at the end of this file on every version, and present the versions side by side in an artifact for approval. Publish or schedule only after the user confirms that batch.

   **Check:** The user approved the exact text and media that will go out.

## Reference

### Text (typical values; confirm before relying on them)

| Platform | Limit | Shown before "more" | Hashtags | Clickable link |
| :--- | :--- | :--- | :--- | :--- |
| Instagram | 2,200 characters | About 125 characters | A few specific ones; the cap has been cut sharply from the old 30, check the current number | Not in captions; bio links and the Story link sticker |
| TikTok | About 4,000 (was 2,200) | One to two lines | 3-5 specific | Not in captions; bio link depends on account eligibility |
| LinkedIn | 3,000 | About 200 characters, roughly three lines | 0-3 | Yes, with a preview card |
| X | 280 on standard accounts; longer on paid tiers | All of it | 0-2 | Yes; each counts as 23 characters |
| Threads | 500, plus an optional long text attachment | All of it | One topic tag | Yes |
| Facebook | Very long (tens of thousands) | About three lines | 0-3 | Yes, with a preview card |
| YouTube Shorts | Title 100; description 5,000 | Title only | Up to 3 shown; too many and all are ignored | Not clickable in Shorts descriptions or comments |

### Media (typical values; confirm before relying on them)

| Placement | Ratio | Pixels | Notes |
| :--- | :--- | :--- | :--- |
| Vertical video: Reels, TikTok, Shorts, Stories | 9:16 | 1080 x 1920 | Maximum length differs by platform; around three minutes is a common ceiling for discovery feeds |
| Instagram feed image or carousel | 4:5 (3:4 also accepted) | 1080 x 1350 | Up to 20 slides; the first slide sets the ratio for all; check how the profile grid crops it |
| Square, accepted almost everywhere | 1:1 | 1080 x 1080 | The safe fallback |
| LinkedIn document carousel | 4:5 or 1:1 | 1080 x 1350 | Uploaded as a PDF |
| X image | 16:9 or 1:1 | 1600 x 900 | Up to four images per post |
| Link preview image (Open Graph) | 1.91:1 | 1200 x 630 | Set on the web page, not in the post |
| TikTok photo post | 9:16 or 4:5 | 1080 x 1920 | Up to 35 images |

### Alt text

- Say what the image shows and why it matters to this post, in one or two sentences. Include any text that appears in the image.
- Skip "image of" and "photo of"; do not stuff keywords or repeat the caption.
- Charts: state the takeaway and the key numbers, not every data point.
- Typical field limits: Instagram about 100 characters, LinkedIn about 300, X 1,000. Write the short version first.
- The field is usually under an "Alt" button on the image or in the post's accessibility or advanced settings; menus move, so look rather than assume.

### Hashtags and mentions

- Specific beats broad: `#SourdoughStarter`, not `#food`. Capitalise each word so screen readers can pronounce it.
- Put hashtags at the end, never inside sentences. Check a tag's feed before using it; some are banned or mean something else.
- Mention only accounts genuinely involved in the post. Tagging strangers for reach is spam.

### Disclosure placement

- Use the platform's paid-partnership or branded-content tool where one exists, and also say it in words at the start of the caption: "Ad", "Sponsored by ..." or "Gifted by ...".
- A disclosure buried after "more", hidden among hashtags, or vague (`#sp`, `#collab`, `#partner`) does not count as clear.
- Affiliate links are disclosed next to the link.
- Turn on the platform's AI label for realistic generated or altered images, video or voice.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Paste one caption everywhere | Write one version per platform | Truncation points, link rules and tone all differ |
| Quote limits from memory as fact | Confirm in the platform's documentation and note the date | Limits change and differ by account type |
| Unicode bold or script "fonts" | Plain text and line breaks | Screen readers read them as symbols or skip them; search cannot index them |
| A wall of 30 hashtags | A few specific ones in CamelCase | Reads as spam; platforms have cut what they allow |
| "Link in bio" with a stale bio link | Update the bio first, then post | The post sends people nowhere |
| Disclosure after the fold | Disclosure in the first line plus the platform label | Readers must see it without tapping |
| Upload 16:9 and let the app crop | Export at the target ratio | Automatic crops cut off heads and text |
| Skipping alt text or writing "image" | Describe content and purpose | People using screen readers get nothing otherwise |
| Generic link shortener | Full URL or a branded short domain | Hidden destinations lower trust and can be blocked |

## Verification checklist

Pre-publish, for each platform version:

- [ ] Limits used were confirmed in the platform's documentation, or flagged as unverified defaults.
- [ ] Character count is under the limit; the hook and any disclosure sit before the truncation point.
- [ ] Spelling, names, handles, prices and dates were checked against the source.
- [ ] Media matches the platform's ratio and resolution; nothing important is under interface elements.
- [ ] Every image has alt text; every video with speech has captions.
- [ ] Hashtags are few, relevant, CamelCase and checked; mentions are genuine.
- [ ] The link has UTM parameters, was tested, and is placed where it is clickable.
- [ ] Sponsored, gifted and affiliate content is disclosed in words and with the platform's label; AI-generated media is labelled where required.
- [ ] Music, images and footage are licensed for this use; people shown have consented.
- [ ] The user approved this exact version before it was published or scheduled.

## Related

- Knowledge: `social-content-calendar`, `instagram-content`, `tiktok-content`, `linkedin-content`, `x-and-threads-posts`, `short-form-video-scripts`, `video-captions-and-clipping`, `social-media`, `copywriting`, `accessibility-a11y`, `ffmpeg-multimedia`.
- Agents: `marketing-strategist` (copy review before approval).
