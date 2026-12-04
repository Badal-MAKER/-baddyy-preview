/** In-app Terms of Use and Privacy Policy (also published in store/ for the store listings). */
import PRIVACY from '../../store/PRIVACY.md?raw';
import TERMS from '../../store/TERMS.md?raw';
import NOTICES from '../../THIRD_PARTY_NOTICES.txt?raw';
import { Modal } from './ui';

/** Contact address configured by the owner at build time (VITE_SUPPORT_EMAIL); never a non-existent placeholder. */
const SUPPORT = (import.meta.env.VITE_SUPPORT_EMAIL as string | undefined) || 'the support address shown in the app’s store listing';
const withContacts = (text: string) => text.replace(/(privacy|support)@webstudiobaddyy\.app/g, SUPPORT);

function Markdown({ text }: { text: string }) {
  return (
    <div className="space-y-3 text-sm leading-relaxed text-slate-300">
      {text.split(/\n{2,}/).map((block, i) => {
        if (block.startsWith('# ')) return <h2 key={i} className="text-lg font-bold text-white">{block.slice(2)}</h2>;
        if (block.startsWith('## ')) return <h3 key={i} className="pt-2 font-semibold text-white">{block.slice(3)}</h3>;
        if (/^- /m.test(block)) return <ul key={i} className="list-disc space-y-1 pl-5">{block.split('\n').map((l, j) => <li key={j}>{l.replace(/^- /, '').replace(/\*\*/g, '')}</li>)}</ul>;
        return <p key={i}>{block.replace(/\*\*/g, '').replace(/_/g, '')}</p>;
      })}
    </div>
  );
}

export function LegalDoc({ doc, onClose }: { doc: 'terms' | 'privacy' | 'notices'; onClose: () => void }) {
  return (
    <Modal title={doc === 'terms' ? 'Terms of Use' : doc === 'privacy' ? 'Privacy Policy' : 'Open-source licences'} onClose={onClose}>
      {doc === 'notices' ? <pre className="whitespace-pre-wrap text-[11px] leading-snug text-slate-300">{NOTICES}</pre> : <Markdown text={withContacts(doc === 'terms' ? TERMS : PRIVACY)} />}
    </Modal>
  );
}
