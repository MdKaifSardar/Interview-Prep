CREATE INDEX idx_orders_cust_status_created
ON orders (customer_id, status, created_at DESC);
