---
name: worksheets-and-handouts
disable-model-invocation: true
description: >-
  Produces printable worksheets and handouts with separate answer keys:
  question sets that progress from worked example to independent practice,
  parallel versions with varied numbers generated from a seed, accessible
  layout, and DOCX or PDF output that is rendered and checked before printing.
  Use when a teacher asks for a worksheet, practice set, homework sheet,
  revision handout, cloze exercise or versions A and B with keys.
---

# Worksheets and Handouts

Turn an objective into a page students can work on with a pencil: a clear
instruction, a worked example, practice that gets harder in small steps and
room to write. Questions and answer key come from the same source, and the
finished pages are rendered and looked at before anyone prints thirty copies.

**Ground rules.** Protect student privacy (FERPA in the US, GDPR for minors in
the EU and UK): sheets carry a blank name line, never a pre-filled roster, and
no student names or records are sent to external services; word problems use
invented names. The worksheet and its key are drafts; the teacher reviews them
and decides what is handed out. Check every question and answer for accuracy,
and every context for bias and age-appropriateness.

## When to use

- "Make a worksheet on two-step equations with an answer key", "homework sheet for this week's vocabulary".
- Versions A and B of the same practice set, or a fresh set each week from one template.
- A one-page revision handout, knowledge organiser, cloze passage or lab sheet.
- Reformatting a crowded existing sheet so it prints clearly and reads accessibly.

## When not to use

- Graded quizzes and tests with a blueprint: `assessment-design`.
- The lesson around the sheet: `lesson-planning`.
- Tiered or language-adapted versions: decide them with `differentiated-instruction`, then return here for layout.
- Complex Word or PDF manipulation (tracked changes, forms, merging): `docx-documents`, `pdf-toolkit`.
- Slides for projection: `presentation-slides`.

## Workflow

1. **Scope the sheet.** Objective, grade, minutes on task, class or homework, calculator or not, paper size (A4 or Letter), black-and-white or colour printing, single- or double-sided, and whether a DOCX the teacher can edit is wanted alongside the PDF.

   **Check:** The number of items fits the minutes available for the slowest third of the class.

2. **Plan the progression.** Use the item progression table: worked example, completion problems, fluency, variation, application, challenge. Change one thing at a time between neighbouring items so an error shows what the student does not yet control.

   **Check:** You can say what each item adds that the one before it did not.

3. **Generate the items.** For numeric practice use a seeded script (below) so each version is reproducible and the key is computed, never typed. Constrain the generator: no duplicates, intended answer types (whole numbers first, negatives or fractions when planned), and each case the objective covers appears at least once. For text items, write the question and its answer in the same record.

   **Check:** Re-running with the same seed gives the same sheet, and a different seed gives the same difficulty profile.

4. **Write one Markdown source per version.** Header with blank name, date and class lines, title, an "I can" statement, instructions directly above the items they govern, numbered items with answer space, point values only if graded, and a footer with the version code. Emit the key as a second file from the same data.

   **Check:** Item numbers in the key match the sheet exactly, and the key is a separate file.

5. **Apply the layout rules** in the table below through a reference template, not by direct formatting. Keep one template per school or department so every sheet matches.

   **Check:** Body text is at least 12 point, left-aligned, and nothing depends on colour.

6. **Build the files.** DOCX first, then PDF from the DOCX so both have the same layout:

   ```bash
   pandoc worksheet-A.md -o out/worksheet-A.docx --reference-doc=worksheet-template.docx
   soffice --headless --convert-to pdf --outdir out out/worksheet-A.docx
   pandoc key-A.md -o out/key-A.docx --reference-doc=worksheet-template.docx
   ```

   Pandoc turns `$...$` math into native Word equations. If LibreOffice is not installed, see `pdf-toolkit` for other routes to PDF.

   **Check:** Each expected file exists in `out/` and opens without a repair prompt.

7. **Render and look.** Convert pages to images and inspect them with `view_file`:

   ```bash
   pdftoppm -r 80 -png out/worksheet-A.pdf out/worksheet-A-page
   ```

   Look for questions split from their answer space across a page break, cramped working space, clipped tables or equations, missing images and a last page with two stray lines.

   **Check:** Every page was viewed; the page count is what was planned (ideally a multiple of two for double-sided printing).

8. **Verify the content.** Solve every item again without the key, by a second script or by delegating to a subagent that sees only the sheet, and compare with the key. Review names and contexts in word problems for bias, stereotypes and costs or experiences not every child shares. Confirm the reading level suits the grade.

   **Check:** Independent answers match the key on every item.

9. **Hand over.** List the files, the seed for each version and anything the teacher must confirm. Keys go in a teacher-only location, not in a folder or LMS module students can see.

   **Check:** The teacher has reviewed the sheet and key before printing or posting.

## Patterns

### Item progression

| Stage | What it looks like | Share of items |
| :--- | :--- | :--- |
| Worked example | A full solution with each step labelled | 1 |
| Completion | The same kind of problem with some steps left blank | 1-2 |
| Fluency | Straightforward items, one small change at a time | About half |
| Variation | The unknown in a different place, a negative, a zero, a different representation | About a quarter |
| Application | A short context or word problem | 1-3 |
| Challenge and self-check | An open or reverse question ("write an equation whose solution is 4"); a way to check answers | 1 |

### Seeded generator

```python
"""Generate two-step equation items and their answers from one seed."""
import json
import random
import sys


def make_items(seed: int, count: int = 10) -> list[dict[str, int | str]]:
    """Return unique items of the form ax + b = c with whole-number solutions."""
    rng = random.Random(seed)
    items: list[dict[str, int | str]] = []
    seen: set[tuple[int, int, int]] = set()
    while len(items) < count:
        a, x, b = rng.randint(2, 9), rng.randint(-9, 12), rng.randint(1, 20)
        if x == 0 or (a, x, b) in seen:
            continue
        seen.add((a, x, b))
        items.append({"question": f"{a}x + {b} = {a * x + b}", "answer": x})
    return items


if __name__ == "__main__":
    json.dump(make_items(int(sys.argv[1])), sys.stdout, indent=2)
```

Run `python generate.py 41 > items-A.json` (`python3` on Linux and macOS), then render both the sheet and the key from `items-A.json`.

### Markdown skeleton

```markdown
---
title: "Solving two-step equations"
---

Name: ______________________   Date: ____________   Class: ________

**I can** solve equations of the form ax + b = c.

## A. Worked example

3x + 4 = 19. Subtract 4 from both sides: 3x = 15. Divide both sides by 3: x = 5.

## B. Your turn

Solve each equation. Show your working in the space.

1. 2x + 7 = 15

   x = ________

Version A
```

### Layout rules

| Element | Rule |
| :--- | :--- |
| Font | A clear sans-serif, 12-14 point body; 16-18 point for early readers and large print |
| Spacing | Line spacing about 1.5; a blank line between items; generous margins |
| Alignment | Left-aligned with a ragged right edge; no full justification, no centred body text |
| Emphasis | Bold for key words; avoid italics, underlining and capitals for running text |
| Contrast | Dark text on a white or off-white page; must survive a black-and-white photocopier; never colour alone |
| Numbering | Real numbered lists; one question per number; sub-parts as (a), (b) |
| Answer space | Sized to the expected answer and the age: lines for sentences, boxes for working, a grid for graphs |
| Instructions | One action per sentence, with an example, directly above the items |
| Images | Only when the task needs them; alt text in the DOCX; labels in text, not by colour |
| Structure | Heading styles and table header rows, so screen readers and text-to-speech follow the page |
| Pages | A question and its answer space stay together; page numbers and version code in the footer |

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Type the answer key by hand | Compute or store answers with the items | Hand-typed keys drift from the questions |
| Twenty near-identical items | A progression with planned variation | Repetition without variation builds speed, not understanding |
| Shrink the font to fit one page | Cut items or add a page | Small, dense text excludes the students who most need practice |
| Decorative clip art and borders | White space and clear headings | Decoration competes with the task and wastes toner |
| Information carried by colour | Labels, patterns or position | Most copies are black and white, and some students cannot tell the colours apart |
| Print without rendering | View every page as an image first | Page breaks and clipped equations only show in the rendered file |
| Put the key at the bottom of the student file | Separate key file in a teacher-only location | Keys travel with the sheet |
| Pre-fill names from a roster | A blank name line | Rosters are student records |

## Verification checklist

- [ ] Item count fits the time; progression runs from worked example to challenge.
- [ ] Numeric versions come from a recorded seed; the key is generated from the same data.
- [ ] Key numbering matches the sheet; the key is a separate file kept away from students.
- [ ] Layout rules met: font size, spacing, left alignment, contrast, answer space.
- [ ] DOCX and PDF built; every page rendered and viewed; no question split across pages.
- [ ] Every item re-solved independently and matched to the key.
- [ ] Contexts and names reviewed for bias and age-appropriateness; reading level suits the grade.
- [ ] No student names or records anywhere; the teacher reviewed before printing.

## Related

- Knowledge: `lesson-planning`, `assessment-design`, `differentiated-instruction`, `docx-documents`, `pdf-toolkit`, `presentation-slides`, `accessibility-a11y`.
- Agents: `technical-writer`, `accessibility-auditor`.
