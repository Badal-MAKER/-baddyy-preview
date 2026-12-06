CREATE TABLE oauth_states (
  state_hash TEXT PRIMARY KEY, browser_hash TEXT NOT NULL, provider TEXT NOT NULL, nonce TEXT NOT NULL,
  verifier TEXT NOT NULL, return_path TEXT NOT NULL, expires INTEGER NOT NULL
);
CREATE TABLE oauth_identities (
  provider TEXT NOT NULL, subject TEXT NOT NULL, account_id TEXT UNIQUE NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  contact_email TEXT, encrypted_refresh TEXT, PRIMARY KEY(provider,subject)
);
