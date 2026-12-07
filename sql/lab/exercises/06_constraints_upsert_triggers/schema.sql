CREATE TABLE inventory (
    sku TEXT PRIMARY KEY,
    stock INTEGER NOT NULL CHECK (stock >= 0),
    updated_count INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE inventory_audit (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    sku TEXT NOT NULL,
    old_stock INTEGER NOT NULL,
    new_stock INTEGER NOT NULL
);

INSERT INTO inventory (sku, stock, updated_count) VALUES
('SKU-A', 10, 0),
('SKU-B', 5, 0);
