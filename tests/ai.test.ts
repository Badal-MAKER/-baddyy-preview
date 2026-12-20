import { describe, expect, it } from 'vitest';
import { AiClient, AiError, extractJson, normalizeBaseUrl, siteFromOutline, translateSite, generateSeoMeta, type FetchLike } from '../src/ai';
import { blankTemplate, parseSite } from '../src/core';

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });
const chatReply = (content: string) => json({ choices: [{ message: { content } }] });

describe('AI client (local OpenAI-compatible server)', () => {
  it('normalises addresses', () => {
    expect(normalizeBaseUrl('localhost:11434')).toBe('http://localhost:11434/v1');
    expect(normalizeBaseUrl('http://192.168.1.10:1234/v1/')).toBe('http://192.168.1.10:1234/v1');
    expect(() => normalizeBaseUrl('')).toThrow(AiError);
  });
  it('lists models and detects the server', async () => {
    const f: FetchLike = async () => json({ data: [{ id: 'llama3.1:8b' }, { id: 'qwen2.5:7b' }] });
    const r = await new AiClient({ baseUrl: 'localhost:11434', model: '' }, f).check();
    expect(r).toMatchObject({ ok: true, models: ['llama3.1:8b', 'qwen2.5:7b'], server: 'ollama' });
  });
  it('falls back to Ollama /api/tags', async () => {
    const f: FetchLike = async (u) => (u.endsWith('/v1/models') ? new Response('nope', { status: 404 }) : json({ models: [{ name: 'mistral' }] }));
    expect(await new AiClient({ baseUrl: 'http://localhost:11434', model: '' }, f).listModels()).toEqual(['mistral']);
  });
  it('server off → clear "offline" error with hint, no hang', async () => {
    const f: FetchLike = async () => { throw new TypeError('Failed to fetch'); };
    const err = await new AiClient({ baseUrl: 'localhost:11434', model: 'x' }, f).check().catch((e) => e);
    expect(err).toBeInstanceOf(AiError);
    expect(err.code).toBe('offline');
    expect(err.hint('ru')).toContain('ollama serve');
  });
  it('times out instead of hanging', async () => {
    const f: FetchLike = (_u, init) => new Promise((_r, rej) => init?.signal?.addEventListener('abort', () => rej(new Error('aborted'))));
    const err = await new AiClient({ baseUrl: 'localhost:1', model: 'x', timeoutMs: 50 }, f).chat([{ role: 'user', content: 'hi' }]).catch((e) => e);
    expect(err.code).toBe('timeout');
  });
  it('classifies missing model and unauthorized', async () => {
    const nf = await new AiClient({ baseUrl: 'localhost:1', model: 'ghost' }, async () => new Response('{"error":"model \\"ghost\\" not found"}', { status: 404 })).chat([{ role: 'user', content: 'x' }]).catch((e) => e);
    expect(nf.code).toBe('model_not_found');
    const ua = await new AiClient({ baseUrl: 'localhost:1', model: 'm' }, async () => new Response('denied', { status: 401 })).chat([{ role: 'user', content: 'x' }]).catch((e) => e);
    expect(ua.code).toBe('unauthorized');
    const nm = await new AiClient({ baseUrl: 'localhost:1', model: '' }).chat([{ role: 'user', content: 'x' }]).catch((e) => e);
    expect(nm.code).toBe('no_model');
  });
  it('retries without response_format when the server rejects JSON mode (LM Studio)', async () => {
    let calls = 0;
    const f: FetchLike = async (_u, init) => { calls++; const b = JSON.parse(String(init?.body)); return b.response_format ? new Response('response_format json_object not supported', { status: 400 }) : chatReply('{"ok":true}'); };
    expect(await new AiClient({ baseUrl: 'localhost:1234', model: 'm' }, f).chat([{ role: 'user', content: 'x' }], { json: true })).toBe('{"ok":true}');
    expect(calls).toBe(2);
  });
});

describe('AI tasks', () => {
  it('extracts JSON from chatty or fenced replies', () => {
    expect(extractJson('Sure!\n```json\n{"a": 1,}\n```')).toEqual({ a: 1 });
    expect(extractJson('Here: {"b": [1,2]} thanks')).toEqual({ b: [1, 2] });
    expect(() => extractJson('no json')).toThrow();
  });
  it('turns any model outline into a VALID site (unknown sections and junk dropped)', () => {
    const site = siteFromOutline({ name: 'Solar Co', templateId: 'landing-quiz', pages: [
      { slug: '', title: 'Solar Co — solar for homes', description: 'x'.repeat(400), sections: [{ type: 'hero', heading: 'Clean power', primaryCta: { label: 'Go', href: 'javascript:alert(1)' } }, { type: 'carousel' }, { type: 'faq', items: [{ q: 'Q?', a: 'A.' }] }] },
      { slug: 'Über uns!!', title: 'About', sections: [{ type: 'about', heading: 'Us', body: 'Text' }] },
    ] }, ['en']);
    expect(parseSite(site).ok).toBe(true);
    const home = site.pages[0]!;
    expect(home.sections.map((s) => s.type)).toEqual(['hero', 'faq']);
    expect((home.sections[0]!.props.primaryCta as { href: string }).href).toBe('#contact');
    expect(home.description.en!.length).toBeLessThanOrEqual(160);
    expect(site.pages[1]!.slug).toBe('uber-uns');
    expect(site.pages.some((p) => p.slug === 'contact')).toBe(true);
    expect(siteFromOutline('garbage', ['en']).pages.length).toBeGreaterThan(0);
  });
  it('translates the whole site in batches and keeps it valid', async () => {
    const f: FetchLike = async (_u, init) => {
      const prompt = JSON.parse(String(init?.body)).messages[1].content as string;
      const obj = JSON.parse(/<data name="texts">\n(.*)\n<\/data>/.exec(prompt)![1]!) as Record<string, string>; // 6.3: texts arrive as a fenced data block
      return chatReply(JSON.stringify(Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, `DE:${v}`]))));
    };
    const s = await translateSite(new AiClient({ baseUrl: 'localhost:1', model: 'm' }, f), blankTemplate(['en']), 'en', 'de', { batch: 10 });
    expect(s.meta.locales).toEqual(['en', 'de']);
    expect(JSON.stringify(s)).toContain('DE:');
    expect(parseSite(s).ok).toBe(true);
  });
  it('SEO meta are clamped to Google-friendly lengths', async () => {
    const f: FetchLike = async () => chatReply(JSON.stringify({ title: 'T'.repeat(120), description: 'D'.repeat(400) }));
    const s = blankTemplate(['en']);
    const m = await generateSeoMeta(new AiClient({ baseUrl: 'localhost:1', model: 'm' }, f), s, s.pages[0]!, 'en');
    expect(m.title.length).toBeLessThanOrEqual(60);
    expect(m.description.length).toBeLessThanOrEqual(160);
  });
});
