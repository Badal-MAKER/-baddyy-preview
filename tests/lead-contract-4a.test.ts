/**
 * Lead contract v1, step 4a: templates that were outside the lead pipeline now send their own forms to /admin.
 * Each case exports the template to PHP, drives the real page in Chromium (the template's own script and
 * lead-client.js) and reads the lead back from the /admin CSV. The studio preview keeps its demo flow (ctx.lead is null).
 */
import { execFileSync, spawn, type ChildProcess } from 'node:child_process';
import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { renderDocument, templateById, type Site } from '../src/core';
import '../src/catalogue';
import { exportPhp } from '../src/export/php';
import { exportHtml } from '../src/export/html';
import { writeFileMap } from './helpers/fs';
import { freePort } from './helpers/port';

const hasPhp = (() => { try { execFileSync('php', ['-v']); return true; } catch { return false; } })();
const ROUTER = `<?php
$p = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
if (preg_match('~^/(data|inc)(/|$)~', $p)) { http_response_code(403); exit; }
return false;`;

type Page = {
  goto(u: string): Promise<unknown>;
  addInitScript(f: (a: [string, string]) => void, a: [string, string]): Promise<void>;
  fill(s: string, v: string): Promise<void>;
  selectOption(s: string, v: string): Promise<unknown>;
  click(s: string): Promise<void>;
  waitForURL(u: RegExp): Promise<void>;
  waitForSelector(s: string): Promise<unknown>;
  waitForTimeout(ms: number): Promise<void>;
  content(): Promise<string>;
  url(): string;
  textContent(s: string): Promise<string | null>;
  isVisible(s: string): Promise<boolean>;
  $$eval<T>(s: string, f: (els: HTMLButtonElement[]) => T): Promise<T>;
};
type Browser = { newPage(): Promise<Page>; close(): Promise<void> };

interface Case {
  id: string;
  /** Test name when one template has several cases. */
  key?: string;
  form: string;
  /** Page with the form. */
  path: string;
  /** sessionStorage entry the template reads its state from (e.g. a basket). */
  seed?: (site: Site) => [string, string];
  /** Fill and send the form; resolves once the template shows its success state. */
  send: (page: Page) => Promise<void>;
  /** Text the lead must contain in the /admin CSV. */
  csv: string[];
  /** Site language for the browser run (default en). */
  locale?: 'en' | 'ru';
  /** Demo wording that intentionally stays on the live page (open question to the owner). */
  keep?: RegExp;
}

const shop = (prefix: string, line: object, extra: string[]): Omit<Case, 'id'> => ({
  form: 'order-request',
  path: '/checkout/',
  seed: (site) => [prefix + site.id, JSON.stringify({ bag: [line] })],
  send: async (page) => {
    for (const [name, value] of [['name', 'Ada Buyer'], ['email', 'ada@example.com'], ['address', '1 Test Street'], ['postcode', 'AB1 2CD']] as const)
      await page.fill(`[data-fs-checkout] [name=${name}]`, value);
    await page.click('[data-fs-checkout] button[type=submit]');
    await page.waitForURL(/\/confirmation\/?$/);
    await page.waitForSelector('[data-fs-receipt] strong');
  },
  csv: ['order-request', 'Ada Buyer', 'ada@example.com', '1 Test Street', 'AB1 2CD', ...extra],
});

const CASES: Case[] = [
  { id: 'field-standard', ...shop('field-standard-v1:', { id: 'mesh-runner', qty: 1, color: 'Chalk', size: '41' }, ['Mesh Runner 02 × 1 · Chalk · 41 · £145.00', 'Total £145.00']) },
  { id: 'object-mobile', ...shop('object-mobile-v1:', { id: 'o3', qty: 1, color: 'Silver', size: '512 GB', price: 949 }, ['O3 Smartphone × 1 · Silver · 512 GB · $949.00']) },
  {
    id: 'forgefield', form: 'quote-request', path: '/request-quote/',
    seed: () => { const draft = { family: 'pallet', rate: '20', length: '400', width: '300', height: '200', weight: '20', palletLength: '1200', palletWidth: '1000', floorLength: '5', floorWidth: '4' }; return ['forgefield-demo-v1', JSON.stringify({ draft, approved: draft, checks: { 0: true, 2: true } })]; },
    send: async (page) => {
      for (const [name, value] of [['company', 'Acme Foods'], ['contact', 'Rob Otto'], ['email', 'rob@example.com'], ['notes', 'Two lines, one shift']] as const)
        await page.fill(`[data-ff-request] [name=${name}]`, value);
      await page.click('[data-ff-request] button[type=submit]');
      await page.waitForURL(/\/confirmation\/?$/);
      await page.waitForSelector('[data-ff-receipt]:has-text("Request sent")');
    },
    csv: ['quote-request', 'Acme Foods', 'Rob Otto', 'rob@example.com', 'Two lines, one shift', 'Configured cell', 'Palletizing', 'FF-P24', 'Floor and anchoring; Power and compressed air'],
  },
  {
    id: 'vortex-labs', form: 'support-request', path: '/',
    send: async (page) => {
      await page.click('header a[href="#support"]');
      await page.fill('#serial', 'VX-2042');
      await page.fill('#help-email', 'vera@example.com');
      await page.fill('#message', 'The dryer stops after a minute.');
      await page.click('#support-form button[value=request]');
      await page.waitForSelector('#support-status:has-text("Request sent")');
    },
    csv: ['support-request', 'VX-2042', 'vera@example.com', 'The dryer stops after a minute.', 'Vortex D1 Dryer'],
  },
  {
    id: 'vortex-labs', key: 'vortex-labs cart', form: 'order-request', path: '/',
    send: async (page) => {
      await page.click('#open-cart');
      for (const [name, value] of [['name', 'Vic Vortex'], ['email', 'vic@example.com'], ['address', '3 Air Lane']] as const)
        await page.fill(`#checkout [name=${name}]`, value);
      await page.click('#checkout button[type=submit]');
      await page.waitForSelector('#order-status:has-text("Order sent")');
    },
    csv: ['order-request', 'Vic Vortex', 'vic@example.com', '3 Air Lane', 'Vortex S1 Air-Straight (Satin Magenta-Violet, VORTEX BOOST) × 1 · $380.00', 'Travel Case × 1 · $40.00', '$420.00'],
  },
  {
    // Step 4b: crumb-field keeps its pickup/menu/bag flow; only the checkout form is the lead.
    id: 'crumb-field', form: 'order-request', path: '/checkout/',
    send: async (page) => {
      const base = new URL(page.url()).origin;
      const f = '[data-cf-form=pickup] ';
      await page.goto(base + '/pickup/');
      await page.selectOption(f + 'select[name=method]', 'pickup');
      const date = new Date(Date.now() + 2 * 86_400_000).toISOString().slice(0, 10);
      await page.fill(f + 'input[name=date]', date);
      const times = await page.$$eval(f + 'select[name=time] option', (o) => o.map((x) => (x as unknown as HTMLOptionElement).value));
      await page.selectOption(f + 'select[name=time]', times.find(Boolean)!);
      await page.click(f + 'button[type=submit]');
      await page.waitForURL(/\/menu\/?$/);
      await page.goto(base + '/dish-oat-latte/');
      await page.click('button:has-text("Add to bag")');
      await page.goto(base + '/checkout/');
      await page.waitForTimeout(3200);
      for (const [name, value] of [['name', 'Cora Crumb'], ['email', 'cora@example.com'], ['phone', '+1 555 0123']] as const)
        await page.fill(`[data-cf-form=checkout] [name=${name}]`, value);
      await page.click('[data-cf-form=checkout] button[type=submit]');
      await page.waitForURL(/\/confirmation\/?$/);
    },
    csv: ['order-request', 'Cora Crumb', 'cora@example.com', '+1 555 0123', 'Oat'],
  },
  {
    id: 'crumb-field', key: 'crumb-field catering', form: 'catering-request', path: '/catering/',
    send: async (page) => {
      for (const [name, value] of [['name', 'Cate Ring'], ['email', 'cate@example.com'], ['notes', 'Office lunch, 2 vegans']] as const)
        await page.fill(`[data-cf-form=catering] [name=${name}]`, value);
      await page.click('[data-cf-form=catering] button[type=submit]');
      await page.waitForURL(/\/catering-confirmation\/?$/);
      await page.waitForSelector('[data-cf-slot=catering-receipt]:has-text("Request sent")');
    },
    csv: ['catering-request', 'Field Lunch Board', 'Cate Ring', 'cate@example.com', 'Office lunch, 2 vegans', 'Pickup'],
  },
  {
    id: 'crumb-field', key: 'crumb-field gift card', form: 'gift-card-request', path: '/gifts/',
    send: async (page) => {
      for (const [name, value] of [['recipient', 'friend@example.com'], ['name', 'Gill Giver'], ['email', 'gill@example.com']] as const)
        await page.fill(`[data-cf-form=gift] [name=${name}]`, value);
      await page.click('[data-cf-form=gift] button[type=submit]');
      await page.waitForSelector('[data-cf-slot=gift-receipt]:has-text("Request sent")');
    },
    csv: ['gift-card-request', 'friend@example.com', 'Gill Giver', 'gill@example.com', '$15.00'],
  },
  {
    id: 'pop-arcade-studio', form: 'brief', path: '/', locale: 'ru',
    send: async (page) => {
      await page.fill('#name', 'Пётр Пиксель');
      await page.fill('#contact', 'petr@example.com');
      await page.fill('#note', 'Нужен лендинг для игры');
      await page.click('#cta-button');
      await page.waitForSelector('#brief-status:has-text("Бриф отправлен")');
    },
    csv: ['brief', 'Пётр Пиксель', 'petr@example.com', 'Нужен лендинг для игры'],
  },
  {
    id: 'phase-shift', form: 'registration', path: '/',
    send: async (page) => {
      await page.click('[data-book]');
      await page.fill('#register input[type=email]', 'ana@example.com');
      await page.click('#register button');
      await page.waitForSelector('#result:has-text("Registration sent")');
    },
    csv: ['registration', 'ana@example.com'],
  },
  {
    id: 'lime-current', form: 'order-request', path: '/', locale: 'ru',
    send: async (page) => {
      await page.click('#product button');
      await page.selectOption('#volume', '30');
      await page.click('#product button');
      await page.click('#product button');
      for (const [name, value] of [['name', 'Лиля Лаймова'], ['email', 'lily@example.com'], ['address', 'ул. Садовая, 5'], ['postcode', '190000']] as const)
        await page.fill(`#order [name=${name}]`, value);
      await page.click('#order [data-send]');
      await page.waitForSelector('#order-status:has-text("Заказ отправлен")');
    },
    csv: ['Лиля Лаймова', 'lily@example.com', 'ул. Садовая, 5', 'Сыворотка «Лайм и овёс» 15 мл × 1', 'Сыворотка «Лайм и овёс» 30 мл × 2'],
  },
  {
    id: 'sprint', form: 'order-request', path: '/',
    send: async (page) => {
      await page.click('[data-add=olive]');
      await page.click('[data-add=olive]');
      await page.click('[data-add=coffee]');
      for (const [name, value] of [['name', 'Sam Grocer'], ['email', 'sam@example.com'], ['phone', '+1 555 0100'], ['address', '2 Market Road'], ['postcode', 'SP1 1NT']] as const)
        await page.fill(`[data-sprint-order] [name=${name}]`, value);
      await page.click('[data-sprint-order] button[type=submit]');
      await page.waitForSelector('[data-status]:has-text("Order sent")');
    },
    csv: ['Sam Grocer', 'sam@example.com', '+1 555 0100', '2 Market Road', 'Extra Virgin Olive Oil × 2 · $19.80', 'Coffee Beans × 1 · $12.90', 'Delivery window: Today 18:00–20:00', '$32.70'],
  },
  {
    // The node passport sends a request about the selected node.
    id: 'orbit-pulse-explorer', form: 'node-request', path: '/',
    send: async (page) => {
      await page.click('#cta');
      for (const [name, value] of [['name', 'Olga Orbit'], ['email', 'olga@example.com'], ['message', 'Is the hub open to visits?']] as const)
        await page.fill(`#node-request [name=${name}]`, value);
      await page.click('#request-send');
      await page.waitForSelector('#request-status:has-text("Request sent")');
    },
    csv: ['node-request', 'Jakarta Hub · JKT', 'Olga Orbit', 'olga@example.com', 'Is the hub open to visits?'],
  },
  {
    // The booking window: quick booking bar → date, time and guests → contacts.
    id: 'priboy-restaurant', form: 'booking', path: '/', locale: 'ru',
    send: async (page) => {
      await page.selectOption('#qbGuests', '4');
      await page.click('#quickBook button[type=submit]');
      await page.fill('#bName', 'Пётр Прибоев');
      await page.fill('#bPhone', '+7 900 111-22-33');
      await page.fill('#bNote', 'У окна');
      await page.click('#bookForm button[type=submit]');
      await page.waitForSelector('#bookForm.done #summary:has-text("Пётр Прибоев")');
    },
    csv: ['booking', 'Пётр Прибоев', '+7 900 111-22-33', 'У окна', ',4,'],
  },
  {
    id: 'priboy-restaurant', key: 'priboy-restaurant newsletter', form: 'subscribe', path: '/',
    send: async (page) => {
      await page.fill('[data-priboy-subscribe] input[type=email]', 'news@example.com');
      await page.click('[data-priboy-subscribe] button');
      await page.waitForSelector('[data-priboy-subscribe] button:has-text("Subscribed")');
    },
    csv: ['subscribe', 'news@example.com'],
  },
  {
    // main-port: the booking drawer (wing and nights from the floating booking bar) sends through Lead contract v1.
    id: 'valmont-palace', form: 'valmont-booking', path: '/',
    send: async (page) => {
      await page.selectOption('#bbNights', '7');
      await page.click('#bbSubmitBtn');
      await page.fill('#bookForm [name=name]', 'Vera Valmont');
      await page.fill('#bookForm [name=email]', 'vera.v@example.com');
      await page.click('#bookForm button[type=submit]');
      await page.waitForSelector('#bookConfirm:has-text("Your request has been sent.")');
    },
    csv: ['valmont-booking', 'Vera Valmont', 'vera.v@example.com', '7 Nights', ',7,2,'],
  },
  {
    id: 'valmont-palace', key: 'valmont-palace newsletter', form: 'valmont-newsletter', path: '/',
    send: async (page) => {
      await page.fill('#newsForm [name=email]', 'alps@example.com');
      await page.click('#newsForm button[type=submit]');
      await page.waitForSelector('#newsMsg:has-text("Your request has been sent.")');
    },
    csv: ['valmont-newsletter', 'alps@example.com'],
  },
  {
    // main-port estates engine: the booking page is rendered by the page script; the viewing request goes to /admin.
    id: 'aura-skyline', form: 'aura-viewing', path: '/#booking',
    send: async (page) => {
      const date = new Date(Date.now() + 7 * 86_400_000).toISOString().slice(0, 10);
      await page.waitForSelector('#booking-form');
      // the preview-only note (requests are saved locally) is hidden on the published site
      if (await page.isVisible('#booking-form [data-local-note]')) throw new Error('local demo note is visible');
      await page.fill('#booking-form [name=name]', 'Ada Aura');
      await page.fill('#booking-form [name=email]', 'ada.aura@example.com');
      await page.fill('#booking-form [name=date]', date);
      await page.click('#booking-form [name=consent]');
      await page.click('#booking-form button[type=submit]');
      await page.waitForSelector('#confirmation:has-text("Your viewing request has been sent.")');
    },
    csv: ['aura-viewing', 'Ada Aura', 'ada.aura@example.com', 'yes'],
  },
  {
    // main-port estates engine: the booking page is rendered by the page script; the viewing request goes to /admin.
    id: 'solaris-riviera', form: 'solaris-viewing', path: '/#booking',
    send: async (page) => {
      const date = new Date(Date.now() + 7 * 86_400_000).toISOString().slice(0, 10);
      await page.waitForSelector('#booking-form');
      // the preview-only note (requests are saved locally) is hidden on the published site
      if (await page.isVisible('#booking-form [data-local-note]')) throw new Error('local demo note is visible');
      await page.fill('#booking-form [name=name]', 'Sol Riva');
      await page.fill('#booking-form [name=email]', 'sol@example.com');
      await page.fill('#booking-form [name=date]', date);
      await page.click('#booking-form [name=consent]');
      await page.click('#booking-form button[type=submit]');
      await page.waitForSelector('#confirmation:has-text("Your viewing request has been sent.")');
    },
    csv: ['solaris-viewing', 'Sol Riva', 'sol@example.com', 'yes'],
  },
  {
    // main-port medical engine: the appointment form (page) sends through Lead contract v1; live texts replace the demo copy.
    id: 'lumin-dental', form: 'lumin-booking', path: '/#/booking',
    send: async (page) => {
      await page.waitForSelector('form[data-form=booking]');
      if ((await page.content()).includes('Confirm demo request')) throw new Error('demo copy on the published form');
      await page.fill('#page-name', 'Lena Lumin');
      await page.fill('#page-phone', '+1 555 0142');
      await page.click('form[data-form=booking] [data-form-field=consent]');
      await page.click('form[data-form=booking] button[type=submit]');
      await page.waitForSelector('.success:has-text("Your request has been sent.")');
    },
    csv: ['lumin-booking', 'Lena Lumin', '+1 555 0142', 'yes'],
  },
  {
    // main-port medical engine: the appointment form (page) sends through Lead contract v1; live texts replace the demo copy.
    id: 'solis-med', form: 'solis-booking', path: '/#/booking',
    send: async (page) => {
      await page.waitForSelector('form[data-form=booking]');
      if ((await page.content()).includes('Confirm demo request')) throw new Error('demo copy on the published form');
      await page.fill('#page-name', 'Sam Solis');
      await page.fill('#page-phone', '+1 555 0142');
      await page.click('form[data-form=booking] [data-form-field=consent]');
      await page.click('form[data-form=booking] button[type=submit]');
      await page.waitForSelector('.success:has-text("Your request has been sent.")');
    },
    csv: ['solis-booking', 'Sam Solis', '+1 555 0142', 'yes'],
  },
  {
    // main-port medical engine (equipment): the specification goes out as a request for a proposal.
    id: 'medcore-tech', form: 'medcore-quote', path: '/#/catalog',
    send: async (page) => {
      await page.click('[data-action=add-item]');
      await page.goto(new URL(page.url()).origin + '/#/quote');
      await page.waitForSelector('form[data-form=quote]');
      await page.fill('#q-company', 'Medi Corp');
      await page.fill('#q-name', 'Max Med');
      await page.fill('#q-email', 'max@example.com');
      await page.click('form[data-form=quote] [data-form-field=consent]');
      await page.click('form[data-form=quote] button[type=submit]');
      await page.waitForSelector('#quote-confirmation:has-text("Your request has been sent.")');
    },
    csv: ['medcore-quote', 'Medi Corp', 'Max Med', 'max@example.com', ' × '],
  },
  {
    id: 'chroma-live', form: 'chroma-newsletter', path: '/',
    send: async (page) => {
      await page.fill('#newsletter-email', 'fan@example.com');
      await page.click('#newsletter-form button[type=submit]');
      await page.waitForSelector('text=Subscribed');
    },
    csv: ['chroma-newsletter', 'fan@example.com'],
  },
  {
    id: 'nova-pulse-landing', form: 'nova-brief', path: '/#/contact',
    send: async (page) => {
      if ((await page.content()).includes('Send Demo Brief')) throw new Error('demo wording on the published form');
      await page.fill('#np-input-name', 'Nora Nova');
      await page.fill('#np-input-email', 'nora@example.com');
      await page.fill('#np-input-msg', 'Launch page for a new SaaS product.');
      await page.click('#np-brief-form button[type=submit]');
      await page.waitForSelector('#np-brief-success:has-text("Brief sent")');
    },
    csv: ['nova-brief', 'SaaS Launch', 'Nora Nova', 'nora@example.com', 'Launch page for a new SaaS product.'],
  },
  {
    // The nova launch bag becomes a package request sent through the brief.
    id: 'nova-pulse-landing', key: 'nova-pulse-landing package', form: 'nova-brief', path: '/#/pricing',
    send: async (page) => {
      await page.click('[data-add-plan]');
      if (!(await page.isVisible('#np-checkout-btn'))) await page.click('#np-open-cart');
      await page.click('#np-checkout-btn');
      await page.fill('#np-input-name', 'Paco Package');
      await page.fill('#np-input-email', 'paco@example.com');
      await page.click('#np-brief-form button[type=submit]');
      await page.waitForSelector('#np-brief-success:has-text("Brief sent")');
    },
    csv: ['nova-brief', 'Paco Package', 'paco@example.com', 'Package request:', 'Total: '],
  },
  {
    id: 'prism-flow', form: 'prism-demo', path: '/#/contact',
    send: async (page) => {
      await page.fill('#pf-in-name', 'Pia Prism');
      await page.fill('#pf-in-email', 'pia@example.com');
      await page.fill('#pf-in-notes', 'Automate publishing');
      await page.click('#pf-demo-form button[type=submit]');
      await page.waitForSelector('#pf-form-feedback:has-text("Request sent")');
    },
    csv: ['prism-demo', 'Pia Prism', 'pia@example.com', 'Automate publishing'],
  },
  {
    // The prism stack (cart) becomes part of the demo request instead of a simulated activation.
    id: 'prism-flow', key: 'prism-flow stack', form: 'prism-demo', path: '/',
    send: async (page) => {
      await page.click('[data-pf-quick-add] >> visible=true');
      await page.click('#pf-open-cart');
      if ((await page.content()).includes('Simulate Stack Activation')) throw new Error('demo wording on the published cart');
      await page.click('#pf-checkout-btn');
      await page.fill('#pf-in-name', 'Stan Stack');
      await page.fill('#pf-in-email', 'stan@example.com');
      await page.click('#pf-demo-form button[type=submit]');
      await page.waitForSelector('#pf-form-feedback:has-text("Request sent")');
    },
    csv: ['prism-demo', 'Stan Stack', 'stan@example.com', 'Stack: '],
  },
  {
    // forma-atelier: the cart's checkout is an order request (no online payment).
    id: 'forma-atelier', form: 'forma-order', path: '/#/catalog',
    send: async (page) => {
      await page.click('[data-add]');
      if (!(await page.isVisible('[data-action=checkout]'))) await page.click('[data-action=cart]');
      await page.click('[data-action=checkout]');
      if ((await page.content()).match(/Demo checkout|Confirm demo order|Demonstration only/)) throw new Error('demo wording on the published checkout');
      await page.fill('#co-name', 'Fay Forma');
      await page.fill('#co-email', 'fay@example.com');
      await page.fill('#co-address', '5 Oak Street, Leeds');
      await page.click('[data-checkout-form] button[type=submit]');
      await page.waitForSelector('[data-checkout-content]:has-text("Order sent")');
    },
    csv: ['forma-order', 'Fay Forma', 'fay@example.com', '5 Oak Street, Leeds', ' × 1 · '],
  },
  {
    id: 'forma-atelier', key: 'forma-atelier contact', form: 'forma-contact', path: '/#/contact',
    send: async (page) => {
      await page.fill('#fa-name', 'Cole Contact');
      await page.fill('#fa-email', 'cole@example.com');
      await page.fill('#fa-message', 'Showroom visit next week, please.');
      await page.click('[data-contact-form] button[type=submit]');
      await page.waitForSelector('[data-contact-success]:has-text("Your request has been sent")');
    },
    csv: ['forma-contact', 'Cole Contact', 'cole@example.com', 'Showroom visit next week, please.'],
  },
  {
    id: 'forma-atelier', key: 'forma-atelier newsletter', form: 'forma-newsletter', path: '/',
    send: async (page) => {
      await page.fill('.fa-newsletter-form [name=email]', 'list@example.com');
      await page.click('.fa-newsletter-form button[type=submit]');
      await page.waitForSelector('.fa-form-success:has-text("You are on the list.")');
    },
    csv: ['forma-newsletter', 'list@example.com'],
  },
  {
    // The checkout form (address card) sends the whole basket; the overlay opens only after the lead is stored.
    id: 'botanical-alchemy', form: 'botanical-order', path: '/',
    send: async (page) => {
      await page.click('[data-main-nav=cart]');
      for (const [name, value] of [['name', 'Bea Botanic'], ['email', 'bea@example.com'], ['address', '7 Fig Lane, Bath']] as const)
        await page.fill(`#checkout-form [name=${name}]`, value);
      await page.click('#checkout-form button[type=submit]');
      await page.waitForSelector('#checkout-overlay.flex');
    },
    csv: ['botanical-order', 'Bea Botanic', 'bea@example.com', '7 Fig Lane, Bath', 'BLOOD ORANGE & FIG ELIXIR — 500 ML ×1', 'BOTANICAL BURRATA & TOMATO KIT ×1', 'CHANTERELLE & TRUFFLE MEAL-KIT ×1'],
  },
];

describe('step 4a: the studio preview keeps the demo, exports are honest', () => {
  it.each(CASES.map((c) => [c.key ?? c.id, c] as const))('%s', (_name, c) => {
    const site = templateById(c.id)!.build({ locales: ['en'] });
    expect(site.forms.map((f) => f.id)).toContain(c.form);
    const page = site.pages.find((p) => '/' + p.slug + '/' === c.path) ?? site.pages[0]!;
    const preview = renderDocument(site, page, { target: 'preview', locale: 'en' });
    const php = renderDocument(site, page, { target: 'php', locale: 'en' });
    expect(preview).not.toContain('data-lead=');
    expect(php).toContain(`data-lead="${c.form}"`);
    expect(php).toContain('wb_csrf_token()');
    // Visible markup only: the page script keeps the demo branch for the studio preview.
    expect(php.replace(/<script[\s\S]*?<\/script>/g, '').replace(c.keep ?? /$^/, '')).not.toMatch(/Simulate|Pay in demo|fictional details|DEMONSTRATION|Demonstration only|demo order|Демонстрационная витрина|демо-заказ|демо-регистрац|Create demo request|Demo serials|пробный бриф|Sample registration|Sample shop|sample brief/i);
  });
});

describe.runIf(hasPhp)('step 4a: template forms reach /admin (PHP export, Chromium)', () => {
  const runs: { c: Case; site: Site; base: string; server: ChildProcess; cookie: string }[] = [];
  let browser: Browser | undefined;

  const request = async (run: (typeof runs)[number], path: string, body?: Record<string, string>) => {
    const r = await fetch(run.base + path, { method: body ? 'POST' : 'GET', redirect: 'manual', headers: { cookie: run.cookie, ...(body ? { 'content-type': 'application/x-www-form-urlencoded' } : {}) }, body: body ? new URLSearchParams(body) : undefined });
    const sc = r.headers.get('set-cookie'); if (sc) run.cookie = sc.split(';')[0]!;
    return { status: r.status, text: await r.text() };
  };

  beforeAll(async () => {
    const { chromium } = createRequire(import.meta.url)('playwright') as { chromium: { launch(): Promise<Browser> } };
    browser = await chromium.launch();
    for (const c of CASES) {
      const port = await freePort();
      const dir = resolve(`.e2e/lead-4a/${(c.key ?? c.id).replace(/ /g, '-')}`);
      const site = templateById(c.id)!.build({ locales: [c.locale ?? 'en'] });
      site.meta.baseUrl = 'https://www.example.com';
      site.admin.enabled = true;
      const r = exportPhp(site, { badge: false, admin: true });
      writeFileMap(dir, r.files);
      writeFileSync(join(dir, 'router.php'), ROUTER);
      const server = spawn('php', ['-S', `127.0.0.1:${port}`, '-t', dir, join(dir, 'router.php')], { stdio: 'ignore' });
      const run = { c, site, base: `http://127.0.0.1:${port}`, server, cookie: '' };
      runs.push(run);
      for (let i = 0; i < 50; i++) { try { await (await fetch(run.base + '/')).arrayBuffer(); break; } catch { await new Promise((ok) => setTimeout(ok, 100)); } }
      const csrf = /name="_csrf" value="([a-f0-9]+)"/.exec((await request(run, '/admin/')).text)![1]!;
      expect((await request(run, '/admin/?p=setup', { _csrf: csrf, token: r.secrets[0]!.value, login: 'owner', password: 'correct horse battery' })).status).toBe(303);
    }
  }, 120_000);
  afterAll(async () => { await browser?.close(); for (const run of runs) run.server.kill(); });

  it.each(CASES.map((c) => [c.key ?? c.id] as const))('%s: the visitor sends the form, the owner sees it in /admin', async (name) => {
    const run = runs.find((r) => (r.c.key ?? r.c.id) === name)!;
    const page = await browser!.newPage();
    if (run.c.seed) await page.addInitScript(([k, v]) => { if (!sessionStorage.getItem(k)) sessionStorage.setItem(k, v); }, run.c.seed(run.site));
    await page.goto(run.base + run.c.path);
    // The server rejects forms sent faster than 3 s after the page was loaded (anti-spam).
    await page.waitForTimeout(3200);
    await run.c.send(page);
    const csv = (await request(run, '/admin/?p=leads_csv')).text;
    for (const text of run.c.csv) expect(csv).toContain(text);
    expect(csv.split('\n').filter((l) => l.includes(run.c.form))).toHaveLength(1);
  }, 60_000);
});

describe.runIf(hasPhp)('step 5: static HTML without an endpoint says the form is not connected (Chromium)', () => {
  it.each([['vortex-labs', '#checkout', 'en'], ['lime-current', '#order', 'ru'], ['pop-arcade-studio', '#brief', 'ru']] as const)('%s', async (id, form, lang) => {
    const site = templateById(id)!.build({ locales: [lang] });
    const dir = resolve(`.e2e/lead-off/${id}`);
    writeFileMap(dir, exportHtml(site, { badge: false, admin: false }));
    const port = await freePort();
    const server = spawn('php', ['-S', `127.0.0.1:${port}`, '-t', dir], { stdio: 'ignore' });
    const { chromium } = createRequire(import.meta.url)('playwright') as { chromium: { launch(): Promise<Browser> } };
    const browser = await chromium.launch();
    try {
      for (let i = 0; i < 50; i++) { try { await (await fetch(`http://127.0.0.1:${port}/`)).arrayBuffer(); break; } catch { await new Promise((ok) => setTimeout(ok, 100)); } }
      const page = await browser.newPage();
      await page.goto(`http://127.0.0.1:${port}/`);
      const note = await page.textContent(`${form} [data-lead-off-note]`);
      expect(note).toBe(lang === 'ru' ? 'Форма не подключена — свяжитесь по контактам на странице.' : 'This form is not connected — please use the contact details on this page.');
      expect(await page.$$eval(`${form} button:not([type=button])`, (els) => els.length > 0 && els.every((b) => b.disabled))).toBe(true);
    } finally { await browser.close(); server.kill(); }
  }, 60_000);
});
