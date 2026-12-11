---
name: brand-naming
disable-model-invocation: true
description: >-
  Runs a naming project for a company, product or feature: a naming brief,
  candidate generation by naming type, pronunciation and meaning checks across
  languages, first-pass trademark, company-register, domain and handle
  screening, and a scored shortlist with reasons and risks. Use when the user
  asks for name ideas, a rename, or whether a name is taken. Screening is a
  first pass, not legal clearance; counsel clears the final name.
---

# Brand Naming

A good name is one the company can own, say and grow into. Most candidates fail a collision or language check, so this skill generates widely, screens cheapest first, and ends with a shortlist for a trademark lawyer: each name with reasons, risks and a dated search log.

**Ground rules.**

- Screening here is a first pass. Never tell the user a name is "available", "clear" or "safe to use"; report what was searched, when, and what was found. A trademark lawyer runs the clearance search and gives the opinion.
- Do not build names on another brand's mark: no sound-alikes, look-alikes, added prefixes or suffixes, or translations of a competitor's name.
- Language checks by the agent are a first pass too. A native speaker in each launch market confirms before the shortlist is final.
- Trademark and company-name rules differ by jurisdiction. Ask where the name will be used and registered.
- The agent does not register domains, handles, companies or marks. The owner decides and acts.

## When to use

- "Name my startup", "we need a product name", "ideas for a feature name", "should we rename?"
- "Is this name taken?" or "can we use this name?" (answer with a screening log and the limits of the check).
- A shortlist exists and needs comparing before the lawyer sees it.
- Naming a sub-brand or tier so it fits an existing family of names.

## When not to use

- Positioning and audience are undecided: `brand-discovery` first, because the brief depends on them.
- Taglines and descriptors: `brand-messaging`.
- Logo and visual treatment of the chosen name: `visual-identity`.
- Trademark filing strategy, oppositions or a clearance opinion: `intellectual-property` and counsel.

## Workflow

1. **Write the naming brief and get it approved.** Fill in the template below: what is being named, the positioning in one sentence, audience, the markets and languages for launch and for later, the tone, hard constraints, how the name relates to existing names, and the decision makers with their weighted criteria. Ask for the goods and services the name will cover so searches can target the right classes.

   **Check:** The owner approved the brief, and it lists markets, languages, constraints and who decides.

2. **Generate widely, by type.** Work through each naming type in the table below and produce candidates for every type that fits the brief; aim for a hundred or more raw ideas before judging any. Draw on the brief's themes: the outcome, the feeling, the mechanism, the origin story, metaphors from other fields.

   **Check:** The raw list spans at least four naming types and no candidate derives from a competitor's name.

3. **Cut to a long list against the brief.** Remove names that break a hard constraint, that merely describe the category, that are hard to tell apart from each other, or that fail the say-it, spell-it test below. Keep twenty to forty.

   **Check:** Every surviving name has a one-line rationale tied to the brief.

4. **Run the language screen.** For each name, in each launch language: how it is pronounced, whether it can be pronounced at all, what it means or resembles, slang and vulgar readings, unfortunate homophones, and how it reads with spaces removed (as a domain or hashtag). Check initials and likely abbreviations. For markets with other scripts, note how it would be transliterated. Record findings and who must confirm them.

   **Check:** Each name has a result per language and a named native-speaker check pending or done. Names with a serious negative meaning are cut, with the reason logged.

5. **Run the collision screen, cheapest first.** Stop screening a name at the first blocking hit.
   - Web search of the exact name in quotes, alone and with the category.
   - App stores, package registries and marketplaces relevant to the product.
   - The official company register for the place of incorporation.
   - Official trademark registers for each market: for example USPTO Trademark Search, EUIPO eSearch plus or TMview, UKIPO, and the WIPO Global Brand Database. Search identical marks, then similar ones by sound, spelling and meaning, in the classes of the Nice Classification that cover the goods and services, and in closely related classes.

   Log every search using the template below. Grade each name: no conflict found at first pass, caution, or blocked.

   **Check:** Each long-list name has a dated log entry per source with the query used. No entry says "available" or "clear".

6. **Check domains and handles.** A lookup shows whether a domain is delegated, not whether it can be bought or at what price:

   ```bash
   nslookup -type=NS example.com
   ```

   The command is the same in PowerShell. No name servers suggests the domain may be unregistered, but registered domains can lack them; confirm with the registry's registration-data lookup (ICANN's lookup tool covers generic top-level domains) and treat the registrar as the authority on availability and price. A taken exact match is not fatal: a modifier or another top-level domain may do. Check the main social handles the owner cares about. A third party actively using the same name in the same field is a collision finding, whatever the domain status.

   **Check:** Each name has a domain and handle note with date, and no claim that anything is available to buy.

7. **Score and shortlist.** Score the survivors against the brief's weighted criteria using the matrix below, then pick three to five. Present each in context: in a sentence, as a URL, as an app icon label, spoken as a phone greeting. For each give the idea, why it fits, the language notes, the screening grade and the open risks.

   **Check:** Every shortlisted name has reasons, risks and a complete log, and the names differ in type so the owner has a real choice.

8. **Hand over for clearance and decision.** Deliver the shortlist as an Antigravity artifact. State plainly that a trademark lawyer should run a full clearance search in each market before money is spent on a logo, domain purchase, registration or launch. Record the owner's decision and the names rejected, with reasons, so they are not proposed again.

   **Check:** The handover names the next step (counsel), the pending native-speaker checks and the decision owner.

## Patterns

### Naming brief

```markdown
# Naming brief: <what is being named> (v<n>, <date>)
- Named thing: company / product / feature / tier; lifespan expected
- Positioning in one sentence:
- Audience and where they will meet the name (search, app store, sales call, shelf):
- Markets and languages: launch <...>; later <...>
- Goods and services to be covered (for class selection, confirm with counsel):
- Tone: <three attributes with their opposites>
- Must: <length, letters, sounds, domain requirement>
- Must not: <words, themes, sound-alikes to avoid>; competitors' names: <list>
- Name architecture: stands alone / sits under <parent> / part of a family <pattern>
- Decision makers and criteria with weights:
```

### Naming types

| Type | How it is made | Strength | Weakness |
| :--- | :--- | :--- | :--- |
| Descriptive | Says what it does | Instantly understood | Hard to protect, crowded, boxes the company in |
| Suggestive | Hints at the benefit or feeling | Meaningful and often protectable | The obvious hints are taken |
| Real word, unrelated | An ordinary word used out of context | Memorable, distinctive | Needs marketing to attach meaning; exact domains rare |
| Coined | An invented word | Most distinctive; domains easier | Empty until taught; spelling risk |
| Compound | Two words joined | Clear and flexible | Can be long or generic |
| Blend | Parts of two words merged | Compact, ownable | Easily awkward or unpronounceable |
| Classical or foreign root | A word or root from another language | Depth of meaning | Must be checked with native speakers |
| Person or place | Founder, figure or location | Authentic story | Ties the brand to a person or region |
| Acronym or initials | Letters | Short | Meaningless at first; collisions everywhere |

Distinctiveness, in general terms: generic terms cannot be protected, descriptive ones only with difficulty, and suggestive, unrelated and coined names are progressively stronger. The exact legal tests vary by jurisdiction; counsel applies them.

### Say-it, spell-it tests

- Say the name to someone once, then ask them to write it down. Count the misspellings.
- Show it written, then ask them to say it. Count the pronunciations.
- Write it lowercase with no spaces: does another word appear?

### Screening log

| Name | Source | Query and classes | Date | Finding | Grade |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `<name>` | `<register or site>` | `<exact query; classes searched>` | `<date>` | `<identical or similar marks, holder, goods, status; or nothing found>` | No conflict found / Caution / Blocked |

### Scoring matrix

| Criterion | Question |
| :--- | :--- |
| Fit | Does it express the positioning and tone in the brief? |
| Distinctiveness | Does it stand apart from competitors' names? |
| Sayable and spellable | Did it pass the tests above in each launch language? |
| Memorable | Do people recall it a day later? |
| Stretch | Will it still fit if the product or market widens? |
| Language risk | Any negative meaning or awkward reading found? |
| Collision risk | What did the first-pass screen grade it? |
| Practicality | Workable domain and handles? |

The owner sets a weight per criterion. Score 1 to 5, multiply by weight, and show the working. The score ranks names for discussion; it does not make the decision.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Brainstorm before a brief | Approved brief first | Without criteria the loudest opinion wins |
| Say "the name is available" | Report what was searched and found, with dates | Only a clearance search and counsel can support that |
| Check identical matches only | Search similar sound, spelling and meaning | Conflicts arise from likely confusion, not only identity |
| Riff on a competitor's name | Start from the brand's own themes | Confusing similarity is the core trademark risk |
| Trust a translation tool for meanings | First pass, then a native speaker | Slang and connotation do not show up in dictionaries |
| Buy the domain or file anything for the owner | Hand over the shortlist and next steps | Those are the owner's commitments to make |

## Verification checklist

- [ ] The naming brief was approved before generation and lists markets, languages and constraints.
- [ ] Raw candidates covered several naming types; none derives from another brand's mark.
- [ ] Each long-list name has language results and a native-speaker check assigned.
- [ ] Each has dated, query-level log entries for web, registers, trademarks, domains and handles.
- [ ] Nothing in the output says a name is available, clear or safe.
- [ ] Shortlist of three to five has reasons, risks and scores with the working shown.
- [ ] Handover recommends a clearance search by a trademark lawyer before any spend.
- [ ] The owner, not the agent, registers anything.

## Related

- Knowledge: `brand-discovery`, `brand-messaging`, `brand-guidelines`, `visual-identity`, `intellectual-property`, `competitive-analysis`, `i18n-localization`, `translation`, `market-research`.
- Agents: `marketing-strategist`, `deep-researcher`.
