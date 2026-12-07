---
name: math-problem-solving
disable-model-invocation: true
description: >-
  Works through maths and quantitative problems step by step with the reason
  for each step, then checks the result symbolically or numerically (for
  example with SymPy), checks units and limiting cases, and writes the solution
  in LaTeX. Gives graded hints before answers when the problem is coursework.
  Use when the user says "solve this", "check my working", "where did I go
  wrong", "show the steps" or "is this answer right".
---

# Math Problem Solving

A fluent derivation can be wrong on line three and still read perfectly. This skill separates producing a solution from checking it: every final answer is confirmed by an independent method (substitution, a computer algebra system, a numerical experiment, units) before it is presented. For coursework it helps the student reach the answer instead of handing it over.

**Integrity rule.** Ask once at the start: is this graded (homework, quiz, take-home), practice or self-study, and what does the course allow? For graded work, give hints from the ladder, check the student's own working, and explain the method on a parallel problem with different numbers; give a full solution only if the course permits it or after submission. Never help with a test in progress. For practice and self-study, a full worked solution is fine on request, and a hint is still offered first.

## When to use

- A problem in algebra, calculus, linear algebra, probability, statistics or discrete maths, or a physics, chemistry or engineering calculation.
- The student's working needs checking to find the first wrong step.
- An answer needs verifying before it is submitted or relied on.
- A solution must be typeset in LaTeX.
- The student does not know where to start.

## When not to use

- The problem is a photo that needs transcribing first: `image-to-text-and-code`, then return here.
- Extended interactive teaching of a concept: `/socratic-tutor`.
- Simulation, large numerical computation or performance work: `scientific-computing`.
- Analysing a dataset: `exploratory-data-analysis`.
- Sets of practice questions, mocks and timing: `exam-prep`.
- Uncertainty analysis for an experiment: `lab-reports`.
- Formulating and solving optimisation models: `operations-research`.

## Workflow

1. **Establish the rules and the level.** Ask whether the work is graded, which course and level it belongs to (this decides which methods count as available), and the required form of the answer: exact or decimal, significant figures, units.

   **Check:** The mode (hints, check-my-working or full solution) is stated back to the user.

2. **Restate the problem precisely.** List the givens with units, the quantity asked for, the constraints and domain (real, positive, integer), and the implicit assumptions (no friction, independence, ideal gas). For a problem read from an image, confirm the transcription first. If the wording is ambiguous, ask, or solve one stated interpretation and flag it.

   **Check:** Every symbol is defined, and the restatement matches the source or was accepted by the user.

3. **Plan before computing.** Name the method and why it applies, checking the conditions of any theorem used: continuity, convergence, independence, invertibility. Write down the expected sign, rough size and units of the answer before calculating.

   **Check:** The method's conditions are listed and met, and a rough estimate exists to compare with.

4. **In hints mode, climb the ladder.** Give one rung per turn and wait for the student's attempt. When checking the student's working, point to the first wrong line only, name the rule that was misapplied, and let them redo it.

   **Check:** The student produced each step, and the full solution was given only where allowed and requested.

5. **Work in small justified steps.** One operation per line, with the reason in words ("divide both sides by x - 2, valid because x ≠ 2"). Carry units through every line. Keep exact forms (fractions, surds, π) to the end and round once. Record every condition a step introduces: squaring both sides, dividing by an expression, taking logarithms, cancelling a factor.

   **Check:** Each line follows from the previous one by a named rule, and the introduced conditions are listed.

6. **Verify by an independent route.** Pick at least one method from the verification table and run it with `run_command`. Redoing the same algebra is not verification. If the check disagrees, the solution is wrong until shown otherwise: evaluate both sides of each line at a test value to find the first line that breaks.

   **Check:** The check's output is shown and passes. A check that could not be run is reported as "not verified", never skipped silently.

7. **Check reasonableness.** Units; sign and magnitude against the estimate; limiting cases (a parameter going to zero or infinity, the symmetric case); the domain (probabilities between 0 and 1, positive lengths, extraneous roots removed); and that the quantity asked for is the one answered, in the required form.

   **Check:** Each item has a one-line result.

8. **Present.** Give the final answer boxed with its units, the steps in LaTeX, one line saying how it was verified, and the common pitfall for this problem type.

   **Check:** The LaTeX renders, and the answer shown is identical to the verified one. Copying errors happen at this step.

## Reference

### Hint ladder

| Rung | Hint | Example: the integral of x cos x |
| :--- | :--- | :--- |
| 1 | What type of problem is this? | "The integrand is a product of two kinds of function. Which techniques handle products?" |
| 2 | Name the method | "Integration by parts." |
| 3 | Set up the first step | "Which factor becomes simpler when differentiated? Take that one as u." |
| 4 | Do one step; the student continues | "With u = x and dv = cos x dx you get x sin x minus the integral of sin x. Finish it." |
| 5 | Full worked solution | Only for practice, or where the course allows it |

### Verification methods

| Problem type | Independent check |
| :--- | :--- |
| Equation solved | Substitute each root into the original equation; solve with a CAS to catch missing roots |
| Antiderivative | Differentiate the result and compare with the integrand |
| Definite integral, sum, limit | Numerical evaluation (`sp.N`, `.evalf()`) |
| Derivative | Finite difference at a test point |
| Identity or simplification | `sp.simplify(lhs - rhs) == 0`; when inconclusive, evaluate at several points |
| Linear algebra | Multiply back: `A*x == b`, `A*A.inv()` is the identity, `A*v == lam*v` |
| Differential equation | Substitute into the equation and the initial conditions (`sp.checkodesol`) |
| Probability, counting | Enumerate a small case exhaustively, or simulate with a fixed seed |
| Statistics | Recompute with a library (`statistics`, `scipy.stats`) |
| Physical formula | Dimensional analysis and a limiting case |
| Proof | No mechanical check: hunt for counterexamples on small cases and audit each inference. Numerical agreement is evidence, not proof |

### SymPy pattern

```python
import sympy as sp

x = sp.symbols("x", real=True)

# Equation: the hand answer is x = 2 or x = 3
eq = sp.Eq(x**2 - 5*x + 6, 0)
hand = {2, 3}
assert all(eq.subs(x, r) == True for r in hand)   # each root satisfies the equation
assert set(sp.solve(eq, x)) == hand               # and no root is missing

# Antiderivative: the hand answer for the integral of x*cos(x)
F = x*sp.sin(x) + sp.cos(x)
assert sp.simplify(sp.diff(F, x) - x*sp.cos(x)) == 0

# Identity that simplify() may not settle: spot-check numerically
lhs, rhs = sp.sin(2*x), 2*sp.sin(x)*sp.cos(x)
for v in (0.3, 1.7, -2.2):
    assert abs(sp.N((lhs - rhs).subs(x, v))) < 1e-12

print(sp.latex(F))   # LaTeX source for the write-up
```

Install with `python -m pip install sympy` inside a virtual environment (`python3` on Linux and macOS). With no Python available, substitute numbers by hand and say that the CAS check was not run. For unit-heavy problems, a units library such as `pint` or `sympy.physics.units` catches dimension errors mechanically.

### Traps that survive a fluent derivation

| Trap | Guard |
| :--- | :--- |
| Dividing by an expression that can be zero | Treat the zero case separately; solutions are lost otherwise |
| Squaring both sides, or multiplying by an expression | Test every root in the original equation |
| Writing the square root of x² as x | It is the absolute value of x |
| Log and power rules outside their domain | State the sign conditions before using them |
| Missing constant of integration; missing absolute value in the integral of 1/x | Differentiate the answer |
| Degrees versus radians | Code and most libraries use radians; check the calculator mode |
| Multiplying an inequality by a negative | Flip the direction; test a value |
| P(A given B) confused with P(B given A); independence assumed | Write the sample space; enumerate a small case |
| Rounding in the middle | Keep exact values; round once at the end |
| Squared or cubed unit conversions; Celsius in ratios | 1 cm² is 10⁻⁴ m²; use kelvin |
| A CAS answering a different question | Declare assumptions (`real=True`, `positive=True`); use `solveset` with a domain |

### LaTeX layout

```latex
\begin{align*}
  \int x\cos x\,dx &= x\sin x - \int \sin x\,dx && \text{by parts, } u = x,\ dv = \cos x\,dx \\
                   &= x\sin x + \cos x + C
\end{align*}
\[ \boxed{\,x\sin x + \cos x + C\,} \]
```

This needs `amsmath`. Align on the equals sign, put the reason for a step in a `\text{}` column, set units upright (`\mathrm{m\,s^{-1}}` or the `siunitx` package), and render the result before handing it over.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Present an answer without running a check | Verify by an independent route | Fluent is not the same as correct |
| "Verify" by rereading the same steps | Substitute back, differentiate or compute numerically | The same method repeats the same error |
| Give the full solution to graded homework on the first ask | Ask the rules; use the hint ladder | It is assessed work, and the student learns nothing from a copy |
| Skip "obvious" steps | One operation per line, with its reason | The student cannot find where their working diverged |
| Round early | Stay exact until the end | Rounding error compounds |
| Drop units until the last line | Carry them throughout | Units expose a wrong formula early |
| Accept CAS output as given | Set assumptions and check the domain | The CAS may have solved over the complex numbers |
| Adjust the answer until the check passes | Find the first wrong line | A patched answer hides the error |
| Correct all of a student's working at once | Point at the first wrong line | One fix at a time is what they can absorb |
| Call numerical agreement a proof | Say "evidence", and state what remains unproved | A general claim needs an argument |

## Verification checklist

- [ ] Graded or practice status and the course's rules were asked first.
- [ ] The problem was restated with givens, units, domain and assumptions.
- [ ] The method's conditions were checked and a rough estimate was written down.
- [ ] Hints came before answers, and a full solution was given only where allowed.
- [ ] Every step has a reason, and conditions introduced by steps were tracked.
- [ ] An independent check was run and its output shown, or the answer is labelled "not verified".
- [ ] Units, sign, magnitude, limiting cases and domain were checked.
- [ ] The final answer is in the required form, and the LaTeX renders and matches the verified result.

## Related

- Workflows: `/socratic-tutor`.
- Knowledge: `image-to-text-and-code`, `exam-prep`, `lab-reports`, `study-guides-and-flashcards`, `scientific-computing`, `jupyter-notebooks`, `exploratory-data-analysis`, `operations-research`.
