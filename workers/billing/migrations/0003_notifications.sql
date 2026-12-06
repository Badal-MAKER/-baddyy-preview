CREATE TABLE renewal_notices (
  provider TEXT NOT NULL, subscription_id TEXT NOT NULL, period_end INTEGER NOT NULL,
  days_before INTEGER NOT NULL CHECK(days_before IN (7,30)), sent_at INTEGER NOT NULL,
  PRIMARY KEY(provider,subscription_id,period_end,days_before)
);
CREATE INDEX subscriptions_due ON provider_subscriptions(paid_until);
CREATE TABLE paid_transactions (
  transaction_id TEXT PRIMARY KEY, subscription_id TEXT NOT NULL, paid_at INTEGER NOT NULL
);
CREATE TABLE withdrawals (
  id TEXT PRIMARY KEY, transaction_id TEXT UNIQUE NOT NULL, requested_at INTEGER NOT NULL,
  name TEXT NOT NULL, email TEXT NOT NULL, receipt_sent INTEGER
);
