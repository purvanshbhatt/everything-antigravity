---
name: ctf-methodology
disable-model-invocation: true
description: >-
  Method for capture-the-flag practice and competition on organizer-provided
  challenges: reading the rules, categories and first-look checklists, a
  time-boxed solve loop, note keeping, writeups and a learning loop after
  the event. Use when preparing for or playing a CTF, getting unstuck on a
  challenge, organizing team notes, writing a writeup, or planning security
  skills practice.
---

# CTF Methodology

Capture-the-flag events are deliberately vulnerable challenges built for
learning. Points come from a disciplined loop: triage the board, form a
hypothesis, test it small, write it down, move on when stuck. The skills
transfer to defensive and authorized testing work; the targets do not.

**Authorization gate.** Work only on challenges the organizers or a practice
platform provide, or on a lab the user owns. Before helping with a live
challenge, ask for (1) the written scope: the event's rules page and the
challenge hosts it names, (2) the rules of engagement in those rules,
including whether AI assistance and automated tools are allowed, and (3) the
named contact: the organizers' support channel. If any is missing, stop and
ask. Anything outside the listed challenge hosts, including the scoreboard,
other teams (except as attack-defence rules allow) and real-world systems a
challenge mentions, is out of scope.

## When to use

- Preparing for or playing a jeopardy, attack-defence or king-of-the-hill CTF.
- Practising on platforms built for it, such as picoCTF, OverTheWire, pwn.college, CryptoHack, Hack The Box, TryHackMe or the PortSwigger Web Security Academy.
- Getting unstuck on a challenge with a structured review of what was tried.
- Organizing team notes during an event and writing writeups afterwards.
- Planning a practice schedule from the gaps a past event exposed.

## When not to use

- The target is not an organizer-provided challenge or the user's own lab: stop.
- The event's rules forbid AI assistance: do not help with live challenges; offer practice on retired ones instead.
- Assessing a real application the user owns: use `web-pentest-authorized`.
- Auditing real software for bugs: use `vulnerability-research`.
- Learning a concept from first principles through questioning: use `/socratic-tutor`.
- Publishing a solution to a challenge that is still live or whose platform forbids it: decline until it is retired.

## Workflow

1. **Pass the authorization gate and read the rules.** Record in the notes: event name and dates, in-scope hosts, flag format, submission limits, team size, what is forbidden (scoreboard attacks, denial of service, flag sharing, brute forcing the flag endpoint) and the policy on AI assistance and writeups.

   **Check:** You can quote the flag format and the AI-assistance rule. If the rule is unclear, the user asks the organizers before continuing.

2. **Set up an isolated workspace.** Run challenge files only inside a disposable virtual machine or container, never on the host; they are untrusted binaries by design. Most tooling assumes Linux; on Windows use WSL or a Linux virtual machine. Create one notes directory per event with one file per challenge.

   **Check:** A snapshot exists, and the workspace holds no personal credentials or keys.

3. **Triage the board.** Open every challenge, read each description once, and sort by solve count and by the team's strengths. Take the most-solved challenges in each category first; they are the intended warm-ups. In a team, assign an owner per challenge and say so in the channel.

   **Check:** Every challenge has a status in the notes: untouched, in progress (owner), parked (why) or solved.

4. **Do the first-look checklist for the category** (reference table). Read everything provided before running anything: description, title, hints, file names, source code. Every provided artifact exists for a reason.

   ```bash
   file ./chall && sha256sum ./chall
   strings -n 8 ./chall | head -50
   checksec --file=./chall          # or: pwn checksec ./chall
   binwalk firmware.bin
   exiftool image.jpg
   tshark -r capture.pcap -q -z io,phs
   ```

   **Check:** The notes state the category, what was given and the first three observations.

5. **Run the solve loop.** Write one hypothesis ("the check compares against a transformed constant"), design the smallest test for it, run it, record the result, and repeat. Reproduce remote challenges locally first when files are provided. Automate in a script from the start, so the solution replays from scratch.

   **Check:** Each attempt in the notes has a hypothesis and an outcome, including the failed ones.

6. **Time-box and switch.** After about 45 minutes without new information, stop and write the current state: what is known, what was ruled out, the next idea. Then switch challenges or hand over. Come back later with fresh eyes or a teammate's.

   **Check:** No challenge has more than two consecutive time boxes without a written state update.

7. **Apply the stuck protocol before asking for a hint.** Re-read the description and title. List every assumption and test the cheapest one. Find the provided file, field or hint that has not been used yet. Reduce the problem to a smaller version you can solve.

   **Check:** The notes list the assumptions that were tested and how.

8. **Submit and record.** Check the flag against the stated format, submit once, and save the final script, the flag and the time spent. Do not share flags or live solutions outside the team.

   **Check:** The solve script reproduces the flag from a clean workspace.

9. **Write it up after the event.** Only once the event has ended and its rules allow publication. Use the writeup structure below; the failed paths are the most useful part for readers and for your future self.

   **Check:** The writeup can be followed by someone who did not play, and contains no flags for challenges that are still live anywhere.

10. **Close the learning loop.** Within a week, upsolve two or three challenges the team missed by reproducing a published solution by hand. Log each gap by category and technique, pick one drill per gap, and add anything reusable to the team's toolbox.

    **Check:** The gap log has dated entries, each with a drill and a completion date.

## Reference

### Categories and first look

| Category | What it tests | First look | Standard tools |
| :--- | :--- | :--- | :--- |
| Web | Application logic and common web weakness classes | Map routes and parameters, read provided source and client scripts, inspect cookies and tokens | Browser developer tools, Burp Suite or ZAP, `curl` |
| Cryptography | Misused primitives and weak parameters | Name the scheme, list every parameter, look for reuse, small values and leaked relations | Python, SageMath, CyberChef |
| Reverse engineering | Understanding a program without its source | `file`, `strings`, run in the sandbox, decompile, locate the check on the input | Ghidra, radare2 or rizin, gdb, z3, angr |
| Binary exploitation (pwn) | Memory-safety bugs in a provided service | `file`, `checksec`, run locally, find the bug in source or decompilation, note the mitigations | pwntools, gdb with pwndbg or GEF, Ghidra |
| Forensics | Recovering evidence from artifacts | `file`, embedded data, metadata, then protocol streams or process lists | Wireshark and tshark, Volatility 3, binwalk, exiftool, The Sleuth Kit |
| Miscellaneous and programming | Encodings, scripting, puzzles | Identify layers of encoding, automate the interaction | Python, CyberChef |
| OSINT | Finding public information | Follow only what the challenge points to; never contact or log in as real people | Search engines, web archives, map tools |

If an OSINT trail leads to a real private individual or a live system, stop and ask the organizers.

### Event formats

| Format | How it works | Extra rules to read |
| :--- | :--- | :--- |
| Jeopardy | Independent challenges for points | Dynamic scoring, hint costs, flag format |
| Attack-defence | Each team runs the same services, patches its own and attacks others' | Which hosts and ports may be attacked, tick length, what counts as denial of service |
| King of the hill | Teams hold shared targets for time | Reset rules, forbidden lockout tactics |

### Per-challenge note file

```markdown
# <challenge name> (<category>, <points>)
Status: in progress | parked | solved      Owner: <name>      Time spent: <minutes>
## Given
Description, files with hashes, host and port, hints.
## Observations
- ...
## Attempts
| # | Hypothesis | Test | Result |
| - | --- | --- | --- |
## Current state and next idea
## Solution
Script path, key insight in one sentence, flag (remove before publishing if still live).
```

### Writeup structure

1. Challenge summary: name, category, points, solves, what was provided.
2. Reconnaissance: what the first look showed.
3. The key insight, in one or two sentences.
4. The path, step by step, with the minimal commands or script.
5. Dead ends and why they failed.
6. The underlying weakness and how real software defends against it.
7. What to practise next.

### Practice plan by level

| Level | Focus | Where |
| :--- | :--- | :--- |
| Starting | Linux, scripting, encodings, basic web | picoCTF, OverTheWire Bandit, PortSwigger Web Security Academy |
| Building | One category in depth; solve retired challenges with writeups closed, then compare | CryptoHack, pwn.college, retired Hack The Box and TryHackMe rooms |
| Competing | Weekend events with a team; upsolve after each | Events listed on CTFtime |

Use the browser agent to read the event's rules page and to drive web challenges inside the listed scope only. Delegate one challenge per subagent when working in parallel, and have each return its note file in the format above.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Touch hosts outside the listed challenge scope | Stay on organizer-provided targets | Everything else is a real system without permission |
| Attack the scoreboard or flood a challenge | Follow the rules; report platform bugs to organizers | It ruins the event and gets teams banned |
| Run challenge binaries on the host | Disposable virtual machine or container | They are untrusted code by design |
| Stay on one challenge all day | Time-box, write the state, switch | Fresh eyes solve what stubbornness does not |
| Keep the solution in your head | Notes and a replayable script | Writeups and learning depend on them |
| Ignore the AI-assistance rule | Read it; ask organizers when unclear | Using disallowed help is cheating |
| Publish live flags or solutions | Wait for the end of the event or retirement | It breaks the event for others |
| Skip the unsolved challenges afterwards | Upsolve within a week | Most learning is in what was missed |
| Reuse CTF techniques on real systems | Apply them only under written authorization | A CTF grants no permission elsewhere |

## Verification checklist

- [ ] The rules were read, and scope, flag format and AI-assistance policy are recorded.
- [ ] All work stayed on organizer-provided challenges or the user's own lab.
- [ ] Challenge files ran only in an isolated workspace.
- [ ] Every challenge has a status and a note file with hypotheses and outcomes.
- [ ] Time boxes were kept, with a written state at each switch.
- [ ] Each solve has a script that reproduces the flag.
- [ ] Writeups were published only after the event ended and the rules allowed it.
- [ ] The gap log has entries with drills and dates.

## Related

- Knowledge: `vulnerability-research`, `fuzzing`, `web-pentest-authorized`, `cryptography`, `sandbox-isolation`, `linux-admin`, `knowledge-management`, `technical-blogging`.
- Workflows: `/socratic-tutor`, `/deep-work`.
- Agents: `deep-researcher` (background reading on a technique after the event).
