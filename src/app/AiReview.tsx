/** Stage 6.2 — review AI changes before they touch the project: before → after per text, choose, apply as one undo step. */
import { useEffect, useMemo, useState } from 'react';
import { applyProposal, patchLabel, patchWarnings, type Proposal } from '../ai';
import { touch, type Site } from '../core';
import { getState, toast, update, useApp } from './store';
import { Button, Modal } from './ui';
import { pick } from './i18n';

export interface AiReviewState { title: string; proposal: Proposal; origin: Site; onApplied?: () => void }

/** The site's content without the save timestamp: equal = nobody edited it while the AI was working. */
const content = (s: Site) => JSON.stringify({ ...s, meta: { ...s.meta, updatedAt: '' } });

export function AiReview({ review, onClose }: { review: AiReviewState; onClose: () => void }) {
  const lang = useApp((s) => s.lang);
  const T = (r: string, e: string) => pick(lang, r, e);
  const { proposal, origin } = review;
  const warnings = useMemo(() => proposal.patches.map(patchWarnings), [proposal]);
  // A change that adds links, addresses or markup is left unticked: the user has to opt in on purpose.
  const [chosen, setChosen] = useState(() => new Set(proposal.patches.flatMap((_, i) => (warnings[i]!.length ? [] : [i]))));
  const originContent = useMemo(() => content(origin), [origin]);
  const apply = () => {
    const now = getState().site;
    if (!now || content(now) !== originContent) {
      toast(T('Сайт изменился, пока работал ИИ: изменения не применены. Запустите ИИ ещё раз.', 'The site changed while the AI was working: nothing was applied. Run the AI again.'));
      onClose();
      return;
    }
    const patches = proposal.patches.filter((_, i) => chosen.has(i));
    update(touch(applyProposal(proposal, patches)));
    review.onApplied?.();
    toast(T(`Применено изменений: ${patches.length}. Отменить — ↶`, `${patches.length} changes applied. Undo with ↶`));
    onClose();
  };
  return (
    <Modal title={review.title} onClose={onClose} wide>
      {proposal.patches.length ? (
        <>
          <p className="mb-3 text-xs text-slate-400">{T('ИИ меняет только тексты. Ссылки, изображения, структура и другие языки остаются как были. Снимите галочку, чтобы не применять изменение.', 'The AI changes texts only. Links, images, structure and other languages stay as they are. Untick a change to skip it.')}</p>
          <ul className="max-h-[55vh] space-y-2 overflow-y-auto pr-1" data-ai-review>
            {proposal.patches.map((p, i) => (
              <li key={p.path} className="rounded-lg bg-slate-950 p-3 ring-1 ring-slate-800">
                <label className="flex items-start gap-2 text-sm">
                  <input type="checkbox" className="mt-1 accent-indigo-500" checked={chosen.has(i)} onChange={(e) => setChosen((c) => { const n = new Set(c); if (e.target.checked) n.add(i); else n.delete(i); return n; })} />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[11px] text-slate-500">{patchLabel(proposal.base, p.path)} [{p.locale}]</span>
                    {p.before ? <span className="block whitespace-pre-wrap text-slate-500 line-through" data-before>{p.before}</span> : null}
                    <span className="block whitespace-pre-wrap text-slate-100" data-after>{p.after}</span>
                    {warnings[i]!.length ? <span className="mt-1 block text-xs text-amber-300" data-ai-warn>⚠ {T('ИИ добавил ссылку или разметку, которой не было', 'The AI added a link or markup that was not there')}: {warnings[i]!.join(', ')}. {T('Проверьте, прежде чем применять.', 'Check it before applying.')}</span> : null}
                  </span>
                </label>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex gap-2">
            <Button disabled={!chosen.size} data-ai-apply onClick={apply}>{T(`Применить (${chosen.size})`, `Apply (${chosen.size})`)}</Button>
            <Button variant="ghost" data-ai-discard onClick={onClose}>{T('Отклонить', 'Discard')}</Button>
          </div>
        </>
      ) : (
        <>
          <p className="mb-4 text-sm text-slate-300" role="status">{T('ИИ не предложил изменений текстов.', 'The AI proposed no text changes.')}</p>
          <Button variant="ghost" onClick={onClose}>{T('Закрыть', 'Close')}</Button>
        </>
      )}
    </Modal>
  );
}

let show: ((r: AiReviewState | null) => void) | undefined;
/** Open the review for an AI proposal (the editor mounts one AiReviewHost). */
export function openAiReview(r: AiReviewState): void { show?.(r); }

export function AiReviewHost() {
  const [review, setReview] = useState<AiReviewState | null>(null);
  useEffect(() => { show = setReview; return () => { if (show === setReview) show = undefined; }; }, []);
  return review ? <AiReview review={review} onClose={() => setReview(null)} /> : null;
}
