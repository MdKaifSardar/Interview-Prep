CREATE INDEX idx_jobs_active_status
ON jobs (status)
WHERE deleted_at IS NULL;

CREATE INDEX idx_jobs_lower_email
ON jobs (LOWER(email));
