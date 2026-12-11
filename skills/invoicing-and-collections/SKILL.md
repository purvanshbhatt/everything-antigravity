---
name: invoicing-and-collections
disable-model-invocation: true
description: >-
  Gets a small business paid: complete invoices, payment terms agreed up
  front, an accounts receivable aging report, a reminder cadence from friendly
  to final notice, polite escalation, disputes, payment plans and a contact
  log. Use when the owner asks to draft an invoice, set terms, list who owes
  money, write a payment reminder or handle a late payer. Drafts only: the
  owner sends. Not legal advice.
---

# Invoicing and Collections

Most late payment is caused by the seller: a vague invoice, sent late, to the
wrong person, with no follow-up. Fix those first, then follow up on a fixed
schedule in a tone that keeps the customer. Firm steps are the owner's
decision, backed by the contract.

**Ground rules.** This is not accounting, tax or legal advice. Required
invoice fields, numbering, e-invoicing mandates, late fees, interest and
debt-collection conduct differ by country and state, and consumer debts are
regulated more strictly than business debts: ask for the jurisdiction and
customer type, and flag open points for an accountant or lawyer. Amounts,
dates and names come from the owner's invoice and payment exports, never from
memory. The agent drafts invoices and messages; the owner reviews and sends
them from their own account, and the agent never takes or moves a payment.
Customer details stay in the workspace. Never threaten, shame, or contact a
customer's employer, family or other third parties about a debt.

## When to use

- "Draft an invoice for this job", "what should my payment terms be?".
- "Who owes me money?": building an aging report from an invoice export.
- Writing a first, second or final payment reminder.
- A customer disputes an invoice, short-pays or asks for more time.
- Setting up a weekly collections routine and a contact log.

## When not to use

- Recording payments and reconciling the bank: `small-business-bookkeeping`.
- Projecting when cash will arrive: `cash-flow-forecasting`.
- Automated receipts and dunning emails from a billing system: `transactional-email` and `payments-stripe`.
- Drafting or reviewing the underlying contract: `contract-drafting` or `contract-review`.
- Answering general customer questions: `customer-support`.
- Formal demand letters, collection agencies and court claims: a lawyer.

## Workflow

1. **Set the frame.** Ask for: jurisdiction, whether customers are businesses or consumers, tax registration, the invoicing tool, accepted payment methods, and any signed terms that already exist. Read the invoice register and payments export with `view_file`.

   **Check:** The frame is written at the top of the working file, and every later amount traces to a row in an export.

2. **Agree terms before the work starts.** Terms belong in the quote or contract, not first seen on the invoice. Choose from the table below: deposit, milestones, net days, accepted methods, and what happens when payment is late. A late fee or interest applies only if the customer agreed to it and it is lawful where they are.

   **Check:** The owner can point to where the customer accepted the terms.

3. **Draft a complete invoice.** Include every item in the invoice contents list below. State the due date as a calendar date, not only "Net 30". Recompute each line, the tax and the total.

   **Check:** The draft passes the contents list, the arithmetic recomputes, and the number follows the previous invoice with no gap or duplicate.

4. **Send promptly, to the person who pays.** Invoice on the day of delivery or milestone. For larger customers, ask who handles accounts payable, whether a purchase order number is required, and when their payment runs happen. The owner sends; the agent records the sent date.

   **Check:** Every job delivered in the period has an invoice: compare the job list or timesheets with the register.

5. **Build the aging report.** One row per open invoice, with days overdue computed from the due date and grouped into the buckets below. List unapplied payments and credit notes separately.

   ```text
   Days overdue:  =MAX(0, TODAY() - [Due date])
   Bucket:        =IFS(D2=0,"Current", D2<=30,"1-30", D2<=60,"31-60", D2<=90,"61-90", TRUE,"90+")
   DSO:           = Accounts receivable / Credit sales in period x Days in period
   ```

   **Check:** The aging total equals the accounts receivable balance in the books. If not, find the unapplied payment or missing invoice before chasing anyone.

6. **Draft reminders on a cadence.** Use the cadence table. Each message names the invoice number, amount, due date, days overdue and how to pay, and makes one ask. Skip invoices that are paid, in dispute or under an agreed plan. Present drafts as a task list artifact for the owner to approve one by one.

   **Check:** Each draft matches the register to the cent, and none goes to a customer who paid yesterday: refresh the payments export first.

7. **Escalate politely and in steps.** When a customer raises a problem, stop reminders on that invoice, resolve the dispute separately, and ask for payment of the undisputed part. If they cannot pay, offer a written payment plan with dates. Pausing work, charging agreed late fees, a final notice and anything formal are decisions for the owner, taken against the contract and with advice.

   **Check:** Every invoice past 30 days has an owner-chosen next action and date.

8. **Keep records.** Log every contact, apply each payment to specific invoices, and correct mistakes with a credit note rather than editing or deleting an issued invoice. Write-offs go on the "for the accountant" list. Ask how long records must be kept in this jurisdiction.

   **Check:** For any open invoice, the log shows the last contact, any promised date and the next action.

## Patterns

### Invoice contents

- Seller's legal name, address and contact; tax or registration number if registered.
- Customer's legal name and billing address; the accounts payable contact; their purchase order number if they use one.
- Unique sequential invoice number; issue date; date of supply; due date.
- Line items: clear description, quantity, unit price, line total.
- Subtotal, tax rate and tax amount per rate, total due and currency.
- How to pay: methods, account details or payment link, and the reference to quote.
- Terms as agreed: late fee or interest, early-payment discount, deposit already received.

Confirm the legally required fields for the jurisdiction with the accountant; some places also require specific wording, formats or a government e-invoicing channel.

### Payment terms

| Term | Use it when | Watch for |
| :--- | :--- | :--- |
| Due on receipt or card at booking | Consumers, small jobs, new customers | Card fees |
| Deposit up front, balance on completion | Custom work, materials bought in advance | Deposit and refund rules vary by place |
| Milestone billing | Projects longer than a month | Define each milestone so it is not arguable |
| Net 14 or Net 30 | Established business customers | Their payment-run dates can add weeks |
| Early-payment discount ("2/10 net 30") | Cash is tight and margin allows | 2% for paying 20 days sooner is roughly 37% a year |
| Recurring auto-pay | Retainers and subscriptions | Needs the customer's clear authorization |

### Reminder cadence

| When | Channel | Tone and content |
| :--- | :--- | :--- |
| 7 days before due (large invoices) | Email | Courtesy note: invoice attached, due date, ask if anything is missing |
| 1 to 3 days after due | Email | Friendly: assume it was overlooked; restate amount and how to pay |
| 7 days after | Email | Direct: ask whether anything is blocking payment (PO, approval, a query) |
| 14 days after | Phone call by the owner | Ask for a specific payment date; confirm it in writing afterwards |
| 30 days after | Email and call | Firm: refer to the agreed terms and what follows under the contract |
| 45 to 60 days after | Letter or email | Final notice with a clear deadline, then the owner chooses the next step |

Adjust the days to the business; keep the order and the rising firmness.

### Reminder template

```text
Subject: Invoice [number] - [amount] due [due date]

Hi [first name],

Invoice [number] for [amount] was due on [due date] and is showing as unpaid
on our side. A copy is attached. You can pay by [method], quoting [reference].

If it has already been paid, or something is holding it up, please let me
know and I will sort it out.

Thanks,
[owner name]
```

### Contact log columns

`invoice_no, customer, amount_open, date, channel, spoke_to, summary, promised_date, next_action, next_action_date, status` (open, promised, plan, dispute, paid, written off).

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Invoice at month end for work finished on the 3rd | Invoice on delivery | The payment clock starts when the invoice arrives |
| Write "Net 30" with no date | Print the due date | Removes arguments about when the clock started |
| Add late fees the customer never agreed to | Put fees in the contract and check they are lawful | Unagreed charges are disputed and may be unenforceable |
| Send every reminder in the same wording | Step up tone and channel on a schedule | Identical reminders teach the customer to ignore them |
| Keep chasing a disputed invoice | Pause, resolve the dispute, collect the undisputed part | Chasing a real complaint loses the customer and the money |
| Threaten legal action in a draft | State the agreed terms; leave formal steps to the owner and a lawyer | Collection conduct is regulated, and empty threats backfire |
| Edit or delete an issued invoice | Issue a credit note and a new invoice | Keeps the numbering sequence and audit trail intact |
| Chase from an old export | Refresh payments on the day of sending | Chasing someone who has paid damages trust |

## Verification checklist

- [ ] Jurisdiction and customer type recorded; open legal or tax points flagged.
- [ ] Every invoice has all required contents, a calendar due date and correct arithmetic.
- [ ] Invoice numbers are sequential with no gaps or duplicates.
- [ ] The aging total equals accounts receivable in the books.
- [ ] Each reminder matches the register and skips paid, disputed and on-plan invoices.
- [ ] Every invoice over 30 days has a next action, an owner and a date.
- [ ] Every contact and promise is logged.
- [ ] The agent sent nothing and took no payment; the owner approved and sent each message.
- [ ] No draft contains a threat, an invented figure or another customer's data.

## Related

- Agents: `data-analyst` (aging and payment-pattern analysis), `compliance-auditor` (collection wording and data handling).
- Knowledge: `small-business-bookkeeping`, `cash-flow-forecasting`, `customer-support`, `contract-review`, `contract-drafting`, `payments-stripe`, `transactional-email`.
