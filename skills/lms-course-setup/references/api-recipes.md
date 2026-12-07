# LMS API recipes

Read-only calls first, writes only after the confirmation rule in the skill is
satisfied. Endpoints and fields change: confirm each against the platform's
current API documentation before running, and try it on a sandbox course.

Tokens live in environment variables set by the teacher in their own shell.
Never echo them, never commit them, and revoke them when the job is done.

| Shell | Read a variable | Note |
| :--- | :--- | :--- |
| bash, zsh | `$CANVAS_TOKEN` | Examples below use this form |
| PowerShell | `$env:CANVAS_TOKEN` | Call `curl.exe`, not the `curl` alias of Windows PowerShell 5 |

## Canvas (REST)

Variables used: `CANVAS_HOST` (for example `school.instructure.com`),
`CANVAS_TOKEN`, `COURSE_ID`.

List before writing. Results are paginated; follow the `Link` response header
until there is no `rel="next"`.

```bash
curl -sS -H "Authorization: Bearer $CANVAS_TOKEN" \
  "https://$CANVAS_HOST/api/v1/courses/$COURSE_ID/assignment_groups?per_page=100"
curl -sS -H "Authorization: Bearer $CANVAS_TOKEN" \
  "https://$CANVAS_HOST/api/v1/courses/$COURSE_ID/modules?per_page=100"
```

Create a weighted assignment group, then switch weighting on for the course:

```bash
curl -sS -X POST -H "Authorization: Bearer $CANVAS_TOKEN" \
  "https://$CANVAS_HOST/api/v1/courses/$COURSE_ID/assignment_groups" \
  --data-urlencode "name=Quizzes" --data-urlencode "group_weight=30"

curl -sS -X PUT -H "Authorization: Bearer $CANVAS_TOKEN" \
  "https://$CANVAS_HOST/api/v1/courses/$COURSE_ID" \
  --data-urlencode "course[apply_assignment_group_weights]=true"
```

Create a module, an unpublished assignment, and place the assignment in the
module. Take `GROUP_ID`, `MODULE_ID` and `ASSIGNMENT_ID` from the `id` field of
earlier responses.

```bash
curl -sS -X POST -H "Authorization: Bearer $CANVAS_TOKEN" \
  "https://$CANVAS_HOST/api/v1/courses/$COURSE_ID/modules" \
  --data-urlencode "module[name]=U03 Photosynthesis" --data-urlencode "module[position]=3"

curl -sS -X POST -H "Authorization: Bearer $CANVAS_TOKEN" \
  "https://$CANVAS_HOST/api/v1/courses/$COURSE_ID/assignments" \
  --data-urlencode "assignment[name]=U03 L2 Leaf structure worksheet" \
  --data-urlencode "assignment[points_possible]=10" \
  --data-urlencode "assignment[due_at]=2027-02-06T04:59:00Z" \
  --data-urlencode "assignment[assignment_group_id]=$GROUP_ID" \
  --data-urlencode "assignment[submission_types][]=online_upload" \
  --data-urlencode "assignment[published]=false"

curl -sS -X POST -H "Authorization: Bearer $CANVAS_TOKEN" \
  "https://$CANVAS_HOST/api/v1/courses/$COURSE_ID/modules/$MODULE_ID/items" \
  --data-urlencode "module_item[type]=Assignment" \
  --data-urlencode "module_item[content_id]=$ASSIGNMENT_ID"
```

New modules start unpublished. Publishing is a separate update
(`module[published]=true` with `PUT` on the module) and falls under the
confirmation rule. Content imports (course copy, Common Cartridge, QTI) are
also available through the content migrations endpoint, but the import page in
course settings is simpler for a one-off.

Bulk pattern: read the course map CSV, and for each row check the state file
for an existing id, print the planned call when dry-run is on, otherwise call
the API and append `title,id` to the state file. Stop on the first non-2xx
response and show the body; do not retry writes blindly.

## Google Classroom (Apps Script advanced service)

The teacher runs this from their own school account, in a script bound to the
Sheet that holds the course map. Enable the Classroom advanced service in the
script editor first. Columns: topic, title, description, points, due (a date
and time cell).

```javascript
function createFromSheet() {
  const DRY_RUN = true;                      // set to false only after the teacher approves the log
  const courseId = 'COURSE_ID';              // from Classroom.Courses.list(), never guessed
  const rows = SpreadsheetApp.getActiveSheet().getDataRange().getValues().slice(1);
  const topics = {};
  (Classroom.Courses.Topics.list(courseId).topic || []).forEach((t) => { topics[t.name] = t.topicId; });

  rows.forEach(([topic, title, description, points, due]) => {
    if (DRY_RUN) {
      Logger.log('%s | %s | %s points | due %s', topic, title, points, due);
      return;
    }
    if (!topics[topic]) topics[topic] = Classroom.Courses.Topics.create({ name: topic }, courseId).topicId;
    const d = new Date(due);
    Classroom.Courses.CourseWork.create({
      title: title,
      description: description,
      workType: 'ASSIGNMENT',
      state: 'DRAFT',
      maxPoints: Number(points),
      topicId: topics[topic],
      dueDate: { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate() },
      dueTime: { hours: d.getUTCHours(), minutes: d.getUTCMinutes() },
    }, courseId);
  });
}
```

Notes:

- Due date and time are sent in UTC, and a due date needs a due time.
- Items are created as `DRAFT`; the teacher publishes them in Classroom.
- Coursework created through the API can later be changed through the API only
  by the same cloud project that created it; the teacher can always edit it in
  the Classroom interface.
- This script has no state file: clear or mark processed rows before a second
  run, or it will create duplicates.
- Request only the scopes the job needs (courses, topics, coursework for
  students). The school's Workspace administrator may have to allow the script.
- See `google-apps-script` for quotas, time limits and triggers.

## Moodle

Most teachers work through the interface: Backup, Restore and Import for
course content; the question bank import for GIFT, Aiken or Moodle XML; and the
Gradebook setup page for categories, aggregation and weights. Grades can be
exported and imported as CSV from the gradebook.

Web services exist only if the site administrator has enabled them and issued
a token for a service with the functions needed. When they are available, send
the token in the POST body so that it does not appear in URLs or server logs:

```bash
curl -sS "https://$MOODLE_HOST/webservice/rest/server.php" \
  --data-urlencode "wstoken=$MOODLE_TOKEN" \
  --data-urlencode "wsfunction=core_course_get_contents" \
  --data-urlencode "moodlewsrestformat=json" \
  --data-urlencode "courseid=$COURSE_ID"
```

`core_course_get_contents` lists sections and activities and is a safe first
call. Core functions cover courses, categories and enrolments; creating
individual activities such as assignments is generally not exposed by core web
services, so build one course carefully and reuse it by backup and restore.
The site's own list of functions is under the administration pages for web
services (API documentation).

Site-level bulk tools, such as uploading many courses from a CSV, are
administrator features. Give the administrator the CSV instead of asking for
elevated rights.

## Gradebook CSV round trip (any LMS)

1. Export the gradebook CSV to school-managed storage. Do not open it in the
   agent session; it contains names and grades.
2. The teacher pastes scores keyed by the LMS's own id column, or merges a
   file of `id,score` locally.
3. Import the CSV, review the LMS's preview of changes, and confirm.
4. Delete local copies when the import is verified.
