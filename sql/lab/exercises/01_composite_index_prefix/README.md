# SQL Drill 01: Composite Index Design & Leftmost Prefix Rule (Q39)

## Problem Statement
You have an `orders` table with thousands of rows and a slow dashboard query in `query.sql`:
```sql
SELECT id, total_cents
FROM orders
WHERE customer_id = 12
  AND status = 'paid'
  AND created_at >= '2026-06-01'
ORDER BY created_at DESC;
```
Right now, `EXPLAIN QUERY PLAN` runs a full table scan (`SCAN orders`) plus a temp sort (`USE TEMP B-TREE FOR ORDER BY`).

## Task
Open `starter.sql` and write a `CREATE INDEX` statement so that:
1. SQLite executes an index seek (`SEARCH orders USING INDEX` or `USING COVERING INDEX`) — **no `SCAN orders`**.
2. Equality columns come before range/sort columns following the **Leftmost Prefix Rule**, eliminating `USE TEMP B-TREE FOR ORDER BY`.

## Commands
```bash
node runner.js 1 --run        # Check EXPLAIN QUERY PLAN + output
node runner.js 1              # Grade starter.sql
node runner.js 1 --solution   # Inspect reference solution plan
```
