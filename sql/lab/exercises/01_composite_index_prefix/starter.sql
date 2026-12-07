-- Write your CREATE INDEX statement(s) for orders below:
CREATE INDEX idx_orders_cust_status_created
ON orders (customer_id, status, created_at DESC);
