-- Query 1 (Active pending queue):
SELECT id, payload
FROM jobs
WHERE status = 'pending' AND deleted_at IS NULL;

-- Query 2 (Case-insensitive email lookup):
SELECT id, email
FROM jobs
WHERE LOWER(email) = 'alice@example.com';
