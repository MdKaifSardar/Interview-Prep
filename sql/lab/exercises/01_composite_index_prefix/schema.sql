CREATE TABLE orders (
    id INTEGER PRIMARY KEY,
    customer_id INTEGER NOT NULL,
    status TEXT NOT NULL,
    created_at TEXT NOT NULL,
    total_cents INTEGER NOT NULL
);

WITH RECURSIVE seq(n) AS (
    SELECT 1
    UNION ALL
    SELECT n + 1 FROM seq WHERE n < 240
)
INSERT INTO orders (id, customer_id, status, created_at, total_cents)
SELECT
    n,
    (n % 20) + 1,
    CASE WHEN n % 3 = 0 THEN 'pending' WHEN n % 5 = 0 THEN 'refunded' ELSE 'paid' END,
    printf('2026-%02d-%02d', ((n % 12) + 1), ((n % 28) + 1)),
    n * 100
FROM seq;
