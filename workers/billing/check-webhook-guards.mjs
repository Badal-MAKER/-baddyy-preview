// Stage 2.6: webhook guards and refund projection on the full migration chain.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readdir, readFile } from 'node:fs/promises';
import { DatabaseSync } from 'node:sqlite';
import { createHmac } from 'node:crypto';
import worker from './worker.mjs';

async function setup(extra = {}) {
  const db = new DatabaseSync(':memory:');
  db.exec('PRAGMA foreign_keys=ON');
  const dir = new URL('./migrations/', import.meta.url);
  for (const file of (await readdir(dir)).filter(f => f.endsWith('.sql')).sort()) db.exec(await readFile(new URL(file, dir), 'utf8'));
  const adapt = (stmt, args = []) => ({ bind: (...values) => adapt(stmt, values), first: () => stmt.get(...args),
    all: () => ({ results: stmt.all(...args) }), run: () => ({ meta: { changes: stmt.run(...args).changes } }) });
  const env = { PADDLE_WEBHOOK_SECRET: 'paddle-test', RC_ENVIRONMENT: 'SANDBOX', ...extra, DB: { prepare: sql => adapt(db.prepare(sql)),
    batch: writes => { db.exec('BEGIN'); try { const r = writes.map(w => w.run()); db.exec('COMMIT'); return r; } catch (e) { db.exec('ROLLBACK'); throw e; } } } };
  const call = (url, init) => worker.fetch(new Request('https://test' + url, init), env);
  return { db, env, call };
}
const count = (db, table) => db.prepare(`SELECT count(*) AS n FROM ${table}`).get().n;

test('RevenueCat webhook is refused when no authorization is configured or the environment differs', async () => {
  const unset = await setup();
  const body = env => JSON.stringify({ event: { id: 'e1', type: 'INITIAL_PURCHASE', event_timestamp_ms: Date.now(), environment: env,
    store: 'APP_STORE', app_user_id: 'u', original_transaction_id: 'tx', product_id: 'p', expiration_at_ms: Date.now() + 1000 } });
  for (const auth of [undefined, 'undefined', '']) {
    const headers = auth === undefined ? {} : { Authorization: auth };
    assert.equal((await unset.call('/webhooks/revenuecat', { method: 'POST', headers, body: body('SANDBOX') })).status, 401);
  }
  const { db, call } = await setup({ RC_AUTHORIZATION: 'Bearer rc' });
  assert.equal((await call('/webhooks/revenuecat', { method: 'POST', headers: { Authorization: 'Bearer rc' }, body: body('PRODUCTION') })).status, 400);
  assert.equal(count(db, 'billing_events'), 0);
  assert.equal((await call('/webhooks/revenuecat', { method: 'GET' })).status, 405);
  assert.equal((await call('/webhooks/unknown', { method: 'POST', body: '{}' })).status, 404);
});

test('Paddle refund adjustments update the request in event order and ignore older deliveries', async () => {
  const { db, call } = await setup();
  db.prepare('INSERT INTO withdrawals VALUES(?,?,?,?,?,NULL)').run('w1', 'txn_1', 1, 'Name', 'a@example.com');
  db.prepare("INSERT INTO refund_requests(transaction_id,status) VALUES('txn_1','submitted')").run();
  const deliver = (id, kind, status, iso) => {
    const raw = JSON.stringify({ event_id: id, event_type: kind, occurred_at: iso,
      data: { id: 'adj_1', action: 'refund', status, transaction_id: 'txn_1' } });
    const ts = Math.floor(Date.now() / 1000);
    const h1 = createHmac('sha256', 'paddle-test').update(ts + ':' + raw).digest('hex');
    return call('/webhooks/paddle', { method: 'POST', body: raw, headers: { 'Paddle-Signature': `ts=${ts};h1=${h1}` } });
  };
  const state = () => db.prepare("SELECT status, adjustment_id FROM refund_requests WHERE transaction_id='txn_1'").get();
  assert.equal((await deliver('ev2', 'adjustment.updated', 'approved', '2027-01-02T00:00:00Z')).status, 204);
  assert.deepEqual({ ...state() }, { status: 'approved', adjustment_id: 'adj_1' });
  assert.equal((await deliver('ev1', 'adjustment.created', 'pending_approval', '2027-01-01T00:00:00Z')).status, 204);
  assert.equal(state().status, 'approved');
  assert.equal((await deliver('ev2', 'adjustment.updated', 'approved', '2027-01-02T00:00:00Z')).status, 204);
  assert.equal(count(db, 'billing_events'), 2);
});
