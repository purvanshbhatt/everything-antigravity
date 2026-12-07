---
name: privacy-policy-and-terms
disable-model-invocation: true
description: >-
  Drafts public privacy notices and terms of service from a product's real
  data practices: builds a data map from code, vendors and configuration
  first, writes every statement against it, covers GDPR Article 13 and 14 and
  CCPA/CPRA notice elements, and lists gaps where practice must change before
  the text is true. Use when launching a product, adding trackers or markets,
  or refreshing stale terms. Drafts for lawyer review; not legal advice.
---

# Privacy Policy and Terms

A privacy notice is a factual description of what a product does with personal
data, and terms of service are the contract for how it is used. Both are
drafted from evidence: the data map comes first, each sentence traces to a row
in it, and anything the product cannot yet honour goes on a gaps list instead
of into the text.

**Ground rules.**

- **Not legal advice.** Which laws apply depends on where the company and its users are and on the date. Ask for the jurisdictions and the as-of date first. A licensed lawyer reviews both documents before they are published or relied on.
- **No invented authority.** Do not cite an article, section, regulator guidance or threshold from memory. Read it at the official source (EUR-Lex, the legislature's or regulator's site) and record the date read; otherwise mark it `[UNVERIFIED]`.
- **Confidential by default.** The data map, vendor contracts and code are confidential. Do not paste them into external policy generators or other services without the user's consent.

## When to use

- "Write a privacy policy and terms for our app", from a real codebase or product description.
- A new SDK, tracker, vendor, AI feature, market or age group changes what is collected.
- A drift check: does the published notice still match the product, the cookie banner and the app-store disclosures?
- Preparing the notice elements for GDPR, UK GDPR or CCPA/CPRA for counsel to finalise.

## When not to use

- Internal policies (acceptable use, security, AI use, expenses): `policy-drafting`.
- Building consent storage, deletion jobs or request handling: `gdpr-privacy`. Health and card data programmes: `hipaa-compliance`, `pci-dss`.
- Reviewing another company's terms or a data processing agreement: `contract-review`.
- Negotiated B2B agreements: `contract-drafting`.
- Open-source licence text and notices: `open-source-licensing`.

## Workflow

1. **Scope.** Record the legal entity, the product surfaces (web, iOS, Android, API), business model, user types (consumers, business users, children or teens), where users are, the company's role for each activity (decides the purposes, or processes on a customer's instructions), the as-of date and the person who approves the text.

   **Check:** A scope note names the entity, surfaces, markets, role and approver.

2. **Build the data map from the product.** Search the repository with `grep_search`, or from a shell:

   ```bash
   git grep -nEi 'gtag\(|googletagmanager|firebase|segment|mixpanel|amplitude|posthog|hotjar|fbq\(|sentry|intercom|stripe'  # SDKs and vendors
   git grep -nEi 'document\.cookie|set-cookie|localStorage|sessionStorage|indexedDB'                                       # cookies and device storage
   git grep -nEi 'email|phone|birth|address|latitude|ip_address|user_agent' -- '*.sql' '*.prisma' '*models*'               # stored fields
   git grep -nE 'uses-permission|NS[A-Za-z]+UsageDescription'                                                              # mobile permissions
   ```

   Also read the dependency manifests, database migrations, logging and analytics configuration, the iOS privacy manifest (`PrivacyInfo.xcprivacy`) and any retention or deletion jobs. Write one row per data category:

   | Category | Fields | Source | Purpose | Legal basis | Recipients and their role | Location and transfer | Retention | Evidence |
   | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
   | Account | email, name | User | Sign-in, service messages | Contract | Auth vendor (processor) | EU region | Until deletion + 30 days | `db/migrations/001_users.sql` |

   **Check:** Every SDK, cookie, stored personal field and permission found in code has a row with an evidence path.

3. **Confirm the map with people.** Code does not show everything: ask for the vendor list and signed data processing agreements, marketing and support tools, data bought or received from partners, offline collection, and whether any data is sold or shared for advertising. Mark each row `confirmed by <name>` or `unconfirmed`.

   **Check:** No row is both unconfirmed and relied on in the draft.

4. **Record which regimes are in play.** Fill the applicability table under Patterns from the scope facts. Write `applies`, `appears not to apply` or `counsel` with the fact relied on. Do not state a legal conclusion as settled.

   **Check:** Each regime row cites a fact from the scope note, and thresholds were read at source or marked `[UNVERIFIED]`.

5. **Draft the privacy notice from the map.** Use the [GDPR and CCPA element checklist](references/gdpr-ccpa-elements.md). Each sentence traces to a map row; keep a trace table (sentence or section, row, evidence). Write a short summary layer first, then detail under headings that match reader questions. Name categories of recipients and real retention periods or criteria; "may" appears only with who, what and when.

   **Check:** Every checklist element is `covered (section)`, `n/a (reason)` or `counsel`, and no sentence lacks a map row.

6. **Draft the terms from how the product works.** Use the product-fact table under Patterns: read the sign-up, billing, cancellation, content upload and account-deletion flows in code or in the running product, and describe what they do. Clauses that allocate legal risk (disclaimers, liability caps, indemnities, governing law, arbitration, class waivers, consumer withdrawal rights) are drafted as proposals and marked `[COUNSEL]`.

   **Check:** Each operational clause matches an observed flow, and each risk clause carries a `[COUNSEL]` question.

7. **Cross-check every public statement.** Compare the drafts with the cookie banner, consent settings, app-store privacy labels, Play data-safety form, in-app permission prompts, marketing and security pages, and the sub-processor list.

   **Check:** A consistency table lists each surface with matches or the mismatch to fix.

8. **Write the gaps list.** Where the notice needs to say something the product does not yet do (no deletion path, no opt-out link, no retention limit, tracker firing before consent), record it for the team. Do not paper over it in the text.

   | Statement needed | Current practice | Fix practice or change text | Owner |
   | :--- | :--- | :--- | :--- |

   **Check:** Every gap has an owner, and the draft makes no claim that depends on an open gap.

9. **Hand over for review and versioning.** Deliver both drafts with the data map, trace table, applicability table, gaps list and questions for counsel. Keep the sources under version control with an effective date and changelog. Do not publish, replace a live page, change a consent banner or notify users without the user's explicit confirmation.

   **Check:** Each draft is headed "Draft for legal review. Not legal advice", with jurisdictions and as-of date, and nothing was published.

## Patterns

### Applicability table

| Regime | Facts that matter | Status |
| :--- | :--- | :--- |
| EU GDPR | Establishment in the EU, or offering goods or services to, or monitoring, people in the EU | applies / appears not to apply / counsel |
| UK GDPR | The same tests for the United Kingdom | |
| Cookie and device-storage rules | Non-essential cookies or SDKs read or write on the user's device | |
| CCPA/CPRA | For-profit business handling Californians' data that meets a revenue, data-volume or data-sale threshold; the figures are adjusted, so read the current ones | |
| Other US state privacy laws | Residents of other states; thresholds differ per state | |
| Children's rules | Service directed to children, or knowledge that children use it | |
| Sector rules | Health, financial, education or biometric data | |
| Platform rules | App-store requirements for a policy link, privacy labels and in-app account deletion | |

### Terms of service: product facts that drive clauses

| Product fact to establish | Clause it drives |
| :--- | :--- |
| Who can sign up; any age gate | Eligibility and accounts |
| Free, trial, subscription or usage billing; how renewal and cancellation work | Fees, renewal, cancellation, refunds (auto-renewal disclosure is regulated in many places: `[COUNSEL]`) |
| Whether users upload or publish content | Licence to host and display, content rules, moderation, takedown route (see `intellectual-property`) |
| AI features: what is generated, whether inputs train models | Output accuracy wording, acceptable use, and a matching statement in the privacy notice |
| API, rate limits, scraping or resale | Acceptable use and technical limits |
| What happens to data on closure; export window | Termination and effect of termination |
| How changes are announced today (email, in-app) | Changes to the service and to the terms |
| Consumers, businesses or both | Which mandatory consumer protections may apply: `[COUNSEL]` |
| How acceptance is captured | Sign-up needs an affirmative act next to a link to the terms, and a stored record of user, time and version |

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Start from a template or generator and fill in the name | Start from the data map | A template describes someone else's product |
| Write the notice the company wishes were true | Put the difference on the gaps list | Inaccurate privacy statements can be treated as deceptive |
| Rely on the developer's memory of what is collected | Search the code and manifests, then confirm with people | SDKs and logs collect more than anyone remembers |
| "We may share data with trusted partners" | Name recipient categories, purposes and conditions | Vague wording fails transparency duties and tells the reader nothing |
| State "we comply with GDPR and CCPA" | Describe the practices and rights | A blanket claim is a promise the text cannot support |
| Copy liability and arbitration clauses from a large company's terms | Draft a proposal and mark `[COUNSEL]` | Validity depends on jurisdiction and on who the users are |
| Link the terms in the footer and call that acceptance | Capture an affirmative act and record the version | Terms a user never saw may not bind them |
| Paste the schema into an online policy generator | Draft in the workspace | The schema and vendor list are confidential |

## Verification checklist

- [ ] Entity, surfaces, markets, role, jurisdictions and as-of date are recorded.
- [ ] The data map covers every SDK, cookie, stored field and permission found, with evidence, and was confirmed by a person.
- [ ] Every sentence of the notice traces to a map row.
- [ ] Each GDPR and CCPA/CPRA element is covered, marked n/a with a reason, or sent to counsel.
- [ ] Operational clauses in the terms match observed product flows; risk clauses are marked `[COUNSEL]`.
- [ ] Banner, app-store disclosures and marketing pages agree with the drafts.
- [ ] The gaps list has owners, and the draft does not depend on an open gap.
- [ ] No legal reference is cited unless read at an official source.
- [ ] Drafts are marked for legal review, and nothing was published or sent externally.

## Related

- Knowledge: `policy-drafting`, `gdpr-privacy`, `contract-review`, `contract-drafting`, `intellectual-property`, `hipaa-compliance`, `pci-dss`, `soc2-compliance`, `editing`.
- Agents: `compliance-auditor` (notice-versus-practice drift check), `technical-writer` (plain-language pass).
