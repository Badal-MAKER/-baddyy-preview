/**
 * OpenAI-compatible client for local AI servers (Ollama, LM Studio, llama.cpp server, vLLM).
 * Transport is injectable: Tauri uses plugin-http, Capacitor uses CapacitorHttp (both CORS-free).
 * Fails closed: site texts never reach a non-local server the user has not agreed to, requests and answers are
 * size-limited, and the key is never sent across a redirect.
 */
import { aiConsentHost, isLocalAiHost } from './consent';

/** Upper bound of one request's text (prompt + site data); bigger jobs must be split by the caller. */
export const MAX_INPUT_CHARS = 48_000;
/** Default answer limit (tokens) when a task does not set its own, and the ceiling no task can exceed. */
export const DEFAULT_MAX_TOKENS = 4096;
export const MAX_TOKENS_CAP = 8192;
export type FetchLike = (input: string, init?: RequestInit) => Promise<Response>;

export interface AiConfig {
  /** e.g. http://localhost:11434/v1 (Ollama) or http://192.168.1.10:1234/v1 (LM Studio in the LAN) */
  baseUrl: string;
  model: string;
  apiKey?: string;
  /** Stage 6.4 — the host the key was entered for: the key is never sent to any other host. */
  keyHost?: string;
  timeoutMs?: number;
  temperature?: number;
  /** Non-local server the user explicitly agreed to send site texts to (Apple 5.1.2(i)). */
  consentedHost?: string;
  /** Answer limit in tokens (cost control); tasks may lower it. */
  maxTokens?: number;
}

export const AI_PRESETS = [
  { id: 'ollama', label: 'Ollama', baseUrl: 'http://localhost:11434/v1' },
  { id: 'lmstudio', label: 'LM Studio', baseUrl: 'http://localhost:1234/v1' },
  { id: 'llamacpp', label: 'llama.cpp server', baseUrl: 'http://localhost:8080/v1' },
] as const;

/**
 * Stage 6.4 — cloud services with an OpenAI-compatible API, bring your own key (BYOK). In a browser a service works only
 * if it allows requests from web pages (CORS); the desktop and mobile apps are not limited by CORS. Model names change:
 * "Check connection" lists what the key can use.
 */
export const AI_CLOUD_PRESETS = [
  { id: 'openai', label: 'OpenAI', baseUrl: 'https://api.openai.com/v1', keys: 'https://platform.openai.com/api-keys' },
  { id: 'openrouter', label: 'OpenRouter', baseUrl: 'https://openrouter.ai/api/v1', keys: 'https://openrouter.ai/keys' },
  { id: 'mistral', label: 'Mistral', baseUrl: 'https://api.mistral.ai/v1', keys: 'https://console.mistral.ai/api-keys' },
  { id: 'groq', label: 'Groq', baseUrl: 'https://api.groq.com/openai/v1', keys: 'https://console.groq.com/keys' },
  { id: 'anthropic', label: 'Anthropic (OpenAI-compatible)', baseUrl: 'https://api.anthropic.com/v1', keys: 'https://console.anthropic.com/settings/keys' },
] as const;

/** host[:port] of an AI address, '' if it is not a valid address. */
export function aiHost(url: string): string {
  try { return new URL(normalizeBaseUrl(url)).host; } catch { return ''; }
}

/** A key saved before keys were bound to a host belongs to the address it was saved with. */
export const bindAiKey = (ai: AiConfig): AiConfig => (ai.apiKey && !ai.keyHost ? { ...ai, keyHost: aiHost(ai.baseUrl) || undefined } : ai);

export type AiErrorCode = 'invalid_url' | 'offline' | 'timeout' | 'aborted' | 'unauthorized' | 'model_not_found' | 'http' | 'bad_response' | 'no_model' | 'consent' | 'too_large' | 'insecure' | 'key_host' | 'blocked';

const HINTS: Record<AiErrorCode, { ru: string; en: string }> = {
  invalid_url: { ru: 'Адрес сервера указан неверно. Пример: http://localhost:11434/v1', en: 'Invalid server address. Example: http://localhost:11434/v1' },
  offline: {
    ru: 'Сервер ИИ не отвечает. Запустите Ollama («ollama serve») или LM Studio (вкладка Developer → Start Server). Для телефона: на ПК задайте OLLAMA_HOST=0.0.0.0 и OLLAMA_ORIGINS=*, укажите IP компьютера в локальной сети и разрешите порт в брандмауэре.',
    en: 'The AI server is not responding. Start Ollama ("ollama serve") or LM Studio (Developer → Start Server). For phones: set OLLAMA_HOST=0.0.0.0 and OLLAMA_ORIGINS=* on the PC, use the PC’s LAN IP and allow the port in the firewall.',
  },
  timeout: { ru: 'Сервер ИИ отвечает слишком долго. Выберите модель поменьше или увеличьте тайм-аут.', en: 'The AI server took too long. Choose a smaller model or increase the timeout.' },
  aborted: { ru: 'Запрос отменён.', en: 'Request cancelled.' },
  unauthorized: { ru: 'Сервер отклонил ключ доступа. Проверьте API-ключ.', en: 'The server rejected the API key.' },
  model_not_found: { ru: 'Модель не найдена на сервере. Загрузите её («ollama pull llama3.1») или выберите другую.', en: 'Model not found on the server. Pull it ("ollama pull llama3.1") or choose another.' },
  http: { ru: 'Сервер ИИ вернул ошибку.', en: 'The AI server returned an error.' },
  bad_response: { ru: 'Сервер вернул непонятный ответ. Убедитесь, что адрес заканчивается на /v1.', en: 'Unexpected response. Make sure the address ends with /v1.' },
  no_model: { ru: 'Не выбрана модель.', en: 'No model selected.' },
  consent: { ru: 'Тексты сайта не отправлены: вы не разрешили отправку на этот сторонний сервер.', en: 'Site texts were not sent: you have not allowed this third-party server.' },
  insecure: { ru: 'Ключ не отправляется по незащищённому http на сторонний сервер. Укажите адрес с https://.', en: 'The key is never sent over plain http to a third-party server. Use an https:// address.' },
  key_host: { ru: 'Ключ введён для другого сервиса и сюда не отправляется. Введите ключ для этого адреса.', en: 'The key was entered for another service and is not sent here. Enter a key for this address.' },
  blocked: { ru: 'Сервис не ответил браузеру. Облачный ИИ работает в браузере, только если сервис разрешает запросы с сайтов (CORS). Используйте приложение Baddyy для компьютера или телефона, другой сервис или локальный сервер (Ollama, LM Studio).', en: 'The service did not answer the browser. A cloud AI works in a browser only if the service allows requests from web pages (CORS). Use the Baddyy desktop or mobile app, another service or a local server (Ollama, LM Studio).' },
  too_large: { ru: 'Слишком большой запрос к ИИ. Выберите одну секцию или страницу, либо разбейте задачу.', en: 'The AI request is too large. Choose one section or page, or split the task.' },
};

export class AiError extends Error {
  constructor(public code: AiErrorCode, message: string, public status?: number) {
    super(message);
    this.name = 'AiError';
  }
  hint(lang: 'ru' | 'en' = 'ru'): string { return HINTS[this.code][lang]; }
}

export interface ChatMessage { role: 'system' | 'user' | 'assistant'; content: string }
export interface CheckResult { ok: true; models: string[]; latencyMs: number; server: 'ollama' | 'lmstudio' | 'openai-compatible' }

/** Normalise "localhost:11434" → "http://localhost:11434/v1". */
export function normalizeBaseUrl(input: string): string {
  let s = input.trim().replace(/\/+$/, '');
  if (!s) throw new AiError('invalid_url', 'empty url');
  if (!/^https?:\/\//i.test(s)) s = `http://${s}`;
  let u: URL;
  try { u = new URL(s); } catch { throw new AiError('invalid_url', `invalid url: ${input}`); }
  if (!u.hostname) throw new AiError('invalid_url', `invalid url: ${input}`);
  let path = u.pathname.replace(/\/+$/, '');
  if (!/\/v\d+$/.test(path)) path = `${path}/v1`;
  return `${u.protocol}//${u.host}${path}`;
}

export class AiClient {
  private fetchImpl: FetchLike;
  constructor(public config: AiConfig, fetchImpl?: FetchLike) {
    this.fetchImpl = fetchImpl ?? ((i, init) => globalThis.fetch(i, init));
  }

  get base(): string { return normalizeBaseUrl(this.config.baseUrl); }

  /**
   * Stage 6.4 — the key goes only to the host it was entered for, and never over plain http to a non-local host.
   * Checked before every request, so a changed address can never receive a key meant for another service.
   */
  private headers(): Record<string, string> {
    const h: Record<string, string> = { 'Content-Type': 'application/json', Accept: 'application/json' };
    const key = this.config.apiKey?.trim();
    if (key) {
      const u = new URL(this.base);
      if (this.config.keyHost && this.config.keyHost !== u.host) throw new AiError('key_host', `key for ${this.config.keyHost}, not ${u.host}`);
      if (u.protocol !== 'https:' && !isLocalAiHost(this.base)) throw new AiError('insecure', `http ${u.host}`);
      h.Authorization = `Bearer ${key}`;
    }
    return h;
  }

  private async request(url: string, init: RequestInit, signal?: AbortSignal, timeoutMs = this.config.timeoutMs ?? 120_000): Promise<Response> {
    const ctrl = new AbortController();
    let timedOut = false;
    const timer = setTimeout(() => { timedOut = true; ctrl.abort(); }, timeoutMs);
    const onAbort = () => ctrl.abort();
    signal?.addEventListener('abort', onAbort);
    try {
      // The key is sent only to the configured server: a redirect is an error, never followed with the key.
      return await this.fetchImpl(url, { ...init, redirect: 'error', signal: ctrl.signal });
    } catch (e) {
      if (timedOut) throw new AiError('timeout', `timeout after ${timeoutMs} ms`);
      if (signal?.aborted) throw new AiError('aborted', 'aborted');
      // A third-party server that does not answer the browser is most often CORS, not a stopped local server.
      throw new AiError(isLocalAiHost(url) ? 'offline' : 'blocked', (e as Error)?.message || 'network error');
    } finally {
      clearTimeout(timer);
      signal?.removeEventListener('abort', onAbort);
    }
  }

  private async fail(res: Response): Promise<never> {
    let text = '';
    try { text = await res.text(); } catch { /* ignore */ }
    if (res.status === 401 || res.status === 403) throw new AiError('unauthorized', text || res.statusText, res.status);
    if ((res.status === 404 || res.status === 400) && /model/i.test(text) && /(not found|does not exist|no such|not loaded|unknown)/i.test(text)) throw new AiError('model_not_found', text, res.status);
    throw new AiError('http', `HTTP ${res.status}: ${text.slice(0, 300)}`, res.status);
  }

  /** List models: OpenAI /v1/models, falling back to Ollama /api/tags. */
  async listModels(signal?: AbortSignal): Promise<string[]> {
    const res = await this.request(`${this.base}/models`, { method: 'GET', headers: this.headers() }, signal, 10_000);
    if (res.ok) {
      const body = (await res.json().catch(() => null)) as { data?: { id?: string }[] } | null;
      if (body && Array.isArray(body.data)) return body.data.map((m) => m.id).filter((x): x is string => !!x);
      throw new AiError('bad_response', 'no data[] in /models');
    }
    if (res.status === 404) {
      const root = this.base.replace(/\/v\d+$/, '');
      const tags = await this.request(`${root}/api/tags`, { method: 'GET' }, signal, 10_000);
      if (tags.ok) {
        const body = (await tags.json().catch(() => null)) as { models?: { name?: string }[] } | null;
        if (body?.models) return body.models.map((m) => m.name).filter((x): x is string => !!x);
      }
    }
    return this.fail(res);
  }

  async check(signal?: AbortSignal): Promise<CheckResult> {
    const t0 = Date.now();
    const models = await this.listModels(signal);
    const port = new URL(this.base).port;
    const server = port === '11434' ? 'ollama' : port === '1234' ? 'lmstudio' : 'openai-compatible';
    return { ok: true, models, latencyMs: Date.now() - t0, server };
  }

  /** Chat completion. `json: true` asks for a JSON object (retries without response_format if unsupported). */
  async chat(messages: ChatMessage[], opts: { json?: boolean; signal?: AbortSignal; maxTokens?: number } = {}): Promise<string> {
    if (!this.config.model) throw new AiError('no_model', 'no model');
    // Site texts go out only here: a third-party server needs the user's consent first (checked again on every call).
    const host = aiConsentHost(this.config);
    if (host) throw new AiError('consent', `no consent for ${host}`);
    const size = messages.reduce((n, m) => n + m.content.length, 0);
    if (size > MAX_INPUT_CHARS) throw new AiError('too_large', `${size} characters > ${MAX_INPUT_CHARS}`);
    const maxTokens = Math.min(opts.maxTokens ?? DEFAULT_MAX_TOKENS, this.config.maxTokens ?? MAX_TOKENS_CAP, MAX_TOKENS_CAP);
    const send = async (withFormat: boolean) => {
      const body: Record<string, unknown> = { model: this.config.model, messages, temperature: this.config.temperature ?? 0.4, stream: false, max_tokens: maxTokens };
      if (withFormat) body.response_format = { type: 'json_object' };
      return this.request(`${this.base}/chat/completions`, { method: 'POST', headers: this.headers(), body: JSON.stringify(body) }, opts.signal);
    };
    let res = await send(!!opts.json);
    if (!res.ok && opts.json && res.status === 400) {
      const text = await res.clone().text().catch(() => '');
      if (/response_format|json_object|json_schema/i.test(text)) res = await send(false);
    }
    if (!res.ok) return this.fail(res);
    const data = (await res.json().catch(() => null)) as { choices?: { message?: { content?: string } }[] } | null;
    const content = data?.choices?.[0]?.message?.content;
    if (typeof content !== 'string') throw new AiError('bad_response', 'no choices[0].message.content');
    return content;
  }
}
