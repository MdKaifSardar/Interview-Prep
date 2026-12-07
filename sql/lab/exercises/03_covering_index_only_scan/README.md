# SQL Drill 03: Covering Indexes & Index-Only Scans (DBMS Q27)

## Problem Statement
Even when an index filters `WHERE country = 'IN' AND tier = 'pro'`, a standard secondary index only stores indexed columns + rowid, forcing the engine to perform a random table-heap lookup for `email` on every matching row.

## Task
Inspect `query.sql`:
```sql
SELECT id, email, tier
FROM users
WHERE country = 'IN' AND tier = 'pro'
ORDER BY id ASC;
```
Write a single `CREATE INDEX` statement in `starter.sql` so `EXPLAIN QUERY PLAN` reports **`USING COVERING INDEX`** (index-only scan with zero table lookups) and no `TEMP B-TREE FOR ORDER BY`.
