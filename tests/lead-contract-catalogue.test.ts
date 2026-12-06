/** Lead contract v1, step 6 (owner's variant A): catalogue version and "apply" in the PHP export. */
import { execFileSync } from 'node:child_process';
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { templateById } from '../src/core';
import '../src/catalogue';
import { exportPhp } from '../src/export/php';
import { writeFileMap } from './helpers/fs';

const hasPhp = (() => { try { execFileSync('php', ['-v']); return true; } catch { return false; } })();

/** Runs PHP code against the exported site (CLI, no web server). */
const php = (dir: string, code: string, backend: 'sqlite' | 'json') =>
  execFileSync('php', [...(backend === 'json' ? ['-n'] : []), '-r', `define('WB_ROOT', ${JSON.stringify(dir)}); require WB_ROOT . '/inc/bootstrap.php'; ${code}`], { encoding: 'utf8' });

describe.runIf(hasPhp)('step 6: a newer catalogue from the editor is applied in /admin', () => {
  it.each(['sqlite', 'json'] as const)('%s store: version, apply with backup, leads and settings kept', (backend) => {
    const dir = resolve(`.e2e/catalogue-version-${backend}`);
    rmSync(dir, { recursive: true, force: true });
    const site = templateById('sprint')!.build({ locales: ['en'] });
    writeFileMap(dir, exportPhp(site, { badge: false, admin: true }).files);
    // php -n loads no extensions from php.ini: without pdo_sqlite the export uses data/store.json.
    const store = '$s = wb_store();';
    // Fresh install: the store holds this build's catalogue.
    expect(php(dir, 'echo wb_catalogue_outdated() ? "outdated" : "current";', backend)).toBe('current');
    // The owner edits a text and a price in /admin, a visitor sends a lead, an admin user exists.
    const products = JSON.parse(readFileSync(join(dir, 'data/collections.json'), 'utf8')).find((c: { id: string }) => c.id === 'products');
    const item = products.items[0];
    php(dir, `${store} $s->set('t.home.hero.heading.en', 'Edited in admin'); $s->set('sys.integrations', '{"gaId":"G-KEEP"}');
      $it = $s->items('products')[0]; $it['data']['price'] = 1; $it['collection'] = 'products'; $s->saveItem($it);
      $s->addLead('order-request', ['name' => 'Kept Lead']);`, backend);
    // Re-export from the editor with a new price.
    const all = JSON.parse(readFileSync(join(dir, 'data/collections.json'), 'utf8'));
    all.find((c: { id: string }) => c.id === 'products').items[0].data.price = 77.7;
    writeFileSync(join(dir, 'data/collections.json'), JSON.stringify(all, null, 1));
    expect(php(dir, 'echo wb_catalogue_outdated() ? "outdated" : "current";', backend)).toBe('outdated');
    const backup = php(dir, 'echo wb_catalogue_apply();', backend);
    expect(backup).toMatch(/before-catalogue/);
    const after = JSON.parse(php(dir, `${store} $it = array_values(array_filter($s->items('products'), fn($x) => $x['id'] === ${JSON.stringify(item.id)}))[0];
      echo json_encode(['outdated' => wb_catalogue_outdated(), 'price' => $it['data']['price'], 'text' => $s->get('t.home.hero.heading.en'),
        'ga' => $s->get('sys.integrations'), 'leads' => array_map(fn($l) => $l['data']['name'] ?? '', $s->leads()), 'backups' => wb_backups()]);`, backend));
    expect(after).toMatchObject({ outdated: false, price: 77.7, text: null, ga: '{"gaId":"G-KEEP"}', leads: ['Kept Lead'] });
    expect(after.backups.some((b: string) => b.includes('before-catalogue'))).toBe(true);
  });

  it('the /admin banner offers the update only when the catalogue changed', () => {
    const admin = readFileSync(resolve('src/export/assets/php/admin.php'), 'utf8');
    expect(admin).toContain('wb_catalogue_outdated()');
    expect(admin).toContain("case 'catalogue':");
  });
});
