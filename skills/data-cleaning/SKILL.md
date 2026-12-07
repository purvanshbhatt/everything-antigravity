---
name: data-cleaning
disable-model-invocation: true
description: >-
  Cleans a dataset reproducibly with pandas, Polars or DuckDB: raw files kept
  read-only, explicit type parsing with failures counted, key and duplicate
  rules, missing-value decisions, unit and currency normalization, encodings
  and category maps, joins checked for fan-out, and a cleaning log of rows
  before and after each step. Use when data is messy, a join multiplies rows,
  totals do not reconcile, or before analysis or modeling.
---

# Data Cleaning

Cleaning is a sequence of decisions that change what the data says, so every
decision is written as code, counted and logged. The raw file is never edited;
a script turns it into a clean file, and anyone can rerun the script and get
the same rows. Inconvenient rows are flagged and explained, not quietly removed.

## When to use

- A CSV, spreadsheet or export has text in numeric columns, mixed date formats, stray whitespace or odd characters.
- A join returns more rows than the left table, or totals differ from the source system.
- Duplicates, sentinel values (`-1`, `999`, `N/A`) or several units share one column.
- An analysis or model is about to start and the cleaning so far was done by hand in a spreadsheet.

## When not to use

- A first look to learn what is in the data: use `exploratory-data-analysis`, then come back with an issue list.
- Recurring validation, contracts and monitoring inside a pipeline: use `data-quality` and `etl-pipelines`.
- Heavy pattern extraction from free text: use `regex-text-processing`.
- Cleaning survey responses (speeders, straightliners, weights): use `survey-analysis`.

## Workflow

1. **Freeze the raw data and start a script.** Put the originals in `data/raw/` and treat them as read-only. Record file name, size, row count and a hash in the log (`sha256sum data/raw/orders.csv`; PowerShell `Get-FileHash data\raw\orders.csv -Algorithm SHA256`). All changes happen in one script (`src/clean.py` or `clean.sql`) that reads `data/raw/` and writes `data/clean/`. Drop or hash direct identifiers (names, emails, phone numbers) that the analysis does not need as the first step, and keep any re-identification key outside the shared folder.

   **Check:** Deleting `data/clean/` and rerunning the script recreates it; nothing in `data/raw/` has changed.

2. **Write the rules before the code.** From the profile, list each issue with its count and the rule you will apply: what one row represents (the grain), the key, required columns, allowed ranges and categories. Ask the user or data owner where a rule depends on meaning, for example whether a blank discount means zero or unknown.

   **Check:** Every rule names a column, a condition and an action, and a person who knows the data has seen the ambiguous ones.

3. **Parse types explicitly.** Load every column as text, then cast one column at a time and count what failed. Read the failures before accepting them as missing. Keep identifiers (postcodes, account numbers) as text so leading zeros survive. Give dates an explicit format and time zone; never let a parser guess between day-first and month-first.

   **Check:** For each cast, the number of values that became null is logged, and a sample of them was read.

4. **Normalize text and categories.** Decode as UTF-8 (`utf-8-sig` strips a byte-order mark); if you see mojibake such as `Ã©`, the file was decoded with the wrong encoding, so reload it rather than patching strings. Trim whitespace, apply Unicode normalization (NFKC) and convert sentinels to null. Map category variants (`NY`, `New York`, `new york`) through a mapping table kept in a file, not through scattered `replace` calls, and list values the map did not cover.

   **Check:** Each categorical column has only the values in its map, and unmapped values are counted and reported.

5. **Resolve duplicates against the key.** Separate exact duplicate rows (usually a double load) from rows that share a key but differ (a real conflict). For conflicts, choose a stated rule such as "keep the row with the latest `updated_at`", and write the losing rows to `data/clean/rejected_duplicates.csv`.

   **Check:** The key is unique in the output, and the count of removed rows per rule is in the log.

6. **Decide missing values column by column.** Ask why the value is missing: not applicable, not recorded, or lost for a reason related to the value itself. Options are leave null, drop the row, or impute and add a `<column>_was_missing` flag. Never fill with zero where zero is a real value, never impute the outcome you are studying, and state the share of rows affected so the reader can judge the risk.

   **Check:** Every column with nulls has a recorded decision and reason, and imputed values are flagged.

7. **Fix units, currencies and ranges.** One unit per column, named in the column (`weight_kg`, `amount_usd`). Convert with a documented factor; for currencies use a dated rate table the user provides rather than a remembered rate. Values outside the possible range become null with a flag; do not clip them to the boundary silently.

   **Check:** A summary by original unit before and after conversion shows plausible, comparable ranges.

8. **Join without fan-out.** Cast keys to the same type and normalization on both sides. Prove the lookup side is unique on the key, count rows before and after, and list unmatched keys. If the right side is legitimately many-per-key, aggregate it to the left table's grain first.

   **Check:** Row count after the join equals the left table's row count, and the unmatched count is logged and explained.

9. **Assert, write and log.** End the script with assertions: key unique, required columns non-null, values in range, and control totals reconciled with the source within a stated tolerance. Write Parquet (types survive; CSV loses them) and the cleaning log. Rerun from scratch and confirm identical output.

   **Check:** The assertions pass on a clean rerun, and the log accounts for every row: raw rows minus removed rows equals clean rows.

## Reference

### Typed loading with counted failures (pandas)

```python
import pandas as pd

raw = pd.read_csv("data/raw/orders.csv", dtype=str, keep_default_na=False, encoding="utf-8-sig")
log = []

def record(step: str, before: int, after: int, note: str) -> None:
    log.append({"step": step, "rows_before": before, "rows_after": after, "note": note})

df = raw.copy()
df.columns = df.columns.str.strip().str.lower().str.replace(r"\s+", "_", regex=True)
df = df.apply(lambda s: s.str.strip())
df = df.replace({"": pd.NA, "N/A": pd.NA, "null": pd.NA, "-": pd.NA})

amount = pd.to_numeric(df["amount"].str.replace(",", "", regex=False), errors="coerce")
failed = df.loc[amount.isna() & df["amount"].notna(), "amount"]
print(failed.value_counts().head(20))          # read what failed before accepting it as missing
df["amount"] = amount
df["order_date"] = pd.to_datetime(df["order_date"], format="%Y-%m-%d", errors="coerce")

n = len(df)
df = df.sort_values("updated_at").drop_duplicates(subset="order_id", keep="last")
record("dedupe order_id", n, len(df), "kept latest updated_at")
```

### Join that cannot fan out

```python
n = len(orders)
out = orders.merge(customers, on="customer_id", how="left", validate="many_to_one", indicator=True)
assert len(out) == n                            # validate= raises if customers has duplicate keys
print(out["_merge"].value_counts())             # left_only = orders with no customer
```

```sql
-- DuckDB: the same three checks
SELECT customer_id, COUNT(*) AS n FROM customers GROUP BY 1 HAVING COUNT(*) > 1;
SELECT (SELECT COUNT(*) FROM orders) AS before_join,
       (SELECT COUNT(*) FROM orders LEFT JOIN customers USING (customer_id)) AS after_join;
SELECT COUNT(*) AS unmatched FROM orders ANTI JOIN customers USING (customer_id);
```

### Equivalents

| Task | pandas | Polars | DuckDB SQL |
| :--- | :--- | :--- | :--- |
| Cast, failures to null | `pd.to_numeric(s, errors="coerce")` | `pl.col("x").cast(pl.Float64, strict=False)` | `TRY_CAST(x AS DOUBLE)` |
| Parse a date with a format | `pd.to_datetime(s, format="%Y-%m-%d")` | `pl.col("d").str.to_date("%Y-%m-%d")` | `strptime(d, '%Y-%m-%d')` |
| Key duplicates | `df.duplicated(subset="id").sum()` | `df.select(pl.col("id").is_duplicated().sum())` | `GROUP BY id HAVING COUNT(*) > 1` |
| Checked join | `merge(..., validate="many_to_one")` | `join(..., validate="m:1")` | count before and after |
| Sentinel to null | `s.replace({"N/A": pd.NA})` | `pl.col("x").replace("N/A", None)` | `NULLIF(x, 'N/A')` |

Option names change between pandas and Polars releases; confirm them against the installed version.

### Cleaning log template

```markdown
# Cleaning log: <dataset>, run <date>, script <path> at commit <sha>
Raw: <file>, <rows> rows, sha256 <hash>

| # | Step | Rule | Rows before | Rows after | Values changed | Reason |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Parse amount | text to number; failures to null | 48,210 | 48,210 | 37 nulls | free-text entries such as "tbc" |
| 2 | Dedupe | keep latest updated_at per order_id | 48,210 | 47,955 | - | double load on one day |

Open questions for the data owner: ...
Reconciliation: clean total <x> versus source total <y>, difference <z> (<pct>), explained by ...
```

The figures above show the format only; a real log contains counts the script printed.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Edit the raw file or fix cells by hand | Change the script and rerun | Hand edits cannot be reviewed or repeated |
| `dropna()` or `drop_duplicates()` with no arguments | Name the columns, state the rule, log the count | Blanket drops remove rows you never looked at |
| Let the parser infer types and dates | Load as text and cast with a format | Inference turns IDs into numbers and swaps day and month |
| Fill missing numbers with 0 or the mean silently | Decide by cause; flag imputed values | Fake values shrink variance and bias results |
| Join and move on | Check key uniqueness and row counts | One duplicate key inflates every total downstream |
| Remove outliers because they hurt the result | Flag them; remove only proven errors, with counts | Dropping inconvenient data is a result you chose |
| Keep names and emails "in case" | Drop or hash identifiers the analysis does not need | Less personal data means less exposure |

## Verification checklist

- [ ] Raw files are untouched, hashed, and the clean output is rebuilt by one script.
- [ ] Every cast, drop, imputation and conversion appears in the log with row counts and a reason.
- [ ] The key is unique, and every join kept the left table's row count or the change is explained.
- [ ] Missing-value decisions are recorded per column, with imputed values flagged.
- [ ] Control totals reconcile with the source, or the difference is quantified.
- [ ] Unneeded personal identifiers were removed or hashed before the data was shared.
- [ ] A rerun from scratch produces identical output.

## Related

- Knowledge: `exploratory-data-analysis`, `data-quality`, `duckdb-analytics`, `jupyter-notebooks`, `regex-text-processing`, `etl-pipelines`, `statistical-inference`, `analysis-reports`, `gdpr-privacy`.
- Agents: `data-analyst`, `data-engineer`.
