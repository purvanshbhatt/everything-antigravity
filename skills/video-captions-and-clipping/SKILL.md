---
name: video-captions-and-clipping
disable-model-invocation: true
description: >-
  Turns long video into captioned short clips: transcript to SRT or VTT,
  readable caption cues, frame-accurate cuts and 9:16 reframing with ffmpeg,
  burned-in captions styled to sit inside each platform's safe zone, and
  sidecar caption files. Use when adding subtitles or captions to a video,
  clipping a podcast, webinar or stream into Reels, TikToks or Shorts, fixing
  captions hidden by interface buttons, or converting between SRT and VTT.
---

# Video Captions and Clipping

Much short video is watched with the sound off, and most long video holds a
few moments worth a clip. This skill gets from a long recording to short
vertical clips with accurate captions that the app's buttons do not hide.

**Ground rules.** Safe zones, caption-file support and length limits are
typical current values and each platform changes them: confirm them in the
platform's own documentation or its current safe-zone template before relying
on them. Clip only footage the user owns or has permission to use, with
consent from the people in it, and check that music in the source is licensed
for the new platform too. Never cut or join speech so that someone appears to
say something they did not. Label realistic AI-generated or altered video and
voice where required, and disclose sponsorship. Keep the source file
untouched and write every result to a new file. The agent cannot see view or
retention data, so it does not predict which clip will perform.

## When to use

- "Add captions / subtitles to this video", "make an SRT from this transcript".
- Cutting a podcast, webinar, interview or stream into short vertical clips.
- Captions or titles are covered by the caption text, buttons or profile bar.
- Converting SRT to VTT, retiming captions for a clip, or reframing 16:9 to 9:16.

## When not to use

- Writing a new short video from scratch: use `short-form-video-scripts`.
- Voice cleanup, loudness and music rights: use `social-voiceover-and-audio`.
- Codecs, bitrates, hardware encoders and other conversions: use `ffmpeg-multimedia`.
- Multi-step edit and render pipelines: use `video-production-pipeline` or `/video-render`.
- Speech-to-text model selection and accuracy tuning: use `speech-ai`.
- YouTube chapters, titles and channel strategy: use `youtube-channel`.

## Workflow

1. **Confirm rights and inspect the source.** Ask who owns the footage and whether everyone in it agreed to clips. Then read the file and check that the ffmpeg build can burn subtitles (the `subtitles` filter needs libass):

   ```bash
   ffprobe -v error -show_entries format=duration -show_entries stream=codec_type,codec_name,width,height,r_frame_rate -of default=nw=1 long.mp4
   ffmpeg -hide_banner -filters | grep subtitles      # PowerShell: ffmpeg -hide_banner -filters | Select-String subtitles
   ```

   **Check:** Ownership and consent are stated, you know the resolution and duration, and the `subtitles` filter is listed.

2. **Get a timed transcript.** Extract speech-friendly audio and transcribe it with a tool that returns timestamps: Gemini with audio input, or a local open-source Whisper command line.

   ```bash
   ffmpeg -i long.mp4 -vn -ac 1 -ar 16000 -c:a pcm_s16le audio.wav
   whisper audio.wav --model small --language en --output_format srt
   ```

   Flags vary by tool and version; read its `--help`. Then proofread against the audio: names, numbers, product terms and homophones are where automatic transcripts fail.

   **Check:** A person has read the transcript against the audio, and every name and number is correct.

3. **Shape the cues** to the rules in the Reference table, and save as UTF-8. The two formats differ only slightly:

   ```text
   1
   00:00:00,000 --> 00:00:02,400
   Flat sourdough?
   It's probably this.
   ```

   ```text
   WEBVTT

   00:00:00.000 --> 00:00:02.400
   Flat sourdough?
   It's probably this.
   ```

   SRT (first) numbers each cue and puts a comma before the milliseconds; VTT (second) starts with a `WEBVTT` line and uses a full stop. A blank line separates cues in both. Convert with `ffmpeg -i captions.srt captions.vtt`.

   **Check:** Cue times ascend without overlap, no cue breaks the reading-speed rule, and the file opens in a player in sync.

4. **Choose the clips from the transcript.** Look for passages that start on a strong line, hold one idea, need no earlier context and end on a conclusion, usually 15 to 60 seconds. Log them with `write_to_file` and get the user's choice before cutting:

   ```csv
   id,in,out,seconds,first_line,why_it_stands_alone,status
   c01,00:12:30.0,00:13:15.0,45,"Most people test their starter wrong",complete tip with a result,proposed
   ```

   **Check:** Each proposed clip makes sense to someone who has not seen the full video and does not change the speaker's meaning.

5. **Cut.** Use stream copy for quick review roughs; it starts on the nearest earlier keyframe. Re-encode the chosen clips so the cut is frame-accurate and captions will line up:

   ```bash
   ffmpeg -ss 00:12:30 -to 00:13:15 -i long.mp4 -c copy -avoid_negative_ts make_zero c01_rough.mp4
   ffmpeg -ss 00:12:30 -to 00:13:15 -i long.mp4 -c:v libx264 -crf 18 -preset medium -c:a aac -b:a 192k c01.mp4
   ```

   **Check:** The clip starts on the first word and ends after the last, with no clipped syllables.

6. **Reframe to 9:16.** Crop when one speaker fills the frame; use a blurred background when the whole picture matters (slides, two speakers).

   ```bash
   ffmpeg -i c01.mp4 -vf "crop=ih*9/16:ih,scale=1080:1920" -c:v libx264 -crf 18 -preset medium -c:a copy c01_9x16.mp4
   ffmpeg -i c01.mp4 -filter_complex "[0:v]split=2[a][b];[a]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=20:5[bg];[b]scale=1080:-2[fg];[bg][fg]overlay=(W-w)/2:(H-h)/2[v]" -map "[v]" -map 0:a? -c:v libx264 -crf 18 -preset medium -c:a copy c01_9x16.mp4
   ```

   For an off-centre speaker, set the crop's left edge in pixels: `crop=ih*9/16:ih:X:0`.

   **Check:** The speaker's face stays fully in frame for the whole clip.

7. **Retime the captions for the clip.** Cut the caption file with the same in and out points; times are shifted to start at zero:

   ```bash
   ffmpeg -ss 00:12:30 -to 00:13:15 -i captions.srt c01.srt
   ```

   **Check:** The first cue in `c01.srt` starts near `00:00:00` and matches the first words spoken. If not, transcribe the clip itself instead.

8. **Burn in captions inside the safe zone.** Run from the folder that holds the caption file and use a relative name, because the filter treats `:` and `\` in paths specially.

   ```bash
   ffmpeg -i c01_9x16.mp4 -vf "subtitles=c01.srt:force_style='FontName=Arial,FontSize=12,Bold=1,PrimaryColour=&H00FFFFFF,OutlineColour=&H00000000,BorderStyle=1,Outline=1,Shadow=0,Alignment=2,MarginL=24,MarginR=68,MarginV=100'" -c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p -c:a copy c01_captioned.mp4
   ```

   Style values are measured on a 384 x 288 canvas that is scaled to the frame, so on 1080 x 1920 `FontSize=12` is about 80 pixels and `MarginV=100` lifts the captions clear of the bottom 35%. Colours are `&HAABBGGRR`. The font must be installed, or point the filter's `fontsdir` option at a folder. Once the look is settled, crop, scale and subtitles can share one `-vf` chain to avoid a second encode. Then draw the safe box on a still and look at it:

   ```bash
   ffmpeg -ss 3 -i c01_captioned.mp4 -vf "drawbox=x=65:y=290:w=825:h=960:color=red@0.6:t=4" -frames:v 1 c01_safezone.png
   ```

   **Check:** In the still, every caption line and any title text sits inside the red box, and the text is readable at phone size.

9. **Deliver both forms.** Burned-in captions suit vertical feeds; a sidecar SRT or VTT suits platforms that accept caption uploads, because viewers can switch it off, resize it and translate it. Hand over each clip, its caption file, the clip log and a note of which specs were confirmed, in a walkthrough artifact. Posting is the user's step, or the agent's only after explicit confirmation.

   **Check:** Every clip plays in sync from start to finish, and the source file is unchanged.

## Reference

### Caption cue rules

| Rule | Landscape, sidecar | Vertical, burned in |
| :--- | :--- | :--- |
| Lines per cue | 1-2 | 1-2 |
| Characters per line | Up to about 42 | About 20-25 (three to six words) |
| Duration | 1 to 6 seconds | 1 to 3 seconds |
| Reading speed | At most about 17-20 characters per second | Same |
| Line breaks | At phrase boundaries; never split a name or "the" from its noun | Same |
| Timing | Appears with the first word, clears before a shot change where possible | Same |
| Content | What was said, lightly tidied; speaker labels and sounds such as [music] or [laughter] when they matter | Same |

### Safe zones on a 1080 x 1920 frame (approximate; use each platform's current template)

| Platform | Keep clear at top | At bottom | Left | Right |
| :--- | :--- | :--- | :--- | :--- |
| TikTok | About 130 px | About 480 px, more with a long caption | About 60 px | About 140 px |
| Instagram Reels | About 270 px (14%) | About 670 px (35%) | About 65 px | About 65 px, wider beside the buttons |
| YouTube Shorts | About 290 px (15%) | About 670 px (35%) | About 50 px | About 190 px |
| Instagram and Facebook Stories | About 270 px (14%) | About 380 px (20%) | About 65 px | About 65 px |
| One master for all | 290 px | 670 px | 65 px | 190 px |

The "one master" row leaves a box 825 pixels wide and 960 high starting at x=65, y=290, which is what the `drawbox` check draws.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Publish automatic captions unread | Proofread against the audio | Wrong names and numbers embarrass and mislead |
| Captions along the bottom edge | Lift them clear of the bottom third and the right-hand buttons | The app's caption and buttons cover them |
| Burned-in captions only, everywhere | Add a sidecar file where the platform accepts one | Viewers cannot resize, translate or switch off burned text |
| `-c copy` for the final captioned clip | Re-encode the cut | Keyframe starts throw captions out of sync |
| Joining sentences from different answers | Cut whole thoughts; mark any internal cut visibly | Changing a speaker's meaning is deception |
| Clipping someone else's stream or podcast | Use your own footage or get permission in writing | Reposting others' work infringes and gets removed |
| "This clip will go viral" or a made-up score | Explain why it stands alone; let the user's analytics judge | The agent has no performance data |

## Verification checklist

- [ ] Footage ownership, participants' consent and music rights were confirmed.
- [ ] The transcript was proofread by a person against the audio.
- [ ] Cues meet the line-length, duration and reading-speed rules.
- [ ] SRT and VTT files are UTF-8, in order and in sync in a player.
- [ ] Each clip is self-contained, frame-accurate and true to the speaker's meaning.
- [ ] Vertical clips are 1080 x 1920 with the speaker in frame throughout.
- [ ] Burned-in captions sit inside the safe box in the checked still and are readable on a phone.
- [ ] A sidecar caption file accompanies each clip where the platform accepts one.
- [ ] Safe zones and limits were confirmed in platform documentation or flagged as unverified.
- [ ] AI-altered media and sponsorship are labelled where required.
- [ ] The source file is unchanged, and nothing was posted without explicit user confirmation.

## Related

- Knowledge: `ffmpeg-multimedia`, `video-production-pipeline`, `short-form-video-scripts`, `social-voiceover-and-audio`, `social-post-formatting`, `youtube-channel`, `podcast-production`, `tiktok-content`, `instagram-content`, `accessibility-a11y`.
- Workflows: `/video-render`.
- Agents: `multimedia-producer` (cutting, reframing and caption burn-in).
