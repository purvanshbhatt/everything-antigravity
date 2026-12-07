---
name: open-source-licensing
disable-model-invocation: true
description: >-
  Identifies the licenses in a codebase and its dependencies, checks
  compatibility with how the software is distributed, lists obligations
  (notices, source offers, copyleft triggers), runs SBOM-based license audits
  and helps choose an outbound license. Use when auditing dependencies before
  a release or funding round, adding a copyleft or source-available component,
  writing a third-party notices file, or licensing a new project. Not legal
  advice.
---

# Open Source Licensing

Find out which licenses govern the code that ships, whether they can be
combined with each other and with the product's own license, and what must be
done to comply. The output is an audit a lawyer can sign off: a component
table with evidence, conflicts, an obligations checklist and a notices file.

**Ground rules.**

- **Not legal advice.** What counts as a derivative work, and how a license is enforced, depends on the jurisdiction and the facts. Ask for the jurisdictions that matter and the as-of date. A licensed lawyer reviews any conclusion that a release, sale or filing will rely on.
- **No invented terms or authority.** Read the license text from the component's own `LICENSE` file at the pinned version, or from the SPDX license list or the steward's site. Do not quote a clause, a compatibility ruling or a court decision from memory; mark anything not read at source `unverified`.
- **Confidential by default.** Private source code and dependency lists are confidential. Run scanners locally; do not upload code or SBOMs to an external service without the user's consent.

## When to use

- A license audit before a release, customer review, funding round or acquisition.
- "Can we use this GPL / AGPL / BUSL / SSPL component in our product?"
- Generating or checking a `THIRD-PARTY-NOTICES` file or a source-code offer.
- An SBOM shows `NOASSERTION`, unknown or custom licenses.
- Choosing a license for a new open-source project, or checking that its dependencies allow it.

## When not to use

- Vulnerability scanning, signing, provenance and SBOM generation itself: `supply-chain-security`.
- Community files, contribution flow, DCO or CLA setup: `open-source-maintenance`.
- Who owns the code your own team and contractors wrote: `intellectual-property`.
- Negotiating a commercial license or exception with a vendor: `contract-review`.

## Workflow

1. **Intake.** Record what ships and how (see the distribution table under Patterns), the product's outbound license, the jurisdictions, the as-of date, and any existing company policy listing allowed, review and denied licenses.

   **Check:** A scope line names each shipped artifact, its distribution model and its outbound license.

2. **Inventory what actually ships.** Generate an SBOM from the built artifact or the resolved lockfile, not from the top-level manifest alone, so transitive dependencies are included.

   ```bash
   syft scan dir:. -o spdx-json > sbom.spdx.json
   jq -r '.packages[] | [.name, .versionInfo, .licenseDeclared, .licenseConcluded] | @tsv' sbom.spdx.json | sort -u

   # cross-check with the ecosystem's own tool
   npx license-checker --production --json      # Node
   pip-licenses --format=json --with-urls       # Python
   cargo deny check licenses                    # Rust
   go-licenses report ./...                     # Go
   ```

   Then add what package managers miss: vendored or copied source, fonts, images, datasets and model weights (`find_by_name` for `LICENSE*`, `COPYING*`, `NOTICE*`; `grep_search` for `SPDX-License-Identifier`).

   **Check:** The component count matches the lockfile or image contents, and non-package items are listed.

3. **Identify each license from its text.** Package metadata is a claim, not proof. Open the license file in the version being shipped and confirm the SPDX identifier. Resolve each `NOASSERTION`, `UNKNOWN`, missing or custom entry by reading the repository at the pinned tag. In SPDX expressions `OR` lets you choose, `AND` means all apply and `WITH` adds an exception. Note projects that changed license between versions.

   ```bash
   scancode --license --copyright --json-pp scan.json vendor/   # vendored code
   ```

   **Check:** Every row has an identifier, the evidence path or URL, and the date read; unknowns are zero or listed as blockers.

4. **Record how each component is used:** shipped or development-only, modified or not, and its relationship to the product's code (statically linked, dynamically linked, separate process or service, build tool, copied in).

   **Check:** Every shipped component has a usage entry; development-only items are excluded with a reason.

5. **Check compatibility** against the outbound license and the distribution model using the [license matrix](references/license-matrix.md). Compatibility is directional: permissive code can flow into a copyleft work, but not the reverse. List each conflict with the two licenses and the reason.

   **Check:** Each copyleft, network-copyleft and source-available component has an explicit `compatible`, `conflict` or `counsel` result.

6. **List the obligations the distribution model triggers,** per component, from the matrix: license texts and notices to reproduce, `NOTICE` files, change statements, source to provide or offer, relinking ability, installation information, source access for network users.

   **Check:** The obligations checklist has an owner and an evidence item for each line.

7. **Resolve conflicts.** Options: remove or replace the component; use a version or dual-license branch under different terms; comply by releasing the required source; obtain a commercial license or written exception from the copyright holder; or restructure how the component is used, which is a `counsel` question because it turns on what counts as a combined work.

   **Check:** Every conflict has a chosen option, an owner and a date, or is escalated to counsel.

8. **Produce the notices file** from the component table, not by hand, using the template in the license matrix: component, version, source URL, identifier, copyright lines as they appear, license text and any `NOTICE` content. Ship it where recipients will find it.

   **Check:** Every shipped component appears in the notices file, and a spot check of five entries matches their license files.

9. **Gate future changes.** Encode the policy as an allow list and fail the build on anything else or unknown, for example `npx license-checker --production --onlyAllow "MIT;Apache-2.0;BSD-3-Clause;ISC"`, a `deny.toml` for `cargo deny`, or the dependency-review check in `supply-chain-security`.

   **Check:** A pull request that adds a denied license fails the check.

10. **Deliver the audit:** scope, component table, conflicts and decisions, obligations checklist, notices file, unknowns and questions for counsel.

    **Check:** The report opens with the not-legal-advice line, jurisdictions and as-of date, and every license statement cites the text it was read from.

## Patterns

### License families

| Family | Examples (SPDX) | Core condition |
| :--- | :--- | :--- |
| Permissive | `MIT`, `BSD-2-Clause`, `BSD-3-Clause`, `ISC`, `Apache-2.0` | Keep copyright and license notices; Apache adds NOTICE propagation, change statements and a patent grant |
| Weak copyleft | `MPL-2.0`, `LGPL-3.0-only`, `EPL-2.0` | Share changes to the covered files or library; your own code may stay under other terms |
| Strong copyleft | `GPL-2.0-only`, `GPL-3.0-or-later` | Distributing a work based on it means offering the whole work's source under the same license |
| Network copyleft | `AGPL-3.0-only` | As GPL version 3, plus a source offer to remote users of a modified version |
| Source-available, not open source | `BUSL-1.1`, `SSPL-1.0`, `Elastic-2.0`, Commons Clause | Restrictions on production use, hosting as a service or selling |
| No conditions | `CC0-1.0`, `Unlicense`, `0BSD` | None; check for patent carve-outs |
| Content and fonts | `CC-BY-4.0`, `CC-BY-SA-4.0`, `OFL-1.1` | For docs, media and fonts; non-commercial and no-derivatives variants are not open |
| No license at all | | All rights reserved: no permission to use or copy |

### What the distribution model triggers

| How it reaches users | Obligations usually in play |
| :--- | :--- |
| Internal use only | GPL-family notice and source duties attach to distribution, so usually none; source-available use restrictions still apply |
| Hosted service | Server-side GPL, LGPL or MPL code is generally not "distributed"; AGPL network terms (for modified versions) and service restrictions (SSPL, Elastic, BUSL) do apply; JavaScript sent to browsers is distributed |
| Binaries, apps, on-premises installs, container images | Notice and source obligations for everything inside the artifact |
| Devices and firmware | The same, plus installation information under version 3 of the GPL and LGPL for consumer products |
| Published library or SDK | Your outbound license must be one that every bundled inbound license permits |

Whether linking, plugins or API calls make a combined work under a copyleft
license is disputed and differs by jurisdiction: record the technical
relationship and treat the conclusion as `counsel`.

### Choosing an outbound license

Pick by goal: `MIT` for the widest adoption; `Apache-2.0` for permissive terms
with an express patent grant; `MPL-2.0` or `LGPL-3.0-or-later` when changes to your own
files or library must come back; `GPL-3.0-or-later` when every distributed derivative
must stay open; `AGPL-3.0-or-later` when hosted modified versions must too;
`CC-BY-4.0` for documentation and media. Before publishing, confirm the organization holds the
rights to every contribution and that every dependency permits the chosen
license, add the unmodified text as `LICENSE`, and set the SPDX identifier in
the manifest and file headers. Do not write a custom license.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Trust the `license` field in package metadata | Read the license file at the pinned version | Metadata is often missing, wrong or outdated |
| Audit only direct dependencies | Audit the resolved tree and the built artifact | Most components, and most surprises, are transitive |
| Treat "source-available" as open source | Classify it separately and read the use restrictions | BUSL, SSPL and similar licenses restrict commercial or hosted use |
| Decide "dynamic linking is fine" as a rule | Record the relationship and ask counsel | The legal effect of linking is unsettled |
| Copy a snippet that has no license | Find its license or rewrite the code | No license means no permission |
| Assume an upgrade keeps the same license | Check the license at each upgrade | Projects relicense |
| Upload private code to an online scanner | Run scanners locally | Confidentiality |

## Verification checklist

- [ ] Shipped artifacts, distribution models, outbound license, jurisdictions and as-of date are recorded.
- [ ] The inventory covers transitive dependencies and non-package items.
- [ ] Every component's license was confirmed from its text, with evidence and date.
- [ ] No unknown or `NOASSERTION` license remains unexplained.
- [ ] Each copyleft and source-available component has a compatibility result.
- [ ] Triggered obligations are listed with owners and evidence.
- [ ] The notices file is generated and matches the component table.
- [ ] A CI check enforces the license policy.
- [ ] Combined-work questions and all conflicts are with counsel or resolved; the report says it is not legal advice.

## Related

- Knowledge: `supply-chain-security`, `open-source-maintenance`, `intellectual-property`, `contract-review`, `dependency-upgrades` (moving off a problem license), `release-management`.
- Agents: `compliance-auditor` (policy-versus-inventory check), `security-guard` (dependency admission review).
