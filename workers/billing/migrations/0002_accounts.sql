CREATE TABLE accounts (id TEXT PRIMARY KEY, email TEXT NOT NULL UNIQUE);
CREATE TABLE email_links (
  email TEXT PRIMARY KEY, token_hash TEXT UNIQUE NOT NULL, expires INTEGER NOT NULL,
  requested_at INTEGER NOT NULL, plan TEXT, billing TEXT, channel TEXT
);
CREATE TABLE sessions (
  token_hash TEXT PRIMARY KEY, account_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  expires INTEGER NOT NULL
);
CREATE TABLE checkout_accounts (
  transaction_id TEXT PRIMARY KEY, account_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  channel TEXT NOT NULL CHECK(channel IN ('web','desktop')), consent_at INTEGER NOT NULL
);
CREATE TABLE subscription_owners (
  provider TEXT NOT NULL, subscription_id TEXT NOT NULL, account_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  PRIMARY KEY(provider,subscription_id)
);
