/**
 * Stage 4.2 — static one-click publish to the user's own Netlify account (HANDOVER §3 item 4, §10).
 *
 * The user's token (personal access token or OAuth token) only lives in memory for the call: it is never stored,
 * logged, put into the project or into an error message. The only thing remembered is the Netlify site id/URL of the
 * project so the next publish updates the same site. Netlify's own plans and limits apply — nothing here promises
 * free hosting.
 */
import type { FileMap } from '../export/files';
import { zipFiles } from '../export/zip';
import type { FetchLike } from '../platform/types';

export const NETLIFY_API = 'https://api.netlify.com/api/v1';
export const NETLIFY_TOKEN_PAGE = 'https://app.netlify.com/user/applications#personal-access-tokens';

/** Files of the HTML export that are notes for the owner, not part of the public site. */
const NOT_PUBLIC = new Set(['README.md', 'export-report.json', 'package.json', '.htaccess']);

/** The checked HTML export as a deploy ZIP: site files at the root, owner notes left out. */
export function netlifyDeployZip(files: FileMap): Uint8Array {
  const site: FileMap = new Map([...files].filter(([path]) => !NOT_PUBLIC.has(path)));
  if (!site.has('index.html')) throw new NetlifyError('no-index');
  return zipFiles(site);
}

export interface NetlifySite { siteId: string; url: string; adminUrl: string }
export interface NetlifyDeploy extends NetlifySite { deployId: string; deployUrl: string }
export type NetlifyState = 'checking' | 'creating-site' | 'uploading' | 'processing' | 'ready';
export type NetlifyErrorCode = 'token' | 'unauthorized' | 'forbidden' | 'site-missing' | 'too-large' | 'rate-limit' | 'network' | 'server' | 'deploy-failed' | 'timeout' | 'no-index';

export class NetlifyError extends Error {
  constructor(readonly code: NetlifyErrorCode, readonly status?: number, readonly detail?: string) {
    super(`Netlify: ${code}${status ? ` (${status})` : ''}`);
    this.name = 'NetlifyError';
  }
}

/** A token must be one printable word; anything else is rejected before a request is made. */
export function cleanToken(token: string): string {
  const t = token.trim().replace(/^Bearer\s+/i, '');
  if (!/^[\x21-\x7e]{16,512}$/.test(t)) throw new NetlifyError('token');
  return t;
}

export interface NetlifyOptions {
  http: FetchLike;
  /** Remembered site of this project; a deleted site is reported (`site-missing`), never silently replaced. */
  siteId?: string;
  onState?: (state: NetlifyState) => void;
  pollMs?: number;
  timeoutMs?: number;
  sleep?: (ms: number) => Promise<void>;
}

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

function codeFor(status: number): NetlifyErrorCode {
  if (status === 401) return 'unauthorized';
  if (status === 403) return 'forbidden';
  if (status === 404) return 'site-missing';
  if (status === 413) return 'too-large';
  if (status === 429) return 'rate-limit';
  return 'server';
}

async function call<T>(http: FetchLike, token: string, path: string, init: RequestInit = {}): Promise<T> {
  let res: Response;
  try {
    res = await http(`${NETLIFY_API}${path}`, { ...init, headers: { ...(init.headers as Record<string, string> | undefined), Authorization: `Bearer ${token}` } });
  } catch {
    throw new NetlifyError('network');
  }
  if (!res.ok) throw new NetlifyError(codeFor(res.status), res.status);
  return await res.json() as T;
}

interface ApiSite { id: string; url?: string; ssl_url?: string; admin_url?: string }
interface ApiDeploy { id: string; state: string; ssl_url?: string; deploy_ssl_url?: string; error_message?: string }

const siteOf = (s: ApiSite): NetlifySite => ({ siteId: s.id, url: s.ssl_url || s.url || '', adminUrl: s.admin_url || '' });

/** Create (or reuse) the project's Netlify site, upload the ZIP and wait until Netlify reports the deploy live. */
export async function netlifyPublish(zip: Uint8Array, rawToken: string, opts: NetlifyOptions): Promise<NetlifyDeploy> {
  const token = cleanToken(rawToken);
  const { http, onState = () => undefined, pollMs = 2000, timeoutMs = 180_000, sleep = wait } = opts;
  let site: NetlifySite;
  if (opts.siteId) {
    onState('checking');
    if (!/^[\w-]{1,64}$/.test(opts.siteId)) throw new NetlifyError('site-missing');
    site = siteOf(await call<ApiSite>(http, token, `/sites/${opts.siteId}`));
  } else {
    onState('creating-site');
    site = siteOf(await call<ApiSite>(http, token, '/sites', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' }));
  }
  onState('uploading');
  let deploy = await call<ApiDeploy>(http, token, `/sites/${site.siteId}/deploys`, { method: 'POST', headers: { 'Content-Type': 'application/zip' }, body: zip as BodyInit });
  onState('processing');
  for (let waited = 0; deploy.state !== 'ready'; waited += pollMs) {
    if (deploy.state === 'error') throw new NetlifyError('deploy-failed', undefined, deploy.error_message?.slice(0, 300));
    if (waited >= timeoutMs) throw new NetlifyError('timeout');
    await sleep(pollMs);
    deploy = await call<ApiDeploy>(http, token, `/sites/${site.siteId}/deploys/${deploy.id}`);
  }
  onState('ready');
  return { ...site, url: site.url || deploy.ssl_url || '', deployId: deploy.id, deployUrl: deploy.deploy_ssl_url || deploy.ssl_url || site.url };
}

// ---- Stage 7.3 — staging: a draft deploy to check first, then promote it; roll back to the version before. ----

export interface NetlifyDraft extends NetlifySite {
  deployId: string;
  /** Private-looking but unlisted address of the draft (`<deploy>--<site>.netlify.app`); the live site is unchanged. */
  previewUrl: string;
}

const hex = (buf: ArrayBuffer) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
const bytesOf = (v: string | Uint8Array) => (typeof v === 'string' ? new TextEncoder().encode(v) : v);

/** The public files of the checked HTML export with their SHA-1 (Netlify's file digest). */
export async function netlifyDigest(files: FileMap): Promise<Map<string, { sha: string; body: Uint8Array }>> {
  const out = new Map<string, { sha: string; body: Uint8Array }>();
  for (const [path, v] of files) {
    if (NOT_PUBLIC.has(path)) continue;
    const body = bytesOf(v);
    out.set(path, { sha: hex(await crypto.subtle.digest('SHA-1', body as BufferSource)), body });
  }
  if (!out.has('index.html')) throw new NetlifyError('no-index');
  return out;
}

const filePath = (path: string) => '/' + path.split('/').map(encodeURIComponent).join('/');

async function ensureSite(http: FetchLike, token: string, siteId: string | undefined, onState: (s: NetlifyState) => void): Promise<NetlifySite> {
  if (siteId) {
    onState('checking');
    if (!/^[\w-]{1,64}$/.test(siteId)) throw new NetlifyError('site-missing');
    return siteOf(await call<ApiSite>(http, token, `/sites/${siteId}`));
  }
  onState('creating-site');
  return siteOf(await call<ApiSite>(http, token, '/sites', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' }));
}

/**
 * Upload the export as a Netlify draft deploy (file digest; only files Netlify does not already have are sent)
 * and wait until the draft is ready. The live site keeps serving its current version.
 */
export async function netlifyStage(files: FileMap, rawToken: string, opts: NetlifyOptions): Promise<NetlifyDraft> {
  const token = cleanToken(rawToken);
  const { http, onState = () => undefined, pollMs = 2000, timeoutMs = 180_000, sleep = wait } = opts;
  const digest = await netlifyDigest(files);
  const site = await ensureSite(http, token, opts.siteId, onState);
  onState('uploading');
  const manifest = Object.fromEntries([...digest].map(([path, f]) => ['/' + path, f.sha])); // keys as paths; the upload URL is encoded
  let deploy = await call<ApiDeploy & { required?: string[] }>(http, token, `/sites/${site.siteId}/deploys`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ files: manifest, draft: true }) });
  if (!/^[\w-]{1,64}$/.test(deploy.id)) throw new NetlifyError('server');
  const required = new Set(deploy.required ?? []);
  for (const [path, f] of digest) {
    if (!required.delete(f.sha)) continue; // one upload per distinct content
    await call<unknown>(http, token, `/deploys/${deploy.id}/files${filePath(path)}`, { method: 'PUT', headers: { 'Content-Type': 'application/octet-stream' }, body: f.body as BodyInit });
  }
  if (required.size) throw new NetlifyError('deploy-failed', undefined, 'Netlify asked for files that are not in the export');
  onState('processing');
  for (let waited = 0; ; waited += pollMs) {
    deploy = await call<ApiDeploy>(http, token, `/sites/${site.siteId}/deploys/${deploy.id}`);
    if (deploy.state === 'ready') break;
    if (deploy.state === 'error') throw new NetlifyError('deploy-failed', undefined, deploy.error_message?.slice(0, 300));
    if (waited >= timeoutMs) throw new NetlifyError('timeout');
    await sleep(pollMs);
  }
  onState('ready');
  return { ...site, deployId: deploy.id, previewUrl: deploy.deploy_ssl_url || '' };
}

/**
 * Make a ready deploy (a draft, or an earlier live version) the live site. Returns the deploy that was live before,
 * so the change can be rolled back with the same call.
 */
export async function netlifyPromote(rawToken: string, siteId: string, deployId: string, opts: Pick<NetlifyOptions, 'http'>): Promise<{ site: NetlifySite; previousDeployId: string | null }> {
  const token = cleanToken(rawToken);
  if (!/^[\w-]{1,64}$/.test(siteId)) throw new NetlifyError('site-missing');
  if (!/^[\w-]{1,64}$/.test(deployId)) throw new NetlifyError('deploy-failed');
  const before = await call<ApiSite & { published_deploy?: { id?: string } }>(opts.http, token, `/sites/${siteId}`);
  const previous = before.published_deploy?.id;
  await call<unknown>(opts.http, token, `/sites/${siteId}/deploys/${deployId}/restore`, { method: 'POST' });
  return { site: siteOf(before), previousDeployId: previous && previous !== deployId && /^[\w-]{1,64}$/.test(previous) ? previous : null };
}

/** Remembered staging state of a project (no secrets): the draft waiting for review and the version to roll back to. */
export const NETLIFY_STAGE_KEY = (projectId: string) => `netlify-stage-${projectId}`;
export interface NetlifyStageMemo { siteId: string; draft?: { deployId: string; previewUrl: string; at: number }; previous?: { deployId: string; at: number } }

export function parseStageMemo(raw: string | null): NetlifyStageMemo | null {
  if (!raw) return null;
  try {
    const v = JSON.parse(raw) as Partial<NetlifyStageMemo>;
    const id = (x: unknown): x is string => typeof x === 'string' && /^[\w-]{1,64}$/.test(x);
    if (!id(v.siteId)) return null;
    const memo: NetlifyStageMemo = { siteId: v.siteId };
    const d = v.draft;
    if (d && id(d.deployId) && typeof d.previewUrl === 'string' && /^https:\/\//.test(d.previewUrl) && Number.isFinite(d.at)) memo.draft = { deployId: d.deployId, previewUrl: d.previewUrl, at: d.at };
    const p = v.previous;
    if (p && id(p.deployId) && Number.isFinite(p.at)) memo.previous = { deployId: p.deployId, at: p.at };
    return memo;
  } catch { return null; }
}

/** Plain-language EN/RU message for every failure; never contains the token. */
export function netlifyErrorText(e: unknown, ru: boolean): string {
  const code = e instanceof NetlifyError ? e.code : 'network';
  const m: Record<NetlifyErrorCode, [string, string]> = {
    token: ['Токен выглядит неверно: вставьте его целиком, одной строкой.', 'The token does not look right: paste the whole token as one line.'],
    unauthorized: ['Netlify не принял токен (истёк или отозван). Создайте новый токен и повторите.', 'Netlify did not accept the token (expired or revoked). Create a new token and try again.'],
    forbidden: ['У токена нет доступа к этому сайту Netlify.', 'The token has no access to this Netlify site.'],
    'site-missing': ['Сайт Netlify этого проекта не найден (удалён или в другом аккаунте). Отвяжите его и опубликуйте как новый сайт.', 'This project’s Netlify site was not found (deleted or in another account). Unlink it and publish as a new site.'],
    'too-large': ['Архив сайта слишком большой для Netlify. Уменьшите фото и повторите.', 'The site archive is too large for Netlify. Reduce the photos and try again.'],
    'rate-limit': ['Netlify просит подождать (слишком много запросов). Повторите через минуту.', 'Netlify asks to wait (too many requests). Try again in a minute.'],
    network: ['Нет связи с Netlify. Проверьте интернет и повторите. Если не помогает — скачайте ZIP и загрузите его в Netlify вручную.', 'Could not reach Netlify. Check the connection and try again. If it keeps failing, download the ZIP and upload it to Netlify manually.'],
    server: ['Netlify ответил ошибкой. Повторите позже.', 'Netlify returned an error. Try again later.'],
    'deploy-failed': ['Netlify не смог опубликовать архив.', 'Netlify could not publish the archive.'],
    timeout: ['Netlify всё ещё обрабатывает публикацию. Проверьте статус в панели Netlify.', 'Netlify is still processing the deploy. Check its status in the Netlify dashboard.'],
    'no-index': ['В экспорте нет index.html — публиковать нечего.', 'The export has no index.html — nothing to publish.'],
  };
  const [r, en] = m[code];
  return ru ? r : en;
}

/** Remembered Netlify site of a project (no secrets): `{siteId, url, adminUrl}`. */
export const NETLIFY_KEY = (projectId: string) => `netlify-${projectId}`;

export function parseNetlifySite(raw: string | null): NetlifySite | null {
  if (!raw) return null;
  try {
    const v = JSON.parse(raw) as Partial<NetlifySite>;
    return typeof v.siteId === 'string' && /^[\w-]{1,64}$/.test(v.siteId) && typeof v.url === 'string' && /^https:\/\//.test(v.url)
      ? { siteId: v.siteId, url: v.url, adminUrl: typeof v.adminUrl === 'string' && /^https:\/\//.test(v.adminUrl) ? v.adminUrl : '' }
      : null;
  } catch { return null; }
}
