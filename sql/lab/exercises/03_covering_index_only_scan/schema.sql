CREATE TABLE users (
    id INTEGER PRIMARY KEY,
    country TEXT NOT NULL,
    tier TEXT NOT NULL,
    email TEXT NOT NULL,
    bio TEXT NOT NULL
);

WITH RECURSIVE seq(n) AS (
    SELECT 1
    UNION ALL
    SELECT n + 1 FROM seq WHERE n < 180
)
INSERT INTO users (id, country, tier, email, bio)
SELECT
    n,
    CASE WHEN n % 4 = 0 THEN 'IN' WHEN n % 4 = 1 THEN 'US' ELSE 'DE' END,
    CASE WHEN n % 3 = 0 THEN 'pro' ELSE 'free' END,
    printf('user%d@example.com', n),
    printf('Long user bio payload row %d', n)
FROM seq;
