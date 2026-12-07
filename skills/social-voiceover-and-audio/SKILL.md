---
name: social-voiceover-and-audio
disable-model-invocation: true
description: >-
  Produces voiceover and audio for social video: scripts written for the ear,
  a simple recording setup, cleanup and two-pass loudness normalization with
  ffmpeg, music ducking under speech, music and sound licensing, and consent
  and disclosure for AI-generated voices. Use when writing or recording a
  voiceover for a Reel, TikTok or Short, fixing quiet, noisy or uneven audio,
  choosing music a brand may use, or using a synthetic voice.
---

# Social Voiceover and Audio

Viewers scroll past bad sound faster than bad pictures. This skill covers the
audio path for a short video: words that sound right spoken, a clean
recording, repeatable cleanup and loudness with ffmpeg, music under the voice,
and the rights and disclosures that keep the video online.

**Ground rules.** Loudness targets, music libraries and labelling rules differ
by platform and change: the values here are common working defaults, so
confirm them in each platform's own documentation and music terms before
relying on them. Use only music and sound effects licensed for this account
type, purpose and platform, and keep the proof. Record or synthesise only
voices whose owners gave consent; never clone a real person's voice without
written permission. Disclose AI-generated voice or likeness wherever the
platform or the law requires it, and when in doubt, disclose. Sponsored videos
say so. Never overwrite the original recording; write every step to a new
file. This is production guidance, not legal advice.

## When to use

- Writing a voiceover script for a 15-90 second video, or fixing one that sounds stiff.
- A recording is quiet, noisy, boomy, clipped or uneven between takes.
- Mixing a voice with background music so the words stay clear.
- Deciding whether a track or sound may be used, especially for a business account.
- Using text-to-speech or a cloned voice and needing to know what to disclose.

## When not to use

- The video's hook, beats and shot list: use `short-form-video-scripts`.
- Long-form shows, multi-speaker editing and RSS: use `podcast-production`.
- Generating music or sound effects with models: use `generative-audio`.
- Choosing or building speech-to-text and text-to-speech systems: use `speech-ai`.
- Captions and subtitle files: use `video-captions-and-clipping`.
- General encoding and container questions: use `ffmpeg-multimedia`.

## Workflow

1. **Write for the ear.** Rewrite the script so it works spoken once at speed:

   - One idea per sentence, about fifteen words at most, subject before verb.
   - Contractions and everyday words; repeat the noun rather than "it" or "this".
   - Numbers rounded and written as said ("about a third", not "32.7%").
   - No brackets, abbreviations or lists of three long items; avoid clusters of "s" and "sh".
   - The important word at the end of the sentence, where the voice lands.
   - Budget about 2.5 words per second: 75 words for 30 seconds.

   Lay it out one sentence per line with pauses marked `/` and a pronunciation note for names. Read it aloud against a timer.

   **Check:** A timed read-through fits the target length without rushing, and nothing made you stumble.

2. **Set up and record.** A soft room beats an expensive microphone: record facing clothes or curtains, with fans and notifications off, the microphone a hand's width from the mouth and slightly to one side. Record mono WAV at 48 kHz, 24-bit if the device allows, with speech peaking between -12 and -6 dBFS. Capture ten seconds of silence (room tone) first and record each line twice. Convert phone recordings without changing the original:

   ```bash
   ffmpeg -i raw.m4a -ac 1 -ar 48000 -c:a pcm_s24le vo_raw.wav
   ffmpeg -hide_banner -i vo_raw.wav -af volumedetect -f null -
   ```

   **Check:** `max_volume` is below 0 dB (ideally around -6 to -3), and the room tone's `mean_volume` is far below the speech.

3. **Edit, then clean.** Choose takes and cut breaths and mistakes first; processing comes after. Then apply a light chain: remove rumble, reduce steady noise, even out level.

   ```bash
   ffmpeg -i vo_edit.wav -af "highpass=f=80,afftdn=nr=10:nf=-45,acompressor=threshold=-18dB:ratio=3:attack=5:release=100" -c:a pcm_s24le vo_clean.wav
   ```

   Set `nf` near the room tone's measured `mean_volume` (allowed range -80 to -20). If the voice starts to sound watery, lower `nr` or drop `afftdn`; a little noise is better than artefacts.

   **Check:** On headphones, the voice sounds natural, consonants are intact and the noise does not pump between words.

4. **Normalise loudness in two passes.** A common default for social video is -14 LUFS integrated with a true peak of -1 dBTP; platforms apply their own processing and most do not publish a target, so confirm where they do. Measure, then apply the measured values:

   ```bash
   ffmpeg -hide_banner -i vo_clean.wav -af loudnorm=I=-14:TP=-1:LRA=11:print_format=json -f null -
   ffmpeg -i vo_clean.wav -af loudnorm=I=-14:TP=-1:LRA=11:measured_I=-23.1:measured_TP=-4.2:measured_LRA=6.3:measured_thresh=-33.5:offset=0.3:linear=true -ar 48000 -c:a pcm_s24le vo_master.wav
   ```

   Replace the `measured_*` and `offset` numbers with those printed by the first command. Very short clips (a few seconds) measure unreliably; normalise the full voiceover, not single lines.

   **Check:** A fresh measurement of `vo_master.wav` reports integrated loudness within 1 LU of the target and true peak at or below -1 dBTP.

5. **Add music under the voice.** Clear the licence first (step 6). Duck the music whenever the voice speaks, then mix:

   ```bash
   ffmpeg -i vo_master.wav -i music.wav -filter_complex "[0:a]asplit=2[vo][key];[1:a]volume=-12dB[bed];[bed][key]sidechaincompress=threshold=0.05:ratio=8:attack=20:release=400[duck];[vo][duck]amix=inputs=2:duration=first:normalize=0[mix]" -map "[mix]" -c:a pcm_s24le mix.wav
   ```

   Music with vocals fights a voiceover; prefer instrumental beds. Re-run the two-pass normalisation on `mix.wav`, because adding music changes the loudness, then attach it to the picture without re-encoding the video:

   ```bash
   ffmpeg -i video.mp4 -i mix_master.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -shortest final.mp4
   ffmpeg -hide_banner -nostats -i final.mp4 -af ebur128=peak=true -f null -
   ```

   If music will be added inside the platform's app instead, export voice only and set the music level there.

   **Check:** Every word is intelligible on a phone speaker at low volume, and the summary shows the target loudness and a true peak at or below -1 dBTP.

6. **Clear music and sound rights** with the licensing table below. Record, for each track and effect: title, source, licence type, what it covers (commercial use, which platforms, paid ads), and where the receipt or certificate is stored. If the user wants a well-known song on a business or sponsored video, say plainly that this needs licences they almost certainly do not have, and offer cleared alternatives.

   **Check:** Every audio element in the mix has a line in the rights log, and none relies on "credit given" or "only a few seconds".

7. **Handle synthetic voices properly.** For a stock text-to-speech voice, check that the tool's terms allow this commercial use. For a cloned voice, obtain the speaker's written consent naming the uses, the duration and how to withdraw it; never clone public figures, colleagues or customers without it. Turn on the platform's AI-generated or altered-content label wherever it is required or the voice could be taken for a real person, and add a plain line such as "Voiceover generated with AI" on screen or in the caption. Laws on synthetic media and voice likeness vary by place; check those that apply to the audience.

   **Check:** The handover states the voice's source, the consent or licence behind it, and exactly how and where it is disclosed.

8. **Hand over.** Deliver the master audio, final video, script, rights log and disclosure notes in a walkthrough artifact. Publishing is the user's step, or the agent's only after explicit confirmation.

   **Check:** Original recordings are untouched, and every delivered file is named in the walkthrough.

## Reference

### Fault finder

| Symptom | Likely cause | Fix |
| :--- | :--- | :--- |
| Crackle on loud words | Clipped at recording | Re-record lower; clipping cannot be truly repaired |
| Hollow, echoey voice | Hard, empty room | Re-record closer to the microphone among soft furnishings |
| Voice drowned by music | Bed too loud or has vocals | Lower the bed, duck harder, choose an instrumental |

### Music and sound licensing

| Source | Usually covers | Watch for |
| :--- | :--- | :--- |
| A platform's in-app library | Use inside that app, often only for personal accounts | Business accounts are limited to a commercial library; the licence does not follow the video to other platforms or to ads |
| Stock or subscription library | What the licence text says | Commercial use, which platforms, paid ads, client work, what happens when the subscription ends, copyright-claim clearance |
| Creative Commons | Depends on the letters | BY needs credit; NC rules out commercial use; ND rules out adaptations, and setting music to video is generally treated as one; SA binds your work to the same licence |
| Public domain or CC0 | Free use of that specific work | An old composition can be free while a modern recording of it is not |
| Commissioned or self-made | Whatever the written agreement says | Get the rights in writing from composers, session players and voice artists |
| A commercially released song | Nothing, without a deal | Needs a synchronisation licence from the publisher and a master licence from the label; covers still need the first |
| AI-generated music or effects | The tool's terms | Commercial-use tier; prompts that imitate a named artist |

No number of seconds is safe to use unlicensed, credit is not a licence, and "royalty-free" means no per-use royalty, not free of conditions.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Single-pass `loudnorm` on the final | Two passes with measured values and `linear=true` | One pass changes level over time and can pump |
| A hit song under a brand's video | Commercial library or licensed stock, receipt kept | Mutes, takedowns and claims |
| "Credit to the artist" or "under ten seconds" as a licence | An actual licence | Neither is a legal permission |
| Cloning a founder's or celebrity's voice from clips | Written consent, or a licensed stock voice | Likeness rights and platform rules |
| Passing a synthetic voice off as a real person | Platform label plus a plain statement | Required by several platforms and by law in some places |

## Verification checklist

- [ ] The script was read aloud and timed; it fits the word budget.
- [ ] The raw recording is mono, unclipped and kept unmodified.
- [ ] Cleanup is light and sounds natural on headphones and a phone speaker.
- [ ] The final mix was normalised in two passes and re-measured; loudness and true peak are recorded.
- [ ] Speech stays intelligible over music at low volume.
- [ ] Every track and effect has a rights-log entry with licence scope and proof.
- [ ] Voices are consented in writing or licensed for this use.
- [ ] AI-generated voice or likeness is labelled in the platform and stated in words where required.
- [ ] Loudness targets and music rules were confirmed in platform documentation or flagged as unverified.
- [ ] Nothing was published without explicit user confirmation.

## Related

- Knowledge: `short-form-video-scripts`, `video-captions-and-clipping`, `podcast-production`, `ffmpeg-multimedia`, `generative-audio`, `video-production-pipeline`, `tiktok-content`, `instagram-content`.
- Agents: `multimedia-producer` (recording, mix and export).
