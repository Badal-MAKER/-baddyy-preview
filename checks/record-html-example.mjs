import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { chromium } from 'playwright';

const base = 'https://badal-maker.github.io/-baddyy-preview/';
const download = resolve('examples/baddyy-html-example.zip');
const out = resolve('recording');
await mkdir(out, { recursive: true });
const browser = await chromium.launch();
const context = await browser.newContext({
  locale: 'ru-RU',
  viewport: { width: 960, height: 600 },
  recordVideo: { dir: out, size: { width: 960, height: 600 } },
  reducedMotion: 'reduce',
  acceptDownloads: true
});
const page = await context.newPage();
const captured = page.video();
const hold = ms => new Promise(resolve => setTimeout(resolve, ms));

try {
  await page.goto(base + 'example-html.html', { waitUntil: 'domcontentloaded' });
  await page.getByRole('heading', { name: 'Пример HTML-экспорта Baddyy' }).waitFor();
  await hold(1400);
  const zip = page.waitForEvent('download');
  await page.getByRole('link', { name: 'Скачать HTML ZIP', exact: true }).click();
  assert.equal((await zip).suggestedFilename(), 'baddyy-html-example.zip');
  await hold(800);

  await page.getByRole('link', { name: 'webstudio Baddyy', exact: true }).click();
  const picking = page.waitForEvent('filechooser');
  await page.getByRole('button', { name: 'Другие способы', exact: true }).click();
  await page.getByRole('button', { name: 'Импорт проекта', exact: true }).click();
  await (await picking).setFiles(download);
  await page.getByRole('banner').getByRole('button', { name: 'Экспорт', exact: true }).click();
  const passport = page.locator('details').filter({ hasText: 'Паспорт экспорта' }).first();
  await passport.locator('summary').click();
  await hold(2300);

  await page.goto(base + 'example-html.html', { waitUntil: 'domcontentloaded' });
  await page.getByRole('link', { name: 'Открыть живой сайт' }).click();
  await page.getByRole('heading', { name: 'Baddyy HTML Example', exact: true }).waitFor();
  await hold(1500);
  await page.getByRole('link', { name: 'ru', exact: true }).click();
  await page.getByRole('heading', { name: 'Пример HTML из Baddyy', exact: true }).waitFor();
  await hold(2000);
  await context.close();
  await captured.saveAs(resolve(out, 'baddyy-html-walkthrough.webm'));
} finally {
  await browser.close();
}
