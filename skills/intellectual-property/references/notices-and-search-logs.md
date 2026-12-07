# Notices and search logs

Templates for the drafts and logs the skill produces. Fill them from evidence
only. Every notice is reviewed, signed and sent by the rights holder or their
lawyer.

## Copyright takedown notice (United States, DMCA)

The notice-and-takedown procedure is in 17 U.S.C. § 512. Read the current text
at uscode.house.gov or govinfo.gov before drafting, and find the host's
designated agent in the US Copyright Office's designated agent directory or on
the host's own copyright page. A notice under § 512(c)(3) contains:

1. A physical or electronic signature of the owner or a person authorised to act for the owner.
2. Identification of the copyrighted work, or a representative list if several works are covered.
3. Identification of the infringing material and information reasonably sufficient for the host to locate it (exact URLs).
4. Contact information for the complaining party: address, telephone number, email.
5. A statement that the complaining party has a good-faith belief that the use is not authorised by the copyright owner, its agent or the law.
6. A statement that the information in the notice is accurate and, under penalty of perjury, that the complaining party is authorised to act for the owner.

```text
To: <designated agent name and address, from the directory>
Date: <date>

Re: Notice of claimed copyright infringement

1. Copyrighted work: <title, description, where the original is published, registration number if any>
2. Infringing material and location:
   - <exact URL 1>
   - <exact URL 2>
3. Complaining party: <name>, <address>, <telephone>, <email>
4. I have a good-faith belief that the use of the material described above is
   not authorised by the copyright owner, its agent or the law.
5. The information in this notice is accurate, and under penalty of perjury I
   am the owner, or am authorised to act on behalf of the owner, of an
   exclusive right that is allegedly infringed.

Signature: <physical or electronic signature of the authorised person>
```

Before sending, the signer confirms: the work is theirs or they are
authorised; each URL shows the material described; no licence covers the use;
and exceptions such as fair use were considered. A knowing material
misrepresentation in a notice or counter-notice creates liability for damages
under § 512(f).

## Counter-notice (United States, DMCA)

Used when the user's own material was removed by mistake or misidentification.
Under § 512(g)(3) it contains:

1. The subscriber's physical or electronic signature.
2. Identification of the material removed and where it appeared before removal.
3. A statement under penalty of perjury that the subscriber has a good-faith belief the material was removed or disabled as a result of mistake or misidentification.
4. The subscriber's name, address and telephone number, and a statement consenting to the jurisdiction of the federal district court for that address (or, for an address outside the United States, any district where the service provider may be found), and agreeing to accept service of process from the person who sent the original notice.

A counter-notice invites a lawsuit and discloses contact details to the
complainant: it is a `counsel` item every time.

## Other routes

| Situation | Route | Note |
| :--- | :--- | :--- |
| Trademark misuse or counterfeits on a marketplace or social platform | The platform's trademark or brand-protection form | Needs the registration number and jurisdiction |
| Host or platform serving the European Union | The platform's notice mechanism under the Digital Services Act | Read the current requirements on EUR-Lex; a notice must be precise and substantiated |
| Infringing domain name | The registrar's abuse contact, or a domain-name dispute procedure | Dispute procedures are lawyer-led |
| Repeated or commercial-scale infringement | A lawyer's letter | Threatening proceedings is itself regulated in some countries |

## Evidence checklist for any notice

- The original work, with its creation and first-publication dates and proof of ownership or authority.
- Each infringing location as an exact URL, with a dated full-page screenshot and, where possible, an archived copy.
- A side-by-side comparison showing what was copied.
- Checks made for a licence, permission or exception, and their result.
- A log of every notice drafted: date, recipient, URLs, who signed, outcome.

## Trademark search log

```markdown
Proposed mark: <mark>   Goods/services: <plain description>   Nice classes: <nn, nn>
Countries: <list>       As of: <date>

| # | Source | Query (exact text, filters) | Date | Hits reviewed | Notable results |
| 1 | <register name> | "<mark>" exact, all classes | 2026-03-02 | 4 | <mark, number, owner, class, status> |
| 2 | <register name> | phonetic and spelling variants: <list> | 2026-03-02 | 17 | ... |
| 3 | Web, app stores, domains, company register | "<mark>" + <sector term> | 2026-03-02 | - | ... |

Result table: | Earlier mark | Number and register | Owner | Goods/services | Status | Similarity (sound, look, meaning) | Relatedness of goods |
Not searched: <countries, registers, logo similarity, common-law sources not covered>
Conclusion: "No conflicting mark found in the sources searched" or the list of conflicts. Full search and opinion: trademark attorney.
```

## Invention disclosure outline

1. Title and one-paragraph summary.
2. The problem and how it is solved today.
3. The solution: how it works, with drawings or pseudocode.
4. What is believed to be new, feature by feature.
5. Alternatives and variations that would also work.
6. Inventors (everyone who contributed to the idea, not everyone on the project) and their employers.
7. Dates: conception, first written record, first build or test.
8. Any disclosure outside the organization, publication, offer for sale or public use, with dates and whether under an NDA.
9. Funding, collaboration or open-source code involved.

## Prior-art search log and feature chart

```markdown
| # | Database | Query (keywords, classification codes, date limits) | Date | Hits reviewed | Kept |
| 1 | <patent database> | <classification code> AND (<term> OR <synonym>) | 2026-03-02 | 60 | 3 |

| Feature | Reference A: <number, publication date> | Reference B: <title, date, URL> |
| F1 <feature> | Disclosed: para [0042], fig 3 | Not found |
| F2 <feature> | Not found | Disclosed: section 4.2 |
```

Record the publication date of every reference and where the date comes from.
Leave the question of patentability to the patent attorney.
