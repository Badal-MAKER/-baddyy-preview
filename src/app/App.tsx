import { useEffect, useState } from 'react';
import { Editor } from './Editor';
import { LicenseScreen } from './License';
import { Paywall } from './Paywall';
import { Projects } from './Projects';
import { boot, useApp } from './store';

/** Splash → projects → editor. Paywall and licence screen are global overlays. */
export function App() {
  const ready = useApp((s) => s.ready);
  const screen = useApp((s) => s.screen);
  const toast = useApp((s) => s.toast);
  const [error, setError] = useState('');
  useEffect(() => { boot().catch((e: Error) => setError(e.message)); }, []);
  if (!ready) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center bg-[#0B0B1A] text-white" role="status">
        <img src="./icon.svg" alt="" width={96} height={96} className="h-24 w-24 rounded-3xl shadow-2xl" />
        <p className="mt-6 text-2xl font-semibold tracking-tight">webstudio Baddyy</p>
        <p className="mt-2 text-sm text-slate-400">{error || '…'}</p>
      </div>
    );
  }
  return (
    <>
      {screen === 'editor' ? <Editor /> : <Projects />}
      <Paywall />
      <LicenseScreen />
      {toast ? <div className="fixed bottom-20 left-1/2 z-[60] -translate-x-1/2 rounded-xl bg-slate-800 px-4 py-3 text-sm text-white shadow-2xl ring-1 ring-slate-700 md:bottom-6" role="status">{toast}</div> : null}
    </>
  );
}
