---
name: lms-course-setup
disable-model-invocation: true
description: >-
  Organizes a course in Google Classroom, Canvas or Moodle: a module or topic
  structure that mirrors the syllabus, naming conventions, gradebook
  categories and weights, content imports and course copies, and bulk creation
  of assignments from CSV or the platform API with a dry run first. Use when a
  teacher is building or copying a course shell, importing quizzes or
  cartridges, fixing gradebook weights or creating many items at once.
---

# LMS Course Setup

Design the course on paper, set the gradebook before any graded item exists,
reuse what can be imported, and create the rest in bulk as drafts. Students
see nothing until the teacher has walked through the course in a student view.

**Ground rules.** Protect student privacy (FERPA in the US, GDPR for minors in
the EU and UK): rosters, submissions and grades are education records, so
scripts report counts, not names; no student names or records are sent to
external services; examples use placeholders. Everything created is a draft or
unpublished until the teacher reviews it and decides to publish. Check
imported and generated content for accuracy, bias and age-appropriateness.

**Confirmation rule.** Before any call that writes to a live course (create,
update, publish, delete, enrol, post grades, send an announcement), show the
course name and id, the number and titles of the items affected, and wait for
the teacher's explicit yes. Deleting in bulk also needs an export or backup
first. Access tokens are read from environment variables, never written into
files, chat or command history.

## When to use

- "Set up my Canvas course for next term", "copy last year's class and fix the dates".
- Creating a term's worth of assignments, topics or modules from a spreadsheet.
- Gradebook totals that do not match the syllabus weights.
- Importing a quiz file, a Common Cartridge or a Moodle backup.
- Tidying a course students cannot navigate.

## When not to use

- Deciding what the course teaches and in what order: `curriculum-design`.
- Writing the quiz content or its import file: `assessment-design`.
- Rubric content: `rubrics-and-grading`. Code graders: `programming-autograders`.
- Apps Script technique, scopes and quotas: `google-apps-script`.
- Institution-wide roster sync, single sign-on or tool approval: the LMS administrator.

## Workflow

1. **Inventory the situation.** Which LMS, the teacher's role, term dates, sections, an earlier course to copy, any required institutional template, and whether rosters and grades sync with the student information system. Do not create or enrol users by hand where that system owns enrolment. Ask which actions need an administrator (API tokens, site-level imports and third-party tools often do).

   **Check:** You know what the teacher's account may do, and nothing in the plan needs rights it lacks.

2. **Write the course map before touching the LMS.** One CSV row per item (format below): module, order, type, title, points, gradebook category, due date with time zone. Give every module the same internal pattern, for example overview, learn, practise, assess. Fix a naming convention such as `U03 L2 Leaf structure` so items sort and search well.

   **Check:** The teacher approved the map, and every graded row has points, a category and a due date.

3. **Set the gradebook first.** Create categories with the syllabus weights, drop rules and the late or missing-work policy. Then compute a made-up student by hand and compare with the LMS total (worked check below).

   **Check:** Weights sum to 100, and the LMS total for the made-up scores equals the hand calculation.

4. **Work in a safe state.** Use a sandbox course or keep the real one unpublished. Create every item as draft or unpublished.

   **Check:** A student account sees nothing new.

5. **Import before you create.** Prefer a course copy, a cartridge or a backup over rebuilding (table below). After any import, shift dates to the new term, then search for old term names, stale dates, broken links and duplicated gradebook categories.

   **Check:** A search for last term's year and names returns nothing, and the link checker (where the LMS has one) is clean.

6. **Bulk-create the rest with a dry run.** Use the recipes in [API recipes](references/api-recipes.md). Run the script in dry-run mode, which only prints what it would create, and show the output to the teacher. After the confirmation rule is satisfied, run it for real, creating drafts. Record created ids in a state file so a rerun skips what exists. Respect rate limits and follow pagination when listing.

   **Check:** The count created equals the count in the map, and a second run creates nothing.

7. **Walk through as a student.** Use the LMS's student view or a test account. Check order, dates and time zone, visibility, prerequisites, file permissions, the mobile view and the built-in accessibility checker.

   **Check:** Every item in the first two weeks opens for the student view, and nothing teacher-only (keys, solutions, draft notes) is visible.

8. **Publish in order, with the teacher's yes.** Gradebook settings, then modules or topics, then the welcome announcement. Hand over a walkthrough artifact: what was created with links, what is still draft, and what needs manual steps.

   **Check:** The teacher confirmed each publish step, and the walkthrough lists every created item.

## Patterns

### One concept, three platforms

| Concept | Google Classroom | Canvas | Moodle |
| :--- | :--- | :--- | :--- |
| Unit container | Topic on the Classwork page | Module | Course section (topic or week) |
| Graded work | Assignment, quiz assignment, question | Assignment, quiz, graded discussion | Activities such as Assignment, Quiz, Forum |
| Ungraded content | Material | Page, file, external URL | Resources such as Page, File, URL |
| Gradebook category | Grade category; total points or weighted by category | Assignment group, optionally weighted | Grade category with an aggregation method |
| Not yet visible | Draft or scheduled | Unpublished; availability dates | Hidden; restrict access |
| Sequencing | Topic order only | Module prerequisites and requirements | Activity completion with restrict access |
| Reuse | Copy a class; reuse a post | Course copy, import content, Common Cartridge | Backup and restore, course import |
| Quiz file import | Through Forms with a script | QTI package | GIFT, Aiken or Moodle XML into the question bank |
| Bulk and API | Classroom API; Apps Script advanced service | REST API with an access token | Web services, if the site enables them |
| Student preview | Test account | Student View | Switch role to Student |

Menu names move between versions; confirm against the platform's current help before giving click paths.

### Course map CSV

```csv
module,order,type,title,points,category,due,publish
U03 Photosynthesis,1,page,U03 Overview,,,,false
U03 Photosynthesis,2,assignment,U03 L2 Leaf structure worksheet,10,Classwork,2027-02-05T23:59:00-05:00,false
U03 Photosynthesis,3,quiz,U03 Quiz,20,Quizzes,2027-02-12T23:59:00-05:00,false
```

Write due dates with an explicit offset or in UTC. A bare `23:59` becomes the server's or the script's time zone, which is rarely the classroom's.

### Gradebook check

| Category | Weight | Made-up score | Contribution |
| :--- | :--- | :--- | :--- |
| Classwork | 20% | 80% | 16 |
| Quizzes | 30% | 70% | 21 |
| Projects | 30% | 90% | 27 |
| Exam | 20% | 60% | 12 |
| Total | 100% | | 76 |

If the LMS shows something other than 76%, find out why before adding real items. Usual causes: weighting not switched on, an item in the wrong category, or a category with nothing graded yet. Most gradebooks leave empty categories out and rescale the rest, so mid-term totals differ from the final formula; explain that in the syllabus or enter zeros deliberately.

### Import choices

| You have | Use | Watch for |
| :--- | :--- | :--- |
| Last term's course in the same LMS | Course copy or import | Old dates, announcements copied as new, duplicate categories |
| A course from another LMS or a publisher | Common Cartridge (`.imscc`) | Quizzes and gradebook settings transfer only partly |
| A Moodle course backup (`.mbz`) | Restore without user data | Never restore student data into a new term |
| Quiz questions | QTI, GIFT or Aiken from `assessment-design` | Import to a sandbox and attempt once |
| Files and folders | Bulk upload, then link from modules | File visibility and copyright |

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Build directly in the live, published course | Sandbox or unpublished, then publish | Students get notifications for half-finished items |
| Add graded items before categories exist | Gradebook first | Regrouping later changes totals students have seen |
| Token pasted into a script or chat | Environment variable; revoke after the job | A token carries the teacher's full access to student records |
| Run a bulk write without a dry run | Print the plan, confirm, then write | One wrong course id creates forty items in a colleague's class |
| Rerun a failed script from the top | Idempotent script with a state file | Duplicates everything created before the failure |
| Bulk delete to "start clean" | Export or back up, confirm, delete narrowly | Deletion can remove submissions and grades |
| Print rosters or grades to the terminal | Print counts and ids | Session logs are not a place for education records |
| Install a third-party tool or extension to save time | Ask the administrator about approved tools | Student data sharing needs institutional agreement |
| Restore a backup with user data | Restore content only | Carries old students' records into a new course |

## Verification checklist

- [ ] Role, permissions and SIS ownership of rosters established.
- [ ] Course map approved by the teacher; names follow one convention; dates carry a time zone.
- [ ] Gradebook categories and weights match the syllabus; made-up student check passes.
- [ ] Imports had dates shifted and stale references removed.
- [ ] Bulk creation ran as a dry run first, was confirmed, created drafts and is idempotent.
- [ ] Tokens came from environment variables and appear in no file, log or message.
- [ ] No student names, grades or rosters were printed or sent to external services.
- [ ] Student-view walkthrough done; nothing teacher-only is visible.
- [ ] The teacher confirmed every publish and delete step; walkthrough artifact delivered.

## Related

- Knowledge: `curriculum-design`, `assessment-design`, `rubrics-and-grading`, `programming-autograders`, `lesson-planning`, `google-apps-script`, `api-testing`, `secrets-management`.
- Agents: `compliance-auditor`.
