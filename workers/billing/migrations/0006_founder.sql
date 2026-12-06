CREATE TABLE founder_lapses (
  provider TEXT NOT NULL, subscription_id TEXT NOT NULL,
  PRIMARY KEY(provider,subscription_id)
);
