# SQL Drill 04: Partial & Expression Indexes (PG Q9)

## Problem Statement
Indexing an entire table of 300 rows when 95% are archived (`deleted_at IS NOT NULL`) wastes index memory and slows down writes. Meanwhile, querying `WHERE LOWER(email) = ...` skips standard indexes on `email`.

## Task
Open `starter.sql` and write **two** `CREATE INDEX` statements for `jobs`:
1. A **Partial Index** (`WHERE deleted_at IS NULL`) indexing `status` so pending active-job lookups (`SELECT id, payload FROM jobs WHERE status = 'pending' AND deleted_at IS NULL`) use `SEARCH jobs USING INDEX` without indexing archived rows.
2. An **Expression Index** on `(LOWER(email))` so `SELECT id, email FROM jobs WHERE LOWER(email) = 'alice@example.com'` uses `SEARCH jobs USING INDEX` instead of `SCAN jobs`.
