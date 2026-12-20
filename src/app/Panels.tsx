/** Editor side panels. Every plan-gated action goes through `requireFeature` / <Gate> (entitlements). */
import { useEffect, useMemo, useState } from 'react';
import { FOCUS_EVENT, peekFocus, revealPath } from './focus';
import {
  AiClient, AiError, AI_CLOUD_PRESETS, AI_PRESETS, aiHost, generateAdminSchema, MAX_TRANSLATION_REQUESTS, translationPlan, langName,
} from '../ai';
import { FEATURE_LABELS, PLANS } from '../billing';
import {
  addLocale, applyPreset, contrast, findSection, findWithdrawn, replaceWithdrawn, type WithdrawnHit, FONT_STACKS, removeLocale, serializeSite, seoTitle, setTheme, t, THEME_PRESETS, themeContrastIssues,
  updatePage, type AdminPreset, type FontId, type Site,
  templateById, templateExports,
} from '../core';
import { exportZip, passportCopy, type ExportTarget } from '../export';
import { exportDoctor, formFacts, sortDoctor, type DoctorItem } from '../catalogue/capabilities/export-doctor';
import { checkSiteJSON, verifyProjectExport } from '../export/archive-validation.js';
import { prepareProjectHTMLFile } from '../export/standalone-html.js';
import { checkDomain, checkHttps, dnsPlan, HOSTING_TARGETS, isIPv4, NETLIFY_KEY, NETLIFY_STAGE_KEY, NETLIFY_TOKEN_PAGE, netlifyDeployZip, netlifyErrorText, netlifyPromote, netlifyPublish, netlifyStage, parseNetlifySite, parseStageMemo, type NetlifyStageMemo, publishGuide, verifyDnsPlan, type HostingId, type NetlifySite, type NetlifyState, type RecordStatus } from '../publish';
import { autoFix, runQaCycle, audit, type CycleResult, type Report } from '../qa';
import { responsiveCheck } from './Canvas';
import { buildProjectTransfer } from './project-transfer';
import { LegalDoc } from './Legal';
import { FieldEditor } from './Inspector';
import { OWN_DESIGN } from './own-design';
import { UrlDialog } from './PageDialogs';
import { auditOptionsFor, exportOptionsFor, FeatureLockedError, LimitError } from './gates';
import { billing, captureSavedExport, getState, openLicense, openPaywall, requireFeature, rollback, saveSettings, select, setPage, snapshotNow, toast, update, useApp, setLocale } from './store';
import { Badge, Button, copyText, Field, Gate, Input, Section, Select, Textarea, cls } from './ui';

const lng = () => getState().lang;

export { aiConsentHost, isLocalAiHost } from '../ai/consent';
import { isLocalAiHost } from '../ai/consent';
import { workspaceDialog } from '../workspace/workspace-dialog.js';
import { forgetAiKey, openAi } from './ai-session';
import { openAiReview } from './AiReview';
import { proposeAltTexts, proposeSectionTexts, proposeSeoMeta, proposeTranslation } from '../ai/propose';
import { loc, pick, UI_LANG_NAMES, UI_LANGS, type UiLang } from './i18n';
const T = (r: string, e: string) => pick(lng(), r, e);



// ------------------------------------------------------------------ Theme


const COLOR_NAMES: Record<string, [string, string]> = {
  primary: ['Главный цвет — кнопки и ссылки', 'Main colour — buttons and links'],
  secondary: ['Второй цвет — тёмные блоки и наведение', 'Second colour — dark blocks and hover'],
  accent: ['Акцент — значки и выделения', 'Accent — badges and highlights'],
  background: ['Фон страницы', 'Page background'],
  surface: ['Фон карточек и светлых блоков', 'Cards and light blocks'],
  text: ['Цвет текста', 'Text colour'],
  muted: ['Подписи и второстепенный текст', 'Captions and secondary text'],
};

const lum = (hex: string) => { const n = parseInt(hex.replace('#', '').padEnd(6, '0').slice(0, 6), 16); return (0.2126 * ((n >> 16) & 255) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255)) / 255; };
/** One-tap page shades that keep the theme's text readable: light shades for dark text, dark ones for light text. */
const LIGHT_SHADES: [string, string, string, string][] = [['#FFFFFF', '#F4F5F7', 'Белый', 'White'], ['#FFFBF6', '#F6EDE3', 'Тёплый', 'Warm'], ['#FAF7F0', '#F1ECE4', 'Кремовый', 'Cream'], ['#F5F8FC', '#E9EFF7', 'Холодный', 'Cool'], ['#F4F7F4', '#E6EEE7', 'Мятный', 'Mint']];
const DARK_SHADES: [string, string, string, string][] = [['#0B1020', '#151B2E', 'Ночной', 'Night'], ['#0A0A0B', '#18181B', 'Чёрный', 'Black'], ['#14110F', '#211C18', 'Кофейный', 'Coffee'], ['#0B1712', '#13241C', 'Лесной', 'Forest']];

export function ThemePanel() {
  const site = useApp((s) => s.site)!;
  const mode = useApp((s) => s.mode);
  const issues = themeContrastIssues(site.theme);
  return (
    <div>
      {OWN_DESIGN.has(site.meta.templateId) ? <p role="note" className="mx-4 mt-3 rounded-lg bg-amber-500/10 p-3 text-xs text-amber-100">{T('У этого шаблона собственный фирменный дизайн: темы, цвета и шрифты почти не меняют его вид. Тексты и фото меняйте в «Свойствах».', 'This template has its own built-in design: themes, colours and fonts barely change how it looks. Change texts and photos in Properties.')}</p> : null}
      <Section title={T('Дизайн-темы', 'Design themes')}>
        <p className="mb-2 text-[11px] text-slate-400">{T('Тема меняет цвета и шрифты всего сайта сразу. Тексты и фото не меняются; вернуть прежнюю тему можно кнопкой ↶.', 'A theme changes colours and fonts across the whole site. Text and photos stay; undo with ↶.')}</p>
        <div className="grid grid-cols-2 gap-2">
          {THEME_PRESETS.map((p) => (
            <button key={p.id} type="button" onClick={() => update(applyPreset(site, p.id))} className={cls('rounded-xl p-2 text-left ring-1 transition hover:ring-indigo-400', site.theme.preset === p.id ? 'ring-2 ring-indigo-500' : 'ring-slate-800')} style={{ background: p.theme.colors.background }}>
              <span className="flex gap-1">{(['primary', 'secondary', 'accent', 'surface'] as const).map((c) => <span key={c} className="h-5 w-5 rounded-full ring-1 ring-black/10" style={{ background: p.theme.colors[c] }} />)}</span>
              <span className="mt-1 block text-xs font-semibold" style={{ color: p.theme.colors.text }}>{p.label}</span>
            </button>
          ))}
        </div>
        {templateById(site.meta.templateId) ? (
          <div className="mt-3">
            <Button
              size="sm"
              variant="secondary"
              className="w-full"
              onClick={() => {
                const tpl = templateById(site.meta.templateId);
                if (!tpl) return;
                try {
                  const baseTheme = tpl.build({ locales: site.meta.locales }).theme;
                  update(setTheme(site, baseTheme));
                  toast(T('Тема сброшена к оригиналу шаблона. Вернуть — ↶.', 'Theme reset to template default. Undo with ↶.'));
                } catch {
                  toast(T('Не удалось сбросить тему шаблона.', 'Could not reset template theme.'));
                }
              }}
            >
              {T('Сбросить тему к оригиналу', 'Reset to template default')}
            </Button>
          </div>
        ) : null}
      </Section>
      <Section title={T('Оттенок фона', 'Background shade')}>
        <p className="mb-2 text-[11px] text-slate-400">{T('Одно нажатие — фон страницы и светлых блоков. Текст остаётся читаемым.', 'One tap sets the page and light-block background. Text stays readable.')}</p>
        <div className="flex flex-wrap gap-2" role="group" aria-label={T('Оттенок фона', 'Background shade')}>
          {(lum(site.theme.colors.text) < 0.5 ? LIGHT_SHADES : DARK_SHADES).map(([bg, surface, ru, en]) => {
            const on = site.theme.colors.background.toUpperCase() === bg;
            return (
              <button key={bg} type="button" aria-pressed={on} onClick={() => update(setTheme(site, { colors: { ...site.theme.colors, background: bg, surface } }))}
                className={cls('flex flex-col items-center gap-1 rounded-lg p-1.5 text-[10px] text-slate-300 ring-1', on ? 'ring-2 ring-indigo-500' : 'ring-slate-800 hover:ring-indigo-400')}>
                <span aria-hidden="true" className="flex h-8 w-12 overflow-hidden rounded-md ring-1 ring-black/10"><span className="flex-1" style={{ background: bg }} /><span className="w-4" style={{ background: surface }} /></span>
                {T(ru, en)}
              </button>
            );
          })}
        </div>
      </Section>
      {/* Как main: шрифты, форма кнопок и интервалы доступны в обоих режимах; токены — только в Профи. */}
      <Section title={T('Стили всего сайта', 'Site-wide styles')}>
        {(['heading', 'body'] as const).map((k) => <Field key={k} label={k === 'heading' ? T('Шрифт заголовков', 'Heading font') : T('Шрифт текста', 'Body font')}>{(id) => <Select id={id} value={site.theme.fonts[k]} onChange={(e) => update(setTheme(site, { fonts: { ...site.theme.fonts, [k]: e.target.value as FontId } }))}>{Object.keys(FONT_STACKS).map((f) => <option key={f}>{f}</option>)}</Select>}</Field>)}
          <Field label={T('Форма основных кнопок', 'Main button shape')}>{(id) => <Select id={id} value={site.theme.buttonRadius ?? ''} onChange={(e) => update(setTheme(site, { buttonRadius: (e.target.value || undefined) as Site['theme']['buttonRadius'] }))}><option value="">{T('Как в теме', 'Match theme')}</option>{['none', 'sm', 'md', 'lg', 'full'].map((r) => <option key={r}>{r}</option>)}</Select>}</Field>
          <Field label={T('Воздух между секциями', 'Space between sections')}>{(id) => <Select id={id} value={site.theme.spacing} onChange={(e) => update(setTheme(site, { spacing: e.target.value as Site['theme']['spacing'] }))}>{([['compact', 'Плотно', 'Compact'], ['comfortable', 'Обычно', 'Comfortable'], ['spacious', 'Просторно', 'Spacious']] as const).map(([r, ru, en]) => <option key={r} value={r}>{T(ru, en)}</option>)}</Select>}</Field>
      </Section>
      {mode === 'pro' ? (
        <Section title={T('Цвета и размеры сайта (Гибкая настройка)', 'Site colours and sizes (Flexible editing)')}>
          {(Object.keys(site.theme.colors) as (keyof Site['theme']['colors'])[]).map((k) => (
            <Field key={k} label={COLOR_NAMES[k] ? T(COLOR_NAMES[k][0], COLOR_NAMES[k][1]) : k}>{(id) => (
              <div className="flex gap-2"><input id={id} type="color" className="h-10 w-12 rounded border border-slate-700 bg-slate-900" value={site.theme.colors[k]} onChange={(e) => update(setTheme(site, { colors: { ...site.theme.colors, [k]: e.target.value.toUpperCase() } }))} /><Input aria-label={`${k} hex`} value={site.theme.colors[k]} onChange={(e) => /^#[0-9a-fA-F]{6}$/.test(e.target.value) && update(setTheme(site, { colors: { ...site.theme.colors, [k]: e.target.value.toUpperCase() } }))} /></div>
            )}</Field>
          ))}
          <Field label={T('Скругление углов', 'Corner radius')}>{(id) => <Select id={id} value={site.theme.radius} onChange={(e) => update(setTheme(site, { radius: e.target.value as Site['theme']['radius'] }))}>{['none', 'sm', 'md', 'lg', 'full'].map((r) => <option key={r}>{r}</option>)}</Select>}</Field>
          <Field label={`${T('Ширина содержимого', 'Content width')}: ${site.theme.container}px`}>{(id) => <input id={id} type="range" min={960} max={1440} step={20} className="w-full accent-indigo-500" value={site.theme.container} onChange={(e) => update(setTheme(site, { container: Number(e.target.value) }))} />}</Field>
        </Section>
      ) : null}
      <Section title={T('Контраст WCAG AA', 'WCAG AA contrast')}>
        {issues.length ? issues.map((i) => <p key={i.pair} className="text-xs text-amber-300">! {i.pair}: {i.ratio}:1 / {i.required}:1</p>) : <p className="text-xs text-emerald-300">✓ {T('Все пары текст/фон читаемы', 'All text/background pairs are readable')} ({contrast(site.theme.colors.text, site.theme.colors.background).toFixed(1)}:1)</p>}
      </Section>
    </div>
  );
}

// ------------------------------------------------------------------ SEO (page + site)

export function SeoPanel() {
  const site = useApp((s) => s.site)!;
  const pageId = useApp((s) => s.pageId);
  const locale = useApp((s) => s.locale);
  const page = site.pages.find((p) => p.id === pageId) ?? site.pages[0]!;
  const [busy, setBusy] = useState(false);
  const [urlOpen, setUrlOpen] = useState(false);
  const seoPro = useApp((s) => s.mode) === 'pro';
  const title = page.title[locale] ?? '';
  const desc = page.description[locale] ?? '';
  return (
    <div>
      <Section title={`SEO · /${page.slug}`}>
        <Field label={T('Заголовок в Google (Title)', 'Title')} count={{ n: seoTitle(site, title).length, min: 30, max: 60 }} hint={`${T('В Google', 'In Google')}: ${seoTitle(site, title)}`}>{(id) => <Input id={id} value={title} onChange={(e) => update(updatePage(site, page.id, { title: { ...page.title, [locale]: e.target.value } }))} />}</Field>
        <Field label={T('Описание в Google (Description)', 'Description')} count={{ n: desc.length, min: 120, max: 160 }}>{(id) => <Textarea id={id} value={desc} onChange={(e) => update(updatePage(site, page.id, { description: { ...page.description, [locale]: e.target.value } }))} />}</Field>
        <div className="mb-3 flex items-center justify-between gap-2 text-sm text-slate-200"><span>URL: <code className="text-indigo-200">/{page.slug}</code></span>{page.slug && seoPro ? <Button size="sm" variant="secondary" onClick={() => setUrlOpen(true)}>{T('Изменить URL', 'Change URL')}</Button> : null}</div>
        {urlOpen ? <UrlDialog page={page} T={T} onClose={() => setUrlOpen(false)} /> : null}
        <label className="mb-3 flex items-center gap-2 text-sm text-slate-200"><input type="checkbox" className="accent-indigo-500" checked={page.noindex} onChange={(e) => update(updatePage(site, page.id, { noindex: e.target.checked }))} />{T('Не показывать страницу в поиске (noindex)', 'Hide this page from search engines (noindex)')}</label>
        <Gate feature="ai.basic">
          <Button size="sm" variant="secondary" disabled={busy} onClick={async () => {
            setBusy(true);
            try { const client = await openAi(); if (!client) return; const origin = getState().site!; openAiReview({ title: T('SEO от ИИ — проверьте', 'SEO from AI — review'), origin, proposal: await proposeSeoMeta(client, origin, page, locale) }); }
            catch (e) { toast(e instanceof AiError ? pick(lng(), e.hint('ru'), e.hint('en')) : (e as Error).message); } finally { setBusy(false); }
          }}>✨ {busy ? '…' : T('Сгенерировать ИИ', 'Generate with AI')}</Button>
        </Gate>
      </Section>
      <Section title={T('Сайт', 'Site')}>
        <Field label={T('Домен (canonical)', 'Domain (canonical)')} hint="https://www.example.com">{(id) => <Input id={id} value={site.meta.baseUrl} onChange={(e) => update({ ...site, meta: { ...site.meta, baseUrl: e.target.value.trim().replace(/\/+$/, '') } }, { guard: false })} />}</Field>
        <Field label={T('Организация', 'Organisation')}>{(id) => <Input id={id} value={site.seo.organization.name} onChange={(e) => update({ ...site, seo: { ...site.seo, organization: { ...site.seo.organization, name: e.target.value } } })} />}</Field>
        <Field label="E-mail">{(id) => <Input id={id} type="email" value={site.seo.organization.email} onChange={(e) => update({ ...site, seo: { ...site.seo, organization: { ...site.seo.organization, email: e.target.value } } })} />}</Field>
        <Field label={T('Телефон', 'Phone')}>{(id) => <Input id={id} value={site.seo.organization.phone} onChange={(e) => update({ ...site, seo: { ...site.seo, organization: { ...site.seo.organization, phone: e.target.value } } })} />}</Field>
        <Field label={T('Адрес', 'Address')}>{(id) => <Input id={id} value={site.seo.organization.address} onChange={(e) => update({ ...site, seo: { ...site.seo, organization: { ...site.seo.organization, address: e.target.value } } })} />}</Field>
        <SocialProfiles />
        <Field label="Open Graph image" hint="/assets/… or https://…">{(id) => <Input id={id} value={site.seo.ogImage} onChange={(e) => update({ ...site, seo: { ...site.seo, ogImage: e.target.value } })} />}</Field>
      </Section>
    </div>
  );
}

// ------------------------------------------------------------------ Data: collections, forms, admin, integrations

/** Stage 4 — Universal Business Data: social profiles (schema.org sameAs). Only https:// addresses are kept. */
function SocialProfiles() {
  const site = useApp((s) => s.site)!;
  const saved = site.seo.organization.sameAs.join('\n');
  const [draft, setDraft] = useState(saved);
  const [seen, setSeen] = useState(saved);
  if (seen !== saved) { setSeen(saved); setDraft(saved); } // undo / another tab changed the profiles
  const commit = () => {
    const lines = draft.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const kept = [...new Set(lines.filter((l) => { try { const u = new URL(l); return u.protocol === 'https:' && !!u.hostname.includes('.'); } catch { return false; } }))];
    if (kept.length !== lines.length) toast(T('Сохранены только ссылки, начинающиеся с https://', 'Only links starting with https:// were kept'));
    if (kept.join('\n') !== saved) update({ ...site, seo: { ...site.seo, organization: { ...site.seo.organization, sameAs: kept } } });
    else setDraft(saved);
  };
  return (
    <Field label={T('Соцсети и профили компании', 'Social and company profiles')} hint={T('По одной ссылке https:// в строке. Попадают в разметку для поисковиков (schema.org sameAs).', 'One https:// link per line. Used in search markup (schema.org sameAs).')}>
      {(id) => <Textarea id={id} value={draft} placeholder="https://www.instagram.com/…" onChange={(e) => setDraft(e.target.value)} onBlur={commit} />}
    </Field>
  );
}

export function DataPanel() {
  const site = useApp((s) => s.site)!;
  const locale = useApp((s) => s.locale);
  const mode = useApp((s) => s.mode);
  const lang = useApp((s) => s.lang);
  const [colId, setColId] = useState(() => { const f = peekFocus(); return f?.panel === 'data' ? f.collection : site.collections[0]?.id ?? ''; });
  useEffect(() => {
    const go = () => { const f = peekFocus(); if (f?.panel !== 'data') return; setColId(f.collection); revealPath(f.path); };
    go();
    window.addEventListener(FOCUS_EVENT, go);
    return () => window.removeEventListener(FOCUS_EVENT, go);
  }, []);
  const col = site.collections.find((c) => c.id === colId);
  const setCol = (next: typeof col) => {
    const current = getState().site;
    if (!next || current?.id !== site.id) return;
    update({ ...current, collections: current.collections.map((c) => (c.id === colId ? next : c)) });
  };
  return (
    <div>
      <Section title={T('Коллекции (каталог, новости)', 'Collections (catalogue, news)')}>
        <p className="mb-2 text-[11px] text-slate-400">{T('Карточки сайта — товары, проекты, услуги, новости. Откройте запись, чтобы поменять её тексты и фото. Быстрее всего — нажать на фото карточки на холсте.', 'Your site’s cards — products, projects, services, news. Open a record to change its text and photos. Quickest: tap a card photo on the canvas.')}</p>
        {site.collections.length ? <Select aria-label="Collection" value={colId} onChange={(e) => setColId(e.target.value)}>{site.collections.map((c) => <option key={c.id} value={c.id}>{t(c.label, locale) || c.id} ({c.items.length})</option>)}</Select> : <p className="text-xs text-slate-500">—</p>}
        {col ? (
          <div className="mt-3 space-y-2">
            {col.items.map((it, i) => (
              <details key={it.id} className="rounded-lg bg-slate-950/60 ring-1 ring-slate-800">
                <summary className="flex cursor-pointer justify-between gap-2 px-3 py-2 text-xs text-slate-200"><span className="truncate">{t(it.data.title as Record<string, string>, locale) || it.slug}</span>{it.draft ? <Badge tone="amber">draft</Badge> : null}</summary>
                <div className="px-3 pb-3">
                  {col.fields.map((f) => {
                    const v = it.data[f.key];
                    const setValue = (value: unknown) => setCol({ ...col, items: col.items.map((item, j) => (
                      j === i ? { ...item, data: { ...item.data, [f.key]: value } } : item
                    )) });
                    if (f.type === 'image' || (f.type === 'boolean' && !f.localized)) {
                      const label = t(f.label, locale) || f.key;
                      return <FieldEditor key={f.key} path={`${it.id}.${f.key}`} def={{ key: f.key, kind: f.type, label: { en: label, ru: label } }}
                        value={f.type === 'boolean' ? v === true || v === 'true' : v} onChange={setValue} site={site} locale={locale} lang={lang} pro={mode === 'pro'} />;
                    }
                    const val = f.localized ? ((v as Record<string, string> | undefined)?.[locale] ?? '') : v === undefined ? '' : String(v);
                    const set = (nv: string) => setValue(f.localized ? { ...((v as Record<string, string>) ?? {}), [locale]: nv } : f.type === 'number' ? (nv === '' ? undefined : Number(nv)) : nv);
                    return <Field key={f.key} label={t(f.label, locale) || f.key}>{(id) => (f.type === 'richtext' ? <Textarea id={id} rows={5} value={val} onChange={(e) => set(e.target.value)} /> : f.type === 'select' ? <Select id={id} value={val} onChange={(e) => set(e.target.value)}><option value="" />{(f.options ?? []).map((o) => <option key={o}>{o}</option>)}</Select> : <Input id={id} value={val} onChange={(e) => set(e.target.value)} />)}</Field>;
                  })}
                  <div className="flex gap-2">
                    <Button size="sm" variant="secondary" onClick={() => setCol({ ...col, items: col.items.map((x, j) => (j === i ? { ...x, draft: !x.draft } : x)) })}>{it.draft ? T('Опубликовать', 'Publish') : T('В черновик', 'To draft')}</Button>
                    <Button size="sm" variant="danger" onClick={() => setCol({ ...col, items: col.items.filter((_, j) => j !== i) })}>{T('Удалить', 'Delete')}</Button>
                  </div>
                </div>
              </details>
            ))}
            <Button size="sm" onClick={() => setCol({ ...col, items: [{ id: `it_${Date.now().toString(36)}`, slug: `item-${col.items.length + 1}`, draft: true, publishedAt: new Date().toISOString(), data: { title: { [locale]: T('Новая запись', 'New item') } } }, ...col.items] })}>+ {T('Добавить запись', 'Add item')}</Button>
            {mode === 'pro' ? <SchemaEditor key={col.id} json={JSON.stringify(col.fields, null, 2)} onApply={(fields) => setCol({ ...col, fields })} /> : null}
          </div>
        ) : null}
      </Section>
      <FormsEditor />
      <Section title={T('Админка /admin', '/admin panel')}>
        <Gate feature="admin">
          <label className="mb-3 flex items-center gap-2 text-sm text-slate-200"><input type="checkbox" className="accent-indigo-500" checked={site.admin.enabled} onChange={(e) => update({ ...site, admin: { ...site.admin, enabled: e.target.checked } })} />{T('Включить /admin в экспорт PHP и Next.js', 'Include /admin in PHP and Next.js exports')}</label>
          <Field label={T('Пресет админки', 'Admin preset')}>{(id) => (
            <Select id={id} value={site.admin.preset} onChange={(e) => update({ ...site, admin: { ...site.admin, preset: e.target.value as AdminPreset } })}>
              <option value="landing">{T('Визитка / Лендинг — тексты, SEO, заявки', 'Landing — texts, SEO, leads')}</option>
              <option value="catalog">{T('Каталог / Магазин — товары, категории, цены, статусы заказов, CSV', 'Catalogue / Shop — products, categories, prices, order statuses, CSV')}</option>
              <option value="blog">{T('Блог / Контент — статьи, рубрики, черновики', 'Blog / Content — articles, categories, drafts')}</option>
            </Select>
          )}</Field>
          <Gate feature="admin.whiteLabel">
            <Field label={T('Название в админке (white-label)', 'Admin name (white-label)')} hint={T('Показывается клиенту в /admin вместо «Baddy site builder».', 'Shown to your client in /admin instead of “Baddy site builder”.')}>{(id) => <Input id={id} maxLength={60} value={site.admin.brand} placeholder="Acme CMS" onChange={(e) => update({ ...site, admin: { ...site.admin, brand: e.target.value } })} />}</Field>
          </Gate>
          <Field label={T('Хранить бэкапов', 'Backups to keep')}>{(id) => <Input id={id} type="number" min={1} max={200} value={site.admin.backupsKeep} onChange={(e) => update({ ...site, admin: { ...site.admin, backupsKeep: Math.max(1, Math.min(200, Number(e.target.value) || 20)) } })} />}</Field>
          <AdminSchemaButton />
        </Gate>
      </Section>
      <Section title={T('Интеграции и аналитика', 'Integrations & analytics')}>
        <Field label="Google Analytics 4" hint={T('Аналитика ставит cookie — добавьте уведомление и обновите политику.', 'Analytics sets cookies — add a notice and update the privacy policy.')}>{(id) => <ValidatedInput id={id} value={site.integrations.gaId} placeholder="G-XXXXXXX" pattern={/^(G-[A-Z0-9]{4,})?$/} upper onCommit={(v) => update({ ...getState().site!, integrations: { ...getState().site!.integrations, gaId: v } }, { guard: false })} />}</Field>
        <Field label="Google Tag Manager">{(id) => <ValidatedInput id={id} value={site.integrations.gtmId} placeholder="GTM-XXXXXX" pattern={/^(GTM-[A-Z0-9]{4,})?$/} upper onCommit={(v) => update({ ...getState().site!, integrations: { ...getState().site!.integrations, gtmId: v } }, { guard: false })} />}</Field>
        <Field label="Webhook (HTTPS)" hint={T('Telegram-бот настраивается в /admin → Интеграции (токен не попадает в экспорт).', 'Telegram bot is configured in /admin → Integrations (the token never enters the export).')}>{(id) => <ValidatedInput id={id} value={site.integrations.webhookUrl} placeholder="https://hooks.example.com/…" pattern={/^(https:\/\/\S+)?$/} onCommit={(v) => update({ ...getState().site!, integrations: { ...getState().site!.integrations, webhookUrl: v } }, { guard: false })} />}</Field>
      </Section>
    </div>
  );
}

const FIELD_TYPES = ['text', 'email', 'tel', 'date', 'textarea', 'select', 'checkbox'] as const;

/** Lead forms: create forms and add / edit / reorder / remove their fields (validated by the same schema the exports use). */
function FormsEditor() {
  const site = useApp((s) => s.site)!;
  const locale = useApp((s) => s.locale);
  const setForms = (forms: Site['forms']) => update({ ...getState().site!, forms });
  const L = (v: string) => Object.fromEntries(site.meta.locales.map((l) => [l, v]));
  const setForm = (i: number, patch: Partial<Site['forms'][number]>) => setForms(site.forms.map((f, j) => (j === i ? { ...f, ...patch } : f)));
  return (
    <Section title={T('Формы заявок', 'Lead forms')} actions={<Button size="sm" variant="secondary" onClick={() => {
      const taken = new Set(site.forms.map((f) => f.id));
      let id = 'form'; for (let n = 2; taken.has(id); n++) id = `form-${n}`;
      setForms([...site.forms, { id, endpoint: '', notifyEmail: '', submitLabel: L(T('Отправить', 'Send')), successMessage: L(T('Спасибо! Мы скоро ответим.', 'Thank you! We will reply soon.')), fields: [
        { name: 'name', type: 'text', label: L(T('Имя', 'Name')), required: true, maxLength: 120 },
        { name: 'email', type: 'email', label: L('Email'), required: true, maxLength: 200 },
        { name: 'message', type: 'textarea', label: L(T('Сообщение', 'Message')), required: false, maxLength: 4000 },
      ] }]);
    }}>+ {T('Форма', 'Form')}</Button>}>
      {site.forms.map((f, i) => (
        <details key={f.id} className="mb-3 rounded-lg border border-slate-800" open={site.forms.length === 1}>
          <summary className="cursor-pointer px-3 py-2 text-xs font-semibold text-slate-200">{f.id} · {f.fields.length} {T('полей', 'fields')}</summary>
          <div className="px-3 pb-3">
            <Field label={T('Текст кнопки', 'Button text')}>{(id) => <Input id={id} value={f.submitLabel[locale] ?? ''} onChange={(e) => setForm(i, { submitLabel: { ...f.submitLabel, [locale]: e.target.value } })} />}</Field>
            <Field label={T('Сообщение после отправки', 'Success message')}>{(id) => <Input id={id} value={f.successMessage[locale] ?? ''} onChange={(e) => setForm(i, { successMessage: { ...f.successMessage, [locale]: e.target.value } })} />}</Field>
            {f.fields.map((fl, k) => {
              const setField = (patch: Partial<typeof fl>) => setForm(i, { fields: f.fields.map((x, m) => (m === k ? { ...x, ...patch } : x)) });
              return (
                <fieldset key={k} className="mb-2 rounded-lg bg-slate-950/60 p-2 ring-1 ring-slate-800">
                  <legend className="px-1 text-[11px] text-slate-400">{T('Поле', 'Field')} {k + 1}</legend>
                  <div className="grid grid-cols-2 gap-2">
                    <Field label={T('Подпись', 'Label')}>{(id) => <Input id={id} value={fl.label[locale] ?? ''} onChange={(e) => setField({ label: { ...fl.label, [locale]: e.target.value } })} />}</Field>
                    <Field label={T('Тип', 'Type')}>{(id) => <Select id={id} value={fl.type} onChange={(e) => setField({ type: e.target.value as typeof fl.type, options: e.target.value === 'select' ? (fl.options?.length ? fl.options : ['Option 1', 'Option 2']) : undefined })}>{FIELD_TYPES.map((ty) => <option key={ty}>{ty}</option>)}</Select>}</Field>
                  </div>
                  <Field label={T('Имя в заявке (латиница)', 'Name in the lead (latin)')}>{(id) => <Input id={id} value={fl.name} onChange={(e) => { const v = e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ''); if (/^[a-z]/.test(v) && !f.fields.some((x, m) => m !== k && x.name === v)) setField({ name: v }); }} />}</Field>
                  {fl.type === 'select' ? <Field label={T('Варианты (по строке)', 'Options (one per line)')}>{(id) => <Textarea id={id} value={(fl.options ?? []).join('\n')} onChange={(e) => setField({ options: e.target.value.split('\n').map((o) => o.trim()).filter(Boolean).slice(0, 50) })} />}</Field> : null}
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="flex items-center gap-1 text-xs text-slate-300"><input type="checkbox" className="accent-indigo-500" checked={fl.required} onChange={(e) => setField({ required: e.target.checked })} />{T('Обязательное', 'Required')}</label>
                    <Button size="sm" variant="ghost" aria-label="Up" disabled={k === 0} onClick={() => { const n = [...f.fields]; [n[k - 1], n[k]] = [n[k]!, n[k - 1]!]; setForm(i, { fields: n }); }}>↑</Button>
                    <Button size="sm" variant="ghost" aria-label="Remove field" disabled={f.fields.length <= 1} onClick={() => setForm(i, { fields: f.fields.filter((_, m) => m !== k) })}>✕</Button>
                  </div>
                </fieldset>
              );
            })}
            <Button size="sm" variant="secondary" disabled={f.fields.length >= 20} onClick={() => { let name = 'field'; for (let n = 2; f.fields.some((x) => x.name === name); n++) name = `field_${n}`; setForm(i, { fields: [...f.fields, { name, type: 'text', label: L(T('Новое поле', 'New field')), required: false, maxLength: 500 }] }); }}>+ {T('Поле', 'Field')}</Button>
            <Field label={T('Endpoint для HTML-экспорта', 'Endpoint for HTML export')} hint={T('Пусто — форма откроет почту посетителя (mailto). PHP/Next сохраняют заявки сами.', 'Empty → visitor’s mail app (mailto). PHP/Next store leads themselves.')}>{(id) => <ValidatedInput id={id} value={f.endpoint} placeholder="https://formspree.io/f/…" pattern={/^(https:\/\/\S+)?$/} onCommit={(v) => setForm(i, { endpoint: v })} />}</Field>
            <Field label={T('Дублировать заявки на e-mail', 'Copy leads to e-mail')}>{(id) => <Input id={id} type="email" value={f.notifyEmail} onChange={(e) => setForm(i, { notifyEmail: e.target.value.trim() })} />}</Field>
            {site.forms.length > 1 ? <Button size="sm" variant="danger" onClick={() => setForms(site.forms.filter((_, j) => j !== i))}>{T('Удалить форму', 'Delete form')}</Button> : null}
          </div>
        </details>
      ))}
    </Section>
  );
}

/** Main menu: labels, destinations, order (beginner and pro). */
function NavigationEditor() {
  const site = useApp((s) => s.site)!;
  const locale = useApp((s) => s.locale);
  const setNav = (navigation: Site['navigation']) => update({ ...getState().site!, navigation });
  const pages = site.pages.map((p) => (p.slug ? `/${p.slug}` : '/'));
  return (
    <Section title={T('Меню сайта', 'Site menu')} actions={<Button size="sm" variant="secondary" onClick={() => setNav([...site.navigation, { label: Object.fromEntries(site.meta.locales.map((l) => [l, T('Ссылка', 'Link')])), href: '/' }])}>+</Button>}>
      {site.navigation.length === 0 ? <p className="text-xs text-slate-500">{T('Меню пустое — добавьте пункт.', 'The menu is empty — add an item.')}</p> : null}
      <ul className="space-y-2">
        {site.navigation.map((n, i) => (
          <li key={i} className="rounded-lg bg-slate-950/60 p-2 ring-1 ring-slate-800">
            <div className="grid grid-cols-2 gap-2">
              <Input aria-label={T('Текст пункта', 'Item label')} value={n.label[locale] ?? ''} onChange={(e) => setNav(site.navigation.map((x, j) => (j === i ? { ...x, label: { ...x.label, [locale]: e.target.value } } : x)))} />
              <Input aria-label={T('Адрес пункта', 'Item URL')} list="wb-nav-pages" value={n.href} onChange={(e) => setNav(site.navigation.map((x, j) => (j === i ? { ...x, href: e.target.value.trim() } : x)))} />
            </div>
            <div className="mt-1 flex gap-1">
              <Button size="sm" variant="ghost" aria-label="Up" disabled={i === 0} onClick={() => { const a = [...site.navigation]; [a[i - 1], a[i]] = [a[i]!, a[i - 1]!]; setNav(a); }}>↑</Button>
              <Button size="sm" variant="ghost" aria-label="Down" disabled={i === site.navigation.length - 1} onClick={() => { const a = [...site.navigation]; [a[i + 1], a[i]] = [a[i]!, a[i + 1]!]; setNav(a); }}>↓</Button>
              <Button size="sm" variant="ghost" aria-label="Remove" onClick={() => setNav(site.navigation.filter((_, j) => j !== i))}>✕</Button>
            </div>
          </li>
        ))}
      </ul>
      <datalist id="wb-nav-pages">{pages.map((p) => <option key={p} value={p} />)}</datalist>
    </Section>
  );
}

/** Text input that writes to site.json only when the value matches the schema pattern. */
function ValidatedInput({ id, value, placeholder, pattern, upper, onCommit }: { id: string; value: string; placeholder: string; pattern: RegExp; upper?: boolean; onCommit: (v: string) => void }) {
  const [draft, setDraft] = useState(value);
  const ok = pattern.test(draft);
  return (
    <>
      <Input id={id} value={draft} placeholder={placeholder} aria-invalid={!ok} onChange={(e) => { const v = upper ? e.target.value.toUpperCase().trim() : e.target.value.trim(); setDraft(v); if (pattern.test(v)) onCommit(v); }} />
      {!ok ? <p className="mt-1 text-[11px] text-amber-300">{T('Формат неверный — значение не сохранено', 'Invalid format — not saved')}</p> : null}
    </>
  );
}

function SchemaEditor({ json, onApply }: { json: string; onApply: (fields: Site['collections'][number]['fields']) => void }) {
  const [text, setText] = useState(json);
  const [err, setErr] = useState('');
  return (
    <Field label={T('Схема полей (JSON, Профи)', 'Field schema (JSON, Pro)')}>{(id) => (
      <>
        <Textarea id={id} rows={8} className="font-mono text-[11px]" value={text} onChange={(e) => setText(e.target.value)} />
        {err ? <p className="text-[11px] text-rose-300">{err}</p> : null}
        <Button size="sm" className="mt-2" onClick={async () => {
          const { CollectionField } = await import('../core');
          try { const r = CollectionField.array().min(1).safeParse(JSON.parse(text)); if (!r.success) { setErr(r.error.issues[0]?.message ?? 'invalid'); return; } onApply(r.data); setErr(''); } catch (e) { setErr((e as Error).message); }
        }}>{T('Применить схему', 'Apply schema')}</Button>
      </>
    )}</Field>
  );
}

function AdminSchemaButton() {
  const [busy, setBusy] = useState(false);
  return (
    <Gate feature="ai.advanced">
      <Button size="sm" variant="secondary" disabled={busy} onClick={async () => {
        setBusy(true);
        try {
          const site = getState().site!;
          const client = await openAi();
          if (!client) return;
          const cols = await generateAdminSchema(client, site, site.meta.name);
          const existing = new Set(site.collections.map((c) => c.id));
          const added = cols.filter((c) => !existing.has(c.id));
          if (!added.length) { toast(T('ИИ не предложил новых коллекций', 'The AI proposed no new collections')); return; }
          // Review first: what will be added, with its fields; nothing existing is changed.
          const list = added.map((c) => `${c.id} (${c.fields.map((f) => f.key).join(', ')})`).join('; ');
          if (!await workspaceDialog(T(`ИИ предлагает добавить коллекции: ${list}. Существующие не меняются. Добавить?`, `The AI proposes these collections: ${list}. Existing ones are not changed. Add them?`))) return;
          const cur = getState().site!;
          const fresh = added.filter((c) => !cur.collections.some((x) => x.id === c.id));
          update({ ...cur, collections: [...cur.collections, ...fresh] });
          toast(T(`Добавлено коллекций: ${fresh.length}. Отменить — ↶`, `Collections added: ${fresh.length}. Undo with ↶`));
        } catch (e) { toast(e instanceof AiError ? pick(lng(), e.hint('ru'), e.hint('en')) : (e as Error).message); } finally { setBusy(false); }
      }}>✨ {busy ? '…' : T('Схема разделов админки (ИИ)', 'Admin sections schema (AI)')}</Button>
    </Gate>
  );
}

// ------------------------------------------------------------------ AI assistant

export function AiPanel() {
  const ai = useApp((s) => s.ai);
  const cloud = AI_CLOUD_PRESETS.find((p) => aiHost(p.baseUrl) === aiHost(ai.baseUrl));
  const keyElsewhere = !!ai.apiKey && !!ai.keyHost && ai.keyHost !== aiHost(ai.baseUrl);
  const site = useApp((s) => s.site)!;
  const sectionId = useApp((s) => s.sectionId);
  const locale = useApp((s) => s.locale);
  const [status, setStatus] = useState<{ ok: boolean; text: string; models?: string[] } | null>(null);
  const [busy, setBusy] = useState('');
  const [instruction, setInstruction] = useState('');
  const [target, setTarget] = useState('de');
  const [abort, setAbort] = useState<AbortController | null>(null);
  // "check" only lists models (no site texts); every other action asks first when the server is not local.
  const run = async (name: string, fn: (client: AiClient, signal: AbortSignal) => Promise<void>) => {
    const client = name === 'check' ? new AiClient(getState().ai, getState().platform!.http) : await openAi();
    if (!client) return;
    const ctrl = new AbortController();
    setAbort(ctrl); setBusy(name); setStatus(null);
    try { await fn(client, ctrl.signal); } catch (e) { setStatus({ ok: false, text: e instanceof AiError ? `${pick(lng(), e.hint('ru'), e.hint('en'))} (${e.message.slice(0, 120)})` : (e as Error).message }); } finally { setBusy(''); setAbort(null); }
  };
  const section = sectionId ? findSection(site, sectionId)?.section : undefined;
  return (
    <div>
      {abort ? <div className="sticky top-0 z-10 mb-3 flex items-center justify-between gap-2 rounded-lg bg-slate-800 px-3 py-2 text-xs text-slate-200" role="status"><span>{T('ИИ работает…', 'AI is working…')}{status?.ok ? ` ${status.text}` : ''}</span><Button size="sm" variant="secondary" data-ai-cancel onClick={() => abort.abort()}>{T('Отменить', 'Cancel')}</Button></div> : null}
      <Section title={T('ИИ-сервер: локальный или облачный', 'AI server: local or cloud')}>
        <div className="mb-3 flex flex-wrap gap-2">{AI_PRESETS.map((p) => <Button key={p.id} size="sm" variant="secondary" onClick={() => void saveSettings({ ai: { ...ai, baseUrl: p.baseUrl } })}>{p.label}</Button>)}</div>
        <p className="mb-1 text-xs text-slate-400">{T('Облачный сервис со своим ключом:', 'Cloud service with your own key:')}</p>
        <div className="mb-2 flex flex-wrap gap-2" data-ai-cloud>{AI_CLOUD_PRESETS.map((p) => <Button key={p.id} size="sm" variant="secondary" data-ai-preset={p.id} onClick={() => void saveSettings({ ai: { ...ai, baseUrl: p.baseUrl, model: '' } })}>{p.label}</Button>)}</div>
        {cloud ? <p className="mb-3 text-xs text-slate-400" data-ai-cloud-note>{T('Ключ получите в кабинете сервиса', 'Get a key in the service console')}: <a className="text-indigo-300 underline" href={cloud.keys} target="_blank" rel="noreferrer noopener">{new URL(cloud.keys).host}</a>. {T('Оплата — по тарифу сервиса, напрямую ему. В браузере облачный ИИ работает, только если сервис разрешает запросы с сайтов (CORS); в приложении Baddyy для компьютера и телефона такого ограничения нет.', 'You pay the service directly at its rates. In a browser a cloud AI works only if the service allows requests from web pages (CORS); the Baddyy desktop and mobile apps have no such limit.')}</p> : null}
        <Field label={T('Адрес (OpenAI-совместимый)', 'Address (OpenAI-compatible)')} hint={T('Телефон: укажите IP компьютера в Wi-Fi, например http://192.168.1.10:11434/v1', 'Phone: use the PC’s Wi-Fi IP, e.g. http://192.168.1.10:11434/v1')}>{(id) => <Input id={id} value={ai.baseUrl} onChange={(e) => void saveSettings({ ai: { ...ai, baseUrl: e.target.value } })} />}</Field>
        {!isLocalAiHost(ai.baseUrl) ? <p className="mb-3 rounded-lg bg-amber-500/10 px-3 py-2 text-xs text-amber-200" role="alert">{T('Этот адрес не локальный: тексты вашего сайта будут отправляться на сторонний сервер. Убедитесь, что доверяете ему и что это допускают его условия.', 'This address is not local: your site texts will be sent to a third-party server. Make sure you trust it and its terms allow this.')}</p> : null}
        <Field label={T('API-ключ (если нужен)', 'API key (if required)')} hint={T('Хранится только на этом устройстве: не попадает в проект, экспорт и файл переноса.', 'Kept on this device only: never in the project, exports or transfer files.')}>{(id) => <Input id={id} type="password" autoComplete="off" value={keyElsewhere ? '' : ai.apiKey ?? ''} onChange={(e) => void saveSettings({ ai: { ...ai, apiKey: e.target.value, keyHost: aiHost(ai.baseUrl) || undefined } })} />}</Field>
        {keyElsewhere ? <p className="mb-3 rounded-lg bg-amber-500/10 px-3 py-2 text-xs text-amber-200" role="alert" data-ai-key-host>{T(`Сохранённый ключ введён для ${ai.keyHost} и на этот адрес не отправляется. Введите ключ для этого сервиса.`, `The saved key was entered for ${ai.keyHost} and is not sent to this address. Enter a key for this service.`)}</p> : null}
        {ai.apiKey || ai.consentedHost ? <Button size="sm" variant="secondary" className="mb-3" data-ai-forget onClick={() => void forgetAiKey().then(() => toast(T('Ключ и разрешения на отправку удалены с устройства', 'Key and send permissions removed from this device')))}>{T('Забыть ключ', 'Forget key')}</Button> : null}
        <Button size="sm" disabled={!!busy} onClick={() => run('check', async (client) => { const r = await client.check(); setStatus({ ok: true, text: `${r.server} · ${r.models.length} ${T('моделей', 'models')} · ${r.latencyMs} ms`, models: r.models }); if (!ai.model && r.models[0]) void saveSettings({ ai: { ...ai, model: r.models[0] } }); })}>{busy === 'check' ? '…' : T('Проверить подключение', 'Check connection')}</Button>
        {status ? <p className={cls('mt-3 rounded-lg px-3 py-2 text-xs', status.ok ? 'bg-emerald-500/10 text-emerald-200' : 'bg-rose-500/10 text-rose-200')} role="status">{status.ok ? '● ' : '○ '}{status.text}</p> : null}
        <Field label={T('Модель', 'Model')}>{(id) => (status?.models?.length ? <Select id={id} value={ai.model} onChange={(e) => void saveSettings({ ai: { ...ai, model: e.target.value } })}>{status.models.map((m) => <option key={m}>{m}</option>)}</Select> : <Input id={id} value={ai.model} placeholder="llama3.1:8b" onChange={(e) => void saveSettings({ ai: { ...ai, model: e.target.value } })} />)}</Field>
      </Section>
      <Section title={T('Тексты секции', 'Section texts')}>
        <Gate feature="ai.basic">
          {section ? (
            <>
              <Field label={T('Задание (необязательно)', 'Instruction (optional)')}>{(id) => <Textarea id={id} value={instruction} onChange={(e) => setInstruction(e.target.value)} placeholder={T('Короче, деловой тон, упор на сроки…', 'Shorter, business tone, focus on lead times…')} />}</Field>
              <Button size="sm" disabled={!!busy} onClick={() => run('texts', async (client, signal) => { const origin = getState().site!; openAiReview({ title: T('Новые тексты секции — проверьте', 'New section texts — review'), origin, proposal: await proposeSectionTexts(client, origin, section, locale, instruction, signal) }); })}>✨ {busy === 'texts' ? '…' : T('Переписать тексты', 'Rewrite texts')}</Button>
            </>
          ) : <p className="text-xs text-slate-500">{T('Выберите секцию на холсте.', 'Select a section on the canvas.')}</p>}
          <Button size="sm" variant="secondary" className="mt-2" disabled={!!busy} onClick={() => run('alt', async (client, signal) => { const origin = getState().site!; openAiReview({ title: T('Alt-описания от ИИ — проверьте', 'Alt texts from AI — review'), origin, proposal: await proposeAltTexts(client, origin, locale, signal) }); })}>✨ {busy === 'alt' ? '…' : T('Заполнить alt у всех изображений', 'Fill alt texts for all images')}</Button>
        </Gate>
      </Section>
      <Section title={T('Перевод всего сайта', 'Translate the whole site')}>
        <Gate feature="ai.advanced">
          <Field label={T('Язык', 'Language')}>{(id) => <Select id={id} value={target} onChange={(e) => setTarget(e.target.value)}>{['en', 'ru', 'de', 'fr', 'es', 'it', 'pt', 'tr', 'id', 'zh', 'ar', 'uk', 'kk', 'hy', 'ja', 'ko'].filter((l) => l !== site.meta.defaultLocale).map((l) => <option key={l} value={l}>{langName(l)}</option>)}</Select>}</Field>
          <Button size="sm" disabled={!!busy} onClick={async () => {
            const st = getState();
            if (!site.meta.locales.includes(target) && site.meta.locales.length >= st.ent.limits.locales) { openPaywall(); return; }
            // Cost before the start: how many texts, requests and characters this translation sends.
            const plan = translationPlan(st.site!, site.meta.defaultLocale);
            if (plan.requests > MAX_TRANSLATION_REQUESTS) { setStatus({ ok: false, text: T(`Слишком большой перевод: ${plan.requests} запросов (не больше ${MAX_TRANSLATION_REQUESTS}).`, `Translation too large: ${plan.requests} requests (at most ${MAX_TRANSLATION_REQUESTS}).`) }); return; }
            if (!await workspaceDialog(T(`Перевод отправит ${plan.texts} текстов (~${plan.chars} символов) за ${plan.requests} запросов к ИИ. Начать?`, `The translation sends ${plan.texts} texts (~${plan.chars} characters) in ${plan.requests} AI requests. Start?`))) return;
            await run('translate', async (client, signal) => {
            const origin = getState().site!;
            const proposal = await proposeTranslation(client, origin, site.meta.defaultLocale, target, { signal, onProgress: (d, n) => setStatus({ ok: true, text: `${d}/${n}` }) });
            openAiReview({ title: T(`Перевод на ${langName(target)} — проверьте`, `Translation into ${langName(target)} — review`), origin, proposal, onApplied: () => setLocale(target) });
            });
          }}>✨ {busy === 'translate' ? '…' : T('Перевести', 'Translate')}</Button>
        </Gate>
      </Section>
    </div>
  );
}

// ------------------------------------------------------------------ QA

export function QaPanel() {
  const site = useApp((s) => s.site)!;
  const lang = useApp((s) => s.lang);
  const [kind, setKind] = useState<ExportTarget>('html');
  const [report, setReport] = useState<Report | null>(null);
  const [cycle, setCycle] = useState<CycleResult | null>(null);
  const [visual, setVisual] = useState<{ pageId: string; width: number; overflow: boolean }[] | null>(null);
  const [busy, setBusy] = useState('');
  const opts = () => auditOptionsFor(getState().site!, getState().ent, kind);
  const issues = (cycle?.final ?? report)?.issues ?? [];
  return (
    <div>
      <Section title={T('QA-аудит по правилам Google', 'Google-rules QA audit')}>
        <Field label={T('Проверять экспорт', 'Audit export')}>{(id) => <Select id={id} value={kind} onChange={(e) => setKind(e.target.value as ExportTarget)}><option value="html">HTML</option><option value="php">PHP</option><option value="next">Next.js</option></Select>}</Field>
        <div className="flex flex-wrap gap-2">
          <Button size="sm" disabled={!!busy} onClick={() => { setBusy('a'); setTimeout(() => { setCycle(null); setReport(audit(getState().site!, kind, opts())); setBusy(''); }, 10); }}>{busy === 'a' ? '…' : T('Проверить', 'Run audit')}</Button>
          <Button size="sm" variant="secondary" disabled={!!busy} onClick={() => {
            if (!requireFeature('qa.autofix')) return;
            setBusy('f');
            setTimeout(() => {
              const r = runQaCycle(getState().site!, kind, opts());
              if (r.site !== getState().site) update(r.site, { guard: false });
              setCycle(r); setReport(null); setBusy('');
            }, 10);
          }}>{busy === 'f' ? '…' : T('Auto-Fix + перепроверка', 'Auto-Fix + re-check')}</Button>
          <Button size="sm" variant="ghost" disabled={!!busy} onClick={async () => { setBusy('v'); setVisual(await responsiveCheck(getState().site!.pages.map((p) => p.id))); setBusy(''); }}>{busy === 'v' ? '…' : T('Адаптив 360/768/1280', 'Responsive 360/768/1280')}</Button>
        </div>
        {!getState().ent.can('qa.autofix') ? <p className="mt-2 text-[11px] text-slate-500">Auto-Fix: {loc(lang, FEATURE_LABELS['qa.autofix'])} — Pro</p> : null}
      </Section>
      {cycle ? (
        <Section title={T('Цикл перепроверки', 'Re-check cycle')}>
          <p className="mb-2 text-sm"><Badge tone={cycle.status === 'ready' ? 'green' : 'amber'}>{cycle.status === 'ready' ? T('Готово: 0 ошибок', 'Ready: 0 errors') : cycle.status === 'needs_input' ? T('Нужны ваши данные', 'Needs your input') : cycle.status}</Badge></p>
          <ol className="space-y-1 text-xs text-slate-300">{cycle.rounds.map((r) => <li key={r.n}>#{r.n}: {r.errors} {T('ошибок', 'errors')}, {r.warnings} {T('предупреждений', 'warnings')}, score {r.score}{r.fixed.length ? ` → ${T('исправлено', 'fixed')}: ${r.fixed.join(', ')}` : ''}</li>)}</ol>
          {cycle.needsInput.some((i) => i.fix === 'input:domain') ? <DomainPrompt /> : null}
          {cycle.needsInput.some((i) => i.fix === 'input:withdrawn') && findWithdrawn(getState().site!).length ? <WithdrawnNotice hits={findWithdrawn(getState().site!)} /> : null}
        </Section>
      ) : null}
      {report || cycle ? (
        <Section title={`${T('Замечания', 'Findings')} · score ${(cycle?.final ?? report)!.score}`}>
          {issues.length === 0 ? <p className="text-sm text-emerald-300">✓ {T('Ошибок и предупреждений нет', 'No errors or warnings')}</p> : null}
          <ul className="space-y-2">{issues.slice(0, 80).map((i, n) => (
            <li key={n} className="rounded-lg bg-slate-950/60 p-2 text-xs ring-1 ring-slate-800">
              <div className="flex items-center gap-2"><Badge tone={i.severity === 'error' ? 'red' : i.severity === 'warning' ? 'amber' : 'slate'}>{i.severity}</Badge><span className="text-slate-500">{i.category}</span>{i.fix && !i.fix.startsWith('input:') ? <Badge tone="indigo">auto-fix</Badge> : null}</div>
              <p className="mt-1 text-slate-200">{loc(lang, i.message)}</p>
              <p className="text-[10px] text-slate-500">{i.file}</p>
            </li>
          ))}</ul>
          {report && report.issues.some((i) => i.fix && !i.fix.startsWith('input:')) ? <Button size="sm" className="mt-3" onClick={() => { if (!requireFeature('qa.autofix')) return; const r = autoFix(getState().site!, report.issues); update(r.site, { guard: false }); setReport(audit(getState().site!, kind, opts())); toast(`${T('Исправлено', 'Fixed')}: ${r.applied.join(', ') || '—'}`); }}>{T('Исправить автоматически', 'Fix automatically')}</Button> : null}
        </Section>
      ) : null}
      {visual ? (
        <Section title={T('Визуальная проверка адаптива', 'Visual responsive check')}>
          {visual.filter((v) => v.overflow).length === 0 ? <p className="text-sm text-emerald-300">✓ {T('Нет горизонтальной прокрутки ни на одном экране', 'No horizontal scrolling at any width')}</p> : visual.filter((v) => v.overflow).map((v, i) => <p key={i} className="text-xs text-rose-300">✗ /{site.pages.find((p) => p.id === v.pageId)?.slug} @ {v.width}px — {T('горизонтальный скролл', 'horizontal overflow')}</p>)}
        </Section>
      ) : null}
    </div>
  );
}

function DomainPrompt() {
  const [v, setV] = useState('');
  return (
    <div className="mt-3 rounded-lg bg-amber-500/10 p-3">
      <Field label={T('Домен сайта для canonical, sitemap и hreflang', 'Site domain for canonical, sitemap and hreflang')}>{(id) => <Input id={id} value={v} placeholder="www.example.com" onChange={(e) => setV(e.target.value)} />}</Field>
      <Button size="sm" onClick={() => { const c = checkDomain(v); if (!c.ok) { toast(T('Некорректный домен', 'Invalid domain')); return; } const s = getState().site!; update({ ...s, meta: { ...s.meta, baseUrl: `https://${c.domain}` } }, { guard: false }); toast(T('Домен сохранён — запустите перепроверку', 'Domain saved — run the re-check')); }}>{T('Сохранить домен', 'Save domain')}</Button>
    </div>
  );
}

// ------------------------------------------------------------------ Export

/**
 * Withdrawn catalogue material (old templates with a real company's facts or real brand names): why
 * export is blocked, where the material is, and two ways on — edit it in place or replace it with
 * neutral text in one undoable step. Nothing else in the project is touched.
 */
export function WithdrawnNotice({ hits }: { hits: WithdrawnHit[] }) {
  const [all, setAll] = useState(false);
  const reasons = [...new Map(hits.map((h) => [h.rule, h.reason])).values()];
  const shown = all ? hits : hits.slice(0, 6);
  return (
    <div role="alert" aria-label={T('Экспорт ограничен', 'Export restricted')} className="mb-3 rounded-xl bg-red-500/10 p-3 ring-1 ring-red-500/40">
      <p className="text-sm font-semibold text-red-200">{T('Экспорт ограничен: в проекте остались материалы снятого шаблона', 'Export restricted: the project still holds withdrawn template material')}</p>
      {reasons.map((r) => <p key={r.en} className="mt-1 text-xs text-slate-300">{T(r.ru, r.en)}</p>)}
      <p className="mt-2 text-xs text-slate-400">{T(`Где (${hits.length}):`, `Where (${hits.length}):`)}</p>
      <ul className="mt-1 space-y-1 text-xs">
        {shown.map((h, i) => (
          <li key={i} className="flex flex-wrap items-center gap-2">
            <span className="rounded bg-slate-950/60 px-1.5 py-0.5 text-red-200">{h.match}</span>
            <span className="min-w-0 break-words text-slate-400">{h.where}</span>
            {h.pageId ? <button type="button" className="text-indigo-300 underline" onClick={() => { setPage(h.pageId!); if (h.sectionId) select(h.sectionId); }}>{T('Перейти', 'Go to')}</button> : null}
          </li>
        ))}
      </ul>
      {hits.length > 6 && !all ? <button type="button" className="mt-1 text-xs text-indigo-300 underline" onClick={() => setAll(true)}>{T(`Показать все (${hits.length})`, `Show all (${hits.length})`)}</button> : null}
      <div className="mt-3 flex flex-wrap gap-2">
        <Button size="sm" onClick={() => { update(replaceWithdrawn(getState().site!), { guard: false }); toast(T('Заменено нейтральным текстом — проверьте и впишите свои данные. Отмена: Ctrl+Z', 'Replaced with neutral text — review it and add your own details. Undo: Ctrl+Z')); }}>{T('Заменить нейтральным текстом', 'Replace with neutral text')}</Button>
      </div>
      <p className="mt-2 text-[11px] text-slate-500">{T('Меняются только перечисленные места (и цвета темы, если они совпадают со снятой палитрой). Остальные тексты, страницы, изображения и формы остаются как есть. После замены экспорт снова доступен.', 'Only the places listed change (and the theme colours if they match the withdrawn palette). Other texts, pages, images and forms stay as they are. Export is available again after the replacement.')}</p>
    </div>
  );
}

export function ExportPanel() {
  const site = useApp((s) => s.site)!;
  const lang = useApp((s) => s.lang);
  const ent = useApp((s) => s.ent);
  const platform = useApp((s) => s.platform)!;
  const [busy, setBusy] = useState<ExportTarget | 'project' | 'standalone' | 'netlify' | 'netlify-stage' | 'netlify-promote' | null>(null);
  const [secrets, setSecrets] = useState<{ label: string; value: string }[]>([]);
  const [lastQa, setLastQa] = useState<Report | null>(null);
  const targets: { id: ExportTarget; feature: 'export.html' | 'export.php' | 'export.next'; title: string; desc: string }[] = [
    { id: 'html', feature: 'export.html', title: 'HTML5 + Tailwind + JS', desc: T('Любой статический хостинг, без сборки и CDN.', 'Any static hosting, no build step, no CDN.') },
    { id: 'php', feature: 'export.php', title: 'HTML + PHP / SQLite', desc: T('Классический хостинг: формы, заявки, /admin.', 'Classic hosting: forms, leads, /admin.') },
    { id: 'next', feature: 'export.next', title: 'Next.js (App Router + TS)', desc: T('Роутинг, Metadata API, /admin, Docker.', 'Routing, Metadata API, /admin, Docker.') },
  ];
  // Lead contract v1: some template packs have no Next.js renderer (e.g. CRUMB & FIELD) — the format is honestly off.
  const supported = templateExports(templateById(site.meta.templateId) ?? {});
  const withdrawn = findWithdrawn(site);
  // Export Doctor: honest, site-specific warnings per format before the download (one render pass for all formats).
  const doctor = useMemo(() => {
    const facts = formFacts(site);
    const out = {} as Record<ExportTarget, DoctorItem[]>;
    for (const t of ['html', 'php', 'next'] as const) out[t] = sortDoctor(exportDoctor(site, t, auditOptionsFor(site, ent, t), facts));
    return out;
  }, [site, ent]);
  /** The export check shared by the ZIP download and the one-click publish: plan, Export Doctor, QA, archive validation. */
  async function checkedExport(id: ExportTarget, update: boolean, publish: boolean) {
    const saved = await captureSavedExport();
    let opts;
    try { opts = exportOptionsFor(saved.site, getState().ent, id); } catch (e) {
      if (e instanceof LimitError) { openPaywall(); toast(T(`Тариф позволяет языков: ${e.limit}. Удалите лишние языки или смените тариф.`, `Your plan allows ${e.limit} languages. Remove some or upgrade.`)); return null; }
      if (e instanceof FeatureLockedError) { openPaywall(e.feature); return null; }
      throw e;
    }
    const qa = audit(saved.site, id, opts);
    setLastQa(qa);
    const critical = exportDoctor(saved.site, id, opts).filter((d) => d.level === 'critical');
    const qaReason = qa.errors > 0 ? [T(`QA нашёл ошибок: ${qa.errors} (рекомендуем сначала «Проверка» → Auto-Fix).`, `QA found ${qa.errors} errors (we recommend QA → Auto-Fix first).`)] : [];
    if (publish && critical.length) {
      // A live site must not mislead visitors: critical Export Doctor items block the one-click publish (the ZIP download only asks).
      await workspaceDialog(`${critical.map((d) => T(d.ru, d.en)).join(' ')} ${T('Исправьте это перед публикацией.', 'Fix this before publishing.')}`, { notice: true });
      return null;
    }
    // One confirmation for everything that would make the published site mislead or fail (Export Doctor + QA).
    const reasons = [...critical.map((d) => T(d.ru, d.en)), ...qaReason];
    if (reasons.length && !await workspaceDialog(`${reasons.join(' ')} ${publish ? T('Опубликовать всё равно?', 'Publish anyway?') : T('Экспортировать всё равно?', 'Export anyway?')}`)) return null;
    const z = exportZip(saved.site, id, opts, { language: lang, qaErrors: qa.errors, update });
    await verifyProjectExport(z.zip, { target: id, update });
    await saved.verify();
    return { saved, z };
  }
  async function run(id: ExportTarget, feature: 'export.html' | 'export.php' | 'export.next', update = false) {
    if (withdrawn.length) { toast(T('Сначала замените материалы снятого шаблона (см. выше)', 'Replace the withdrawn template material first (see above)')); return; }
    if (!supported.includes(id)) { toast(T('Этот шаблон не поддерживает этот формат экспорта — выберите PHP или HTML.', 'This template does not support this export format — choose PHP or HTML.')); return; }
    if (busy || !requireFeature(feature)) return;
    setBusy(id);
    try {
      const checked = await checkedExport(id, update, false);
      if (!checked) return;
      const { saved, z } = checked;
      const r = await platform.saveFile(z.fileName, z.zip, 'application/zip');
      setSecrets(z.secrets);
      if (r.how !== 'cancelled' && getState().site === saved.site) await snapshotNow(`export-${id}`);
      toast(r.how === 'cancelled' ? T('Отменено', 'Cancelled') : r.how === 'share' ? T('ZIP передан в окно «Поделиться»', 'ZIP handed to the share sheet') : r.how === 'file' ? `${T('Сохранено', 'Saved')}: ${r.path}` : T('ZIP скачан', 'ZIP downloaded'));
    } catch (e) { toast((e as Error).message); } finally { setBusy(null); }
  }
  // Stage 4.2: one-click static publish of the checked HTML export to the user's own Netlify account.
  const [netlifySite, setNetlifySite] = useState<NetlifySite | null>(null);
  const [netlifyToken, setNetlifyToken] = useState(''); // memory only: never stored, cleared after a successful publish
  const [netlifyState, setNetlifyState] = useState<NetlifyState | 'error' | null>(null);
  const [netlifyMessage, setNetlifyMessage] = useState('');
  // Stage 7.3: draft (staging) deploy → review → promote; the version replaced is remembered for a one-click rollback.
  const [stageMemo, setStageMemo] = useState<NetlifyStageMemo | null>(null);
  const rememberStage = (projectId: string, memo: NetlifyStageMemo | null) => {
    if (getState().site?.id === projectId) setStageMemo(memo);
    return (memo ? platform.storage.set(NETLIFY_STAGE_KEY(projectId), JSON.stringify(memo)) : platform.storage.remove(NETLIFY_STAGE_KEY(projectId))).then(() => true, () => false);
  };
  const netlifyFail = (e: unknown) => {
    setNetlifyState('error');
    setNetlifyMessage(e instanceof Error && e.name === 'NetlifyError' ? pick(lang, netlifyErrorText(e, true), netlifyErrorText(e, false)) : (e as Error).message);
  };
  useEffect(() => {
    let live = true;
    void platform.storage.get(NETLIFY_KEY(site.id)).then((raw) => { if (live) setNetlifySite(parseNetlifySite(raw)); }, () => undefined);
    void platform.storage.get(NETLIFY_STAGE_KEY(site.id)).then((raw) => { if (live) setStageMemo(parseStageMemo(raw)); }, () => undefined);
    return () => { live = false; };
  }, [platform, site.id]);
  async function publishNetlify() {
    if (withdrawn.length) { toast(T('Сначала замените материалы снятого шаблона (см. выше)', 'Replace the withdrawn template material first (see above)')); return; }
    if (busy || !netlifyToken.trim() || !requireFeature('export.html')) return;
    setBusy('netlify');
    setNetlifyMessage('');
    setNetlifyState(null);
    try {
      const checked = await checkedExport('html', false, true);
      if (!checked) return;
      const { saved, z } = checked;
      const projectId = saved.site.id;
      const result = await netlifyPublish(netlifyDeployZip(z.files), netlifyToken, { http: platform.http, siteId: netlifySite?.siteId, onState: setNetlifyState });
      const remembered: NetlifySite = { siteId: result.siteId, url: result.url, adminUrl: result.adminUrl };
      // The site is live from here on: a failure to remember its link must not be reported as a failed publish.
      const linked = await platform.storage.set(NETLIFY_KEY(projectId), JSON.stringify(remembered)).then(() => true, () => false);
      if (getState().site?.id === projectId) setNetlifySite(remembered);
      await rememberStage(projectId, null); // a direct publish replaces both the draft and the rollback point
      setNetlifyToken('');
      if (getState().site === saved.site) await snapshotNow('publish-netlify');
      setNetlifyMessage(`${T('Сайт опубликован', 'Site published')}: ${result.url}${linked ? '' : T(' (ссылку на сайт не удалось запомнить на этом устройстве — следующая публикация создаст новый сайт)', ' (the site link could not be remembered on this device — the next publish creates a new site)')}`);
    } catch (e) { netlifyFail(e); } finally { setBusy(null); }
  }
  async function stageNetlify() {
    if (withdrawn.length) { toast(T('Сначала замените материалы снятого шаблона (см. выше)', 'Replace the withdrawn template material first (see above)')); return; }
    if (busy || !netlifyToken.trim() || !requireFeature('export.html')) return;
    setBusy('netlify-stage');
    setNetlifyMessage('');
    setNetlifyState(null);
    try {
      const checked = await checkedExport('html', false, true);
      if (!checked) return;
      const projectId = checked.saved.site.id;
      const draft = await netlifyStage(checked.z.files, netlifyToken, { http: platform.http, siteId: netlifySite?.siteId, onState: setNetlifyState });
      const remembered: NetlifySite = { siteId: draft.siteId, url: draft.url, adminUrl: draft.adminUrl };
      const linked = await platform.storage.set(NETLIFY_KEY(projectId), JSON.stringify(remembered)).then(() => true, () => false);
      if (getState().site?.id === projectId) setNetlifySite(remembered);
      const memo: NetlifyStageMemo = { siteId: draft.siteId, draft: { deployId: draft.deployId, previewUrl: draft.previewUrl, at: Date.now() }, previous: stageMemo?.siteId === draft.siteId ? stageMemo.previous : undefined };
      const kept = await rememberStage(projectId, memo) && linked;
      // The token stays in memory (never stored) so the reviewed draft can be published without pasting it again.
      setNetlifyState(null); // the status line must not offer “Open the site”: the live site did not change
      setNetlifyMessage(`${T('Черновик готов — живой сайт не изменился. Проверьте черновик и опубликуйте его.', 'Draft ready — the live site is unchanged. Check the draft, then publish it.')}${kept ? '' : T(' (черновик не удалось запомнить на этом устройстве)', ' (the draft could not be remembered on this device)')}`);
    } catch (e) { netlifyFail(e); } finally { setBusy(null); }
  }
  /** Promote the reviewed draft, or roll back to the version it replaced: both make an existing deploy live. */
  async function promoteNetlify(rollback: boolean) {
    const memo = stageMemo;
    const target = rollback ? memo?.previous : memo?.draft;
    if (busy || !memo || !target || !netlifyToken.trim()) return;
    setBusy('netlify-promote');
    setNetlifyMessage('');
    setNetlifyState(null);
    const projectId = site.id;
    try {
      const r = await netlifyPromote(netlifyToken, memo.siteId, target.deployId, { http: platform.http });
      const next: NetlifyStageMemo = { siteId: memo.siteId, ...(rollback && memo.draft ? { draft: memo.draft } : {}), ...(r.previousDeployId ? { previous: { deployId: r.previousDeployId, at: Date.now() } } : {}) };
      await rememberStage(projectId, next);
      setNetlifyToken('');
      setNetlifyState('ready');
      setNetlifyMessage(`${rollback ? T('Предыдущая версия снова опубликована', 'The previous version is live again') : T('Черновик опубликован', 'Draft published')}: ${r.site.url || netlifySite?.url || ''}`);
      if (!rollback && getState().site?.id === projectId) await snapshotNow('publish-netlify');
    } catch (e) { netlifyFail(e); } finally { setBusy(null); }
  }
  async function unlinkNetlify() {
    if (!await platform.storage.remove(NETLIFY_KEY(site.id)).then(() => true, () => false)) { toast(T('Не удалось отвязать сайт: хранилище браузера недоступно.', 'Could not unlink the site: browser storage is unavailable.')); return; }
    await rememberStage(site.id, null);
    setNetlifySite(null);
    setNetlifyState(null);
    setNetlifyMessage('');
  }
  const netlifyStateText: Record<NetlifyState, string> = {
    checking: T('Проверяем сайт Netlify…', 'Checking the Netlify site…'),
    'creating-site': T('Создаём сайт в вашем аккаунте Netlify…', 'Creating a site in your Netlify account…'),
    uploading: T('Загружаем проверенный архив…', 'Uploading the checked archive…'),
    processing: T('Netlify публикует сайт…', 'Netlify is publishing the site…'),
    ready: T('Готово', 'Done'),
  };
  async function saveStandaloneHTML() {
    if (busy || !requireFeature('export.html')) return;
    setBusy('standalone');
    try {
      const saved = await captureSavedExport();
      const options = exportOptionsFor(saved.site, getState().ent, 'html');
      const file = await prepareProjectHTMLFile(saved.site, lang, options.badge);
      await saved.verify();
      await platform.saveFile(file.name, file.bytes, 'text/html;charset=utf-8');
    } catch (e) { toast((e as Error).message); } finally { setBusy(null); }
  }
  async function saveProjectJSON(transfer = false) {
    if (busy) return;
    setBusy('project');
    try {
      const saved = await captureSavedExport();
      let file;
      if (transfer) {
        file = buildProjectTransfer(saved.site);
      } else {
        const { portableTransfer: _transfer, ...native } = saved.site;
        const json = serializeSite(native);
        checkSiteJSON(json);
        file = { name: `${saved.site.meta.name.replace(/[^\w.-]+/g, '-')}.site.json`, bytes: new TextEncoder().encode(json) };
      }
      await saved.verify();
      await platform.saveFile(file.name, file.bytes, 'application/json');
    } catch (e) { toast((e as Error).message); } finally { setBusy(null); }
  }
  return (
    <div>
      <Section title={T('Мульти-экспорт в ZIP', 'Multi-export to ZIP')}>
        {withdrawn.length ? <WithdrawnNotice hits={withdrawn} /> : null}
        <div className="space-y-3">
          {targets.map((x) => { const passport = passportCopy(x.id, lang); return (
            <div key={x.id} className="rounded-xl bg-slate-950/60 p-3 ring-1 ring-slate-800">
              <div className="flex items-center justify-between gap-2"><p className="text-sm font-semibold text-white">{x.title}</p>{ent.can(x.feature) ? <Badge tone="green">✓</Badge> : <Badge tone="indigo">{x.id === 'next' ? 'Studio' : 'Pro'}</Badge>}</div>
              <p className="mt-1 text-xs text-slate-400">{x.desc}</p>
              {supported.includes(x.id) && doctor[x.id].length ? (
                <ul className="mt-2 space-y-1 text-xs" data-export-doctor={x.id} aria-label={T('Что важно знать перед экспортом', 'What to know before you export')}>
                  {doctor[x.id].map((d) => (
                    <li key={d.code} data-doctor={d.code} data-level={d.level} className={cls('rounded-lg px-2 py-1.5', d.level === 'critical' ? 'bg-rose-500/10 text-rose-200' : d.level === 'warn' ? 'bg-amber-500/10 text-amber-200' : 'text-slate-400')}>
                      <span className="sr-only">{d.level === 'critical' ? T('Важно: ', 'Important: ') : d.level === 'warn' ? T('Внимание: ', 'Note: ') : ''}</span>{lang === 'ru' ? d.ru : d.en}
                    </li>
                  ))}
                </ul>
              ) : null}
              {supported.includes(x.id) ? null : <p className="mt-1 text-xs text-amber-300">{T('Этот шаблон не поддерживает Next.js — используйте PHP или HTML.', 'This template does not support Next.js — use PHP or HTML.')}</p>}
              <Button size="sm" className="mt-2" disabled={!!busy || withdrawn.length > 0 || !supported.includes(x.id)} onClick={() => run(x.id, x.feature)}>{busy === x.id ? '…' : ent.can(x.feature) ? T('Экспортировать ZIP', 'Export ZIP') : `🔒 ${T('Открыть', 'Unlock')}`}</Button>
              {x.id === 'php' && ent.can(x.feature) ? <Button size="sm" variant="secondary" className="mt-2" disabled={!!busy || withdrawn.length > 0} onClick={() => run(x.id, x.feature, true)}>{T('ZIP для обновления PHP', 'PHP update ZIP')}</Button> : null}
              <details className="mt-2 text-xs text-slate-400">
                <summary>{T('Паспорт экспорта', 'Export passport')}</summary>
                <p>{passport.requirements}</p>
                <p>{passport.forms}</p>
                <p><code>export-report.json</code></p>
              </details>
            </div>
          ); })}
        </div>
        {!ent.can('branding.remove') ? <p className="mt-3 text-[11px] text-slate-500">{T('Бесплатный тариф добавляет пометку «Built with Baddy site builder». Pro и выше — без пометки.', 'The free plan adds a "Built with Baddy site builder" badge. Pro and above remove it.')}</p> : null}
        {site.admin.enabled && !ent.can('admin') ? <p className="mt-1 text-[11px] text-amber-300">{T('/admin включится в экспорт после перехода на Pro.', '/admin is included once you are on Pro.')}</p> : null}
      </Section>
      <Section title={T('Публикация в один клик — Netlify', 'One-click publish — Netlify')}>
        <div data-netlify-publish className="space-y-2 text-xs text-slate-300">
          <p>{T('Публикует проверенный HTML-экспорт (те же проверки, что перед скачиванием ZIP) на вашем собственном аккаунте Netlify. Сайт принадлежит вам; условия и лимиты — по тарифу Netlify.', 'Publishes the checked HTML export (the same checks as before a ZIP download) to your own Netlify account. The site is yours; Netlify’s plan terms and limits apply.')}</p>
          {netlifySite ? (
            <p data-netlify-site>{T('Сайт проекта', 'Project site')}: <a className="text-indigo-300 underline" href={netlifySite.url} target="_blank" rel="noopener noreferrer">{netlifySite.url}</a> — {T('публикация обновит этот сайт.', 'publishing updates this site.')} <button type="button" className="underline" disabled={!!busy} onClick={unlinkNetlify}>{T('Отвязать', 'Unlink')}</button></p>
          ) : null}
          <Field label={T('Токен доступа Netlify', 'Netlify access token')} hint={T('Создайте личный токен в Netlify (User settings → Applications → Personal access tokens), лучше со сроком действия. Токен нужен только для этой публикации: мы не сохраняем его и не передаём никому, кроме Netlify. Пароль от Netlify не нужен.', 'Create a personal access token in Netlify (User settings → Applications → Personal access tokens), preferably with an expiry date. It is used only for this publish: we do not store it or send it anywhere but Netlify. Your Netlify password is never needed.')}>
            {(id) => <Input id={id} type="password" autoComplete="off" spellCheck={false} value={netlifyToken} onChange={(e) => setNetlifyToken(e.target.value)} placeholder="nfp_…" />}
          </Field>
          <p><a className="text-indigo-300 underline" href={NETLIFY_TOKEN_PAGE} target="_blank" rel="noopener noreferrer">{T('Открыть страницу токенов Netlify', 'Open the Netlify token page')}</a></p>
          <Button size="sm" disabled={!!busy || withdrawn.length > 0 || !supported.includes('html') || !netlifyToken.trim()} onClick={publishNetlify}>{busy === 'netlify' ? '…' : ent.can('export.html') ? (netlifySite ? T('Обновить сайт на Netlify', 'Update the site on Netlify') : T('Опубликовать на Netlify', 'Publish to Netlify')) : `🔒 ${T('Открыть', 'Unlock')}`}</Button>{' '}
          <Button size="sm" variant="secondary" data-netlify-stage disabled={!!busy || withdrawn.length > 0 || !supported.includes('html') || !netlifyToken.trim() || !ent.can('export.html')} onClick={stageNetlify}>{busy === 'netlify-stage' ? '…' : T('Сначала черновик', 'Draft first')}</Button>
          <p className="text-[11px] text-slate-500">{T('«Сначала черновик» загружает сайт по отдельному адресу для проверки; живой сайт не меняется, пока вы не опубликуете черновик.', '“Draft first” uploads the site to a separate address for review; the live site does not change until you publish the draft.')}</p>
          {stageMemo?.siteId && stageMemo.siteId === netlifySite?.siteId && (stageMemo.draft || stageMemo.previous) ? (
            <div data-netlify-staging className="space-y-1 rounded border border-slate-700 p-2">
              {stageMemo.draft ? <p data-netlify-draft>{T('Черновик', 'Draft')} ({new Date(stageMemo.draft.at).toLocaleString(lang)}): <a className="text-indigo-300 underline" href={stageMemo.draft.previewUrl} target="_blank" rel="noopener noreferrer">{T('Открыть черновик', 'Open the draft')}</a>{' '}
                <Button size="sm" data-netlify-promote disabled={!!busy || !netlifyToken.trim()} onClick={() => void promoteNetlify(false)}>{busy === 'netlify-promote' ? '…' : T('Опубликовать черновик', 'Publish the draft')}</Button></p> : null}
              {stageMemo.previous ? <p data-netlify-previous>{T('Версия до последней публикации черновика сохранена в Netlify.', 'The version before the last draft publish is kept in Netlify.')}{' '}
                <Button size="sm" variant="secondary" data-netlify-rollback disabled={!!busy || !netlifyToken.trim()} onClick={() => void promoteNetlify(true)}>{T('Вернуть предыдущую версию', 'Restore the previous version')}</Button></p> : null}
              {!netlifyToken.trim() ? <p className="text-[11px] text-slate-500">{T('Для публикации и отката нужен токен (поле выше).', 'Publishing and rollback need the token (field above).')}</p> : null}
            </div>
          ) : null}
          <p role="status" aria-live="polite" data-netlify-status={netlifyState ?? ''} className={netlifyState === 'error' ? 'text-rose-300' : 'text-slate-300'}>
            {netlifyState && netlifyState !== 'error' && netlifyState !== 'ready' ? netlifyStateText[netlifyState] : netlifyMessage}
            {netlifyState === 'ready' && netlifySite ? <> — <a className="text-indigo-300 underline" href={netlifySite.url} target="_blank" rel="noopener noreferrer">{T('Открыть сайт', 'Open the site')}</a></> : null}
          </p>
          <p className="text-[11px] text-slate-500">{T('Cloudflare Pages: из браузера в один клик не поддерживается (API Cloudflare не принимает запросы со страниц сайтов). Скачайте HTML ZIP выше и загрузите его в панели Cloudflare: Workers & Pages → Create → Pages → Upload assets.', 'Cloudflare Pages: one click from the browser is not supported (the Cloudflare API does not accept requests from web pages). Download the HTML ZIP above and upload it in the Cloudflare dashboard: Workers & Pages → Create → Pages → Upload assets.')}</p>
        </div>
      </Section>
      {lastQa ? <Section title="QA"><p className="text-sm">{lastQa.ready ? <Badge tone="green">✓ 0 {T('ошибок', 'errors')}</Badge> : <Badge tone="amber">{lastQa.errors} {T('ошибок — откройте «Проверка»', 'errors — open QA')}</Badge>}</p></Section> : null}
      {secrets.length ? (
        <Section title={T('Секреты (показаны один раз)', 'Secrets (shown once)')}>
          {secrets.map((s) => <div key={s.label} className="mb-2"><p className="text-xs text-slate-400">{s.label}</p><div className="flex gap-2"><code className="flex-1 truncate rounded bg-slate-950 px-2 py-1.5 text-xs text-amber-200">{s.value}</code><Button size="sm" variant="secondary" onClick={() => copyText(s.value)}>Copy</Button></div></div>)}
          <p className="text-[11px] text-slate-500">{T('Код нужен для первого входа в /admin. Мы его не храним.', 'Needed for the first /admin login. We do not store it.')}</p>
        </Section>
      ) : null}
      <Section title={T('Автономный HTML', 'Standalone HTML')}>
        <Button size="sm" variant="secondary" disabled={!!busy || withdrawn.length > 0} onClick={saveStandaloneHTML}>{T('Скачать HTML', 'Download HTML')}</Button>
      </Section>
      <Section title={T('Перенос проекта', 'Project transfer')}><Button size="sm" variant="secondary" disabled={!!busy} onClick={() => saveProjectJSON(true)}>{T('Скачать .baddyy.json', 'Download .baddyy.json')}</Button></Section>
      <Section title="site.json"><Button size="sm" variant="secondary" disabled={!!busy} onClick={() => saveProjectJSON()}>{T('Сохранить site.json', 'Save site.json')}</Button></Section>
    </div>
  );
}

// ------------------------------------------------------------------ Publish & domain wizard

export function PublishPanel() {
  const site = useApp((s) => s.site)!;
  const platform = useApp((s) => s.platform)!;
  const lang = useApp((s) => s.lang);
  const [domain, setDomain] = useState(site.meta.baseUrl.replace(/^https?:\/\//, ''));
  const [hosting, setHosting] = useState<HostingId>('shared-php');
  const [kind, setKind] = useState<'html' | 'php' | 'next'>('php');
  const [ip, setIp] = useState('');
  const [canonical, setCanonical] = useState<'www' | 'apex'>('www');
  const [dns, setDns] = useState<RecordStatus[] | null>(null);
  const [https, setHttps] = useState<string>('');
  const check = checkDomain(domain);
  const plan = check.ok ? dnsPlan(check, hosting, { ip: isIPv4(ip) ? ip : undefined, canonical }) : null;
  const guide = check.ok && plan ? publishGuide(kind, hosting, check, plan) : null;
  return (
    <div>
      <Section title={T('Мастер публикации и домена', 'Publishing & domain wizard')}>
        <Field label={T('Домен', 'Domain')}>{(id) => <Input id={id} value={domain} onChange={(e) => setDomain(e.target.value)} placeholder="example.com" />}</Field>
        {domain && !check.ok ? <p className="mb-2 text-xs text-rose-300">{T('Некорректный домен', 'Invalid domain')}</p> : null}
        <Field label={T('Экспорт', 'Export')}>{(id) => <Select id={id} value={kind} onChange={(e) => setKind(e.target.value as typeof kind)}><option value="html">HTML</option><option value="php">PHP</option><option value="next">Next.js</option></Select>}</Field>
        <Field label={T('Хостинг', 'Hosting')}>{(id) => <Select id={id} value={hosting} onChange={(e) => setHosting(e.target.value as HostingId)}>{Object.entries(HOSTING_TARGETS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}</Select>}</Field>
        {HOSTING_TARGETS[hosting].needsIp ? <Field label={T('IP-адрес сервера (из панели хостинга)', 'Server IP (from the hosting panel)')}>{(id) => <Input id={id} value={ip} onChange={(e) => setIp(e.target.value.trim())} placeholder="203.0.113.10" />}</Field> : null}
        {!check.isSubdomain ? <Field label={T('Основной адрес', 'Primary address')}>{(id) => <Select id={id} value={canonical} onChange={(e) => setCanonical(e.target.value as 'www' | 'apex')}><option value="www">www.{check.apex || 'example.com'}</option><option value="apex">{check.apex || 'example.com'}</option></Select>}</Field> : null}
        {check.ok && plan ? <Button size="sm" variant="secondary" onClick={() => { update({ ...site, meta: { ...site.meta, baseUrl: plan.canonical } }, { guard: false }); toast(`canonical: ${plan.canonical}`); }}>{T('Использовать как canonical проекта', 'Use as project canonical')}</Button> : null}
      </Section>
      {guide && plan ? (
        <>
          {guide.warning ? <p className="mx-4 mt-3 rounded-lg bg-amber-500/10 p-3 text-xs text-amber-200">{loc(lang, guide.warning)}</p> : null}
          <Section title={T('DNS-записи', 'DNS records')} actions={<Button size="sm" variant="secondary" onClick={async () => { setDns(await verifyDnsPlan(platform.http, check.apex, plan)); }}>{T('Проверить DNS', 'Check DNS')}</Button>}>
            <table className="w-full text-left text-xs"><thead className="text-slate-500"><tr><th className="py-1">Type</th><th>Name</th><th>Value</th><th /></tr></thead>
              <tbody>{plan.records.map((r, i) => { const st = dns?.[i]; return <tr key={i} className="border-t border-slate-800 text-slate-200"><td className="py-1.5">{r.type}</td><td>{r.name}</td><td className="font-mono">{r.value}</td><td>{st ? <Badge tone={st.status === 'ok' ? 'green' : st.status === 'missing' ? 'amber' : 'red'}>{st.status}</Badge> : null}</td></tr>; })}</tbody>
            </table>
            {plan.notes.includes('ip_required') ? <p className="mt-2 text-xs text-amber-300">{T('Укажите IP-адрес сервера.', 'Enter the server IP address.')}</p> : null}
            {dns?.some((d) => d.status === 'mismatch') ? <p className="mt-2 text-xs text-rose-300">{T('Найдены другие значения:', 'Different values found:')} {dns.filter((d) => d.status === 'mismatch').map((d) => `${d.fqdn} → ${d.found.join(', ')}`).join('; ')}</p> : null}
            <p className="mt-2 text-[11px] text-slate-500">{T('Изменения DNS распространяются от нескольких минут до 24–48 часов.', 'DNS changes take from minutes up to 24–48 hours to propagate.')}</p>
          </Section>
          <Section title="HTTPS / SSL" actions={<Button size="sm" variant="secondary" onClick={async () => { const a = await checkHttps(platform.http, plan.canonical.replace('https://', ''), platform.corsFree); const b = plan.redirectFrom ? await checkHttps(platform.http, plan.redirectFrom, platform.corsFree) : null; setHttps(`${a.url}: ${a.reachable ? `OK${a.status ? ` (${a.status})` : ''}` : `✗ ${a.error}`}${b ? `\n${b.url}: ${b.reachable ? `${b.status ?? ''} ${b.redirectedTo ? '→ ' + b.redirectedTo : ''}` : '✗'}` : ''}`); }}>{T('Проверить HTTPS', 'Check HTTPS')}</Button>}>
            <p className="text-xs text-slate-300">{T('Основной адрес', 'Primary')}: <strong>{plan.canonical}</strong>{plan.redirectFrom ? <> · 301 ← {plan.redirectFrom}</> : null}</p>
            {https ? <pre className="mt-2 whitespace-pre-wrap rounded bg-slate-950 p-2 text-[11px] text-slate-300">{https}</pre> : null}
          </Section>
          <Section title={T('Шаги', 'Steps')}>
            <ol className="list-decimal space-y-2 pl-5 text-xs text-slate-200">{guide.steps.map((s, i) => <li key={i}>{loc(lang, s)}</li>)}</ol>
            {guide.snippets.map((s) => <div key={s.file} className="mt-3"><div className="flex items-center justify-between"><p className="text-[11px] text-slate-400">{s.file}</p><Button size="sm" variant="ghost" onClick={() => copyText(s.code)}>Copy</Button></div><pre className="max-h-64 overflow-auto rounded bg-slate-950 p-2 text-[10px] leading-snug text-slate-300">{s.code}</pre></div>)}
          </Section>
        </>
      ) : null}
    </div>
  );
}

// ------------------------------------------------------------------ Project settings, plan, backups

export function SettingsPanel() {
  const site = useApp((s) => s.site)!;
  const ent = useApp((s) => s.ent);
  const lang = useApp((s) => s.lang);
  const snapshots = useApp((s) => s.snapshots);
  const platform = useApp((s) => s.platform)!;
  const [newLoc, setNewLoc] = useState('');
  const [legal, setLegal] = useState<'terms' | 'privacy' | 'notices' | null>(null);
  return (
    <div>
      <Section title={T('Проект', 'Project')}>
        <Field label={T('Название сайта', 'Site name')}>{(id) => <Input id={id} value={site.meta.name} onChange={(e) => update({ ...site, meta: { ...site.meta, name: e.target.value || site.meta.name } }, { guard: false })} />}</Field>
        <Field label={T('Языки сайта', 'Site languages')} hint={`${T('Лимит тарифа', 'Plan limit')}: ${ent.limits.locales === Infinity ? '∞' : ent.limits.locales}`}>{() => (
          <div className="flex flex-wrap items-center gap-2">
            {site.meta.locales.map((l) => <span key={l} className="inline-flex items-center gap-1 rounded-full bg-slate-800 px-2 py-1 text-xs">{l}{l === site.meta.defaultLocale ? ' ★' : <button type="button" aria-label={`remove ${l}`} className="text-slate-400 hover:text-white" onClick={() => update(removeLocale(site, l))}>✕</button>}</span>)}
            <Input aria-label="locale" className="w-20" value={newLoc} placeholder="de" onChange={(e) => setNewLoc(e.target.value.toLowerCase().slice(0, 3))} />
            <Button size="sm" variant="secondary" onClick={() => { if (!/^[a-z]{2,3}$/.test(newLoc)) return; if (site.meta.locales.length >= ent.limits.locales) { openPaywall(); return; } update(addLocale(site, newLoc)); setNewLoc(''); }}>+</Button>
          </div>
        )}</Field>
      </Section>
      <NavigationEditor />
      <Section title={T('Резервные копии и откат', 'Backups & rollback')} actions={<Button size="sm" variant="secondary" onClick={() => snapshotNow('manual')}>{T('Создать', 'Create')}</Button>}>
        {snapshots.length === 0 ? <p className="text-xs text-slate-500">{T('Снимки создаются автоматически каждые 5 минут правок и перед экспортом.', 'Snapshots are made automatically every 5 minutes of editing and before export.')}</p> : null}
        <ul className="space-y-1">{snapshots.map((s) => <li key={s.id} className="flex items-center justify-between gap-2 text-xs text-slate-300"><span>{new Date(s.at).toLocaleString()} · {s.label}</span><Button size="sm" variant="ghost" onClick={() => rollback(s.id)}>{T('Откатить', 'Restore')}</Button></li>)}</ul>
      </Section>
      <Section title={T('Тариф', 'Plan')}>
        <p className="text-sm text-slate-200">{loc(lang, PLANS.find((p) => p.id === ent.plan)?.name)} {ent.expiresAt && ent.active ? <span className="text-xs text-slate-400">· {new Date(ent.expiresAt).toLocaleDateString()}</span> : null}</p>
        <div className="mt-2 flex flex-wrap gap-2">
          <Button size="sm" onClick={() => openPaywall()}>{T('Тарифы', 'Plans')}</Button>
          <Button size="sm" variant="secondary" onClick={async () => { const ok = await billing?.restore().catch(() => false); toast(ok ? T('Покупки восстановлены', 'Purchases restored') : T('Активных покупок не найдено', 'No active purchases found')); }}>{T('Восстановить покупки', 'Restore Purchases')}</Button>
          {platform.supportsLicenseKeys ? <Button size="sm" variant="secondary" onClick={() => openLicense(true)}>{T('Лицензионный ключ', 'Licence key')}</Button> : null}
        </div>
      </Section>
      <Section title={T('Интерфейс', 'Interface')}>
        <div className="mb-3 flex flex-wrap gap-2">
          <Button size="sm" variant="ghost" onClick={() => setLegal('terms')}>{T('Условия использования', 'Terms of Use')}</Button>
          <Button size="sm" variant="ghost" onClick={() => setLegal('privacy')}>{T('Конфиденциальность', 'Privacy')}</Button>
          <Button size="sm" variant="ghost" onClick={() => setLegal('notices')}>{T('Лицензии открытого ПО', 'Open-source licences')}</Button>
        </div>
        {legal ? <LegalDoc doc={legal} onClose={() => setLegal(null)} /> : null}
        <Field label={T('Язык интерфейса', 'Interface language')}>{(id) => <Select id={id} value={lang} onChange={(e) => void saveSettings({ lang: e.target.value as UiLang })}>{UI_LANGS.map((l) => <option key={l} value={l} lang={l}>{UI_LANG_NAMES[l]}</option>)}</Select>}</Field>
      </Section>
    </div>
  );
}
