SELECT id, created_at, title
FROM posts
WHERE (created_at, id) < ('2026-06-10 12:00:00', 50)
ORDER BY created_at DESC, id DESC
LIMIT 3;
