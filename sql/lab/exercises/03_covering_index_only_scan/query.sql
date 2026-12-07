SELECT id, email, tier
FROM users
WHERE country = 'IN' AND tier = 'pro'
ORDER BY id ASC;
