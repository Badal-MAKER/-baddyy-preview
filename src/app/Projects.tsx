/** Start screen: projects, quick start from a reference template, AI site generation, import. */
import * as React from 'react';
import { useState } from 'react';
import * as jsxRuntime from 'react/jsx-runtime';
import { AiError } from '../ai/client';
import { openAi } from './ai-session';
import { PLANS } from '../billing';
import { blankTemplate, emptyCanvas, TEMPLATES, type TemplateInfo } from '../core';
import { BaddyyCatalogue, useCatalogueRoute } from '../workspace/catalogue-view.js';
import { DeleteProjectButton } from '../workspace/delete-project-button.js';
import { BaddyyFooter, StorageNotice } from '../workspace/site-footer.js';
import { chooseEditableProject, displacedBy, readOnlyProject, createFromTemplate, createFromTemplateWithBusiness, createProject, deleteProject, duplicateProject, getState, importProject, openLicense, openPaywall, openProject, refreshProjects, requireFeature, setPreferences, toast, useApp } from './store';
import { Badge, Button, Field, Modal, Textarea, cls } from './ui';
import { TemplateDemo } from './TemplatePreview';
import { baseLang, loc, pick } from './i18n';

/** Как домашний экран main (`NE`): старт, проекты, каталог BaddyyCatalogue из слоя main (src/workspace). */
export function Projects() {
  // Re-render once the catalogue has registered every template (it loads after the first paint).
  const catalogueReady = useApp((s) => s.catalogue);
  const catalogueRoute = useCatalogueRoute(React, TEMPLATES);
  useApp((s) => s.editableSelection);
  const projects = useApp((s) => s.projects);
  const lang = useApp((s) => s.lang);
  const ent = useApp((s) => s.ent);
  const platform = useApp((s) => s.platform);
  const storageUnavailable = useApp((s) => s.storageUnavailable);
  const [aiOpen, setAiOpen] = useState(false);
  const T = (r: string, e: string) => pick(lang, r, e);
  const locales = lang === 'ru' ? ['ru', 'en'] : ['en', 'ru'];
  return (
    <div className="min-h-dvh bg-slate-950 text-slate-100">
      <header className="sticky top-0 z-30 flex flex-wrap items-center gap-2 border-b border-slate-800 bg-slate-950/90 px-4 py-3 backdrop-blur sm:gap-3 sm:px-8" style={{ paddingTop: 'max(0.75rem, env(safe-area-inset-top))' }}>
        <img src="./icon.svg" alt="" width={32} height={32} className="h-8 w-8 rounded-lg" />
        <p className="baddyy-site-name whitespace-nowrap text-base font-bold sm:text-lg">Baddy site builder</p>
        <span className="flex-1" />
        <span className="hidden sm:inline-flex"><Badge tone={ent.active ? 'green' : 'slate'}>{loc(lang, PLANS.find((p) => p.id === ent.plan)?.name)}</Badge></span>
        <Button size="sm" variant="secondary" onClick={() => openPaywall()}>{T('Тарифы', 'Plans')}</Button>
        {platform?.supportsLicenseKeys ? <Button size="sm" variant="ghost" onClick={() => openLicense(true)}>{T('Ключ', 'Key')}</Button> : null}
        <Button size="sm" variant="ghost" onClick={() => void setPreferences({ lang: lang === 'ru' ? 'en' : 'ru' })} aria-label="Language">{lang === 'ru' ? 'EN' : 'RU'}</Button>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-8">
        {!catalogueRoute.catalogue ? (
          <section className="mb-10 rounded-2xl bg-gradient-to-br from-indigo-600/30 via-violet-600/20 to-pink-600/20 p-5 ring-1 ring-indigo-500/30 sm:p-8" aria-labelledby="start-title">
            <h1 id="start-title" className="text-2xl font-bold text-white sm:text-3xl">{T('Соберите сайт и скачайте исходники для своего хостинга', 'Build a website and download the source code for your own hosting')}</h1>
            <p className="mt-2 max-w-3xl text-slate-300">{T('Готовый ZIP: HTML + Tailwind, PHP/SQLite или Next.js — сайт работает на вашем хостинге без нас. Проекты хранятся на этом устройстве.', 'A ready ZIP: HTML + Tailwind, PHP/SQLite or Next.js — the site runs on your hosting without us. Projects are stored on this device.')}</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <button type="button" onClick={() => catalogueRoute.openCatalogue()} className="rounded-xl bg-indigo-600 p-4 text-left text-white shadow-lg transition hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300">
                <span className="block text-lg font-semibold">{T('Выбрать шаблон', 'Choose a template')}</span>
                <span className="mt-1 block text-sm text-indigo-100">{T(`${TEMPLATES.length} шаблонов в 13 нишах, демо до создания проекта`, `${TEMPLATES.length} templates in 13 niches, demo before you start`)}</span>
              </button>
              <button type="button" onClick={() => void createProject(emptyCanvas(locales, pick(lang, 'Мой сайт', 'My website')))} className="rounded-xl bg-slate-900 p-4 text-left text-white ring-1 ring-slate-600 transition hover:ring-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300">
                <span className="block text-lg font-semibold">{T('Создать с нуля', 'Create from scratch')}</span>
                <span className="mt-1 block text-sm text-slate-300">{T('Пустой холст: одна страница, остальные добавляете сами', 'Empty canvas: one page, add the rest as you go')}</span>
              </button>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
              <span className="text-slate-400">{T('Другие способы:', 'Other ways:')}</span>
              <Button size="sm" variant="ghost" onClick={() => void createProject(blankTemplate(locales))}>{T('Мини-каркас', 'Starter skeleton')}</Button>
              <Button size="sm" variant="ghost" onClick={async () => {
                const file = await platform!.pickFile(['.json', 'application/json']);
                if (!file) return;
                const error = await importProject(new TextDecoder().decode(file.bytes));
                if (error) toast(error);
              }}>{T('Импорт site.json', 'Import site.json')}</Button>
              <Button size="sm" variant="ghost" onClick={() => { if (requireFeature('ai.advanced')) setAiOpen(true); }}>✨ {T('По описанию (ИИ)', 'From a description (AI)')}</Button>
            </div>
            <a className="baddyy-zip-example" href="./example-html.html">{T('Посмотреть пример ZIP', 'See an example ZIP')}</a>
          </section>
        ) : null}
        {!catalogueRoute.catalogue && storageUnavailable ? (
          <section className="mb-10">
            <p role="status" className="mb-3 text-sm">{T('Не удалось прочитать проекты на этом устройстве. Повторите попытку, когда браузер восстановит доступ к хранилищу.', 'Could not read projects on this device. Retry when the browser can access storage again.')}</p>
            <Button variant="secondary" onClick={() => void refreshProjects()}>{T('Загрузить проекты снова', 'Retry loading projects')}</Button>
          </section>
        ) : null}
        {!catalogueRoute.catalogue && projects.length ? (
          <section className="mb-10">
            <h2 id="baddyy-projects-heading" tabIndex={-1} className="mb-3 text-sm font-bold uppercase tracking-wider text-slate-400">{T('Мои проекты', 'My projects')} <span className="text-slate-600">({projects.length}/{ent.limits.projects === Infinity ? '∞' : ent.limits.projects})</span></h2>
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((p) => (
                <li key={p.id} className="rounded-xl bg-slate-900 p-4 ring-1 ring-slate-800">
                  <button type="button" className="w-full text-left" onClick={() => void openProject(p.id)}>
                    <p className="font-semibold text-white">{p.name}</p>
                    <p className="text-xs text-slate-400">{loc(lang, TEMPLATES.find((t) => t.id === p.templateId)?.name) ?? (catalogueReady ? p.templateId : '')} · {new Date(p.updatedAt).toLocaleString()}</p>
                  </button>
                  <div className="mt-3 flex gap-2">
                    {readOnlyProject(p.id) && <Button size="sm" variant="secondary" onClick={() => void chooseEditableProject(p.id)}
>
                      {T('Сделать редактируемым', 'Make editable')}</Button>}
                    <Button size="sm" onClick={() => void openProject(p.id)}>{readOnlyProject(p.id) ? T('Только чтение', 'Read only') : T('Открыть', 'Open')}</Button>
                    <Button size="sm" variant="ghost" onClick={() => void duplicateProject(p.id)}>{T('Копия', 'Copy')}</Button>
                    <DeleteProjectButton runtime={React} jsx={jsxRuntime} Button={Button} Dialog={Modal} project={p} lang={lang} remove={deleteProject} />
                  </div>
                  {readOnlyProject(p.id) ? (() => { const other = getState().projects.find((x) => x.id === displacedBy(p.id))?.name; return (
                    <p className="mt-2 text-xs text-slate-400">{T('Только чтение: сайтов больше, чем позволяет тариф. Все данные сохранены.', 'Read only: more sites than your plan allows. All data is kept.')}
                      {other ? T(` Если сделать этот сайт редактируемым, «${other}» станет только для чтения.`, ` Making this site editable turns “${other}” read-only.`) : ''}</p>); })() : null}
                </li>
              ))}
            </ul>
          </section>
        ) : null}
        {catalogueReady ? <BaddyyCatalogue runtime={React} jsx={jsxRuntime} route={catalogueRoute} templates={TEMPLATES} niches={NICHES} lang={lang} projects={projects}
          openProject={openProject} createProject={(templateId: string, carry?: { from: string; palette: boolean }) => carry?.from ? createFromTemplateWithBusiness(templateId, carry.from, { palette: carry.palette }) : createFromTemplate(templateId)} Demo={TemplateDemo} projectLimit={ent.limits.projects} /> : <div className="baddyy-catalogue-pending" aria-busy="true" />}
      </main>
      {__WB_SHELL__ === 'web' && catalogueReady ? <BaddyyFooter runtime={React} jsx={jsxRuntime} lang={lang} route={catalogueRoute} niches={NICHES} templates={TEMPLATES} /> : null}
      {__WB_SHELL__ === 'web' && !catalogueRoute.demo ? <StorageNotice runtime={React} jsx={jsxRuntime} lang={lang} /> : null}
      {aiOpen ? <AiBrief onClose={() => setAiOpen(false)} /> : null}
    </div>
  );
}

const NICHES: { id: TemplateInfo['category']; ru: string; en: string }[] = [
  { id: 'b2b', ru: 'B2B', en: 'B2B' }, { id: 'saas', ru: 'SaaS / IT', en: 'SaaS / IT' }, { id: 'ecommerce', ru: 'Интернет-магазин', en: 'E-commerce' },
  { id: 'realestate', ru: 'Недвижимость', en: 'Real estate' }, { id: 'agency', ru: 'Агентство / услуги', en: 'Agency / services' }, { id: 'horeca', ru: 'HoReCa', en: 'HoReCa' },
  { id: 'medical', ru: 'Медицина', en: 'Medical' }, { id: 'landing', ru: 'Лендинг', en: 'Landing page' }, { id: 'education', ru: 'Образование', en: 'Education' },
  { id: 'media', ru: 'Медиа / база знаний', en: 'Media / knowledge base' }, { id: 'events', ru: 'Мероприятия', en: 'Events' }, { id: 'portfolio', ru: 'Портфолио', en: 'Portfolio' },
  { id: 'linkinbio', ru: 'Мультиссылка', en: 'Link in bio' },
];

function AiBrief({ onClose }: { onClose: () => void }) {
  const lang = useApp((s) => s.lang);
  const ai = useApp((s) => s.ai);
  const [brief, setBrief] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [abort, setAbort] = useState<AbortController | null>(null);
  const T = (r: string, e: string) => pick(lang, r, e);
  return (
    <Modal title={T('Сайт по описанию', 'Site from a description')} onClose={onClose}>
      <Field label={T('Опишите компанию, услуги, аудиторию и цель сайта', 'Describe the company, services, audience and the goal of the site')} hint={`${T('ИИ-сервер', 'AI server')}: ${ai.baseUrl} · ${ai.model || T('модель не выбрана — откройте проект → ИИ', 'no model — open a project → AI')}`}>
        {(id) => <Textarea id={id} rows={6} value={brief} onChange={(e) => setBrief(e.target.value)} placeholder={T('Например: стоматология в Казани, 3 врача, имплантация и детская стоматология, запись онлайн…', 'E.g. a dental clinic in Austin, 3 dentists, implants and kids’ dentistry, online booking…')} />}
      </Field>
      {error ? <p className="mb-3 rounded-lg bg-rose-500/10 p-3 text-sm text-rose-200" role="alert">{error}</p> : null}
      <div className="flex gap-2">
        <Button disabled={busy || brief.trim().length < 20 || !ai.model} onClick={async () => {
          setError('');
          const client = await openAi();
          if (!client) return;
          const ctrl = new AbortController();
          setBusy(true); setAbort(ctrl);
          try {
            const { generateSiteFromBrief } = await import('../ai/tasks');
            const site = await generateSiteFromBrief(client, brief, { locale: baseLang(lang), locales: lang === 'ru' ? ['ru', 'en'] : ['en', 'ru'], signal: ctrl.signal });
            if (!ctrl.signal.aborted && await createProject(site)) onClose();
          } catch (e) { setError(e instanceof AiError ? pick(lang, e.hint('ru'), e.hint('en')) : (e as Error).message); } finally { setBusy(false); setAbort(null); }
        }}>{busy ? T('Генерация… (до пары минут)', 'Generating… (up to a couple of minutes)') : T('Создать сайт', 'Create site')}</Button>
        <Button variant="ghost" data-ai-cancel={abort ? '' : undefined} onClick={() => { if (abort) abort.abort(); else onClose(); }}>{abort ? T('Остановить', 'Stop') : T('Отмена', 'Cancel')}</Button>
      </div>
      <p className={cls('mt-3 text-[11px] text-slate-500')}>{T('Результат всегда проверяется схемой site.json и Design Guardrails; недопустимые секции отбрасываются.', 'The result is always validated by the site.json schema and Design Guardrails; invalid sections are dropped.')}</p>
    </Modal>
  );
}
