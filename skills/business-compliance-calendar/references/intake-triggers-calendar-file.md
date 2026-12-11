# Intake questions, event triggers and calendar file

Read this at workflow step 1 (intake), step 6 (calendar file) and step 7 (triggers). Nothing here states a deadline; dates come only from the official sources cited in the register.

## Intake questions

| Topic | Ask |
| :--- | :--- |
| Place | Country, state or province, city or county of registration and of each place of business |
| Entity | Legal form, formation date, registration number location, financial year end |
| Tax | Which taxes the business is registered for; filing frequency assigned by the authority |
| People | Employees or contractors, where they work, who runs payroll |
| Activity | Industry, regulated activities, premises, vehicles, imports, online sales into other places |
| Cover | Insurance policies held, insurer or broker, renewal dates on the schedules |
| Contracts | Lease, loans, key supplier and software contracts with renewal or notice dates |
| Ownership | Investors, share or option plans, a board |
| Advisers | Accountant, lawyer, payroll provider, broker, registered agent |

## Event triggers

| Event | Ask the adviser about |
| :--- | :--- |
| First employee or first hire in a new place | Payroll registrations, mandatory insurance, local employment rules |
| Sales into a new state or country, or revenue crossing a threshold | Sales tax, VAT or GST registration and filing |
| New premises, vehicles or regulated activity | Permits, inspections, insurance changes |
| Change of address, directors, officers or owners | Registrar and tax authority notifications and their time limits |
| Investment, new share class or option grants | Securities filings, valuations, board approvals |
| Financial year end changed, or entity converted | Every relative date in the register |

## Calendar file

```text
BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Example Co//Compliance Calendar//EN
BEGIN:VEVENT
UID:cc-014-<year>@example.com
DTSTAMP:<YYYYMMDD>T<HHMMSS>Z
DTSTART;VALUE=DATE:<YYYYMMDD due date from the register>
SUMMARY:[CC-014] <obligation> due - owner <name>
DESCRIPTION:Source: <official URL> read <date>. Preparer: <name>.
BEGIN:VALARM
ACTION:DISPLAY
DESCRIPTION:[CC-014] due in 30 days
TRIGGER:-P30D
END:VALARM
END:VEVENT
END:VCALENDAR
```

One `VEVENT` per dated row, with a stable `UID` so a re-import updates the event; one `VALARM` per reminder. Escape commas and semicolons in text values with a backslash. Never put identifiers or credentials in an event.
