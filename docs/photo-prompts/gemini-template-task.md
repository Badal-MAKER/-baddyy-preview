# Задание для Gemini: шаблоны VIBE CART и NEO / LABS для Baddy Site Builder

## Как пользоваться

1. Откройте Gemini (лучшая модель, режим **Canvas**). Делайте **один шаблон в одном чате**: так код не обрежется.
2. Прикрепите картинку-макет шаблона.
3. Вставьте **Промпт 1 (общие правила)**, сразу под ним — **Промпт 2A** (VIBE CART) или **Промпт 2B** (NEO / LABS). Отправьте одним сообщением.
4. Если код оборвался, напишите: `Continue exactly from where you stopped, same file`.
5. Скачайте из Canvas файл `index.html`.
6. В том же чате попросите фото: `Now generate photo 1 from the PHOTOS table`, затем 2, 3 и так далее. Каждое скачайте и назовите **точно как в таблице**.
7. Пришлите мне:
   - `index.html`;
   - ZIP-архив с фото (ZIP не даёт телефону сжать фото);
   - блок MANIFEST, который Gemini выдаст в конце.

Дальше я проверю шаблон, встрою фото и шрифты, прогоню тесты (компьютер и телефон, EN/RU) и покажу вам превью. В каталог Baddy и на baddysitebuilder.com добавлю только после вашего «да».

---

## Промпт 1 — общие правила (вставлять всегда)

```
You are a senior front-end engineer and UI designer. Build a production-ready, multi-page e-commerce website TEMPLATE for "Baddy Site Builder" based on the attached mockup. Match the mockup's layout, palette and typography closely, but the result must be clean, working code — not a picture.

STRICT TECHNICAL FORMAT (the template will be imported automatically, so follow exactly):
1. ONE file named index.html. All CSS in one <style>, all JS in one <script> at the end of <body>. Vanilla JavaScript (ES2020), no frameworks.
2. NO external requests at all: no CDN, no Tailwind CDN, no Google Fonts <link>, no icon libraries, no analytics, no fetch(). Icons = inline SVG. Fonts: declare font-family names (e.g. "Syne", "Inter") with system fallbacks; the importer embeds the font files.
3. Images: only <img> tags (or CSS background-image) pointing to relative paths images/<file-name> with the EXACT file names from the PHOTOS table you will output. Every <img> has width, height, meaningful alt, and loading="lazy" except the hero image (fetchpriority="high").
4. Multi-page in one file: each page is <main data-view="home">, data-view="shop", etc. A hash router (#/shop, #/product/<id>, #/cart …) shows one view at a time. Browser back/forward must work.
5. Builder markers (required):
   - before each block: <!-- Baddy Section: Human Name -->;
   - on the block element: data-baddy-section="kebab-id";
   - on every editable text element: data-baddy-text;
   - on every image: data-baddy-image="file-name";
   - on interactive widgets: data-baddy-widget="kebab-id".
6. Two languages, English (primary) and Russian (professional native-quality, not literal):
   - all UI strings live in one JS object I18N = { en: {...}, ru: {...} };
   - elements use data-i18n="key";
   - an EN/RU switch in the header;
   - the choice is saved in localStorage.
7. Product catalogue lives in one JS array PRODUCTS (id, name, category, price, oldPrice, colours, sizes, stock, rating, image file names, short and long description). All cards, filters, the product page and the cart are rendered from it.
8. localStorage only for cart, wishlist and language, always wrapped in try/catch; the page must work without it. Payments, AR, order placement are realistic SIMULATIONS (no real payment code).
9. Quality bar:
   - exactly one <h1> per view; semantic HTML; real <button>/<a>;
   - visible focus states; WCAG AA contrast; aria-labels on icon buttons;
   - prefers-reduced-motion disables animations;
   - responsive from 360 px to 1920 px with NO horizontal scroll and no text overflowing or breaking mid-word;
   - mobile bottom navigation bar on phones;
   - zero console errors.
10. No real brand names or logos (no Nike swoosh, Apple logo etc.). Use only the template's own fictional brand.
11. Keep index.html under 200 KB.

OUTPUT ORDER:
A) index.html (complete, in Canvas).
B) PHOTOS table: # | file name (kebab-case .jpg) | where used | aspect ratio | detailed photorealistic image prompt. Include EVERY image the HTML references (products, extra product angles, hero, lookbook/lifestyle, banners). Product photos: 1:1, 2048×2048, single product on a seamless plain background, soft studio light, no text, no logos. People/lifestyle: 4:5 or 16:9, fictional people only.
C) MANIFEST as JSON: {"id","name","category":"ecommerce","description_en","description_ru","pages":[...],"photos":[file names]}.
Then wait; I will ask you to generate the photos one by one with the exact prompts from the table.
```

---

## Промпт 2A — VIBE CART

```
TEMPLATE: VIBE / CART — neon-pastel streetwear & sneaker store, "HYPER-DROP // COLLECTIVE 2027".
Palette: background #FBFBFF and #FFFFFF; neon accents #FF2A6D, #00F0FF, #FFC700, #7000FF, #39FF14; CTA orange #FF5A1F; frosted-glass cards. Fonts: Syne (display, uppercase headlines), Inter (UI).
Badges: HOT, NEW, SALE, 360°, AR, LIMITED DROP.
PAGES:
- Home:
  - announcement ticker with countdown "LIMITED DROP 2027 • ENDS IN 04:12:35";
  - header: Shop, Catalog, Lookbook, Journal, AR Studio, search, cart badge, profile;
  - hero with a draggable 360° sneaker showcase (switch between 4 angle photos), AR badge, CTAs "Shop the drop" / "Explore collection", stat badges;
  - category carousel; trending grid with quick add, colour chips, wishlist, hover zoom;
  - AR try-on teaser; scrolling customer reviews;
  - 3-step "get 15% off" quiz that reveals and applies code VIBE15;
  - newsletter.
- Shop / Catalog:
  - breadcrumbs;
  - filters: category, price range, size, colour, in-stock, sort — real-time;
  - "Load more".
- Product: VIBE BOOST MAX NEON, $119 (was $169):
  - gallery with 4 angles + 360° drag, QR "scan for AR";
  - colour swatches, sizes (one sold out), "Only 3 left";
  - qty, Add to cart, Buy now, sticky add-to-cart on mobile;
  - accordions (specs, size guide, shipping);
  - size-finder quiz; "frequently bought together" bundle; related products.
- Lookbook: editorial photo grid with shoppable hotspots (tap → quick-shop popup), a video-style kinetic clip block, storytelling text.
- Journal: 3 articles.
- Cart drawer + Checkout:
  - free-shipping progress ($150 threshold); editable items;
  - promo codes VIBE15 (15%), NEON10 ($10), FREESHIP;
  - Apple Pay / Card / Crypto tabs; card and address validation;
  - success screen with order number and loyalty points.
- Account: orders with tracking bar, addresses, wishlist, loyalty points.
- Also: AR try-on modal simulation (place and resize the product over a room image), toasts.
CATALOGUE: 16 products — 4 sneakers, 5 apparel, 4 accessories, 3 tech (headphones, smartwatch, charging pad).
```

---

## Промпт 2B — NEO / LABS

```
TEMPLATE: NEO / LABS — "Architectural & Spatial Tech" premium electronics store, hero "NEO / LABS // ARCHITECTURAL TECH // DROP 01".
Palette: warm alabaster #F6F4EE, matte titanium greys, frosted glass; accents acid chartreuse #D4FF00, vermilion-coral #FF3B1D (main CTA "ACQUIRE // ADD TO SYSTEM"), electric ultramarine #1A00FF. Typography: oversized Swiss-brutalist Syne headlines; monospace (ui-monospace) for technical metadata. Thin architectural grid lines in the background.
PAGES:
- Home:
  - spatial hero with a transparent-chassis espresso machine;
  - floating draggable "360° interactive" widget switching 4 angle photos;
  - chartreuse callout tags pointing at parts;
  - kinetic spec counters; trending drops;
  - interactive feature block (hover/tap parts to read specs).
- Catalog / Spec Matrix:
  - asymmetric bento grid;
  - category filters Robotics, Modular Audio, Smart Displays, Appliances;
  - real-time price range and spec filters (power, noise, connectivity); sort.
- Product: Smart OLED Display:
  - exploded-view image with numbered interactive hotspots (tap → spec tooltip);
  - AR QR modal; variant/size chips (55"/65"/77");
  - qty, "ACQUIRE // ADD TO SYSTEM"; accordions; related.
- Smart cart drawer:
  - iridescent slide-out; live free-delivery progress; qty edit; promo code;
  - express Apple Pay / Card / Crypto → simulated success.
- Dashboard: orders with delivery status, owned devices with live-looking telemetry.
- Mobile: companion layout with bottom bar.
CATALOGUE: 14 products — Robotics (robot vacuum, desktop robotic arm, window robot), Modular Audio (modular speaker, audio stack, headphones, turntable), Smart Displays (curved OLED, 27" monitor, smart art frame), Appliances (espresso machine, fridge, kettle, toaster). Every product photo: transparent frosted chassis showing internal components, titanium details, alabaster background.
```
