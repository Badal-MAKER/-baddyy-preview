CREATE TABLE refund_requests (
  transaction_id TEXT PRIMARY KEY REFERENCES withdrawals(transaction_id),
  status TEXT NOT NULL, adjustment_id TEXT, event_ms INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE transfer_events (
  from_user TEXT PRIMARY KEY, to_user TEXT NOT NULL, occurred_ms INTEGER NOT NULL
);
