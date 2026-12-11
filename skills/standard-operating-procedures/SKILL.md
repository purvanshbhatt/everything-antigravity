---
name: standard-operating-procedures
disable-model-invocation: true
description: >-
  Writes standard operating procedures and checklists that a new person can
  follow without help: choosing which tasks to document, capturing the real
  steps from whoever does the work, a fixed template, a first-timer test, and
  owners with review dates to keep them current. Use when the owner asks to
  document a process, write an SOP or checklist, train a new hire or stop
  being the only one who knows how.
---

# Standard Operating Procedures

A procedure is finished when someone who has never done the task completes it
correctly using only the document. Capture what the best person actually does,
write it as short numbered actions with visible results, test it on a
newcomer, and give it an owner so it stays true.

**Ground rules.** Procedures that touch regulated matters (food safety,
health and safety, employment, data protection, licensed trades, tax and
payroll) must follow local rules that differ by country and state: ask for
the jurisdiction, mark those steps "confirm with a qualified adviser", and
never present a draft as compliant. This is not legal or accounting advice.
Steps that move money, pay bills, send invoices or message customers keep a
named human approver; the agent drafts documents and does not perform those
steps. Use the business's real figures, names and tools from what the owner
provides, never invented ones. No passwords, card numbers or customer records
in a procedure: point to where they are stored securely instead.

## When to use

- "Document how we do X", "write an SOP", "make a checklist for opening and closing".
- Only one person knows how a task is done, or they are about to leave or take time off.
- The same mistake keeps happening, or two people do the task differently.
- Onboarding a new hire or handing a task to a contractor or assistant.
- Existing procedures are out of date and nobody trusts them.

## When not to use

- Alerts, incident runbooks and on-call for software systems: `runbooks-oncall`.
- READMEs, API references and developer guides: `documentation-writing`.
- Saved replies and help-center articles for customers: `customer-support`.
- Printable teaching material and exercises: `worksheets-and-handouts`.
- Co-writing a long proposal or policy document: `doc-co-writing`.
- Staff policies, contracts and handbooks with legal effect: an employment or legal adviser.

## Workflow

1. **Choose what to document first.** List recurring tasks and score each using the priority table below: how often it happens, what an error costs, and how many people can do it today. Start with the top three to five, not everything.

   **Check:** A ranked list exists, the owner agreed the top items, and each has a named person who does the task now.

2. **Capture the real thing.** Have the person who does the task perform it while it is recorded: screen recording, photos or dictated notes. Ask at each step: what are you checking, how do you know it worked, what goes wrong here, what do you do then. Read any existing notes with `view_file`, but trust the observation over memory.

   **Check:** The raw capture covers one complete real run from trigger to finished result, including at least one thing that commonly goes wrong.

3. **Draft in the template.** Use the template below. Write each step by the step-writing rules: one action, starting with a verb, naming the exact button, field, tool or location, followed by the result the reader should see. Put decisions as "If... then..." lines. Save each procedure as its own file with `write_to_file`.

   **Check:** Every step is a single action with an expected result, and the "done" section states how to tell the output is correct.

4. **Decide: procedure, checklist or both.** A procedure teaches someone to do the task. A checklist stops a trained person skipping a critical step. Use the checklist table below; keep a checklist to one page and to the steps that hurt when missed.

   **Check:** Each checklist item is a critical step, not an instruction manual, and the list fits one screen or page.

5. **Test with a first-timer.** Give the draft to someone who has not done the task. They perform it using only the document while an observer stays silent and notes every hesitation, question, wrong turn and workaround. Fix the document, not the tester. Repeat with a fresh person until a run is clean.

   **Check:** A first-timer finished without asking a question, and the result met the "done" criteria.

6. **Publish where the work happens.** One home for all procedures, one file per task, named so staff would search for it ("How to close the till", not "Finance procedure 7"). Link or post each procedure at the point of use: beside the machine, in the tool, in the shared drive folder. Remove or archive older copies.

   **Check:** Someone unfamiliar can find the procedure in under a minute from where the task is done, and only one current version exists.

7. **Keep it current.** Give each procedure an owner and a next review date, and record both in the index below. Review on the date and on any trigger: a tool or supplier changes, an error traces back to the procedure, a new hire stumbles, or a rule changes. Anyone who finds a wrong step reports it to the owner the same day.

   **Check:** The index shows an owner, last-reviewed date and next review for every procedure, and none is overdue.

## Patterns

### Priority table

| Factor | Score 1 | Score 3 |
| :--- | :--- | :--- |
| Frequency | A few times a year | Daily or weekly |
| Cost of an error | Minor rework | Lost money, safety risk, unhappy customer or legal exposure |
| People who can do it | Three or more | One |

Add the three scores. Document the highest totals first. Rare but high-stakes tasks (year-end, emergencies) deserve a procedure precisely because nobody remembers them.

### Procedure template

```markdown
# How to <do the task>

Purpose: <one sentence: why this task exists and what a good result is>
Owner: <role>        Last reviewed: <date>        Next review: <date>
When: <trigger or schedule>          Who: <role that performs it>
Time needed: <typical duration>

## You need
- <access, tools, materials, information; where secure details are stored>

## Steps
1. <Verb> <object> <where>. You should see: <result>.
2. ...
   - If <condition>, then <action>.

## Done when
- <observable checks that the output is correct>

## If something goes wrong
- <symptom>: <what to do>, or contact <role> by <channel>.

## Change log
- <date> <who> <what changed>
```

### Step-writing rules

| Rule | Weak | Strong |
| :--- | :--- | :--- |
| One action per step | "Log in and run the report and email it" | Three steps |
| Start with a verb | "The till should be counted" | "Count the till" |
| Name the exact control | "Go to settings" | "Select Settings, then Tax rates" |
| Give numbers with units | "Leave it for a while" | "Wait 10 minutes" |
| State the expected result | "Submit the form" | "Select Submit. A green 'Saved' banner appears" |
| Flag danger before the step | Warning after the action | "Caution: this cannot be undone" on the line above |
| Explain only the non-obvious why | Paragraphs of background | One clause: "so the bank deposit matches" |

Use screenshots sparingly, for screens that are hard to describe; they go stale faster than text.

### Checklist or procedure

| Situation | Use |
| :--- | :--- |
| New person learning the task | Full procedure |
| Trained person, routine task, costly if a step is skipped | Checklist of critical steps |
| Task done from memory, then verified at a natural pause | "Do, then confirm" checklist |
| Rare or stressful task followed line by line | "Read, then do" checklist |
| Long task with handoffs | Procedure plus a short checklist at each handoff |

### Index columns

`procedure, file or link, owner, performed by, frequency, last reviewed, next review, status (current, needs update, retired)`.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Write from the manager's memory | Observe the person who does it | The written version and the real version diverge at the hard steps |
| Document everything at once | Start with the highest-scoring tasks | A hundred unfinished drafts help no one |
| Write paragraphs | Numbered single actions with results | People follow procedures mid-task, glancing |
| Declare it done after the author reads it | Test it on a first-timer | Authors cannot see their own missing steps |
| Put passwords or customer data in the document | Reference the secure store | Procedures get printed, shared and copied |
| Keep copies in email, drive and a binder | One current version, linked at the point of use | People follow whichever copy they find |
| Leave it without an owner | Name an owner and a review date | Unowned procedures go stale and get ignored |
| Blame the person when a step was missed | Ask what in the procedure allowed it | The fix is usually a clearer step or a checklist |
| Present a draft safety or payroll procedure as compliant | Mark it for review by a qualified adviser | Local rules decide, not a template |

## Verification checklist

- [ ] The task was observed being done for real before writing.
- [ ] The procedure follows the template: purpose, owner, trigger, needs, steps, done, problems.
- [ ] Each step is one action with an expected result; decisions are explicit.
- [ ] A first-timer completed the task from the document without help.
- [ ] No secrets, card numbers or customer records appear in the text.
- [ ] Money and customer-contact steps name a human approver.
- [ ] Regulated steps are flagged for a qualified adviser, with the jurisdiction noted.
- [ ] One current version is published at the point of use; old copies are retired.
- [ ] The index lists owner, last reviewed and next review, with nothing overdue.

## Related

- Agents: `technical-writer` (drafting and editing), `compliance-auditor` (regulated steps).
- Knowledge: `small-business-bookkeeping`, `inventory-and-ordering`, `reviews-and-reputation`, `customer-support`, `runbooks-oncall`, `documentation-writing`, `worksheets-and-handouts`.
