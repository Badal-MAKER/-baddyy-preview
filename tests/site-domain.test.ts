import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { SITE_CONTACTS } from '../src/workspace/site-contacts.js';

const root = join(import.meta.dirname, '..');
const pages = (dir: string): string[] => readdirSync(dir).flatMap((name) => {
  const path = join(dir, name);
  if (statSync(path).isDirectory()) return name === 'assets' || name === 'icons' ? [] : pages(path);
  return /\.(html|xml|txt)$/.test(name) ? [path] : [];
});

describe('production domain', () => {
  it('uses the custom domain as the canonical site URL', () => {
    expect(SITE_CONTACTS.siteUrl).toBe('https://baddysitebuilder.com/');
  });

  it('has no github.io or old sub-path links in public pages, sitemap and robots', () => {
    const hits = pages(join(root, 'public')).filter((file) => /github\.io|\/-baddyy-preview\//.test(readFileSync(file, 'utf8')));
    expect(hits).toEqual([]);
  });
});
