#!/usr/bin/env node
// Ищет английский текст в русских страницах: видимый текст, alt, aria-label, placeholder, title.
// Строка считается английской, если в ней нет кириллицы и есть латинское слово из 3+ букв не из списка allow
// (марки, модели, аббревиатуры). Используется тестом tests/store-demos.test.ts.
//   node scripts/ru-leftovers.mjs <папка ru> [--allow=слово,…]
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const htmlFiles = (d) => readdirSync(d).flatMap((n) => { const p = join(d, n); return statSync(p).isDirectory() ? htmlFiles(p) : p.endsWith('.html') ? [p] : []; });

/** Английские строки в HTML-файлах папки: Map(строка → число вхождений). */
export function englishStrings(dir, allowWords = []) {
  const allow = new Set(allowWords.map((w) => w.toLowerCase()));
  const found = new Map();
  for (const file of htmlFiles(dir)) {
    const html = readFileSync(file, 'utf8').replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<svg[\s\S]*?<\/svg>/g, ' ');
    const texts = [...html.matchAll(/>([^<>]+)</g)].map((m) => m[1]).concat([...html.matchAll(/\b(?:alt|aria-label|placeholder|title)="([^"]*)"/g)].map((m) => m[1]));
    for (const raw of texts) {
      const text = raw.replace(/&[a-z#0-9]+;/g, ' ').trim();
      if (!text || /[а-яё]/i.test(text)) continue;
      const words = text.match(/[A-Za-z]{3,}/g)?.filter((w) => !allow.has(w.toLowerCase())) ?? [];
      if (words.length >= 1 && /[a-z]{3,}/.test(words.join(' '))) found.set(text, (found.get(text) ?? 0) + 1);
    }
  }
  return found;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const dir = process.argv[2];
  const allow = process.argv.find((a) => a.startsWith('--allow='))?.slice(8).split(',') ?? [];
  const found = englishStrings(dir, allow);
  for (const [text, n] of [...found].sort((a, b) => b[1] - a[1])) console.log(String(n).padStart(4), text.slice(0, 100));
  console.log(`${found.size} distinct English strings in ${dir}`);
}
