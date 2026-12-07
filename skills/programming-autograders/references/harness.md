# Autograder harness (Python example)

The same shape works for other languages: swap the base image, the test
command and the report parser. Paths inside the container:

| Path | Content | Mode |
| :--- | :--- | :--- |
| `/grader` | Hidden tests, weights, scorer, entry script | Baked into the image |
| `/work/submission` | One student's files | Read-only mount |
| `/work/out` | Report, log and results | Writable mount |
| `/tmp` | Scratch space | tmpfs |

## Image

```dockerfile
FROM python:3.12-slim
RUN useradd --uid 1000 --create-home student
COPY requirements.txt /grader/
RUN pip install --no-cache-dir -r /grader/requirements.txt
COPY tests/ /grader/tests/
COPY weights.json score.py run.sh /grader/
USER student
WORKDIR /work
CMD ["sh", "/grader/run.sh"]
```

`requirements.txt` pins exact versions of `pytest`, `pytest-timeout` and the
libraries the assignment allows. Build with `docker build -t grader:hw3 .` from
the private grader directory. On Linux the host output directory must be
writable by uid 1000.

## Entry script (`run.sh`)

```sh
#!/bin/sh
# Runs inside the container. The results file, not the exit code, is the outcome.
export PYTHONDONTWRITEBYTECODE=1 PYTHONPATH=/work/submission/src
python -m pytest /grader/tests -q -p no:cacheprovider --timeout=10 \
  --junitxml=/work/out/junit.xml > /work/out/pytest.log 2>&1
python /grader/score.py /work/out/junit.xml /grader/weights.json /work/out/results.json
```

`--timeout` comes from the `pytest-timeout` plugin and limits each test.
`-p no:cacheprovider` stops pytest writing a cache to the read-only filesystem.

## Scorer (`score.py`)

```python
"""Turn a JUnit report and a weights file into a results file with partial credit."""
import json
import sys
import xml.etree.ElementTree as ET


def score(junit_path: str, weights: dict[str, float]) -> dict[str, object]:
    """Score each weighted test; tests absent from the report score zero."""
    try:
        cases = list(ET.parse(junit_path).iter("testcase"))
    except (OSError, ET.ParseError):
        cases = []  # no usable report (crash or timeout): every test scores zero
    passed = {
        c.get("name")
        for c in cases
        if all(c.find(tag) is None for tag in ("failure", "error", "skipped"))
    }
    tests = [{"name": n, "max_score": w, "score": w if n in passed else 0} for n, w in weights.items()]
    return {"score": sum(t["score"] for t in tests), "max_score": sum(weights.values()), "tests": tests}


if __name__ == "__main__":
    junit, weights_file, out = sys.argv[1:4]
    with open(weights_file, encoding="utf-8") as f:
        result = score(junit, json.load(f))
    with open(out, "w", encoding="utf-8") as f:
        json.dump(result, f, indent=2)
```

Keys in `weights.json` are test names as they appear in the JUnit report.
Parametrized cases carry their id in brackets, for example
`test_append[empty]`.

## Batch driver with a wall-clock limit

```python
"""Grade every submission directory in an isolated container."""
import pathlib
import subprocess
import sys

FLAGS = [
    "--rm", "--network", "none", "--memory", "512m", "--cpus", "1", "--pids-limit", "128",
    "--read-only", "--tmpfs", "/tmp", "--cap-drop", "ALL",
    "--security-opt", "no-new-privileges", "--user", "1000:1000",
]


def grade(sub: pathlib.Path, out_root: pathlib.Path, image: str, limit_s: int = 120) -> None:
    """Run one submission; on timeout kill the container and record why."""
    out = out_root / sub.name
    out.mkdir(parents=True, exist_ok=True)
    name = f"grade-{sub.name}"
    cmd = ["docker", "run", "--name", name, *FLAGS,
           "-v", f"{sub.resolve()}:/work/submission:ro", "-v", f"{out.resolve()}:/work/out", image]
    try:
        subprocess.run(cmd, timeout=limit_s, check=False)
    except subprocess.TimeoutExpired:
        subprocess.run(["docker", "kill", name], check=False)
        (out / "TIMEOUT").write_text(f"exceeded {limit_s}s wall clock\n", encoding="utf-8")


if __name__ == "__main__":
    subs, out_root, image = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2]), sys.argv[3]
    for sub in sorted(p for p in subs.iterdir() if p.is_dir()):
        grade(sub, out_root, image)
```

Run `python grade_all.py submissions out grader:hw3` (`python3` on Linux and
macOS). Submission directories are named by pseudonymous id (`S01`, `S02`); the
instructor keeps the id-to-student map elsewhere. A directory with a `TIMEOUT`
file or no `results.json` goes on the instructor's review list.

## Known limit of this design

The tests and the submission run in the same process and as the same user, so
hostile code can read the hidden tests or write its own report. For ordinary
coursework the container limits and the instructor's review of odd results are
enough. For high-stakes grading, run the submission as a subprocess under a
second user without read access to `/grader`, and compare a random token that
only the grader process knows.

## Platform notes

Check each platform's current documentation before packaging; these are the
stable parts.

**Gradescope.** Upload a zip containing `setup.sh` (installs dependencies when
the image is built) and `run_autograder` (an executable script run per
submission). The submission is placed in `/autograder/submission` and the
script must write `/autograder/results/results.json`. That file holds either a
top-level `score` or a `tests` list whose entries have `score`, `max_score`,
`name` and `output`; each test may set `visibility` to `visible`, `hidden`,
`after_due_date` or `after_published`. The scorer above already produces the
`score` and `tests` shape; add `output` and `visibility` per test as needed.

**GitHub Classroom.** Tests run in GitHub Actions inside each student's
repository, so everything in that repository, including the workflow and the
tests, is visible to the student. Use it for the visible tests. Run hidden
tests after the deadline with the batch driver against clones of the
submissions.

**Plain script to LMS.** Collect each `results.json` into a CSV of `id,score`.
The instructor maps ids to students locally and imports through the LMS
gradebook import after review (see `lms-course-setup`).

## Similarity tools

JPlag and Dolos are open source and run locally. MOSS is a hosted service:
files leave the institution, so it needs approval and files stripped of names
and ids. Whatever the tool, pass the starter code as base code so shared
scaffolding is ignored, and read `--help` or the README for current options
instead of relying on remembered flags.
