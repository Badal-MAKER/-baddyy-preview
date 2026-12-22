import { Component, lazy, Suspense, useEffect, useState, type ReactNode } from 'react';
import { LicenseScreen } from './License';
import { Paywall } from './Paywall';
import { Projects } from './Projects';
import { pageDoc } from './TemplatePreview';
import { pick } from './i18n';
import { Button } from './ui';
import { boot, closeProject, downloadRecoveryCopy, getState, readOnlyProject, undo, useApp } from './store';

const Editor = lazy(async () => ({ default: (await import('./Editor')).Editor }));

/** Splash → projects → editor. Paywall and licence screen are global overlays. */
export function App() {
  const ready = useApp((s) => s.ready);
  const readOnly = useApp((s) => !!s.site && readOnlyProject(s.site.id, s));
  const screen = useApp((s) => s.screen);
  const toast = useApp((s) => s.toast);
  const dirty = useApp((s) => !!s.site && (s.saving === 'saving' || s.saving === 'error'));
  const [error, setError] = useState('');
  useEffect(() => { boot().catch((e: Error) => setError(e.message)); }, []);
  useEffect(() => {
    if (!dirty) return;
    const confirmLeave = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = '';
    };
    window.addEventListener('beforeunload', confirmLeave);
    return () => window.removeEventListener('beforeunload', confirmLeave);
  }, [dirty]);
  if (!ready) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center bg-[#0B0B1A] text-white" role="status">
        <img src="./icon.svg" alt="" width={96} height={96} className="h-24 w-24 rounded-3xl shadow-2xl" />
        <p className="mt-6 text-2xl font-semibold tracking-tight">Baddy site builder</p>
        <p className="mt-2 text-sm text-slate-400">{error || '…'}</p>
      </div>
    );
  }
  return (
    <>
      {screen === 'editor' ? (readOnly ? <ReadOnlyProject /> : <EditorGuard><Suspense><Editor /></Suspense></EditorGuard>) : <Projects />}
      <Paywall />
      <LicenseScreen />
      {toast ? <div className="fixed bottom-20 left-1/2 z-[60] -translate-x-1/2 rounded-xl bg-slate-800 px-4 py-3 text-sm text-white shadow-2xl ring-1 ring-slate-700 md:bottom-6" role="status">{toast}</div> : null}
    </>
  );
}

/** An error while drawing the project must not leave a white page: the last change can be undone or the project closed. */
class EditorGuard extends Component<{ children: ReactNode }, { failed: boolean }> {
  override state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  override render() {
    if (!this.state.failed) return this.props.children;
    const T = (ru: string, en: string) => pick(getState().lang, ru, en);
    return <div role="alert" className="mx-auto flex min-h-[60dvh] max-w-md flex-col justify-center gap-3 p-6 text-slate-200">
      <h1 className="text-lg font-semibold">{T('Не удалось показать последнее изменение', 'The last change could not be shown')}</h1>
      <p className="text-sm">{T('Проект на месте. Отмените последнее изменение, и редактор откроется снова.', 'The project is still here. Undo the last change and the editor opens again.')}</p>
      <Button onClick={() => { undo(); this.setState({ failed: false }); }}>{T('Отменить изменение', 'Undo the change')}</Button>
      <Button variant="secondary" onClick={() => void downloadRecoveryCopy()}>{T('Скачать копию проекта', 'Download a copy of the project')}</Button>
      <Button variant="secondary" onClick={() => void closeProject()}>{T('К проектам', 'Back to projects')}</Button>
    </div>;
  }
}

function ReadOnlyProject() {
  const site = useApp((s) => s.site)!;
  const lng = useApp((s) => s.lang);
  const unsaved = useApp((s) => s.saving === 'saving' || s.saving === 'error');
  const [page, setPage] = useState(0);
  return <main>
    <header className="flex flex-wrap items-center gap-4 p-4">
      <button onClick={() => void closeProject()}>{pick(lng, 'К проектам', 'Back to projects')}</button>
      {unsaved ? <button onClick={() => void downloadRecoveryCopy()}>{pick(lng, 'Скачать несохранённую копию', 'Download recovery copy')}</button> : null}
      <strong>{site.meta.name} · {pick(lng, 'Только чтение', 'Read only')}</strong>
      <select aria-label={pick(lng, 'Страница', 'Page')} value={page} onChange={e => setPage(Number(e.target.value))}>
        {site.pages.map((item, i) => <option key={item.id} value={i}>{item.slug || '/'}</option>)}
      </select>
    </header>
    <iframe className="h-[85dvh] w-full" sandbox="" title={site.meta.name} srcDoc={pageDoc(site, page, false)} />
  </main>;
}
