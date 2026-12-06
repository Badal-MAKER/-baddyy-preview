-- Separate D1 databases and secrets for live and sandbox.
CREATE TABLE founder_config (
  singleton INTEGER PRIMARY KEY CHECK(singleton = 1),
  ends_at INTEGER, lineup_launch_at INTEGER
);
INSERT INTO founder_config(singleton) VALUES(1);

CREATE TABLE billing_events (
  provider TEXT NOT NULL,
  event_id TEXT NOT NULL,
  kind TEXT NOT NULL,
  occurred_ms INTEGER NOT NULL,
  PRIMARY KEY(provider, event_id)
);
CREATE TABLE provider_subscriptions (
  provider TEXT NOT NULL,
  subscription_id TEXT NOT NULL,
  customer_id TEXT NOT NULL,
  store TEXT NOT NULL,
  product_id TEXT NOT NULL,
  status TEXT NOT NULL,
  paid_until INTEGER,
  cancel_at_period_end INTEGER NOT NULL,
  occurred_ms INTEGER NOT NULL,
  event_id TEXT NOT NULL,
  PRIMARY KEY(provider, subscription_id)
);
