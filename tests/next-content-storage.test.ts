import { promises as fs, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import ts from 'typescript';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

type Content = {
  readJson<T>(name: string, fallback: T): Promise<T>;
  updateJson<T>(name: string, fallback: T, change: (value: T) => T): Promise<T>;
};

describe('exported Next.js JSON storage', () => {
  let dir: string;
  let content: Content;
  const name = 'leads.json';

  beforeEach(async () => {
    dir = await fs.mkdtemp(join(tmpdir(), 'baddy-next-json-'));
    vi.stubEnv('WB_DATA_DIR', dir);

    // Execute the actual shipped runtime, as in security-hardening.test.ts.
    // Stub only Next-specific imports unrelated to JSON storage; filesystem I/O is real.
    const source = readFileSync('src/export/assets/next/content.ts', 'utf8')
      .replace("import 'server-only';", '')
      .replace("import { cache } from 'react';", 'const cache = x => x;')
      .replace("import { parseSite, type Site } from './core/schema';", 'const parseSite = () => { throw new Error("unused in storage test"); };')
      .replace("import { CONFIG } from './config';", 'const CONFIG = { backupsKeep: 20 };');
    const js = ts.transpileModule(source, {
      compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
    }).outputText;
    // Each test has a fresh module, file lock map and DATA_DIR.
    content = await import(`data:text/javascript;base64,${Buffer.from(js + '\n// ' + dir).toString('base64')}`) as Content;
  });

  afterEach(async () => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
    await fs.rm(dir, { recursive: true, force: true });
  });

  it('uses the fallback only for an absent file and can initialize it', async () => {
    const fallback = ['initial'];
    expect(await content.readJson(name, fallback)).toEqual(fallback);
    expect(await content.updateJson(name, fallback, values => [...values, 'new'])).toEqual(['initial', 'new']);
    expect(JSON.parse(await fs.readFile(join(dir, name), 'utf8'))).toEqual(['initial', 'new']);
    expect(await content.readJson(name, [])).toEqual(['initial', 'new']);
  });

  it('rejects malformed JSON and preserves the exact original bytes on update', async () => {
    const file = join(dir, name);
    const original = Buffer.from('[{"id":"existing"},');
    await fs.writeFile(file, original);
    const change = vi.fn((values: unknown[]) => [...values, { id: 'new' }]);

    // Capture the rejection and inspect the file even if the implementation is broken.
    const read = await content.readJson(name, []).then(() => 'resolved', error => error);
    const update = await content.updateJson<unknown[]>(name, [], change).then(() => 'resolved', error => error);
    expect(await fs.readFile(file)).toEqual(original);
    expect(change).not.toHaveBeenCalled();
    expect(read).toBeInstanceOf(SyntaxError);
    expect(update).toBeInstanceOf(SyntaxError);

    // A rejected update must not poison the process-local lock.
    await fs.writeFile(file, JSON.stringify([{ id: 'existing' }]));
    expect(await content.updateJson<unknown[]>(name, [], change)).toEqual([{ id: 'existing' }, { id: 'new' }]);
  });

  it.each(['EACCES', 'EIO'])('propagates %s without defaulting or writing', async code => {
    const file = join(dir, name);
    const original = Buffer.from('[{"id":"existing"}]');
    await fs.writeFile(file, original);
    const failure = Object.assign(new Error('simulated filesystem failure'), { code });
    // Deterministic even on CI hosts whose user can bypass filesystem permissions.
    vi.spyOn(fs, 'readFile').mockRejectedValueOnce(failure).mockRejectedValueOnce(failure);
    const change = vi.fn((values: unknown[]) => [...values, { id: 'new' }]);

    const read = await content.readJson(name, []).then(() => 'resolved', error => error);
    const update = await content.updateJson<unknown[]>(name, [], change).then(() => 'resolved', error => error);
    expect(await fs.readFile(file)).toEqual(original);
    expect(change).not.toHaveBeenCalled();
    expect(read).toBe(failure);
    expect(update).toBe(failure);
  });
});
