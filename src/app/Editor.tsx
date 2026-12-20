/** Editor: structure (pages + sections), live canvas, side panels. Phones get bottom tabs. */
import { useEffect, useState } from 'react';
import { addPage, addSection, duplicatePage, isDemo, movePage, SECTIONS, SECTION_TYPES, t, type SectionType } from '../core';
import { Canvas } from './Canvas';
import { Inspector } from './Inspector';
import { AiPanel, DataPanel, ExportPanel, PublishPanel, QaPanel, SeoPanel, SettingsPanel, ThemePanel } from './Panels';
import { canRedo, canUndo, closeProject, dismissTransferReport, downloadRecoveryCopy, flushSave, getState, goFlexible, redo, select, setDevice, setLocale, setMode, setPage, setPanel, undo, update, useApp, type Panel } from './store';
import { Badge, Button, Modal, cls } from './ui';
import { PageDialogs, type PageDialog } from './PageDialogs';
import { workspaceDialog } from '../workspace/workspace-dialog.js';
import { FOCUS_EVENT } from './focus';
import { Picto } from './pictos';
import { ReadinessPill } from './readiness';
import { AiReviewHost } from './AiReview';
import { loc, pick } from './i18n';

const SHOW_PANEL = 'baddyy:show-panel';
const phone = () => window.matchMedia('(max-width: 767px)').matches;

const PANELS: { id: Panel; ru: string; en: string; pro?: boolean }[] = [
  { id: 'inspector', ru: 'Свойства', en: 'Properties' }, { id: 'theme', ru: 'Тема', en: 'Theme' }, { id: 'seo', ru: 'SEO', en: 'SEO' },
  { id: 'data', ru: 'Данные', en: 'Data' }, { id: 'ai', ru: 'ИИ', en: 'AI' }, { id: 'qa', ru: 'Проверка', en: 'QA' },
  { id: 'export', ru: 'Экспорт', en: 'Export' }, { id: 'publish', ru: 'Домен', en: 'Domain' }, { id: 'settings', ru: 'Проект', en: 'Project' },
];

function PanelBody({ panel }: { panel: Panel }) {
  switch (panel) {
    case 'inspector': return <Inspector />;
    case 'theme': return <ThemePanel />;
    case 'seo': return <SeoPanel />;
    case 'data': return <DataPanel />;
    case 'ai': return <AiPanel />;
    case 'qa': return <QaPanel />;
    case 'export': return <ExportPanel />;
    case 'publish': return <PublishPanel />;
    default: return <SettingsPanel />;
  }
}

function Structure() {
  const site = useApp((s) => s.site)!;
  const pageId = useApp((s) => s.pageId);
  const sectionId = useApp((s) => s.sectionId);
  const locale = useApp((s) => s.locale);
  const lang = useApp((s) => s.lang);
  // «Простой старт»: только содержимое, порядок и видимость. Добавлять, удалять и дублировать страницы и секции — в «Гибкой настройке».
  const pro = useApp((s) => s.mode) === 'pro';
  const [adding, setAdding] = useState(false);
  const [dialog, setDialog] = useState<PageDialog>(null);
  const page = site.pages.find((p) => p.id === pageId) ?? site.pages[0]!;
  const T = (r: string, e: string) => pick(lang, r, e);
  const row = (id: string, label: string, sub: string, hidden?: boolean, sec?: { variant: string; type: string }) => (
    <li key={id}><button type="button" onClick={() => { select(id); if (phone()) window.dispatchEvent(new Event(SHOW_PANEL)); }} className={cls('flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-sm transition', sectionId === id ? 'bg-indigo-600/25 text-white ring-1 ring-indigo-500/60' : 'text-slate-300 hover:bg-slate-800', hidden && 'opacity-50')}>
      {sec ? <Picto variant={sec.variant} type={sec.type} /> : null}
      <span className="min-w-0 flex-1"><span className="block truncate">{label}{hidden ? <span className="text-[11px] text-slate-500"> · {T('скрыта', 'hidden')}</span> : null}</span><span className="block truncate text-[11px] text-slate-500">{sub}</span></span>
    </button></li>
  );
  return (
    <div className="flex flex-col md:h-full">
      <div className="border-b border-slate-800 p-3">
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">{T('Страницы', 'Pages')}</p>
        <ul className="max-h-[38vh] space-y-1 overflow-y-auto pr-1">
          {site.pages.map((p, pi) => (
            <li key={p.id} className="rounded-lg">
              <button type="button" onClick={() => setPage(p.id)} aria-current={p.id === page.id ? 'page' : undefined} className={cls('w-full truncate rounded-lg px-3 py-1.5 text-left text-sm', p.id === page.id ? 'bg-slate-800 text-white' : 'text-slate-300 hover:bg-slate-800/60')}>{t(p.title, locale) || '/'} <span className="text-[11px] text-slate-500">/{p.slug}</span></button>
              {p.id === page.id ? (
                <div className="mt-1 flex flex-wrap gap-0.5 pl-2" role="group" aria-label={T('Действия со страницей', 'Page actions')}>
                  <Button size="sm" variant="ghost" onClick={() => setDialog({ kind: 'rename', pageId: p.id })} aria-label={T('Переименовать страницу', 'Rename page')} title={T('Переименовать страницу', 'Rename page')}>✎</Button>
                  {p.slug ? <>
                    {pro ? <Button size="sm" variant="ghost" onClick={() => setDialog({ kind: 'url', pageId: p.id })} aria-label={T('Изменить URL', 'Change URL')} title={T('Изменить адрес страницы', 'Change page URL')}>🔗</Button> : null}
                    <Button size="sm" variant="ghost" disabled={pi <= 1} onClick={() => update(movePage(site, p.id, -1))} aria-label={T('Страницу выше', 'Move page up')} title={T('Страницу выше в списке и меню', 'Move page up')}>↑</Button>
                    <Button size="sm" variant="ghost" disabled={pi === site.pages.length - 1} onClick={() => update(movePage(site, p.id, 1))} aria-label={T('Страницу ниже', 'Move page down')} title={T('Страницу ниже в списке и меню', 'Move page down')}>↓</Button>
                  </> : null}
                  {pro ? <Button size="sm" variant="ghost" onClick={() => { const r = duplicatePage(site, p.id); update(r.site); setPage(r.id); }} aria-label={T('Дублировать страницу', 'Duplicate page')} title={T('Дублировать страницу', 'Duplicate page')}>⧉</Button> : null}
                  {pro && p.slug ? <Button size="sm" variant="ghost" onClick={() => setDialog({ kind: 'delete', pageId: p.id })} aria-label={T('Удалить страницу', 'Delete page')} title={T('Удалить страницу', 'Delete page')}>✕</Button> : null}
                </div>
              ) : null}
            </li>
          ))}
        </ul>
        <Button size="sm" variant="ghost" className="mt-1" onClick={() => setPanel('settings')} title={T('Состав и порядок пунктов меню', 'Menu items and their order')}>☰ {T('Меню сайта', 'Site menu')}</Button>
        {pro ? <Button size="sm" variant="ghost" className="mt-1" onClick={async () => { const name = await workspaceDialog(T('Название страницы', 'Page name'), { text: true }) as string; if (name) { const r = addPage(site, name); update(r.site); setPage(r.id); } }}>+ {T('Страница', 'Page')}</Button>
          : <Button size="sm" variant="ghost" className="mt-1" onClick={async () => { goFlexible(); const name = await workspaceDialog(T('Название страницы', 'Page name'), { text: true }) as string; if (name) { const r = addPage(site, name); update(r.site); setPage(r.id); } }} title={T('Новая страница (включит «Гибкую настройку»)', 'New page (turns on Flexible editing)')}>+ {T('Страница', 'Page')}</Button>}
      </div>
      <div className="p-3 md:min-h-0 md:flex-1 md:overflow-y-auto">
        <p className="mb-1 text-xs font-bold uppercase tracking-wider text-slate-400">{T('Секции страницы', 'Page sections')}</p>
        <p className="mb-2 text-[11px] text-slate-400">{T('Выберите секцию, чтобы изменить её тексты, фото и видимость в «Свойствах».', 'Pick a section to edit its text, photos and visibility in Properties.')}</p>
        <ul className="space-y-1">
          {site.layout.header ? row(site.layout.header.id, loc(lang, SECTIONS.header.label), T('общая для всех страниц', 'shared on all pages'), false, site.layout.header) : null}
          {page.sections.map((s) => row(s.id, loc(lang, SECTIONS[s.type].label), `${isDemo(s) ? `⚑ ${T('демо', 'demo')} · ` : ''}${t(s.props.heading as Record<string, string>, locale) || s.variant}`, s.hidden, s))}
          {site.layout.footer ? row(site.layout.footer.id, loc(lang, SECTIONS.footer.label), T('общая для всех страниц', 'shared on all pages'), false, site.layout.footer) : null}
        </ul>
        {page.sections.length === 0 ? <p className="mt-2 rounded-lg bg-indigo-500/10 p-3 text-xs text-indigo-100">{T('Страница пустая. Начните с секции «Первый экран» — она даёт заголовок H1 и главную кнопку.', 'This page is empty. Start with a “Hero” section — it provides the H1 and the main button.')}</p> : null}
        {pro ? <Button size="sm" className="mt-3 w-full" onClick={() => setAdding(true)}>+ {T('Добавить секцию', 'Add section')}</Button> : (
          <>
            <Button size="sm" variant="secondary" className="mt-3 w-full" onClick={() => { goFlexible(); setAdding(true); }} title={T('Новая секция (включит «Гибкую настройку»)', 'New section (turns on Flexible editing)')}>+ {T('Добавить секцию', 'Add section')}</Button>
            <p className="mt-2 rounded-lg bg-slate-800/60 p-3 text-xs text-slate-300">{T('Простой старт: меняйте тексты, фото, кнопки, порядок и видимость секций. Новые страницы, секции, раскладки и отступы — в «Гибкой настройке»: она бесплатна и включается одним нажатием.', 'Simple start: edit text, photos, buttons, section order and visibility. New pages, sections, layouts and spacing are in Flexible editing: it is free and turns on with one tap.')}</p>
          </>
        )}
      </div>
      {adding && pro ? (
        <Modal title={T('Библиотека секций', 'Section library')} onClose={() => setAdding(false)} wide>
          <p className="mb-3 text-xs text-slate-400">{T('Все секции совместимы со всеми шаблонами и адаптивны.', 'Every section works in every template and is responsive.')}</p>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
            {SECTION_TYPES.filter((ty) => !(ty === 'header' && site.layout.header) && !(ty === 'footer' && site.layout.footer)).map((ty: SectionType) => (
              <li key={ty}><button type="button" className="w-full rounded-xl bg-slate-950 p-3 text-left ring-1 ring-slate-800 hover:ring-indigo-400" onClick={() => { const r = addSection(site, page.id, ty); update(r.site); select(r.id); setAdding(false); }}>
                <span className="block text-sm font-semibold text-white">{loc(lang, SECTIONS[ty].label)}</span><span className="text-[11px] text-slate-500">{SECTIONS[ty].category}</span>
              </button></li>
            ))}
          </ul>
        </Modal>
      ) : null}
      <PageDialogs dialog={dialog} onClose={() => setDialog(null)} />
    </div>
  );
}

export function Editor() {
  const site = useApp((s) => s.site)!;
  const mode = useApp((s) => s.mode);
  const panel = useApp((s) => s.panel);
  const device = useApp((s) => s.device);
  const locale = useApp((s) => s.locale);
  const lang = useApp((s) => s.lang);
  const saving = useApp((s) => s.saving);
  const saveError = useApp((s) => s.saveError);
  const pageId = useApp((s) => s.pageId);
  const transferReport = useApp((s) => s.transferReport);
  const [mobileTab, setMobileTab] = useState<'canvas' | 'structure' | 'panel'>('canvas');
  // Phones: settings open in a sheet under a live strip of the site, so every change is seen at once.
  const [sheetTall, setSheetTall] = useState(false);
  const sheet = mobileTab === 'panel';
  const T = (r: string, e: string) => pick(lang, r, e);

  // On a phone the canvas starts at phone width (readable, real breakpoints); the switch stays available.
  useEffect(() => { if (window.innerWidth < 768 && getState().device === 1280) setDevice(390); }, []);

  // A tapped photo or a section picked in Structure opens Properties on phones.
  useEffect(() => {
    const show = () => { if (phone()) setMobileTab('panel'); };
    window.addEventListener(FOCUS_EVENT, show);
    window.addEventListener(SHOW_PANEL, show);
    return () => { window.removeEventListener(FOCUS_EVENT, show); window.removeEventListener(SHOW_PANEL, show); };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey) || (e.target as HTMLElement)?.closest?.('input,textarea,select')) return;
      if (e.key.toLowerCase() === 'z') { e.preventDefault(); if (e.shiftKey) redo(); else undo(); }
      if (e.key.toLowerCase() === 'y') { e.preventDefault(); redo(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="flex h-dvh flex-col bg-slate-950 text-slate-100" data-sheet={sheet ? '' : undefined}>
      <header className="flex flex-wrap items-center gap-2 border-b border-slate-800 px-3 py-2" style={{ paddingTop: 'max(0.5rem, env(safe-area-inset-top))' }}>
        <Button size="sm" variant="ghost" onClick={closeProject} aria-label={T('К проектам', 'Projects')}>←</Button>
        <p className={cls('max-w-[40vw] truncate text-sm font-semibold', sheet && 'max-md:max-w-[28vw]')}>{site.meta.name}</p>
        {saving === 'error'
          ? <>
              <Button size="sm" variant="danger" onClick={() => void flushSave()}>{T('Не сохранено — повторить', 'Not saved — retry')}</Button>
              <Button size="sm" variant="secondary" onClick={() => void downloadRecoveryCopy()}>{T('Скачать несохранённую копию', 'Download recovery copy')}</Button>
              <span role="alert" className="text-xs text-amber-300">{saveError}</span>
            </>
          : <Badge tone="slate"><span role="status" aria-live="polite">{saving === 'saving' ? T('сохранение…', 'saving…') : T('сохранено', 'saved')}</span></Badge>}
        <span className="flex-1" />
        <span className="contents max-md:hidden"><ReadinessPill onOpen={() => { select(null); setPanel('inspector'); setMobileTab('panel'); }} /></span>
        <div className={cls(sheet && 'max-md:hidden')}><div className="flex rounded-lg bg-slate-900 p-0.5 ring-1 ring-slate-800" role="group" aria-label={T('Режим редактирования', 'Editing mode')}>
          <button type="button" className={cls('rounded-md px-3 py-1 text-xs font-semibold', mode === 'beginner' ? 'bg-indigo-600 text-white' : 'text-slate-300')} data-edit-mode="beginner" onClick={() => setMode('beginner')} aria-pressed={mode === 'beginner'} title={T('Тексты, фото, кнопки, темы, порядок и видимость секций', 'Text, photos, buttons, themes, section order and visibility')}>{T('Простой старт', 'Simple start')}</button>
          <button type="button" className={cls('rounded-md px-3 py-1 text-xs font-semibold', mode === 'pro' ? 'bg-indigo-600 text-white' : 'text-slate-300')} data-edit-mode="pro" onClick={() => setMode('pro')} aria-pressed={mode === 'pro'} title={T('Плюс страницы, секции, раскладки, отступы, цвета и JSON. Бесплатно на любом тарифе', 'Adds pages, sections, layouts, spacing, colours and JSON. Free on every plan')}>{T('Гибкая настройка', 'Flexible editing')}</button>
        </div></div>
        {site.pages.length > 1 ? (
          <select aria-label={T('Страница, которую вы правите', 'Page you are editing')} title={T('Перейти на другую страницу сайта', 'Go to another page of the site')} className={cls('max-w-[44vw] truncate rounded-lg bg-slate-900 px-2 py-1 text-xs ring-1 ring-slate-800 md:max-w-[200px]', sheet && 'max-md:hidden')} value={site.pages.some((p) => p.id === pageId) ? pageId : ''} onChange={(e) => setPage(e.target.value)}>
            {site.pages.some((p) => p.id === pageId) ? null : <option value="">{T('Страница записи', 'Record page')}</option>}
            {site.pages.map((p) => <option key={p.id} value={p.id}>📄 {t(p.title, locale) || p.slug || T('Главная', 'Home')}</option>)}
          </select>
        ) : null}
        <select aria-label={T('Язык содержимого', 'Content language')} title={T('Язык текстов, которые вы сейчас правите', 'Language of the text you are editing')} className={cls('rounded-lg bg-slate-900 px-2 py-1 text-xs ring-1 ring-slate-800', sheet && 'max-md:hidden')} value={locale} onChange={(e) => setLocale(e.target.value)}>{site.meta.locales.map((l) => <option key={l}>{l}</option>)}</select>
        <div className="flex gap-0.5 max-md:hidden" role="group" aria-label="Device">
          {([390, 768, 1280] as const).map((d) => <Button key={d} size="sm" variant={device === d ? 'secondary' : 'ghost'} onClick={() => setDevice(d)} aria-pressed={device === d} aria-label={`${d === 390 ? T('Телефон', 'Phone') : d === 768 ? T('Планшет', 'Tablet') : T('Компьютер', 'Desktop')} ${d}px`} title={`${d}px`}>{d === 390 ? '📱' : d === 768 ? '▭' : '🖥'}</Button>)}
        </div>
        <Button size="sm" variant="ghost" onClick={undo} disabled={!canUndo()} aria-label={T('Отменить', 'Undo')}>↶</Button>
        <Button size="sm" variant="ghost" onClick={redo} disabled={!canRedo()} aria-label={T('Повторить', 'Redo')}>↷</Button>
        <Button size="sm" className="max-md:hidden" onClick={() => { setPanel('export'); setMobileTab('panel'); }}>{T('Экспорт', 'Export')}</Button>
      </header>
      {transferReport ? (
        <div role="status" data-transfer-report="" className="flex items-start gap-3 border-b border-slate-800 bg-indigo-500/10 px-3 py-2 text-xs text-slate-200">
          <div className="min-w-0 flex-1 space-y-0.5"><p className="font-semibold">{T('Данные компании перенесены в новый проект', 'Company data carried into the new project')}</p>{transferReport.map((line) => <p key={line}>{line}</p>)}</div>
          <Button size="sm" variant="ghost" onClick={dismissTransferReport}>{T('Понятно', 'Got it')}</Button>
        </div>
      ) : null}
      <div className={cls('flex min-h-0 flex-1', sheet && 'max-md:flex-col')}>
        <aside className={cls('min-h-0 w-full shrink-0 overflow-y-auto border-r border-slate-800 bg-slate-900/40 md:block md:w-64 md:overflow-hidden', mobileTab === 'structure' ? 'block' : 'hidden')}><Structure /></aside>
        <main className={cls('min-w-0 flex-1 md:block', mobileTab === 'canvas' || sheet ? 'block' : 'hidden', sheet && (sheetTall ? 'max-md:h-[12%] max-md:flex-none' : 'max-md:h-[30%] max-md:flex-none'))}><Canvas sheet={sheet && phone()} /></main>
        <aside className={cls('w-full shrink-0 flex-col border-l border-slate-800 bg-slate-900/40 md:flex md:w-[360px]', sheet ? 'flex max-md:min-h-0 max-md:flex-1 max-md:rounded-t-2xl max-md:border-l-0 max-md:border-t max-md:bg-slate-900 max-md:shadow-[0_-10px_30px_rgba(0,0,0,.35)]' : 'hidden')}>
          <div className="flex items-center justify-between gap-2 px-2 pt-1 md:hidden">
            <button type="button" onClick={() => setSheetTall((v) => !v)} className="flex flex-1 items-center justify-center gap-2 py-1 text-[11px] text-slate-400" aria-expanded={sheetTall}>
              <span aria-hidden="true" className="h-1.5 w-8 rounded-full bg-slate-600" />{sheetTall ? T('▼ Больше сайта', '▼ More site') : T('▲ Больше настроек', '▲ More settings')}
            </button>
            <Button size="sm" variant="ghost" onClick={() => setMobileTab('canvas')} aria-label={T('Закрыть настройки', 'Close settings')}>✕</Button>
          </div>
          <nav className="flex gap-1 border-b border-slate-800 p-2 max-md:overflow-x-auto max-md:py-1 md:flex-wrap" aria-label="Panels">
            {PANELS.map((p) => <button key={p.id} type="button" onClick={() => setPanel(p.id)} className={cls('shrink-0 rounded-md px-2 py-1 text-xs font-medium', panel === p.id ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white')} aria-current={panel === p.id ? 'page' : undefined}>{loc(lang, p)}</button>)}
          </nav>
          <div className="min-h-0 flex-1 overflow-y-auto"><PanelBody panel={panel} /></div>
          <AiReviewHost />
        </aside>
      </div>
      <nav className="grid grid-cols-3 border-t border-slate-800 bg-slate-900 md:hidden" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }} aria-label="Editor">
        {([['structure', T('Структура', 'Structure')], ['canvas', T('Холст', 'Canvas')], ['panel', T('Настройки', 'Settings')]] as const).map(([id, label]) => <button key={id} type="button" aria-pressed={mobileTab === id} className={cls('py-3 text-xs font-semibold', mobileTab === id ? 'text-indigo-300' : 'text-slate-400')} onClick={() => setMobileTab(id)}>{label}</button>)}
      </nav>
    </div>
  );
}
