CREATE INDEX idx_users_country_tier_id_email
ON users (country, tier, id, email);
