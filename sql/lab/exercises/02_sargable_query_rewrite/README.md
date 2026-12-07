# SQL Drill 02: SARGable Query Rewrites (Eliminating Full Table Scans) (Q38)

## Problem Statement
The `events` table already has indexes on `event_date` and `amount_cents`, yet this production query performs a full table scan (`SCAN events`):
```sql
SELECT id, user_id, event_date, amount_cents
FROM events
WHERE strftime('%Y-%m', event_date) = '2026-05'
  AND amount_cents * 2 >= 2000
ORDER BY event_date ASC, id ASC;
```
Wrapping indexed columns inside `strftime(...)` or arithmetic `* 2` makes the query **non-SARGable**.

## Task
Rewrite the `SELECT` query in `starter.sql` so that:
1. It returns the **exact same rows** (all May 2026 events with `amount_cents * 2 >= 2000`).
2. Both predicates are SARGable (raw column comparisons) so `EXPLAIN QUERY PLAN` uses `SEARCH events USING INDEX` instead of `SCAN events`.
