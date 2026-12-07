---
name: intellectual-property
disable-model-invocation: true
description: >-
  Covers copyright, trademark and patent basics for founders and legal teams:
  matching an asset to the right that protects it, ownership and assignment
  chain checks, trademark clearance searches, takedown and counter-notice
  drafts, and prior-art search preparation with a search log. Use when naming
  a product, checking who owns code or content, responding to infringement, or
  preparing an invention for a patent attorney. Not legal advice.
---

# Intellectual Property

Work out which IP right covers an asset, whether the organization actually
owns it, whether a new name or invention collides with something earlier, and
what a notice to a host or platform must contain. The output is an evidence
file (asset register, chain of title, search logs, drafts) that lets an IP
lawyer give an opinion quickly.

**Ground rules.**

- **Not legal advice.** IP rights are territorial and the rules change. Ask for the countries that matter and the as-of date, plus the key dates (creation, first publication, first use, first public disclosure). A licensed lawyer, and for patents a registered patent attorney, reviews anything that will be relied on, filed or sent.
- **No invented authority or search results.** Do not cite cases, statutes, registrations or prior-art references from memory. Every mark, patent and legal provision in the output was read at an official register or primary source in this session, with the date; anything else is `unverified`.
- **Confidential by default.** Unfiled inventions, unreleased names and client documents are confidential, and disclosing an invention before filing can destroy patent rights. Do not enter them into external services or public search tools without the user's consent.

## When to use

- "Can we use this name?": a first-pass trademark clearance search.
- "Do we own this code, design or content?": employees, contractors, founders, agencies, open-source and AI-assisted work.
- Someone copied the product, or the user received a takedown: drafting a notice or counter-notice for review.
- Preparing an invention disclosure and a prior-art search before meeting a patent attorney.
- Diligence before a funding round or sale.

## When not to use

- Open-source licence obligations and compatibility: `open-source-licensing`.
- Drafting the assignment or licence agreement itself: `contract-drafting`. Reviewing one: `contract-review`.
- A legal opinion on infringement, validity, registrability or freedom to operate: an IP lawyer. This skill prepares the file.
- Research memos on IP case law: `legal-research-memo`.
- Litigation documents once a dispute is filed: `litigation-support`.

## Workflow

1. **Intake.** Record the asset, the goal (protect, clear, enforce or respond), the countries of interest, the as-of date and the key dates. For anything unpublished, confirm how it may be handled before searching.

   **Check:** The intake note lists asset, goal, countries, dates and confidentiality limits.

2. **Match the asset to the rights** using the table under Patterns. One product usually carries several.

   **Check:** The asset register has one row per asset with the candidate right, owner on record and status.

3. **Trace the chain of title.** For each asset list everyone who created it and the document that moves their rights to the organization.

   ```bash
   git shortlog -sne --all        # every commit author with name and email
   ```

   Match each contributor, designer, agency and co-founder to a signed agreement, and read the IP clause with `view_file`: it should assign rights in the present tense ("hereby assigns"), cover the actual work and dates, and be signed by the right parties. For registered rights, compare the owner shown on the official register with the organization's exact legal name. Use the default-ownership table to decide where a document is needed; treat the defaults as leads for counsel, not answers.

   **Check:** Every creator maps to a document, or to a gap with a proposed fix (assignment, confirmation, replacement of the work).

4. **Run a first-pass trademark search** for a proposed name or logo. Search the registers for the target countries (USPTO Trademark Search, EUIPO eSearch plus and TMview, UK IPO, WIPO Global Brand Database) and unregistered use (web, app stores, domain names, company registers, social handles). Search identical and similar marks: same sound, look-alike spelling, same meaning, translations. Note the goods and services and their Nice classes. Log every query using the template in [notices and search logs](references/notices-and-search-logs.md).

   **Check:** The log shows sources, queries, dates and hits, and the conclusion is worded "no conflicting mark found in the sources searched" or lists the conflicts. It never says the name is "available".

5. **Clear third-party material.** List every image, font, track, dataset, text and code component not created in-house, with its licence, the proof of it (receipt, licence text and version, date) and whether the intended use fits. Send software dependencies to `open-source-licensing`. Reliance on an exception such as fair use or fair dealing is a `counsel` item.

   **Check:** Each third-party item is `licensed (proof)`, `replace` or `counsel`.

6. **Prepare a prior-art search.** Write the invention disclosure (problem, solution, what is new, alternatives, inventors, dates, any disclosure or sale). Break the idea into features, list keywords with synonyms, and find classification codes (CPC or IPC). Search patent databases (Espacenet, Google Patents, USPTO Patent Public Search, WIPO PATENTSCOPE) and non-patent sources (papers, standards, manuals, repositories, archived web pages). Log queries and chart each reference against the features.

   **Check:** The feature chart cites document number, publication date and the passage for every match, and makes no statement that the invention is or is not patentable.

7. **Draft a takedown notice or a response.** First collect evidence: the original work and proof of ownership, the infringing locations (exact URLs), dated screenshots, and why no licence or exception applies. Choose the route: a copyright notice to the host's designated agent, the platform's own trademark or counterfeit form, or a lawyer's letter. Draft from the templates in [notices and search logs](references/notices-and-search-logs.md). A notice contains statements made under penalty of perjury, and a knowingly false one creates liability, so the rights holder or their lawyer reviews, signs and sends it. The agent never submits a notice or contacts the other side.

   **Check:** Every required element is present, each URL was opened and matches the evidence, and the draft is marked "for review and signature; not sent".

8. **Deliver the IP file:** asset register, chain-of-title table with gaps, search logs, feature chart, drafts and questions for counsel.

   **Check:** The file opens with the not-legal-advice line, the countries and as-of date, and lists what was not searched.

## Patterns

### Which right protects what

| Right | Protects | How it arises | Duration (verify per country) |
| :--- | :--- | :--- | :--- |
| Copyright | Original expression: code, text, images, music, video. Not ideas, methods or facts | Automatically on creation in most countries; registration, where offered, helps enforcement | Long: commonly the author's life plus 50 to 70 years |
| Trademark | Signs that identify source: names, logos, slogans | Registration; in some countries also use | Renewable without limit, commonly in 10-year periods, while used |
| Patent | New, non-obvious, useful technical inventions | Only by application and grant, country by country | Generally 20 years from filing |
| Design right | The appearance of a product or interface | Registration; limited unregistered protection in some places | Varies |
| Trade secret | Valuable information kept confidential by reasonable measures | No registration | As long as it stays secret |

### Default ownership: where a document is needed

| Creator | Common starting point | Look for |
| :--- | :--- | :--- |
| Employee, within the job | Employer often owns; inventions and some countries differ | Employment contract IP clause, invention assignment |
| Contractor, freelancer, agency | Creator usually keeps ownership unless assigned in writing | Signed present-tense assignment; moral-rights waiver or consent where the law allows |
| Founder, before incorporation | The founder personally | Assignment from founder to company |
| Open-source contributor | Contributor keeps copyright and licenses it | Project licence, sign-off or contributor agreement |
| Generative AI tool | Protection for output without human authorship is uncertain and differs by country | Record of the human contribution; the tool's terms; `counsel` |
| Co-creators | Joint-ownership rules vary widely | Written agreement on use and licensing |
| University or grant-funded work | The institution or funder may hold rights | IP policy and grant terms |

### Trademark strength

Generic terms cannot be protected; descriptive terms are weak and usually need
proof that buyers recognise them; suggestive, arbitrary and invented words are
progressively stronger. Similarity is judged on sound, appearance and meaning
together with how related the goods or services are, so an identical name in an
unrelated field and a similar name in the same field are different risks. Use
the registered-mark symbol only where the mark is registered.

### Patent searches

A novelty search asks whether the idea was published anywhere before filing;
this skill prepares that one. Freedom-to-operate searches (in-force claims in
the target countries) and invalidity searches are patent-attorney work.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Report a name as "clear" after an exact-match search | Search similar marks and unregistered use; report what was searched | Conflicts turn on similarity, and registers do not list everything |
| Assume paying for work means owning it | Find the written assignment | Contractors commonly keep ownership without one |
| Accept "agrees to assign" as an assignment | Flag for counsel and look for present-tense words | A promise to assign may not transfer title |
| Describe an unfiled invention in a blog, demo or public tool | Keep it confidential until counsel advises | Prior disclosure can bar a patent in many countries |
| Send a takedown for every unwelcome use | Check ownership, the exact material and possible exceptions first | False or careless notices create liability |
| State that something infringes or is patentable | Present the evidence and the open question | That is a legal opinion |

## Verification checklist

- [ ] Countries, as-of date and key dates are recorded.
- [ ] Each asset is in the register with its candidate right, recorded owner and status.
- [ ] Every creator maps to a signed document or a listed gap.
- [ ] Search logs give sources, queries, dates and results, and state what was not searched.
- [ ] Every mark, patent and legal provision cited was read at an official source.
- [ ] Third-party materials have licence proof or an action.
- [ ] Notices contain every required element and are marked for review and signature.
- [ ] No opinion on infringement, validity, registrability or patentability is stated.
- [ ] Nothing confidential was sent to an external service, and nothing was filed or sent.

## Related

- Knowledge: `open-source-licensing`, `contract-drafting`, `contract-review`, `legal-research-memo`, `litigation-support`, `visual-identity`, `open-source-maintenance`.
- Agents: `deep-researcher` (register and prior-art searches that return links and exact passages).
