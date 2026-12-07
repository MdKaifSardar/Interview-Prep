# SQL Optimization & Database Engine Lab

An ultra-fast, zero-config local SQL practice lab built on Node.js (`node:sqlite`). Designed strictly for **indexing, `EXPLAIN QUERY PLAN` tuning, SARGability, keyset pagination, constraints, upserts, and triggers** — the database engineering skills **LeetCode cannot test**.

*(For standard `SELECT` / `JOIN` / Window Function / CTE query drills, use the LeetCode blueprints in [sql-interview-questions.md](../sql-interview-questions.md).)*

---

## ⚡ Quick Start

```bash
cd "e:\CSE\interview prep\sql\lab"

node runner.js list            # List all 6 drills
node runner.js 1 --run         # Execute starter.sql & inspect EXPLAIN QUERY PLAN
node runner.js 1               # Grade starter.sql assertions
node runner.js test-solutions  # Verify all reference solutions pass
```

---

## 📋 Lab Catalog (6 Optimization & Engine Drills)

### 1. SQL Indexing, Optimization & Engine Mechanics (6 Drills)

| # | Folder | Target Questions | Skills Tested |
| :-: | :--- | :--- | :--- |
| **01** | [`01_composite_index_prefix`](./exercises/01_composite_index_prefix/) | Q39 | Composite index design & Leftmost Prefix Rule eliminating `SCAN` + `TEMP B-TREE` |
| **02** | [`02_sargable_query_rewrite`](./exercises/02_sargable_query_rewrite/) | Q38 | SARGable predicate rewrites turning full scans into index seeks |
| **03** | [`03_covering_index_only_scan`](./exercises/03_covering_index_only_scan/) | DBMS Q27 | Covering index design achieving `USING COVERING INDEX` (index-only scan) |
| **04** | [`04_partial_and_expression_index`](./exercises/04_partial_and_expression_index/) | PG Q9 | Partial index (`WHERE deleted_at IS NULL`) and `LOWER(email)` expression index |
| **05** | [`05_keyset_pagination_seek`](./exercises/05_keyset_pagination_seek/) | Q40 | Tie-safe keyset cursor pagination `(created_at, id)` via index seek |
| **06** | [`06_constraints_upsert_triggers`](./exercises/06_constraints_upsert_triggers/) | PG Q13, DBMS Q53 | `CHECK` constraints, atomic `ON CONFLICT DO UPDATE` upsert & `AFTER UPDATE` triggers |
