---
name: lecture-notes
disable-model-invocation: true
description: >-
  Turns lecture recordings, videos, slide decks and PDFs into structured notes:
  an outline with timestamps or page references, definitions, formulas, worked
  examples, a short summary and a list of open questions. Marks anything
  unclear instead of guessing and spot-checks the notes against the source. Use
  when the user says "take notes on this lecture", "summarise this recording",
  "notes from these slides" or "what did the lecturer say about".
---

# Lecture Notes

Notes are useful only if the student can trust them and can get back to the source. Every statement in notes produced with this skill points at a moment in the recording or a page of the slides, gaps are marked as gaps, and the lecturer's content is kept apart from anything added.

**Permission and privacy rule.** Before processing anything, ask whether the student may record and process this lecture: institution policy, the lecturer's consent, or an accessibility accommodation. A recording holds other people's voices and names. Keep files on the local machine where possible, do not send a recording or slides to an online service without that permission, leave classmates' names and personal remarks out of the notes, and do not pass notes or transcripts on when course materials are restricted. Summarise slides and readings; do not reproduce them wholesale.

## When to use

- A recording (audio or video) of a lecture, seminar or tutorial must become notes.
- A slide deck or PDF handout must become notes, alone or aligned with a recording.
- Rough typed or handwritten notes need cleaning up and merging with the slides.
- The student needs to find where in a long recording a topic was covered.
- Catching up on a missed class from the official materials.

## When not to use

- Building the transcription pipeline itself (model choice, diarization, streaming): `speech-ai`.
- Cutting, converting or repairing media files: `ffmpeg-multimedia`.
- Merging, splitting or running OCR on PDFs: `pdf-toolkit`.
- The only input is photos of a whiteboard: `image-to-text-and-code`.
- Turning finished notes into revision material: `study-guides-and-flashcards`.
- Minutes of a work meeting with decisions and owners: `meeting-facilitation`.
- A graded lecture summary or reflection: the student writes it; coach with `essay-coaching`.

## Workflow

1. **Inventory the inputs and the permission.** List the files with `list_dir` and record type, duration or page count, and language. Ask for the course, the lecture number and date, what the notes are for (catching up, revision, reference) and the preferred length.

   ```bash
   ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 lecture.mp4
   pdfinfo slides.pdf
   ```

   **Check:** Every input has a short ID (`REC`, `SL`) and a length, and the permission answer is recorded.

2. **Get text with locators.**

   - **Recording.** Extract mono 16 kHz audio, then transcribe it with segment timestamps using the approach in `speech-ai`; a local open speech model keeps the audio on the machine. Keep the timestamped transcript (VTT, SRT or JSON) as the record.

     ```bash
     ffmpeg -i lecture.mp4 -vn -ac 1 -ar 16000 lecture.wav
     ```

   - **Slides or PDF.** Extract the text layer, then render and view every page that has figures, equations or little text, because the text layer misses them.

     ```bash
     pdftotext -layout slides.pdf slides.txt          # pages are separated by form feeds
     pdftoppm -png -r 100 -f 12 -l 12 slides.pdf page  # then view_file on the PNG
     ```

   - **Board work or screen content in a video.** Grab a frame where the transcript says "as you can see" or "this diagram", and read it with `view_file`.

     ```bash
     ffmpeg -ss 00:12:30 -i lecture.mp4 -frames:v 1 frame-1230.png
     ```

   **Check:** The transcript has timestamps throughout and its last one is close to the duration; the extracted page count equals the `pdfinfo` page count.

3. **Align recording and slides** when both exist. Match slide titles and keywords to transcript segments and build a table of slide to start time. Mark uncertain matches instead of forcing them. Note slides that were never discussed and stretches of talk with no slide.

   **Check:** The table accounts for every slide, with a time or "not discussed".

4. **Segment into topics.** Use slide section headings and the lecturer's signposts ("next", "to summarise", "the second reason"); expect 5 to 12 segments per hour. For a recording longer than about an hour, split at topic boundaries and give each chunk to a subagent together with the template and the rules of step 5, then merge the results and write the summary yourself.

   **Check:** The segments cover the whole duration or page range with no gaps and no overlaps.

5. **Write the notes** from the template with `write_to_file`. Each segment gets its main points in concise wording, definitions and formulas exactly as given (symbols checked against the slide image or a frame), examples with the steps the lecturer worked, emphasis signals ("this will be on the exam", a repeated point), and references the lecturer named. Four rules apply:

   - Every bullet carries a locator such as `[12:30]` or `[SL p.8]`.
   - Inaudible or doubtful content is written as `[unclear 31:05: "...stochastic(?) gradient..."]`, never smoothed over.
   - Anything that was not said or shown, such as a clarification from general knowledge, goes on a separate line starting `Added:`, and only where it helps.
   - The lecturer's opinions and asides are attributed to the lecturer, not stated as fact.

   **Check:** No bullet lacks a locator, and the number of `[unclear]` items is reported.

6. **Summarise and list open questions.** Write the summary last, from the notes: five to eight sentences on what the lecture established and how it connects to the previous one. Add key terms. Open questions hold what the lecturer left open, what was unclear in the recording, places where slides and speech disagree, and what the student should ask or look up. List readings, deadlines and problem sets with their locators.

   **Check:** Every summary sentence traces to a notes bullet, and every deadline or reading has a locator.

7. **Spot-check against the source.** Take at least five bullets, or 10% if that is more, weighted towards numbers, formulas, definitions, dates and deadlines. Go to each locator and confirm the content. Check every formula against the slide image, not only the text layer, and check names and technical terms against the slides' spelling. More than one failure in the sample means rechecking the affected segments in full.

   **Check:** The sample, with pass or fail for each item, is shown to the user, and failures are fixed.

8. **Hand over.** Give the paths of the notes and the transcript, the list of unclear items, and a next step such as `study-guides-and-flashcards`. Ask before deleting intermediate audio and frames, and name the files.

   **Check:** The user knows where everything is, and intermediate files were deleted or kept by their choice.

## Reference

### Notes template

```markdown
# COURSE, Lecture N: Title
Date: YYYY-MM-DD | Lecturer: ... | Sources: REC (52:10), SL (34 pages)

## Summary
Five to eight sentences.

## Outline
1. [00:00] [SL p.1-4] First topic
2. [09:40] [SL p.5-11] Second topic

## Notes
### 1. First topic [00:00-09:40] [SL p.1-4]
- Point in plain words. [03:12]
- **Definition, term:** as given. [SL p.3]
- **Formula:** $...$ with the meaning of each symbol and when it holds. [SL p.4]
- **Example:** the steps as worked in the lecture. [06:20]
- Emphasised: "..." [08:55]
- [unclear 07:41: "..."]
- Added: a clarification that was not in the lecture.

## Key terms
## Open questions
## To do: readings and deadlines, each with a locator
```

### Locators

| Source | Format | Note |
| :--- | :--- | :--- |
| Recording | `[mm:ss]` or `[h:mm:ss]`; ranges for sections | Point at the start of the sentence |
| Slides or PDF | `[SL p.8]`, the PDF page number | Say so if printed slide numbers differ from PDF pages |
| Both | `[12:30] [SL p.8]` | Give both when the alignment is certain |
| A reading the lecturer mentioned | As the lecturer cited it | Not verified unless it was opened |

### Speech-to-text failure modes

| Problem | Sign | Handling |
| :--- | :--- | :--- |
| Technical terms and names misheard | An odd word next to a slide keyword | Correct from the slide's spelling; otherwise `[unclear]` |
| Invented text over silence or music | Fluent sentences where nobody speaks; a phrase repeated many times | Check that timestamp; delete |
| Numbers and negations ("can", "can't") | Single-word errors with large consequences | Always include them in the spot-check |
| Equations read aloud | "x squared over two plus one" is ambiguous | Take the formula from the slide or a frame |
| Questions from the audience off-microphone | Gaps and half sentences | Note "audience question, inaudible" |
| Several speakers | Answers attributed to the wrong person | Attribute only when it is clear |
| Timestamps drifting from the audio | Locators that land late | Verify one timestamp near the end of the file |

### Length guide

| Purpose | Length per lecture hour | Contents |
| :--- | :--- | :--- |
| Catching up | About one page | Outline, main points, to-do items |
| Exam revision | Two to three pages | All definitions, formulas, worked examples, emphasis signals |
| Reference | Longer, still not a transcript | The above plus examples in full and the lecturer's asides |

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Write notes from slide titles and fill in the rest | Work from the transcript and slide content, with locators | Filled-in content is invention, however plausible |
| Smooth over an inaudible passage | Mark `[unclear mm:ss]` | The gap may be the sentence that mattered |
| Blend your own explanations into the lecture content | Separate `Added:` lines | The student must know what the course actually said |
| Trust the PDF text layer for formulas | View the slide image | Equations and figures are missing from it |
| Process a two-hour transcript in one pass | Segment, delegate chunks to subagents, merge | Later sections come out thin and details blur |
| Produce notes as long as the transcript | Choose the length by purpose | A transcript with bullets is not notes |
| Upload a recording to an online service by default | Ask permission; prefer local processing | Other people's voices and restricted materials |
| Skip the spot-check | Sample 10%, weighted to numbers and formulas | Errors cluster in the content that matters most |
| Copy slides wholesale | Summarise; quote only definitions and formulas | Copyright, and copying is not studying |

## Verification checklist

- [ ] Permission to record and process was asked and recorded.
- [ ] Each input has an ID and a length; transcript and page counts match the sources.
- [ ] Every notes bullet has a timestamp or page locator.
- [ ] Unclear passages are marked, not guessed, and their count was reported.
- [ ] Added explanations are labelled `Added:` and separate from lecture content.
- [ ] Formulas, names and technical terms were checked against slide images.
- [ ] A spot-check sample with pass or fail results was shown to the user.
- [ ] The summary, open questions and to-do list trace to the notes.
- [ ] No classmates' names or personal remarks appear, and intermediate files were handled as the user chose.

## Related

- Workflows: `/socratic-tutor`.
- Knowledge: `speech-ai`, `ffmpeg-multimedia`, `pdf-toolkit`, `multimodal-understanding`, `image-to-text-and-code`, `study-guides-and-flashcards`, `exam-prep`, `essay-coaching`, `meeting-facilitation`, `knowledge-management`.
