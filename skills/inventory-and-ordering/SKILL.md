---
name: inventory-and-ordering
disable-model-invocation: true
description: >-
  Sets up stock control for a small business: ABC classes, demand and supplier
  lead times measured from real history, safety stock and reorder points, a
  reorder report with draft purchase orders, cycle counts, and a spreadsheet
  where stock on hand reconciles to movements and to the books. Use when the
  owner asks what to reorder and when, why they keep running out or
  overstocking, or how to run a stock count.
---

# Inventory and Ordering

Stock is cash on a shelf. Too little loses sales; too much ties up money and
ends in write-offs. Control comes from a few numbers per item, measured from
the business's own history: how fast it sells, how long suppliers really
take, and how much buffer covers the variation. The count on the shelf must
agree with the records, or none of the numbers mean anything.

**Ground rules.** All quantities, costs and lead times come from the owner's
sales, purchase and stock exports. Never invent demand, a lead time or a
count: a missing figure is a question for the owner. The agent prepares
reorder reports and draft purchase orders; the owner approves and places
every order, and the agent never pays a supplier or sends a message to one.
Stock adjustments and write-offs need the owner's approval. Costing method,
stock valuation, write-downs and tax on inventory differ by country and
state: ask for the jurisdiction and put those questions to the accountant.
This is not accounting or tax advice. Supplier prices and customer orders are
confidential and stay in the workspace.

## When to use

- "What should I reorder this week?", "how much safety stock do I need?".
- Frequent stockouts on best sellers, or shelves full of items that do not move.
- Setting reorder points or min and max levels for the first time.
- Planning or running a stock count, and investigating the differences.
- The stock spreadsheet does not agree with the shelf or with the books.

## When not to use

- Syncing stock between an online store and marketplaces: `ecommerce`.
- General workbook design, validation and dashboards: `spreadsheet-modeling`.
- Whether the cash exists to place the order: `cash-flow-forecasting`.
- Recording purchases and stock value in the ledger: `small-business-bookkeeping`.
- Cleaning a messy sales export before analysis: `data-cleaning`.
- Receiving, counting and put-away instructions for staff: `standard-operating-procedures`.

## Workflow

1. **Build the item master and gather history.** One row per stock-keeping unit: SKU, description, unit of measure, unit cost, supplier, pack size, minimum order quantity. Gather twelve months if available of: sales by SKU by day or week, purchase orders with order and receipt dates, current on-hand and on-order quantities, and known stockout periods. Read exports with `view_file`; keep originals untouched.

   **Check:** No SKU appears twice, every row has a unit and a cost, and units agree between sales and purchases (each versus case is the classic error).

2. **Classify with ABC.** Compute annual usage value per SKU (units sold x unit cost), sort descending and take the running share of the total. Assign classes with the table below and set a control policy per class.

   ```text
   Usage value:        =[Annual units] * [Unit cost]
   Cumulative share:   =SUM(C$2:C2) / SUM(C$2:C$500)
   Class:              =IF(D2<=0.8, "A", IF(D2<=0.95, "B", "C"))
   ```

   **Check:** Class values sum to 100% of usage value, the top-ranked item is A even if it alone passes 80%, and the A list is short enough to review every week.

3. **Measure demand.** Per SKU: average daily demand and its standard deviation over a recent, representative period. Exclude days the item was out of stock, because zero sales with nothing to sell is not zero demand. Mark seasonal items and plan them by season. Treat new or very slow items by judgement, not formulas.

   **Check:** Stockout days are excluded or flagged, and for three sample SKUs the average matches a manual total divided by days in stock.

4. **Measure lead time.** Per supplier, or per SKU where it differs: average days from placing the order to stock being available to sell, and how much that varies, from past purchase orders. Include the supplier's processing time, transit and your own receiving time. Use measured figures over quoted ones.

   **Check:** Each lead time comes from at least a few real receipts, or is marked "quoted, unverified".

5. **Set safety stock and reorder points.** Use the formulas table below. The owner chooses a service level per class. Round order quantities up to pack size and minimum order. Put inputs (service level, lead time, review period) in cells, not inside formulas.

   **Check:** Three SKUs recomputed by hand match the sheet, and a replay of the last twelve months shows how many stockouts the new levels would have allowed.

6. **Produce the reorder report.** For each SKU compare inventory position (on hand + on order - committed to customers) with its reorder point. List items at or below it with a suggested quantity, grouped by supplier, with the order value. Present draft purchase orders as a task list artifact for the owner to approve and place.

   **Check:** The report was built from today's on-hand export, the total order value is shown for the cash forecast, and no order was placed by the agent.

7. **Count stock on a cycle.** Count a few items every week instead of everything once a year, with frequency by class (table below). Count blind: the counter records what is there without seeing the system quantity. Stop movements for the items being counted, or count before opening. Recount any difference beyond the owner's tolerance, find the cause, then adjust with a reason code after approval.

   **Check:** Accuracy (SKUs within tolerance / SKUs counted) is recorded for each count, and every adjustment has a reason, an approver and a date.

8. **Make the spreadsheet reconcile.** On hand is calculated from a movements log, never typed over. Use the layout below and the three reconciliations. Send the value of adjustments and period-end stock to the bookkeeper.

   **Check:** All three reconciliation cells show zero difference, or the difference is listed with a cause.

## Patterns

### ABC classes

| Class | Share of usage value | Typical share of SKUs | Policy |
| :--- | :--- | :--- | :--- |
| A | First 80% or so | Around 20% | Review weekly, tight reorder points, count monthly, watch supplier performance |
| B | Next 15% or so | Around 30% | Review every two to four weeks, count quarterly |
| C | Last 5% or so | Around 50% | Simple min and max, order in bulk or on demand, count once or twice a year |

The cut-offs are conventions, not laws; adjust so the A list is manageable. An item that is cheap but stops production or sales when missing is treated as A regardless.

### Formulas

Let `d` = average daily demand, `sd` = standard deviation of daily demand, `L` = average lead time in days, `sL` = standard deviation of lead time, `R` = days between reviews, `Z` = service-level factor.

| Quantity | Formula | Use |
| :--- | :--- | :--- |
| Safety stock, simple | (max daily demand x max lead time) - (d x L) | Little history; quick and conservative |
| Safety stock, demand varies | Z x sd x SQRT(L) | Reliable supplier |
| Safety stock, demand and lead time vary | Z x SQRT(L x sd^2 + d^2 x sL^2) | Unreliable supplier |
| Reorder point | d x L + safety stock | Continuous review: order when position hits this |
| Order-up-to level | d x (L + R) + safety stock over (L + R) | Fixed ordering day: order the gap to this level |
| Economic order quantity | SQRT(2 x annual demand x cost per order / annual holding cost per unit) | Cross-check when both costs are known |
| Days of cover | on hand / d | Spot overstock and imminent stockouts |

| Service level | Z |
| :--- | :--- |
| 90% | 1.28 |
| 95% | 1.65 |
| 98% | 2.05 |
| 99% | 2.33 |

In a spreadsheet, `=NORM.S.INV(0.95)` returns the factor. Higher service levels cost disproportionately more stock; a common starting point is higher for A items and lower for B, with C items on simple min and max. The statistical formulas assume fairly steady demand: for lumpy or seasonal items, use the simple method and the owner's judgement.

### Count frequency and tolerance

| Class | Count frequency | Recount when |
| :--- | :--- | :--- |
| A | Monthly | Any difference |
| B | Quarterly | Difference beyond the owner's tolerance |
| C | Once or twice a year | Difference beyond the owner's tolerance |

Common causes of differences: receipts not booked or booked twice, unit mix-ups, picking the wrong item, damage or samples not recorded, returns put back without a record, theft. Record the cause; repeated causes become a procedure fix.

### Workbook layout and reconciliations

| Tab | Contents |
| :--- | :--- |
| Items | Item master, class, d, sd, L, safety stock, reorder point |
| Moves | One row per movement: date, SKU, type (opening, receipt, sale, return, adjustment), signed quantity, reference |
| OnHand | `=SUMIFS(Moves!D:D, Moves!B:B, A2)` per SKU, plus on order and committed |
| Counts | Date, SKU, counted quantity, system quantity at count, difference, cause, approved by |
| Reorder | Position against reorder point, suggested quantity, supplier, value |
| Checks | The three reconciliations below |

1. Units: opening + receipts - sales + returns + adjustments = closing, per SKU and in total.
2. Sales: units sold in Moves = units sold in the sales export for the period.
3. Value: closing units x unit cost = stock value in the books, using the costing method the accountant specified.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Type over the on-hand number | Add an adjustment movement with a reason | Overwrites erase the trail that explains differences |
| Use the supplier's quoted lead time | Measure order-to-shelf days from past orders | Quoted times are the best case |
| Count stockout days as zero demand | Exclude or flag them | Understates demand and guarantees the next stockout |
| Give every item the same weeks of cover | Set levels by class, demand and lead time | Starves fast movers and bloats slow ones |
| Order when the shelf looks low | Compare inventory position with the reorder point | Ignores stock already on order and stock already promised |
| Do one annual count | Cycle count by class, blind | Errors compound for a year before anyone sees them |
| Adjust the records without finding the cause | Recount, investigate, then adjust with approval | The same leak continues |
| Let the agent place the order | Draft the purchase order for the owner | Orders commit cash and are the owner's decision |

## Verification checklist

- [ ] The item master has unique SKUs, units and costs, with units consistent across exports.
- [ ] ABC classes cover 100% of usage value and each class has a policy.
- [ ] Demand excludes stockout days; lead times are measured or marked unverified.
- [ ] Service levels were chosen by the owner and sit in input cells.
- [ ] Reorder points recompute by hand and were replayed against history.
- [ ] The reorder report uses inventory position and shows total order value.
- [ ] Counts are blind, differences have causes, adjustments are approved.
- [ ] Units, sales and value reconciliations show zero or an explained difference.
- [ ] No figure was invented; valuation questions are on the accountant's list.
- [ ] The agent placed no order, paid no supplier and sent no message.

## Related

- Agents: `data-analyst` (demand and lead-time analysis on large exports).
- Knowledge: `small-business-bookkeeping`, `cash-flow-forecasting`, `standard-operating-procedures`, `spreadsheet-modeling`, `data-cleaning`, `ecommerce`.
