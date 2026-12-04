# webstudio Baddyy — архитектура

Идентификатор пакета: `com.webstudiobaddyy.app` · Название продукта (везде строго): **webstudio Baddyy**

## 1. Принципы

1. **Единый источник истины — `site.json`.** Холст, превью, экспорт, админка и аудитор работают с одной валидируемой моделью (`src/core/schema.ts`, Zod → JSON Schema).
2. **Чистое ядро без UI и платформы.** `src/core`, `src/ai`, `src/export`, `src/qa`, `src/publish` — чистый TypeScript без React, DOM и API платформ; полностью покрыты unit-тестами в Node.
3. **Платформа — через адаптеры.** `src/platform` даёт единый интерфейс (`Platform`) с реализациями: Web (IndexedDB/localStorage), Tauri (Windows: файловая система, диалоги, HTTP без CORS), Capacitor (iOS/Android: Filesystem, Share, CapacitorHttp).
4. **Один рендерер — три экспорта.** Секции описываются один раз как чистые функции `данные → VNode`. VNode сериализуется в HTML (превью и HTML-экспорт), в HTML с PHP-вставками (PHP-экспорт) и в React-элементы (исходники рендерера копируются в Next.js-проект, поэтому админка Next.js редактирует тот же JSON).
5. **Аудитор проверяет реальный результат.** QA работает по файлам, которые реально уйдут на хостинг, а Auto-Fix правит `site.json`, после чего экспорт и аудит повторяются до «0 ошибок».

## 2. Слои и модули

```
webstudio-baddyy/
├─ src/
│  ├─ core/                 ЯДРО (чистый TS)
│  │  ├─ schema.ts          Zod-схема site.json, типы, parseSite(), миграции версий
│  │  ├─ ids.ts             генерация id, slugify
│  │  ├─ tokens.ts          дизайн-токены, темы-пресеты, CSS-переменные, контраст WCAG
│  │  ├─ sections/          реестр секций: метаданные, поля, значения по умолчанию, render()
│  │  ├─ render/            VNode, h(), сериализаторы HTML; renderPage(), контекст (html|php)
│  │  ├─ guardrails.ts      Design Guardrails: ограничения сетки/адаптива/текста/контраста
│  │  ├─ templates/         6 тематических эталонных шаблонов (совместимые секции)
│  │  ├─ ops.ts             иммутабельные операции редактирования (add/move/update/remove)
│  │  └─ history.ts         undo/redo, снапшоты автобэкапа, откат
│  ├─ ai/                   ОФЛАЙН ИИ
│  │  ├─ client.ts          OpenAI-совместимый клиент (Ollama/LM Studio), проверка связи, модели, ошибки
│  │  ├─ json.ts            извлечение и ремонт JSON из ответа модели
│  │  └─ tasks.ts           структура сайта, тексты, переводы, SEO, alt, схема админки
│  ├─ export/               МУЛЬТИ-ЭКСПОРТ
│  │  ├─ files.ts           FileMap, общие файлы (robots, sitemap, manifest, JSON-LD)
│  │  ├─ html.ts            HTML5 + Tailwind CSS (предсобранный) + JS
│  │  ├─ php.ts             HTML + PHP + SQLite/JSON, /admin, формы
│  │  ├─ next.ts            Next.js App Router + TS + Tailwind + Metadata API + /admin
│  │  ├─ assets/            исходники, копируемые в экспорт (PHP, JS, Tailwind input)
│  │  └─ zip.ts             упаковка в ZIP (fflate)
│  ├─ qa/                   АУДИТОР
│  │  ├─ html-parse.ts      лёгкий толерантный HTML-парсер (без зависимостей)
│  │  ├─ rules/             правила: links, markup, responsive, seo, cwv, a11y, security
│  │  ├─ audit.ts           audit(FileMap) → Report
│  │  ├─ autofix.ts         Auto-Fix по site.json
│  │  └─ cycle.ts           цикл «экспорт → аудит → фикс → перепроверка» до готовности
│  ├─ publish/              МАСТЕР ПУБЛИКАЦИИ И ДОМЕНА
│  │  ├─ domain.ts          валидация домена, план DNS (A/AAAA/CNAME), редиректы
│  │  ├─ dns.ts             проверка записей через DNS-over-HTTPS
│  │  └─ hosting.ts         инструкции для хостингов + сниппеты (.htaccess, nginx, vercel.json)
│  ├─ platform/             АДАПТЕРЫ
│  │  ├─ types.ts           интерфейс Platform
│  │  ├─ web.ts · tauri.ts · capacitor.ts
│  │  └─ index.ts           автоопределение платформы
│  ├─ app/                  UI (React + Tailwind)
│  │  ├─ store.ts           состояние редактора (useSyncExternalStore), автосохранение
│  │  ├─ i18n.ts            ru / en интерфейс
│  │  ├─ screens/           Splash, Projects, NewProject, Editor
│  │  └─ panels/            Pages, Sections, Inspector (Новичок/Профи), Tokens, Code, AI, QA, Export, Publish
│  └─ main.tsx
├─ src-tauri/               Windows-оболочка (Tauri 2): tauri.conf.json, capabilities, Rust main
├─ capacitor.config.ts      iOS/Android-оболочка (Capacitor 8)
├─ android/ · ios/          нативные проекты (генерируются `npx cap add`, брендинг пропатчен)
├─ public/manifest.json     PWA-манифест
├─ store/                   метаданные App Store / Google Play, политика приватности, разрешения
├─ resources/               исходная иконка и splash (SVG) → генерация всех размеров
├─ scripts/                 сборка Tailwind-CSS для экспорта, генерация иконок, e2e-сценарии
└─ tests/                   unit + интеграционные тесты (Vitest)
```

Направление зависимостей (проверяется ESLint `no-restricted-imports`):
`app → (core, ai, export, qa, publish, platform)`; `qa → (core, export)`; `export → core`; `ai → core`; `core → ∅`.

## 3. Схема `site.json` (v1)

```jsonc
{
  "$schema": "https://webstudiobaddyy.app/schema/site.v1.json",
  "version": 1,
  "id": "prj_x7k2",
  "meta": {
    "name": "Corvane Trading",                // название сайта / бренда (пример вымышленный)
    "baseUrl": "https://www.example.com",     // канонический домен (без слеша в конце)
    "defaultLocale": "en",
    "locales": ["en", "ru"],                  // мультиязычность (hreflang)
    "templateId": "b2b-commodities",
    "createdAt": "2026-11-28T00:00:00.000Z",
    "updatedAt": "2026-11-28T00:00:00.000Z"
  },
  "theme": {                                  // дизайн-токены
    "preset": "emerald",
    "colors": { "primary": "#1D4E89", "secondary": "#0F2E52", "accent": "#E8A33D",
                "background": "#FFFFFF", "surface": "#F4F7F6", "text": "#0F1A19", "muted": "#51605E" },
    "fonts": { "heading": "system-sans", "body": "system-sans" },
    "radius": "md",                           // none|sm|md|lg|full
    "spacing": "comfortable",                 // compact|comfortable|spacious
    "container": 1200                         // px, 960..1440
  },
  "seo": {
    "organization": { "type": "Organization", "name": "…", "logo": "/assets/logo.svg",
                      "email": "…", "phone": "…", "address": "…", "sameAs": ["https://…"] },
    "ogImage": "/assets/og.png",
    "twitter": "@handle"
  },
  "navigation": [{ "label": { "en": "About" }, "href": "/about" }],
  "pages": [{
    "id": "pg_home",
    "slug": "",                               // "" = главная, иначе "about", "news" …
    "title": { "en": "…" },                   // <title>, 10–60 символов
    "description": { "en": "…" },             // meta description, 50–160 символов
    "noindex": false,
    "sections": [{
      "id": "sec_hero1",
      "type": "hero",                         // тип из реестра секций (совместим между шаблонами)
      "variant": "split",                     // вариант раскладки секции
      "props": { "heading": { "en": "…" }, "image": { "src": "…", "alt": { "en": "…" }, "width": 1600, "height": 900 } },
      "style": { "background": "surface", "paddingY": "lg", "columns": 3, "align": "left" },
      "attrs": { "id": "hero", "className": "", "data": { "track": "hero" } },   // Профи: кастомные атрибуты
      "hidden": false
    }]
  }],
  "collections": [{                           // данные для каталога/новостей (и админки)
    "id": "news", "label": { "en": "News" },
    "fields": [{ "key": "title", "type": "text", "required": true, "localized": true }],
    "items": [{ "id": "it_1", "slug": "first-post", "data": { "title": { "en": "…" } }, "publishedAt": "…" }]
  }],
  "forms": [{ "id": "contact", "fields": [{ "name": "email", "type": "email", "required": true, "label": { "en": "Email" } }],
              "successMessage": { "en": "Thank you!" }, "endpoint": "" }],
  "admin": {
    "enabled": true,                          // включить /admin в экспорте
    "sections": ["pages", "collections", "seo", "leads", "backups"],
    "backupsKeep": 20
  },
  "settings": { "analytics": false, "cookieBanner": false, "lang404": "en" }
}
```

Локализуемые строки — объект `{ [locale]: string }` (тип `LText`). Изображения — `{ src, alt: LText, width, height, priority? }`; `width/height` обязательны (CLS). Полная машинно-читаемая схема генерируется командой `npm run schema` в `schema/site.v1.json`.

## 4. Реестр секций (общий для всех шаблонов)

`header`, `hero`, `logos`, `features`, `stats`, `about`, `services`, `gallery`, `catalog` (коллекция), `news` (коллекция), `testimonials`, `pricing`, `team`, `faq`, `cta`, `contact` (форма), `footer`, а также (дополнение №3) `quiz` (пошаговый квиз-калькулятор), `curriculum` (программа курса), `schedule` (расписание по дням и залам), `links` (Link-in-Bio), `search` (поиск и рубрики базы знаний) — всего 22.

Шаблоны (13): B2B/сырьё, SaaS, e-commerce, недвижимость, агентство, ресторан, клиника, лендинг с квизом, онлайн-школа, медиа/база знаний, мероприятие, портфолио, Link-in-Bio.

Каждая секция в реестре: `type`, `label`, `category`, `variants[]`, `fields` (описание полей для инспектора: text/richtext/image/list/link/collection/form), `defaults()`, `limits` (для Guardrails), `render(section, ctx) → VNode`. Шаблон — это лишь набор страниц из секций реестра + тема, поэтому секцию из любого шаблона можно вставить в любой другой.

## 5. Режимы

| | Новичок | Профи |
|---|---|---|
| Старт | шаблон или «опишите сайт» (ИИ) | то же + пустой проект, импорт `site.json` |
| Тексты | правка прямо на холсте | на холсте + инспектор, все локали |
| Дизайн | темы-пресеты, вариант секции | токены (цвета, шрифты, радиусы, отступы, контейнер), сетка/колонки/отступы секции |
| Структура | добавить/переставить готовые секции | + атрибуты (id, классы, data-*), видимость |
| Данные | — | редактор коллекций (поля/схема), формы, JSON-код секции и всего сайта |
| Guardrails | применяются автоматически (исправляют) | показываются предупреждениями |

## 6. ИИ-ассистент (офлайн)

- Протокол: OpenAI-совместимый (`GET /v1/models`, `POST /v1/chat/completions`); Ollama `http://localhost:11434/v1`, LM Studio `http://localhost:1234/v1`; для телефона — адрес ПК в локальной сети (`http://192.168.x.x:11434/v1`).
- Проверка связи → список моделей → выбор; классификация ошибок: `offline` (сервер не запущен), `cors`, `timeout`, `http_4xx/5xx`, `model_not_found`, `bad_response`, с понятными подсказками (как запустить Ollama, `OLLAMA_HOST=0.0.0.0`, `OLLAMA_ORIGINS`).
- Задачи: структура сайта (валидируется схемой, недопустимое заменяется значениями по умолчанию), тексты секции, перевод на локаль, SEO title/description, alt-тексты, схема разделов админки (коллекции и поля).
- Транспорт: Tauri — `plugin-http` (без CORS), Capacitor — `CapacitorHttp` (без CORS, cleartext для LAN разрешён), Web — `fetch`.

## 7. Экспорт

| Цель | Что получается | Админка |
|---|---|---|
| `html` | статические страницы, `assets/site.css` (предсобранный Tailwind + токены), `assets/site.js`, sitemap, robots, 404, manifest, исходник Tailwind для пересборки | нет (только формы на внешний endpoint/mailto) |
| `php` | страницы `.php`, `inc/` (SQLite через PDO с откатом на JSON), `api/form.php`, `admin/` | контент-оверрайды, коллекции, SEO, заявки, бэкапы/откат; `password_hash`, CSRF, сессии, honeypot + time-trap + rate-limit, `.htaccess` |
| `next` | Next.js App Router + TS + Tailwind, `generateMetadata`, `sitemap.ts`, `robots.ts`, `content/site.json`, общий рендерер | `/admin` (scrypt-хэш, подписанная cookie, CSRF Origin+token, бэкапы/откат), `/api/lead` с антиспамом |

Всё упаковывается в ZIP. `/admin` всегда закрыт в `robots.txt` и помечен `noindex`.

## 8. QA-аудитор (Google + Zero Errors)

Правила (severity `error` | `warning` | `info`), каждое со ссылкой на источник Google/WCAG и признаком `fixable`:
- **links** — внутренние ссылки и якоря существуют, `target=_blank` → `rel="noopener"`, нет пустых `href`;
- **markup** — doctype, `lang`, charset, баланс тегов, дубли `id`, вложенные интерактивные элементы;
- **responsive** — viewport, отзывчивые сетки, нет фиксированных широких размеров; в приложении — визуальная проверка в iframe 360/768/1280 (горизонтальный скролл);
- **seo** — уникальные title (10–60) и description (50–160), один H1, порядок H1–H3, canonical (абсолютный), hreflang, sitemap.xml со всеми страницами, robots.txt (+sitemap, `/admin` закрыт), JSON-LD (валидный JSON, `@context`, `@type`), Open Graph;
- **cwv** — LCP (hero без lazy, `fetchpriority=high`, preload), CLS (`width/height`, `font-display`), INP (бюджет JS, `defer`), вес страницы;
- **a11y** — alt, имена кнопок/ссылок, label у полей, контраст токенов;
- **security** — CSRF/honeypot в формах, нет `javascript:` ссылок, `/admin` noindex.

Цикл: `export → audit → autofix(site.json) → export → audit …` (до 5 раундов) → статус `ready` (0 ошибок) или список того, что требует решения человека (например, не задан домен).

## 9. План кросс-платформенной сборки

| Платформа | Оболочка | Команды | Выход |
|---|---|---|---|
| Web/PWA | Vite | `npm run build` | `dist/` |
| Windows | Tauri 2 (WebView2) | `npm run tauri:build` (на Windows; нужен Rust + MSVC) | `.msi` (WiX) и `-setup.exe` (NSIS) в `src-tauri/target/release/bundle/` |
| Android | Capacitor 8 | `npm run build && npx cap sync android` → Android Studio → *Generate Signed Bundle* | `.aab` для Google Play |
| iOS | Capacitor 8 | на macOS: `npm run build && npx cap sync ios` → Xcode → *Archive* → App Store Connect | `.ipa` через Xcode Organizer |

Подготовка к сторам: иконки и splash генерируются из `resources/` (`npm run assets`), метаданные/описания/ключевые слова/политика приватности/обоснование разрешений — `store/`. Разрешения минимальны: сеть (локальный ИИ и публикация), локальная сеть iOS (`NSLocalNetworkUsageDescription`), фото — только по выбору пользователя (`NSPhotoLibraryUsageDescription`). Сбор данных: нет (App Privacy «Data Not Collected»).

## 10. Тарифы и права доступа (`entitlements`) — ТЗ v2

Единственный источник прав — `src/billing/entitlements.ts`: `entitlementsFor(state)` превращает активную покупку в объект прав. Его читают UI (кнопки, режим «Профи», панели) и сервисный слой `src/app/gates.ts`, который выполняет платные операции (экспорт, `/admin`, white-label, лимиты языков) и отказывает без нужного тарифа; экспортёры остаются чистыми функциями и получают только производные опции. Состояние покупки после запуска пересчитывается из ответов провайдеров (магазин, проверка ключа), а не берётся из локального кэша. Покупка, восстановление или ввод ключа обновляют состояние → права пересчитываются мгновенно (без перезапуска). Просроченная подписка → `free`, проекты не удаляются и не блокируются (только недоступны платные действия).

| Право (`Feature`) | free | pro_monthly / pro_yearly | studio_monthly / studio_yearly | lifetime |
|---|:-:|:-:|:-:|:-:|
| Все 13 шаблонов, режим «Новичок», правка на холсте, темы, Guardrails | ✅ | ✅ | ✅ | ✅ |
| Проектов на устройстве (`projects.max`) | 2 | 25 | ∞ | ∞ |
| Языков в проекте (`locales.max`) | 2 | ∞ | ∞ | ∞ |
| Режим «Профи» (`mode.pro`): сетки, токены, атрибуты, JSON, параметры экспорта | — | ✅ | ✅ | ✅ |
| ИИ базовый (`ai.basic`): тексты секций, SEO-метатеги, alt | ✅ | ✅ | ✅ | ✅ |
| ИИ расширенный (`ai.advanced`): сайт по описанию, перевод всего сайта, схема админки | — | ✅ | ✅ | ✅ |
| Экспорт HTML + Tailwind + JS (`export.html`) | ✅ | ✅ | ✅ | ✅ |
| Экспорт HTML + PHP/SQLite (`export.php`) | — | ✅ | ✅ | ✅ |
| Экспорт Next.js (`export.next`) | — | — | ✅ | ✅ |
| Админка `/admin` в экспорте (`admin`) | — | — | ✅ | ✅ |
| QA-аудит: полный отчёт (`qa.audit`) | ✅ | ✅ | ✅ | ✅ |
| Auto-Fix + цикл перепроверки (`qa.autofix`) | — | ✅ | ✅ | ✅ |
| Без пометки «Made with webstudio Baddyy» (`branding.remove`) | — | ✅ | ✅ | ✅ |
| White-label админки (своё название в `/admin`, поле «Название в админке») (`admin.whiteLabel`) | — | — | ✅ | ✅ |
| ZIP, мастер публикации и домена | ✅ | ✅ | ✅ | ✅ |

Каталог цен (ориентир; на iOS/Android Paywall всегда показывает **локализованную цену из магазина**):

| Продукт | Период | Цена | Продление |
|---|---|---|---|
| `pro_monthly` | 1 месяц | $9.99 | автопродление, отмена в любой момент в настройках магазина |
| `pro_yearly` | 1 год | $79.99 | автопродление |
| `studio_monthly` | 1 месяц | $24.99 | автопродление |
| `studio_yearly` | 1 год | $199.99 | автопродление |
| `lifetime` | бессрочно | $349.99 разово | без продления; права Studio навсегда для одного пользователя, все обновления 1.x |

Провайдеры покупок (`src/billing/providers/*`), общий интерфейс `BillingProvider { products, purchase, restore, manage }`:
- **RevenueCat** (`@revenuecat/purchases-capacitor`) — iOS (StoreKit 2) и Android (Play Billing 7) через один API, entitlement-идентификаторы `pro`, `studio`;
- **StoreKit / Google Play Billing** — адаптеры-заглушки к нативному плагину (если RevenueCat не используется);
- **Лицензионный ключ Windows** — офлайн-проверка подписи Ed25519 (WebCrypto), ключ выпускается `scripts/issue-license.mjs`;
- **Dev/Sandbox** — переключатель тарифов для локального тестирования; включается только в `npm run dev` или сборке с `VITE_BILLING_SANDBOX=1`, в релизных сборках магазинов отсутствует (требование Apple 2.3.1 / 3.1.1).
