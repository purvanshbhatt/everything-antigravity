---
name: code-translation
disable-model-invocation: true
description: >-
  Converts code from one language to another (Python, JavaScript/TypeScript,
  Java, C++, Go, Rust and others) without changing behaviour: pins the original
  with tests and recorded outputs, translates idiomatically, maps libraries,
  then runs both versions on the same inputs and compares. Use when the user
  says "port this to", "rewrite this in", "convert this script to" or "what is
  the equivalent in".
---

# Code Translation

Translated code that looks right is the usual failure: the structure matches while integer division, rounding, string indexing or iteration order quietly differ. This skill treats translation as a behaviour-preserving change. Record what the original does, write the target the way a native speaker of that language would, then prove that both give the same outputs.

**Integrity and licence rule.** Ask whose code it is before translating. For coursework, ask what the course allows: when the assignment is "write this in language X", translating someone else's solution is plagiarism in any language, so explain the target-language concepts instead (`/socratic-tutor`). For third-party code, a translation is a derivative work: keep the licence and attribution, and stop when no licence permits reuse.

## When to use

- Porting a script, module or algorithm to another language.
- Moving a prototype (often Python) to the language the product ships in.
- Learning a new language by seeing your own code expressed in it.
- Answering "what is the equivalent of X in Y" for an idiom, type or library call.
- Turning pseudocode or a textbook algorithm into runnable code, pinned by the worked examples in the text.

## When not to use

- Same language, new framework or major version: `/framework-migration`.
- Replacing a large legacy system piece by piece: `legacy-modernization`.
- Restructuring without changing language: `safe-refactor`.
- Understanding code without porting it: `/explain-code`.
- Translating human-language text or UI strings: `translation`.

## Workflow

1. **Fix the scope and the rules.** Establish source and target languages with versions, whose code it is and under which licence or course rule, the public surface that must behave identically (functions, CLI, file formats), what may differ (speed, error message text, internals), and the target toolchain and allowed dependencies. For more than one file, write this into an implementation plan artifact.

   **Check:** The surface to preserve is a written list of entry points with input and output types.

2. **Read the original and list its semantics.** Use `view_file` on the source and `grep_search` for its imports. For each entry point note: numeric types and ranges, integer division, modulo and rounding, string indexing and slicing, reliance on map or set order, sorts and their comparators, mutation of arguments, exceptions, I/O, randomness, time, globals and concurrency.

   **Check:** Every row of the Semantic traps table is marked "used" or "not used" for this code.

3. **Pin behaviour before writing any target code.** Run the existing tests and keep them as the specification. Then record characterization cases: run the original on chosen inputs and save the outputs in a format both languages read, one JSON object per line. Cover typical inputs, boundaries (empty, one element, zero, negative, largest values), every trap marked "used" (negative operands, `.5` values, non-ASCII strings, sort ties) and the error cases. Fix random seeds and inject the clock.

   ```bash
   python tools/record_golden.py > golden.jsonl   # {"fn": "...", "args": [...], "out": ...}
   ```

   **Check:** Two runs of the recorder produce byte-identical files, and the file covers every entry point and every "used" trap.

4. **Map libraries and types.** Build a table: each import to its target equivalent (standard library first, then a package the project already uses, otherwise ask), and each type to a target type with numeric width chosen on purpose. Never rely on a remembered API: confirm it in current docs (`fresh-docs-lookup`) or compile a three-line probe. List behaviours with no direct equivalent, such as arbitrary-precision integers, generators or exceptions versus result types.

   **Check:** Every import and non-trivial type has a row, and each unknown was settled by docs or a probe.

5. **Translate idiomatically, in small units.** Start with leaf functions. Use the target's own error handling, naming, iteration, ownership model and project layout rather than transliterating line by line. Keep the public surface and keep the algorithm recognisable, so a behaviour difference can be traced. Where idiom and behaviour conflict, behaviour wins and a comment says why. Do not improve behaviour during the port: bugs in the original are ported, listed, and fixed in a separate change.

   **Check:** Each unit compiles or typechecks under the target's strict settings before the next one starts.

6. **Run both and compare.** Port the tests, and write a small driver in the target that reads `golden.jsonl`, calls each function and prints the same format, then diff. Compare floats with a stated tolerance (relative 1e-9 unless the domain needs otherwise) and everything else exactly. Add a differential run: a few hundred generated inputs with a fixed seed through both programs (`property-based-testing` covers generators).

   **Check:** Zero mismatches, or each mismatch is explained and the user accepted it in writing.

7. **Review and hand over.** Run the target's formatter and linter, and remove the transliteration smells listed below. Deliver the code, the tests, the golden file, the mapping table, the intended differences and the bugs found in the original. When the user's goal is to learn the language, walk through the three most instructive differences. Keep the original until the user confirms; never delete it as part of the port.

   **Check:** The hand-over contains one command that reruns the whole comparison.

## Reference

### Semantic traps

| Behaviour | Python | JS / TS | Java | C++ | Go | Rust |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `-7 / 2` on integers | `//` floors: -4 | No integer type; `Math.trunc` gives -3 | -3 | -3 | -3 | -3; `div_euclid` gives -4 |
| `-7 % 3` | 2 | -1 | -1; `Math.floorMod` gives 2 | -1 | -1 | -1; `rem_euclid` gives 2 |
| Integer overflow | Never; arbitrary precision | `number` is a double, exact to 2^53; `BigInt` | Wraps silently | Signed overflow is undefined behaviour | Wraps silently | Panics in debug, wraps in release; `checked_*`, `wrapping_*` |
| Rounding 2.5 and -2.5 | `round`: 2, -2 (half to even) | `Math.round`: 3, -2 | `Math.round`: 3, -2 | `std::round`: 3, -3 | `math.Round`: 3, -3 | `round`: 3, -3 |
| String index unit | Code point | UTF-16 unit | UTF-16 unit | Byte | Byte; `range` yields runes | Byte slices; `.chars()` for scalars |
| Sort | Stable | Stable; default comparator compares as strings | Stable for objects | `std::sort` unstable; `std::stable_sort` | `sort.Slice` unstable; `slices.SortStableFunc` | `sort` stable; `sort_unstable` not |
| Hash map order | Insertion | `Map`: insertion; objects put integer-like keys first | `HashMap` unspecified; `LinkedHashMap` insertion | `unordered_map` unspecified; `map` sorted | Randomised per run | `HashMap` unspecified; `BTreeMap` sorted |

Further traps to check by test, not by reading:

- **Truthiness.** Empty collections are falsy in Python and truthy in JavaScript; Java, Go and Rust accept only booleans.
- **Equality.** `==` versus `===` in JavaScript, `==` versus `.equals` in Java, value versus reference comparison everywhere.
- **Closures in loops.** Python closures bind late, JavaScript differs between `var` and `let`, and Go gives each iteration its own variable from 1.22.
- **Number formatting.** Printing a float gives different digits per language; format explicitly in both programs before comparing text.
- **Regex dialects.** Go's RE2 engine has no backreferences or lookaround; named groups and Unicode classes differ.

### Build and test commands

| Language | Typecheck or build | Tests |
| :--- | :--- | :--- |
| Python | `python -m py_compile f.py`; `mypy .` or `pyright` when configured | `pytest -q` |
| JS / TS | `npx tsc --noEmit` | `npx vitest run`, `npx jest` or `node --test` |
| Java | `mvn -q compile` or `gradle build` (prefer the `mvnw` or `gradlew` wrapper) | `mvn test` or `gradle test` |
| C++ | `cmake -S . -B build` then `cmake --build build`, with `-Wall -Wextra` | `ctest --test-dir build --output-on-failure` |
| Go | `go build ./...` then `go vet ./...` | `go test ./...` |
| Rust | `cargo check`, `cargo clippy` | `cargo test` |

On Linux and macOS use `python3`. Run commands one at a time on Windows PowerShell 5.1, which has no `&&`.

### Transliteration smells

| Target | Smell | Idiom |
| :--- | :--- | :--- |
| Go, Rust | Panics for expected errors; try/catch-shaped control flow | Return `error` or `Result` and handle it at the call site |
| Rust | `.clone()` everywhere; `Rc<RefCell<T>>` mirroring an object graph | Borrow; restructure ownership |
| Java | One class of static methods; `Object` parameters | Small types, generics, records |
| TypeScript | `any`; a class wrapping one function | Typed functions, discriminated unions |

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Translate first and test later | Record golden outputs from the original first | Without a pinned baseline there is nothing to compare against |
| Transliterate line by line | Translate unit by unit into the target's idioms | The result is unidiomatic in the target and no longer readable as the source |
| Fix bugs while porting | Port faithfully, list the bugs, fix them afterwards | A mismatch must mean a translation error and nothing else |
| Call a library function that "should exist" | Check current docs or compile a probe | Invented APIs are the most common translation defect |
| Compare the two versions by reading them | Run both on the same inputs and diff | Semantic traps are invisible in source text |
| Compare floats exactly across languages | State a tolerance in the hand-over | Maths libraries and summation order differ |
| Test only typical inputs | Negatives, ties, empty input, non-ASCII, overflow range | Languages differ at the edges |
| Delete the original once the port compiles | Keep it until the comparison passes and the user confirms | It is the specification and the rollback |
| Translate a classmate's or an online solution for an assignment | Decline and teach the concept | Plagiarism in another language is still plagiarism |

## Verification checklist

- [ ] Ownership, licence or course rule was checked before translating.
- [ ] The public surface to preserve is written down with types.
- [ ] Golden outputs were recorded from the original, deterministically, covering edges and every trap in use.
- [ ] Every import and type has a mapping confirmed by docs or a compiled probe.
- [ ] The target builds under strict settings and passes its formatter and linter.
- [ ] Ported tests pass, and the golden and differential comparisons show zero unexplained mismatches.
- [ ] Float tolerance, intended differences and bugs found in the original are listed in the hand-over.
- [ ] The original code is still in place, and the comparison can be rerun with one command.

## Related

- Agents: `test-engineer` (characterization and differential tests), `code-reviewer` (idiom review of the target), `migration-specialist` (multi-module ports).
- Workflows: `/framework-migration`, `/explain-code`, `/tdd`, `/verify`, `/socratic-tutor`.
- Knowledge: `legacy-modernization`, `safe-refactor`, `property-based-testing`, `tdd-testing`, `fresh-docs-lookup`, `python-patterns`, `typescript-patterns`, `java-modern`, `cpp-modern`, `golang-services`, `rust-systems`.
