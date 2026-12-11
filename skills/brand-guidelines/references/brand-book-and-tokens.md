# Brand book outline and design-tokens example

Read this when assembling the book (workflow step 2) and the tokens file (step 9). Every value below is a placeholder for a fictional brand; replace all of them with the brand's own decisions.

## Brand-book outline

Keep the order. A section with nothing decided stays in the book with one line: "Not decided; see Open decisions".

```markdown
# <Brand> brand guidelines

Version <n> | <date> | Owner: <name, contact> | Status: draft / approved

## 0. Open decisions
| Decision | Options | Owner | Needed by |

## 1. How to use this guide
- Who it is for, where the files live, who answers questions, how to request a change.

## 2. The brand in brief
- One-line description and positioning statement (from the brand brief).
- Three to five personality attributes with their opposites.

## 3. Logo
### 3.1 Variants and files
| Variant | Use it for | Files |
### 3.2 Clear space
- 1x = <element of the mark>. Keep <n>x free on all sides. In viewBox units: <value>.
### 3.3 Minimum size
| Variant | Screen (px) | Print (mm) |
### 3.4 Backgrounds
- Permitted background colours (by token). Rule for photographs.
### 3.5 Co-branding
- Order, separator, relative size, spacing beside a partner logo.
### 3.6 Do and do not
| Do | Do not | Rule broken |

## 4. Colour
### 4.1 Palette
| Token | Role | HEX | RGB | Print (from vendor) |
### 4.2 Contrast pairs
| Foreground | Background | Ratio | Passes | Use for |
### 4.3 Proportions
- Rough share of neutral, primary and accent on a typical layout.
### 4.4 Do and do not

## 5. Typography
### 5.1 Families
| Family | Role | Licence and permitted uses | Fallback stack | Substitute where it cannot load |
### 5.2 Scale
| Step | Token | Size | Line height | Weight | Use |
### 5.3 Rules
- Alignment, maximum line length, case, emphasis, numerals, links.
### 5.4 Do and do not

## 6. Imagery
- Photography or illustration direction: subject, light, framing, treatment, exclusions.
- Sourcing and licence record. Alt-text convention.
- Do and do not.

## 7. Icons
- Set in use and its licence. Grid, stroke, corners, fill style, sizes, colour tokens.
- Do and do not.

## 8. Voice and tone
| We are | We are not | Before | After |
| Context | Tone | Example |
- Words we use and words we avoid. How to write the brand name.
- Link to the full voice profile.

## 9. Applications
- One worked example each: web page header, social avatar and post, slide, email signature, document.
- Each example lists the tokens and rules it applies.

## 10. Files and tokens
- Folder map, file naming, `tokens.json` location, how code and slide themes consume it.

## 11. Changelog
| Version | Date | Change | Approved by |
```

Writing notes:

- Lead each section with the rule, then the reason in one sentence, then the example.
- Each do-not states the rule it breaks, so the reader learns the rule and not only the picture.
- Swatches show the token name and value as text beside the colour. In Markdown, use an inline SVG file or an HTML table cell with a background colour; in HTML, read the value from the same tokens file at build time.
- Legal lines such as trademark notices are written or approved by counsel, not drafted here.

## Design-tokens example

The structure follows the Design Tokens Community Group format: a token is an object with `$value`, a `$type` (set on the token or inherited from its group) and an optional `$description`; an alias is another token's path in braces. Colour and dimension values are shown as strings, which most tooling reads. The current specification also defines object forms for both (a colour space with components; a number with a unit). Check which version the brand's build tool supports, pick one form and use it throughout.

```json
{
  "$description": "Example Co brand tokens v1.0.0. Placeholder values.",
  "color": {
    "$type": "color",
    "blue": {
      "600": { "$value": "#1D4ED8", "$description": "Primary brand colour" },
      "100": { "$value": "#DBEAFE" }
    },
    "amber": {
      "400": { "$value": "#FBBF24", "$description": "Accent. Not for text on white (1.67:1)" }
    },
    "neutral": {
      "0": { "$value": "#FFFFFF" },
      "100": { "$value": "#F3F4F6" },
      "600": { "$value": "#4B5563" },
      "900": { "$value": "#111827" }
    },
    "text": {
      "primary": { "$value": "{color.neutral.900}" },
      "secondary": { "$value": "{color.neutral.600}" },
      "on-brand": { "$value": "{color.neutral.0}" },
      "link": { "$value": "{color.blue.600}" }
    },
    "background": {
      "page": { "$value": "{color.neutral.0}" },
      "subtle": { "$value": "{color.neutral.100}" },
      "brand": { "$value": "{color.blue.600}" }
    }
  },
  "font": {
    "family": {
      "$type": "fontFamily",
      "heading": { "$value": ["Example Grotesk", "Arial", "sans-serif"] },
      "body": { "$value": ["Example Text", "Georgia", "serif"] }
    },
    "weight": {
      "$type": "fontWeight",
      "regular": { "$value": 400 },
      "bold": { "$value": 700 }
    },
    "size": {
      "$type": "dimension",
      "sm": { "$value": "0.875rem" },
      "base": { "$value": "1rem" },
      "lg": { "$value": "1.25rem" },
      "xl": { "$value": "1.563rem" },
      "2xl": { "$value": "1.953rem" },
      "3xl": { "$value": "2.441rem" }
    },
    "line-height": {
      "$type": "number",
      "tight": { "$value": 1.2 },
      "body": { "$value": 1.5 }
    }
  },
  "space": {
    "$type": "dimension",
    "unit": { "$value": "4px", "$description": "Base spacing unit; layouts use multiples" }
  },
  "radius": {
    "$type": "dimension",
    "md": { "$value": "8px" }
  },
  "logo": {
    "clear-space-multiple": { "$type": "number", "$value": 1, "$description": "Multiples of the symbol height kept free on every side" },
    "min-width-screen": { "$type": "dimension", "$value": "24px" }
  }
}
```

Rules for the file:

- Primitives carry raw values and are named by what they are. Semantic tokens alias primitives and are named by role. The book and the code refer to semantic tokens.
- Tokens are public. The file holds design values only: no keys, credentials or internal URLs.
- Every colour in the book appears here, and every pair in the contrast table uses two tokens from here.
- Record a failing pair in `$description`, as the amber example does, so the warning travels with the value.
- Version the file with the book. A changed value is a new version and a changelog line.

### Consuming the tokens

A token build tool such as Style Dictionary can generate CSS, platform and slide-theme outputs; read its current documentation for configuration. For a small brand, the target can be as simple as CSS custom properties with the same names:

```css
:root {
  --color-text-primary: #111827;
  --color-background-page: #ffffff;
  --color-background-brand: #1d4ed8;
  --font-family-heading: "Example Grotesk", Arial, sans-serif;
  --font-size-base: 1rem;
  --radius-md: 8px;
}
```

Generate this file from `tokens.json` in the build; do not maintain it by hand, or the two copies will drift.

## Contrast table example

Ratios computed with the command in workflow step 4, using the placeholder palette above.

| Foreground | Background | Ratio | Passes | Use for |
| :--- | :--- | :--- | :--- | :--- |
| `color.text.primary` #111827 | `color.background.page` #FFFFFF | 17.74 | AAA | Body text |
| `color.text.secondary` #4B5563 | `color.background.page` #FFFFFF | 7.56 | AAA | Captions, secondary text |
| `color.text.on-brand` #FFFFFF | `color.background.brand` #1D4ED8 | 6.70 | AA | Buttons, banners |
| `color.amber.400` #FBBF24 | `color.background.page` #FFFFFF | 1.67 | Fails | Not for text; decoration only |
