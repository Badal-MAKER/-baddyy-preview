// Шаблоны, в которых source намеренно опережает опубликованную сборку main: в source у них есть русская версия
// (данные, интерфейс и статические демо-страницы), в main русские значения совпадают с английскими.
// Для них полное сравнение с эталонами main (live-catalogue/html/export) заменено проверкой английской части
// (tests/catalogue-ahead.test.ts, эталон tests/golden/source-ahead.json из scripts/golden-ahead.mjs)
// и проверкой русской версии (tests/store-demos.test.ts). Функции ниже выполняются и в тесте, и в браузере со сборкой main,
// поэтому они самодостаточны (без замыканий и импортов).
export const SOURCE_AHEAD = ['forgefield', 'field-standard', 'object-mobile', 'shop-street-pulse', 'aura-studio', 'b2b-nova-flow', 'b2b-forgeline', 'aether-peak', 'botanical-alchemy', 'vibe-cart', 'neo-labs', 'archive-objects', 'urbankey', 'forma-homes', 'sola-quarter', 'solstice-pulse', 'vela-nila', 'mono-volt', 'azulejo-mar', 'koji', 'arcline', 'aurelia-medical', 'aura-skyline', 'chroma-live', 'forma-atelier', 'lumin-dental', 'medcore-tech', 'nova-pulse-landing', 'prism-flow', 'soiree-atelier', 'solaris-riviera', 'solis-med', 'valmont-palace'];

/** site.json для сравнения английской части: id → #0, #1…, даты → <date>, каждое {ru,en} → en. */
export function siteEnJson(site) {
  const ids = new Map();
  const walk = (v) => {
    if (Array.isArray(v)) return v.map(walk);
    if (v && typeof v === 'object') {
      const keys = Object.keys(v);
      if (keys.length === 2 && keys.includes('ru') && keys.includes('en') && typeof v.en === 'string' && typeof v.ru === 'string') return v.en;
      const out = {};
      for (const k of keys) {
        let x = v[k];
        if ((k === 'id' || k.endsWith('Id')) && typeof x === 'string') {
          if (!ids.has(x)) ids.set(x, '#' + ids.size);
          x = ids.get(x);
        } else if (typeof x === 'string' && /^\d{4}-\d\d-\d\dT\d\d:\d\d/.test(x)) x = '<date>';
        out[k] = walk(x);
      }
      return out;
    }
    return v;
  };
  return JSON.stringify(walk(site));
}

/** Нормализация перед рендером HTML — как в tests/catalogue-html.test.ts. */
export function normaliseForHtml(site) {
  const ids = new Map();
  const walk = (v) => {
    if (Array.isArray(v)) return v.map(walk);
    if (v && typeof v === 'object') {
      const o = {};
      for (const k of Object.keys(v)) {
        let x = v[k];
        if ((k === 'id' || k.endsWith('Id')) && typeof x === 'string') { if (!ids.has(x)) ids.set(x, 'n' + ids.size); x = ids.get(x); }
        else if (typeof x === 'string' && /^\d{4}-\d\d-\d\dT\d\d:\d\d/.test(x)) x = '2026-01-01T00:00:00.000Z';
        o[k] = walk(x);
      }
      return o;
    }
    return v;
  };
  return walk(site);
}

/** Английский документ без кода встроенных скриптов; JSON-данные (<script type="application/json">) остаются. */
export function stripScripts(html) {
  return html.replace(/(<script\b([^>]*)>)([\s\S]*?)(<\/script>)/g, (all, open, attrs, body, close) => (/application\/json/.test(attrs) ? all : open + close));
}
