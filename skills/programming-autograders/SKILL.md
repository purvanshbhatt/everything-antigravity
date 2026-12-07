---
name: programming-autograders
disable-model-invocation: true
description: >-
  Designs programming assignments that grade themselves fairly: a clear spec,
  starter code, visible tests students run and hidden tests the grader runs,
  a locked-down container, weighted partial credit, readable feedback, and
  similarity reports treated as leads, not verdicts. Use when an instructor
  asks for an autograder, a Gradescope or GitHub Classroom setup, test
  weights, or a safe way to run student code.
---

# Programming Autograders

Build the assignment and its grader together: a spec students can test
against, a hidden suite that rewards correct behaviour over guessing, and an
isolated runner that turns untrusted code into a score and useful feedback.
Prove the grader on known-good and known-bad solutions before any student
sees it.

**Ground rules.** Protect student privacy (FERPA in the US, GDPR for minors in
the EU and UK): submissions are student records, so key them by pseudonymous
id, strip names and emails from paths and file headers, and send no student
code, names or records to external services. Autograder scores, feedback and
similarity reports are drafts; the instructor reviews them and decides. Check
the spec, tests and feedback messages for accuracy, bias and
age-appropriateness.

**Safety rule.** Student code is untrusted. Never run it on the host or with
network access; always in the container described below.

## When to use

- "Write an autograder for this Python assignment", "set up tests and weights for homework 3".
- Packaging a grader for Gradescope, GitHub Classroom or a plain script that outputs a CSV.
- Turning an existing assignment with all-or-nothing tests into one with partial credit.
- Grading runs that crash, hang or give different scores on a rerun.
- Checking a batch of submissions for unusual similarity.

## When not to use

- Rubrics for design, style or written explanations: `rubrics-and-grading`.
- Non-code quizzes and item banks: `assessment-design`.
- General test-writing technique: `python-testing`, `tdd-testing`.
- Hardening the machine that runs agents or graders: `sandbox-isolation`. Image building: `docker-containers`.
- Course shell and gradebook import: `lms-course-setup`.

## Workflow

1. **Write the spec from the objectives.** State the public interface (function signatures, CLI, file formats), allowed language version and libraries, and the grading breakdown: the share for automated correctness and the share a human grades (design, readability, the student's own tests, a written explanation).

   **Check:** Every graded behaviour is stated in the spec; nothing is tested that the spec does not promise.

2. **Write the reference solution and the mutants first.** Keep one full solution and two or three deliberately broken ones that reproduce common mistakes (off-by-one, empty input, wrong return type). They are the grader's own test data.

   **Check:** Each mutant has a note naming the tests it should fail.

3. **Lay out the starter and the private grader** as in the tree below. The starter has signatures, docstrings and `TODO` markers, runs without errors, and fails the visible tests for the right reason.

   **Check:** A fresh clone of the starter installs and runs the visible tests using only the README.

4. **Write visible and hidden tests.** Visible tests are the spec's examples. Hidden tests use the same interface with different data and the edge cases. Each test checks one behaviour through the public interface, is deterministic (fixed seeds), independent of other tests, tolerant where the spec is (`pytest.approx`, whitespace), and has a time limit.

   **Check:** No hidden test depends on a private helper name or on output formatting the spec does not define.

5. **Assign partial credit.** Map tests to points in a weights file, grouped by objective, following the rules in Patterns. A test that never ran scores zero, not "missing".

   **Check:** Weights sum to the automated share of the grade, and no single test is worth more than about 15% of it.

6. **Build the isolated runner.** Use the image, entry script and scorer in [harness](references/harness.md). Run each submission like this (in PowerShell use `${PWD}` and a backtick for line continuation):

   ```bash
   docker run --rm --name grade-S01 --network none --memory 512m --cpus 1 --pids-limit 128 \
     --read-only --tmpfs /tmp --cap-drop ALL --security-opt no-new-privileges --user 1000:1000 \
     -v "$PWD/submissions/S01:/work/submission:ro" -v "$PWD/out/S01:/work/out" grader:hw3
   ```

   Enforce a wall-clock limit from outside the container and kill it on expiry.

   **Check:** A submission that tries to open a socket, write outside `/tmp`, fork without limit or loop forever ends with a clean zero and a message, and the host is untouched.

7. **Validate the grader before release.** Reference scores 100%. Starter scores the expected baseline. Each mutant loses exactly its intended tests. Twenty runs of the reference give twenty identical scores. The slowest reasonable solution finishes in under a third of the time limit. Garbage submissions (syntax error, empty file, wrong file name, huge output) produce a score file, not a grader crash.

   **Check:** A table of these runs is saved with the grader, and every row matches its expectation.

8. **Write the feedback students will read.** For visible tests show input, expected and actual. For hidden tests show the test's name and a category hint ("empty list", "negative numbers"), not the data. Cap output length. Phrase messages about the code, never about the student.

   **Check:** A student could tell from the feedback which part of the spec to reread.

9. **Package for the platform** using the notes in [harness](references/harness.md), and run one end-to-end trial with the reference solution as a fake student.

   **Check:** The trial submission shows the score and feedback exactly as a student would see them.

10. **Review similarity as leads only.** Run a similarity tool across the batch with the starter code excluded as base code. Prefer tools that run locally; a hosted checker is an external service, so use it only with ids in place of names and with the institution's approval. Give the instructor the flagged pairs for side-by-side reading. The agent never concludes misconduct, never contacts students about it and never changes a score because of it; the institution's academic-integrity process decides.

    **Check:** The report lists pairs and scores as "to review", with starter code excluded and no names.

11. **Hand over drafts.** Give the instructor the scores keyed by id, the failures grouped by test, and a review sample: the zeros (often an environment problem, not a wrong answer), the borderline scores and anything that timed out. Grades are released only after the instructor's review; keep the logs for regrade requests.

    **Check:** The instructor reviewed the sample and approved release.

## Patterns

### Repository layout

```text
hw3-linked-list/             # what students receive
├── README.md                # spec, how to run tests, how to submit, grading breakdown
├── src/linked_list.py       # signatures, docstrings, TODO markers
├── tests/test_visible.py
└── requirements.txt         # pinned versions

hw3-grader/                  # private; never pushed to student-visible repositories
├── Dockerfile
├── run.sh
├── score.py
├── weights.json
├── tests/test_hidden.py
├── reference/               # full solution
└── mutants/                 # broken solutions, each with its expected failures
```

### Visible and hidden tests

| Test set | Students see | When | Purpose |
| :--- | :--- | :--- | :--- |
| Visible | Code, inputs, expected output | Always; they run it locally | Clarifies the spec; fast feedback |
| Hidden, named | Test name, pass or fail, category hint | On submission or after the due date | Rewards edge-case thinking; resists hard-coding |
| Hidden, secret | Nothing until grades are published | After instructor review | High-stakes work |

### Partial-credit rules

- Group tests by objective, and give each group points in proportion to the grading breakdown.
- Keep tests independent: one bug should cost its own tests, not everything after it. Where a later function needs an earlier one, test the later one against a reference implementation of the earlier.
- Use all-or-nothing gates only for "the code imports and runs", and make the gate's message say how to fix it.
- Give style and design to a human with a rubric, or to a linter with published rules, never to a hidden heuristic.

Excerpt of a `weights.json` (test name to points):

```json
{
  "test_append_to_empty": 2,
  "test_append_keeps_order": 2,
  "test_remove_missing_raises": 3,
  "test_reverse_in_place": 3
}
```

### Similarity signals

| Signal | Reading |
| :--- | :--- |
| High similarity on a small, tightly specified task | Expected; most correct solutions look alike |
| Identical unusual structure, comments or mistakes | Worth a side-by-side read by the instructor |
| Match that is all starter code | Tool misconfigured; set the base code |
| An "AI-written code" detector score | Not reliable enough to act on; do not use it as evidence |

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Run submissions on the host or with network | Container with no network, limits, non-root and read-only filesystem | Student code can delete files, leak tests or mine coins |
| Ship hidden tests in the student repository | Keep them in the private grader | Anything in the repository is visible |
| One test worth half the grade | Many small weighted tests | A single typo should not erase real learning |
| Compare exact stdout | Compare parsed values through the interface | Whitespace failures teach nothing |
| Release an untested grader | Validate with reference, starter and mutants | Grader bugs become grade disputes |
| Treat a crash as zero without looking | Review zeros and timeouts | Many zeros are packaging or environment problems |
| Treat a similarity score as proof | Leads for human review under the institution's process | False accusations do real harm |
| Upload submissions with names to a hosted checker | Local tools, ids only | Submissions are education records |
| Publish scores straight from the run | Instructor reviews a sample first | Scores are drafts until reviewed |

## Verification checklist

- [ ] Spec states the interface, constraints and grading breakdown.
- [ ] Starter runs and fails visible tests for the right reason.
- [ ] Hidden tests are deterministic, independent, time-limited and use only the public interface.
- [ ] Weights sum correctly; no test dominates; unrun tests score zero.
- [ ] Runner has no network, resource limits, a non-root user, a read-only filesystem and an external timeout.
- [ ] Reference scores 100%, mutants fail as intended, repeated runs are identical, hostile inputs fail cleanly.
- [ ] Feedback is specific, capped in length and reveals no hidden data.
- [ ] Submissions keyed by id; nothing sent to external services.
- [ ] Similarity output presented as leads, with base code excluded.
- [ ] Instructor reviewed the sample and approved the release.

## Related

- Knowledge: `rubrics-and-grading`, `assessment-design`, `lms-course-setup`, `python-testing`, `docker-containers`, `sandbox-isolation`, `ci-cd-github-actions`, `curriculum-design`.
- Agents: `test-engineer`, `security-guard`.
