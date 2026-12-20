/**
 * Studio UI strings. Russian and English are written in the code (`T('ru', 'en')`); Indonesian and Chinese
 * (Stage 7.2) come from dictionaries keyed by the English text, so an untranslated string falls back to English.
 */

export type UiLang = 'ru' | 'en' | 'id' | 'zh';
export const UI_LANGS: readonly UiLang[] = ['en', 'ru', 'id', 'zh'];
export const UI_LANG_NAMES: Record<UiLang, string> = { en: 'English', ru: 'Русский', id: 'Bahasa Indonesia', zh: '中文（简体）' };
export const isUiLang = (v: unknown): v is UiLang => typeof v === 'string' && (UI_LANGS as readonly string[]).includes(v);

type Dict = Readonly<Record<string, string>>;
interface Compiled { exact: Map<string, string>; patterns: { re: RegExp; to: string }[] }
const compiled = new Map<UiLang, Compiled>();
const escape = (t: string) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function compile(dict: Dict): Compiled {
  const exact = new Map<string, string>();
  const patterns: Compiled['patterns'] = [];
  for (const [en, to] of Object.entries(dict)) {
    // `{}` marks a value interpolated into the English text (`${n} pages` → `{} pages`).
    if (en.includes('{}')) patterns.push({ re: new RegExp(`^${en.split('{}').map(escape).join('([\\s\\S]*?)')}$`), to });
    else exact.set(en, to);
  }
  return { exact, patterns };
}
const DICTS: Partial<Record<UiLang, Dict>> = {};
const LOADERS: Partial<Record<UiLang, () => Promise<Dict>>> = {
  id: () => import('./i18n-id').then((m) => m.UI_ID),
  zh: () => import('./i18n-zh').then((m) => m.UI_ZH),
};
/** Load the dictionary of an interface language (a separate chunk, so the home page does not carry it). */
export async function ensureUiLang(lang: UiLang): Promise<void> {
  const load = LOADERS[lang];
  if (!load || DICTS[lang]) return;
  DICTS[lang] = await load();
  compiled.delete(lang);
}

/** The English text in the interface language: dictionary entry, else English. */
export function translate(lang: UiLang, en: string): string {
  const dict = DICTS[lang];
  if (!dict) return en;
  let c = compiled.get(lang);
  if (!c) compiled.set(lang, (c = compile(dict)));
  const hit = c.exact.get(en);
  if (hit !== undefined) return hit;
  for (const { re, to } of c.patterns) {
    const m = re.exec(en);
    if (m) { let i = 1; return to.replace(/\{-?\}/g, (slot) => { const v = m[i++] ?? ''; return slot === '{}' ? c.exact.get(v) ?? v : ''; }); } // `{-}`: a value the language does not show (an English plural ending)
  }
  return en;
}

/** `T(ru, en)` for every interface language. */
export const pick = (lang: UiLang, ru: string, en: string): string => (lang === 'ru' ? ru : lang === 'en' ? en : translate(lang, en));
/** A `{ru, en}` text from data (plans, section names, features) in the interface language. */
export function loc(lang: UiLang, o: { ru: string; en: string }): string;
export function loc(lang: UiLang, o: { ru: string; en: string } | undefined): string | undefined;
export function loc(lang: UiLang, o: { ru: string; en: string } | undefined): string | undefined { return o && pick(lang, o.ru, o.en); }
/** An English copy table (strings, and functions returning strings) in the interface language. */
export function localize<T extends object>(lang: UiLang, en: T): T {
  if (lang === 'en' || lang === 'ru') return en;
  return Object.fromEntries(Object.entries(en).map(([k, v]) => [k,
    typeof v === 'string' ? translate(lang, v) : typeof v === 'function' ? (...a: unknown[]) => { const r: unknown = (v as (...x: unknown[]) => unknown)(...a); return typeof r === 'string' ? translate(lang, r) : r; } : v,
  ])) as T;
}
/** Languages without their own branch in code (date formats, core helpers) use English. */
export const baseLang = (lang: UiLang): 'ru' | 'en' => (lang === 'ru' ? 'ru' : 'en');

const D = {
  appName: { ru: 'Baddy site builder', en: 'Baddy site builder' },
  tagline: { ru: 'Сайты уровня Senior — офлайн', en: 'Senior-grade websites, offline' },
  projects: { ru: 'Проекты', en: 'Projects' },
  newProject: { ru: 'Новый проект', en: 'New project' },
  fromTemplate: { ru: 'Из шаблона', en: 'From a template' },
  fromAi: { ru: 'По описанию (ИИ)', en: 'From a description (AI)' },
  blank: { ru: 'Пустой проект', en: 'Blank project' },
  importJson: { ru: 'Импорт site.json', en: 'Import site.json' },
  open: { ru: 'Открыть', en: 'Open' },
  delete: { ru: 'Удалить', en: 'Delete' },
  duplicate: { ru: 'Дублировать', en: 'Duplicate' },
  beginner: { ru: 'Простой старт', en: 'Simple start' },
  pro: { ru: 'Гибкая настройка', en: 'Flexible editing' },
  undo: { ru: 'Отменить', en: 'Undo' },
  redo: { ru: 'Повторить', en: 'Redo' },
  pages: { ru: 'Страницы', en: 'Pages' },
  sections: { ru: 'Секции', en: 'Sections' },
  addSection: { ru: 'Добавить секцию', en: 'Add section' },
  addPage: { ru: 'Добавить страницу', en: 'Add page' },
  inspector: { ru: 'Свойства', en: 'Properties' },
  theme: { ru: 'Тема', en: 'Theme' },
  seo: { ru: 'SEO', en: 'SEO' },
  ai: { ru: 'ИИ', en: 'AI' },
  qa: { ru: 'Проверка', en: 'QA' },
  export: { ru: 'Экспорт', en: 'Export' },
  publish: { ru: 'Публикация', en: 'Publish' },
  settings: { ru: 'Проект', en: 'Project' },
  data: { ru: 'Данные', en: 'Data' },
  plan: { ru: 'Тариф', en: 'Plan' },
  upgrade: { ru: 'Открыть тарифы', en: 'See plans' },
  locked: { ru: 'Доступно в тарифе', en: 'Available on' },
  save: { ru: 'Сохранить', en: 'Save' },
  saved: { ru: 'Сохранено', en: 'Saved' },
  close: { ru: 'Закрыть', en: 'Close' },
  cancel: { ru: 'Отмена', en: 'Cancel' },
  back: { ru: 'Назад', en: 'Back' },
  moveUp: { ru: 'Выше', en: 'Move up' },
  moveDown: { ru: 'Ниже', en: 'Move down' },
  hide: { ru: 'Скрыть', en: 'Hide' },
  show: { ru: 'Показать', en: 'Show' },
  clickToEdit: { ru: 'Кликните по тексту на холсте, чтобы изменить его', en: 'Click any text on the canvas to edit it' },
  selectSection: { ru: 'Выберите секцию на холсте или в списке слева', en: 'Select a section on the canvas or in the list' },
  restore: { ru: 'Восстановить покупки', en: 'Restore Purchases' },
  licenseKey: { ru: 'Лицензионный ключ', en: 'Licence key' },
  activate: { ru: 'Активировать', en: 'Activate' },
  backups: { ru: 'Резервные копии', en: 'Backups' },
} as const;

export type Key = keyof typeof D;
export const tr = (lang: UiLang, k: Key): string => pick(lang, D[k].ru, D[k].en);
export const detectLang = (): UiLang => {
  const l = typeof navigator !== 'undefined' ? navigator.language : '';
  return /^(ru|uk|be|kk)/i.test(l) ? 'ru' : /^(id|ms)\b/i.test(l) ? 'id' : /^zh/i.test(l) ? 'zh' : 'en';
}
