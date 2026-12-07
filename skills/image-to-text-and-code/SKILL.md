---
name: image-to-text-and-code
disable-model-invocation: true
description: >-
  Turns screenshots and photos into usable text or code: handwritten notes and
  whiteboards to Markdown, equations to LaTeX, tables to Markdown or CSV,
  diagrams to Mermaid, UI mockups to working HTML or components. Views the
  image, transcribes it, then re-renders the result and compares it with the
  original. Use when the user shares an image and says "type this up",
  "convert this", "what does this say" or "build this screen".
---

# Image to Text and Code

A transcription is a claim about what an image contains, and vision misreads are silent: a 1 for a 7, a dropped minus sign, a table cell shifted one column. This skill converts images in a fixed loop (look, transcribe, render, compare) and marks what it could not read instead of guessing.

**Integrity rule.** Transcribing a problem sheet is fine; solving it is a separate request. If the image is coursework, ask what the course allows before going further, then use `math-problem-solving` or `/socratic-tutor`. If the image shows an assessment in progress (a timer, a proctoring banner, "attempt 1 of 1"), stop and say so. Photos often contain other people's names, faces or student numbers: leave them out of the output unless the user needs them.

## When to use

- A photo of handwritten notes, a whiteboard or a textbook page must become editable Markdown.
- A screenshot of an equation, derivation or matrix is needed in LaTeX.
- A printed or handwritten table is needed as a Markdown table, CSV or spreadsheet.
- A hand-drawn flowchart, state machine, ER diagram or block diagram is needed as Mermaid.
- A UI mockup, wireframe or app screenshot must be rebuilt as HTML/CSS or a component.
- A screenshot of code or of a terminal error must become copyable text.

## When not to use

- The source is a PDF with a real text layer: extract it with `pdf-toolkit`; no vision is needed.
- Many images with one fixed layout must become records (receipts, forms): `structured-extraction`.
- The user wants to know what an image or video shows, not a conversion: `multimodal-understanding`.
- Lecture slides or recordings must become notes: `lecture-notes`.
- Training or running detection and segmentation models: `computer-vision`.
- Designing a screen with no mockup to follow: `ui-ux-design`.

## Workflow

1. **Agree on the target.** Ask in one message: which output format, which file it goes to, and whether the result must be verbatim or may be tidied. Pick the row in the Targets table.

   **Check:** Output format, destination path and fidelity (verbatim or cleaned up) are stated.

2. **Look before transcribing.** Open the image with `view_file` (PNG, JPEG and WebP are read natively by Gemini). Report what it contains, its orientation, and any legibility problems: glare, blur, shadows, cropped edges, several pages in one shot. When small text is unreadable, fix the input instead of guessing. Ask for a retake, or crop and enhance with ImageMagick and view each crop again:

   ```bash
   magick in.jpg -auto-orient -deskew 40% -colorspace Gray -normalize page.png
   magick page.png -crop 1200x800+300+450 +repage region-1.png   # WxH+X+Y
   ```

   Work through dense pages region by region, top-left to bottom-right.

   **Check:** You can state an inventory before writing anything: "12 lines of notes, 3 equations, one table of 5 rows by 4 columns".

3. **Transcribe verbatim first.** Write what is there, not what should be there. Keep the author's wording, spelling, notation and numbers; do not correct the maths or fix "obvious" mistakes. Mark doubt inline: `[?]` straight after a doubtful token, `[illegible]` for an unreadable span, `[cut off]` at an edge. Save with `write_to_file` to the agreed path.

   **Check:** The counts match the inventory from step 2, and every doubtful token carries a marker.

4. **Render the output.** Every target has a renderer in the Targets table. Run it with `run_command`; for web output, serve the page and open it with the browser agent at the mockup's viewport size, then take a screenshot.

   **Check:** The renderer exits with code 0 and produced an image, page or successful parse. Compiling proves syntax only; step 5 checks content.

5. **Compare the render with the source.** Open the rendered result and the original with `view_file` in the same turn and compare element by element, not by overall impression. Read text back line by line against the image, checking numbers, signs, subscripts, superscripts, units and names first, because that is where errors concentrate. For printed text, an OCR pass is a useful independent second reader:

   ```bash
   tesseract region-1.png stdout -l eng
   ```

   Where OCR and your transcription disagree, look at the crop again; do not settle it by majority.

   **Check:** A difference list exists. It is empty, or every item was fixed and step 4 was rerun.

6. **Run the checks that do not need eyes.** Tables: count rows and columns per row, and recompute any totals row. Derivations: check that each line follows from the previous one, with SymPy when available. Diagrams: count nodes and edges. Code: parse or compile it. Report an inconsistency as "possible misread, or an error in the source" and show the spot; do not repair it.

   **Check:** Each applicable check ran and its result is reported.

7. **Hand over with an uncertainty list.** Deliver the file and a short list of every marker: where it sits in the image and the candidate readings ("line 4: `k_1` or `k_l`"). Remove markers only after the user settles them. Any clean-up (expanding abbreviations, fixing grammar, restructuring) is done on request and saved as a second file, so the verbatim version survives.

   **Check:** No marker was dropped without the user seeing it.

## Reference

### Targets

| Source | Output | Render or check | Compare |
| :--- | :--- | :--- | :--- |
| Handwritten or printed text | Markdown | Line-by-line read-back; `tesseract` cross-check for print | Headings, list nesting, every number and name |
| Equation or derivation | LaTeX | `pdflatex -interaction=nonstopmode -halt-on-error eq.tex`, then `pdftoppm -png -r 200 eq.pdf eq` | Signs, sub/superscripts, limits, brackets, fraction structure |
| Table | Markdown table or CSV | Row and column counts; recomputed totals | Merged and empty cells, header row, decimal points |
| Diagram | Mermaid | `npx -y @mermaid-js/mermaid-cli -i d.mmd -o d.png` | Node count, edge count and direction, labels, grouping |
| UI mockup | HTML/CSS or a component | Serve it, open with the browser agent, screenshot | Regions, text strings, spacing, colours, visible states |
| Screenshot of code | Source file | `python -m py_compile f.py`, `node --check f.js`, `npx tsc --noEmit`, `gofmt -l f.go` | Indentation, quotes, characters cut off at the edge |

A minimal wrapper for checking LaTeX:

```latex
\documentclass[preview,border=4pt]{standalone}
\usepackage{amsmath,amssymb}
\begin{document}
\begin{align*}
  \hat{\beta} &= (X^{\top}X)^{-1}X^{\top}y \\
  \operatorname{Var}(\hat{\beta}) &= \sigma^{2}(X^{\top}X)^{-1}
\end{align*}
\end{document}
```

With no TeX installation, render through a KaTeX or MathJax page in the browser agent instead.

### Common misreads

| Looks like | Could also be | How to settle it |
| :--- | :--- | :--- |
| `1` | `l`, `I`, `7`, a vertical bar | The same symbol elsewhere on the page; crop and enlarge |
| `0` | `O`, `o`, `θ` | Is the token a number or a name? |
| `5`, `2`, `6`, `9` | `S`, `Z`, `b`, `g` or `q` | Handwriting of the same author in a clear spot |
| `x` | `×`, `χ` | Whether a multiplication makes sense there |
| `u`, `v`, `w`, `p`, `a` | `μ`, `ν`, `ω`, `ρ`, `α` | The course's notation; ask |
| A missing or faint `-` | A real minus sign | The next line of the derivation |
| `x2` on a wavy baseline | `x^2` or `x_2` | Algebraic or dimensional consistency |
| `1.5` | `15`, `1,5`, a speck on the lens | Units, magnitude, the totals row |
| A value under the wrong header | A shifted or merged cell | Cells per row equals the number of headers |

### UI mockups

- Write an inventory before any code: regions (header, sidebar, content), components, every text string verbatim, approximate colours, relative font sizes and the spacing rhythm.
- Things the image cannot show (hover and error states, responsive behaviour, real data) are questions for the user, not inventions.
- Build static markup first. Screenshot at the mockup's viewport, list the differences, fix, and repeat for at most three passes before asking the user which differences matter.
- Use neutral placeholders for photos, logos and icons. Do not hotlink assets or recreate a brand's artwork.
- For pixel-level comparison that must stay stable over time, hand over to `visual-regression`.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Transcribe a dense page from one glance | Crop into regions and view each | Small text is where misreads happen |
| Silently fix a mistake in the source | Transcribe verbatim and flag it | The error may be yours, or the point of the exercise |
| Guess an unreadable word from context | Write `[illegible]` and ask | A plausible invention is worse than a visible gap |
| Call LaTeX or Mermaid correct because it compiles | Render it and compare with the original | Compiling proves syntax, not content |
| Solve the photographed problem sheet unprompted | Transcribe, then ask what help is allowed | Solving was not requested and may breach course rules |
| Build a UI from what such screens usually look like | Inventory the mockup, build, screenshot, compare | Generic layouts drift from the mockup |
| Accept OCR output unread | Use OCR as a second reader only | OCR fails on handwriting and maths |
| Overwrite the verbatim text during clean-up | Keep both files | The user needs something to check against the source |

## Verification checklist

- [ ] Output format, destination and fidelity were agreed before work started.
- [ ] The image was opened with `view_file`, and unreadable areas were cropped, enhanced or retaken.
- [ ] An inventory was stated first, and the transcription's counts match it.
- [ ] The output was rendered or parsed, and the render was compared with the original element by element.
- [ ] Table totals, derivation steps, node counts or a compile were checked where they apply.
- [ ] Every doubtful reading is marked and was listed for the user with its alternatives.
- [ ] Nothing in the source was corrected silently, and no personal data was copied without need.
- [ ] Coursework was transcribed only, unless the user confirmed what further help is allowed.

## Related

- Workflows: `/socratic-tutor`, `/explain-code`.
- Knowledge: `multimodal-understanding`, `structured-extraction`, `pdf-toolkit`, `diagrams-as-code`, `visual-regression`, `ui-ux-design`, `computer-vision`, `math-problem-solving`, `lecture-notes`, `lab-reports`.
