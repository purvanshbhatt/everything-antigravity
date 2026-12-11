---
name: startup-incorporation-checklist
disable-model-invocation: true
description: >-
  Walks founders through incorporating a startup: the questions that decide
  entity type and jurisdiction, founder share issuance, IP assignment,
  registrations, bank and accounting setup, cap table hygiene and a corporate
  records folder, with each item marked founder, lawyer or accountant. Use
  when founders are about to incorporate or are cleaning up a rushed setup.
  Not legal or tax advice; rules differ by country.
---

# Startup Incorporation Checklist

Incorporation mistakes are cheap to avoid and expensive to repair during a
funding round or a sale. This skill gathers the facts a lawyer and accountant
need, turns the setup into a tracked checklist, and marks who must do each
item. It does not choose the entity or jurisdiction, file anything, or draft
legal documents.

**Ground rules.** This is not legal, tax or financial advice. Company law, tax,
employment and registration rules differ by country and often by region, so ask
where the founders live, where the company will operate and where it expects
to raise money, and flag every structural and tax decision for a qualified
lawyer or accountant. Do not state fees, deadlines or thresholds from memory:
they change, so point to the official registry or the adviser. Company
documents, identity papers and bank details are confidential and are not sent
to external services without the founders' consent.

## When to use

- "We are about to incorporate; what do we need to do?".
- Choosing where and how to form the company, before meeting a lawyer.
- A company was formed quickly online and the founders want to find the gaps.
- A new co-founder, contractor or first employee is joining.

## When not to use

- Agreeing the founder split and vesting terms: `founder-equity-and-vesting`.
- Assembling documents for investors: `startup-data-room`.
- Drafting or reviewing specific agreements: `contract-drafting`, `contract-review`, and a lawyer.
- Website terms and privacy notices: `privacy-policy-and-terms`, `gdpr-privacy`.
- Cash planning after the account is open: `runway-and-burn-planning`.
- The actual decision on entity, jurisdiction or tax elections: a lawyer and an accountant.

## Workflow

1. **Collect the deciding facts.** Ask the questions in the fact-find below and write the answers in one note. Include the awkward ones: current employment contracts, university affiliations, visas, earlier companies and any code or designs made before today.

   **Check:** Every fact-find question has an answer or is marked "unknown, ask adviser".

2. **Prepare the entity and jurisdiction decision.** Summarise the options the founders are considering against the trade-offs table. Investors tend to prefer the entity forms they know; a lawyer and accountant who work with startups in the relevant countries make the recommendation. Look up registry details on official sources at the time (delegate to the `deep-researcher` subagent) rather than quoting from memory.

   **Check:** The note lists the options, the open questions for each adviser, and no recommendation from the agent.

3. **Create the tracked checklist.** Copy the master checklist below into a task list artifact or a sheet with columns: item, who, status, date done, document location. Remove items the advisers say do not apply; add local ones they name.

   **Check:** Every item has an owner (founder, lawyer or accountant) and a status.

4. **Form the company and issue founder shares.** Counsel prepares formation documents, the constitution (articles or bylaws), the first board decisions and the founder share purchases with vesting. Founders pay for their shares in the way counsel specifies and keep proof of payment. Ask the accountant immediately about any tax election or notification linked to receiving shares; some have short, strict deadlines.

   **Check:** Signed formation documents, a share register and proof of payment exist, and tax deadlines are in the calendar with an owner.

5. **Assign the intellectual property.** Everyone who has created anything for the company (founders, employees, contractors, agencies, friends) signs an agreement assigning that work to the company and keeping its information confidential. Work done before incorporation is assigned too. Give the lawyer each founder's current or recent employment contract and any university policy that may claim their work. Move domains, code repositories, cloud accounts, app store accounts and design files to accounts owned by the company, not by a person.

   **Check:** A table lists every contributor with a signed assignment and its date, and every key account shows the company as owner.

6. **Complete the registrations.** With the accountant and lawyer: tax identifiers, sales or value-added tax where applicable, employer registrations before the first payroll, registration in other regions where the company has people or premises, sector licences, data protection registration where required, and beneficial ownership filings.

   **Check:** Each registration has a confirmation document or number stored in the records folder.

7. **Set up bank and accounting.** Open a business account in the company's name and route every company payment through it. Never mix personal and company money; record anything a founder paid personally as an expense claim or a documented loan. Start bookkeeping from the first transaction, keep receipts, and agree the accounting basis, financial year and filing calendar with the accountant. Use a payroll provider before paying anyone. Use separate logins and two-factor authentication on the bank account.

   **Check:** The ledger's cash balance matches the bank statement, and a calendar lists every recurring filing with an owner.

8. **Keep the cap table clean.** Maintain one source of truth that lists every holder, class, number, date, price and vesting terms, plus options and convertible instruments. Each line must be backed by a signed document and the required approval. Make no verbal equity promises. Reconcile the cap table to the share register whenever anything changes.

   **Check:** Totals match the share register, and every row links to a signed document.

9. **Build the corporate records folder.** Store signed copies in a structured, access-controlled folder: formation, approvals, equity, IP, registrations, contracts, finance. This folder later feeds the data room.

   **Check:** A person outside the founding team could find the signed constitution, the share register and all IP assignments in a few minutes.

## Reference

### Fact-find

| Topic | Questions |
| :--- | :--- |
| People | Where does each founder live and pay tax? Citizenship and visa status? Other jobs, studies or companies? |
| Prior work | What was built before incorporation, by whom, using whose equipment and time? |
| Business | What is sold, to whom, in which countries? Is the sector regulated (finance, health, children, crypto, food, transport)? |
| Team | Where will employees and contractors be located in the first two years? |
| Money | Bootstrapped or raising? From which kind of investor and in which country? Any money already received? |
| Plans | Profit distribution or reinvestment? Likely exit? Share options for employees? |
| History | Any existing entity, signed agreements, promised equity or disputes? |

### Entity and jurisdiction trade-offs to raise with advisers

| Factor | Why it matters |
| :--- | :--- |
| Limited liability | Whether personal assets are separated from company debts |
| Investor familiarity | Funds often invest only in certain entity types and jurisdictions |
| Equity for employees | Whether options or shares can be granted simply and tax-efficiently |
| Tax on profits, founders and a future sale | Differs by entity, residence and holding period |
| Founders' residence | Managing a company from another country can create tax presence there |
| Administrative cost | Annual filings, audits, registered office, local director requirements |
| Changing later | Moving or converting an entity is possible but can be costly and taxable |

### Master checklist

| Item | Who | Notes |
| :--- | :--- | :--- |
| Entity type and jurisdiction decision | Lawyer and accountant | Based on the fact-find |
| Name check, trademark search, domain | Founder; lawyer for trademarks | Search registries in each target market |
| Formation filing, constitution, registered address | Lawyer or formation service | Keep stamped copies |
| First board and shareholder decisions | Lawyer | Appoint directors and officers, approve share issue |
| Founder share purchase and vesting | Lawyer | See `founder-equity-and-vesting` |
| Tax elections or notices tied to shares | Accountant | Ask on day one; deadlines can be short |
| Founders' agreement or shareholders' agreement | Lawyer | Roles, decisions, leaver terms |
| IP assignment and confidentiality, all contributors | Lawyer drafts; founder collects signatures | Include pre-incorporation work |
| Employment and contractor agreements | Lawyer | Worker status rules vary by country |
| Tax and employer registrations | Accountant | Before invoicing and before payroll |
| Business bank account | Founder | Company name only |
| Bookkeeping system, chart of accounts, receipts | Accountant sets up; founder maintains | From the first transaction |
| Payroll provider | Accountant | Before the first salary |
| Insurance | Founder with a broker | Ask what is compulsory locally |
| Licences and sector approvals | Lawyer | Before trading in regulated activities |
| Cap table and share register | Founder maintains; lawyer verifies | Reconcile after every change |

### Records folder layout

`01 Formation`, `02 Decisions`, `03 Equity`, `04 Intellectual property`, `05 Registrations and tax`, `06 Contracts`, `07 People`, `08 Finance`, `09 Insurance and licences`. ISO dates in file names; signed copies only.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Pick an entity because a blog said so | Take the fact-find to a lawyer and accountant | The right form depends on residence, investors and plans |
| Start building with no IP assignments | Assign all work, including earlier work, at formation | Investors will not fund a company that does not own its product |
| Ignore a founder's employment contract | Have counsel read it before work continues | An employer may have a claim on the work |
| Pay company costs from personal cards with no record | Company account; document any founder-paid expense | Mixed funds weaken liability protection and wreck the books |
| Keep the domain and cloud accounts in a founder's name | Company-owned accounts with shared recovery | A departing founder can lock the company out |

## Verification checklist

- [ ] The fact-find is complete, including residence, prior work and employment constraints.
- [ ] Entity and jurisdiction were decided by a lawyer and accountant, not by the agent.
- [ ] Formation documents, share register and proof of payment for founder shares exist.
- [ ] Every contributor has signed an IP assignment covering past and future work.
- [ ] Domains, repositories, cloud and store accounts are company-owned.
- [ ] Required registrations are confirmed with documents on file.
- [ ] A company bank account is in use and the ledger matches the statement.
- [ ] The cap table matches the share register and every row has a signed document.
- [ ] A compliance calendar and a records folder exist, and nothing confidential was shared without consent.

## Related

- Knowledge: `founder-equity-and-vesting`, `startup-data-room`, `fundraising-process`, `runway-and-burn-planning`, `contract-drafting`, `contract-review`, `privacy-policy-and-terms`, `gdpr-privacy`, `hiring`, `business-plan`.
- Agents: `compliance-auditor`, `deep-researcher`.
