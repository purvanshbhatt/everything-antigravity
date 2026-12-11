---
name: brand-guidelines
disable-model-invocation: true
description: >-
  Produces the brand guide itself from identity decisions already made: logo
  usage and clear space, colour palette with accessible contrast pairs,
  typography scale, imagery and icon style, voice and tone, and do and do-not
  examples, delivered as a Markdown or HTML brand book plus a design-tokens
  JSON file that code can consume. Use when the user asks for brand
  guidelines, a brand book, a style guide or brand tokens.
---

# Brand Guidelines

A brand guide is the document people open when the designer is not in the room. This skill turns identity decisions that already exist (logo files, colours, fonts, voice) into a brand book a newcomer can follow and a `tokens.json` file that code reads, so the written rule and the shipped value cannot drift apart.

**Ground rules.**

- Document this brand's own decisions. Never copy another brand's marks, slogans or trade dress (its recognisable combination of colours, shapes and layout), and never use another company's logo as a "don't" example.
- Never invent customers, testimonials, figures or quotes to fill the book. Example copy is the brand's real text or a clearly marked placeholder.
- A decision nobody has made goes under "Open decisions" for the owner. The agent does not choose the brand's colours or fonts silently.
- The agent prepares the book and the tokens. The brand owner approves them and decides who receives them.

## When to use

- "Write our brand guidelines", "make a brand book", "turn our colours into tokens", "the agency needs a style guide by Friday".
- The identity exists but is scattered across stylesheets, slide masters and a PDF nobody can find.
- A new hire, partner or channel needs rules they can apply without asking.
- A refresh shipped and the guide and tokens need a new version.

## When not to use

- No logo, palette or type has been chosen yet: use `visual-identity`, then come back.
- Positioning and audience: `brand-discovery`. The messaging document: `brand-messaging`.
- A voice profile measured from writing samples: `voice-matching`. This skill only summarises it.
- Component libraries and product tokens at scale: `design-systems`.
- Auditing a built product for accessibility: `accessibility-a11y`.
- Legal clearance of a mark: `intellectual-property`, and counsel.

## Workflow

1. **Inventory what is already decided.** Find the sources of truth before writing: `find_by_name` for `*.svg`, `tailwind.config.*`, `*.tokens.json` and any earlier guideline file; `grep_search` for `#[0-9a-fA-F]{6}`, `font-family` and CSS custom properties in stylesheets. Ask the owner for the designer's handover, the brand brief and any voice profile. Record each value with where it came from.

   **Check:** Every logo variant, colour, font and voice trait has a source or sits under "Open decisions". Where two sources disagree (one blue on the site, another in the deck), the owner has chosen.

2. **Fix the deliverables and where they live.** Default layout: `brand/brand-book.md` or `brand/brand-book.html`, `brand/tokens.json` and `brand/logo/`. The tokens hold the values; the book explains them and names the tokens. Choose the book format from the table below and follow the [brand-book outline](references/brand-book-and-tokens.md).

   **Check:** The owner agreed the paths and the format, and the outline's sections are either planned or marked not applicable.

3. **Write the logo rules.** List the approved variants (primary, stacked, symbol only, one colour, reversed) with file names. Define clear space as a multiple of something inside the mark, for example "1x = the height of the symbol, kept free on all four sides", so it scales with the logo. Open the SVG with `view_file` and express 1x in `viewBox` units as well. State minimum sizes in px for screens and mm for print, taken from the designer's tests. List permitted backgrounds and how the logo sits beside a partner's.

   **Check:** Clear space, minimum size and backgrounds are stated for every variant, and each number came from the designer or is labelled as a proposal awaiting approval.

4. **Document colour with contrast pairs.** For every colour give the token name, its role and its HEX and RGB values. CMYK and spot values come from the designer or the print vendor, never from a conversion by eye. Then list every text-on-background and icon-on-background pair the brand intends to use and compute each ratio:

   ```bash
   node -e "const L=h=>{const [r,g,b]=h.replace('#','').match(/../g).map(x=>{const c=parseInt(x,16)/255;return c<=0.04045?c/12.92:((c+0.055)/1.055)**2.4});return 0.2126*r+0.7152*g+0.0722*b};const [a,b]=process.argv.slice(1).map(L).sort((x,y)=>y-x);console.log(((a+0.05)/(b+0.05)).toFixed(2))" "#1F2937" "#FFFFFF"
   ```

   The line runs unchanged in PowerShell and prints `14.68` for this pair. Label each pair with the level it passes (thresholds below). Failing pairs stay in the table marked "not for text" so nobody rediscovers them.

   **Check:** Every pair in the book has a computed ratio and a level, and no body-text pair is below 4.5:1.

5. **Set out the typography scale.** Name each family with its licence, what that licence permits (web, app, desktop, documents) and a fallback stack. Then a scale table: step, size, line height, weight and use. Add the substitute font for places the brand font cannot load, such as email, shared slides and system dialogs.

   **Check:** Every step has a token, licence statements quote the licence or the foundry's page, and a fallback is named for each family.

6. **Describe imagery and icons.** Photography or illustration direction in observable terms (subject, light, framing, colour treatment, what never appears). Icon rules: grid size, stroke weight, corner radius, filled or outlined, and the set in use with its licence. State where images may come from: commissioned, owned or licensed, with the licence on file. Every image in the book carries alt text.

   **Check:** A stranger could accept or reject a candidate image from the written criteria alone.

7. **Summarise voice and tone.** Three or four traits as "we are / we are not" pairs, a tone-by-context table (product UI, marketing, support, bad news), preferred and avoided words, and rules for the brand name itself (capitalisation, never a verb, never pluralised). Before-and-after rewrites use the brand's own sentences. Link to the full voice profile when one exists.

   **Check:** Each trait has a real before-and-after pair; no example quotes an invented customer.

8. **Build the do and do-not pairs.** For each section, pair one correct use with one misuse, and state the rule the misuse breaks ("clear space under 1x", "body text on brand yellow, 1.9:1"). Build every example from the brand's own assets. Common logo misuses to cover: stretching, recolouring, adding effects, rotating, placing on busy images, recreating it in a different typeface.

   **Check:** Every do-not names a rule that appears elsewhere in the book.

9. **Write and verify the tokens file.** Follow the [tokens example](references/brand-book-and-tokens.md#design-tokens-example): primitives first, then semantic aliases. Write it with `write_to_file`, then confirm it parses and that the book quotes no colour the tokens lack:

   ```bash
   node -e "const fs=require('fs');const [book,tok]=process.argv.slice(1).map(f=>fs.readFileSync(f,'utf8'));JSON.parse(tok);const T=tok.toUpperCase();const miss=[...new Set(book.toUpperCase().match(/#[0-9A-F]{6}\b/g)||[])].filter(h=>!T.includes(h));console.log(miss.length?'missing from tokens: '+miss.join(' '):'ok')" brand/brand-book.md brand/tokens.json
   ```

   **Check:** The command prints `ok`, and one consumer (a stylesheet, a slide theme or a build script) reads a value from the file.

10. **Check originality, then hand over.** Put the logo, palette and a sample layout beside the competitors the owner names. If the overall look could be mistaken for another brand in the same market, say so and recommend counsel; this comparison is a first look, not a legal opinion. Deliver the book as an Antigravity artifact for review with the open decisions listed first. After approval, stamp a version and date and start a changelog.

    **Check:** The owner approved the version explicitly, and every open decision has an owner and a date.

## Patterns

### Contrast thresholds (WCAG 2.x)

| Use | AA | AAA |
| :--- | :--- | :--- |
| Body text | 4.5:1 | 7:1 |
| Large text (about 24 px regular or 19 px bold and above) | 3:1 | 4.5:1 |
| Icons, input borders, focus rings and other non-text UI | 3:1 | not defined |
| Logo and decorative elements | exempt | exempt |

Meaning never rests on colour alone: pair status colours with an icon or a word.

### Choosing the book format

| Format | Choose when | Watch for |
| :--- | :--- | :--- |
| Markdown in the repository | Developers are the main readers; changes go through review | Swatches need images or HTML, since Markdown cannot render colour |
| Single-file HTML | Partners and non-developers need a link or attachment | Inline the CSS, load nothing from other hosts, add a print stylesheet |
| PDF exported from the HTML | An agency or printer asks for a fixed document | It goes stale; print the version and date on every page |

### Token layers

| Layer | Example | Rule |
| :--- | :--- | :--- |
| Primitive | `color.blue.600` | Raw values; named by what they are |
| Semantic | `color.text.primary` aliasing `{color.neutral.900}` | Named by role; the book and the code refer to these |
| Component | button and card tokens | Out of scope here; see `design-systems` |

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Write values in the book and again in code by hand | Tokens hold values; the book names tokens | Two copies drift within a release |
| List the palette with no pairs | Publish computed contrast pairs, failures included | A swatch alone says nothing about legibility |
| Clear space in fixed pixels | A multiple of an element of the mark | Pixels break as soon as the logo is resized |
| Fill gaps with a plausible choice | Record an open decision for the owner | The guide would document something nobody decided |
| Use a rival's logo or look as the bad example | Misuse the brand's own assets | Reproducing others' marks is not yours to do |
| Invent a testimonial for a layout sample | Real, permitted copy or a marked placeholder | Samples get copied into live pages |
| Describe voice or imagery with adjectives only | Observable criteria and real rewrites | "Bold and friendly" settles no argument |
| Ship a book with no version or owner | Version, date, changelog and a contact | Nobody can tell which copy is current |

## Verification checklist

- [ ] Every value traces to a source; undecided items are listed as open decisions with an owner.
- [ ] Logo section covers variants, clear space as a multiple, minimum sizes, backgrounds and misuse.
- [ ] Each colour has a token, a role and values; every intended pair has a computed ratio and level.
- [ ] Typography lists families, licences, fallbacks and a tokenised scale.
- [ ] Imagery, icon and voice sections use observable criteria and the brand's own examples.
- [ ] Every do-not cites its rule; no other brand's marks or trade dress appear anywhere.
- [ ] `tokens.json` parses, matches the book and is read by at least one consumer.
- [ ] No invented customers, quotes or figures; placeholders are marked.
- [ ] The owner approved the version; distribution is the owner's decision.

## Related

- Knowledge: `visual-identity`, `brand-discovery`, `brand-messaging`, `brand-naming`, `voice-matching`, `design-systems`, `accessibility-a11y`, `svg-graphics`, `intellectual-property`, `copywriting`.
- Agents: `ux-designer`, `marketing-strategist`, `accessibility-auditor`.
