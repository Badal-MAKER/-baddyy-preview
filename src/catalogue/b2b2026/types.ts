// Типы общего движка b2b2026: один рендерер + интерактив + стили, четыре многостраничных контент-пака.
// Все пользовательские строки — пары [en, ru]. Цены в RUB; английская витрина показывает USD по фиксированному курсу.

export type L = [string, string];

export interface B2BPalette {
  background: string;
  surface: string;
  text: string;
  primary: string;
  accent: string;
  muted: string;
}

export type B2BHeroVisual = 'dashboard' | 'editorial' | 'plant' | 'network' | 'photo';

/** photo — ключ фото пака (spec.photos); price 0 — цена не показывается (договорные услуги). */
export interface B2BServiceRow { icon: string; title: L; summary: L; tags: L; price: number; photo?: string }
export interface B2BCaseRow { cat: string; catLabel: L; metric: L; title: L; summary: L; photo?: string }
export interface B2BCaseFilter { key: string; label: L }
export interface B2BCalcModule { icon: string; title: L; note: L; price: number }
export interface B2BCalcPace { mult: number; label: L; days: L }
export interface B2BSpecRow { title: L; value: L; note: L }
export interface B2BLaneRow { from: L; to: L; time: L; price: number; tag: L }
export interface B2BStepRow { title: L; summary: L }
export interface B2BStat { value: L; label: L }

/** Тарифная сетка SaaS: переключатель месяц/год — «изюминка» ценообразования. */
export interface B2BPricingTier { name: L; blurb: L; monthly: number; annual: number; cta: L; hot?: boolean; features: L[] }
export interface B2BPricing { eyebrow: L; heading: L; intro: L; monthlyLabel: L; annualLabel: L; annualNote: L; tiers: B2BPricingTier[] }

/** Мысли-лидерство: гейт на скачивание отчёта (email в обмен на PDF) — PR-приём захвата лидов. */
export interface B2BInsightRow { tag: L; date: L; title: L; summary: L; cta: L }
export interface B2BInsights { eyebrow: L; heading: L; intro: L; gateHeading: L; gateText: L; gatePlaceholder: L; gateCta: L; gateSuccess: L; rows: B2BInsightRow[] }

/** Новостная лента / пресс-архив. */
export interface B2BNewsRow { date: L; tag: L; title: L; summary: L }
export interface B2BNews { eyebrow: L; heading: L; intro: L; rows: B2BNewsRow[] }

/** Конфигуратор мгновенной сметы: процесс × материал × объём → цена сразу. */
export interface B2BQuoteOption { label: L; mult: number }
export interface B2BQuoteRow { label: L; options: B2BQuoteOption[] }
export interface B2BQuote {
  eyebrow: L; heading: L; intro: L; basePrice: number;
  rows: B2BQuoteRow[];
  volumeLabel: L; volumeUnit: L; volumes: B2BQuoteOption[];
  estimateLabel: L; cta: L; note: L;
}

/** Виджет трекинга: ввод номера → анимированный прогресс по этапам маршрута. */
export interface B2BTrack {
  eyebrow: L; heading: L; intro: L;
  placeholder: L; cta: L; invalidNote: L;
  stages: L[];
  resultPrefix: L;
}

export type B2BSection =
  | { kind: 'services'; eyebrow: L; heading: L; intro: L; selectLabel: L; rows: B2BServiceRow[] }
  | { kind: 'cases'; eyebrow: L; heading: L; intro?: L; filterAll: L; filters: B2BCaseFilter[]; rows: B2BCaseRow[] }
  | { kind: 'calc'; eyebrow: L; heading: L; intro: L; paceLabel: L; estimateLabel: L; timelineLabel: L; roiIntro: L; roiText: L; minNote: L; cta: L; modules: B2BCalcModule[]; pace: B2BCalcPace[]; avgCheck: number; minClients: number }
  | { kind: 'specs'; eyebrow: L; heading: L; intro: L; rows: B2BSpecRow[]; certs: L[] }
  | { kind: 'lanes'; eyebrow: L; heading: L; intro: L; rows: B2BLaneRow[]; stats: B2BStat[]; unitLabel: L }
  | { kind: 'steps'; eyebrow: L; heading: L; intro: L; rows: B2BStepRow[] }
  | { kind: 'pricing'; data: B2BPricing }
  | { kind: 'insights'; data: B2BInsights }
  | { kind: 'news'; data: B2BNews }
  | { kind: 'quote'; data: B2BQuote }
  | { kind: 'track'; data: B2BTrack };

/** Внутренняя страница: заголовок + секции. */
export interface B2BInnerPage { eyebrow: L; title: L; sub: L; sections: B2BSection[] }

export interface B2BSpec {
  id: string;
  name: L;
  description: L;
  palette: B2BPalette;
  dark?: boolean;
  heroVisual: B2BHeroVisual;
  /** Фото пака: ключ → подпись (alt). Файлы: /assets/img/<id>-<ключ>.webp. Нужны для heroVisual 'photo' и row.photo. */
  photos?: Record<string, L>;
  heroPhoto?: string;
  /** Дополнительный CSS пака (добавляется после общих стилей; другие паки не затрагивает). */
  extraCss?: string;
  brandShort: string;
  /** Навигация: label + абсолютный путь (/services). Home — '/'. */
  nav: { label: L; href: string }[];
  navCta: L;
  hero: {
    pill: L; h1a: L; h1b: L; sub: L;
    ctaPrimary: L; ctaPrimaryHref: string; ctaSecondary: L; ctaSecondaryHref: string;
    metrics: B2BStat[];
    kpi: { caption: L; value: L; tag: L };
  };
  trust: { label: L; logos: L[] };
  /** Секции главной страницы (после hero+trust). */
  home: B2BSection[];
  /** Внутренние страницы: slug → страница. */
  pages: Record<string, B2BInnerPage>;
  cta: {
    heading: L; text: L;
    namePlaceholder: L; contactPlaceholder: L; summaryPlaceholder: L;
    submit: L; sending: L; success: L; error: L;
  };
  footer: L;
}

export const B2B_RATE = 1 / 92;
