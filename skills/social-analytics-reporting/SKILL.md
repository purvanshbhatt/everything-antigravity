---
name: social-analytics-reporting
disable-model-invocation: true
description: >-
  Builds a monthly social media performance report from platform exports the
  user provides: inventories the CSV files, defines rate metrics with explicit
  denominators, separates signal metrics (saves, shares, clicks, conversions)
  from vanity counts, compares with earlier periods, ranks content by format
  and topic, and recommends what to do next. Never invents numbers. Use when
  asked for a social report or what is working on social.
---

# Social Analytics Reporting

A social report is useful when it says what to do differently next month and
every figure in it can be traced to an export file. Work only from data the
user supplies, prefer rates and actions over raw counts, compare like with
like, and mark anything missing as missing. Do not estimate, round up from
memory or fill gaps with typical benchmarks.

## When to use

- "Make the monthly social report", "what worked last month?", "why did reach drop?".
- The user provides exports from platform analytics (CSV or spreadsheet) or a scheduling tool.
- Comparing formats, topics or posting times across one or several platforms.
- A report full of follower and like counts needs to become one that guides decisions.

## When not to use

- Strategy, content pillars, calendars and reply playbooks: use `social-media`.
- Deep YouTube work (retention graphs, packaging): use `youtube-channel`.
- Paid campaign performance and budgets: use `paid-advertising`.
- On-site behaviour after the click: use `product-analytics`.
- The user has no exports and wants numbers anyway: explain how to export, and stop until files exist.

## Workflow

1. **Agree the goal and the questions.** Ask what the account is for (awareness, traffic, leads, sales, community or support) and which three to five questions the report must answer. Pick signal metrics for that goal from the table under Reference.

   **Check:** The goal, the questions and the chosen signal metrics are written at the top of the working notes.

2. **Collect the exports; do not fetch data yourself.** Ask the user to export post-level and account-level data for the report month and the comparison period from each platform's own analytics, and to place the files in one folder. Do not log in to accounts, scrape pages or ask for passwords. List what arrived with `list_dir`.

   **Check:** Each file is recorded with its platform, level (post or account), date range and export date.

3. **Inventory every file before computing anything.** Open each with `view_file` or load it and print the shape and columns. Write a data dictionary: column, meaning, unit and the platform's definition. Definitions differ between platforms and change over time (a "view" may be counted from the first frame or after several seconds), so confirm them against the platform's current help page or with the user, and note the time zone of timestamps.

   ```python
   import pandas as pd
   posts = pd.read_csv("exports/platform_a_posts.csv")
   print(posts.shape)
   print(posts.dtypes)
   print(posts["published_at"].min(), posts["published_at"].max())
   ```

   **Check:** Row counts, date ranges and a definition for each metric column are recorded; unclear columns are listed as questions for the user.

4. **Normalize to one tidy table.** One row per post: platform, post id, publish time, format, topic or pillar, paid or organic, and the metric columns under common names. Keep the raw exports unchanged. Drop commenter names, handles and message text; the report needs counts, not people. Tag topic and format from a list the user approves.

   **Check:** The tidy table's post count per platform equals the export's, and it holds no personal data about audience members.

5. **Compute rates with stated denominators.** Use the formulas under Reference and print them in the report. Never add impressions, reach or views across platforms as if they were one unit. When a column needed for a metric is absent, write "not available in export" in that cell.

   **Check:** Each metric in the report has a formula, a source file and a denominator; no cell is estimated.

6. **Compare honestly.** Compare with the previous month and, when the user has it, the same month last year. Use medians per post next to totals, because one outlier post can move a monthly total. Keep paid and organic apart. Show results with and without an outlier post. With fewer than about ten posts in a group, describe; do not rank or declare a winner. Note anything that breaks comparability: a metric definition change, a tracking gap, a campaign, a holiday.

   **Check:** Every change figure names its baseline period, and small groups are labelled as too few to compare.

7. **Find patterns as hypotheses.** Group by format, topic, hook style and posting hour; list the top and bottom five posts by the main signal metric and read them for what they share. Write each pattern as a hypothesis with its evidence and sample size ("carousels: median save rate higher than single images; 14 versus 22 posts").

   **Check:** Each pattern cites the posts and counts behind it and avoids causal wording.

8. **Write the report and the next actions.** Use the template under Reference: three summary lines, a scorecard, what worked, what did not, and three actions. Each action names the change, the metric expected to move, how it will be judged next month and who owns it. Include unfavourable results.

   **Check:** Each recommendation is tied to a finding in the report and has a metric to judge it by.

9. **Audit the numbers before delivery.** Recompute each scorecard figure from the tidy table, and trace it to the export file and column. Deliver the report as an artifact with a data notes section, and let the user decide what is shared further.

   **Check:** Every number in the report matches a recomputation, and the data notes list sources, gaps and definition caveats.

## Reference

### Signal versus vanity

| Goal | Signal metrics (act on these) | Vanity when shown alone |
| :--- | :--- | :--- |
| Awareness | Reach among non-followers, share rate, view completion rate | Total impressions |
| Engagement and community | Saves, shares, comments per reach; replies answered; response time | Like counts |
| Traffic | Link clicks, click-through rate, sessions from tagged links | Profile visits |
| Leads and sales | Sign-ups, enquiries or orders from tagged links; conversion rate | Follower count |
| Audience growth | Net follower change (gained minus lost), follows per reach | Gross new followers |

A count becomes meaningful with a denominator and a comparison. Followers and likes are context, not results.

### Metric formulas

| Metric | Formula | Note |
| :--- | :--- | :--- |
| Engagement rate by reach | (likes + comments + shares + saves) / reach | Say which interactions are included; exports differ |
| Share rate, save rate | shares / reach; saves / reach | Stronger intent than likes |
| Click-through rate | link clicks / impressions | Only for posts that carry a link |
| View completion rate | completed views / views | Use the platform's own definition of a view |
| Net follower growth | followers gained - followers lost | Report as a count and as a percent of starting followers |
| Conversion rate | conversions / sessions from tagged links | Needs web analytics data from the user |
| Posts per week | posts / weeks in period | Context for totals |

```python
interactions = ["likes", "comments", "shares", "saves"]
posts["engagement_rate"] = posts[interactions].sum(axis=1) / posts["reach"]
posts["save_rate"] = posts["saves"] / posts["reach"]

by_format = posts.groupby(["platform", "format"]).agg(
    n_posts=("post_id", "count"),
    median_engagement_rate=("engagement_rate", "median"),
    median_save_rate=("save_rate", "median"),
    total_reach=("reach", "sum"),
).reset_index()
top5 = posts.sort_values("save_rate", ascending=False).head(5)[["platform", "post_id", "format", "topic", "save_rate"]]
```

Column names vary by export; map them to these names in the normalization step and record the mapping.

### Monthly report template

```markdown
# Social report: <month> (<accounts>)
Goal: <goal>. Data: <files, date ranges, export dates>.

## Summary
1. <Most important result, with number and baseline>
2. <What worked or did not, with evidence>
3. <What we will change>

## Scorecard
| Metric | Formula | This month | Last month | Change | Source |
| :--- | :--- | :--- | :--- | :--- | :--- |
| <metric> | <formula> | <value or "not available in export"> | <value> | <diff> | <file, column> |

## What worked            <patterns with post examples, counts and medians>
## What did not           <same standard of evidence>
## Next month
| Action | Based on | Metric to judge it | Owner |
| :--- | :--- | :--- | :--- |

## Data notes             <definitions, time zone, gaps, comparability breaks, small-sample warnings>
```

### Reading changes

| Observation | Check before concluding |
| :--- | :--- |
| Reach fell | Fewer posts? Format mix changed? One viral post in the baseline? Definition changed? |
| Engagement rate rose while reach fell | Smaller, more loyal audience reached; not necessarily better content |
| Followers flat, saves and shares up | Content is valued by the existing audience; test formats that reach non-followers |
| One platform "beats" another | Metrics are not defined alike; compare each platform with its own history |

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Fill a gap with an estimate or an "industry benchmark" from memory | Write "not available" and ask for the export | Invented numbers destroy trust in the real ones |
| Lead with follower and like totals | Lead with signal rates tied to the goal | Totals do not tell anyone what to change |
| Add reach or views across platforms | Report each platform against its own baseline | The units are not the same |
| Rank formats on three posts each | Describe small groups without ranking | Tiny samples reverse next month |
| Credit a strategy change for a spike | Check outliers, paid support and seasonality first | One month rarely proves a cause |
| Report only the wins | Include what underperformed | The misses are where next month improves |
| Keep commenter names in the working data | Keep counts only | Audience members' data is not needed |
| Paste dashboard screenshots as the report | Compute from exports with stated formulas | Screenshots cannot be audited |

## Verification checklist

- [ ] Every number traces to a named export file and column; nothing is estimated.
- [ ] Missing metrics are marked "not available in export".
- [ ] Each rate shows its formula and denominator; platforms are not summed together.
- [ ] Comparisons name their baseline; paid and organic are separate; outliers are shown both ways.
- [ ] Small groups are labelled, and patterns are worded as hypotheses.
- [ ] Three or fewer next actions, each with a metric and an owner.
- [ ] No audience personal data is in the working table or the report.

## Related

- Knowledge: `social-media`, `youtube-channel`, `paid-advertising`, `content-marketing`, `growth-marketing`, `product-analytics`, `data-visualization`, `data-storytelling`, `analysis-reports`, `data-cleaning`.
- Agents: `data-analyst`, `marketing-strategist`.
