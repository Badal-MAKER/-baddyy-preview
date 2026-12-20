// Stage 6.1 — the AI client fails closed: consent before site texts reach a third-party server, size and answer
// limits, no redirect with the key, translation cost known (and capped) before the first request.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  AiClient, AiError, DEFAULT_MAX_TOKENS, generateAdminSchema, generateAltTexts, generateSectionTexts, generateSeoMeta, generateSiteFromBrief,
  MAX_INPUT_CHARS, MAX_TOKENS_CAP, MAX_TRANSLATION_REQUESTS, translateSite, translationPlan, type FetchLike,
} from '../src/ai';
import { blankTemplate } from '../src/core';
import '../src/catalogue';

const reply = (content: string) => new Response(JSON.stringify({ choices: [{ message: { content } }] }), { status: 200 });
const recorder = (content = '{}') => {
  const calls: { url: string; init: RequestInit; body: Record<string, unknown> }[] = [];
  const f: FetchLike = async (url, init = {}) => { calls.push({ url, init, body: JSON.parse(String(init.body ?? '{}')) }); return reply(content); };
  return { calls, f };
};
const REMOTE = 'https://api.example-ai.test/v1';
const msg = [{ role: 'user' as const, content: 'site text' }];

describe('AI client guard', () => {
  it('never sends site texts to a third-party server without consent; asks again for another host', async () => {
    const { calls, f } = recorder();
    const err = await new AiClient({ baseUrl: REMOTE, model: 'm', apiKey: 'sk-test' }, f).chat(msg).catch((e) => e);
    expect(err).toBeInstanceOf(AiError);
    expect(err.code).toBe('consent');
    expect(calls).toHaveLength(0);
    const other = await new AiClient({ baseUrl: REMOTE, model: 'm', consentedHost: 'other.example.test' }, f).chat(msg).catch((e) => e);
    expect(other.code).toBe('consent');
    expect(calls).toHaveLength(0);
    await new AiClient({ baseUrl: REMOTE, model: 'm', apiKey: 'sk-test', consentedHost: 'api.example-ai.test' }, f).chat(msg);
    expect(calls).toHaveLength(1);
    expect(calls[0]!.url).toBe(`${REMOTE}/chat/completions`);
    expect((calls[0]!.init.headers as Record<string, string>).Authorization).toBe('Bearer sk-test');
  });

  it('every AI task is covered: none reaches the network without consent', async () => {
    const { calls, f } = recorder();
    const ai = new AiClient({ baseUrl: REMOTE, model: 'm' }, f);
    const site = blankTemplate(['en', 'ru']);
    const page = site.pages[0]!;
    const section = page.sections[0]!;
    const tasks = [
      () => generateSiteFromBrief(ai, 'A dental clinic with three doctors and online booking.', { locale: 'en' }),
      () => generateSectionTexts(ai, site, section, 'en'),
      () => translateSite(ai, site, 'en', 'de'),
      () => generateSeoMeta(ai, site, page, 'en'),
      () => generateAltTexts(ai, { ...site, pages: [{ ...page, sections: [{ ...section, props: { ...section.props, image: { src: '/a.jpg', width: 10, height: 10 } } }] }] }, 'en'),
      () => generateAdminSchema(ai, site, 'brief'),
    ];
    for (const task of tasks) expect((await task().catch((e) => e)).code).toBe('consent');
    expect(calls).toHaveLength(0);
  });

  it('local and LAN servers need no consent; listing models sends no site texts and needs none', async () => {
    const { calls, f } = recorder();
    await new AiClient({ baseUrl: 'http://localhost:11434/v1', model: 'm' }, f).chat(msg);
    const models = async (url: string) => { calls.push({ url, init: {}, body: {} }); return new Response(JSON.stringify({ data: [{ id: 'm' }] })); };
    expect(await new AiClient({ baseUrl: REMOTE, model: '' }, models).listModels()).toEqual(['m']);
    expect(calls).toHaveLength(2);
  });

  it('the key never follows a redirect', async () => {
    const { calls, f } = recorder();
    await new AiClient({ baseUrl: 'localhost:11434', model: 'm', apiKey: 'sk-test' }, f).chat(msg);
    await new AiClient({ baseUrl: 'localhost:11434', model: '', apiKey: 'sk-test' }, async (url, init) => { calls.push({ url, init: init ?? {}, body: {} }); return new Response('{"data":[]}'); }).listModels();
    expect(calls.map((c) => c.init.redirect)).toEqual(['error', 'error']);
  });

  it('caps the answer: default limit, task limits, never above the ceiling', async () => {
    const { calls, f } = recorder('{"title":"t","description":"d"}');
    const local = { baseUrl: 'localhost:11434', model: 'm' };
    await new AiClient(local, f).chat(msg);
    await new AiClient(local, f).chat(msg, { maxTokens: 999_999 });
    await new AiClient({ ...local, maxTokens: 300 }, f).chat(msg, { maxTokens: 2000 });
    const site = blankTemplate(['en']);
    await generateSeoMeta(new AiClient(local, f), site, site.pages[0]!, 'en');
    expect(calls.map((c) => c.body.max_tokens)).toEqual([DEFAULT_MAX_TOKENS, MAX_TOKENS_CAP, 300, 512]);
  });

  it('refuses an oversized request before sending it', async () => {
    const { calls, f } = recorder();
    const err = await new AiClient({ baseUrl: 'localhost:11434', model: 'm' }, f).chat([{ role: 'user', content: 'x'.repeat(MAX_INPUT_CHARS + 1) }]).catch((e) => e);
    expect(err.code).toBe('too_large');
    expect(calls).toHaveLength(0);
  });

  it('a cancelled request stops at once and changes nothing', async () => {
    const ctrl = new AbortController();
    const hang: FetchLike = (_u, init) => new Promise((_r, rej) => init?.signal?.addEventListener('abort', () => rej(new Error('aborted'))));
    const site = blankTemplate(['en']);
    const pending = generateSeoMeta(new AiClient({ baseUrl: 'localhost:11434', model: 'm' }, hang), site, site.pages[0]!, 'en', ctrl.signal);
    ctrl.abort();
    expect((await pending.catch((e) => e)).code).toBe('aborted');
  });

  it('translation cost is known before the start and capped', async () => {
    const site = blankTemplate(['en']);
    const plan = translationPlan(site, 'en');
    expect(plan.texts).toBeGreaterThan(5);
    expect(plan.requests).toBe(Math.ceil(plan.texts / 30));
    expect(plan.chars).toBeGreaterThan(plan.texts);
    const { calls, f } = recorder();
    const err = await translateSite(new AiClient({ baseUrl: 'localhost:11434', model: 'm' }, f), site, 'en', 'de', { batch: plan.texts / (MAX_TRANSLATION_REQUESTS + 1) }).catch((e) => e);
    expect(err.code).toBe('too_large');
    expect(calls).toHaveLength(0);
  });
});

describe('AI wiring in the app', () => {
  const app = join(import.meta.dirname, '../src/app');
  const sources = readdirSync(app).filter((f) => /\.tsx?$/.test(f)).map((f) => [f, readFileSync(join(app, f), 'utf8')] as const);

  it('every AI task call in the editor and start screen goes through openAi (consent first)', () => {
    const TASKS = /\b(generateSiteFromBrief|generateSectionTexts|translateSite|generateSeoMeta|generateAltTexts|generateAdminSchema|proposeSectionTexts|proposeTranslation|proposeSeoMeta|proposeAltTexts)\(/g;
    let seen = 0;
    for (const [file, src] of sources) {
      for (const m of src.matchAll(TASKS)) {
        seen++;
        // the client passed to the task comes from openAi() (or AiPanel.run, which calls openAi for every task)
        const before = src.slice(Math.max(0, m.index! - 1500), m.index);
        expect(/await openAi\(\)|run\('(?:texts|alt|translate)'/.test(before), `${file}: ${m[1]}`).toBe(true);
      }
      // only ai-session builds a client for site texts; AiPanel builds one directly only to list models
      for (const m of src.matchAll(/new AiClient\(/g)) expect(file === 'ai-session.ts' || /name === 'check' \? new AiClient\($/.test(src.slice(m.index! - 40, m.index! + 13)), file).toBe(true);
    }
    expect(seen).toBe(6);
  });

  it('the key is kept in device settings only: never in a project, export or transfer path', () => {
    for (const [file, src] of sources) {
      if (file === 'Panels.tsx' || file === 'ai-session.ts' || file === 'store.ts') continue;
      expect(src.includes('apiKey'), file).toBe(false);
    }
    const store = readFileSync(join(app, 'store.ts'), 'utf8');
    expect(store.match(/apiKey/g) ?? []).toHaveLength(0);
    expect(store).toMatch(/storage\.set\(KEY\.settings, JSON\.stringify\(\{ lang: state\.lang, ai: state\.ai, mode: state\.mode \}\)\)/);
  });
});
