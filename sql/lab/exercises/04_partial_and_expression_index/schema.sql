CREATE TABLE jobs (
    id INTEGER PRIMARY KEY,
    email TEXT NOT NULL,
    status TEXT NOT NULL,
    deleted_at TEXT,
    payload TEXT NOT NULL
);

WITH RECURSIVE seq(n) AS (
    SELECT 1
    UNION ALL
    SELECT n + 1 FROM seq WHERE n < 200
)
INSERT INTO jobs (id, email, status, deleted_at, payload)
SELECT
    n,
    CASE WHEN n = 42 THEN 'Alice@Example.com' ELSE printf('User%d@Example.com', n) END,
    CASE WHEN n <= 12 THEN 'pending' ELSE 'completed' END,
    CASE WHEN n <= 10 THEN NULL ELSE '2026-01-01' END,
    printf('{"job":%d}', n)
FROM seq;
