import { pick, type UiLang } from './i18n';
/**
 * Tiny layout schematics: shown next to every section in Structure and on the layout picker, so people
 * recognise a block by its shape instead of a technical name. Shapes are drawn on a 48×30 grid.
 */
type Kind = 't' | 'h' | 'i' | 'b' | 'c' | 'a';
type Shape = [number, number, number, number, Kind];

const lines = (x: number, y: number, w: number, n: number, gap = 4): Shape[] => Array.from({ length: n }, (_, i) => [x, y + i * gap, i === n - 1 ? w * 0.7 : w, 2, 't'] as Shape);
const cards = (n: number, y = 6, h = 20): Shape[] => {
  const w = (44 - (n - 1) * 2) / n;
  return Array.from({ length: n }, (_, i) => [[2 + i * (w + 2), y, w, h, 'c'] as Shape, [4 + i * (w + 2), y + 3, w - 4, 6, 'i'] as Shape, [4 + i * (w + 2), y + 12, w - 6, 2, 't'] as Shape]).flat();
};

const P: Record<string, Shape[]> = {
  split: [[3, 7, 18, 3, 'h'], ...lines(3, 13, 18, 2), [3, 22, 9, 4, 'b'], [26, 3, 19, 24, 'i']],
  centered: [[10, 6, 28, 3, 'h'], ...lines(12, 12, 24, 2), [18, 21, 12, 4, 'b']],
  'image-bg': [[1, 1, 46, 28, 'i'], [10, 9, 28, 3, 'a'], [14, 15, 20, 2, 'a'], [18, 20, 12, 4, 'b']],
  editorial: [[3, 4, 40, 4, 'h'], [3, 10, 30, 4, 'h'], ...lines(3, 19, 20, 2), [28, 17, 17, 10, 'i']],
  tabs: [[3, 3, 10, 4, 'b'], [15, 3, 10, 4, 'c'], [27, 3, 10, 4, 'c'], ...lines(3, 12, 20, 3), [27, 11, 18, 16, 'i']],
  'photo-panel': [[1, 1, 26, 28, 'i'], [30, 8, 15, 3, 'h'], ...lines(30, 14, 15, 2), [30, 22, 9, 4, 'b']],
  grid: [0, 1, 2].flatMap((c) => [0, 1].map((r) => [3 + c * 15, 4 + r * 12, 12, 9, 'i'] as Shape)),
  inline: [0, 1, 2, 3, 4].map((c) => [2 + c * 9.2, 12, 7, 6, 'i'] as Shape),
  cards: cards(3),
  list: [0, 1, 2, 3].flatMap((r) => [[3, 5 + r * 6, 3, 3, 'b'] as Shape, [9, 5.5 + r * 6, 34, 2, 't'] as Shape]),
  bento: [[2, 3, 20, 24, 'i'], [24, 3, 22, 11, 'c'], [24, 16, 10, 11, 'c'], [36, 16, 10, 11, 'i']],
  band: [[1, 8, 46, 14, 'c'], [5, 12, 8, 4, 'h'], [20, 12, 8, 4, 'h'], [35, 12, 8, 4, 'h']],
  'image-right': [[3, 7, 18, 3, 'h'], ...lines(3, 13, 18, 3), [26, 4, 19, 22, 'i']],
  'image-left': [[3, 4, 19, 22, 'i'], [27, 7, 18, 3, 'h'], ...lines(27, 13, 18, 3)],
  masonry: [[3, 3, 12, 14, 'i'], [3, 19, 12, 8, 'i'], [18, 3, 12, 8, 'i'], [18, 13, 12, 14, 'i'], [33, 3, 12, 11, 'i'], [33, 16, 12, 11, 'i']],
  feature: [[2, 3, 28, 24, 'i'], [32, 3, 14, 11, 'i'], [32, 16, 14, 11, 'i']],
  spotlight: [[8, 4, 32, 22, 'c'], [12, 9, 24, 3, 'h'], ...lines(14, 15, 20, 2), [21, 22, 6, 2, 'b']],
  wall: [0, 1, 2, 3].flatMap((c) => [0, 1, 2].map((r) => [2 + c * 11.2, 3 + r * 8.6, 9.5, 7, 'c'] as Shape)),
  table: [[2, 4, 44, 4, 'b'], ...[0, 1, 2, 3].map((r) => [2, 10 + r * 5, 44, 1, 't'] as Shape), [16, 4, 1, 22, 't'], [31, 4, 1, 22, 't']],
  compact: [0, 1, 2].map((c) => [2 + c * 15, 10, 13, 10, 'c'] as Shape),
  accordion: [0, 1, 2, 3].flatMap((r) => [[3, 4 + r * 6.5, 42, 5, 'c'] as Shape, [40, 5.5 + r * 6.5, 3, 2, 'b'] as Shape]),
  'two-column': [...lines(3, 5, 18, 5), ...lines(27, 5, 18, 5)],
  banner: [[1, 7, 46, 16, 'b'], [5, 12, 22, 3, 'a'], [33, 12, 10, 5, 'c']],
  card: [[8, 4, 32, 22, 'c'], [13, 9, 22, 3, 'h'], ...lines(15, 15, 18, 1), [18, 19, 12, 4, 'b']],
  columns: [0, 1, 2, 3].flatMap((c) => lines(3 + c * 11, 7, 8, 4)),
  minimal: [[3, 13, 14, 3, 'h'], [24, 14, 6, 2, 't'], [32, 14, 6, 2, 't'], [40, 14, 5, 2, 't']],
  statement: [[3, 6, 42, 5, 'h'], [3, 13, 34, 5, 'h'], ...lines(3, 23, 20, 1)],
  steps: [[4, 4, 4, 4, 'b'], [12, 5, 10, 2, 't'], [26, 4, 4, 4, 'c'], [34, 5, 10, 2, 't'], ...lines(4, 14, 40, 3)],
  wide: [[2, 5, 44, 20, 'c'], [6, 9, 20, 3, 'h'], ...lines(6, 15, 24, 2), [34, 9, 9, 12, 'i']],
  timeline: [[8, 3, 1, 24, 't'], ...[0, 1, 2].flatMap((r) => [[6.5, 4 + r * 8, 4, 4, 'b'] as Shape, [14, 5 + r * 8, 28, 2, 't'] as Shape])],
  stack: [[20, 2, 8, 6, 'i'], ...[0, 1, 2].map((r) => [10, 11 + r * 6, 28, 4, 'c'] as Shape)],
  sidebar: [[2, 3, 12, 24, 'c'], ...[0, 1].flatMap((r) => [0, 1].map((c) => [17 + c * 15, 3 + r * 12.5, 13, 11, 'i'] as Shape))],
  numbered: [0, 1, 2].flatMap((r) => [[3, 4 + r * 8, 5, 5, 'h'] as Shape, [11, 5 + r * 8, 32, 2, 't'] as Shape]),
  panel: [[4, 4, 40, 22, 'c'], [8, 8, 22, 3, 'h'], ...lines(8, 14, 30, 2), [8, 20, 10, 4, 'b']],
  stacked: [[3, 4, 42, 4, 'h'], [3, 11, 42, 4, 'h'], ...lines(3, 19, 30, 2)],
  hero: [[3, 5, 30, 4, 'h'], [3, 11, 22, 4, 'h'], ...lines(3, 19, 22, 1), [3, 23, 10, 4, 'b']],
  single: [[3, 4, 18, 4, 'c'], [3, 10, 42, 16, 'c'], [6, 14, 16, 2, 't']],
  multiple: [[3, 4, 12, 4, 'b'], [17, 4, 12, 4, 'b'], [31, 4, 12, 4, 'c'], ...cards(3, 11, 16)],
  builder: [[2, 3, 26, 24, 'i'], [31, 4, 14, 3, 'h'], [31, 10, 6, 5, 'c'], [39, 10, 6, 5, 'c'], [31, 22, 14, 4, 'b']],
  catalog: cards(4),
  cart: [...lines(3, 5, 26, 4, 5), [33, 3, 12, 24, 'c'], [35, 21, 8, 4, 'b']],
  equal: [[2, 4, 21, 22, 'c'], [25, 4, 21, 22, 'c']],
  'wide-left': [[2, 4, 28, 22, 'c'], [32, 4, 14, 22, 'c']],
  'wide-right': [[2, 4, 14, 22, 'c'], [18, 4, 28, 22, 'c']],
  freeform: [[2, 3, 20, 10, 'c'], [24, 3, 22, 16, 'c'], [2, 15, 20, 12, 'c'], [24, 21, 22, 6, 'c']],
  default: [[3, 12, 10, 4, 'h'], [20, 13, 5, 2, 't'], [27, 13, 5, 2, 't'], [34, 12, 10, 4, 'b']],
  floating: [[4, 9, 40, 10, 'c'], [7, 12.5, 9, 3, 'h'], [21, 13, 5, 2, 't'], [28, 13, 5, 2, 't'], [35, 12, 7, 4, 'b']],
};

// Section type → the shape used when a template draws the block with its own layout.
const BY_TYPE: Record<string, string> = {
  header: 'default', hero: 'split', logos: 'inline', features: 'cards', stats: 'band', about: 'image-right', services: 'cards',
  gallery: 'grid', catalog: 'catalog', news: 'cards', testimonials: 'spotlight', pricing: 'cards', team: 'grid', faq: 'accordion',
  cta: 'banner', contact: 'split', footer: 'columns', quiz: 'steps', curriculum: 'accordion', schedule: 'list', links: 'stack',
  search: 'sidebar', process: 'numbered', status: 'hero', selection: 'multiple', shop: 'builder', columns: 'equal',
};

const NAMES: Record<string, [string, string]> = {
  split: ['Текст и фото рядом', 'Text beside photo'], centered: ['По центру', 'Centred'], 'image-bg': ['Фото на фоне', 'Photo background'],
  editorial: ['Журнальная', 'Editorial'], tabs: ['Вкладки', 'Tabs'], 'photo-panel': ['Фото и панель', 'Photo and panel'],
  grid: ['Сетка', 'Grid'], inline: ['В одну строку', 'Single row'], cards: ['Карточки', 'Cards'], list: ['Список', 'List'],
  bento: ['Мозаика', 'Bento'], band: ['Полоса', 'Band'], 'image-right': ['Фото справа', 'Photo on the right'], 'image-left': ['Фото слева', 'Photo on the left'],
  masonry: ['Плитка разной высоты', 'Masonry'], feature: ['Одно крупно', 'One large'], spotlight: ['Один крупно', 'Spotlight'],
  wall: ['Стена карточек', 'Wall'], table: ['Таблица', 'Table'], compact: ['Компактно', 'Compact'], accordion: ['Раскрывающийся список', 'Accordion'],
  'two-column': ['Две колонки', 'Two columns'], banner: ['Баннер', 'Banner'], card: ['Карточка', 'Card'], columns: ['Колонки ссылок', 'Link columns'],
  minimal: ['Минимально', 'Minimal'], statement: ['Крупный текст', 'Statement'], steps: ['По шагам', 'Steps'], wide: ['Широко', 'Wide'],
  timeline: ['Лента времени', 'Timeline'], stack: ['Стопка кнопок', 'Stacked links'], sidebar: ['С боковой панелью', 'Sidebar'],
  numbered: ['Нумерованные этапы', 'Numbered'], panel: ['Панель', 'Panel'], stacked: ['Строками', 'Stacked'], hero: ['Крупный заголовок', 'Large heading'],
  single: ['Один выбор', 'Single choice'], multiple: ['Несколько фильтров', 'Several filters'], builder: ['Конструктор', 'Builder'],
  catalog: ['Каталог', 'Catalogue'], cart: ['Корзина', 'Cart'], equal: ['Равные колонки', 'Equal columns'], 'wide-left': ['Широкая слева', 'Wide left'],
  'wide-right': ['Широкая справа', 'Wide right'], freeform: ['Свободная сетка', 'Free grid'], default: ['Обычная', 'Standard'], floating: ['Плавающая', 'Floating'],
};

const FILL: Record<Kind, string> = { t: '#94a3b8', h: '#e2e8f0', i: '#818cf8', b: '#4f46e5', c: 'none', a: '#ffffff' };

/** The shape for a layout id; a template's own layout (id with the template name) falls back to its section type. */
export function pictoKey(variant: string, type: string): string {
  return P[variant] ? variant : BY_TYPE[type] ?? 'centered';
}

/** Human name of a layout. A template's own layout is named as such. */
export function layoutName(variant: string, lang: UiLang): string {
  const n = NAMES[variant];
  if (n) return pick(lang, n[0], n[1]);
  return pick(lang, 'Раскладка шаблона', 'Template layout');
}

export function Picto({ variant, type, className }: { variant: string; type: string; className?: string }) {
  const shapes = P[pictoKey(variant, type)]!;
  return (
    <svg viewBox="0 0 48 30" aria-hidden="true" className={className ?? 'h-7 w-11 shrink-0'}>
      <rect x="0.5" y="0.5" width="47" height="29" rx="3" fill="#0f172a" stroke="#334155" />
      {shapes.map(([x, y, w, h, k], i) => <rect key={i} x={x} y={y} width={w} height={h} rx={k === 'c' ? 2 : 1} fill={FILL[k]} stroke={k === 'c' ? '#64748b' : undefined} strokeWidth={k === 'c' ? 0.8 : undefined} opacity={k === 'i' ? 0.75 : 1} />)}
    </svg>
  );
}
