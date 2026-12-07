-- 1. Create AFTER UPDATE OF stock trigger trg_inventory_stock_audit

-- 2. Execute atomic ON CONFLICT(sku) DO UPDATE upsert for ('SKU-A', 5) and ('SKU-C', 20)
