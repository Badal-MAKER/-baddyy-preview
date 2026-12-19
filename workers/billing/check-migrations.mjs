// Stage 2.6: the D1 migration chain must apply cleanly and match the SQL the Worker runs.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readdir, readFile } from 'node:fs/promises';
import { DatabaseSync } from 'node:sqlite';

const dir = new URL('./', import.meta.url);
const migrations = (await readdir(new URL('./migrations/', dir))).filter(f => f.endsWith('.sql')).sort();
const sources = await Promise.all((await readdir(dir)).filter(f => f.endsWith('.mjs') && !f.startsWith('check-'))
  .map(async f => [f, await readFile(new URL(f, dir), 'utf8')]));

const texts = await Promise.all(migrations.map(f => readFile(new URL('./migrations/' + f, dir), 'utf8')));

function migrated() {
  const db = new DatabaseSync(':memory:');
  for (const sql of texts) db.exec(sql);
  return db;
}

test('migrations are numbered without gaps and apply in order on a fresh database', () => {
  assert.ok(migrations.length >= 7);
  migrations.forEach((file, i) => assert.match(file, new RegExp('^' + String(i + 1).padStart(4, '0') + '_[a-z_]+\\.sql$')));
  assert.doesNotThrow(() => migrated());
});

test('every table the Worker reads or writes exists after the full chain', () => {
  const db = migrated();
  const tables = new Set(db.prepare("SELECT name FROM sqlite_master WHERE type IN ('table','view')").all().map(r => r.name));
  const used = new Set();
  for (const [, code] of sources) for (const m of code.matchAll(/\b(?:INTO|UPDATE|FROM|JOIN)\s+([a-z_][a-z0-9_]*)\b/g)) used.add(m[1]);
  assert.ok(used.size >= 10, 'expected the Worker SQL to be found');
  assert.deepEqual([...used].filter(t => !tables.has(t)).sort(), []);
});

test('positional INSERT ... VALUES(?,...) statements match the column count of their table', () => {
  const db = migrated();
  const checked = [];
  for (const [file, code] of sources) for (const m of code.matchAll(/INSERT\s+(?:OR\s+\w+\s+)?INTO\s+([a-z_][a-z0-9_]*)\s+VALUES\s*\(([?,\s]+)\)/g)) {
    const columns = db.prepare(`PRAGMA table_info(${m[1]})`).all().length;
    const params = m[2].split(',').length;
    assert.equal(params, columns, `${file}: INSERT INTO ${m[1]} has ${params} values for ${columns} columns`);
    checked.push(m[1]);
  }
  assert.ok(checked.length >= 5);
});
