# SQL Drill 05: Keyset (Seek) Pagination & Tie-Breaker Ordering (Q40)

## Problem Statement
`OFFSET 500000 LIMIT 20` forces the database to read and discard 500,000 rows before returning 20. Meanwhile, a naive cursor query `WHERE created_at < last_created_at` silently drops posts when multiple posts share the exact same timestamp!

## Task
The table `posts` already has composite index `idx_posts_cursor ON posts (created_at DESC, id DESC)`.
Write a tie-safe **Keyset Pagination** `SELECT` query in `starter.sql` that fetches the **next 3 posts** (`id, created_at, title`) strictly *after* the cursor:
* Cursor: `created_at = '2026-06-10 12:00:00'`, `id = 50`
* Order: `created_at DESC, id DESC`
* Limit: `3`
* Constraint: Must use an index seek (`SEARCH posts USING ... INDEX`) with no `SCAN posts` and no `TEMP B-TREE FOR ORDER BY`.
