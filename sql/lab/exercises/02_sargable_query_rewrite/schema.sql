CREATE TABLE events (
    id INTEGER PRIMARY KEY,
    user_id INTEGER NOT NULL,
    event_date TEXT NOT NULL,
    amount_cents INTEGER NOT NULL
);

CREATE INDEX idx_events_date ON events (event_date);
CREATE INDEX idx_events_amount ON events (amount_cents);

WITH RECURSIVE seq(n) AS (
    SELECT 1
    UNION ALL
    SELECT n + 1 FROM seq WHERE n < 200
)
INSERT INTO events (id, user_id, event_date, amount_cents)
SELECT
    n,
    (n % 15) + 1,
    CASE
        WHEN n % 10 = 1 THEN '2026-04-30'
        WHEN n % 10 = 2 THEN '2026-05-01'
        WHEN n % 10 = 3 THEN '2026-05-15'
        WHEN n % 10 = 4 THEN '2026-05-31'
        WHEN n % 10 = 5 THEN '2026-06-01'
        ELSE printf('2026-%02d-10', ((n % 12) + 1))
    END,
    500 + (n % 10) * 200
FROM seq;
