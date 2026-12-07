CREATE TRIGGER trg_inventory_stock_audit
AFTER UPDATE OF stock ON inventory
WHEN OLD.stock != NEW.stock
BEGIN
    INSERT INTO inventory_audit (sku, old_stock, new_stock)
    VALUES (OLD.sku, OLD.stock, NEW.stock);
END;

INSERT INTO inventory (sku, stock)
VALUES ('SKU-A', 5), ('SKU-C', 20)
ON CONFLICT(sku) DO UPDATE SET
    stock = inventory.stock + excluded.stock,
    updated_count = inventory.updated_count + 1;
