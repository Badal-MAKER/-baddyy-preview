// Stage 6.4 — bring-your-own-key cloud presets. The key goes only to the host it was entered for, never over plain
// http to a third-party host, and a third-party server that the browser cannot reach is reported as CORS, not "offline".
import { describe, expect, it } from 'vitest';
import { AI_CLOUD_PRESETS, AiClient, AiError, aiHost, bindAiKey, type AiConfig, type FetchLike } from '../src/ai';
import { aiConsentHost } from '../src/ai/consent';

const KEY = 'sk-test-0123456789';
function fake(reply: () => Response = () => new Response(JSON.stringify({ data: [{ id: 'm-1' }], choices: [{ message: { content: '{"ok":true}' } }] }))) {
  const calls: { url: string; auth: string | null }[] = [];
  const f: FetchLike = async (u, init) => { calls.push({ url: String(u), auth: new Headers(init?.headers).get('authorization') }); return reply(); };
  return { f, calls };
}
const code = async (p: Promise<unknown>) => p.then(() => 'ok', (e: unknown) => (e instanceof AiError ? e.code : String(e)));
const msgs = [{ role: 'user' as const, content: 'hi' }];

describe('cloud presets', () => {
  it('are https OpenAI-compatible addresses on distinct hosts, all needing consent', () => {
    expect(AI_CLOUD_PRESETS.map((p) => p.id)).toEqual(['openai', 'openrouter', 'mistral', 'groq', 'anthropic']);
    const hosts = AI_CLOUD_PRESETS.map((p) => aiHost(p.baseUrl));
    expect(new Set(hosts).size).toBe(hosts.length);
    for (const p of AI_CLOUD_PRESETS) {
      expect(p.baseUrl).toMatch(/^https:\/\/[^/]+(\/[a-z]+)*\/v1$/);
      expect(p.keys).toMatch(/^https:\/\//);
      expect(aiConsentHost({ baseUrl: p.baseUrl })).toBe(aiHost(p.baseUrl));
    }
  });

  it('each preset: models and chat go to its own address with the key bound to it', async () => {
    for (const p of AI_CLOUD_PRESETS) {
      const { f, calls } = fake();
      const cfg: AiConfig = { baseUrl: p.baseUrl, model: 'm-1', apiKey: KEY, keyHost: aiHost(p.baseUrl), consentedHost: aiHost(p.baseUrl) };
      const ai = new AiClient(cfg, f);
      expect((await ai.check()).models).toEqual(['m-1']);
      await ai.chat(msgs);
      expect(calls.map((c) => c.url)).toEqual([`${p.baseUrl}/models`, `${p.baseUrl}/chat/completions`]);
      expect(calls.every((c) => c.auth === `Bearer ${KEY}`)).toBe(true);
    }
  });
});

describe('the key never leaves for another host', () => {
  it('a key entered for one service is not sent to another: error before any request', async () => {
    const { f, calls } = fake();
    const ai = new AiClient({ baseUrl: 'https://openrouter.ai/api/v1', model: 'm', apiKey: KEY, keyHost: 'api.openai.com', consentedHost: 'openrouter.ai' }, f);
    expect(await code(ai.chat(msgs))).toBe('key_host');
    expect(await code(ai.listModels())).toBe('key_host');
    expect(calls).toHaveLength(0);
    expect(new AiError('key_host', '').hint('ru')).toMatch(/другого сервиса/);
  });

  it('never over plain http to a third-party host; local http is fine', async () => {
    const remote = fake();
    const ai = new AiClient({ baseUrl: 'api.example.com/v1', model: 'm', apiKey: KEY, keyHost: 'api.example.com', consentedHost: 'api.example.com' }, remote.f);
    expect(await code(ai.chat(msgs))).toBe('insecure');
    expect(await code(ai.listModels())).toBe('insecure');
    expect(remote.calls).toHaveLength(0);
    const local = fake();
    await new AiClient({ baseUrl: 'http://192.168.1.10:1234/v1', model: 'm', apiKey: KEY, keyHost: '192.168.1.10:1234' }, local.f).chat(msgs);
    expect(local.calls[0]!.auth).toBe(`Bearer ${KEY}`);
    const nokey = fake();
    await new AiClient({ baseUrl: 'http://api.example.com/v1', model: 'm', consentedHost: 'api.example.com' }, nokey.f).chat(msgs);
    expect(nokey.calls[0]!.auth).toBeNull();
  });

  it('a key saved before binding belongs to the address it was saved with', () => {
    expect(bindAiKey({ baseUrl: 'https://api.openai.com/v1', model: '', apiKey: KEY }).keyHost).toBe('api.openai.com');
    expect(bindAiKey({ baseUrl: 'https://api.openai.com/v1', model: '' }).keyHost).toBeUndefined();
    expect(bindAiKey({ baseUrl: 'https://x.ai/v1', model: '', apiKey: KEY, keyHost: 'api.openai.com' }).keyHost).toBe('api.openai.com');
  });
});

describe('errors', () => {
  it('an unreachable third-party server is reported as blocked (CORS), a local one as offline', async () => {
    const down: FetchLike = async () => { throw new TypeError('Failed to fetch'); };
    expect(await code(new AiClient({ baseUrl: 'https://api.mistral.ai/v1', model: 'm' }, down).listModels())).toBe('blocked');
    expect(await code(new AiClient({ baseUrl: 'localhost:11434', model: 'm' }, down).listModels())).toBe('offline');
    expect(new AiError('blocked', '').hint('ru')).toMatch(/CORS/);
    expect(new AiError('insecure', '').hint('en')).toMatch(/https/);
  });
});
