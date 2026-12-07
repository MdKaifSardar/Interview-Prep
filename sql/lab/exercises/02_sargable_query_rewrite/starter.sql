-- Slow non-SARGable baseline:
-- SELECT id, user_id, event_date, amount_cents
-- FROM events
-- WHERE strftime('%Y-%m', event_date) = '2026-05'
--   AND amount_cents * 2 >= 2000
-- ORDER BY event_date ASC, id ASC;

-- Rewrite as a SARGable SELECT query below:
SELECT id, user_id, event_date, amount_cents
FROM events
WHERE
ORDER BY event_date ASC, id ASC;
