# License matrix

Working notes for an audit. They summarise widely used licenses so the right
clause can be found quickly; they are not a substitute for the text. Before
relying on a line, read the license at the version in use (the component's own
`LICENSE` file, or spdx.org/licenses) and record the section number and date.

## Identifiers

Use current SPDX identifiers. For the GPL family they end in `-only` or
`-or-later` (`GPL-2.0-only`, `LGPL-2.1-or-later`), and the difference decides
compatibility, so record which one the component's own notices state. The
bare forms in the tables below stand for both variants.

## Obligations when distributing

| License | Notices | Source | Other conditions |
| :--- | :--- | :--- | :--- |
| `MIT`, `ISC` | Include the copyright notice and the permission notice in copies and substantial portions | None | |
| `BSD-2-Clause`, `BSD-3-Clause` | Keep notices in source; reproduce them in documentation or other materials for binaries | None | 3-clause: no use of contributors' names to endorse |
| `Apache-2.0` | Give recipients a copy of the license; keep copyright, patent, trademark and attribution notices; carry forward the contents of any `NOTICE` file | None | Modified files carry a notice that they were changed; patent grant ends for a party that sues over the work |
| `MPL-2.0` | Keep notices; tell recipients how to get the source of covered files | Covered files, including your modifications to them, stay under MPL and available in source form | File-level: other files in a larger work may use other terms |
| `LGPL-2.1`, `LGPL-3.0` | Prominent notice that the library is used and is under the LGPL; copy of the license | Source of the library, including your changes to it | Recipients must be able to modify the library and relink or replace it (a shared library, or object files for static linking); terms must permit reverse engineering for debugging those modifications; 3.0 adds installation information for consumer products |
| `GPL-2.0` | Keep notices; give a copy of the license; mark modified files with the change and date | Complete corresponding source with the binary, or a written offer valid at least three years to supply it at no more than the cost of distribution | The whole work based on the program is licensed under the GPL; no further restrictions |
| `GPL-3.0` | As above, with notices of modification and date | Corresponding source with the binary, by written offer (at least three years, and as long as the product model is supported), or from a network location with equivalent access | Installation information for consumer products; express patent terms; no further restrictions |
| `AGPL-3.0` | As GPL-3.0 | As GPL-3.0; in addition a modified version must offer its corresponding source to users who interact with it over a network | |
| `EPL-2.0` | Keep notices | Source of the EPL-covered program, including modifications, when distributed | Module-level; combination with GPL only where the secondary-license option has been declared |
| `OFL-1.1` (fonts) | Keep the copyright notice and license with the font | n/a | Fonts may be bundled or embedded but not sold on their own; modified fonts stay under the OFL and cannot use reserved font names |
| `CC0-1.0`, `Unlicense`, `0BSD` | None required | None | CC0 expressly excludes patent and trademark rights |

## Source-available licenses (not open source)

| License | Main restriction to read |
| :--- | :--- |
| `BUSL-1.1` | Production use is limited to what the licensor's additional use grant allows; each version converts to the stated change license on its change date |
| `SSPL-1.0` | Offering the software as a service requires releasing the service's supporting source code under the same license |
| `Elastic-2.0` | No offering as a hosted or managed service; no circumventing license-key features; no removing notices |
| Commons Clause (added to another license) | Removes the right to sell the software or services whose value derives substantially from it |
| Other custom, "community" or "fair-code" licenses | Read in full; classify as `review` by default |

A project that moved from an open-source license to one of these usually did
so from a specific version: earlier versions keep their earlier license.

## Compatibility notes

Compatibility asks whether code under license A may be included in a work
distributed under license B. It runs one way.

| Combination | Position commonly taken | Note |
| :--- | :--- | :--- |
| `MIT`, `BSD`, `ISC` into anything | Compatible | Keep the notices |
| `Apache-2.0` into `GPL-3.0` | Compatible | |
| `Apache-2.0` into `GPL-2.0-only` | Incompatible | Patent and indemnity terms; fine with `GPL-2.0-or-later` by using version 3 |
| `GPL-2.0-only` with `GPL-3.0-only` | Incompatible | "or later" wording on the version 2 code bridges it |
| `LGPL` into `GPL` of the matching version | Compatible | |
| `MPL-2.0` into `GPL`, `LGPL` or `AGPL` | Compatible through its secondary-license clause | Unless the files carry the "Incompatible With Secondary Licenses" notice |
| `GPL-3.0` with `AGPL-3.0` | May be combined | Each part stays under its own license; the network clause applies to the combination |
| `EPL-1.0` or `CDDL-1.0` with `GPL` | Incompatible | |
| 4-clause BSD with `GPL` | Incompatible | The advertising clause is an extra restriction |
| Any copyleft code into a permissive or proprietary work | Not without complying with the copyleft terms | Directional rule |
| Source-available code into an open-source release | Usually incompatible | Use restrictions cannot be passed on under an open-source license |

These positions come mainly from the license stewards' published guidance.
Where a combination matters to a release, read that guidance at the steward's
site, cite it with the date, and put the conclusion to counsel.

## Exceptions that change the answer

- Linking exceptions attached with `WITH` (for example a classpath or runtime-library exception) allow linking that the base license would not.
- The GPL's system-library carve-out covers major components of the operating system the program runs on.
- "Mere aggregation" of separate programs on one medium or in one image does not by itself extend copyleft to the others; whether programs are separate is a question of fact.
- Dual-licensed components (`A OR B`) let the recipient choose; record which branch is relied on.

## Choosing an outbound license

| Goal | Common choice |
| :--- | :--- |
| Widest adoption, minimal conditions | `MIT` |
| Permissive with an express patent grant | `Apache-2.0` |
| Changes to your files come back; proprietary use around them is allowed | `MPL-2.0` |
| A library that proprietary programs may link to, with the library kept open | `LGPL-3.0` |
| Every distributed derivative stays open | `GPL-3.0` |
| Hosted modified versions stay open too | `AGPL-3.0` |
| Documentation and media | `CC-BY-4.0` |
| Data | An open-data license or `CC0-1.0`; software licenses fit data poorly |

Relicensing later needs the agreement of every copyright holder, or a
contributor agreement that already allows it, so decide before accepting
outside contributions.

## Policy categories

| Category | Typical contents | Action |
| :--- | :--- | :--- |
| Allow | Permissive licenses | Use; reproduce notices |
| Review | Weak copyleft, content licenses, anything with patent or field-of-use terms, unknown or custom | Record the usage; a named reviewer decides |
| Deny by default | Strong and network copyleft in distributed proprietary products, source-available licenses, non-commercial terms, no license | Needs a written exception or a commercial license |

Categories depend on the distribution model: a license that is `deny` for a
shipped proprietary binary may be `allow` for an internal tool.

## Component table

```markdown
| Component | Version | License (SPDX) | Evidence (file or URL, date read) | Shipped? | Modified? | Relationship | Category | Result | Obligations |
| libexample | 2.4.1 | LGPL-2.1-or-later | vendor/libexample/COPYING, 2026-03-02 | yes | no | dynamically linked | review | compatible; counsel on relinking for mobile build | notice, license text, library source, relink ability |
```

## SBOM queries

```bash
# SPDX 2.x JSON
jq -r '.packages[] | [.name, .versionInfo, .licenseDeclared, .licenseConcluded] | @tsv' sbom.spdx.json
jq -r '.packages[] | select((.licenseConcluded // "NOASSERTION") == "NOASSERTION" and (.licenseDeclared // "NOASSERTION") == "NOASSERTION") | .name' sbom.spdx.json

# CycloneDX JSON
jq -r '.components[] | [.name, .version, ((.licenses // []) | map(.license.id // .license.name // .expression) | join(" "))] | @tsv' sbom.cdx.json
```

## Third-party notices file

```text
THIRD-PARTY NOTICES

This product includes third-party components under the licenses below.

------------------------------------------------------------
<component name> <version>
Source: <URL of the exact version>
License: <SPDX identifier>
<copyright lines exactly as they appear in the component>

<full license text, or "See the <SPDX identifier> text at the end of this file">
<contents of the component's NOTICE file, if it has one>
------------------------------------------------------------
```

For licenses that require source, add where the corresponding source can be
obtained (an archive shipped alongside, a download location kept available for
the required period, or the written offer) and who to contact.
