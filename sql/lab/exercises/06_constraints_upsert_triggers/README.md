# SQL Drill 06: Constraints, `ON CONFLICT` Upsert & Triggers (PG Q13, DBMS Q53)

## Problem Statement
Real backends rely on the database engine itself for atomic state transitions and audit invariants that read-only SQL puzzles never exercise.

## Schema
- `inventory (sku TEXT PRIMARY KEY, stock INTEGER NOT NULL CHECK (stock >= 0), updated_count INTEGER NOT NULL DEFAULT 0)`
- `inventory_audit (id INTEGER PRIMARY KEY AUTOINCREMENT, sku TEXT NOT NULL, old_stock INTEGER NOT NULL, new_stock INTEGER NOT NULL)`
- Initial rows: `('SKU-A', 10, 0)`, `('SKU-B', 5, 0)`.

## Task
Open `starter.sql` and write SQL statements to:
1. Create an `AFTER UPDATE OF stock ON inventory` trigger named `trg_inventory_stock_audit` (`WHEN OLD.stock != NEW.stock`) that inserts `(OLD.sku, OLD.stock, NEW.stock)` into `inventory_audit`.
2. Execute an atomic **UPSERT** (`INSERT ... ON CONFLICT(sku) DO UPDATE`) adding `('SKU-A', 5)` and `('SKU-C', 20)`:
   - On conflict: `stock = inventory.stock + excluded.stock`, `updated_count = inventory.updated_count + 1`.
   - On new insert: inserts `('SKU-C', 20, 0)`.
