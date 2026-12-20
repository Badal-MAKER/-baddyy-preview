/**
 * Photo crop: a fixed frame with the block's own proportions; the photo is dragged and zoomed under it
 * (the model people know from phone galleries and the big site builders). «Apply» writes a new cropped
 * file, so the photo fits every template and every export exactly; «Keep whole photo» skips cropping.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { Button, Modal, cls } from './ui';
import { pick, type UiLang } from './i18n';

export interface CropResult { dataUrl: string; width: number; height: number }

const PRESETS: { id: string; ratio?: number; ru: string; en: string }[] = [
  { id: 'slot', ru: 'Как в блоке', en: 'Fit the block' },
  { id: 'free', ru: 'Как в оригинале', en: 'Original' },
  { id: '16:9', ratio: 16 / 9, ru: '16:9', en: '16:9' },
  { id: '4:3', ratio: 4 / 3, ru: '4:3', en: '4:3' },
  { id: '1:1', ratio: 1, ru: '1:1', en: '1:1' },
  { id: '3:4', ratio: 3 / 4, ru: '3:4', en: '3:4' },
];

const MAX_SIDE = 2400;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

export function CropDialog({ src, slotAspect, lang, onApply, onKeep, onClose }: {
  src: string; slotAspect?: number; lang: UiLang;
  onApply: (r: CropResult) => void; onKeep?: () => void; onClose: () => void;
}) {
  const T = (r: string, e: string) => pick(lang, r, e);
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [failed, setFailed] = useState(false);
  const [preset, setPreset] = useState(slotAspect ? 'slot' : 'free');
  const [zoom, setZoom] = useState(1);
  const [center, setCenter] = useState({ x: 0.5, y: 0.5 });
  const drag = useRef<{ x: number; y: number; cx: number; cy: number } | null>(null);
  const pinch = useRef<{ d: number; z: number } | null>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());

  useEffect(() => {
    const i = new Image();
    if (!src.startsWith('data:')) i.crossOrigin = 'anonymous';
    i.onload = () => setImg(i);
    i.onerror = () => setFailed(true);
    i.src = src;
  }, [src]);

  const ratio = useMemo(() => {
    if (!img) return 1;
    if (preset === 'slot' && slotAspect) return slotAspect;
    return PRESETS.find((p) => p.id === preset)?.ratio ?? img.naturalWidth / img.naturalHeight;
  }, [img, preset, slotAspect]);

  // Frame size on screen: fits the dialog width and 55% of the viewport height.
  const vw = typeof window === 'undefined' ? 1024 : window.innerWidth;
  const vh = typeof window === 'undefined' ? 800 : window.innerHeight;
  const maxW = Math.min(620, vw - (vw < 640 ? 72 : 120));
  const maxH = vh * (vw < 640 ? 0.34 : 0.48);
  const fw = Math.max(120, Math.min(maxW, maxH * ratio));
  const fh = fw / ratio;

  const nw = img?.naturalWidth ?? 1, nh = img?.naturalHeight ?? 1;
  const scale = Math.max(fw / nw, fh / nh) * zoom;
  const dw = nw * scale, dh = nh * scale;
  const cx = clamp(center.x, fw / (2 * dw), 1 - fw / (2 * dw));
  const cy = clamp(center.y, fh / (2 * dh), 1 - fh / (2 * dh));
  const srcW = fw / scale, srcH = fh / scale;
  const outScale = Math.min(1, MAX_SIDE / Math.max(srcW, srcH));
  const outW = Math.round(srcW * outScale), outH = Math.round(srcH * outScale);

  const onDown = (e: React.PointerEvent) => {
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      pinch.current = { d: Math.hypot(a!.x - b!.x, a!.y - b!.y), z: zoom };
      drag.current = null;
    } else drag.current = { x: e.clientX, y: e.clientY, cx, cy };
  };
  const onMove = (e: React.PointerEvent) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinch.current && pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      setZoom(clamp(pinch.current.z * Math.hypot(a!.x - b!.x, a!.y - b!.y) / pinch.current.d, 1, 4));
      return;
    }
    if (!drag.current) return;
    setCenter({ x: drag.current.cx - (e.clientX - drag.current.x) / dw, y: drag.current.cy - (e.clientY - drag.current.y) / dh });
  };
  const onUp = (e: React.PointerEvent) => {
    pointers.current.delete(e.pointerId);
    if (pointers.current.size < 2) pinch.current = null;
    if (!pointers.current.size) drag.current = null;
  };
  const nudge = (dx: number, dy: number) => setCenter({ x: cx + dx / dw, y: cy + dy / dh });

  const apply = () => {
    if (!img) return;
    const c = document.createElement('canvas');
    c.width = outW; c.height = outH;
    const g = c.getContext('2d')!;
    g.imageSmoothingQuality = 'high';
    g.drawImage(img, cx * nw - srcW / 2, cy * nh - srcH / 2, srcW, srcH, 0, 0, outW, outH);
    let url = c.toDataURL('image/webp', 0.86);
    if (!url.startsWith('data:image/webp')) url = c.toDataURL('image/jpeg', 0.88);
    onApply({ dataUrl: url, width: outW, height: outH });
  };

  return (
    <Modal title={T('Кадрирование фото', 'Crop photo')} onClose={onClose} wide>
      {failed ? <p className="text-sm text-rose-300" role="alert">{T('Не удалось открыть фото для кадрирования.', 'This photo could not be opened for cropping.')}</p> : !img ? <p className="text-sm text-slate-400">{T('Загрузка фото…', 'Loading photo…')}</p> : (
        <div>
          <p className="mb-3 text-xs text-slate-400">{T('Перетащите фото, чтобы выбрать кадр. Приближение — ползунок, колёсико мыши или два пальца. В рамке — то, что увидят посетители.', 'Drag the photo to choose the frame. Zoom with the slider, the mouse wheel or two fingers. What is inside the frame is what visitors see.')}</p>
          <div className="mb-3 flex flex-wrap gap-1" role="group" aria-label={T('Пропорции кадра', 'Frame proportions')}>
            {PRESETS.filter((p) => p.id !== 'slot' || slotAspect).map((p) => (
              <button key={p.id} type="button" aria-pressed={preset === p.id} onClick={() => { setPreset(p.id); setZoom(1); }} className={cls('rounded-md px-3 py-1.5 text-xs font-semibold ring-1', preset === p.id ? 'bg-indigo-600 text-white ring-indigo-600' : 'ring-slate-700 text-slate-300')}>{T(p.ru, p.en)}</button>
            ))}
          </div>
          <div className="flex justify-center overflow-hidden rounded-xl p-4" style={{ background: '#0f172a' }}>
          <div
            className="relative touch-none select-none overflow-hidden rounded-md outline outline-2 outline-white [cursor:grab] active:[cursor:grabbing]"
            style={{ width: fw, height: fh, background: '#1e293b' }}
            tabIndex={0}
            role="application"
            aria-label={T('Кадр фото: перетащите или используйте стрелки', 'Photo frame: drag or use the arrow keys')}
            onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}
            onWheel={(e) => setZoom((z) => clamp(z * (e.deltaY < 0 ? 1.08 : 1 / 1.08), 1, 4))}
            onKeyDown={(e) => {
              const k = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] }[e.key];
              if (k) { e.preventDefault(); nudge(-k[0]!, -k[1]!); }
              if (e.key === '+' || e.key === '=') setZoom((z) => clamp(z * 1.1, 1, 4));
              if (e.key === '-') setZoom((z) => clamp(z / 1.1, 1, 4));
            }}
          >
            <img src={src} alt="" draggable={false} className="pointer-events-none absolute max-w-none" style={{ width: dw, height: dh, left: fw / 2 - cx * dw, top: fh / 2 - cy * dh }} />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.35) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.35) 1px,transparent 1px)', backgroundSize: `${fw / 3}px ${fh / 3}px`, backgroundPosition: '-1px -1px' }} />
          </div>
          </div>
          <label className="mt-4 flex items-center gap-3 text-xs text-slate-300">
            <span className="w-20 shrink-0">{T('Приближение', 'Zoom')}</span>
            <input type="range" min={1} max={4} step={0.01} value={zoom} onChange={(e) => setZoom(Number(e.target.value))} className="w-full accent-indigo-500" />
          </label>
          <p className="mt-2 text-[11px] text-slate-400">{T('Итоговый файл', 'Result')}: {outW}×{outH} px{outW < 900 && preset !== '1:1' && preset !== '3:4' ? T(' — маловато для широкого блока, фото может выглядеть размытым.', ' — small for a wide block; the photo may look soft.') : ''}</p>
          <div className="sticky bottom-0 -mx-1 mt-3 flex flex-wrap justify-end gap-2 bg-slate-900 px-1 py-2">
            <Button size="sm" variant="ghost" onClick={onClose}>{T('Отмена', 'Cancel')}</Button>
            {onKeep ? <Button size="sm" variant="secondary" onClick={onKeep}>{T('Оставить без обрезки', 'Keep whole photo')}</Button> : null}
            <Button size="sm" onClick={apply}>{T('Применить кадр', 'Apply crop')}</Button>
          </div>
        </div>
      )}
    </Modal>
  );
}
