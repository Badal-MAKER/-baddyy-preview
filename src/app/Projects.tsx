/** Start screen: projects, quick start from a reference template, AI site generation, import. */
import { useState } from 'react';
import { AiClient, AiError, generateSiteFromBrief } from '../ai';
import { PLANS } from '../billing';
import { checkSiteJSON, readProjectArchive } from '../export/archive-validation.js';
import { blankTemplate, emptyCanvas, isRetiredTemplate, TEMPLATES, type TemplateInfo } from '../core';
import { createFromTemplate, createProject, deleteProject, duplicateProject, getState, importProject, openLicense, openPaywall, openProject, refreshProjects, requireFeature, saveSettings, toast, useApp } from './store';
import { isProjectTransfer } from './project-transfer';
import { maxBytes as maxTransferBytes } from './project-transfer-format.js';
import { Badge, Button, Field, Input, Modal, Textarea, cls } from './ui';
import { TemplateCover, TemplateDemo, templateSite } from './TemplatePreview';
import { useCatalogueRoute, type CatalogueRoute } from './catalogue-route';

export function Projects() {
  const projects = useApp((s) => s.projects);
  const route = useCatalogueRoute();
  const lang = useApp((s) => s.lang);
  const storageUnavailable = useApp((s) => s.storageUnavailable);
  const ent = useApp((s) => s.ent);
  const platform = useApp((s) => s.platform);
  const [aiOpen, setAiOpen] = useState(false);
  const T = (r: string, e: string) => (lang === 'ru' ? r : e);
  async function importFile() {
    try {
      const file = await platform!.pickFile(['.json', '.zip', 'application/json', 'application/zip']);
      if (!file) return;
      const isZip = /\.zip$/i.test(file.name) || (file.bytes[0] === 0x50 && file.bytes[1] === 0x4b);
      if (!isZip && file.bytes.length > maxTransferBytes) throw new Error('Project transfer exceeds 24 MiB');
      const json = isZip ? await readProjectArchive(file.bytes) : new TextDecoder('utf-8', { fatal: true }).decode(file.bytes);
      const parsed = JSON.parse(json);
      if (!isProjectTransfer(parsed)) {
        if (file.bytes.length > 8 * 1024 * 1024 && !isZip) throw new Error('site.json exceeds the 8 MiB project import limit');
        if (parsed?.projectStateVersion === undefined) checkSiteJSON(json);
      }
      const error = await importProject(json);
      if (error) toast(error);
    } catch (error) {
      toast(T('Не удалось импортировать проект', 'Could not import project') + '. ' + (error as Error).message);
    }
  }
  return (
    <div className="min-h-dvh bg-slate-950 text-slate-100">
      <header className="sticky top-0 z-30 flex flex-wrap items-center gap-2 border-b border-slate-800 bg-slate-950/90 px-4 py-3 backdrop-blur sm:gap-3 sm:px-8" style={{ paddingTop: 'max(0.75rem, env(safe-area-inset-top))' }}>
        <img src="./icon.svg" alt="" width={32} height={32} className="h-8 w-8 rounded-lg" />
        <h1 className="whitespace-nowrap text-base font-bold sm:text-lg">webstudio Baddyy</h1>
        <span className="flex-1" />
        <span className="hidden sm:inline-flex"><Badge tone={ent.active ? 'green' : 'slate'}>{PLANS.find((p) => p.id === ent.plan)?.name[lang]}</Badge></span>
        <Button size="sm" variant="secondary" onClick={() => openPaywall()}>{T('Тарифы', 'Plans')}</Button>
        {platform?.supportsLicenseKeys ? <Button size="sm" variant="ghost" onClick={() => openLicense(true)}>{T('Ключ', 'Key')}</Button> : null}
        <Button size="sm" variant="ghost" onClick={() => void saveSettings({ lang: lang === 'ru' ? 'en' : 'ru' })} aria-label="Language">{lang === 'ru' ? 'EN' : 'RU'}</Button>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-8">
        <section className="mb-10 rounded-2xl bg-gradient-to-br from-indigo-600/30 via-violet-600/20 to-pink-600/20 p-5 ring-1 ring-indigo-500/30 sm:p-8" aria-labelledby="start-title">
          <h2 id="start-title" className="text-2xl font-bold text-white sm:text-3xl">{T('Соберите сайт и скачайте исходники для своего хостинга', 'Build a website and download the source code for your own hosting')}</h2>
          <p className="mt-2 max-w-3xl text-slate-300">{T('Готовый ZIP: HTML + Tailwind, PHP/SQLite или Next.js — сайт работает на вашем хостинге без нас. Проекты хранятся на этом устройстве.', 'A ready ZIP: HTML + Tailwind, PHP/SQLite or Next.js — the site runs on your hosting without us. Projects are stored on this device.')}</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <button type="button" onClick={() => { route.openCatalogue(); const el = document.getElementById('templates'); el?.scrollIntoView({ behavior: 'smooth', block: 'start' }); el?.focus({ preventScroll: true }); }} className="rounded-xl bg-indigo-600 p-4 text-left text-white shadow-lg transition hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300">
              <span className="block text-lg font-semibold">{T('Выбрать шаблон', 'Choose a template')}</span>
              <span className="mt-1 block text-sm text-indigo-100">{T(`${TEMPLATES.length} шаблонов в 13 нишах, демо до создания проекта`, `${TEMPLATES.length} templates in 13 niches, demo before you start`)}</span>
            </button>
            <button type="button" onClick={() => createProject(emptyCanvas(lang === 'ru' ? ['ru', 'en'] : ['en', 'ru'], lang === 'ru' ? 'Мой сайт' : 'My website'))} className="rounded-xl bg-slate-900 p-4 text-left text-white ring-1 ring-slate-600 transition hover:ring-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300">
              <span className="block text-lg font-semibold">{T('Создать с нуля', 'Create from scratch')}</span>
              <span className="mt-1 block text-sm text-slate-300">{T('Пустой холст: одна страница, остальные добавляете сами', 'Empty canvas: one page, add the rest as you go')}</span>
            </button>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
            <span className="text-slate-400">{T('Другие способы:', 'Other ways:')}</span>
            <Button size="sm" variant="ghost" onClick={() => createProject(blankTemplate(lang === 'ru' ? ['ru', 'en'] : ['en', 'ru']))}>{T('Мини-каркас', 'Starter skeleton')}</Button>
            <Button size="sm" variant="ghost" onClick={importFile}>{T('Импорт site.json, ZIP или .baddyy.json', 'Import site.json, ZIP, or .baddyy.json')}</Button>
            <Button size="sm" variant="ghost" onClick={() => { if (requireFeature('ai.advanced')) setAiOpen(true); }}>✨ {T('По описанию (ИИ)', 'From a description (AI)')}</Button>
          </div>
        </section>

        {storageUnavailable ? (
          <div role="alert" className="mb-5 flex items-center gap-3 text-amber-300">
            <p>{T('Хранилище проектов недоступно.', 'Project storage is unavailable.')}</p>
            <Button size="sm" variant="secondary" onClick={() => void refreshProjects()}>{T('Повторить', 'Retry')}</Button>
          </div>
        ) : null}
        {projects.length ? (
          <section className="mb-10">
            <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-slate-400">{T('Мои проекты', 'My projects')} <span className="text-slate-600">({projects.length}/{ent.limits.projects === Infinity ? '∞' : ent.limits.projects})</span></h2>
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((p) => (
                <li key={p.id} className="rounded-xl bg-slate-900 p-4 ring-1 ring-slate-800">
                  <button type="button" className="w-full text-left" onClick={() => openProject(p.id)}>
                    <p className="font-semibold text-white">{p.name}</p>
                    <p className="text-xs text-slate-400">{TEMPLATES.find((t) => t.id === p.templateId)?.name[lang] ?? (isRetiredTemplate(p.templateId) ? T('Шаблон снят с каталога', 'Template retired') : p.templateId)} · {new Date(p.updatedAt).toLocaleString()}</p>
                  </button>
                  <div className="mt-3 flex gap-2">
                    <Button size="sm" onClick={() => openProject(p.id)}>{T('Открыть', 'Open')}</Button>
                    <Button size="sm" variant="ghost" onClick={() => duplicateProject(p.id)}>{T('Копия', 'Copy')}</Button>
                    <Button size="sm" variant="ghost" onClick={() => { if (confirm(T(`Удалить «${p.name}»?`, `Delete "${p.name}"?`))) void deleteProject(p.id); }}>{T('Удалить', 'Delete')}</Button>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section id="templates" tabIndex={-1} aria-labelledby="templates-title" className="scroll-mt-20 focus:outline-none">
          <h2 id="templates-title" className="mb-3 text-sm font-bold uppercase tracking-wider text-slate-400">{T('Шаблоны', 'Templates')}</h2>
          <TemplateCatalog route={route} />
        </section>
      </main>
      {aiOpen ? <AiBrief onClose={() => setAiOpen(false)} /> : null}
    </div>
  );
}

/** Short page names of a template for its card ("Home · About · Contact"). */
function pageNames(tpl: TemplateInfo, lang: 'ru' | 'en'): string[] {
  const site = templateSite(tpl, lang);
  const loc = site.meta.defaultLocale;
  return site.pages.map((p) => (p.slug === '' ? (lang === 'ru' ? 'Главная' : 'Home') : (site.navigation.find((n) => n.href === `/${p.slug}`)?.label[loc] ?? (p.title[loc] ?? p.slug).split(' — ')[0]!)));
}

const NICHES: { id: TemplateInfo['category']; ru: string; en: string }[] = [
  { id: 'b2b', ru: 'B2B', en: 'B2B' }, { id: 'saas', ru: 'SaaS / IT', en: 'SaaS / IT' }, { id: 'ecommerce', ru: 'Интернет-магазин', en: 'E-commerce' },
  { id: 'realestate', ru: 'Недвижимость', en: 'Real estate' }, { id: 'agency', ru: 'Агентство / услуги', en: 'Agency / services' }, { id: 'horeca', ru: 'HoReCa', en: 'HoReCa' },
  { id: 'medical', ru: 'Медицина', en: 'Medical' }, { id: 'landing', ru: 'Лендинг', en: 'Landing page' }, { id: 'education', ru: 'Образование', en: 'Education' },
  { id: 'media', ru: 'Медиа / база знаний', en: 'Media / knowledge base' }, { id: 'events', ru: 'Мероприятия', en: 'Events' }, { id: 'portfolio', ru: 'Портфолио', en: 'Portfolio' },
  { id: 'linkinbio', ru: 'Мультиссылка', en: 'Link in bio' },
];

/** Template catalogue grouped by niche: filter chips on top, all variants of a niche side by side. */
function TemplateCatalog({ route }: { route: CatalogueRoute }) {
  const lang = useApp((s) => s.lang);
  const T = (r: string, e: string) => (lang === 'ru' ? r : e);
  const niche = NICHES.find(n => n.id === route.niche)?.id ?? '';
  const normalize = (value: string) => value.toLowerCase().normalize('NFKC').replaceAll('ё', 'е').trim();
  const terms = normalize(route.query).split(/\s+/).filter(Boolean);
  const filtered = TEMPLATES.filter(template => {
    if (niche && template.category !== niche) return false;
    const category = NICHES.find(n => n.id === template.category);
    const searchable = normalize([template.id, ...Object.values(template.name), ...Object.values(template.description), category?.ru, category?.en].join(' '));
    return terms.every(term => searchable.includes(term));
  });
  const pageSize = 6;
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const page = Math.min(route.page, totalPages);
  const visible = route.catalogue ? filtered.slice((page - 1) * pageSize, page * pageSize) : filtered;
  const groups = NICHES.map(n => ({ ...n, list: visible.filter(t => t.category === n.id) })).filter(g => g.list.length);
  async function createFromCard(template: TemplateInfo) {
    if (await createFromTemplate(template.id)) route.finishCreation();
  }
  const chip = (id: '' | TemplateInfo['category'], label: string, count: number) => (
    <button key={id} type="button" onClick={() => route.select(id)} aria-pressed={niche === id}
      className={cls('min-h-10 shrink-0 rounded-full px-3 py-1.5 text-sm font-medium ring-1 transition', niche === id ? 'bg-indigo-600 text-white ring-indigo-500' : 'text-slate-300 ring-slate-700 hover:ring-slate-500')}>
      {label} <span className="opacity-70">{count}</span>
    </button>
  );
  return (
    <div>
      <p className="mb-2 text-sm text-slate-400">{T(`Шаблоны: ${TEMPLATES.length}, по нишам — выберите нишу и один из вариантов.`, `${TEMPLATES.length} templates by niche — pick a niche, then one of its variants.`)}</p>
      <div className="-mx-4 mb-5 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label={T('Ниши', 'Niches')}>
        {chip('', T('Все', 'All'), TEMPLATES.length)}
        {NICHES.map((n) => chip(n.id, n[lang], TEMPLATES.filter((t) => t.category === n.id).length))}
      </div>
      <div className="mb-4">
        <Input type="search" aria-label={T('Поиск', 'Search')} value={route.query} onChange={e => route.search(e.target.value)} />
      </div>
      {filtered.length === 0 ? <p role="status">{T('Шаблоны не найдены', 'No matching templates')}</p> : null}
      <div className="space-y-8">
        {groups.map((g) => (
          <section key={g.id} aria-labelledby={`niche-${g.id}`}>
            <h3 id={`niche-${g.id}`} className="mb-3 text-base font-semibold text-white">{g[lang]} <span className="text-sm font-normal text-slate-400">· {T(`${g.list.length} варианта`, `${g.list.length} variants`)}</span></h3>
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {g.list.map((t, i) => (
                <li key={t.id} className="flex flex-col overflow-hidden rounded-xl bg-slate-900 ring-1 ring-slate-800">
                  <button type="button" onClick={event => route.openDemo(t, event.currentTarget)} className="relative block text-left" aria-label={`${T('Смотреть демо', 'View demo')}: ${t.name[lang]}`}>
                    <TemplateCover tpl={t} lang={lang} />
                  </button>
                  <div className="flex flex-1 flex-col p-3">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-indigo-300">{T(`Вариант ${i + 1} из ${g.list.length}`, `Variant ${i + 1} of ${g.list.length}`)}</p>
                    <p className="font-semibold text-white">{t.name[lang]}</p>
                    <p className="mt-0.5 text-xs leading-snug text-slate-400">{t.description[lang]}</p>
                    <p className="mt-1 flex-1 text-[11px] leading-snug text-slate-500">{T('Страницы', 'Pages')}: {pageNames(t, lang).join(' · ')}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <Button size="sm" variant="secondary" onClick={event => route.openDemo(t, event.currentTarget)}>{T('Смотреть демо', 'View demo')}</Button>
                      <Button size="sm" onClick={() => void createFromCard(t)} aria-label={`${T('Использовать шаблон', 'Use template')}: ${t.name[lang]}`}>{T('Использовать шаблон', 'Use template')}</Button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      {route.catalogue && totalPages > 1 ? (
        <nav className="mt-4 flex items-center gap-3" aria-label={T('Страницы каталога', 'Catalogue pages')}>
          <Button size="sm" disabled={page === 1} onClick={() => route.paginate(page - 1)}>{T('Назад', 'Previous')}</Button>
          <span role="status">{page} / {totalPages}</span>
          <Button size="sm" disabled={page === totalPages} onClick={() => route.paginate(page + 1)}>{T('Далее', 'Next')}</Button>
        </nav>
      ) : null}
      {route.demo ? <TemplateDemo key={route.demo.id} tpl={route.demo} initialPage={route.demoPage}
        onClose={route.closeDemo} onUse={() => void createFromCard(route.demo!)} /> : null}
    </div>
  );
}

function AiBrief({ onClose }: { onClose: () => void }) {
  const lang = useApp((s) => s.lang);
  const ai = useApp((s) => s.ai);
  const [brief, setBrief] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const T = (r: string, e: string) => (lang === 'ru' ? r : e);
  return (
    <Modal title={T('Сайт по описанию', 'Site from a description')} onClose={onClose}>
      <Field label={T('Опишите компанию, услуги, аудиторию и цель сайта', 'Describe the company, services, audience and the goal of the site')} hint={`${T('ИИ-сервер', 'AI server')}: ${ai.baseUrl} · ${ai.model || T('модель не выбрана — откройте проект → ИИ', 'no model — open a project → AI')}`}>
        {(id) => <Textarea id={id} rows={6} value={brief} onChange={(e) => setBrief(e.target.value)} placeholder={T('Например: стоматология в Казани, 3 врача, имплантация и детская стоматология, запись онлайн…', 'E.g. a dental clinic in Austin, 3 dentists, implants and kids’ dentistry, online booking…')} />}
      </Field>
      {error ? <p className="mb-3 rounded-lg bg-rose-500/10 p-3 text-sm text-rose-200" role="alert">{error}</p> : null}
      <div className="flex gap-2">
        <Button disabled={busy || brief.trim().length < 20 || !ai.model} onClick={async () => {
          setBusy(true); setError('');
          try {
            const site = await generateSiteFromBrief(new AiClient(ai, getState().platform!.http), brief, { locale: lang === 'ru' ? 'ru' : 'en', locales: lang === 'ru' ? ['ru', 'en'] : ['en', 'ru'] });
            if (await createProject(site)) onClose();
          } catch (e) { setError(e instanceof AiError ? e.hint(lang) : (e as Error).message); } finally { setBusy(false); }
        }}>{busy ? T('Генерация… (до пары минут)', 'Generating… (up to a couple of minutes)') : T('Создать сайт', 'Create site')}</Button>
        <Button variant="ghost" onClick={onClose}>{T('Отмена', 'Cancel')}</Button>
      </div>
      <p className={cls('mt-3 text-[11px] text-slate-500')}>{T('Результат всегда проверяется схемой site.json и Design Guardrails; недопустимые секции отбрасываются.', 'The result is always validated by the site.json schema and Design Guardrails; invalid sections are dropped.')}</p>
    </Modal>
  );
}
