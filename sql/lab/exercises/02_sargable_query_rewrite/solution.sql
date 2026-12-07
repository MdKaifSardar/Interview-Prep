SELECT id, user_id, event_date, amount_cents
FROM events
WHERE event_date >= '2026-05-01'
  AND event_date < '2026-06-01'
  AND amount_cents >= 1000
ORDER BY event_date ASC, id ASC;
