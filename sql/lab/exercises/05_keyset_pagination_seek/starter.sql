-- Write your tie-safe keyset pagination SELECT query after cursor ('2026-06-10 12:00:00', 50):
SELECT id, created_at, title
FROM posts
WHERE
ORDER BY created_at DESC, id DESC
LIMIT 3;
