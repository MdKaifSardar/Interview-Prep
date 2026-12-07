SELECT id, total_cents
FROM orders
WHERE customer_id = 12
  AND status = 'paid'
  AND created_at >= '2026-06-01'
ORDER BY created_at DESC;
