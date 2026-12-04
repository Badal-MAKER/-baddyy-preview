/**
 * AI client against a REAL local HTTP server implementing the OpenAI-compatible API (stand-in for
 * Ollama / LM Studio, which cannot be installed in this environment). Covers localhost and the
 * machine's LAN address, server off, slow server, unknown model. Real-model quality is NOT measured here.
 */
import { createServer, type Server } from 'node:http';
import { networkInterfaces } from 'node:os';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { AiClient, generateAdminSchema, generateAltTexts, generateSectionTexts, generateSeoMeta, generateSiteFromBrief, imagesMissingAlt } from '../src/ai';
import { emptyCanvas, parseSite, templateById, addSection } from '../src/core';

let server: Server;
let port = 0;
const calls: string[] = [];
function lanAddress() {
  try {
    return Object.values(networkInterfaces()).flat().find((i) => i && i.family === 'IPv4' && !i.internal)?.address;
  } catch (error) {
    if (error instanceof Error && 'info' in error &&
        (error.info as { syscall?: string })?.syscall === 'uv_interface_addresses') return undefined;
    throw error;
  }
}
const lan = lanAddress();

function reply(prompt: string): unknown {
  if (prompt.includes('Design a website')) return { name: 'Brightwell Dental', templateId: 'clinic', pages: [
    { slug: '', title: 'Brightwell Dental — family dentistry', description: 'Family dentistry with same-day appointments, implants and gentle care for children. Book online in a minute.', sections: [{ type: 'hero', heading: 'Gentle dentistry for the whole family', subheading: 'Same-day appointments.', primaryCta: { label: 'Book now', href: '/contact' } }, { type: 'faq', heading: 'Questions', items: [{ q: 'Do you treat kids?', a: 'Yes, from age 3.' }] }] },
    { slug: 'contact', title: 'Contact Brightwell Dental', description: 'Book an appointment.', sections: [{ type: 'contact', heading: 'Book a visit' }] }] };
  if (prompt.includes('Write Google-friendly metadata')) return { title: 'Family dentistry in Austin — Brightwell Dental clinic team', description: 'Gentle family dentistry with same-day appointments, implants and kids care. Book online today and get a reminder before your visit.' };
  if (prompt.includes('alt texts')) { const keys = Object.keys(JSON.parse(prompt.slice(prompt.indexOf('{'), prompt.lastIndexOf('}') + 1))); return Object.fromEntries(keys.map((k) => [k, `Illustration number ${k} for the page`])); }
  if (prompt.includes('content collections')) return { collections: [{ id: 'services', label: 'Services', kind: 'products', fields: [{ key: 'title', label: 'Title', type: 'text', required: true, localized: true }, { key: 'price', label: 'Price', type: 'number' }] }] };
  if (prompt.includes('rewrite the texts')) return { heading: 'Rewritten by the local model', intro: 'Short and concrete.' };
  return {};
}

beforeAll(async () => {
  server = createServer((req, res) => {
    calls.push(`${req.method} ${req.url}`);
    let body = '';
    req.on('data', (c) => { body += c; });
    req.on('end', () => {
      res.setHeader('content-type', 'application/json');
      if (req.url === '/v1/models') return res.end(JSON.stringify({ data: [{ id: 'llama3.1:8b' }, { id: 'qwen2.5:7b' }] }));
      if (req.url === '/slow/v1/models') return; // never answers
      if (req.url === '/v1/chat/completions') {
        const b = JSON.parse(body) as { model: string; messages: { content: string }[] };
        if (b.model === 'ghost') { res.statusCode = 404; return res.end(JSON.stringify({ error: `model "ghost" not found` })); }
        const content = JSON.stringify(reply(b.messages.at(-1)!.content));
        return res.end(JSON.stringify({ choices: [{ message: { content } }] }));
      }
      res.statusCode = 404; res.end('{}');
    });
  });
  await new Promise<void>((r) => server.listen(0, '0.0.0.0', () => r()));
  port = (server.address() as { port: number }).port;
});
afterAll(() => { server.close(); });

const client = (host = '127.0.0.1', model = 'llama3.1:8b', timeoutMs = 10_000) => new AiClient({ baseUrl: `http://${host}:${port}/v1`, model, timeoutMs });

describe('local OpenAI-compatible server (test stand-in for Ollama / LM Studio)', () => {
  it('connects on localhost and lists models', async () => {
    const r = await client().check();
    expect(r.models).toEqual(['llama3.1:8b', 'qwen2.5:7b']);
  });
  it.runIf(!!lan)('connects over the LAN address (phone scenario)', async () => {
    expect((await client(lan!).check()).models.length).toBe(2);
  });
  it('generates a valid site, section texts, SEO, alt texts and an admin schema', async () => {
    const site = await generateSiteFromBrief(client(), 'Family dental clinic in Austin', { locale: 'en', locales: ['en'] });
    expect(parseSite(site).ok).toBe(true);
    expect(JSON.stringify(site)).toContain('Gentle dentistry for the whole family');
    const blank = emptyCanvas(['en']);
    const s0 = addSection(blank, blank.pages[0]!.id, 'features').site;
    const props = await generateSectionTexts(client(), s0, s0.pages[0]!.sections[0]!, 'en');
    expect(JSON.stringify(props)).toContain('Rewritten by the local model');
    const seo = await generateSeoMeta(client(), site, site.pages[0]!, 'en');
    expect(seo.title.length).toBeLessThanOrEqual(60);
    const tpl = templateById('agency')!.build({ locales: ['en'] });
    tpl.pages[0]!.sections.forEach((sec) => { const img = sec.props.image as { alt?: unknown } | undefined; if (img) img.alt = {}; });
    const missing = imagesMissingAlt(tpl, 'en').length;
    expect(missing).toBeGreaterThan(0);
    expect(imagesMissingAlt(await generateAltTexts(client(), tpl, 'en'), 'en').length).toBe(0);
    const cols = await generateAdminSchema(client(), site, 'dental clinic');
    expect(cols[0]?.id).toBe('services');
  });
  it('server off → "offline" error with a hint, no hang', async () => {
    const t0 = Date.now();
    const err = await new AiClient({ baseUrl: 'http://127.0.0.1:9/v1', model: 'x', timeoutMs: 5000 }).check().catch((e) => e);
    expect(err.code).toBe('offline');
    expect(Date.now() - t0).toBeLessThan(5000);
  });
  it('slow server → timeout error', async () => {
    const err = await new AiClient({ baseUrl: `http://127.0.0.1:${port}/slow/v1`, model: 'x', timeoutMs: 300 }).listModels().catch((e) => e);
    expect(['timeout', 'offline']).toContain(err.code);
  });
  it('unknown model → model_not_found', async () => {
    const err = await client('127.0.0.1', 'ghost').chat([{ role: 'user', content: 'hi' }]).catch((e) => e);
    expect(err.code).toBe('model_not_found');
  });
});
