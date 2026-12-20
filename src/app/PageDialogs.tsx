/**
 * Page management dialogs (both Beginner and Pro): rename, change URL (internal links are updated),
 * delete (links to the page are listed; the user chooses to point them home or fix them later).
 */
import { useState } from 'react';
import { changePageSlug, linksToPage, removePage, renamePage, SECTIONS, slugify, t, type Page } from '../core';
import { getState, setPage, toast, update, useApp } from './store';
import { Button, Field, Input, Modal } from './ui';
import { loc, pick } from './i18n';

export type PageDialog = { kind: 'rename' | 'url' | 'delete'; pageId: string } | null;

export function PageDialogs({ dialog, onClose }: { dialog: PageDialog; onClose: () => void }) {
  const site = useApp((s) => s.site);
  const locale = useApp((s) => s.locale);
  const lang = useApp((s) => s.lang);
  const T = (r: string, e: string) => pick(lang, r, e);
  const page = site?.pages.find((p) => p.id === dialog?.pageId);
  if (!site || !dialog || !page) return null;
  if (dialog.kind === 'rename') return <RenameDialog page={page} locale={locale} T={T} onClose={onClose} />;
  if (dialog.kind === 'url') return <UrlDialog page={page} T={T} onClose={onClose} />;
  const links = linksToPage(site, page.slug, locale);
  const other = links.filter((l) => l.where !== 'menu');
  const where = (l: (typeof links)[number]) => {
    if (l.where === 'header') return T('Шапка', 'Header');
    if (l.where === 'footer') return T('Подвал', 'Footer');
    if (l.where === 'collection') return T('Карточка в коллекции', 'Collection item');
    const p = site.pages.find((x) => x.id === l.pageId);
    const sec = p?.sections.find((x) => x.id === l.sectionId);
    return `${t(p?.title, locale).split(' — ')[0] || '/'} · ${sec ? loc(lang, SECTIONS[sec.type].label) : ''}`;
  };
  const del = (retargetLinks: boolean) => {
    update(removePage(getState().site!, page.id, { retargetLinks }));
    setPage(getState().site!.pages[0]!.id);
    toast(retargetLinks && other.length ? T(`Страница удалена; ссылок перенаправлено на главную: ${other.length}`, `Page deleted; ${other.length} links now point to Home`) : T('Страница удалена', 'Page deleted'));
    onClose();
  };
  return (
    <Modal title={T(`Удалить страницу /${page.slug}?`, `Delete page /${page.slug}?`)} onClose={onClose}>
      <p className="text-sm text-slate-300">{T('Пункты меню на эту страницу будут удалены.', 'Menu items to this page will be removed.')}</p>
      {other.length ? (
        <div className="mt-3">
          <p className="text-sm font-semibold text-amber-200">{T(`На страницу ведут ещё ссылки: ${other.length}`, `${other.length} other links point to this page:`)}</p>
          <ul className="mt-2 max-h-48 space-y-1 overflow-y-auto text-xs text-slate-300" aria-label={T('Затронутые ссылки', 'Affected links')}>
            {other.map((l, i) => <li key={i} className="rounded bg-slate-950/60 px-2 py-1 ring-1 ring-slate-800">«{l.label || l.href}» → {l.href} <span className="text-slate-500">({where(l)})</span></li>)}
          </ul>
          <p className="mt-2 text-xs text-slate-400">{T('Направьте их на главную или исправьте позже — «Проверка» покажет оставшиеся битые ссылки.', 'Point them to Home, or fix them later — QA will list the remaining broken links.')}</p>
        </div>
      ) : <p className="mt-2 text-xs text-slate-400">{T('Других ссылок на страницу нет.', 'No other links point to this page.')}</p>}
      <div className="mt-4 flex flex-wrap justify-end gap-2">
        <Button variant="ghost" onClick={onClose}>{T('Отмена', 'Cancel')}</Button>
        {other.length ? <Button variant="secondary" onClick={() => del(false)}>{T('Удалить, ссылки исправлю сам', 'Delete, I will fix the links')}</Button> : null}
        <Button variant="danger" onClick={() => del(true)}>{other.length ? T('Удалить и направить ссылки на главную', 'Delete and point links to Home') : T('Удалить страницу', 'Delete page')}</Button>
      </div>
    </Modal>
  );
}

function RenameDialog({ page, locale, T, onClose }: { page: Page; locale: string; T: (r: string, e: string) => string; onClose: () => void }) {
  const [v, setV] = useState(page.title[locale] ?? '');
  return (
    <Modal title={T('Переименовать страницу', 'Rename page')} onClose={onClose}>
      <form onSubmit={(e) => { e.preventDefault(); if (!v.trim()) return; update(renamePage(getState().site!, page.id, locale, v)); onClose(); }}>
        <Field label={T(`Название (${locale})`, `Title (${locale})`)} hint={T('Пункты меню с прежним названием тоже обновятся.', 'Menu items with the old title follow the new one.')}>{(id) => <Input id={id} value={v} onChange={(e) => setV(e.target.value)} autoFocus />}</Field>
        <div className="flex justify-end gap-2"><Button variant="ghost" type="button" onClick={onClose}>{T('Отмена', 'Cancel')}</Button><Button type="submit" disabled={!v.trim()}>{T('Сохранить', 'Save')}</Button></div>
      </form>
    </Modal>
  );
}

/** Change a page URL: validated draft, applied once; every internal link to the page follows. */
export function UrlDialog({ page, T, onClose }: { page: Page; T: (r: string, e: string) => string; onClose: () => void }) {
  const [v, setV] = useState(page.slug);
  const [err, setErr] = useState('');
  const preview = slugify(v);
  return (
    <Modal title={T('Адрес (URL) страницы', 'Page address (URL)')} onClose={onClose}>
      <form onSubmit={(e) => {
        e.preventDefault();
        const r = changePageSlug(getState().site!, page.id, v);
        if (!r.ok) { setErr(r.error === 'taken' ? T('Такой адрес уже занят.', 'This address is already used.') : r.error === 'home' ? T('Адрес главной страницы — «/».', 'The home page address is "/".') : T('Только латиница, цифры и дефисы.', 'Latin letters, digits and hyphens only.')); return; }
        update(r.site);
        toast(T(`Адрес изменён на /${preview}. Обновлено ссылок: ${r.updatedLinks}`, `Address changed to /${preview}. Links updated: ${r.updatedLinks}`));
        onClose();
      }}>
        <Field label="URL" hint={`${T('Будет', 'Will be')}: /${preview || '…'}`}>{(id) => <Input id={id} value={v} onChange={(e) => { setV(e.target.value); setErr(''); }} autoFocus aria-invalid={!!err} />}</Field>
        {err ? <p className="-mt-2 mb-3 text-xs text-rose-300" role="alert">{err}</p> : null}
        <p className="mb-3 text-xs text-slate-400">{T('Ссылки в меню, кнопках, шапке и подвале будут обновлены автоматически.', 'Links in the menu, buttons, header and footer are updated automatically.')}</p>
        <div className="flex justify-end gap-2"><Button variant="ghost" type="button" onClick={onClose}>{T('Отмена', 'Cancel')}</Button><Button type="submit">{T('Применить', 'Apply')}</Button></div>
      </form>
    </Modal>
  );
}
