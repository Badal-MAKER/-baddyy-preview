CREATE TABLE sync_codes (
  hash TEXT PRIMARY KEY, account_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE, expires INTEGER NOT NULL
);
CREATE TABLE reader_tokens (
  hash TEXT PRIMARY KEY, account_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE
);
CREATE TABLE store_installations (
  app_user_id TEXT PRIMARY KEY, guest_id TEXT UNIQUE NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  linked_account TEXT REFERENCES accounts(id) ON DELETE SET NULL
);
CREATE TABLE legacy_grants (
  provider TEXT NOT NULL, subscription_id TEXT NOT NULL, product_id TEXT NOT NULL, purchase_ms INTEGER NOT NULL,
  PRIMARY KEY(provider,subscription_id)
);
