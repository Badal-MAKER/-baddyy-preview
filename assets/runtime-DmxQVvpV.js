const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./photos-0WazJE6d.js","./catalogue-series-qtBC9cGR.js","./vendor-zod-BacIF-hl.js"])))=>i.map(i=>d[i]);
import{d as R,_ as L,f as O,S as b,b as I}from"./catalogue-series-qtBC9cGR.js";import{e as U,t as T,r as q,h as V}from"./provenance-CqH8l8os.js";import{R as w}from"./library-DuzNGCsJ.js";import{B as F}from"./catalogue-variants-DEy34Rts.js";import{l as B}from"./lead-client-C2lMs7fM.js";import{r as N}from"./kit-DL-aIfqO.js";import{K as P}from"./kit-hints-6k-hdP3N.js";import{p as D}from"./preview-photos-CNdBDU4D.js";import{r as H}from"./shop-kit-ClRiWPjG.js";import"./vendor-zod-BacIF-hl.js";import"./kit-dom-bridge-TAPRgYDW.js";const l="vibe-cart",A="vibe-order";function M(t){return t.replaceAll("images/","/assets/img/vibe-cart-")}function j(t,e,n,r=[],s="",c){const h=M(n),m=[...h.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map(y=>y[1]).join(`
`),f=h.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1]??"",v="safeGet('vc_lang', 'en')";if(!f.includes(v))throw new Error("vibe-cart: language init marker not found");const a=t,i=e;return function(x,d){const p=D("vibe-cart",r,d),g=d.lead(A),k=f.replace(v,d.locale==="ru"?"'ru'":"'en'"),S=g?k.replaceAll(" data-lead-slot>",Object.entries(g.attrs).map(([C,z])=>` ${C}="${U(z)}"`).join("")+">"+T(g.hidden)):k.replaceAll(" data-lead-slot>",">"),o=H("vibe-cart",x,d,r,S,c);return a("div",{id:"vibe-cart","data-wb-section":d.editable?x.id:void 0},[p.script?a("script",{},[i(p.script)]):null,m?a("style",{},[i(p.resolve(m))]):null,o.extraCss?a("style",{},[i(o.extraCss)]):null,o.kitScript?a("script",{},[i(o.kitScript)]):null,s?a("script",{},[i(s)]):null,i(p.resolve(o.markup)),o.bridgeScript?a("script",{},[i(o.bridgeScript)]):null])}}let u={"acc-chrome-sling":"UklGRgAAAABXRUJQVlA4IA==","acc-cyber-shades":"UklGRgAAAABXRUJQVlA4IA==","acc-holo-cap":"UklGRgAAAABXRUJQVlA4IA==","acc-neon-beanie":"UklGRgAAAABXRUJQVlA4IA==","apparel-aurora-crewneck":"UklGRgAAAABXRUJQVlA4IA==","apparel-cyber-hoodie":"UklGRgAAAABXRUJQVlA4IA==","apparel-denim-jacket":"UklGRgAAAABXRUJQVlA4IA==","apparel-hyper-tee":"UklGRgAAAABXRUJQVlA4IA==","apparel-tech-cargo":"UklGRgAAAABXRUJQVlA4IA==","ar-room-studio":"UklGRgAAAABXRUJQVlA4IA==","journal-1":"UklGRgAAAABXRUJQVlA4IA==","journal-2":"UklGRgAAAABXRUJQVlA4IA==","journal-3":"UklGRgAAAABXRUJQVlA4IA==","lookbook-1":"UklGRgAAAABXRUJQVlA4IA==","lookbook-2":"UklGRgAAAABXRUJQVlA4IA==","lookbook-3":"UklGRgAAAABXRUJQVlA4IA==","lookbook-4":"UklGRgAAAABXRUJQVlA4IA==","lookbook-5":"UklGRgAAAABXRUJQVlA4IA==","sneaker-aero-pulse":"UklGRgAAAABXRUJQVlA4IA==","sneaker-neon-back":"UklGRgAAAABXRUJQVlA4IA==","sneaker-neon-front":"UklGRgAAAABXRUJQVlA4IA==","sneaker-neon-side":"UklGRgAAAABXRUJQVlA4IA==","sneaker-neon-top":"UklGRgAAAABXRUJQVlA4IA==","sneaker-prism-cloud":"UklGRgAAAABXRUJQVlA4IA==","sneaker-terra-trail":"UklGRgAAAABXRUJQVlA4IA==","tech-anc-headphones":"UklGRgAAAABXRUJQVlA4IA==","tech-charging-pad":"UklGRgAAAABXRUJQVlA4IA==","tech-smartwatch":"UklGRgAAAABXRUJQVlA4IA=="};R("src/catalogue/vibe-cart/photos.js",()=>L(()=>import("./photos-0WazJE6d.js"),__vite__mapDeps([0,1,2]),import.meta.url).then(t=>{u=O(u,t.photos)}));const W=1,Z=JSON.parse('[{"k":"ticker_prefix","page":"all","en":"LIMITED DROP 2027 • ENDS IN","ru":"ЛИМИТИРОВАННЫЙ ДРОП 2027 • ДО КОНЦА"},{"k":"ticker_promo","page":"all","en":"FREE SHIPPING $150+ • CODE: VIBE15","ru":"БЕСПЛАТНАЯ ДОСТАВКА ОТ $150 • ПРОМОКОД: VIBE15"},{"k":"ticker_edition","page":"all","en":"DROP 01 // 500 PAIRS WORLDWIDE","ru":"DROP 01 // 500 ПАР ПО ВСЕМУ МИРУ"},{"k":"nav_shop","page":"all","en":"Shop","ru":"Магазин"},{"k":"nav_catalog","page":"all","en":"Catalog","ru":"Каталог"},{"k":"nav_lookbook","page":"all","en":"Lookbook","ru":"Лукбук"},{"k":"nav_journal","page":"all","en":"Journal","ru":"Журнал"},{"k":"nav_ar","page":"all","en":"AR Studio","ru":"AR-студия"},{"k":"sign_up","page":"all","en":"Sign Up","ru":"Войти"},{"k":"search_placeholder","page":"all","en":"Search sneakers, hoodies, shades, tech...","ru":"Поиск кроссовок, худи, очков, гаджетов..."},{"k":"search_btn","page":"all","en":"Search","ru":"Найти"},{"k":"hero_eyebrow","page":"all","en":"VIBE CART // DROP 01","ru":"VIBE CART // DROP 01"},{"k":"hero_title","page":"all","en":"HYPER-DROP // COLLEC­TIVE 2027","ru":"HYPER-DROP // COLLEC­TIVE 2027"},{"k":"hero_sub","page":"all","en":"Iridescent technical footwear, cyber-utility layers, and spatial audio gear engineered for the 2027 streetscape.","ru":"Переливающиеся технологичные кроссовки, кибер-стритвир и аудио-гаджеты нового поколения."},{"k":"hero_cta_primary","page":"all","en":"Shop the drop","ru":"Смотреть дроп"},{"k":"cd_hrs","page":"all","en":"hrs","ru":"ч"},{"k":"cd_min","page":"all","en":"min","ru":"мин"},{"k":"cd_sec","page":"all","en":"sec","ru":"сек"},{"k":"badge_live_ar","page":"all","en":"LIVE AR TRY-ON","ru":"AR ПРИМЕРКА"},{"k":"badge_limited","page":"all","en":"LIMITED 1/500","ru":"ЛИМИТ 1/500"},{"k":"new_drop","page":"all","en":"New drop","ru":"Новинка"},{"k":"drag_360_hint","page":"all","en":"Drag or tap angles to rotate","ru":"Потяните или выберите ракурс"},{"k":"angle_side","page":"all","en":"Side","ru":"Сбоку"},{"k":"angle_heel","page":"all","en":"Heel","ru":"Пятка"},{"k":"angle_top","page":"all","en":"Top","ru":"Сверху"},{"k":"trending_row","page":"all","en":"Trending products","ru":"В тренде"},{"k":"view_all_link","page":"all","en":"View all","ru":"Смотреть все"},{"k":"trending_heading","page":"all","en":"Shop the full drop","ru":"Весь дроп"},{"k":"shop_full_catalog","page":"all","en":"Full Catalog","ru":"Открыть каталог"},{"k":"ar_teaser_title","page":"all","en":"Test the silhouette in your own space","ru":"Примерьте силуэт в своём интерьере"},{"k":"ar_teaser_desc","page":"all","en":"Place any Hyper-Drop sneaker or tech piece directly into a live room scene. Drag, scale, and inspect proportions before checkout.","ru":"Разместите любую модель кроссовок или гаджет в пространстве комнаты, измените масштаб и оцените детали до покупки."},{"k":"ar_launch_btn","page":"all","en":"Launch AR Studio","ru":"Открыть AR-студию"},{"k":"reviews_heading","page":"all","en":"Verified Collective Reviews","ru":"Отзывы участников Collective"},{"k":"quiz_badge","page":"all","en":"3-STEP STYLE QUIZ","ru":"КВИЗ • 3 ШАГА"},{"k":"quiz_title","page":"all","en":"Unlock 15% Off Drop 01","ru":"Скидка 15% на Drop 01"},{"k":"quiz_sub","page":"all","en":"Answer three quick questions to reveal your instant promo code VIBE15.","ru":"Ответьте на три вопроса и получите мгновенный промокод VIBE15."},{"k":"news_badge","page":"all","en":"EARLY ACCESS","ru":"РАННИЙ ДОСТУП"},{"k":"news_title","page":"all","en":"Join the Hyper-Drop List","ru":"Подписка на Hyper-Drop"},{"k":"news_sub","page":"all","en":"Get 24-hour early access to numbered restocks and AR studio releases.","ru":"Получайте доступ к закрытым релизам и номерным парам на 24 часа раньше остальных."},{"k":"email_label","page":"all","en":"Email address","ru":"Электронная почта"},{"k":"news_btn","page":"all","en":"Subscribe","ru":"Подписаться"},{"k":"nav_home","page":"all","en":"Home","ru":"Главная"},{"k":"shop_heading","page":"all","en":"Shop All Drops","ru":"Каталог дропа"},{"k":"filters_title","page":"all","en":"Filters","ru":"Фильтры"},{"k":"reset_filters","page":"all","en":"Reset","ru":"Сбросить"},{"k":"filter_category","page":"all","en":"Category","ru":"Категория"},{"k":"filter_max_price","page":"all","en":"Max Price:","ru":"Макс. цена:"},{"k":"filter_size","page":"all","en":"Size","ru":"Размер"},{"k":"filter_colour","page":"all","en":"Colour","ru":"Цвет"},{"k":"filter_in_stock","page":"all","en":"In stock only","ru":"Только в наличии"},{"k":"sort_label","page":"all","en":"Sort:","ru":"Сортировка:"},{"k":"sort_featured","page":"all","en":"Featured","ru":"Популярные"},{"k":"sort_price_asc","page":"all","en":"Price: Low to High","ru":"Сначала дешевле"},{"k":"sort_price_desc","page":"all","en":"Price: High to Low","ru":"Сначала дороже"},{"k":"sort_rating","page":"all","en":"Top Rated","ru":"По рейтингу"},{"k":"load_more","page":"all","en":"Load More","ru":"Показать ещё"},{"k":"qr_ar_title","page":"all","en":"Scan for Mobile AR","ru":"Сканируйте для AR"},{"k":"qr_ar_sub","page":"all","en":"Or launch our instant browser AR studio above.","ru":"Или откройте браузерную AR-студию кнопкой выше."},{"k":"select_colour","page":"all","en":"Colour","ru":"Цвет"},{"k":"select_size","page":"all","en":"Size","ru":"Размер"},{"k":"size_finder_link","page":"all","en":"3-Step Size Finder","ru":"Подбор размера (3 шага)"},{"k":"add_to_bag","page":"all","en":"Add to bag","ru":"В корзину"},{"k":"one_click","page":"all","en":"One-click checkout","ru":"Купить в один клик"},{"k":"live_stock","page":"all","en":"Live stock status","ru":"Наличие онлайн"},{"k":"acc_specs","page":"all","en":"Specs & Materials","ru":"Характеристики и материалы"},{"k":"acc_specs_body","page":"all","en":"Breathable iridescent ripstop mesh upper, dual-density nitrogen-infused midsole, translucent TPU heel stabilizer, and high-abrasion neon outsole.","ru":"Дышащий переливающийся рипстоп, двухслойная подошва с азотной амортизацией, полупрозрачный фиксатор пятки из TPU и износостойкий неон-протектор."},{"k":"acc_size","page":"all","en":"Size & Fit Guide","ru":"Размерная сетка"},{"k":"acc_size_body","page":"all","en":"True to US unisex sizing. Wide feet should go up half a size. Apparel features a relaxed boxy streetwear drape.","ru":"Размер в размер по шкале US. Для широкой стопы рекомендуем брать на полразмера больше. Одежда имеет свободный бокси-крой."},{"k":"acc_shipping","page":"all","en":"Shipping & Returns","ru":"Доставка и возврат"},{"k":"acc_shipping_body","page":"all","en":"Free express shipping on orders over $150. Dispatched within 24 hours with 30-day unworn returns.","ru":"Бесплатная экспресс-доставка при заказе от $150. Отправка за 24 часа, возврат неношеных вещей в течение 30 дней."},{"k":"customer_lookbook","page":"all","en":"Customer lookbook","ru":"Образы покупателей"},{"k":"fbt_title","page":"all","en":"Frequently Bought Together","ru":"С этим часто покупают"},{"k":"fbt_add_all","page":"all","en":"Add Bundle to Cart","ru":"Добавить комплект"},{"k":"related_title","page":"all","en":"Complete the Look","ru":"Дополните образ"},{"k":"add_to_cart","page":"all","en":"Add to Cart","ru":"В корзину"},{"k":"lookbook_title","page":"all","en":"The Lookbook & Editorial Drop","ru":"Лукбук и эдиториал"},{"k":"lookbook_intro","page":"all","en":"Shot across rooftop concrete and neon-lit studios. Tap any hotspot pin on the editorial frames to shop the exact piece.","ru":"Съёмка в бетонных лофтах и неоновых студиях. Нажмите на точку на фото, чтобы сразу перейти к товару."},{"k":"story_title","page":"all","en":"Typographic story to products","ru":"От истории к товару"},{"k":"story_sub","page":"all","en":"Every frame links to the exact piece: tap a look, see the fabric story, add it to your bag in one move.","ru":"Каждый кадр ведёт к конкретной вещи: выберите образ, узнайте о материалах и добавьте в корзину одним касанием."},{"k":"kinetic_title","page":"all","en":"Neon Motion Study 01","ru":"Неоновое движение 01"},{"k":"kinetic_sub","page":"all","en":"Kinetic light-reactive fabrics engineered to shift hue under urban LED streetlights.","ru":"Светореактивные ткани, меняющие оттенок под уличным LED-освещением."},{"k":"pause_reel","page":"all","en":"Pause Reel","ru":"Пауза"},{"k":"journal_title","page":"all","en":"Collective Journal","ru":"Журнал Collective"},{"k":"journal_sub","page":"all","en":"Design notes, material experiments, and spatial commerce dispatches from our 2027 lab.","ru":"Заметки о дизайне, экспериментах с материалами и пространственном ритейле 2027 года."},{"k":"checkout_title","page":"all","en":"Smart cart & instant checkout","ru":"Умная корзина и быстрая оплата"},{"k":"account_title","page":"all","en":"Collective Member Hub","ru":"Личный кабинет Collective"},{"k":"footer_tagline","page":"all","en":"Hyper-Drop Collective 2027. Independent spatial streetwear & tech studio.","ru":"Hyper-Drop Collective 2027. Независимая студия уличной моды и технологий."},{"k":"footer_explore","page":"all","en":"Explore","ru":"Разделы"},{"k":"nav_account","page":"all","en":"Account","ru":"Профиль"},{"k":"footer_perks","page":"all","en":"Member Perks","ru":"Бонусы клуба"},{"k":"footer_perks_desc","page":"all","en":"Use codes VIBE15 (15% off), NEON10 ($10 off), or FREESHIP at checkout.","ru":"Промокоды: VIBE15 (скидка 15%), NEON10 (-$10) и FREESHIP."},{"k":"cart_title","page":"all","en":"Your Cart","ru":"Корзина"},{"k":"promo_placeholder","page":"all","en":"Promo code","ru":"Промокод"},{"k":"apply_btn","page":"all","en":"Apply","ru":"Применить"},{"k":"proceed_checkout","page":"all","en":"Proceed to Checkout","ru":"Перейти к оплате"},{"k":"ar_modal_title","page":"all","en":"AR Spatial Try-On Studio","ru":"AR-студия примерки"},{"k":"ar_modal_hint","page":"all","en":"Drag the item to position it in the room and adjust scale below.","ru":"Перетаскивайте модель по комнате и настраивайте масштаб."},{"k":"ar_scale","page":"all","en":"Scale","ru":"Масштаб"},{"k":"ar_flip","page":"all","en":"Flip","ru":"Отразить"},{"k":"ar_snap","page":"all","en":"Save Snapshot","ru":"Сохранить кадр"},{"k":"nav_cart","page":"all","en":"Cart","ru":"Корзина"},{"k":"sel:#vibe-cart > header > div:nth-of-type(1) > a > span:nth-of-type(1)","page":"all","en":"VIBE","ru":"VIBE"},{"k":"sel:#vibe-cart > header > div:nth-of-type(1) > a > span:nth-of-type(2)","page":"all","en":"CART","ru":"CART"},{"k":"sel:#vibe-cart > header > div:nth-of-type(1) > div > div > button:nth-of-type(1)","page":"all","en":"EN","ru":"EN"},{"k":"sel:#vibe-cart > header > div:nth-of-type(1) > div > div > button:nth-of-type(2)","page":"all","en":"RU","ru":"RU"},{"k":"sel:#vibe-cart > main:nth-of-type(1) > section:nth-of-type(4) > div > div:nth-of-type(1) > span","page":"all","en":"AR STUDIO // SPATIAL","ru":"AR STUDIO // SPATIAL"},{"k":"sel:#shop-count-label","page":"all","en":"16 items","ru":"16 items"},{"k":"sel:#pdp-breadcrumb-name","page":"all","en":"VIBE BOOST MAX NEON","ru":"VIBE BOOST MAX NEON"},{"k":"sel:#pdp-title","page":"all","en":"VIBE BOOST MAX NEON","ru":"VIBE BOOST MAX NEON"},{"k":"sel:#pdp-stock-alert","page":"all","en":"Only 3 left","ru":"Only 3 left"},{"k":"sel:#sticky-atc-name","page":"all","en":"VIBE BOOST MAX NEON","ru":"VIBE BOOST MAX NEON"},{"k":"sel:#kinetic-clip > div:nth-of-type(2) > span","page":"all","en":"COLLECTIVE 2027 // MOTION REEL","ru":"COLLECTIVE 2027 // MOTION REEL"},{"k":"sel:#info-modal-title","page":"all","en":"Details","ru":"Details"},{"k":"sel:#vibe-cart > footer > div > div:nth-of-type(1) > div@0","page":"all","en":"VIBE","ru":"VIBE"},{"k":"sel:#vibe-cart > footer > div > div:nth-of-type(1) > div@2","page":"all","en":"CART","ru":"CART"},{"k":"txt:HOT","page":"all","en":"HOT","ru":"ХИТ"},{"k":"txt:Iridescent air-sole runner with translucent TPU cage.","page":"all","en":"Iridescent air-sole runner with translucent TPU cage.","ru":"Переливающиеся кроссовки с воздушной подошвой и TPU-каркасом."},{"k":"txt:SALE","page":"all","en":"SALE","ru":"СКИДКА"},{"k":"txt:NEON AURORA CREWNECK","page":"all","en":"NEON AURORA CREWNECK","ru":"NEON AURORA CREWNECK"},{"k":"txt:Heavyweight 480gsm tie-dye solar fleece sweatshirt.","page":"all","en":"Heavyweight 480gsm tie-dye solar fleece sweatshirt.","ru":"Тяжёлый свитшот 480 г/м² в технике неонового тай-дай."},{"k":"txt:CYBER VISOR SHADES","page":"all","en":"CYBER VISOR SHADES","ru":"CYBER VISOR SHADES"},{"k":"txt:Wraparound gradient flame-lens shield sunglasses.","page":"all","en":"Wraparound gradient flame-lens shield sunglasses.","ru":"Обтекаемые очки-маска с градиентными оранжево-фиолетовыми линзами."},{"k":"txt:Category video","page":"all","en":"Category video","ru":"Видео коллекции"},{"k":"txt:Drop 01 motion reel","page":"all","en":"Drop 01 motion reel","ru":"Ролик Drop 01"},{"k":"txt:Dynamic categories","page":"all","en":"Dynamic categories","ru":"Все категории"},{"k":"txt:Sneakers, apparel, tech","page":"all","en":"Sneakers, apparel, tech","ru":"Кроссовки, одежда, гаджеты"},{"k":"txt:NEW","page":"all","en":"NEW","ru":"НОВИНКА"},{"k":"txt:AERO PULSE RUNNER","page":"all","en":"AERO PULSE RUNNER","ru":"AERO PULSE RUNNER"},{"k":"txt:Mint-cyan kinetic trainer with sculpted purple heel.","page":"all","en":"Mint-cyan kinetic trainer with sculpted purple heel.","ru":"Мятно-лазурные кроссовки со скульптурной фиолетовой пяткой."},{"k":"txt:LIMITED DROP","page":"all","en":"LIMITED DROP","ru":"ЛИМИТ"},{"k":"txt:TERRA TRAIL V2","page":"all","en":"TERRA TRAIL V2","ru":"TERRA TRAIL V2"},{"k":"txt:Chunky all-terrain sneaker with neon orange lug sole.","page":"all","en":"Chunky all-terrain sneaker with neon orange lug sole.","ru":"Массивные трейл-кроссовки с ярко-оранжевым протектором."},{"k":"txt:PRISM CLOUD LOW","page":"all","en":"PRISM CLOUD LOW","ru":"PRISM CLOUD LOW"},{"k":"txt:Minimalist pearl-white court silhouette with prism heel.","page":"all","en":"Minimalist pearl-white court silhouette with prism heel.","ru":"Минималистичные белые кеды с призматической пяткой."},{"k":"txt:HYPER GRAPHIC TEE","page":"all","en":"HYPER GRAPHIC TEE","ru":"HYPER GRAPHIC TEE"},{"k":"txt:Boxy 280gsm jet-black tee with reflective chest print.","page":"all","en":"Boxy 280gsm jet-black tee with reflective chest print.","ru":"Плотная чёрная футболка оверсайз со светоотражающим принтом."},{"k":"txt:TECH CARGO TRACKPANTS","page":"all","en":"TECH CARGO TRACKPANTS","ru":"TECH CARGO TRACKPANTS"},{"k":"txt:Water-repellent nylon trackpants with neon piping.","page":"all","en":"Water-repellent nylon trackpants with neon piping.","ru":"Влагостойкие нейлоновые брюки с неоновым кантом."},{"k":"txt:INDIGO DROP DENIM JACKET","page":"all","en":"INDIGO DROP DENIM JACKET","ru":"INDIGO DROP DENIM JACKET"},{"k":"txt:14oz washed indigo trucker jacket with distressed seams.","page":"all","en":"14oz washed indigo trucker jacket with distressed seams.","ru":"Джинсовая куртка 14 унций с винтажной варкой и потёртостями."},{"k":"txt:\\"The iridescent sole catches every streetlight. Easily my favorite 2027 pickup.\\"","page":"all","en":"\\"The iridescent sole catches every streetlight. Easily my favorite 2027 pickup.\\"","ru":"\\"Подошва ловит свет каждого фонаря. Лучшая покупка года.\\""},{"k":"txt:Kai M. • Tokyo","page":"all","en":"Kai M. • Tokyo","ru":"Kai M. • Tokyo"},{"k":"txt:\\"480gsm Aurora crewneck feels indestructible and the gradient is unreal.\\"","page":"all","en":"\\"480gsm Aurora crewneck feels indestructible and the gradient is unreal.\\"","ru":"\\"Свитшот Aurora невероятно плотный, а градиент вживую ещё ярче.\\""},{"k":"txt:Elena V. • Berlin","page":"all","en":"Elena V. • Berlin","ru":"Elena V. • Berlin"},{"k":"txt:\\"AR studio nailed the sizing and color check before I ordered.\\"","page":"all","en":"\\"AR studio nailed the sizing and color check before I ordered.\\"","ru":"\\"AR-студия помогла точно оценить размер и оттенок до заказа.\\""},{"k":"txt:Marcus T. • London","page":"all","en":"Marcus T. • London","ru":"Marcus T. • London"},{"k":"txt:\\"Pulse ANC headphones block out the subway completely and look sculptural.\\"","page":"all","en":"\\"Pulse ANC headphones block out the subway completely and look sculptural.\\"","ru":"\\"Наушники Pulse полностью отсекают шум метро и выглядят футуристично.\\""},{"k":"txt:Sora K. • Seoul","page":"all","en":"Sora K. • Seoul","ru":"Sora K. • Seoul"},{"k":"txt:1. Pick your core 2027 silhouette:","page":"all","en":"1. Pick your core 2027 silhouette:","ru":"1. Выберите основной силуэт 2027:"},{"k":"txt:Neon Runners","page":"all","en":"Neon Runners","ru":"Неоновые кроссовки"},{"k":"txt:Boxy Fleece","page":"all","en":"Boxy Fleece","ru":"Оверсайз флис"},{"k":"txt:Cyber Tech","page":"all","en":"Cyber Tech","ru":"Кибер-гаджеты"},{"k":"txt:Add $31 more for Free Express Shipping","page":"all","en":"Add $31 more for Free Express Shipping","ru":"До бесплатной доставки осталось $31"},{"k":"txt:US 9 • $119","page":"all","en":"US 9 • $119","ru":"US 9 • $119"},{"k":"txt:Subtotal","page":"all","en":"Subtotal","ru":"Подытог"},{"k":"txt:Shipping","page":"all","en":"Shipping","ru":"Доставка"},{"k":"txt:Total","page":"all","en":"Total","ru":"Итого"}]'),G={},K=["acc-chrome-sling","acc-cyber-shades","acc-holo-cap","acc-neon-beanie","apparel-aurora-crewneck","apparel-cyber-hoodie","apparel-denim-jacket","apparel-hyper-tee","apparel-tech-cargo","ar-room-studio","journal-1","journal-2","journal-3","lookbook-1","lookbook-2","lookbook-3","lookbook-4","lookbook-5","sneaker-aero-pulse","sneaker-neon-back","sneaker-neon-front","sneaker-neon-side","sneaker-neon-top","sneaker-prism-cloud","sneaker-terra-trail","tech-anc-headphones","tech-charging-pad","tech-smartwatch"],Y=[{var:"--bg",value:"#FBFBFF"},{var:"--surface",value:"#FFFFFF"},{var:"--ink",value:"#0F1016"},{var:"--muted",value:"#525566"},{var:"--pink",value:"#FF2A6D"},{var:"--cyan",value:"#00F0FF"},{var:"--yellow",value:"#FFC700"},{var:"--purple",value:"#7000FF"},{var:"--lime",value:"#39FF14"},{var:"--cta",value:"#FF5A1F"},{var:"--cta-hover",value:"#E6480E"}],J=[{id:"home",en:"Home",ru:"Главная"},{id:"shop",en:"Shop",ru:"Магазин"},{id:"lookbook",en:"Lookbook",ru:"Лукбук"},{id:"journal",en:"Journal",ru:"Журнал"},{id:"account",en:"Account",ru:"Account"},{id:"product",en:"Product",ru:"Product"}],Q={version:W,texts:Z,content:G,photos:K,colors:Y,pages:J},X=`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>VIBE / CART — HYPER-DROP // COLLECTIVE 2027</title>
<style>
@font-face{font-family:'Inter';font-style:normal;font-display:swap;font-weight:100 900;src:url(data:font/woff2;base64,d09GMgABAAAAALyAABUAAAAB4CAAALwFAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGoZeG4KyRBzVcD9IVkFSi2k/TVZBUl4GYD9TVEFUgU4nJgCFNi9sEQgKgbtAgaEUC4gOADCCnD4BNgIkA5AYBCAFhi4HoQQMB1tzzZFCvBvP7u3DbGpQpdsQgMqps1L7r3ADN3ekcLpSd3VjDvdRxlSwXT24HeDivrPV7P/////PTiZjjG6zbhuAgIaVWf//oFG6m0fKpZa1GtEM3hHeiRiGTOHDNEtW1uphm9xD8Yfsc845xSOllI6MZ0bgBa6OXQbsGPkQKYlQqD3X9YVVvH2KntB6YJwvZMXkp+C5yraOrUrG4lPZsKGIy79I0v3UzBZt9SM6yqcJLyKfWogpGCTMhFHtxxQ74e+iXfmlkqJiNbeKZ4KLcfByGbnFit+pfrn4okou/l1zuyzDbEtoImSSXDLgSfrNakEiSjNkyuNXIhj2Rtg8HXFaJ1HMmcuGV+Se8CUCw/bq3NAqMQ78EUkhmkVBNNkIe66aFY24EF5FxJKmvYhLeZu+817KeHDRANVOdSZTE0mx05wGy3iIsAUf0f92lq9M9/vv/v/fb8Oa8yVqT0nuI2nTGlyeDouviNs9inRBSSqDf7jIJKu0nX6r99J6jx/12cSUdscJp/KxG3QT7RY/9SEwOBbgQ6oeY7Wz9aQv/8DXVf25LyKzMVb1gPyyV/Vl7QRt6Yojsq2qemYjy5LWBREQDCugh4gIihyuKEEw4qrLEgyHmBCRJ4m6LkFU2IMVOZKIiIiYOEQeMxhxWTBhSKjoeZiRLHLKDI9u9i8BQgghYQQIEEKYUxQFUXDWDq/aau0aNzrutm2vd78V8cbevb39PbuWZ+c8x6yKiPAv2cH/SXIzsw/6FFq5J1BCrkRshmBunSgGwlBJAxEEpGLApFwUq2DBGCNGjNwYg41Bb8RokWEBgmRpAypG/w8j8yOHxzn7l6YGDJgwUT8nKWxnYvunm0dKKkBbSk3TVKjTFqliMpggPjnuPrMz5WTD46b9o6Xicz8RK9tuu7tvrowTla6+VY2ikiAhJBCHQEhQ+fE36//kJECQUp/ObldcunvvM5Mvk9KrX8/F1mREaYECwcJRbVYVmlQxSMieub9uWxgmi8RIlphMT53AF76nKsiZ0PP9fv+5+lz6NKMTYVIxFkhYYhkun/JxgkCrUW8HgAHfZv5wV/Vceo2IEwFWEZPFfBFfSpOnX/qnojXxvfbOns7sUMptOJJCQsyoiP+evOentnLVv/qvc+q3CjpUOcAOsAPo0KMDOG0kq58AOljNltFOGB3g1Wk39AQ+xS8O8/f2tb0KFOBgKOMZL1U4wNeMYxxsv9E/WGcJZSGtFOEB7fTCvnubsV0HO3elSVt20/zFnBLJeSx2SYRDOIxGqPU8RgJPuF85+HmvCAoloAW0qpnN1ZoqVyeaB86JTwag9vO2+U4T8Oqd45RC8P1TgDARxX5JhfAg1M6n8RC/Vvnq03CY1Bm5s2EdFWWiq64nQELabXh/W6ELYrD0KGN/dy8Pnu/Hfp2LS/+ZITNElUYJRCp+/sOmQ9KI727UZhKaaVN7/e7eDp/n+d+v37nET/Jmln+chL03c1EfaZBcszZCIc/qeKRSqXhopLsRZGxnVCgYOdkLjTA1U75J7ShGrq85AEUWC04hNRKJJLmkXTYEEomQ8r+0uDorErLq35tqlf7X/UE2WrcsAJTp9U2t+1gLaU0MqaVZ41x+cQMQBkADJJuQWQAUZ5qUa1DDuQ+InAHJZa0akKHIcZY6Z9YY8wFKdS1K2mqRMqDWUVqrUnbWcM6a7C6zNrq66C4zNr4ssjYyPojyi6Pjefzlp9RXxx159GynISsw0ICMHEp2x2Pw96b1UZBRSilwUsStMGYtS6mEg8D//99rmnf3+uukV5OABjjgrdyfaZX/GqqAo8FB7AajPvD/7zSjunpyTr4H5QwKTbZUzt32yPZI6ZV5thZAFtEQuADh/f911tvqzrOO7GXtnH/GIfAnLBpDCGY3XSO9J83T05VsztrWeHDh27OzhAFr7M2RvfsBePIrxNn5wHj6cAVUp0pR5vRY/roO9m3aOvn/177VnXUPkU5IYt5onA5zd7hriHv0O/Lfmgs9U/Obh31IYl9QSfDwdtNuh0l/yQPCLsqCk7aAsgDwYxiG8fBxpbpvArSA3xLRKu3+nj/HSTuhYmYplrUe1IK1ZgUs8T+3urfPITbBbEhpWMR1wRYNLUqgLqa70lw8win+AxOkGc4hlEASFBLH+49zadu+ZpCODzJQKCd86ya/PCUX6OUgf4wKWKid69xkIaJpe8B9qYqXCivJzm0ubT+U1oRC5aKSEw4lgX+3l0fPDZgfC5PyJkVCCRLKvuc7UfJ5cruT7hDMYYIwRgghjAhp8O20fw2wgOmSf4buq3WCi1asL3tb8RLoYXGaTkRUytALu8f1t7tllNFh3+45Z+eWItkgUkSCpEEkc96Gae8EDyDdH9wnQUTEfiJHkJK653clm/QYm6mDz3L/exsG6IGkubz2yz5bg5njsnzHHhc5yjCOQwi22FGChFCOu19raU01dtpuYNXfAVGAH//IzvUXirFP/zv0Q8D3EOZgGihbNVTjCfTMK6jNIPTLEIwgAYxGFmACFAAmRAPARuKCGssWlDdc2DyUMI2KsDy6sEKGsCLmsBN8YacEwy5JhdXJhGnZouoghXXxouoTRkEEOBywO8ROy8zCKiUMYc0hGE+IBuOEgNsD1wcOJoEIBF76FNWvW8a/lWR8cpnwualV31D+g2XPb5YWzMFgE7wQfBUMiAAtzk8QD+7nLDCA3lr4ji7Q0qn9RVPfxlPKpM8205pLNKVuzXBniJpTlqg1ZdfZU/aMPWcvOFOuBXdyD+4UPAq33uSd+lb9t8irUghIFrgw8DAwDcQDKXQVA6xiA76MZ3wdZ3wa3iH+iPoCy31ii6hEQwzkY+RO0pNIrpNMfZQeJVCdlEEt0/+7SXv0Ns2MY4CpgemcrGjJK78i7vGxxvmOODaaYWbamPJQnJtgIt/rscV78eCP0M1GjQYdDqZhIlT0WSxeGk/pWQTGRLq5+prRdZ7EK3o6H/HJP8evCCaCIlCCYqAMR8LTUXtpI4gcpSOKxiNzFIqiMRoXY18ci6sEKq5NYklxEk9K02jmy6JZLItnVXm2SAtSnC+F5TtDRXQUU8xxchFpgJhMk5PSKJJ8aL2HUzy/nXlm2SqXxJZqrCGVy6mfFiVVRSGVVMuyZ9nHwjaTLVjWQfh/hK6gxvV3VUAXZJKUlpW3vMpRFQwnG7V6g83hhLwIiocIima5KB8TEqnBcRiJNC8IzFTdMC27WqfUes5ktjndvmisUmmtDVyBVLUGRD7VFYArSUHATgtlo6/1tt4Ol3u2+Bzs78vHs7B/UKRagDk+YCkBDFQJthOPcYcHfsUXMHXRbL/LZVg/OJt/7eaAsMTJdXMrUCuaLVhf/OXV7+irnJ6SCbEZgvAh3KOsYL642IdjkXJko4KjRshppO/9pI0aLFZX/N3DQxmbYOrjAT/79NOaeBWf88J2dwlitElg8r0ECXjeIqwTKkUDwaLg1SoH/uKvY/3gQ1Jj/KofmAvXXbL1+8nCn5e5j892isPgkDd8ZkN5u5fmmZMfahGqutcXnayYN6Xlw7NN46XUvlhu/lkVUl4w6XzysiO8fH1cuNCuSZWVv9ZVTS+k+kVz5S7r51DS4q660uy2speX4DLhin0E4kVJOLZoghXZU45b4SfhYo16VZcnHEuoYBwSe8U/L7TkdFxRq3AynWlNrRJqQDY4PozgA4ujA+sl2EOsrGNGbbHa8ztEtUG3WmuF0y1o9gyHOWSHaaOsAYlirvCmQIek0+zdqluzo9oDXSOVJOIzZTZrtuAKki0Ey0Jyq6qC6W5ShKjhtLwfszlR1u3ymUIhKYygjxZqQ4jMGiI2CNcgAINtsTVYRD/aUY8KyD1kZiJYQNsZWkIoN7igBUYGO9Zou9rQk93ZNa1qSYs6qkkd1s6WZ6sKE2/c3KwZwlBgE8R4k8A00o6++ED2lLdfLdw8l8oR0FH2KW0rQ6JMDtnNrdmNj9qDjG5iirnc7F7sBrIQbhOS1MFtX25g2/amFoBFyeuvIjZPbtqe1M32bnRTf937nIaxN4kJ5TOiRLYrigtKw+H1am3avnke0G78iZN8myoQtVa5xM5H+Y3Ss2tTnuRoW1HluNqHxXKYBEt4KHvBRmA5ra0eV8rpJ7Ku1z4/dxP/WD84MxS8hdi6vlhiVlQ1SmM4NbDTp/Y+P0MDWzmXZsbp6MnxvBiixZJn8AVb1/yMN2qWBjceS2pDo+krl0JvY7aXv1IL3nzP7UIcPB0/pF3dBK/eaL/t9Fgl+MJOxLV8FidqeKb5sgUXi2Ot2sTGU2edj3EKowZ2/CXvfrUN7TX56J6+XVybPM3erX/zkdzIzXeU6Fbfrw+u/mgcvhq6kPeVjfTS/UssNRSqoytJDzOtCE0aQuuJWz+4D1UrijRM/6Rw1XK8lao/8nSKlKSaeCgTB60KK5/2W/0puNbqSX7BuypUrxpl008XHRNfAtSUojuQPnMTOGmMap1HB/82N59DGUNsnD38aynt8URUd5jmY9TUGKH8q79vOzz69ttFvtdEbrzpfgc5ISzXY1pc7RCRT2y9SpMIrprR4vbHskEuxmTEa9Pt+TkKl7f2V0+8ZXu2/YeS2z02tq9o1pcn9upFSdPGO0Atn+Ewl1J8+ZkWS8R7c9OH7c+evtcOvo0VCnUOd+VLBrVyEpIX+5ph8Oaz12NYUkcWaK0ylwpZS00NzpJtp8Yt0enZiE/YZ7eSGujCfomrOdrze0U1VNUNbSEg6sn18wtRzG8QqEpthNNA1/v8GxBqhJS6NbEkO6yu696019d8GTJlPVxLtf75fzk/C7g+t3XWw2xo868ziOzl09OJDeBpHJXQlViH8EnQ/LVoO7cLwUZNk3V/ik2xJooyeCyJyzjrbxct1CyXtGtbLfLaUaHo9JeGqR58x+eNhyeib2qFKF1lLIksUriemEI5rZ9lJJGe04GUa0G346ZLHWFfLLIax3C1/iSXCgBNDwWpF9RQZmK1k1orduRjd8YVu7tbYluu6376eFLW00N8dlUnT5Yac6uSqE752qObLFAqqSuJLEIfrk/Uw0mbnh+4XnPxZTOgz3/F4/hkVd5Ivx7gEiVatx2fVLvY4QvjfA5L3OXfL3lTcbkiHtVcy/qh/sgdXe6IulA5HYYzG21vsPCN+5NBEzlJnWLNb9sbKbCnfOwD91cOrYRlDqbqRCw5ikQ/f+06f47Hz2Y0f/q0rdS9edC0PQIddCYbMMVPtLoQzf96srbYp9LOs7a3QXQ9AZL11duq3PWE7pLCA8/06vfdjw5eRvhJrR8qASnBJXaJu4d3DfGLdmADD7i5AzfgYk6eDsVLbyDak1/S8EVIyZ3KPMue9MKnzxrxj3wlVDFvedMZfOd5nNQy5UUHfxIVZZWnU5iluWj4MsWfJSRC96du732sBlKbqpzkkjQSp4R/dkuFt6ELiA1UnyEyl+pX2uFxsgZSm6occkla8rje8FhIpKkdF2sDO+sXyKB9KoXU0i7Ir7F1VZwunWqzy4sB6fCjSMQPhGEh5vpwty1uYThoAXqeC0G4NIlRVnVCJX1db50yVyJcX4AiFK9XV9ehnx/1HI/VMsvSJI/xYf26hnnkXUuhZnhiqVArLcVqi3MhO3PMwPew1GNQ38blrmMJO7ElUR2F3APuZfyiF6niEsEaBMvLrBKofzlTkSa/SvrBPIXY4QGJGn2oN34J/aAUxJ/Hq0Gc9uF3/FvJEinZqrPY24VM9FXO61tdJiyRawzTfx4A5TJD2fjoiHkUWBfuHdBKhp4A0TSrwI9BG7imK2ZdQhPfWNOAH4JYh7a3EqkdfhaKYbwyDqVEE0z+grfBACEA9iYjNkyIhLM5xmuUwV8WjSTZcqTIUy1NjfFCKZe4SZO3jxH/MKn+7RME1ii9eEF/MZc+Inz9CUN8YGL+858LQrVemvSwxts8whDvuDvz30QIjCNfMBvs+plhgPF84nj7hGD8/P6Duj0ji0M/6Dq9t8LeRCMlKnwXNiSPbxNsk4tzvGycPaA4m31YBvc5jKOextkmH+doQRz0MXvI5kovrqX/pLhi/L5n5lbGvHy6uSQWf9YsLqg7lPnZxfEGQqlVfcvbhvPibczl4byyl6TURW9rMWy5oujdtXpaMkkgF83nwXtO17Z9uw7BpYVugztrH3TFcRgZaFSQ+K2zvey4ncSllPDIzbmQeAb7ONvzZJzIt/C7lLHjozQDPIPlJVFUC0kXh+9GYTGkFTVb8QsODq1sKZdtc6VU2md8xJxEbxP8OzJOh6XGdzAGHpYjOy215rT2s5E45nUrWoPgN5iuFtUfU3CvGmc2NnY+8b+v67tw6J8MYC+TQC6LNDgfOK6OyuubEglkg1TDwtvR5heOPe0HnjbpldAWCI6kPGGliT/KOuBFgBptoXqfhzPwhTV38B8KWXf/rTZfhuOobHTWj6N54UTtyV7+8a+bhR1shsosivZ4HkFbUl7IMGxxznXMP4H1Tz7iN87iKYfT3/ez4LET6FTAOP/NfbkQ29XmFZac6wtaUq0mnX0365eqUrs0Ky07Nd9vWpPylCSmNqaYEczVZK5FOV8r38b6pcdxd9AfJlDMSDXFt9P5T/Ij2439IaPu7E+t7+EEBl82Wb0mArDXy62Jjlk9zknVr29ymnQNNk65Hd5vlrGBiod6wM1GiRstvLGSZPsY0RTFkXkiZtosZNN190Y1F7ud5uH250KCxrVUcnatkZFTt5Ln0gaFudeCalbV5PnVYtKiWhkKaB9aVrvkHVBg3UmKBngLahiFNPWh0I5JtjwDbyt7imk1dGfzZdRWZs+oO+qq7l6ujAn/HBaWXmyXitFykyACjOMB8/hgQgIwMgSIQoFxImAX1mFMTQqU5QfnIhLUVMVvmqDcBDddUO7i5ymjymVWpYT5SNgcCfMTO5nG1yCqZRpVk7Ag0QULWy66FdJrZRKvVRLiF0YrYjXxm3DJcVsvPU4bZcUqSmGbJe4OmXanxN0l0zYkkRIowxIR3VZh20TaLkzVrOxIQmwpiC5V2M6WRRrRfQ9p+mUgOrWsekzsMmXYEz193ofhC7LsBf3Wi7LpJY3rZZn0ikb0mqx7XcN6s9k6Ng773lZvLNiVAYv7S+qEhD2DRuhcfo1hQ8gUxdawDmfW2FeGJdbzYJoJUGhRrleWC/O7Mgsm/qhlFdAZwoeNqoLNUBzvaRr8wjWjVwT5z+fj5hJuuezPx5XDewnjCH18evTx8cJ+IyO6TZQGI1gYwWLluoTl2/zeYbaE05VNBghrAiIGKCPZYxldswxnx5yEGWNWRqVSNemwir0DvHcHFcC+Vbz3co1y+te4D7SX4sre/pwyuaIs5cGRcRBSyEEu8nAJzqd/ZlVFRc8nIBKQvkXZ6zql4MaC232q6cD+gH02CcwVzBRcn88N5v002Q1LSi7jwGVDBgqsCjNmBYVaNmG4WhLqNgZl4w3tYKIbvAhbktftnKDjMP/c8EGS1Uw38xLBDb6VPbjhwYAN+QtbNqdv51BzcPujQdUHt9vAa/3wDa1aSz3rRgmjcjF39ZkJlMi6gz4U3Gj3Jek9WeMAnKdbSDEBuO13ascxQZ5o4PBep6Mk9J6z7xHyydttY4KG/DnDKEECnY4rQY1q3nGHy56D59JQQhZO1RRwbT2cIYmAQyTuUIZ6sVg2harDcwhlysnI2QU1MHjFQK+OLXGhN8MxMqZCOjixT9+DkGYMJ06H/MsomDkczIxOYMFl1PGKL9lypvcN9fToRNQbhGRsNVW3yV9azlfoeMw6Z4hBgMKUsL1efIVcGJPYo/P6XyzxKExW4NJ1zvWlO5H7YfV388YBN4BBFq/Z6/+T1U7o+aGi47HjMF/q0ssDuuqxcX1+PFbdDLn1KrxYvY3Fj+qJ8PbCasXgtbBuoETciI94trWeFn3bB9ov+O7TMbcj131VxT1Thgd8/SbkOkBC8bVLso1aWNbM4+q/42eexXayLcW7JYNQAWM/0WxL2ZNk5d7jvizh5Vm1uNavGZ1tHFcu4q9H/xHsv9373c48He9WxN6+q81XeHVdzi6faj05BekBdmYnHlfacjnwjM06bdiXVtxqz8u9vVIo9cLKAqwcKQ9gsY9oW5HQNsnpYDVrdKRqH8DW4NqijLmjLdYr+8UHlqZP5L4c9g/AfiwtrpRJ97GcR2pj66rv7ppbelejasQvprfl8T3IvnxjqmhUMsoEWueXGs3gU2mPsGtEdhruwya4VD113lVXWOd2MfY575o7AxVwnGq2OW9ZNUphWrABT7HIBel7cLuemC2461UD68/EX/QQ0+Le7Z/vV9cFr7Qvn3PUN7pz1mbHH01Xaq+X//evdcxWJxc29wVUq76mtCisUVSaAZZw4kvrjYO2N4XH9rUmDeyt7zzXINmz0TqDamwmShmz/noFCj2jy/b04TRARoMvN8sN143FM72G3hxTHC2FE9Kx110GZ+wWJ6wvUeek+2k6+WDSYLTeF9Ed8yqnaHJabcEWCch5+yZmLW81aK3/AP9m0eofK2aOYyexOHo8FpetDeUjYHa9d8yM1vtxFu237B69CZ2s6eino4899Fq4kZvXhY+H30ThjKZOfKwZQeekgMzwmCO3u6/JAE6rJfAxuzuZ99geWK9b6yvHqfeA6tEv0iR2kGQM6oanpTN/OsPJdj/pvYTjHL/P8EV6pb/5EN7pP4enOU1l+I7fR6s9TYBWPuyKFG5Bj5bB2u5Y07xj1gHNb4ljZyHVti6UUFIChVU9ZT62ABu9kUauB7R/KYZCmTxzd20z1FfYvhRosdvqpKuzd7YTNI2n035NzpwgurhwNQJAaqdiL0VnH5lWOnbcywyZN9n6jOhw3ID7CPMec9p12dNijrHbd62B7T597sW/oWLBY1m+gt0bxzgWokWBJbZ+uUBnDbAlLxH7zhWUY5xkQZemKknXL5E2znFYWxJ02LMpGKeXL8Fnr2ZawR48atBP6znhZ4XZPJ6H6deUoBMUKQDYMA4sPOIRxzgt7b11QcGQ5I0bps1fKAE92AojHt5OFHw9BqwHgNqlFtYHaXaE1SdaIXUiCtgPKYWnPOz9hhEyYplTyN8Dl6KtTd5HAe19MYPESDnqpuZOi66CaLG7Yf9cvPkhDauxC7k9Hv2QO1V+igGnCxgsysGOdiSFWEfBFU/3+60WH+DGBZj+ou5BQGyOJDDrNZtVzOU2LzmKPKQkH4zd5lB1HOaIF4KdUbJdnqHVGtUFIAUBVxu4XgGI/3YsKD9wFla7TBYt7aikZxLpxKoeU0c5pf7R7dLrO6rGQGZi1hPqTzExEFqctwBYAjQ+d2HGtcFasJ+Smbk6PSZKi/vyZUtEtBzX3XtF69BSEUcc5ekkm8Zyvo+pdQbWbeNiXWWcMBEJtTz6aOksndQtT6Mb2DrpvWRHYhvOHEu0gVpVtlVPLSuvqZVjTlvZ+9vCcP9IJ8gheY1P0ohuxhaQmidOuP2jMbtLryEgtvb+pKelZpHI7tn5TivyTZAvp3Qyz61ErFUurSif0uI5YEtGdYsTJvZiyu9WppgDtSB5OZUg5KW814eZfQTGN07bvAQ20bmj415h8GeLld2VgLwexfLF7xnZsfwBMwDMckKBQgIAgOggakRH10zM4Q6HAtqSEKWchT+f6RkoueEGNP/wcHaP/Y3y4aHX80sN4JIn3gQcD4prQhotLX6AQvZhu/7c/nF+ntxY7Z8ajOx8hR5sEzZJfj7jCyxxskXc4Oh/bqune+EaObNalUUToDfMPI5eYGbFvVu2XtapW2z2y3zu7LmFRPO/h8X8n9t1TNettsibDAxLDj7f+wQpYLWHVJ7i97KBEeBEMBKEDdTqIHxw9kDcgDoxmEz3UQWWGASt2e8zNBHKh98PYN64re7VCwZ86E3mq8WViqo9G7e4FhN6XHxsqls/H/rvUTvmnQBa0Vyirxb6PQIY8mIApGF2ETA5gwfY9y5ov8eOzoClzkzB0WmOw88+ECVYzHpA1gd63otmLSSZJvAOg9nh9/FaDWIu1WwrCo1SsL/CG0aADR77/wz5ESIFP1OQDUPpqIeAu1wxvTwc7eXjWK8AbTWk6p1IKDIXrRdtEG0U2YnsRQ4id5G3COp2e15FoBXvQ6a0h6vYiT7f7cs+oTQPXyevpglnxDuHbxnTuxXfjcudIhhc377ZuzHApT3C5NkaIm8GJ+eSLZsDhR4TXq7VCUbuuk7HgqfdDxziuNx70tb1+IEXbpBrD040ucqcRnJy3RG5PKdxEZG9B+dmyhbX7Y3e4CJXeO6GC13csyCHjlzvHuC1PR3sgOw1kuWYHD2x/8hjNzsLvFyZcZBHzulO4OUE2+3LSSNPNPR04fyeCQ60y9oZtuWCLfmQ+/9PDakIAyyGZCDGKHzDmEBGs+KTcILYc6N4eEEcBFCCQiCT5TELS0KeFqPJLIGWWoq2TCCkEMzIYqH0LReBZ6NNhrtNDEvN4hjbQElghyRirTJxZNkLZTuIKFFijLccRpQph46qYOCY46x84hQDlSpZ+dxpBqqdYeYbF6CLrqFcdwdx1z2U++4jWjxEeeQJPU89hZ55ga3VK1yvvebhtH9xtfuA76OvLPT6xly/7/gGDDI14T/op5+IX35xkzPELhgJTIyHFExJgCxwDUE2OIYiFyYmQh7MCEM+TM/E1EGXmk5DSrZjSVlbc9sRWUOSoAmSoM27qTJoYmpiamL6Su5rPqj04/g3/erdgp76PdWZJGiCNtSyhlqVQkxYWVtZkwRNkARJ0ARJGNP2crPPj9n2pMrG9aw9mHMvPdjvff187lUiCU8M97r/oalguxACLPoMcLKDPJr7qfCZMhIaZfVmSvU5UlqUzougXyygFFFESwIOiw1nPvbWIlxjjJqbxuqQod9WyzTOE3KgPAdhphjJAsEjwYvkSOGNWuKQ7R7MDu1/iWx589lgRWA5VlpBXIUAScoTZVbYWEaoaGGlTVFu7rpxTiLp5iSSzq3ustc+e+2z177uqMBps802O2B1N4F8i+VbbJdttttlmy3dWI3Thm7IDvnucKc75nfKt3ieP8+Xb/GF/HE/yLfHYogd9ttjZwh7dVkyBxRGgMA7BPIrcGqq3JSd29bUNDMlw648uBgCb180mFnxDiZ77nKRc2OcVsNW57527j3nIgC7kkCeP+iSO+ciuLWvP82eew7bGQ6EKJz+He66vfkLeOPp904X8ABij2cPOJ3WUDyhITmVbSwjKyLJJP+2t3IbJWsPzY0nek4uxxwSTn3nM5x97wKP/Kh4YmzRpq0ogPe4QB8my74pVGgOM2W/qpg1fwsYqpyFnVm3JyrNFzBCkVgilckVShVrYGhkamZlbWtn7+Do5Ozi6ubu4enlnyywcXDxNGjU5KAevWf6HlnyAPQbMmzEmHETnfboDDjksCOOOua4E06aNWfeKadd9wuDRTdUQp/6r1BgfnWIXXJCcfAGOGqT+EcJmO4UBWgsbBxcPHx6BPQJGdxMhCx6rGvJzaiNy+nBhkibHhu1OE5ud4c73fUEOHr3Rc/u9rWegxflpt6RHFnASaf8rcrpkpqkpeg0Kn1HQY+rAqdjvByfTgAnnWqlyd+qnD5h4HlV8FW+oxbl2ofgE1t96nNf+NJXvj7hr/2uTyrhCgOXe/J2jNMi9xZwwkmn/K3K6RMqhucVB/C6vo6DyfBdxCu0nfxnEzy0XCDxyNLC2tblMXPAYSV3WrcJ6yGjTqvtk+MCp9KvRQ1zx9OxAJG+/vi9ZOkGXO33/pcLMpep3DHG/MyRB+bPBzbBdvFsLRJ6WyTaapvtlBUPlSj5akkbBqW1D+x3q9s94wWHHHbEMTiCEEVkyDBde0bGgLMjY9tBRCCi6EEgKd7uIEXkGozVVAqXTzzR+ECvsrlt3+UnHZfpotY5M+fcaXntEoTPX/RfefNp+alN/MAxePxGWQa/IiPvEOFRWQfhgB8hR6DXdXC9qkOaFJ5L9ypusuxRX73d2j7c3tsEd+ayOtb6sUIXaDF+3e6LVzZUOZU4mo0FJiuCFJ+z65NZyspiSWwKRfQuC1Ufp3BOKVjxc26q89Q/kfluuGmBp15ZpM1X8tIOw5/3lCPboWi3higUNfHh5sIGo6c/Eotx5UolvkowobTAxKP3u8pxOgmkTJkyZcqUKafYjCHTyH9l0omMtiNOm0GhMVhKKmoaWjp6BkYmZhZWNs4IMC7BCu0KI4ITFROXkJSSlpGVizyjU1CM7/0x0ZqiHsPjnveCF73kZa941Wu7U2uvoYfuFHnGpKCopIxXUY0a41KPBiPT1NLW0dUjRJ+B3GiweGnyDKWgGDXGpx4NBtPU0tbR1SN8Pc1Je2kCFaQezesxPO55L3jRS172ile9lh5sR+QZTkGxGrGaaGnr6OoRdrMp6T4A0ClKDKWMV1GNBmPS1NLW0dUjxKM4j3ncE570lKc943kveNFLXvaKV5vXFpRwiqEqKJvKVyPBXhRoLGwcXDx8egT0CRmY/CYiCFu0g2qVVL8ccp3irUnsvvGASVvbrLvPi4FR+2zKrQf+U6OqgxeG8THSiqrqKzu6YGHaduQVsaOqnKLjFiGqk+UZyCn/5NTdfKVFVU2V01JfvgU8usVVSFahT5myj6cDHNM2jR/wO05Dp7tFUS9+5YozaUbt1tCzcyE38/v0233D+qhMfQW9fsNt/Kw6M6+MO/IXdMPNaF3YS6+81uaNt/7xzr/1qabLgB/NYAa+74msv7gWT5VpdPV1VeMYmIhXsfZ6SVXaFCLFGj3WBWHyszg0xAnqotsreP8Q0luS59BJp990ZbfqKaGBiIldhO0uoSxQHRC6zdC/n6y3BUGHfzPZUxMaA7rmNfs4DCxlAPqXjwFL5aApq3Tj1WvEvednuSri7hnNlxB5r0Ixj7X34SNR+D2oGM1h9kNqeR4eD/tbxdRHvUAnKdqD2BE2ULPtgYtPQMjw8mU2FZoWg8XVgeOOr6/ObBQzGzv3SSdHudU7U2mVXK2aXBv/z7Pz1Dxs7NyRwhax6oR7UAnpEAbuknHEst26Vv0fgrQkzcZHHu89qh/ff2ATIaabAXIIhIuIMDkc9VGIBmhIRk6BoqTDMODosYxMrGzMLOwcVNRoGlpOLm4eXj5+AUF5wvIViChUJCompFhcSTB+BPUAupbI+PmjZVgTbuIWEWTaGmmZdbOszGumzbKHlTax3RxN8kt/zjEHafNvaqjyUU8alSHz+UHDwIuEhUNEQkVDRsElcGdu511C6H3vBdQK1TipWMmlg943FipBKTWUyBUmQI+AcWO+MaUVqRpTFXRd/RhCsTJVXvhXKDQGixMRxYuJEyQiODp0xLEzIUwuOu6Fyj9iQbEK0y+dNHEHhDL1grELsGlm05WqZIaVkCDsbmPWedS1zne8Cfa1XDlF5dK8vCVnjgIxWjjPTlZRwUTSsiY3mYRSvdOraIiqyA9lhMfccPRr47lf8wpXe6QHuJtzzq+WgO0spukcJwTFQqHTc9dU0KCQHUX3ptA5ZM7JdwROxEPN2+4rJrvGs8lNM1tedS8xnXIaXHxaH8VAkcU+v3uGFlTnlgi5+jvfF6sWVU2Twh1jKLtDONnps6GVq4L5pAi0feDVHwKCOhAkCvUA2gOHJULhrK58/q6S4dwQaAyxV6XIFZbHVwyyVmnI5Tvi1VV6FYFcDiMuWiO8kuUSD0UxAcHmeQhMJYbEc2lzMCQUFuchMCQo8/M7MCSEZedmGBLn9iw43lwFhoS2b87ZYEi85sSBIbHcDgZDotqaDUNiDPhfATIGDcf3DmPnjx50J7FxitS3pZeSNsG1eeOMRGLF/dVrvB67bNjfcLP99RSybl8+hEAmzn68TmYtGa03XPxoRStf7JFao8x4zVlV7Xr6GvFJjWEoHw8Xn2bCLoXlRBU6gycSlDW2RfLOPEGmHb7ySYDKAbFu81Wnii1PjS9Gncu4snU86eqcxpT5QHQCdJquUD/M6vSAtvwO0XjdAHeNbss0Vgt1pQ4Cj3YBXjH8uZX6FmhA2dhuqCO1GXiE5rSjZnAgGMCqSSVUXkLu6SOBB0itB6NIpptogKidfRHGPMCwrt3m5kE2MQHE8NUnaMmqZvuQVyY6bVDwtb6IF7KHLwHCIXpEQIZ5YvDw95LAk8bZVX7VLlWh8gov1fHghfPGJaU0dOjJoX3kDB2vtZ/NEYfgbojdfMqn8Gpyg6xcKFfZkN2rdNZg3biSbZlKoAKYnQ8ErzzMZ7G9TY+v47MfyzyEHyWX4EdBOfzIymYqkDnENxgDEYlSllGA7k0mnVxPEu4o0TgBwoYSLMwQchRfnL2365O6gv6uRaMFUfzzogXsPmpqiW2dosGS8TpyIAoqWRIk+8aHEYXsEO9HAiVRZOQojjZ5QGKeqit2ArNA8Q/lhRTiJcfDF/0wwlMq0wts/HdbPYGUcXOHw1LzzebGcRh3FmD3OdKOxY3bkE/k3VpE15rJixdCeeUxHWNblcqXKVWiKOFCtZ+aNw8FfGzB0N9UVCrYSr5040uIxw+ce4rIF248QXz5Y7RolefQF7SBg80Li1filfie+I1iscXtv4f3ocueu0VvPbAV4sm9B1bEMVWAgwlDRRoStseBT4D/zrXHvL24Dz1nHpnVEbfYZ8MiJfrA6JRzTaxIqDKSDm8wuAvKrSSZph5bjMB+KrOFnHAIFDC4C49M97jBPgv5ycd6ZqQjD8G4UeUENUxpGbam3dNlsat3WADlfSB2W7L7vMLInsXPV8zos45nv3+Cj/OJA4vK/MRpruyIO3yFi513/pRP5ehC5zj2qMNMMKIJ2ySVT8U105QT7+Sqyyw85/SL+7ZMO+kQPW+60U6F9sZZfddfurrKKuzRlpqov9aqK2+4rnJVFdeRi5lS/mvoUiWIlkg8sUQVabB8kVy4uGMMk4MEYgsTedBsyxlKNrEQ8cUWTRYzmoPZk8Zoo44sKRGGFULgCYonptAhODR70ElzxgzZ5HVPe9CdbnWty5zvTCeab5qxc6R8YNaUMTYY/5cgSogcr5r+rIyrV/vUrCoVSS6JRIoSSUjB5JNFWkmF0D+ZZpQhemihmvMcZhfbWM8KqpjNJArIIJ4RDNNFjiriNKEGIIIBChcMWMXk7CjvrQU1KIEC6YgHFxTXhwhJmGTJPUcRF2kXb+7Nl/m3kXAoIrxoBkpShKN+vj7i5enhbm2sElHEcTuO61/w7muVOMqUU5kKizlXMzNTVVUVEREhSRIAEJ7/KF3atst5Zyos1vzMzExVVVVERIQkSQBAsZZiMzMzs9wVJ5qqqqqIiAhJkgCAGwquqqqqqqqqqqoKAAAAAAAAAAAgcwAAAAAAAAAAAOEAAAAAAAAAAAAAAAAAGPykWXyfiZLYSVUZYU56FCkfCy0p5FL15yZIrPdzvFcNSilxFC+D42Vn7P9FXv4//r9Fuqupp7s1lWVRBOvmfYCb3Xy6eVp4eLi5y70MSpIkCQAAMPigdcmHuf6pn/yFn+txT/VwiigUPeY0/A+aET1aVCkV8wtzcro1ynhgQJuMclEiyeIhw0Mjhp9V30TGpJyDzecn9hlFft+mxjIJD1swplezSo8M6ZCVEkMgEQIbQoGHQngcHfk4VXLE8GNH/YWypo06CSZavvVLq1Om0KOWTOjXqlq5YV1yqsQRiUDkoKMiQCOCBwsqpM/g38/B4cYIwxFhPFhgoMAJg/x19R5djNuevtBmq/M7flDGI/u0qFUqQnLSRJkAEize+KHRIUPIUUok8GNFjZwwLjhU4ARBuEclw3P3NKhTq1K5YrkypVGuOV/eb71+EK8iNF51iKrgUlRgyOP2WUFRgSHv18V9Fy/FEODjFXeF+AkRIkSIEMGCBQsWLJiCgoKCgkKgQIECBQokJycnJ09539miViBeci9Mi0CB5ORDnp2iIS71NEvZtbmKwldzJkfhYWurKTh7vu4XKbkCdnEG7LY1zHh8tg4gHvXqjFrAy+1UXeXpZ/zcL/FJj25HuF3evXgZIq7qkh0myp+Odix0t0uyQ6Yp46iDQrO7ZAetlceWD/ilS3bApHMCMYDaLtl+E8bxBQCWd0n2WW90R3EC7++S7YUPPwONN3W4RyLVE5JydTIqM3qjf26uv38hYdUiomLqxSUl1KlRG9BRchQFdqPsNLEdHbZV8sB/zObGjIgIsDdlfxkg9gEGGA4K3Vpp1SiloRJlFRlf7jygSw/sWCJZAhD0ABNQBsE0BRHaIJinJMIaIFi1IGD7CNYtiXB8RLa1JJnrI2V7C1J4PlJ2tCTgtyTY2TYRvZak7NaSaiXTkfUJBkAbY9AdyacWGlg8pZ2KphEYYeu9zDhb3BdmYWVjR3Nw8/Cq4sJwRtAhCSA/GBEEhWGu3QkUPa1yRAvi4uhUwScQwxJCBEQYNKTf5bRiDLPTN4zqYreutYVwru8s9gQfCEgaBPmCZ5sI0FeAndoS10Cqv0S2lN2r7OpTtuXjbE5lRqQixcmnu+c21V2PvlCTpEKowtgd4REco0LqnX7DL3iVl3uEKx6OfDuOg32wx1bzcODBZeZpjvTzwjXnKOWDS/oIDKrN/LgiLRxw5vDTgYgeVcd3tYl+r8/PRuj1Gun6KRN+E9F+8FvpLpN5fPja5kD9xPRDQz9LVksf8v7WTf3Xxov+Y+9VX+p4Om/rCy73nmze5MnUzONzWg+ffuD06Xv5p2/33WZ7l+l6wyBntya0cOt73bqWq6ORK6k/1+Ty/pIfF/bnN2r9v+yf9i0/yXhLRAh/e8nopuO4Yo8hw5OWE23sZF8VQMur+55ND0t/urTbHlRssUX2T80UDR359ly4Y7u1LjktLuwbZ3WPX98H9WlV01Rn3nJSueq0dP7pEnSTtEWiFmpSt4CqxNP57n5McTzJ5ZDNpcp6k8i/FggTTGau2TwUCu1M1xna0NWzMH9YacUb61Hp3od160YTU2sPXVnX4CgK759c7kNjbPDNPuiICHxa3tPTS7KAe/VF/gTzXim3wFrn1UJzMmvrarbj+oC3BZup+etRzLxDU+nJud7rT69b8vP8vUjNjHQ0NiMe55q476f3Ytp+6oaLKa9yuffTA1wsWDS5UCWTtr4c/Wfi1FSvbhoe8NqSzU97inXU9vZYYx1/Amt+KQtU7etGAaNmV5jEMP0FLBl/AotpLMiy/KlL1/WEXFBdoOYyxM/J77D4TCwLjI+LQ6xM9qH5W5mnNsH0GZJTUjOzcQqLiIor40VmGYUQy20UJVa8HZKpZcn2lzyHlDmqQo2zLqpzXYO7WjzyTKt2H3XoNHBXXIlBV6edVj3gB4UPIpSCBwcBcOBn807PDeavMV2RlvX/q0GQvkL6LruCqqZKObOILjsS8UC1SpUzr7tGwHxswP4AfeLAgYAs9R4ihgTxhzmpp/fW8iPeqaYsLm/d3OqIjxL4WU37QCRY9UbZiQWsn6mLPKTsBFWyLJKTSkTqiTVRAJe04kOtzUBmprYDPwHeSaHAV6HMS+3sNlojAjJ88WPNMK2cUsjKRJKreEF6sjwiea4iy4yh4JCkkEmf3DACeiiugmN3C+Gzk32uFoJMRYWgkTmwt1u5NvsSGYy1lgtGQj6ZYiXS7L73NZMQ2ciD3ZIC8MqGuzopO9dcJOirhwnvjS9Fr6EdImNhDhuFtExQvyF5EiLM6F1nBJwpzHgB1p+hWAkp5/A5ZdZinE8k50Cte5rnCN9WQ2oFSaykOMjZlylJtThMm5alTxYv55t37a8cWESm6+WP9gqXCJBlAgj6aBTwd+AxwP5U+5HntPVrstsdnbp95MjW4zRbT9mxjJVaxrVQ9373TG3uTI8+8/gv85c97QBylqUZv9LUWWbSsj7MbLZ+2e7M0mL6cqSMOabauGdN/5f//SfeeMpfT/X3Uw09TcNzLj9vZOd05hWevDL5TdRvc+gdit6j7H0aPnT240o/rehLcr4u7XsyfiLrp/J+KvlnKn+m/udyfyH9d1q3ZBVmB8xNmF/AG+CeAM8eoHpf+G0DFgID6ElbuK5J61T1pV1ZfUVf27tGv8gIgzO+/PBoKDAWnShMvhHJTGdmyEPqw+nDhSOKuP5o5xh3fChZPDmZmW4/vx38cva3p/786e9/8Ieb27/8x8/86eaOz/7tt/+AbI3din+BMxP/+e3/7jj4r5sPHf7erbd2XX/kjiP3HDtwfNfx60/sObH35N2n95zZc/bA+V88evaxW67e2P33Z3t7f/18foT9W/uPD/ztxb+/lIntsWIKE29qJABQTPCfnaXqGTNGZ+UfQ9myDsd2LM6tbRfiH30dsQLg0Q+JFSGmjz3ufsmqjbnjof3Q7kgqLvxNH94/PfCDz/NbL8YCq3P23YFXqQOMr6ceVg9r8r0LejO4L/AAF+/YLW5psOEK2Frywa0Btv98vRr0+oD5LochsAGHL6386O1PDJwKfuh3lbYEFnjsfVNVyRLA+/8UyUngEbnSKUVbZSk/HkJsVHgI0swAAUHQBVvbQ9/5G9d33vql79zVpJ5jGCYaSNI0u/SdxTN8Zh3Ye0arDglG0yLoMs1J3wPu/vXHx14uDPi2ryefv5nsWJZOlmozXo8HlcofpbVrkT7h/cE8Q5HNTmLsZHPWidW+0IVtMoqmxppHjV4A5iZwk7hZOC3HcibOxuVxUa7C+uRKk/Gplc+skueYhgQswJGbEpUxyer9YoD9gKIo7qdm5miOWXqIKwIDv1PYc+jBxn9DX+SHex2PX9hJI2kgzwE+/unjabbuxy4vpC8cH82dIz6a/9G8D9fI1vjqDVd//C7aDS3vdWyi0GseOJy9XtHF/fZ1/RIw+tXPFVrxQsWoGofd4noe60sheqcfyVuLRIgc5LkmCubRN5BZavfDBt+NU02sqeRDPreE4s7o7OY+/Ij0YGyRCl2jaCjAW8aYsUuz5yh8qlKZNi84Tk+nsde96pDzXlfhMyelZBR94einn8KlzwRNQ0vHw8vHVW8eqvjwNdusVHlZYaVV/pDgP0/tkiJVhp3Sqe1ToNB++U446ZRjfqp3i1ajm270rxq0eeOtl7rt1WWxOwPg3V089IywVELPhhdFMnsHe4MhERHuydwJYaAXBOdsY4UTA9sLDmcuvuTOsk7lbF7AOfzNnWvjdpzHx9z5Nm1wQXoK/e8WxjTAWAMw7w7QzYP9nk7gqCsBe14v2DkDYCcwlk8dsyr2WZa3k2bTRqviogUvCkFN9H/azrspHogU5ZqgBtiqXXdzPWyeee9ZuB+d0zpIstBraq0sKv0z6TZm5G/FWhKVgJAhEeAN7Ygsyqzlk6uDIS89UKLUTE8TtjeFNhAttCMJZIqRhLKB9i4hmtIoLGfEn3ZUxJuRrrE6XXmXOIlPSii4ulHlpdE2iTjCZSP1uRqBjEH14+SwkwMg5UBRgATFufWjPR8ieLwLdJ5I6aNhZmdgw3xhC2mG3v9AWtzuX3DGEFz7NMDpgujjYD9cZqjpFLoprWiSGMGHWMIGLGw8CUK8qBjMih2ng9plSQ1qkwemFNjMa1YmqLpcl+XTH3vvpanv2CayuSdSynkaUTCiWeaZuqV+oVRXHdzN+2DUDjw8ls4/GCyecVrnDivSxtKBFx1hEjyRF0Mzm5ok6VGAb72rbrf0leUtlEZPolCdmc+ai6IBSe+db5dnSZ6Yy0ouBA/JYga4HPPiijDdkYCRgdA05MFkaH0O4h0tmpXm832zsKNoQIZ7oMIAc8VEEbKx3GctL/S8Xq6Lfcj9IvS369Kk12Vsn6pQBp8Ua5jBdbbfsN3/z92KiqaBbEsd+AWy7bPXoFruYY5a+t3p9rzn9VdI+SdyJCyFbvnumCQENvDyDOaYLW7uIFFIsqNkPiFhR1nsECJDi2JbHOWRFjRwKOvsbPDGHmHdDrGSTuS2rFOftjXiuXuRowfT/SwOzCqUbj/xULgb7BdSdB/pyH6w7/aid58Fkse0/uyPMKvmUE2lHNNPLm+60FTzIJPXX52ktuvpukmzFN8666wv9slcooS3xbpZbjfPL3ZAulyVNUaz2E7UsBTpjdTTuHa5/tTOE4JFyJjS3hQtplp7sr8N4J9cxO5F+9KwwqGXYZhh3y4QhliZBWrAV0+ml61g/Wh0NPtRXz6FX3AjF03nknBnOEqN0QSjPLc9ueehLBYhbLLqlHyCc1DvyK2vbzLk7xHbz7njTME8ZR0YhPQMbAO1jLeAFA/r9YwzLeeiGt6VgFK5U/UBm0yUqXIp8nTClO4abyWvJ+7snll3PoaAhBP8dCW1jdFxoG1Ug+SzTVAHO0OfD6v7eDkbSHMO1D6K/NEc+GWkJ9A+p6sLJBZUW+WDCmTRjbY/fri67U0jcFztHPMusU+SIPJ2SHdmhzaOqxPrVV6w2TskRJ1QSLbLszxaaUkv9atEyG2HBnKDN2huCFZ3281Rq+9Tt1MmM/Ux+56tZqvVge+r9xuktVkv4AuD2R2yR7cmieco2VNDEI+7hXGERyla7e+A2wJQbIzZFlHkRxH1EkVFre9c1jb9l1fwwzVTbNMzxcwN1DqjAY+0MBYeqR+5sbGbFZjkhG/uL8kjFOe8L/kBvHGqpfMFaD50W979bQPklBfxrmEmVfVM9oPB73hI5cHA1d3mJW6q3ayrN7c8h/NkRnVD+fbwTyv8HI2O9soomMUChJCDFeckpT5BTZcVsx4G1uDxPNDiRf36K2RIX8rCzkxnmNtnl8fW0eJU5CrvLbQpSi9CHh3k0aKvmcqAe0hV9a4+7YTCQtdccmYCirAAovLWqRa7vLdk5S/UBuGrWqtg9c/ndEisT9M4xdhsufqBc9Bo7kKnIQdzuxk6nLpP0ZAv5L9zgMJAIRRgOm5H2XHgTDufZ6oFyJb4fUb2QkkY4CmMvOzysXC/qxh22QPcRfcWLKZ+OC2t3K2aNeEZ6Hj0wXRkacuMxx78ya6Zd5KxAJGJ81Wc59jqkIUB2W24EEdHIaL6O7cW8hYybFcpcWCHrKG41OuxShTqPlfs0/9fjKMx7WhLQLMrj39dLRDZgM0edR6vF0QcljoNpclDjvDjuyiLDcHtWNv+BoaPEbe9hndBj864Hm3bZgEDGiT60Wq7/33XFkPt8KumQecPe+N5vxkem/+FFOWLB+QYfGQh9JwOB11ncyM9AKLPJuQzHEIvLEze8YxTovFEsbPY2f43fxZH6jeWLCvXbBZGtqjClFqLYR7yLTxzUozV4SdUxiQkGazlgBPDHSUouRixE8giwdhwhOvSmUdXXpUnEqeSBuvOef5Tsw2enrGNWZ6ZrqLAyp6wxypIiOvjuGMNXXUk6dxYTnNqbbI5GvIoUT8WGtG74LyYYCW2rafrunolyYlgHqvqb/P1psB9M1bMd4WfRUs8i4VYAfLzw31ON3meylxqBjUzNWnrrxmmdK2uJv3l4OqvApy4yolrnEB3Tq/11013g9awziS97rInlVJxwlhzCuchylHX+RCoSu8fwQw3zTgz96XCfsATmSQnPL2hfJxjs+iBWKF1km6O1A8N+W1THlkGXkB42M0xafK7g2qaU1Gnwfb/MmMNWUmM0gz88kBvMN7CsGRSAXylXijsVg8lVgzOmfwOlL1nStnMNYjyL51d1/KgGn93W6g+CcD66Qw+9fiQP54tKUqSQivYeP//8pFF+uwZdBkX8K9hEyzcy49CTNRlvyWEIStjO8KgdQwhk2egLYnNKS9TPZgI6ks7hO8kjfJw6LIHtdhkoBJ4oPDQJKf25FLeU8c7wgQeZBTfbgV923dIAPexdcpEXNINP9jvAeQmnlCm504RvDPxs5QDwFdjv3rBYOfUtcZXJo7cV50iypfSgQ9T7jiV5MQk5mD9uE6PYkVFwHSaLUJ6PupwppOsYe6g9p/pfsClahYCFtQcmxhQB8AxcU106rNFhFdmf9rSarPffbXuXffa67rffsndy4HH6xS2trX6IVavO/b1E6ksjNHRgzOO+aGcyPm6ur9ABK4xfTPcNLMd3dicNeM2VqBo7PvM5XOPer5zBzSGxS72Tz+6MNb1ayfYlOolIpR1bzSNm/Dm2ceIM9tb3Y2EKCrCos50E1n8rB0bYn0yfs/pzQ4HlALVuriObG8q89OZRZccfW8VjnQKkD/w2LPIkfOUbBzN6h+XVl98zH00uHIx2tvvqEtrXXiqeYAFM7sEuYmEAftAZnrzj8hxsnefR1kdP+wd58ejVSyFVjwGoLTJ7o71pdbt7WlQLRrn2mMxfWpPppK2fA1nu2qzN22xHJtBF3YgN33J7tSzDcB/I/pzXFKU1ke1zP6ie4eDnvFEWxhw225f/iCQyshtj/+7YbjX25/8D0QKP9n4/8bG70il1Ze1VFY/sEwj90uvK1v4TUkeaYP2WC9dQfQVba/sdQ2nLtkP7fE6/B2pFMaeXYf/hx0bbNFuv1GdZ9Hcl10ur8m/n2DnKH+sJ1oEyDEdvf/2Aqjn2QPx/Vc+tPe3f7rdXweMOTHbXs7TdLSPtoNpYGxYs++SJH4yQ4RSZ0bC10IwS2s4ggO52UlT91PG4/uEo82aOCKxsIYoSunE00ojiDJynFbTRAG+X6g59yODUR8+Dka5H52TXkB0FEmmLWSz5iRSTiZVsy1Se7uycPncbNHy21pNpMY1k0KSmxNn10klUx3FF5BA806/4NCnmtylM1Ny8OqhEUV/+T3oxEHS67c9lPApe7EBGBtmgbFBwklq+6+92t+//8ftiv+mpv/8f2QtswL40SzPu4/2Rb3/qOdh29E5xRXMgVLJpEXagjWOKE2hl7tTy29qC5fPzxYZ362sLpqTSBa0Ncd7w7qP7jdf1yKmd7YCUjGbXq4X0gtsnNu02WJxdvTKY9osrUpXnyPj06lynXW9de0KBA5c9sckFqcqC048+fPYQOPmM07yI/xnRBgJgm5ofzbvdE2oEboZGLtPgv1iBLH+vnV+S7xTjoNs3v2hMdtJ7iA+Zd09bA6MDceZ3qDZqNRIA1ljifau96zYlrFouTinx2or0+As8SzzabTFr7MxKl1SsUTlx4yn9cT5+Y9yVA6lyZmxcSV7xb4l5d7NgKf7zOHMbAJBHTuILdy6LHPF8WU6VwbwA06CIW6InnM7Ohj18YOy3I7MjmluaYuWz84bNUoa7e1KaW62yLgU2Cx4jw1SHj0F2+vowpb+LY1365RGE6Mmc7e+cT4O3hk/0ftf8ElR+k2NJv324+LR1D6RooEGr+Vy4TWN1LwgIPAA+/ef67m7+/fIcwfu6k/uBhMV71WkX5/B5cey0V0DtYp6NKKIw0OUNeCjudqT3H4rox00LjzwIVlzbKX6zApmXHoblCPuRMTkUfE0nmY71WrKf/pqcP7XlqLKE6+TG3c+TS6bXJp9zDR9RqERNUZQ07EUkbACKmxxnWsMLhew6lNURWe+/g8sd3bvT+pfBMbus8DYHWTU48urGz7vvj17IU3YOxarUo3GxvSmXZi9vbvh87JqwB2OB5ySbyDS/g086hw4S40cX3J4eQBc0ogNpyFnmtfhHVrt95jRbSD0u761dc42t2i+A/mutMA7tjrsWUhtuP/KtRYPmWpeWK8xPFyzdNw22uuOss7VSuNmYFLNv4fBdqccRJ1jwuYHnaE+mLBY/+j/jS0UHSHywdwLvW1iWtc6WeDvL1Pu38714350uxfihvBnlysBN94Rlf3A5UmQRmp2zSK5Sskt3iTnJ8eaWceDMsqt+7EnUqz1R5CjjY8aCVb3m1a5Lb3ug5XUQdEdOvTVAdIPbmkkw1Tx7kwRMa8IvduBvCrBtNDslNtybIAoOYBCk/phCdbDMHdxk2zMJwpWv6GCGrWv/OlEm6kLk6EJ3tGeWE3GqdF7hyMtheZck2b4imwXFAEeEkpO3gb+1UhGxNqyi3WEvi0MFjPCLB0xUieWX0E3xZPbo8Vq9tBunhiV5kwh4Uc917MKSg7j5ap5ekGTZexmqBNdntcOT+QNhejKGDf3Eo9Tta4MJpxTxk1MrCJj1ehYjH9cEsAvXwi9Y5nEXuLYZwmhM3IiqreCd+dLSvEYgbflyCgwNkxvg3ih+MW4jNobunyjicm8pTfqejtTa7Oxs7lyzLHaDEmyLhl7RK3GnayVsH0yhFCnwQo5K9Gm7UVD8dLhseJl8c+mNnqDm4LCllnjh32P+eGw0OhNwdkNcszJ7EzMiYacbFiMHT7Ij3hiyNeKECXPYzS5g4SN7mZd3tLJiXyjmzpdRjEOzbeDbJsGxobREcvNWEEJntqZpJPgTqrV2CO65GRJbQbmmDwXO1uXDXJsut41FC0ZHi4wfrazjTccUlvGvLmXmNi2lBmciR6sFInFDfFE88vDe7hJSET+Kj3is55ZUHwIB9wThXua95gtCL/H8UubEHQ40xLmt/vGZRcmkUW/DOKPqqcj8pI9m2KKseT8oHjtcHHNk7U+aE4JMl17s6jg+9iI8r9bGbr0Eiwm2mvt1FhBY+mhB+zatCSdADeqysNO65KSJXXp2JnsHNxYXTyg729X6UvhdLm9/54TpcXSQYHwWP25mcOl2qZcWjEmUgPaX5oWglU3hDOjIDVS30TNcOp1oOC4TIBteuzwsPvxsnWWGQRgbJgGxgbzIcfionUHgJWzoRB69/yNgT+J6/jxiopQvKp1l5XS1oKZqmxF8OI6mMKBsm/TH5WVyXxiekRIBu7e9P8BkcYiZGGYPN48sEuEIwCyHvEDQdPlXKzvfpmIZWPDxUtffsM7pU05mBOZWZjZJrnU0W8/2G8Hy8Fo1DKQ2mp97QYFu/vUDujSrmkqxPXjpHnHG8lyanTzmcM+8ad7+0ujw6abWe1JiZZxX2akvzvRipA4OekEWG+TM4nMKbeIHXS1ia5gJ+bWJGBCaCTGuqMe+q07WxWitOZjjLycTnRivi2lyy1NEpeeWBGNjeAR4qz7t+m3NrXmxGe2neOA6ccLM6cXRCVF5wQ5Q/nqolGJE6TRbGJhjyLt6EJqRU9fj7ymOk26u6m8dDAan4KHyZHJlfWK7OYKCQ04Jwr3IPf0rZrGEsPQuLU4ppP+KHbV1qYDbdXA1ixKH6/TO1SiogNqY9tnhKPmtgH7Zov1OUfTrhR8uSqMSFKEo8tSeqfjgv8qttvrpKsuLhC7Z4XXi2iSLV5e6jCWFl6f5WoEnmqnhWc/tjonQa8wsUirjrolaZ44u+Ic7J4LFc5Vvt6YsOMftsPeri38XyZV83q+fDxUUtg/+n1b7PdE/MOkVL6eq3E01finFcmtY1ufZZSrBdu13+2AFWH4IgEQR8pAtS3RUHMnkElpckMJ3VHYpiBm3Z1rXema6dxfu/+C0km1rvBYVzimNpDe8xfQqbz2OmXwTHHEDVR7wYbpRGBLkgMu/7/JPrcubJ4xduAKZYVBVF+MGSjSbgtwWR3bh2twsbBbndsHTDSGeWBsmDeePlAMOsflslOKPNnp+zmdJb0lSbXhuBwGA5dXC08qAWG5lfyt3hm8rZYuZq0Pq/O/7mvP+3Jpl5ql3s5mqdZsiS7/9dG1ATZerQ77/uetZQr0/LTq/+OVzR0pujhcT5IQPlOTn51aI0GPJcfvGKqRANZdsEKbD1ZoQ+dW7rw9EBgUejP69MyoZ4D42WeaA2tAbCxXbd4KsymHGXQ7VWAm7yQEOFfhqqDSLdc/DkBGng+PJDYSWQ4tLUu/fjW/XnYoWtG7Jnt44zpJRWFabAFpe+kSmuXAEmQAnxUcu4m1an1e30rvKK+IAR+NukLr69je6tEKkM/PoBoPQRuhcVuRzTBoM85xBN9+ODFM6ghXndJmGZ+ay1p+SqNCZDvEbS8l7CPiLuOzp6yO7Iv68JHqszo6Jb1IApo5vW+nCljfv3XZb2d6et7NFLC/fWsnu6nengx9HdXk5CzVVF+XYch66urZk1STHHC9Oeuh4//s4WiSbHIF9QnskXyyZfAyKoNVGEqktDCMxlajUWrWoQrl+V8zNZormfLjufTtbU2nynUYvulYH1BZND9NqJhYljtvjGUl1QSxhY1wZi6ZTlPtxmQpe5SciohIKZkAz8gLo5MqglhiI/zhpfLyiTsJ5boLWWkzkqKKMamDqRCijcPuEqrK515mgjzvva4LaM4n8uYcI1NZX7F3DMB7zgBjA2BalF9PKphcJj1ijCAnq0OI/FomdadQxNQ3RgkxdR4TE1acp2v6sv0nV97U+ZKThiOLtdiZ9IaSx49LgGZOzFFUW0f02mv/J/jWGy6mFxeeTSicWCs/ZivSlcplBzWcf6ZMC7O41d7kksXCokeNuoJnT7X6Xn4Dj9kaE01rqePw0XIoR+CrQHDprQ0CcMEptjf9x31mwo3tADZa6F9JSo4rhcTO8jQGZGX6xuKjClnu5NUkTTnNiWJSpig5mrpxJQ1SnkbuFCrLjr+S7DqY0ACnyKlMZlETXiA0TplFTCpZ3gRPmKUqI7BSIhGVoQqjM4yOyqAvymhpQQRYYFF8NqFwaq3ihHW8rlwh69Zw/502VWdxq3wpJTeLih416ApfPNO2GUWDw8X6/dHm184R/OoMF9MzZtG5gRyBnwIZxWipFwj49VxmqyCa1qLjAL3f+CvZ37512G+8b2dU8RYisVlLWX1yTiNxvI7dcyffrlrw9M3dnZY/fWdu6ZpYVWyi4lWS606+sMUrTV8EhPLizdvtBHRUq9Nm5v60Fk++0HVn8ou8WHGVQ2WrMx1tFwPbVCzMLY6ZODR1CFy9T2nVUT1cY/vmohh5iT5tp1fETHqlECWqnJ9n1SUxfupNMLsYOrrVWRmrArFixYvktv4E2OlpH4CfAoeiABRZ7LyZLjuSE0+tq1VyEQ+6un/3JENxwmg6jO3lTQuC+Ys5GcEo9+eJu9AeqqioDb+Ll8DTH2RnZh+I4jTy0P453Lg9bg8WoghyTCQmszCcwevGl1YS5/JHWlAnozIuh+Ep98jg8klwZqgHFoeefg+jUILVA4ORUXAWzN+0lIhu9XCrhuDHDgp5QGQ1/cwJiuZXV0NbEqLQrohtPBUHC0/MCEaHpvviko0Zs8sKFWOnBIqy2cTUCZkydUgU8lst3jGZt5pzVfwketPqKuiuBDbaTYQfBi7ODEZ58cnLvGrF+N1L58Sp4zvCt5FxjilcLJJhUVBzB+4u6UYm5hAIqjHSvmxmKKFZAzXP9GZPjBXdKTsFYq25hzJ8/c1KmlfNLCZ531jNByInIMRdjytOqW+ApyogRNfvfgaWr3v2ElBZ/ybqV25e0OALD/U7f8KhCN1jjvLdu7yoBzeV9DcfyOob14Iqfn2WateWZnWrYrIqXQ5V2gsi61Z2aERSzWQ5/0mdVrJ4TJUnKsH0mLDad4YhefBIcoLd9XfUjDd9R//PPTtslnL8fNzmQ0fiNp9q3yg+Rmuzy3O66NIZGp0P2u7HxynIQfsU+aFaRRCHkcMKr2UJ/A5kxYPzpNigN8cYAp6+YrtLYLsrbO3eLFxwZNbdYavnW+vBU4X6dmzXYPRzjUardQ3cFqoL7gi7BwTeELzoHkylqgP5p4tki8WlxDitzs9bUMsXS4uNzUKRw3eyVnD+qrJgxUFVX5irvHwZW6Iu9MtKSTy8VCu4fBV4YG03L//DpcuADcGTYFXz/vcG5pQDQwMmre/6BvqA2ePaUr9ne3vrP2Nvg4wRAawjtazCAp1nuEcJPyVZQy8euCZL9+4NquEExRIn6NorJFG+1yrotLIWknA4YMOlezYAm2nQ7fxpgh9PNN5uPNeqb+cAteFVu5ZjgxFeUeiSBwtXWdGbeD5/GkQaVubU6Wus1E1pSCykweDprt6qXljp5FAPoCWcGzgXtLPjbAfATe4fHhgG8M7sgHJYTi4VhASUyHNyojoLbTjYNzgwaGAGk8nBQWRScDCJFKQZctDPLwIJBmSV47CFweBqRf94f6gROZxLD+efH/0EfbVLChi7tEgCQRlOw5J/ukRgeZyDS1TMXRokgVQAJyGFL1xCiHQgBMEToeZ7O9CjoFeYYJOGBiVCc295ys+39hOvfuQ//AMcKTUNWz2IK1zfNOm44qeaGY2rw0x6vjheSCo5ApX/mfwkUfGVXFV/OaTuOrUy50cixdv7uPyhzlQOCKm/TK5SfJUzwcCz+QZ+RwffkJ+valRTOl+ZBR7mldSqzisU51UqVrlLpbywUfEJ/zFS9m9Zxb9XzdY4kp2CCCGhMAbNzfnM/I71mb6+MuvMU+D/SH7OmYWcvJRRrkxvJhqHRFbEsvB5WFxeJB6nMPZ4llwIIYybitJ293JT8hbklay+yg4rxeKiwqqjQ1VS01gdWVb7SMGt6O7u6FsFBayyymMVbD4hIDDg2Hub+C5ttzburY2/baxttm2cbdObuDdGZ1g9LGCHCo9p40W3CWKid7fxYwR6Pn93yPDb9GXJrgCmnx8zAOp1pj/pLP9WhwbQVxCWH7hdy64KoUkZsUni/Z7MldSV8Sbv7JahOcQoThI6tNPFnigTNLqRAvNsJREoKd+rN2dVaSkDryEkQ4NYvpJjzLUxJmcoq1JhESGiMNDzQOHx9KRTpeVJp4+nFRYeS0s+XV5qVBxKXc+UUKBlVGpAeRqVyUiZcho1V+mLB4h7bXvAdtn3Ey5sp60sFyf0VhcUMP8x1NFhu7tk+X55JF1a31Rs3vGDzObicIJogGB7Ji1jddxXSm9UaqWG+6qOY6vPU7njf/Pz95IdiIyvsRJ1utnyUySZMVIaNdgvEhewbn33T5EYmhsWHpwtJmKWOiFhKCm1/vLB3u6JA+6telcHUXRSkiiVHRnoR8AHOK3vQbgIk/ylITtCMpNwCGOX78VkO46/MK56hGCme8qzRdORbpsxJy7YdX9jbgxnIFztsI//BvZBo54ju1feK2m7VgBWJJQVME1//vWwVVBMBAbHjQjqlR2qatRPV6Q4WCADieJoemhb5ooZHdjUnR/fsV2YsgQzbpPqH0mJD/fxk4QLSAUkckKYrxcbhsbGB23qAxh+aluoMK4xjJqMQIv5DJPlElNpHBkjSOsKA08ixoYBrQtU8tsOGC5f6rqp13fdunipc7FNSyI0VFYTmkj0L7nNVVWEerAxwdPzwMFV8y2dXWogSTd3wYewvH0IAT7+P4N7M9rVOapd5THO9jReXlRsqtwEWwnq+cxyb0oUoTuFZu8bQoV5Q3FoMquIFYyOgHpW+HlwnP33hNGjSwNIbNmO0MRgLD7moQl7FSOJkjBUDvjqUpRX6jzqQszqa9p/1N3uFL0naM0m5wdhYjz2+qHdPUKpxPAINgu1ZlpaZ79dea4Ss+HQigdYG2eSAoNWkikklQYH6vnemRsTaDv2lbby5lujeSRlKEVsAu94gfALIMaq1audxMFwbA4Kk0dVdB/Ule1gsXeEUdlwF7jTKDY1Kg4URe1ZXa+F1XI7QClfUBNCSkL6bWNitx9Z1Y5MDNuBi1MH02mFMFxcRDgqoWiVHrPdnemPpCTVhPDVaEI4FEZHh++goWHQyHBMKhQd4u+PgAXD4DB/f2QIWL+KrAwlp5ggOm/CA6D+pGCPLKYJOjk0ApuLxuRTmJSymkieUYlkfSIZua+ijXdqZzR7pyfCfRvKEc0SoeGMqIhwMhuQil1LXJm3lNuUoK2/wrkCaM4XQ4rNlpZASkCFkuNyvuKYB7J5h5a4JRe1SRfe65vWjM+l/AChlICssP4NVfBcwha4ttkDgTq27XxTLukHIQ+8F3l98j6UAPFm7EKPemFlxS24hr1lakdsGQNZzaAwUFWPAqGohIGomnmQ1SU/MMpI4SkoCjI0lUKEpyIpqIgUBOox6ZNayoBftGNNUoiyTSq+6Jwv/ukMlPIv84weOYP+lwfr3euBq8bBGWv7ZJrFhtJNRUY8Si5tG2J9Y+T69bsIBUYxDCmI0smPTXJyDL86lmWVpgTNtTHMGCvdjHqN3BgrGRD9XLogMoEhYIgNv5J1SztBr1Yg7Q6cR5pYvRZfvrQuGwDXl/raqczO3s7eftemgz1lNNBL0IVeyAdpQOLOFAsYCQxBZPpcJQPS5t2Neo3cfalZ1ZxLWUppln+jHniDdDqggAPCqCwViT+7dbYAeVDnqqcAumR5jtTpdnaZbUNTTOnSXtoT0OPElgp7U+5ZkPtkR7e3d2E6vWEJkWU0cNCZv6QjHzx2RSfjctoPSSVpEWePaPqmqQUCH1ktsPZjglRksxMy+Z3gpmU+JhN7dc1BhPIR7e9yjwB314TYJtpo2i2EwfrVsDWrNKUs/u8qs86P4W7Za+m+nZH/97k58OJRm1uB0FFOuKxjdllyacLfSgi4IbfHM2NU0wHGVn4YjJ8iNIe+LsytLAXMc60CInvTPxIdACXd3y85B2tzjSZWvTMZem+yaqpuFFhY9uDzUFgpVuLZMYOPVBBkC1KFXhjY56FQPD5QQ/zzn0hgmfilClvVfdpSp9BFULbAVhIHwB57qiJ42Nl5KJhh93Kpb1TcUj6Jzs2k5wOfl9/Xu9df1essLv5pAfKW/Qn0JmGwCa3pVZ34u8S95NVAMnve4uIjFi5u1HttUJ96V83ygbDOEe8up7A2jkiQYoxsBTJyx5ELoIjFxMViSuNwzPB6p6lxsKM86lMQb+2K5/ePIj3q6RXZcpIXGqqPPg4qt5by4C9vlPLAiS0SXuhBYSoPrGUzHY47hFE06KN5RsG9e4z3zLsIIoEA0LGLWGOK/k1c7t9oY/prral/TyP2+9Ve4PQ6nvGn/0GC/bq787f3E3nV11lAv64LLzS0cmVDCfJg/Nk/aGYEV1o3Aw9rgiqY+s94I0yruxPtcYd2cSQ6cjsIDXmz+N1Z5TNoXzGNJhJ5tMeqMTV0Zh0kCtmgWeIDe4Mdbd+qpQNbF2ljNVMtFrRn+TVtKoLqyqX6rNRk7Nk5LjSyc6do/utqxa484tmNUMpuveEI/x4JGPF7Vb9QjRZuAEPhiSkH0mR6WwjCNWAUEO1AtT6c9rSO6mwc/eEIZaCm4s/CUAeh0XYWvzv/eQvVN1jDxR2PuAuyJO2vaZaN55iAcZoVPAqEAsUcQijl5WEgRCwHLZZXZaBd2mkT/VRnxvSH7uJAcZD+9Lf6LxMTDTjp8qzOvY3DyJMfHIhqNPpiB6r1QdVVjlHHL47tDTGIr2vtCtEufKrjjmq04cYHrnO8Y5wU8ajmHerhz1RKkM7J/J0rQKpH5VPDrm+/KgX5abQRDe1rtNJtSr3Xv6xsWhLqhs4uuNTQ+knOssFBZM/3F2RhvSKS/2rC8pCHZIvz3OEy5wmqYYXqMa1teACVWuNrTE9YiDzZtB0fAsLDIXFykCjDOi4bmtg/rIDsHlzB/iuioE1jb6OxFjpBXkt7li/WdSVtmen7w2AxEztCYYyKbhFX9xvvQCTUvAKKmmhRBM6ubjAnv9WQbzKwaljKF/cPe9KL2VCHutiSHcbrfiXSSL2f4+tRO9sO02zTHg1CsJTGt0zyB8Oj1WPW7lBylLiOzQ6bfSkA/cX+sVcRrEBeX8J3DXAotKRpakbiSB9l5pQ+ypoSnmGWxhyF+fPBD61dJ9LW4Q43Pig/+xAdVI9D3eMoWrGeWztFQGhXHq51U7bAHx8HXasvVKNVmH3GAvERAeiQXd8JnRN+WzrFHMcq3faoRkqNEsK4kzAl7UzW5oEZzjzgO5r0Ahfp0S2HrOGLZKPkOEmupeTJJN/qUM+SnlfWlX+GwsSGn4aLUdR/1JewY9zrE06WcbttMziAf3pm4+xF4Se9pkvvDa58fgcOoROh5NASRFa2juAOVzyUH3a39jckh7Ez6DDu5UXG/yITfjZni0Rbbcv2D3VMJ0e6Ecssh0dc/Tri69tIqK/ntpxLPLc126LP9s/tw8aMAEJn+60XePPhmzkf5KAfgI/Cq3LeR2AUR2mC3rqUpBWu3lhlMoBZNlZYlOVWLpHmzjLXd11wYApumtbatfSUpCd0f6IAFi/6/NGEGqGUYbsigYLbC+ed14tEAZMxiCWnJbvwcT8+1O3vZst1VHdc0cXlcTaQdq7ik5Ar55ZyJsLWbMul2Z6rWuHq5fYrckCxg0ocUuqwMkeUO9orDsb1yvuSz+tpK4rHX9xeHH7Lazrvr3c9YzGmUZceTXR6n+wfaQFvsLGFEDzw0COPPfHUM8+90OplkehVXtYZdtiQCest4HL90nbnf+3aP4q6+thUMNw4/05j4ojxdVSY7/j9+KtU3981eXl5BpgZr4b/2H/q8pH75scQAPMvdwoFjgUEwCogF/W41bVuVdJdg9hHGNYJW0HXypaWdN9Yi1AmnRrc0tKJY3GuzXYEPqzh3Dm3twZoTlmZXHHYp2l4EpY+Ys1JrtOGhDWU9LHAHipSX1+X3B4M1+WVwxP01lm0VPfhuAsCGSRbXPrq+i9v26v5oAIVOWiy4CWwHC13XA/yOGdMqS0D81qahtlaW9zXQUmnUlhMvdbKehzBOslQalDuSTpCPl9qWCc/yRwER3gE0T3gGmggSnKl+6EH+ODF8IoTMVFUfnFX7WW2Zj/YUmq9ynHyupDP/GHdZ/IED0YBUkb8yPmP2Jxe6V/tuJqGjjStlO5HWbjBEi/lanxYC9z8LTTyEQHKNBqRtvTTVVPwKtqaGBLR0DgZikApH5RyUU9fvvVwNOmVeyt+CaTMFtaOUDloHWHe6AZrwZeWNe9G6DMQF/JBK3pLfRz0aV34GVv1ChSva5kH6nOAaF/P8f1ZfKOYLw7gno0wnZbFlwMsKYAFiGIkJlznIu4G7+pC1gMCEJmnHbeNIEtsFOygbRRar8ZQi4s0jci3p8vogaait1HOhjJp+zxLKLawCDQVFC0ZtMgR6MYRfgnM3rSqQ0jX5kwWFa8Mbg/EZEZDwhgZEqOW6/u12vJSkdIq4o+k7fvzR4rkg2w8QFvhERRVBAWH89hcW1drMNoFUPxhWTZ4Xo7o1dYYiH6ZlnB1F6A5X0QQMGf0oID2vzbXOLFmGjoqKkCCw1tLOULiE+SDkmlNUTtgnyIB8dVSEomvkN4+OtvJ3QVpltgSP1GbLVSLeCBPFGRQC1sgX+TJwIN/JGIURDb3aPaMFRumsOwjqvB9TdTa9sz4NVa134iSZHM8MyFMhj4AU0MpQwdsggGQ7nyBjYro0Prz3S6O+12knBnDjXoT5lu1ikyDWx7tQIzQovgfMWGxRfZcj645wg+0nKiKsMLytZx8voDX3leiDY1yQ4Bsoh7ZeibdHU0W1C1+1iCSfhh1CpZYNsGht+g211uOIkIKESa6VVd1n6OfPlGvdTYD9G2Cno8KGjCa0QOe79WW0TJYARjBW4iCrcADTWsH4Jl9IuxZ2pQoWk5YRRTgkwQw1DaAx0IlO1r6fh/N8RIeNlz8E0ZBqRDuVSuMYu4L97MhyZDKHeXFJXum+RlCskrZC26vTbqm6Uqh/V41/HlDFCNQUh4ReC0bdHeEJgu+wgGnb6NO6yXmOkabuklLy9HWkDYiTLRZV3Wf8dMn7mid5oDeNkHvRQXz7YBfyxf4W7kdtfgf6nCNEmEZ1KMgt+vMGNvvJxVphTrks94rwKkEdaoS+7Izcaktk8t683iomOm39cH9aGnTZ6tl/6Od42lj51O5A0n36Q/W9zkMsD+EhTUGV8w/Ks6JngctHgJ1KLf3TxaEr4zIBzvds6ujm+MY6eHqwfXf8e/s5/fWLeer7d8K2p853kXUtNyZRSdk3XV8Tgt2HFu6bP9HnVsQitljwAndcQPoixtIvouD20ZSiHBrpBZO4h5BsZRYFlVdKgJW932ooRL7w7m7YD76zyVcd3yf/mPGlRYItUGiPfIdVeumh3WgKavHGDl0mpi40Vd5tGu82E/6Bdf6Y3/n3RNQQsoiIvFOnI76aI1PMTDzaFNZlaekFihEG7RFu3Q5Ccs4TVmYlSnL99m3ptgrWmTb1tJbfuvbRnGMuqF7e6zX9GU9rEd3Vc/sRf14P9cb+qPtFe5EH6Nhf4gXii4a3YdiXCxJY9gcdj/pilfHjbyK1/E2CZZISZJqMr+F4osTXNq9lLNKHD18EX9FJbYpHoVW0io6UjIriZInR+5c0naICwQKQUJoECEkHaKCVEP0kB7zDPMC82rzbzOBNHXNZek96RtZ5FrO2kNrF2QG2RPZJ9k/cpN1tuuc16Wt+yj/W7HKgmIhsJBY5FvUWLRZ9FpMW5xW/KJ4pPig+I8ytQy0RFnmWWosd1oetJy2PE39osRasa0SrQasDludVS4qn6pg1lhrlnWCtdS62LrOeq/1gPVh6wuqW2q4DcVmzOaL+j9q6lCbVKVS62xdr+O1TE/ojO4xN5rOnBu+STV5RmPCpsGcsXfbYxtlE63Mztkzbp/zrrgjF+XETu7KXdil3elRz6htJm+meYbmmP02+132r7jlW2K3PDfaOJQ4mjv6OF40k7d2bb1gvml+Zv5s/seyysnaaauTr1O4E96J45TilO9U7lTn9N3Kc050znJWOWuc6531zl3OI87HnC9ab1mfW79YhfsPG6hhCVahg1PgQQoooAKUYIcQZKAX0Jd/4x3/ezwyvjz59uSu7/NlXuBz/ceVHwZoGAI58II4SENh0IUoLseMuyjATCzGOjRiAjsRxhDy1EQayjQQjUQkpwoyk4+SdJEkasRcNMUcD6Mgpkd17Is9kY2VdCRPekg16WzCUzwVc2Z5nsuUJZ9kQU7PO3PPat/q7asXCQT/CmH9jwYsD/ANSAwohuKgYuh44PpA18DEwNLAswUeQZygwWBIsHtwLwwCc4IFwrg5K/mlp7SVYOFLgZMVPM+JWz5jHidzLpdzBVs5wL1Mc6Eelau/lahCLUqIVEbiZUtORSgZ0i+1kpH2huzntLm2eWtCzcX23va9TbXfdge6z/6X/WQ/PdTDFxEkWEIiiP+JWIowQ9ggHBAeCCgiHIFD0BGxiOz252oLYhxxHfF/2RHIOGQJchr5FGWFwqF0qKvoILQKvR89hb6AfoD+C9P7XIKgEawBHIQABBIAgBNrUqWrPgs0jBqJbH9PrOVoQK0G+hIKSh6x4Puo0VCIhxyy3wbPvh35/DGUUSskM+BE+bFfmg4qezQkCG/xa8w2kxARJZJhhWhzNAr9AkWhClE+HP9HCMpVe6LQrUEIolot7RDQVwkGeYBkzJIKPrrSm3mEyyWJN+UI9zf6rYTbV4HEhOsKBwSUEzGOsxWyIILnUO3lZPiUyx4hQBAabh9EtA9CFgAIJgoUEs6uUAQsCmyX4ADBnzSy/hLD7ROvYzRWxT/YL5Zt1LiAZ2/6XQ1emkbm3Rgfbgf+c+3qdNxTJZ7aX7b9G9Akr5AFnvCRCE4f+wUSS6J69Bor9zzwwAu9MvD9JtZKfPTKyuNjQWdgDtxKO8PhYe9q/eUYssNtsTj0i2TD/3e+u0iaDNzQSN9ldlRpCecX/TkAJiVzpRqZhr8QS/cxdKo3n5pzP3L8hy5PFHXIbIeyvh1wPGerf1VgVtjPr90O14Zrag5rCBBx9i2BPCNNkryoAHHv7bT+VYF6Vg2X96edYEmKzCW7aqtWZHCdV1aQrC+IAajbCt0OONro1mLVWe2gQAZGdU25EPfOsxdBXy/JoQnWmea+gljb9uJYkkGuz/W9cEBzfR82Kaeu0Li0r8YfDv3Hm7gAfhRnCzmM/XJ4l71EM707FlIgsuXHygVwaEdAMGZmuGbgOhfdlisQIdt0yarAkLQ5zaRYRUimH8wK/Y9CFD6cc/MGKV2foPrUp8eChfgeMKdw9mgOcLHDGeXMczW6A3i8mJNJatYC9lWiRDi5LZxk80adLqifbsPlvK7vl4khmdWyGqrr3CcH/Yt3gdWQB1Uluis0nSMS4Q5UjooW49X+676iADnA7Al/ej37fgnHeJNzSXsmN7EhirJ2H1tzhd+556zYxc2M1t7wx0UGmGEtqLV2jS7NvtUPWBemBE3uP9Zel2VfEcjzdp/ZU7JayPs0Jbb6mw41AYno9UKk20xDPfTXQNfAWfz/8KZf7Lsfh7Y+pgl0f09UnmnpFO4HfjRWSe0LgRPNT4MFVj62KP6JxxTfwqjib3iBYjmev/plVrWIJ08seHOBtQoOuHZaU0wETYEEKdchAnVWVQ7tHjg98EsLa9PNn+3cheWoKL7/iAtuNsvMqXYOi+EW09lTxLWxl2Q5MslD1u9n4pqhYduHcliWjsS20kbnxiGPhbUBvtsgRBj//RDdGCuDlD1L7tFwBlw9Y62e31xu99fRTQZ89ooTLIDvUpqLqlWKA2ZphamzxkTLgTFq3LtGLg8bbx+qraLvxXNKpZQBsvHoU7KuCR3uRGYxEtG/UCyxepC6tclLy1E676d7hjsDgS/Z5pX8u5TE9TfvA7OsfFwRVA/kvkpU/ijw7n3v7nv7/f9Bs+COFPA/hWiPvvYcDSGvBTwkCJc+xQO9j+SzPN8UuN5dII8DAsYJOJcUmOSQLkUwTBBpdKKt21or+oZA135OgG1ypHJ8xS6sV/wSk4qn8TnFP/C4IosrFVdgXeNVq9LELV1NP28DB0QMhbBTHLRVGmmLrET/ZxfAJfHsMcrno9ZFsDKTSuhssY3tvKwjOpCYs2lhYsGcICI2ZbsRu1M4h3Lk53ONFCqT/tE4mYJcSrxABCqdIcds3hDFHSgTwzSorXvC7zLu2/PB63wMEWiIVHFu+b9DrzUqIQp1WN1r0ymo4m+PchcHbEex+l8K4hCmiq3+YpPQTrzOPv7+GymB4LdEEi2EL6bqysiKAfRJgkCSifonF7oi8hvtt4msjmyMg58VfoaRhugodFjoAOlm2GpBhyCaBAhejoNAxgE+bzg99P5EuQVQ1arSsLXdpje1jDJiWuEFXinI3BKMJVQiYeRJvOPNPgCBZ6RwHzxbBxQOJ8TEPl0Vo8VEA2Rfh6kEJF/+lLg7TpUMScjLTN6Q/xe7h/JFtc5RHa+JhkMBHICOIoqYZFG2I/Okc2TCL1keHsVpYWmTYmlqejhrbyQewUDtftBoY/rjufdpMhSeKCClLvgcovpOgk7ejBSLSXmrl/lqVbOjzM5QQRlDk0ZXrv/07CIxIZ7u6+/5tnyG8p0iVXLfekijp4RYmubUsvK6EkTUCcXludVbMN/JioTDGCh1xwq7suFQP1UVtUR9sLSS92i3ZbIIz/ZoTAnlNaABym6aHkPjMsfIkMpSkI8FvfuFYB3mxcO9Tad/DY0w7wiicLjl2Qu5ZILv0MAL2xhI9eC+Pl4ud7ZP+V2OpMHaY8kwokBHXdXq6X2rIGOCuV5UFkINMMlPcVuJhs/N2Ah1jhUzwncfsvrcHhtjruyhn9/89KGxLdbs4zUnUV6UJliZIu4thyRzfi0E4AjMgcDJk35UPb63ueqDpYoxhvD6jnChpOt7pPUZgLVZCYxWPs5X/BeXN35oVZL48Jmm71bCdbDYNPbmRNoQWChykIaAOHFb8SziSN5r/Ug+PWsXmBBnowaM/nI44wUQCSF5lrpM+K+BeXPOX+7GYYRQfTYmCVsRRB1ThacP2VZhC+8KRNmAMF3v9Nwz5nupfs8yUNl4/cQWDH+HkdGDiFsR2DYgNueVlnWAW5MQCW/S+kbA8eY9YJ6VjycUSZxV/B0bFN/GMsX9+ILil7g6aI5LkGrNx91eAV/7TYOluGr1663YEbcdX/DFPGsVrIdjFooNZ+mePV5x6k37/dFHASA0FiZZWQC0GkAQwTLC2vBtttpsBtNqxUGkX+xNVxyDcjlz5bzY45uMYASKjkuNs2AIi3qft7HZ8kycHqZw+5cCMxQjPltN6i9qbi+vTWdAqmIlxKFiam32j/rOkDDaGatiP3v7kiB2YrAvD6jQGY0PCO0NMOfGcbqxobhDgD+g/1EtGsuoh68BSos04XD3iuFNT9w4a/za0+7UFnXz7zIgU+Rscp3Nk7CAbidi3bZEvBVwkr/Vv8ORCNaS6Y2YcWEUE6ixYsN8YwoQTh5aQ+dnGcuExVpoVx91zjJDGlBZovApwW+Ld4M1sBQ2vKudN9x5gn/pp/qccb95QS93KiFu2Mi/5WLtOX0ZCobrfSQaNfjv8X0pqNFJgO7wGlaeAGX+EIWa0XrFCxQFHZzI7qHRl1ygXXK2ZLXJGUkE/ZEItZuKV7Y+6wASahoQCgoacIRzZxzsB6n7Q07sSpH5uTi04PaKbu/TXoGWKLk+24IkFV34MNi235NglwGJ3W1NP++CW+FBG9uJPO1wPacyJS6UaGsTAeOYHN1gI1nGzMNawzoHdst9WQsL0T7wmm4xpnkbO7oBtLoLxiSCINaLYqpbO0i+3RMrTkitSmSkmMrY3nudg5iUMQiu2zWztKOJiRXhNNuLX1hv7wf52Rbvup33IwlEqN8l4pqpPRWmZGUx9znvzTFfaZQIMfbYoPMRfRJWZWud1b1yEErBKG9OU4HC3TScvDMWX2rGxiHNmtce7AqkWtl9xkEXUcSf/AASLuom2oKlpbXMrJTcIAI0rTafENpX4Zy4qr1xG+BIvlbAJ43psTXv6ze2/x/ehKNAnf8loIrfnrgAjpQVBPHdpr1fhhCqoID6Qk1GBbURzn62aJuGfmKfOgN6ZMNIykLJ73W+h2FnPisq4ckGhAPOJf+an2jneLG+/IZLM0VKqNWndTUjahQckI2o1FqdggINDCrE2DxXRMN6CtbjVPUfelVg1xuI6DfQ52hzu8b9jI+PKz6OuxU/wYOK3bhEMYBHf9O8n+AexUs43ui3alRcu2vBY33WKpgK+gHcyP/FA0A00RMb67dSQA0vO6vWPILoNqAvQtDS0m3M1NpaAdUQ64P3QBh1/8zmHzKlVL7MEbito/zQTC6EqX/4uw6BFieu9enLeguS0BxOp/h9r8RmP2rwTLBRS2weWLHVW8uLNosV8Xsclr6xduF247FETaxVp1lLzibpurJ3zvN3/L7FunCMAuoiBLYwCbmnXG0mV+Ben3X9ndXR2JT0HdsaGndIWd8D+vaPF/9QKcOfNHJm0J7JHH+ulKbz0vFnq3h2e2o0VrqLpMez8XXHbQwyQBMoac3tEoGxFSTtEoLyiGQL+KN0viw+n0JjeKBHD1K7Y7RN/NePabNZoDOY+7GEqvKNgkdhgm+3bsFXVsGFd7vsHGgV+QsSrZ6BgTVpFkQQRN6tPVAAUA/LzjFPtBgvJkT76fRSbTrepjFpJ1e3KRSI5rb419N2o2WuLlrX3i+mG8ALg9pvSiEys0hjjUZtWlH6tWdB9l/xrPVhp/EgOsMWqp/AIzcGpJWSLPiIk52ZfibksYLQvjNoJirqcmXXPfHpPq5YpyGipvXLCpJBMaj2S3jWppabNJkoT6s9gL67/ynrfjFVpIIPHyUjKEoou68D4OCFwZhHAAJfBGCTieiJmZO/qjb5W0ZDHvQFpRJECgOvyOsDc8rpK7OSEryyyoJIehp/8RHVao7VOLl7z2n0MMigjkO1iAkw5FVGo/SaYWym/k9tFnylnSWnQaRCQGJxCHz1BP3aU1g1fqIS3K75lUJ7CoXGsHULvrjCTVAMC+dWQtPLPDK/hb2vauGs5Id6lIj00FzvtwgRCq+5GzwsLKtizzNaulhrhjGYID/5wlBSLqF4n4TQu8/6S7akPUGyvmXf9+KnoJWG2GBoaA01zvsYAJfJT3toGhhQfBIFZGv+LcVSSSC+mEZRcY/T3vCoWm1joGVmScoajE8Mh4Acl1KLuO0Q6m+gYBM8ZMZ6KjgV/26zp22g2rLNeDTaKX1lAf+6wcgEZ2UMniVTo0uUw5PfKcG6eRHjrpfKdWzNgNpaAaPMj/4414SGg0xqaG8ixEPWUuYFUdY0F4tkS3Iwb7p2VoTvrKjlTXc5rGajjpqAkvBEBVnwj8GB4G9ZqW2I++lp113pLVxHQko9u9bcfXubGEjJYIz1zo/xdNBRvWl4xWUNe0fN7S1tpmAG532LDve4EOVlmPdzQykT11US89aI1B8ZXW2WucDABficM3IwNQ9R3Sx6Y1IhEkuNZifkhpCsOtSQtEZ8PPiuGYJpVj7+V/EMvgS5igMU990jOfhQSlbFdcCaYnIlYl7EF32OSMh8xsZxfwbcE1QKP8M/udLuMhKqZ6NSb35zUq6AAuOAOK+53OaZabP+1UID3ghJis7p+JQMY2OWbPfB9y758Bm8ocI1J3Yhx2kBOjw3Ei2RFAwTLocxT835rXZIqcbMqZLGU11XyjqeP6bq1vGG682t4PZymA3/Hypjz76DuYBwXcXKHrHneullY+zpa0lkOfrbJyFB4RMA7SU3TMODrLOwG/FYXG62qVyUY0dJ+LCdzkeXmfr2R8wTFCpJ8Lbeory86Rcp/WCkxWJM9FIkXduCa1pSwXXh4vCqB2MlWmIdGwhoTsvJ2JNUMBgG/3cNyssoH1KVRSkf/zFF1k/LOuWzBbJo3F5OneHbXvsQ0bO7txStS7pRLHWa7VTVkEy2v2t2nWudtwX/zydKfxtZkqpo2gbjJp6IB1xIofygj6EO7nLk2E/aLxo8ng2Ot2kDc5aDzHOuEDVdQon2E+oxAV9lHCTGQKM4DO1emz1e8px6QAZjE2VAgsFj/1dN1I3zajiyDOfoiXLyYOR8ImgWntEvOkzn4KpuYVctSPXWhnQBcue6CxdFw5lvdlUxIFjgtPBWgWI5mBGmTPEA7pM6SYejYuCgZCSP+ICxdgqc2gmE0qEeBpvvJDbG3sxHXP2H8GVxRUn/0NF0EpbwNwhAPbqeAvYeGaWNPQUtl4YuzNjWevPsouXIcgXTTlxJtNtDXutb0ZH0GHxba1Fu21pR7SxFROfMBCWTgYpsCC+PqKt25LTmndppG4cOCnST4cwZhWu6kjVCO//VYBvTZVzEwCJeOLPcFk1gNzdHmXdvtlMykJTLZ8o4JSkddq9joIwSEUU61OCBI/gzolnAQD5vEvi6p1MPbCn5A3LyseBbQVwB9UnBt6PO8qEOVrY5gtJORDTF2Fj2Rd0C2qYbCnnYViYE/7bHPFKR9rTrks7BKjD0Ha1C/vOamixYm12B0BL6uq6pk10TOWyke8W3XT44C9onNZUOl8Vy/MEnTC67Ur9t6veDDG+u+5YzsEmzD8DalqJYLmYkGWRUrTBpDCUVW2x6uVN3zzuXwL/bS42XwOq1Fche7PzRdOoszIXFOeewXK80LQyq4ZQn1Rbrlyzy7woCdkFpTs3Rm9EUJYmfxPtEcF18jchWZZ0ILz0A5ala2sTbS5sFedt8LCF9RbJgbmxh2HuU25HGC3mx7/dWsKB42RTkpUQ25pzyvHBWPQsCJ7d/UVOFzFnaM/WdsPj436MwsX3uSxu2/AZco7xwYwZc9UUr7EhZ+IqfYJXiUXxV8Sc8s3GRVcHi7qsLftxhrYJNrvNW72uEG0RDMZRFJr6M5ff8OPSFaReFSozLh5SiKioECnYNESsMWpcb5BnJMlfWsde1a5RXc4KmxEzxOp0G3nC8u4MA1jeWYhUaMhEISPCeGKo+tFiPxK5egCbrnq5Uq0N1qaHFjoYN0FIrcqIiU+u/rx+O423+Uru+N5D26NFYUm1Sq59PPjbkoZrLXv6UxzjcITwdIFO4dEiqfiEryenuygzdZdfEJqq8sVSMbDi0rcZhgcUhmbsjfRjPZ6nZNetwnh12vY3odrYma108rYCB+NXtyqGhQYoNulJNbRtsPKW2Sa3K6bFaT0rkqeXc5oDRWPMsfXBZ7SxtCQ6KzyMONi776sqSqmuHMpfp6gkvRcu0qhUmjKGkzK4+0IBNc96xa9Cr3ej1TcNoXj2njTSfFvz2REZAVWo2P2gDhGBGij4T0DWuTKZRZw76vO3QMLZAg58EjyS+wcBHAmSPI8WN1Na3xK3HaC+ffQSmqbaHkQTDKyiU6PNAZVp8s3Yg4Ukl+FIwlFgDqf9eYA2ITSnoV7mvaz8NCQ5Z4sEB4czfKnhmuJ+eyBDY4OPAjludBB+FvjlJWK71oBvS0NHs6/moaE5c9xMZB7ek+vmKUUwp7saIYhYfVTyOixU3Y3kQAmJOnO2c3hk4WJNebn8yDD4aj0+yC1bvaPgtsGCfNuH/0OP2diZhOCju9YN94qzPusQL7CnT3iAJuvr0XZPzfNc8H+TQayRmNgvvY9nb8JMm9SaMJSth0WfLvVFtDQVbcKoZh65XcmdWKrJJdXLY7JsbVgrcRnKxHGsSHLKcvQ3y+jT1YHj9gMW7gzO6aQnt87j7YXB27524pjBBXG1AobEHD6zxhUehvNXabL5UspOhqBANkoVHh5SLmAibwwaggzDSk/uAJTwevupxW0RoLahoQma3asU6xUzRY239jvYTOoB58EDcfefgAxfDBOriyX44gHjcLsSlC3pE3kJi1wy6VaaH/bM0A3wrMWswncqcfDTFiMVYEnh5nwftuMMMt0/du/tuPatuqa8N6jB9CWJ2lbRMaG4MqzoOfgmNJLTSTnOhl5+vIcdKltFQ8IE+Tzlka6iGBsYFzEQiLWLmLhtdyJgffy04VoqTjDwHWL9TxJvSFTVFcFD+zdX67MvK9Hg/fFrQDZJxpW64uL8bdYO0AmEt+Mij6y2JwWr+/LgqxlQohFUGVu+wVcvcYHMCh62QYvmKMPbwByuQID/Y8HeohEXtRls349eshmhBEhl9xbobBke87PgUGBJfKjJZWkZt0hIT6/DY/84xuWdJjUkCS/xLF8vJ2UxufGvWmaKGoEMc+8ypNwXabITrLh2Yx8A40n0pY5uHPdZtjjVFQDtnyw4ci0eQ4ajghfB+36pfTJRVjG8YdD6RU2BPKsMP4hox6OuBYBx0HxQuV8AuzLq+tnosVTyLzyv+hasaV1mPQtzaueDPW617MBPU3Y4vd7W+/yTNgktIwzkyK6V8OiBY/C4YgDpojjtyrQ89J7Sobquk065F5Ci0tFOg2ir4yMnscTw8rlVOwV3B00ktRSg0PGONarvC4CvY1LhfeIVQEVNxsLLH8eIyVrdYzzP7pekXdYwGK5d9HTVzPXj+SSZ376csJxernvlUmkzH/Vo85+xiPc9cYaWPXIAfVaWB8rBq076GM9qXS0tlrWH7NEcjrcnLlHOZQICSEKPm5lxGvcnInQ/D9nOwVYmjYE7EkSX9VneAp1HJtTr4fDB5nb5iLgOF90DRjIdPX+8UgkgfmiL1wshRbuZeaDrzF1gEdzK9J8UOhnnD1nC5amsZ8+ttC1s6QGiHaWYhMRNeM/F7kasbjSN6dlUniBe+Yer11L8XFeRSN9r/z2rlgEkrRqI6qQiuyNdFDuVcFoPVE+ZybexS7XmjSYEK5W+tsA3vQ6azl33qXnfNVk31tiNYxim+6l0cXTdJrFWzIGkECrvytgjHLOCzTihhSNbbya5iHLJq13tQqd46Z4y0bK6WM3+tkW53JBJP7BnFbOC+cHHvELingtvJ/djU+S9YCZt0cbgI/Xg0MKvtFgmkXbZ2IkAKRe2GJ5o6za8gfFdWQxmdNihBtzf8zoG/MJbXgDk5SEMn9NK5NxuNF1oLHkCqn9pXi/4lYx2RlS3Zs97G3Tq8UxaoM0DvdOad5Ebz91xmdVFF/+4Kjp7JqW+b8W7oFidoi7YXNVAQZyeeSEyFsXqyWSeHF5NpnkzS4sN/Hy7chGhe563zf17o1mLqhPZ9gUi6UaUMXiCerHTipAIF6/HPi7nUkakchiIN0pjgUhM+nx6Ee954+JtyvzZgGp268j9ErLu+TdUNHzsUmBpBa3qCPmXKmSmZ113kKm+GAwgqR27rGarMT4TEFWUsEUxmPzVfOvYQjXJGNACqcrGL8B1nBA2orPEmJp0X8joavS2P1ZSx2c7+an5YI5slBQOyc3UcQpS87dNSaGMgTMJnyO/UgHPQYTaZOt3ZqHWHZmkYUlM4MjNb5zFXKA02iLPIek4JlZdpMMU8SaJ+Mc0iq7vbkMb9NC7koqQQflAZzIDbktamUjXjObLwuqC/ksEIRYkHZ7BYdt8ijFjTtMt1kiYJ/g+NY3IDvI2LOHv75UobgnvaukWqlKEOG60rP8KEcuHHo4VrjlTfB3fnOYSYbEOyGbcxgbZqaoA7KjS6aJ+GCog5TCKxFQFx9QzEjElNUdSPp8Dn/SinTozXeZakEnEQDmTC0cRSlnpSLvlch618zCjycf9KzvMivr4HCZXrSlHR3MAjGfhbyiEwiAA9uH+lTPp8Lw3ZXVA7VlHOfzMAxiV4DzHD8bh/QEJBPw71o+64wG7Wm7Ss4qQCcQMrSORFoNGT91tZtkhCRh/A9k2AYzBLUS5uO5boZQvZwE1ny4o009+xptXzphn/vq/uKrLoghZR+ZJ/3Df+jfAl6L8Mj9I/A74NugeM/rejUa0OR8Y43F80/G/NexrTPfrhtCWLylsSFN9TGatiNJQficC5P4E+qEdiPjaYGGnI7bZ390N8nKHSUIqgSXdQgUZ6a853yfUOX5XeFU0TUCQ4LIFEOtcns9lCD1r9Sbg74851qm73qhPEg5nNKWGiePhHWTz4JkH3E8mBjSk7X/EA1jRCVo2L+7qbuv4O5TD9/xR5E/k47onBW78Ffe4fYlLonvc9HnfhQS419vXaRG+/GGuALgzacXOK90ry/9nh6RUjDkX/VfKarROEvb6+dgJ3GoxwP1zHZQ6rYd7qs545g7CICP/x2EmPwznLorERoBMJURjU9BWcN0N1FlFXVusG0JdvPuV9m/pJJPJWawKPvi5AA7+BgEI050sBYDIhL10REwd9rww5YXeb0FR63zQ56sfSCA7H5AnfrRLJbbY/U7yH7L04bv9QgrMOcuUH+MdabMGIbtiM17NJE/sFkfwLZ9HEJS7RjbzXHWVBAm2BWeWoJCUiabdS5+It2SPrt6Mykr+dxUoqDK2A65lODeEZFLzWugWTvKp8kDpRiSg8QR1tSl+Nv1QJxAtB1KSgTemgkbNCanyLay4HBBMneLihQo6brt0teMUYnv4ZL+xOJ2gTgz88ebc1gJfeJBIJs1CghUgIIqGw92/SSrXOO+5MSAADt70R+SdRRW6j4B5KRhI/d3O/g8hoFfVvNv2zLbiClDH3yS/qNl15yDThilF9muYXsjh8gsejulYEyoqcu/NC2+jvE4wt9CmRvlz23VyRV9FzDBL3c+iA8dNiQ7I8HjDfup0c033NYJeWWx/rXGzAZsm5kcLCPE4cMaSBP4rGfLviW6uRNRqGG2FTKSnZU7ch7nJa6zL6i4pmZAlgX27MqOSNI5GwOlPJRGHo6roQ2quxTPuag84GaKe2+a+7/DsACS2OWhXnzazfv7XGZZZ8Z9cEAVdA3qGo/m5b6eoaTnyLwmvDChJc6RHDV5+YrxbO+3Bmd5KGMXcwqCmiQ8EJI66lfvqrKuHbM42ohwemfzbNYICfiZxIWyMKU8v+e6bpMICyFeh7H3fq3sJK1iM9N/rD9sLkrsuhgE5JCXVdJXXout7xxbra9K6FBChJYQM8+ZpxSSq/1kYUvtr3caeJI1GFHXw37+3IQo337r8uogthHqx59bil0g5TIO0qIdmrdYHT6XZfT7t6SAYBKJhOIpdvdpwgoPGyw2Ta7P6udo6iPDugQwy+fDW4LOR6H+e/H5mBf2vFpvZ4GklLRe3tgPvwQ1fJTlR8+b7uqZN/1IMOHtpPszbfCRDEs3BU3svfcTJ0dRq1WmEJapsL4GUYa2HYYlLBXjxg0ijYa/vJRaM1FO5vcgQpanhfaVC7HiyvdpkynHftkyKRv7dFiLm9TGmO1ntnGIvwH9y2RbsCiPT4+rRnhlTC4V22W9M552hEFDA4qbOX3kiCIB6/d7b6GhiUcju2A3O+lzj3MkU1nbWZOw0dZA6zx77JtUlYbYZml75usH5tArC7L6Wd09o4XTsTVacPRKvECSjqXUIWRbKDS8facNi8loK7rnR0yQrXwxqaPNkpH9Gn70dktlmU/ML92kQQ6/Zz52s8mdExkC7ClerrCcEYzlT2qdPUfesrjb/9ta5BA79hmqi7GvRcKooUjvsuNWShDltcgeHvDphOedEw3rHK50nnXbKu2mFrMmjlD2C0t2+02ZgZ/Anm3zLkrDrHbUvaPA4cEMxPcdXgwhuwvK0Yhz598BAO1c0bWERmYEPFlWwreywvVcQBeWngY2spQFBX8HYlcUo8RDY/VhVhbxiJdejzogXEcBGSsx0EHbIFGmT/OXMnq4AI4MG/3BfB6qaGM/BMgZOHYrJAARGCjBBKqD9Jv82Ybe+x2f5Nod4IdeueTf5iXH4nA5sRvH9WTPJgLKHMCAnovnF93xOIUIjP3bhR8aABTSaZOwenM58bB0IW8HkR0GaBgBGvDU01+qFrYJQzDCyWQNntUjLf9wrTYBGts1hkvnhh2TlxwRmmI7dFLfwgrJmms7YdCeXZ+08pUKewma/Vf92tNxUsalhHUJ6XpxM4WeKVnMHkDqREIuHcDlPLFes6hx8GC/IX8/xXPMkb25NtGirmL4rlB+X4FT0yVYL7xZDo58zxK7pZ6wnX8nCiWeJv2kSzrdzJmMe5EY0IomdkbCzcDI/ZFJzKSljzU2W2DqrCuBOIXbPfGNjN7ciz0w4FN2ijZa0JmfJvjrshtFJpudpsU30O1BW+EiJ59fqoCMI9GG/1lKIdPXgTE5JnzpzjPEpKR4BPyAkEZDLjJnKTd7G95A2LUwEn64ebTdvEvy4Z2FF349ZO6SX3SXBb/eVlEmq6tdOItLgr2zdY9W/muA4D1Z9mgmz1eFecrSyqNWYYyFgLmnqjcY86udFoVz9dr2NSWHQUTpBeWOLx3oQqZzBESE18tdJSE3QFrrUBYLsQJVf4HS9o443Dh2XOrVjWvSKgLcj/HY5GRra+qK3dDshDj3OOY8OPHnn7TH1xhwF9KJPn59BEr4BPhX58Zq9Oqz49kJf6KbjReb83jruzVgdSIKmHhWW+TqblHwvvOrSRqVtt/MDtUyoMdMihqYBkjwOfNicEkbk4IArhGslpy50shceUyt3Q+J3GheOcFtKDcXEXu1hxZK1RAaWy612WI67fS82sY5q+SACPvVMoPo7aF1eraTUkArxcHL3Q1LK2HB+Kc+T5tcZAi0JpQR/XSXWThoEeokQIEiy0JzP3Mw5hu/3UepNFLbS+4V54lsI7DGGwyLOQcS82VCtQZRLLz7KTG1U6lUqGEBxXmZVF+lQZfYgCnWg65xzMmxdcUkRnwiu8TUYgK5wrZ2WDupXxC+shpPTEJkj2jsepykCjjc6NCxXwwJ/WDrzIRbCxCm+YPxCKyJyqiQG/jRPBS2xwPoVyDMvY4asFaw23HRzcxcjMLyop4r7T4ssSambQU73SkXhDP3CcrC5MdVuJQ86AS6xzO2iUOOwLuqW4rogZSvhT8vdruYJlB3vSgBXgqNK3mzZkQ+tmR0aGwBzf9QRKqRxUwMxOZJ5lGGV/TpaBUTHWllZrgAR/cDufFA/5flI7NJjg9hQmkFSwur1eHpNwH7xlll6RqbQhDM5g0K0iyJz36zeIAE37a+NEwwBfsVcTy/A8PFxOhMb4hucXsTDJ+8fK5tY7KAMHxWfARXaYyGYEkzQwdLbyzAZBRTl0pewkgof+9o4KNVMMG9OkEBiVtOqYXi60sE413yZHTOlUs+JcD+exHI/nxe7YofjS/8SowkaWxsYmCxHbZAitOC+SUSc2M5zaH1/JwCTNaPq8Wma8hjs8Y4gvZiBhg7rEbSGOic8Q6FyVRZGGvsikszVXFl442wmporoCt8+GZCb4Xwtl099sii8rrwd0Q75lFcYAVWIowwTUDXfAQw6Z3aEG++JlWXUvnRsTsoonqayqtb/gukY/IRO0Qrtbz2WG/FG5QlIwdr1+dmePTOZof6J3QjD57/ePN5nasKmdt5JOZEGbml8AaIBJEvGqGbD9Hnpj5K/otqw/cmTFbppV7Dh9zg4pwDC+d6eMu6LTmTxuzUos08MIbottlsBA3/JKK2/rLVvMgGvNvvEe78zu5Ozh+xYLDsnNVlfEyukEDX9RUvZlxQV8InJ1wqNZIg9DTIkp2BcpZPPnRHRzk7zrnbFB/9SeSXQlIrYaVECTaZzcGYwX4acmOdMK0cHUSF85sUoWcctcT3cc/DnUrqgiD7dKcE+iI3N2Fp5gJAJ9VdsMe592Jht4Z4GQy4RxtMotnoGSXjwuyBaGCUwl1lQJBIYk9GH5cfMkOLklEBoZqotg1c0EaG0BC9ypSbTaryJq9SqTZaZeDsbEoMdl5Jm3JPdDz8G+Wv14cul0x5bIQcfahl9AAOmAB7ezQtaZUJbL65V28kGlX3mX0nY+X6mdlyqd4hVX2e+CTBBNg84npEUrIgB84L92QKSFwLnNQweUBRH2AENi3KD3tjdhQLilgLVizzrIG/mqPvB3j9gX2IZV3R6Vp0Enk1+wkhBXrka4vqEOYOBvbXuARX+HRbAy755tthvFn13KQFDYV4wkjhwouysf781uNo/3IHoYWuZ8vyi9uW89E40/OtCJCHlpOmJ/mQ1zUmNKcMaJew8xzNUKvYUlvmLT6Q58TB/Y2f2aWS1n/8xfJoaxFhUHZAcOmMbXs7j6RK5vawB0K7Oo54w0v+fLsdM8tC+PTaEq8JM8smOdEW9ZmX/OETn4Y8Dvn6PIMS7os/w12Nejf/r4sW+ScuS/uLzd4WJ/zucT/m81qvvDi8b99d4citOT4UBhaqjti07TJNclcWE2O5fLZCSQ3o3W/TSaydzEfJs/j7XoB0YFa9Z8u4MrTlXM8UzlV6z0ugzijzJMqK2c1zPcoqF/vTeXeN0KLpulz7/Y1vrhMa8n0czmBb5SSJGpFH81tOcetieJj+3gvTuM/3MxdYViayAYX3rJQYP3CR4/fqw9WMC3WzggbsyprOkG/i3cTGuANTgNSaW/7dl6Y+bAU0H9gLah3E5wM60nAlvTVXiDa5sl5UmlYV6ldJxX/1Y4kVzpk/u7BMnUinu6jGo4A4K4bXDVusVFrjDMI1YlXBtce7I+7z40otHa9kYldIE7Of4PW1phkY0/Wgk96B94Aj40lWcb6vshJ0IM3WPWy31ezftCukgPgQ++UC90/3enxRLqCN2wawirQTR8WT4XgRGpmbA7rk/smUvBNCyB+wqfl80NXUv16YZLHayhuoKjwL7F6rFRKTRK4m9Wy61aXMWmaTA6fWZq1goWhiYrmEqlqSyjxg8y2BZP24Jcqm+kdaO2uQw8rdznLF3VZFbLZQLqd47PjQgRiLLGF6t19w8E3UYaIjeo6mGLZk6DUcQ7UDm9j3b4jA+QKbDavGyVCLVEJJz1qWFosqxIMnHQTWtti92DKucdHdGH0z1Sex1WhJwO7UKsbnK3c1qHhR5ORadSSayvE5DMee/67FQ17e1FeWFfbvguJPXwAyVvBmYm/vHeBdAv66D8KUREBwCA+H7RZ0ivpbtS0wVLLb5kqLCXJJKGAr84YygX1gsW1Oty3l3ZiAoIX0mhdDrwiRX9s2pz9ipnth/Gbh/7lREGmu6W1FuxDC1zSXlpCTzSBIcKsV9Dzdjw9QXWuQ3j2S6ygjWQ0glnZA1eLylyYsoQi1JUE+ExoYsIYZ4LIdfTZhvj+aa1QEKmNK9M2QzSNWf8y5d9Fc1qWJV3XozpiV7No2HeyRe29NGGw4CtYO4bcv5/ZiquDhd6RXRAns4lWdJeJDjTkmdmmIKUV3hmclakNqWFRRNLum7/zIUEwVgLN/He8cBCBiV8EA7YvZe6ypY51DIpVrvqmsBO6/drNUxt+kijVYypQ5qj4xmRQ3ZsIzLDamjTBc8mgIn4Ef0XbXbGFrwlXKH4PNbmx7Mogax0DXqN58iCSKobLbu0zANT+JWfDGp8lorBI3Kp+Pe1SRPzyOMCbRhrc6HmcV62unNWkbocH95vNSxlVffHWzxw3ACTXGJCy0yBOXCv4NodSGvGB7+tNg1fi1zXkVzf8nQGlLSd1Fp0BDTwqY+S1YdEJSnfPxGoY4DhlC4bqw5jNHQ75UilrtfqKTxCpC6xaxmc4bKxW+wCCIDPhk8pecOYQszDB1EeTTLlc9bycR3MBa/UTLdtMiqDtE35bsUVujGlrk5z33c5na43L9PASArzsDkf/1KdGNiewlgCrvS5fIMDTyZPQcN5+gE7BE25Ty8lJFc4fV/6taLTMFcDY2F5p+g+T4EVRZyvOzwm8V38HeogRUmo0XIeEtJjNI+XquV7HJUrMSRAMdbnCLgKmZ9UBrJ26Wz0QmDLxSaf4Zl+nIZe/rGbCfnsqR0QR+NaC6ompfUMZDu5fyFunDieFHuN59n3ChOPDI0qgNueROk46uyHxfd1cFrxl40a3rf46GWY+LfvtxdkWn+OYbqXGFr3WZZXo0CBP7Xm8rzxkiQ06EQtKK10uUVtnM+3oCMoeluhjtE98rKUnFeN7S0vRhtdoXbuQuo1lEjosvdgCWwp8L432K43iL/SbM5apzy63bloyr/emx7970UnXVh9uvpeOu38W/egxTcISdV1+UWX3DISCwTCB1ezoJnBqDp917B/Lgh3Lleiitqcr91t9cipc9kQ6SEi5V6yBuF36KJKj7Y57NoEWB2yPsgdb7WbtXvKwztW81XvpCHoVBKo0SidN/Q7nYvlMK9WNAL01/Tlxm+u2eX0+P4LMCPeBy+Q9B5meg3COK6A/jZsO7YVcKl1U2LzCT1OBfkyAd7FcUqW+llLWOL11plJIouGUi5r/BjFj9RLRP3/cFKyZVKYyivzB8jpbB0vrpnsrIlLD86JyndlJ76JRE9dD5u55IrlopLMMSnHcBuTQpEd0VolynTxM9hvQ/7B6rIn1heErkVNLqidjPElGF8oHKaRAEr24c0+m8sAh8Of8PuiWWdxj0ZRLq/0UbDQEp4bSg5CxvAqX7bBQqwSkqqvaGVnqvBvrcXPSVlZ3swKsGvPnFhJjJYJgMZL03GCIKR2zh5gE2rbnfj6ZaRscPZC1DE5KHk+yVcV1g2XUzhs4YdQq/abXvbqy6umZUVe6iu+FFgQbwUCM8VYwme0fc3TaCGvC9xM60p7737KI9AURtMVFwIIeVRbMfLScBWsA79nYARjFVkkf5ete7LA8yO7fTzHAJQi4bzd9lsmu/yd1tvSs474f8w92dxw9K+FsUcbcz6C2Kb0493Dn8Z/rtafUyisgeUUe8iHkWwCSMzn8ThNWt3kfK+dMcaKi42DngWpQLk4tkNa23MC+1q2Zddlw49d/WLXRpIvewcNuAqHpsq3j3y0zD0O1jSWes6d0xcHjn1QS/15f4r5T/OM+cz+n9TA+yMklIQLC/D28Q4Iw5Fo3Lik5KQ4Lo2Ex6AhMHgSic45QTopk8BQMAiZCvgmF7zLJjgewCEpO3hJIMCiMPbcZS2iCFA20Ncn65O+6VvJOYQ1KgIR4E4Eb9oKKPBNidCUKesnQ+C9tcxci/t5pHQ6A/fd73k07B+Ael8p9W+/U8zzeFmrwX4A+aniXGJd8hJTFAnIMD4WqJXTJ0SzvG4B1Z3Qqw/uk5lbbOtIbd9R5MI8h07NeA5k7N9W5Kk5l7k1Tu231j9hHovg4ecPq57mIDUugmE7l4NIFTkcu9dCDrlV7xYPwK3tvyNEt+LNeSAIRlcx3FGl0I3He4j3divHz+qWXpmTOEA49vIPHGlVCgEIxhsfPpMNAC76/ASR38gsEFvEdlGAhCDfY0Ood7kf4ADY22Xw0ilaoC16V4iIBPie1kx1uSAjNXYIgcD9WC73Rhjczhl2+7LS+zLmrgMc+GzfdA/8yx8X+5AiWix5ovA6fhtUNAQ96anYss0SQcdHU4Mw6/xqaPC5Ht9GFejvQZVIWXS8WS/gZnF8Dx/yS7Qb1A8u0dk1EozAZLgJBNJS2HH6leFg4pMhi/mSwMxs6G4tcPmzwsyZeZlZnqNKNN2ReXxNzSJaoR0FkTUHgngjPWYD7QlKjos23KC5aEJGazYg0ofwuIiELUu7TpdGNsyC5RsUL8Fj36Hy7T339X3ygMDBcb31fpBTFIYmGMHHbbCEv1qjIiNLpUU8aRrxEcKPa7YF83WAIzZtg1h7TlQsCPqF6Dtoy5dWyGr/AUjF5PmTLCSKWrlZKPiiGxuuwJA64VkaKcfwF/N01ulsc8zDl2dSU2u1QsCIMxgOiBQhotmpC55vz6UoIBTB/n/MpF01pqKK/27EH8/6QBUxICo5vmQbhwkSQ0cDwnaJZ1VLDiXkk57t62zB7WJJ3oJUZP3H/5ElLZn8k0q7/7LtKBoGJdALu0cGWpQ/hToE3z67nlQf06IqsAaLkklH1ixaEOjxvtT5HrhdkOQ/acmchb/+LUWW4OmWs+CZm8MOh4dv++fwcwMq//2+/w6Rq9VfvLADFBZHEfYwmp3pyiNHFv+Uf7r2yBfA3vHX6a2RBOR94L7XgJ5ie5ts00erP/6j9Ne92+64rQ787omvk+c8dO8P/gZIkfh+we6mkj9ev+vvVJzq+hGCPtOXVH8aT+dLfgh65bkcB5Cru6Ar0yzB92+lt2zR95z7wROg8r6Yvnf9ix33vqlHCKOKNEkIjzQmfDqrU7S/X4AeK7z0hvZKe6iz3d4Z//O/K5JrPbXjhs8RfQstB0B/ffxO9Ch8IVKTsWR1Vm7kJW+zsdROAZIWNN3s+fpn7Kfj7SFHoovWj6bHt5RzV/0u11fQs+OqIWUfxcK6+uQ3B5tVH/S27j7/rQ2TKOAe/TEH/s9vSMn/nugH1pGjtU9QgkrmCOhpMw3lVdesdhPSHue3TLA3wMpMHjJELtOg18XBgXlXJG8/G55zzLIOJaxWu3KcXKllFO700u4oltglqZNF2r+BeL/i4cxLAbevuNbky+SAXmj8iR6eqxQKFfMo6GHFv0ka9VxkwniTapBAvQAh9Mpe5QcLksL8gr9WuZY9XgFfGPeHDMOuH0GEsOhCsuRezze9sqKOt3UweRt5OnjgK6gcRa/+N3CQD8uaiXXiegIz6IsF7eP+1l5RxMIsInFxJiUHSC4Wt6Bgjg03cx/rLCe5rDAuZ6bZnj/M1OD2E+QOy+YmmK9e/3uDXQlOiJ0Lhd90cVfVdReP+fcG91xevLrnmBP8J8aNuzrBlkNaJfdvz7WgsyPeBiX1BIStcbbxzoiZpBp6cs+sfmoJPZPTJ9Ijq7sz6CnwRMZT3LjtKGjV1gbFUPy1lYQTl3B8KLPhiqsEP21sG0dUlKYRfFa1vaME6ppfMeqpez62C//KALWamvSMz1BdTdYtsxXH+b3N0dDVTmzu+ijP/XdyI54AGcsjBPBZFLyxi/edv5c2j6wxnwx8ZU8fDOojDXeEjls+6qKdBgwL0BIKPPtKVxUKoTwLLl53MFNTd0WvxrdIL1YyiwRUQe8rekuk5BCFxO8MqsqNb9mTU2BR5WGBvb7omp0zXlKAIKy6ymZFGckk274DCwbLWZihphBCma2RIEjSn+GSQlwzVhZ1doJ5uk4ekDrGpHAVBWiOrvYULrDF/7YOqhap1dIM3ybIKoenZBF5lHtJOS8ILc2HJjRzq07LI5BEFgVhUnCeOoSdB92hb9JzxHdUqliefU7mWYKuEiABlgB7PUtX4ffn2m3v1MkhilLRdHJKCbVsSS9Qf8SIwNshzSFZsTrDJjoXJ7G3bf9Vc6p30Unvt8lROffsgruGrrFYmIlGTe/WL50ei+2rVDqb7a7V2DxY8HxpJA6TUwP5f9zx+HLie3EliUO77Up4rxMkiwCBf2GaBpYUWJOGKrME5HPBdE2epklQqO7z3VocQOX0AC6n8bEEKHwcnBOc0yhUoaoulRKoIUXKiLGdD6TtXJuK41S5/CyOR/K5A5WbOdtST005Q09vm+Uob5jD5fpHColQObQ8ClRK6C0qv5dQDN2MdlZgShJaTe7334RE1mArHa48Q7a/bTiLMplsMIU6N+aqjl4yGgM3duEd1sE6MzwuJ1v6XcZ7Jtt0Nt1uy6ClAPNQD+lZMBM4T6UVe35SpiVknE36rcFZA2hy12gh8l27IRDCKF7YGWiEMOwYREnRcGMN9oyx1Y7GF06d/MtZXJgfCtihoeM9cs9Z0rktwH0hzOtgm2i7rdryVNDB9fqn61kC7wribnhPJugibOJ2pb3R2RawpXbhloq01FsyokGR9rIJgokTqNR+4olYoVFumml3gljA6S0uIYpSUelKUBtUoSoKGHvBHFpCAbmYWUuYMbFsKiMmxkV6SWdTPwnGXX4tn8nEDwQ2vp/IPHp3pW+sRFf4YNJD4+hYJbmSkBIPIdUJgy+P8BkI17xIdIq9vvrovVtXAZNajnm4xtUj0zBM4wmOA1pcXlrztY3WxXS04ZguwVwi47hPfFMVrdIEB81U6wOJInPMFv4QO86ekFot6VknQw+yl/1HKFUJa2V2BqzYps6QFdKcdMsMWZDiwAvejOrTwJz4mqRYKBhAK5xOPWK/BJoEW9IslCsOhFT7HFd8EaYsPa9G81iiIFUsodKqLL03hIP5nul464+oz5MpF0JWyhy3jNvaXgfI0xLgaQ91oaEUsScWc7XZ8qRNzGE6/Ofgiw1+7JTZYA6Gz70IWv+sAF+hfWxAjvdppdj7HNdzdFMYSebNfug+W7akhQiUHRTmy1njEf9qZJk5R2tehaXwjihEKcXb78QgnepKla/LRwT5yxe32tKiny83aNwq+sOw1bt3NeKMeOF4mV24dMpZd/ZqvC9+vo2kxjo6IyWisUp/rjyuuKI3faLmoSL9v+V5w1K5/yqWRSQKYlYrwcIjqHegYjKlayTLjcIs7p8tIwupqf8tpN8+eUB6akgv4cpc8NgIJBKLLMhY9Ve3zJC2mpNTPcWQbntMZfCGSS9H6xLR3AfpXBvf0r1hdflTLasFxkqvVctSh2kujE1vrCx1c2jdd7sOGRF+WIKq01BCWayDHQMa2BVzD8gtnkNcgwI8+yk+q/2NaDyzrK6BjEKJY0g5uAVEVMwbfNQw/DoC1NqompTD48hpsUKcVvrPeIkcGmvEaWb2oJgjUA2Dw5fFu7BNXqNRP8aqFviNH77QZEdNg1v8MIezP0o03u8UKwIVNK3VTm43mpIRegGpnUHCMw9Je6q7KYVYGm29wwimXCL/6Vy8jdLYS5U5uXyUc1IS4y2DJ/xVLDY7vWCs2MGTJCxD55+pf5ipaxJBNoWdm/hN9ba93opilwyfWWQEIxbRKVOZIU1+MCRMz2Ao/bBK9bI0sAJWMP3H4y0q9Yu65GiJkxzytgn/m6TZI8g67VioQeYQw7gV2eXzmfQ2vi4Qqq1yuThPjv47hTQQb7WhLiktNiWJSZEuJa6ORIUvwKyahDGRNNLbbUahl3lhTGrGpiF3JC7g98YG2XVjuMn7QlJ2rHmzgsgmlSoYsbHugZVuHc5SncMRrkRaZPAI6dKY8a/nR0SxjPmquMxEBQUwaqIga3SGXcvIPlMOSkuEw9Uq3P0WASiAfENzoqyKNI6rP5EyFzIKaQg3DrI6QLzmT4lpLOiFgcdKUx8c7Y21uQlEF+xD5EIbuSz12kqXSjKbfFJq2GLXMfbBTPG5kmqThaEgLYjHObIg+ZQaaYynUcOp6n5By+ZrDbkG/FqgX7bTGT0Mq7KqVW+UhIHVgGkDLes7S2X0rCxQCjFKpVDw19qaJR0NqdVXOoQBskZnE8S5n3Z+mQB/iC34sW5MyKEOZdhPX/bYcsmeDMq8W1UlXHICl0EzsIpZlaJ22YJ5fYTBBXTvOaW0EBDvFZQyZCyIkCs8Xo0llRAMPHbdHrX2YBksYfqORSoi/GP61HhJLXkJakf/lVOzB7zzjDsXi0Lw5nQAzevBV2W3gWRtmRKRIV4cQuplKhS5Ta8hk0InkQ0GEa/HeYjnBSGa4Lh4birtMF65bXOf0CNSsEH6c71i7lKIzWcH25q9VohJjbddyDIYOy6mFKhT+EZh1+8vKkUK2RUZtE6ST73EEgzPl+XswXR4CoQS21ypEckBVrCec5mksusM2fFRldnMESB+3Ar8lWfaAcMPlG6z2Y4B0RkYfjTrPENf6xEejVQpBxyUP0SDZam8y4dZdr/7ZlwG001jVCTMhJlMyyEizxN81FgzIHXHwVzQsJHI5n/ZF6Jt4WjU66ApCrWD+loVXDGi6H/jSoOJLutQij+E4atde5236zgJRWOpDEmvcdOjnHBfUcDFimVtKXT78jPcedWwCXlGjY9YbfSHoDS1CsaaLRj0BJFMWtko68rqlUPspYhaze7kteo4vQLBiH9usXnAyYB5OhuwQ4YxtXwa7vEuBwNui8tN61VIsX62Oq2r1mW7qSrdC7y1eUo07BRbTnULk+P5jqDC0BpqZZkgNNH45EQ3npXBzBHOKR+5lRaGYgJnaUAa84vyz8bKGnONht2cGwnppEgmtdCdRpNC4y5OKOeBNYVvFLX1Okm7o8gsOx7alY3hsNDOMhs0BF4vLSbLXJLKKnKvOYGSU8bxEx8dqfSXlBH0iHH8LtdB+Lq2rEs2G8ft1eSBKVWcfkE4xHZrCNZDs1l0pUKomlBrGEZPEWLBo8Z1or6mJpFOyW0I3/BIgnnnoDTAyxzS1BOeUWf9oM/9U2KWXeYjUZ7luQiBeFmLUn9iRyJ8IjtRfnm6n80qZAyz8FSLls0hVhhIyGpVt+qUU89AFHJ5DgNEqXhgKZpGSGOxaJl204FFx+vV9WCNklQnySVD5y925AWRFL5XaBncsMyKUaeUGhaGhqLkWMU0dW2jRAOr1aASRjI0FWfVaBSCOMVmoVAaVbUtp3lHh6magv7UneqPFCayUqygVlMVyZ+Gw65JFTMxHoo3i6HviU83DrMHeAvfPC7FYpZPIJpySqVK7pBgeRyBPF7dyrmCTgPab8KJBvcCQywo3Y0jBW/IJ+4vtIvoUiCApfZp9GhCko+lMXt+ITPPLBf4HB0uSrh8MhZgtSRbrRjtdt8sCZtRFverHVISzahpjVY9gaSO5zeHrEqFdIBXqMr1obQ36Qdpp6PvACn/fd7/twJ+9zVDJ2n+psGrexLiL1tPNNF/EfbBvbB7ZUVB+tYfD9Rl+Wc3i5vUz9+q6p1PTR46BTZkYwAZYStJ7n1aJnPiMGt+AwT4qvJFdAYKBJg2EQz8rEkJYzDrAAR7vDvUDgyDkjr85QcW+Mt8gUoJIYAIuG0RAry0UIORS+wiJplf4wEmHU4DLR2OVUXi+WsajspF3KppXKAQdy+l2BM2u2YBJqQbqqICBAEsUEciBwQFN8roz7Vlmzrnx+TQtyu/AgCvWpaUtKsqJLBDQCitnNFC21sVY7NyRTmqaCCQdEZAoI20ewArBY+k/XDAHs68xbH7y4d37NPu8J2gOGxFD4w9ycdpxVX4D8U8nFScj/2Ky3C9YiH2Kq7FPYo3cd9Vul8c/kpxAb6guPCKXq6CI1fmr3SXsfDMwxcNO3r/MbI11X9B+KmZZI3wdKiicOkHPvqD2H6A0y2iT+Tt2LNTYOvXnb61O4GAF5hc26eBQNsLGtEJtiSuAo/hfOZxlISjVFSYW31HkAK+g3fz2q96CEr8wtZprZBsKdFF4t8PWIhUvaHBHvzrzASsJEhl41iKi0e4ELJmuQZdCqqQkGUb10YNnJdB/W41ioBqSIsrC/1+K2uCOYqEAmsDa/UfRfMmeN9MbdbhDdfQHgnNwem3hI8QWOCfUskP6gfA5QaX1YgbYOCyaPkV32rQ+KVH+JrG0aLJ8oHN2wf4snKZXD+Ua0vcddCEDjgllybOs2wzziJL9DWUVYFIXQ6ZzKF7MszKKE7Je8Pqb3Y4sEwrdwh7I9RjVnzzBX3R1vGaGxYLOIKGIxwu8yTUPdS9xyYTxHVvJouoarcnnJF4X2Cb94B9t3i8AH6+HnA4QM7PHjuyL/djw+8NSO6JkV2PghCe4v+zPnK9pvIh4ED+UOBRxmdDJKyYEpsdgiGB3JcJHttDj6n2uQt/zVOWnJdKzvaxwD5o8G3SDv+XBfbJ9nwI7b1qDWEI160eEHJg6gMyEwYwKsDUr3xuu0MXcUI1X6OxBIsj5zEMMu8JQybTQ1ElzaZjXCSj1JtD0ZeV56MlIcqUCYNuVXwe8x8jRArKrNXal+dxMYqX7wgGR4xhMFTCrUEhxA9zbmshB0DLE3eR4M8ccgtMzbyFBXW0Cvzc1PWuBgtHEz9mZCwxXvcdQzEh44R/baok+5yWcP1P4N8I8MRkd6lw/bur2RM+qy7o3i8qYbsRa4aXkBDTC2xIxHkwEl+TUMOolDbuqVPw+zFA6rkA0M/WWN9RQktGxyclYTJdT7ZBIv7Ixy+jEnW7IuWin89jBwyXYV6ZVv7VcBR8ymzWj6xu0BV8yotNrhYFWjBSvAzIHCFTotSJfLjxEchM/V57T+wbEgmRAggTTIvqHP8xhNCQYNMhLDUiAqwNHqaAn68wWoYFw3e54J/cfBLU/vqD/sbYB+7lr3xxola12HDXtz+B2O8H/QadHeDowULNG1d+EHlMvTBv1i2eGJMUQrvBJP+gJ8YIaWKAy96bywykWYcwxCwmwwH18PgaBgL36InfWbKtwNbbwz7enjNm9eHZy/MogYQ8sXa3JqMoYXCQgietJRIBG5eX6IBoPk4lJQe3CqgSR1vVPULjkpl3D1QyJQ9TGDauJITvoD2Xm5fkS/6eBMQP0OwL6LEWO3QW1P9mCyZP1ihNFwU0sIUQ8lQCk2r1WHCekId85/bY39rPvllB301zQR9VfRsiLQ+EkCMH6phPZDvZoElvdfRk2hVN5xFgUwPzhTE2pXOR74GHfoN2UVhMYBq9LiOcQXePqK+sdCfkbAwc8kXJe6wgmmfQRqCfMG2jF2DPSCtIS0PXqnbBu6nXTFvxl13Q2+eiCB6b1vTuEUHjlTIvrUUkNL5dvqdoYfmAv9KSYzbWDoIP5Jt2HvTdy2EHH9gVWnnt4m33QbD1EKXE2s1L/ec6cLCzTVmo5ncddikSou01uEdrNOh7S9SBnqzeD8HdP/eTINcnzzECSz9sMYWJtIU+uSRcX6CLL/vnULAaRyWK3vtNiZk+53c1N4BA2LTbZ1kdHsgXJb8tJa5m4LlcKkWOOq/Z07ovI5qdd1QRlb3q9cVYi+DXj3sw4hBCLbVdlILLcEa1ek1Mn7McZPL5WBDSVxO74plKCQWICpNcNag25cJ8GGSgRqp/ni8QjQ1cN7LSmEG69+yDd4NQkU0MpKqLXTqQiI8+8Ml7DFLeqRkuMC+ZPzAMsSHh/Ne/fIz2LLo8VnFuHNZu2Rrlm9LGekrqx3DBEICt6jEUE155InGN/h0IVv//6a73E2o3tAghLYH8Kwi7ZMmUMoN2NtE0rf9U0yuoetXOUEuVYhe1DDWbeX3vgmr5T+W5aqfskyKrT7+hUOaDATtgIP6AKOujH5XIkkbjsBrVnj95XmLI/RGIT+7vuz6Pbg+KgQYJQdjJu3D432P6LC8KXl4QFrBD8TKd4KQY6EkwOgZRtD7jgAODDG5UGHmbQrOPHRxZXvPwMm/aQ0vLytB6N6JCMTUeUxcmIO2k27f8/O6q/1KykyOPaA+fxz5eI4todCNKTne8vX/ZNDYLkEKk6WVrCAu3l8I6Lz40Px4/g5AEjJjboW7Noqbzbwe+PKQMiEMr1lCoLg+k4YW/UR8vg8LPDMZ8zzH/Ikfvoc+9pPAIN3AhlyDGwu95tqjCKKGXjgo/I9AgQMPrm/WazrJz/Gp//zX/sWIaExFKdgh/mg/t9ek0hRJq6thSJUGSnLC22kDJDTQ2GasGnEPBp7xrW+UnlZyT0HrQ5SFzFYqre2uCRCbltj3gzLuwQDxhO0fYriuVIj5zrBjP+EV7LuIv4p4QcEEJpThLOfwZA/9vDEVnY0alkfD0qrCZ/5foNDBWPUeDHz5dzfDuezwat9TNQB2K4M7adWBpSq2eUEqkT8a1kTRysTFCFCFbx1Ol/kHbpl7w5CPp/TDGK0Q/jc7bd2Ngn2yqJAP2HseHNjWioc1eFc97EL5OBmNdueBGgQ0SHBuRKIg2q4VcZrnnjcREN0rCgsK7RdtKBKJ44Q41hyfOeQgQ1z1g939l+D3WAsDAihxuMRZlG9C429q0d7AzTwu+vUP0KYToE7e2uhY2XiT287x9FkDjn0PLCj+pf1ZGApsCo7w4bMNnrafsjCn92Ftv1EabX+8QQ4zbjn0nfldPl2t2vFCOEvVvH4ZkIeh+p4grNdIvFrb+63I3rjybjQJRd1zxLrnr1HXRTzvBtCZNmwOxyCGdTjDnCbmN22GSLNK6vkKLHXfjxEa2/oy5w+JlpJajDse2Ao/XoOp1h8NjFjlxGjxoRlVcDBCfUEIZxVvRz8ePCj+DGp0U6XiDk65G5+ObY017EFlOKUC3lFPpHpEq95WQ0aCZ1pAdtvR548JLJ4WygnUqLRZqWFSzyK8aUZYXKGzIofwK9JZClsjrh1VoucAZQvQIkcROQHLtkaqwqnGw+sHFbU0vmcuGdaU0doouNrBAYBnx3YiM6ag1yrSuXnLUV6j516UzR9j7Mquew6XLFeWe0OyzbLUeNz+LX3ME334WafpqTPrM1YpZHNbKxLXquCmE0WTZfllcB2gxWzhVzATZFoNgri09g7Crqy10XSyHjle350cfKi6XR0IlFev6NPDNEqfv5X8BXJSMZ8KHb182ObeKNE97OsuiQNCC7BkkjJoxnCH30ZxJEI+ByHTnXBMsQdwqDqGEv37rVJ5tNDRoXJogpV9+rDvO9AAIL1gkIOnHFSPj+mexRf/9586yPEJEvKHaEHmGz4+e6VZDFf5bn5r4MgADQOD59/OPD00vd/+dS3EBgE9+O/U8NfLq/1ZGa9HH/Cdt0PACpOAfNOqzPurg/k8xBlx8D+JsltR8VQXkTpyvl2wbcsdVMTVLnpLoa6DmMTXuovN3nQNUi7tNi03iLh26ux49HVoSnaAhNxEPWTD2EpYriC0ZaSw5uPHIFuepakWisPDvkBbUqIQ2ksRwyShimu1Z9RTvNW3lYZyzcMdVM7c+6bewZzEKic92KHluybyMu0Y7xUuyWetqX83jlPWznC9bDBZepNivJqyTGrW7l0nwtaZ0WETMegw7FGsc3kVhWMJu6damIpgpnAkXwiMbFx63mbVjLdatZmFmdo69b61TUCzutT2mEXHfHdS0YkTpsscVA6halYuLd7DvGa4fxfuOEQoase8qLF7LSSrFVIxjFh5/EY7OdjjL5nNE5hL2rHBI9Jm8Em8oHF0KczwJUY9q9FPFLlZFD9VDdzqSecMbuAy5sAWqIQ9qtXyI5uNoDbZEuDUMRKUClGimXTJtTkerRTf1UAcPoabx+hpzIq9yASBFNDQJgMvlONbaPGy3H6YEtITbZ57DCnjbstXXoXilj80XSMRppRGjVrtIqCyPZzmMj3CJXX88fIdOn6WZAdgOzJuAvokc2Jui5a1apuXmxytpeamEPskXCp9qpEFJJVWyvq4qCqn3ht3TnFbRMnseKKxl4YpYJXyFt3A9uAXuXBXl9kO1TYPB9PkCZiOIXrlVzv2XC9tGq2L+uoCpp+TJ3qzpQfPblXwqaMVsKHKuLXFk9cdUXdTU1Jqqb6VYU+3Y2IzxNatuBmGTQwvHX8VMpm3wuXwmY5g/mVp+fXdPZhRu6P5utJMW97pSXe3h/sT6fP7rtKrbIBC27X7t47UqoHPnhIKt9uRgNoG3E9TD8cPsh7VXQBNACPje8r9JKnHAA2HW2aO6oLa9Kd3OZdYdEKPUKAACsEECHsKmrXsC+IpYtx6/3uN+w1dkormlGhen2f4BTwDuA5wMuBfwauB786SCuMJqyHagshnAb+whtI89TDlOtnneF3tuLKC0FO7fP9MvcgKBsQYFPgUWdJGc9NyBEXcjZh6AF6QgXGOIX1qMEJYQozg2LUYzzxdjcTEWYzN3Ugiz0IebIYJAEcQmhsqJOUZpiU0KExdwWmcOJ3+T18eck1oQmxIqIOaSXCLmGsYlNjUaK6Yhi2PSBPgw877ALfw42T5vn/N1fzta2m7H30o6YMaK8XHXL3XsIk/qW3I6il6VmClTKfGxMrynOryGSowmXtm0dcN9m4eVT81e236tgV5r/YDd8GQlmNXr9rrXWr7NdCCGnzCTRr9+btap948/uLcet1oz/CK8gfqub7imNev21VqCl9FHLVWDUhQ0hUpi+H3rHz6+vvf0at1+rdmFfskkqovPfdSdBgrZ6RtJSdTLsg2JdyPLNiFZOnbiMVVJFtuExr20RWF4MxZmyX5y5ZjY3/GVYoE33b+lUF28sK23UDupsQaQMVaodEqjW/5oRU8aNPRBwdhQkFjll3GJwNZOq2np6kS9Rvv0gB1Xs33SuekIeexpR3s1u93O5vrUyMuXhjZ/I37SBeSmgm5oyc/hjYXc6G97PXDP/Y415qe/lY2dA2r0hcl5CstfpiugeJrfYIU6PfTI2vxb9dNRkfuKi/4qpVSi6SVz95+LCaCgYWD7vWr4Zltng4giWx8BsUgblfQAcl5R6uBtkyE+UfP1P5tFiY6GjoHZHH6xsPMvCqe5noiPW6wYcQ1wyTQPlwjFtuDkC6RbSDu0SELiBoSd9wDbbHdIoi22liKVRFqnLS49mSVlyGxpWbLbY1lSsuSS+pS8HZRUNQEoXSBtSEFCQa+lYBd8aeJPuhA65b76hCNVrp1RmaAoqaj/u20X0wOnhaC9lDoVKv6s/3YVNc0/wh1f3wiA7QwnVzsAElXOQi3/2v9/ihq16tSLx0M7bJS36RHwkBBqhdH9JCklLaNBY2yXGVvqgxmkvnLGrppoaOmqdRYfS43/u+lGeoYMGPmEZf9k5W916h1z3EhGHMI3nc7ZZ+Up5fpToI2dg5OrMp5m0u9+6TKopTiguD5wu6U1wMvXpYYhAlBBGFxIGNEUIXbyvP4+J3l8gbFQJCbq1acf159myfTUM8+99KqSVCZXRDWkJED6myErqqYbpmU7rufzc3n6FM0XMEKRWCKNLqxcoVSpNVrWwNDI2MTUzNzC0sraRrLoBu/zsmctHFtq2SlRH7EJthxkyhJUkcjgyGsoWa6oJZD4MgSbYcifH4cydpJQbiZKyELZlf2fg4DnnO6qGj7/+6ouJSFCeL5jnR6BVz0rOT5CxHK3yBuz4VBouUeCbwdeQwibbpI2gBCZ71khND9JbpDIb4ddPjTNX8BzwQdvfww+lnwkBhPweYidn4+A6wk5cGJRCkKE8Hzihvz5QbINAV/XfX6oLWvw+8WvFa1XqI7xVwpDaRyJCeQg8D2vsZMzyJg8fQh+dFyOStjGGRyY7wXJO+rzRPaWSGFdiiMpx266NCGvhGzI3mAA6ER10vNBjkqxImzzYzeZo3KDs8C15Q06d3YV42DXN54eyi7gOqA9U+RIGztZm3J65pnMjvwSHuiXiMEgO2bp8SgA46CYiFixrxHtXdN0A+mmGMrE4zEtguOxJkfzyLqRdNN5OIMDzkdY9uRgiQhcftpHzh11YBfw67O44NeAi9o44kdfKSh0Xf4KqOdFzGN6SFsP9IQ+G2WPchplv25puxHW+UiCStT7ogvu7lhbqRDVLiacKeFsT6MrZUWZiAoXJQ8e62s9UgpNM6YSkWKo3W5r/me6N+XOtEJtr57V6oPltLYwA6EQNq81YFuEQ/4Wm3PXzIpptkYWUEuOSWOSeiFlTtDoo8Svu934LOxpa21kFbwX59qcBh+Zn+RImvyj5kNJLxXJvJ8d8VrfkJKFVrRJ05tK/aXanhx8bT7aVauoJ81roNL64KfMd8Sj0Rtfge+SohT0+ShTwFVwhK1KW45QTKfoZNrjU4poyxfT6QTmZlc+GpmMrLLWuHv26eonGfHyrlIqK1kXkTsd6eStxRnuKdSRqBapI1Ffpa5MEY1iOvVVugLU/LBXx6A1CuG6/RzGbhBarFJiuBQvbvkwWJIFSwAUwqV4kWPD5BEGsHNgl0kYMExsoHumATSWF28A8Zt8m6AE9w5Ar/3gsARAIUyvsQEQsFPAAABsAIDuAWgAbwDxK3AV1Mg9NsmPCvFmjM39+cmxXPF4EnoWKsaVX2nwQhAzQ84QJtFHLOZ9XyEdIPQUZJ7mEWV4FzjWEB2HUia6pvsjX/c196Wa/Kcqdtsqql2UbjmGZ4HCzYgVhidjl1XUbVlr3XLXgfYNROYdDBJHYa13NSw58stFXNu+N+t5WGAU1doYgvhRsJmWa/0f4Ys7r6o1nW1LF8pCcxJM0H9YbRjb5gVb1go9Y9/SxF08sf0p8GbuymWEe+zrfrqQc8Rnc8lptIpSPWmoLslM6sWzOZaLyLaco1nYjntDeIpj5e/663Cvs+oZM4Z+HNgvV5U0ktw/VU411pkVh8q/32PH77H8z9qVLwAAAA==) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
@font-face{font-family:'Inter';font-style:normal;font-display:swap;font-weight:100 900;src:url(data:font/woff2;base64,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) format('woff2');unicode-range:U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}

:root {
  --bg: #FBFBFF;
  --surface: #FFFFFF;
  --glass: rgba(255, 255, 255, 0.74);
  --glass-border: rgba(255, 255, 255, 0.9);
  --ink: #0F1016;
  --muted: #525566;
  --line: rgba(15, 16, 22, 0.09);
  --pink: #FF2A6D;
  --cyan: #00F0FF;
  --yellow: #FFC700;
  --purple: #7000FF;
  --lime: #39FF14;
  --cta: #FF5A1F;
  --cta-hover: #E6480E;
  --font-display: "Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --font-ui: "Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --radius-sm: 10px;
  --radius-md: 18px;
  --radius-lg: 26px;
  --shadow-soft: 0 14px 40px rgba(18, 20, 38, 0.07);
  --shadow-card: 0 8px 24px rgba(18, 20, 38, 0.05);
}

*, *::before, *::after { box-sizing: border-box; }

html {
  scroll-behavior: smooth;
  -webkit-text-size-adjust: 100%;
}

body {
  margin: 0;
  font-family: var(--font-ui);
  color: var(--ink);
  background:
    radial-gradient(circle at 12% 8%, rgba(255, 90, 31, 0.13), transparent 36%),
    radial-gradient(circle at 86% 12%, rgba(0, 240, 255, 0.16), transparent 38%),
    radial-gradient(circle at 60% 45%, rgba(112, 0, 255, 0.08), transparent 44%),
    radial-gradient(circle at 20% 85%, rgba(255, 42, 109, 0.09), transparent 40%),
    var(--bg);
  background-attachment: fixed;
  line-height: 1.5;
  overflow-x: hidden;
  padding-bottom: 72px;
}

@media (min-width: 900px) {
  body { padding-bottom: 0; }
}

img {
  display: block;
  max-width: 100%;
  height: auto;
}

a { color: inherit; text-decoration: none; }

button, input, select {
  font-family: inherit;
  font-size: inherit;
}

button {
  cursor: pointer;
  border: none;
  background: none;
  color: inherit;
}

:focus-visible {
  outline: 2px solid var(--purple);
  outline-offset: 2px;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.container {
  width: 100%;
  max-width: 1320px;
  margin: 0 auto;
  padding: 0 18px;
}

@media (min-width: 768px) {
  .container { padding: 0 28px; }
}

h1, h2, h3, .display-font {
  font-family: var(--font-display);
  letter-spacing: -0.025em;
  line-height: 1.04;
  margin: 0;
}

h1 {
  font-size: clamp(2rem, 5.2vw, 4.1rem);
  font-weight: 800;
  text-transform: uppercase;
  overflow-wrap: break-word;
}

h2 {
  font-size: clamp(1.4rem, 2.8vw, 2.15rem);
  font-weight: 800;
  text-transform: uppercase;
}

h3 {
  font-size: 1.08rem;
  font-weight: 700;
}

/* Ticker */
.ticker-bar {
  background: #0F1016;
  color: #FFFFFF;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  overflow: hidden;
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
}

.ticker-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 9px 18px;
  max-width: 1320px;
  margin: 0 auto;
  flex-wrap: wrap;
}

.ticker-track {
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
}

.ticker-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--lime);
  box-shadow: 0 0 10px var(--lime);
  flex-shrink: 0;
}

.ticker-code {
  background: rgba(255, 255, 255, 0.12);
  padding: 2px 8px;
  border-radius: 999px;
  color: var(--cyan);
}

/* Header */
.site-header {
  position: sticky;
  top: 0;
  z-index: 40;
  background: rgba(251, 251, 255, 0.82);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border-bottom: 1px solid var(--line);
}

.header-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  min-height: 68px;
}

.brand-logo {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 1.2rem;
  letter-spacing: -0.03em;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  white-space: nowrap;
}

.brand-slash {
  color: var(--cta);
}

.main-nav {
  display: none;
  align-items: center;
  gap: 22px;
}

@media (min-width: 980px) {
  .main-nav { display: flex; }
}

.nav-link {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--muted);
  padding: 6px 2px;
  border-bottom: 2px solid transparent;
  transition: color 0.18s ease, border-color 0.18s ease;
  white-space: nowrap;
}

.nav-link:hover, .nav-link.active {
  color: var(--ink);
  border-bottom-color: var(--cta);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.icon-btn {
  position: relative;
  width: 40px;
  height: 40px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--surface);
  border: 1px solid var(--line);
  transition: transform 0.15s ease, border-color 0.15s ease;
}

.icon-btn:hover {
  transform: translateY(-1px);
  border-color: var(--ink);
}

.cart-badge {
  position: absolute;
  top: -4px;
  right: -4px;
  min-width: 19px;
  height: 19px;
  border-radius: 999px;
  background: var(--cta);
  color: #FFFFFF;
  font-size: 0.7rem;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0 5px;
}

.lang-switch {
  display: inline-flex;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 999px;
  padding: 2px;
}

.lang-btn {
  padding: 5px 10px;
  border-radius: 999px;
  font-size: 0.76rem;
  font-weight: 700;
  color: var(--muted);
}

.lang-btn.active {
  background: var(--ink);
  color: #FFFFFF;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 22px;
  border-radius: 999px;
  font-weight: 700;
  font-size: 0.92rem;
  transition: transform 0.16s ease, box-shadow 0.16s ease, background-color 0.16s ease;
  white-space: nowrap;
}

.btn:active { transform: scale(0.98); }

.btn-primary {
  background: var(--cta);
  color: #FFFFFF;
  box-shadow: 0 8px 20px rgba(255, 90, 31, 0.28);
}

.btn-primary:hover {
  background: var(--cta-hover);
  transform: translateY(-1px);
}

.btn-secondary {
  background: var(--surface);
  color: var(--ink);
  border: 1px solid var(--line);
}

.btn-secondary:hover {
  border-color: var(--ink);
}

.btn-dark {
  background: var(--ink);
  color: #FFFFFF;
}

.btn-sm {
  padding: 8px 14px;
  font-size: 0.82rem;
}

/* Search Bar Dropdown */
.search-drawer {
  display: none;
  padding: 14px 0;
  border-top: 1px solid var(--line);
  background: rgba(255, 255, 255, 0.94);
}

.search-drawer.open { display: block; }

.search-input-wrap {
  display: flex;
  gap: 10px;
  align-items: center;
}

.input-field {
  width: 100%;
  padding: 11px 16px;
  border-radius: 12px;
  border: 1px solid rgba(15, 16, 22, 0.16);
  background: #FFFFFF;
  color: var(--ink);
  font-size: 0.94rem;
}

.input-field:focus {
  outline: 2px solid var(--purple);
  border-color: transparent;
}

/* Views */
main[data-view] {
  display: none;
  padding: 28px 0 64px;
}

main[data-view].active {
  display: block;
}

.section-block {
  margin-bottom: 56px;
}

.section-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 22px;
  flex-wrap: wrap;
}

.glass-card {
  background: var(--glass);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border: 1px solid var(--glass-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-soft);
}

/* Badges */
.badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.badge-hot { background: var(--lime); color: #091404; }
.badge-new { background: var(--pink); color: #FFFFFF; }
.badge-sale { background: var(--cta); color: #FFFFFF; }
.badge-ar { background: #0F1016; color: var(--cyan); border: 1px solid rgba(0, 240, 255, 0.4); }
.badge-360 { background: var(--purple); color: #FFFFFF; }
.badge-drop { background: var(--yellow); color: #161200; }

/* Hero */
.hero-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 28px;
  align-items: center;
  padding: 28px;
}

@media (min-width: 960px) {
  .hero-grid {
    grid-template-columns: 1.08fr 0.92fr;
    padding: 42px;
  }
}

.hero-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  border-radius: 999px;
  background: #FFFFFF;
  border: 1px solid var(--line);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  margin-bottom: 16px;
}

.hero-sub {
  color: var(--muted);
  font-size: 1.04rem;
  max-width: 52ch;
  margin: 16px 0 24px;
}

.hero-ctas {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 24px;
}

.hero-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.stat-pill {
  background: #FFFFFF;
  border: 1px solid var(--line);
  border-radius: 14px;
  padding: 10px 14px;
  min-width: 110px;
}

.stat-val {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 1.15rem;
  display: block;
}

.stat-lbl {
  font-size: 0.75rem;
  color: var(--muted);
  font-weight: 600;
}

/* 360 Showcase */
.hero-stage {
  position: relative;
  border-radius: var(--radius-lg);
  background:
    linear-gradient(135deg, rgba(0, 240, 255, 0.16), rgba(255, 42, 109, 0.14), rgba(255, 199, 0, 0.14));
  border: 1px solid rgba(255, 255, 255, 0.95);
  padding: 20px;
  box-shadow: inset 0 0 32px rgba(255, 255, 255, 0.8), var(--shadow-soft);
  user-select: none;
  touch-action: pan-y;
}

.stage-top-badges {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 10px;
}

.stage-img-wrap {
  position: relative;
  background: #FFFFFF;
  border-radius: 20px;
  overflow: hidden;
  aspect-ratio: 1 / 1;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: grab;
}

.stage-img-wrap:active { cursor: grabbing; }

.stage-img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  pointer-events: none;
}

.stage-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: 12px;
}

.angle-dots {
  display: flex;
  gap: 6px;
}

.angle-dot {
  padding: 5px 10px;
  border-radius: 999px;
  font-size: 0.74rem;
  font-weight: 700;
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid var(--line);
}

.angle-dot.active {
  background: var(--ink);
  color: #FFFFFF;
}

/* Category Carousel */
.cat-strip {
  display: flex;
  gap: 12px;
  overflow-x: auto;
  padding-bottom: 6px;
  scrollbar-width: thin;
}

.cat-pill {
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 12px 20px;
  border-radius: 16px;
  background: var(--surface);
  border: 1px solid var(--line);
  font-weight: 700;
  font-size: 0.92rem;
  transition: transform 0.16s ease, border-color 0.16s ease, background-color 0.16s ease;
}

.cat-pill:hover, .cat-pill.active {
  border-color: var(--ink);
  background: var(--ink);
  color: #FFFFFF;
  transform: translateY(-2px);
}

/* Product Grid & Cards */
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(245px, 1fr));
  gap: 18px;
}

.product-card {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  box-shadow: var(--shadow-card);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.product-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-soft);
}

.card-media {
  position: relative;
  border-radius: 14px;
  background: #FFFFFF;
  aspect-ratio: 1 / 1;
  overflow: hidden;
}

.card-media img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: transform 0.35s ease;
}

.product-card:hover .card-media img {
  transform: scale(1.06);
}

.card-badges {
  position: absolute;
  top: 10px;
  left: 10px;
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.wish-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  width: 34px;
  height: 34px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.92);
  border: 1px solid var(--line);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.wish-btn.active {
  color: var(--pink);
  border-color: var(--pink);
}

.card-title {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1rem;
  line-height: 1.2;
}

.card-meta {
  font-size: 0.82rem;
  color: var(--muted);
}

.colour-chips {
  display: flex;
  gap: 6px;
  align-items: center;
}

.colour-chip {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  border: 1px solid rgba(15, 16, 22, 0.22);
}

.card-bottom {
  margin-top: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.price-wrap {
  display: flex;
  align-items: baseline;
  gap: 7px;
}

.price-now {
  font-weight: 800;
  font-size: 1.05rem;
}

.price-old {
  font-size: 0.84rem;
  color: var(--muted);
  text-decoration: line-through;
}

.quick-add-btn {
  width: 38px;
  height: 38px;
  border-radius: 999px;
  background: var(--cta);
  color: #FFFFFF;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  font-size: 1.2rem;
  flex-shrink: 0;
  transition: background-color 0.15s ease, transform 0.15s ease;
}

.quick-add-btn:hover {
  background: var(--cta-hover);
  transform: scale(1.06);
}

/* AR Teaser */
.ar-teaser {
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
  align-items: center;
  padding: 28px;
  background: linear-gradient(125deg, #0F1016, #24124D);
  color: #FFFFFF;
  border-radius: var(--radius-lg);
}

@media (min-width: 860px) {
  .ar-teaser { grid-template-columns: 1.1fr 0.9fr; padding: 38px; }
}

.ar-teaser p { color: rgba(255, 255, 255, 0.78); }

.ar-teaser-media {
  border-radius: 18px;
  overflow: hidden;
  border: 1px solid rgba(0, 240, 255, 0.35);
}

/* Reviews Marquee */
.marquee-wrap {
  overflow: hidden;
  position: relative;
}

.marquee-track {
  display: flex;
  gap: 16px;
  width: max-content;
  animation: marqueeScroll 32s linear infinite;
}

.marquee-wrap:hover .marquee-track {
  animation-play-state: paused;
}

@keyframes marqueeScroll {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}

.review-card {
  width: 290px;
  flex-shrink: 0;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  padding: 18px;
}

.stars {
  color: #D97706;
  font-size: 0.9rem;
  letter-spacing: 2px;
  margin-bottom: 6px;
}

/* Quiz & Newsletter */
.split-2 {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
}

@media (min-width: 860px) {
  .split-2 { grid-template-columns: 1fr 1fr; }
}

.panel-box {
  padding: 26px;
}

.quiz-options {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
  gap: 10px;
  margin: 16px 0;
}

.quiz-opt {
  padding: 12px 14px;
  border-radius: 12px;
  border: 1px solid var(--line);
  background: #FFFFFF;
  font-weight: 600;
  text-align: left;
}

.quiz-opt.selected, .quiz-opt:hover {
  border-color: var(--purple);
  background: rgba(112, 0, 255, 0.06);
}

/* Shop Layout */
.breadcrumbs {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.86rem;
  color: var(--muted);
  margin-bottom: 18px;
}

.shop-layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
}

@media (min-width: 960px) {
  .shop-layout { grid-template-columns: 270px 1fr; align-items: start; }
}

.filter-sidebar {
  padding: 20px;
  position: sticky;
  top: 86px;
}

.filter-group {
  padding: 14px 0;
  border-bottom: 1px solid var(--line);
}

.filter-group:last-child { border-bottom: none; }

.filter-title {
  font-weight: 700;
  font-size: 0.88rem;
  margin-bottom: 10px;
  display: block;
}

.chip-row {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}

.filter-chip {
  padding: 6px 11px;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 600;
  border: 1px solid var(--line);
  background: #FFFFFF;
}

.filter-chip.active {
  background: var(--ink);
  color: #FFFFFF;
  border-color: var(--ink);
}

.shop-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 18px;
  flex-wrap: wrap;
}

/* Product Detail */
.pdp-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 28px;
}

@media (min-width: 920px) {
  .pdp-grid { grid-template-columns: 1.05fr 0.95fr; align-items: start; }
}

.pdp-thumbs {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  margin-top: 12px;
}

.pdp-thumb {
  border-radius: 12px;
  border: 2px solid transparent;
  background: #FFFFFF;
  overflow: hidden;
  padding: 4px;
}

.pdp-thumb.active {
  border-color: var(--cta);
}

.size-btn {
  min-width: 48px;
  padding: 9px 12px;
  border-radius: 10px;
  border: 1px solid var(--line);
  background: #FFFFFF;
  font-weight: 700;
  font-size: 0.86rem;
}

.size-btn.active {
  background: var(--ink);
  color: #FFFFFF;
  border-color: var(--ink);
}

.size-btn.sold-out {
  opacity: 0.42;
  text-decoration: line-through;
  cursor: not-allowed;
}

.swatch-btn {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 2px solid rgba(15, 16, 22, 0.2);
  padding: 2px;
}

.swatch-btn.active {
  outline: 2px solid var(--cta);
  outline-offset: 2px;
}

.qty-box {
  display: inline-flex;
  align-items: center;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: #FFFFFF;
  padding: 4px;
}

.qty-btn {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  font-weight: 800;
}

.qty-val {
  min-width: 28px;
  text-align: center;
  font-weight: 700;
}

.accordion-item {
  border-top: 1px solid var(--line);
}

.accordion-trigger {
  width: 100%;
  padding: 14px 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-weight: 700;
  text-align: left;
}

.accordion-panel {
  display: none;
  padding-bottom: 14px;
  color: var(--muted);
  font-size: 0.92rem;
}

.accordion-item.open .accordion-panel { display: block; }

.qr-box {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px 16px;
  border-radius: 14px;
  background: #FFFFFF;
  border: 1px solid var(--line);
  margin: 16px 0;
}

.mobile-sticky-atc {
  position: fixed;
  bottom: 64px;
  left: 0;
  right: 0;
  z-index: 35;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(12px);
  border-top: 1px solid var(--line);
  padding: 10px 16px;
  display: none;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

@media (max-width: 899px) {
  .mobile-sticky-atc.visible { display: flex; }
}

/* Lookbook */
.lookbook-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 18px;
}

.lookbook-card {
  position: relative;
  border-radius: var(--radius-md);
  overflow: hidden;
  background: #FFFFFF;
  border: 1px solid var(--line);
}

.lookbook-card img {
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
}

.hotspot-btn {
  position: absolute;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.95);
  border: 2px solid var(--cta);
  color: var(--ink);
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.25);
  transform: translate(-50%, -50%);
}

.kinetic-clip {
  position: relative;
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: #0F1016;
  color: #FFFFFF;
  min-height: 260px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 28px;
  gap: 20px;
  flex-wrap: wrap;
}

.kinetic-reel-bg {
  position: absolute;
  inset: 0;
  background: linear-gradient(120deg, rgba(255, 42, 109, 0.36), rgba(0, 240, 255, 0.28), rgba(112, 0, 255, 0.42));
  background-size: 200% 200%;
  animation: reelFlow 6s ease infinite;
}

.kinetic-clip.paused .kinetic-reel-bg {
  animation-play-state: paused;
}

@keyframes reelFlow {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

/* Journal */
.journal-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
  gap: 22px;
}

.journal-card {
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.journal-card img {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
}

.journal-body {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex: 1;
}

/* Cart Drawer */
.drawer-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 16, 22, 0.45);
  z-index: 60;
  display: none;
  justify-content: flex-end;
}

.drawer-backdrop.open { display: flex; }

.cart-drawer {
  width: 100%;
  max-width: 430px;
  height: 100%;
  background: #FFFFFF;
  display: flex;
  flex-direction: column;
  padding: 22px;
  overflow-y: auto;
}

.progress-track {
  width: 100%;
  height: 8px;
  border-radius: 999px;
  background: #ECEEF5;
  overflow: hidden;
  margin: 8px 0;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--cta), var(--lime));
  transition: width 0.25s ease;
}

.cart-item {
  display: grid;
  grid-template-columns: 72px 1fr;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid var(--line);
}

.cart-item img {
  width: 72px;
  height: 72px;
  border-radius: 10px;
  object-fit: contain;
  border: 1px solid var(--line);
}

/* Checkout & Account */
.checkout-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
}

@media (min-width: 920px) {
  .checkout-grid { grid-template-columns: 1.15fr 0.85fr; align-items: start; }
}

.pay-tabs {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  margin-bottom: 16px;
}

.pay-tab {
  padding: 11px;
  border-radius: 12px;
  border: 1px solid var(--line);
  background: #FFFFFF;
  font-weight: 700;
  text-align: center;
}

.pay-tab.active {
  background: var(--ink);
  color: #FFFFFF;
  border-color: var(--ink);
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
}

@media (min-width: 600px) {
  .form-grid.two { grid-template-columns: 1fr 1fr; }
}

.field-label {
  display: block;
  font-size: 0.82rem;
  font-weight: 700;
  margin-bottom: 5px;
}

.field-err {
  color: #C81E4A;
  font-size: 0.78rem;
  font-weight: 600;
  margin-top: 4px;
  min-height: 1em;
}

.tracking-steps {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  margin-top: 12px;
}

.track-step {
  padding-top: 8px;
  border-top: 4px solid #E4E6F0;
  font-size: 0.76rem;
  font-weight: 700;
  color: var(--muted);
}

.track-step.done {
  border-top-color: var(--lime);
  color: var(--ink);
}

/* Modals */
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 16, 22, 0.58);
  z-index: 70;
  display: none;
  align-items: center;
  justify-content: center;
  padding: 16px;
}

.modal-backdrop.open { display: flex; }

.modal-card {
  width: 100%;
  max-width: 720px;
  max-height: 92vh;
  overflow-y: auto;
  background: #FFFFFF;
  border-radius: var(--radius-lg);
  padding: 24px;
  position: relative;
}

.ar-canvas {
  position: relative;
  border-radius: 18px;
  overflow: hidden;
  aspect-ratio: 16 / 9;
  background: #141622;
  margin: 14px 0;
  touch-action: none;
}

.ar-bg {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.ar-item {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 190px;
  transform: translate(-50%, -50%);
  cursor: move;
  filter: drop-shadow(0 18px 24px rgba(0, 0, 0, 0.45));
  user-select: none;
}

/* Toast */
.toast-stack {
  position: fixed;
  bottom: 84px;
  right: 18px;
  z-index: 80;
  display: flex;
  flex-direction: column;
  gap: 8px;
  pointer-events: none;
}

@media (min-width: 900px) {
  .toast-stack { bottom: 22px; }
}

.toast {
  background: #0F1016;
  color: #FFFFFF;
  padding: 12px 18px;
  border-radius: 12px;
  font-size: 0.88rem;
  font-weight: 600;
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.22);
  border-left: 4px solid var(--lime);
}

/* Mobile Bottom Nav */
.mobile-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 64px;
  z-index: 45;
  background: rgba(255, 255, 255, 0.94);
  backdrop-filter: blur(16px);
  border-top: 1px solid var(--line);
  display: grid;
  grid-template-columns: repeat(5, 1fr);
}

@media (min-width: 900px) {
  .mobile-nav { display: none; }
}

.mobile-nav-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  font-size: 0.68rem;
  font-weight: 700;
  color: var(--muted);
}

.mobile-nav-btn.active {
  color: var(--cta);
}

/* Footer */
.site-footer {
  border-top: 1px solid var(--line);
  background: rgba(255, 255, 255, 0.78);
  padding: 36px 0;
  margin-top: 40px;
}

.footer-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  gap: 24px;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}

/* ===== Design board alignment (VIBE CART multipage edition) ===== */
h1, h2, h3, .display-font { letter-spacing: -0.04em; line-height: 0.98; }
h1 { font-weight: 900; }
h2 { font-weight: 800; letter-spacing: -0.03em; }
.row-title { font-size: clamp(1.15rem, 1.8vw, 1.45rem); text-transform: none; letter-spacing: -0.02em; }
.link-more { color: var(--cta); font-weight: 700; font-size: 0.86rem; }
.ticker-bar { display: none; }
.brand-logo { font-family: var(--font-ui); font-weight: 900; letter-spacing: -0.04em; font-size: 1.25rem; gap: 6px; }
.header-actions a.icon-btn[href="#/account"] { display: none; }
.signup-btn { padding: 8px 16px; font-size: 0.82rem; }
.btn-live { display: inline-flex; align-items: center; gap: 8px; }
/* Hero */
[data-baddy-section="hero-showcase"] .hero-grid.glass-card { background: transparent; border: 0; box-shadow: none; backdrop-filter: none; -webkit-backdrop-filter: none; padding: 18px 0 8px; }
[data-baddy-section="hero-showcase"] h1 { font-size: clamp(2.3rem, 5vw, 4.6rem); }
.hero-ctas { align-items: center; gap: 14px; }
.hero-countdown { display: flex; gap: 8px; }
.cd-box { min-width: 56px; padding: 7px 8px; border-radius: 12px; background: #FFFFFF; border: 1px solid var(--line); text-align: center; box-shadow: var(--shadow-card); }
.cd-box strong { display: block; font-size: 1.15rem; font-weight: 800; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }
.cd-box span { display: block; font-size: 0.66rem; font-weight: 700; color: var(--muted); text-transform: uppercase; letter-spacing: 0.08em; }
.hero-stage, .pdp-grid .hero-stage { background: transparent; border: 0; box-shadow: none; padding: 0; }
.hero-stage .stage-top-badges { position: absolute; z-index: 3; top: 16px; left: 16px; right: 16px; margin: 0; }
.hero-stage .stage-img-wrap {
  border-radius: 30px;
  background:
    radial-gradient(circle at 50% 60%, rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.55) 55%, transparent 75%),
    linear-gradient(135deg, rgba(0, 240, 255, 0.35), rgba(112, 0, 255, 0.22) 35%, rgba(255, 42, 109, 0.25) 65%, rgba(255, 199, 0, 0.3));
  border: 1px solid rgba(255, 255, 255, 0.95);
  box-shadow: inset 0 0 0 10px rgba(255, 255, 255, 0.35), inset 0 0 60px rgba(255, 255, 255, 0.9), 0 30px 70px rgba(112, 0, 255, 0.16), 0 10px 40px rgba(0, 240, 255, 0.18);
}
.hero-stage .stage-img-wrap::before { content: ""; position: absolute; inset: 9%; border-radius: 22px; border: 1px solid rgba(255, 255, 255, 0.9); box-shadow: 0 0 0 1px rgba(112, 0, 255, 0.08); pointer-events: none; }
.hero-stage .stage-img-wrap img { mix-blend-mode: multiply; transform: scale(0.86); filter: drop-shadow(0 24px 24px rgba(112, 0, 255, 0.18)); }
.cube-chip { position: absolute; right: 16px; bottom: 16px; z-index: 3; }
.stage-controls { justify-content: center; }
.stage-controls > span { display: none; }
/* Trending row */
.trending-row-section { padding-top: 0; }
.trending-row { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
@media (min-width: 760px) { .trending-row { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (min-width: 1100px) { .trending-row { grid-template-columns: repeat(3, minmax(0, 1fr)) repeat(2, minmax(0, 1.25fr)); } }
.product-card.mini .card-meta, .product-card.mini .colour-chips { display: none; }
.product-card.mini .card-title { font-size: 0.86rem; }
.media-tile { position: relative; border-radius: var(--radius-md); overflow: hidden; min-height: 240px; display: block; color: #FFFFFF; box-shadow: var(--shadow-card); }
.media-tile img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transition: transform 0.4s ease; }
.media-tile:hover img { transform: scale(1.04); }
.media-tile::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(15, 16, 22, 0.05) 35%, rgba(15, 16, 22, 0.72)); }
.play-btn { position: absolute; z-index: 2; left: 50%; top: 45%; transform: translate(-50%, -50%); width: 52px; height: 52px; border-radius: 50%; display: grid; place-items: center; background: rgba(255, 255, 255, 0.28); border: 1px solid rgba(255, 255, 255, 0.7); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); color: #FFFFFF; }
.play-btn.big { width: 68px; height: 68px; }
.tile-text { position: absolute; z-index: 2; left: 16px; right: 16px; bottom: 14px; display: flex; flex-direction: column; }
.tile-text strong { font-size: 1.02rem; font-weight: 800; letter-spacing: -0.02em; }
.tile-text small { font-size: 0.78rem; opacity: 0.85; }
@media (max-width: 1099px) { .media-tile { grid-column: span 1; } }
@media (max-width: 759px) { .trending-row .media-tile:last-child { display: none; } }
/* Product page */
@media (min-width: 900px) {
  .pdp-grid > div:first-child { display: grid; grid-template-columns: 78px minmax(0, 1fr); gap: 14px; align-items: start; }
  .pdp-grid > div:first-child > .hero-stage { grid-column: 2; grid-row: 1; }
  .pdp-grid > div:first-child > .pdp-thumbs { grid-column: 1; grid-row: 1; display: flex; flex-direction: column; gap: 10px; margin: 0; }
  .pdp-grid > div:first-child > .qr-box { grid-column: 2; }
}
.pdp-thumb { border-radius: 14px; }
.split-cta { display: inline-flex; border-radius: 999px; overflow: hidden; background: var(--cta); box-shadow: 0 10px 24px rgba(255, 90, 31, 0.28); }
.split-cta button { color: #FFFFFF; font-weight: 800; font-size: 0.84rem; letter-spacing: 0.04em; text-transform: uppercase; padding: 13px 18px; }
.split-cta button + button { border-left: 1px solid rgba(255, 255, 255, 0.4); }
.split-cta button:hover { background: var(--cta-hover); }
.live-stock { margin: -6px 0 20px; }
.live-stock-head { display: flex; align-items: center; gap: 8px; font-size: 0.84rem; margin-bottom: 8px; flex-wrap: wrap; }
.live-stock-head span:last-child { color: var(--muted); }
.live-dot { width: 9px; height: 9px; border-radius: 50%; background: #18C964; box-shadow: 0 0 0 4px rgba(24, 201, 100, 0.18); }
.stock-bar { height: 6px; border-radius: 99px; background: rgba(15, 16, 22, 0.08); overflow: hidden; }
.stock-bar i { display: block; height: 100%; width: 0; border-radius: inherit; background: linear-gradient(90deg, #18C964, #39FF14); transition: width 0.4s ease; }
.stock-bar i.low { background: linear-gradient(90deg, var(--cta), var(--yellow)); }
.customer-lookbook { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(150px, 1fr); gap: 12px; overflow-x: auto; scrollbar-width: none; padding-bottom: 4px; }
.cl-card { border-radius: var(--radius-md); overflow: hidden; aspect-ratio: 4 / 5; }
.cl-card img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.35s ease; }
.cl-card:hover img { transform: scale(1.05); }
/* Lookbook */
@media (min-width: 900px) { .lookbook-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
.lookbook-video { position: relative; display: block; border-radius: var(--radius-md); overflow: hidden; min-height: 320px; background: #0F1016; }
@media (min-width: 900px) { .lookbook-video { grid-column: span 2; } }
.lookbook-video img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0.9; }
.lookbook-video .play-btn { top: 50%; }
.video-tag { position: absolute; z-index: 2; top: 14px; left: 14px; background: rgba(255, 255, 255, 0.9); color: var(--ink); font-size: 0.72rem; font-weight: 800; padding: 5px 10px; border-radius: 99px; text-transform: uppercase; letter-spacing: 0.06em; }
.video-bar { position: absolute; z-index: 2; left: 16px; right: 16px; bottom: 16px; height: 4px; border-radius: 99px; background: rgba(255, 255, 255, 0.35); }
.video-bar i { display: block; width: 38%; height: 100%; border-radius: inherit; background: #FFFFFF; }
.story-grid { display: grid; gap: 22px; align-items: center; }
@media (min-width: 900px) { .story-grid { grid-template-columns: minmax(0, 0.8fr) minmax(0, 2fr); } }
.story-products { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 14px; }
.story-products .product-card .card-meta { display: none; }
/* Checkout */
.co-main { display: flex; flex-direction: column; gap: 18px; min-width: 0; }
.co-h { font-size: 1.1rem; text-transform: none; letter-spacing: -0.02em; margin-bottom: 14px; }
.co-row { display: grid; grid-template-columns: minmax(0, 2.2fr) 0.7fr 1fr 0.7fr; gap: 10px; align-items: center; padding: 12px 0; border-bottom: 1px solid var(--line); font-size: 0.9rem; }
.co-head { font-size: 0.74rem; font-weight: 800; color: var(--muted); text-transform: uppercase; letter-spacing: 0.06em; padding-top: 0; }
.co-item { display: flex; align-items: center; gap: 12px; min-width: 0; }
.co-item img { width: 56px; height: 56px; object-fit: contain; border-radius: 12px; background: #FFFFFF; border: 1px solid var(--line); flex: none; }
.co-item strong, .co-mini-row strong { font-size: 0.86rem; }
.co-item small, .co-mini-row small { display: block; color: var(--muted); font-size: 0.76rem; }
@media (max-width: 640px) {
  .co-row { grid-template-columns: minmax(0, 1fr) auto; }
  .co-head { display: none; }
  .co-row > span:nth-child(2) { display: none; }
  .co-row > strong { grid-column: 2; justify-self: end; }
  .co-item { grid-column: 1 / -1; }
}
@media (min-width: 960px) { [data-baddy-section="hero-showcase"] .hero-stage { max-width: 500px; justify-self: end; width: 100%; } }
.product-card.mini .card-badges .badge:not(:first-child) { display: none; }
.lookbook-cta { display: none; }
@media (min-width: 900px) {
  .lookbook-cta { display: flex; flex-direction: column; justify-content: flex-end; gap: 10px; padding: 22px; border-radius: var(--radius-md); color: #FFFFFF; min-height: 260px;
    background: radial-gradient(circle at 20% 15%, rgba(0, 240, 255, 0.55), transparent 45%), radial-gradient(circle at 85% 30%, rgba(255, 42, 109, 0.55), transparent 50%), linear-gradient(135deg, #7000FF, #FF5A1F); }
  .lookbook-cta strong { font-size: 1.5rem; font-weight: 900; letter-spacing: -0.03em; line-height: 1; }
  .lookbook-cta span { font-size: 0.86rem; opacity: 0.9; }
}
.co-panel { position: sticky; top: 90px; }
.co-ship { padding: 12px; border-radius: 14px; background: #FFFFFF; border: 1px solid var(--line); margin-bottom: 14px; font-size: 0.86rem; }
.co-ship strong { display: block; margin-bottom: 8px; }
.co-ship.done strong { color: #0E9F4E; }
.co-promo { display: flex; gap: 8px; }
.co-promo .input-field { flex: 1; min-width: 0; }
.co-note { font-size: 0.84rem; color: var(--muted); margin: 6px 0 10px; }
.co-mini { display: flex; flex-direction: column; gap: 8px; margin: 6px 0 12px; }
.co-mini-row { display: grid; grid-template-columns: 44px minmax(0, 1fr) auto; gap: 10px; align-items: center; }
.co-mini-row img { width: 44px; height: 44px; object-fit: contain; border-radius: 10px; background: #FFFFFF; border: 1px solid var(--line); }
.co-totals { display: flex; flex-direction: column; gap: 6px; font-size: 0.9rem; border-top: 1px solid var(--line); padding-top: 10px; }
.co-totals > div { display: flex; justify-content: space-between; }
.co-total { font-size: 1.08rem; padding-top: 6px; border-top: 1px solid var(--line); }
@media (max-width: 430px) {
  .header-actions #search-toggle-btn { display: none; }
  .signup-btn { padding: 7px 11px; font-size: 0.76rem; }
  .cd-box { min-width: 48px; }
}

/* Narrow screens: header and hero stay inside the viewport */
html { overflow-x: clip; }
@media (max-width: 430px) {
  .header-row { gap: 8px; }
  .header-actions { gap: 5px; }
  .header-actions .icon-btn { width: 36px; height: 36px; }
  .header-actions a.icon-btn[href="#/account"] { display: none; }
  .brand-logo { font-size: 1.05rem; }
  .hero-grid > *, .hero > * { min-width: 0; }
  .angle-dots { flex-wrap: wrap; }
  .angle-dot { padding: 5px 8px; }
}
/* WCAG AA contrast: darker or lighter shades of the template colours, so a changed colour keeps working */
.split-cta button,.btn-primary,.btn-primary:hover,.badge-new,.badge-sale{color:var(--ink)}
</style>
</head>
<body>

<!-- Baddy Section: Announcement Ticker -->
<div class="ticker-bar" data-baddy-section="announcement-ticker" data-baddy-widget="countdown-ticker">
  <div class="ticker-inner">
    <div class="ticker-track">
      <span class="ticker-dot" aria-hidden="true"></span>
      <span data-baddy-text data-i18n="ticker_prefix">LIMITED DROP 2027 • ENDS IN</span>
      <span id="drop-countdown" aria-live="off">04:12:35</span>
      <span class="ticker-code" data-baddy-text data-i18n="ticker_promo">FREE SHIPPING $150+ • CODE: VIBE15</span>
    </div>
    <span data-baddy-text data-i18n="ticker_edition">DROP 01 // 500 PAIRS WORLDWIDE</span>
  </div>
</div>

<!-- Baddy Section: Site Header -->
<header class="site-header" data-baddy-section="site-header">
  <div class="container header-row">
    <a href="#/home" class="brand-logo" data-baddy-text>
      <span>VIBE</span><span>CART</span>
    </a>

    <nav class="main-nav" aria-label="Main navigation">
      <a href="#/shop" class="nav-link" data-route="shop" data-baddy-text data-i18n="nav_shop">Shop</a>
      <a href="#/shop" class="nav-link" data-route="catalog" data-baddy-text data-i18n="nav_catalog">Catalog</a>
      <a href="#/lookbook" class="nav-link" data-route="lookbook" data-baddy-text data-i18n="nav_lookbook">Lookbook</a>
      <a href="#/journal" class="nav-link" data-route="journal" data-baddy-text data-i18n="nav_journal">Journal</a>
      <button type="button" class="nav-link" id="header-ar-btn" data-baddy-text data-i18n="nav_ar">AR Studio</button>
    </nav>

    <div class="header-actions" data-baddy-widget="header-controls">
      <button type="button" class="icon-btn" id="search-toggle-btn" aria-label="Search catalog">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
      </button>
      <button type="button" class="icon-btn" id="cart-open-btn">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" role="img" aria-label="Open cart"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
        <span class="cart-badge" id="header-cart-count">0</span>
      </button>
      <a href="#/account" class="icon-btn" aria-label="Account">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
      </a>
      <a href="#/account" class="btn btn-primary btn-sm signup-btn" data-baddy-text data-i18n="sign_up">Sign Up</a>
      <div class="lang-switch" role="group" aria-label="Language switch">
        <button type="button" class="lang-btn active" data-lang="en">EN</button>
        <button type="button" class="lang-btn" data-lang="ru">RU</button>
      </div>
    </div>
  </div>

  <div class="search-drawer" id="search-drawer" data-baddy-widget="header-search">
    <div class="container search-input-wrap">
      <label for="global-search-input" class="sr-only" data-i18n="search_placeholder">Search products</label>
      <input type="search" id="global-search-input" class="input-field" data-i18n-placeholder="search_placeholder" placeholder="Search sneakers, hoodies, shades, tech...">
      <button type="button" class="btn btn-dark btn-sm" id="search-go-btn" data-i18n="search_btn">Search</button>
    </div>
  </div>
</header>

<!-- ==================== VIEW: HOME ==================== -->
<main data-view="home" class="active">
  <!-- Baddy Section: Hero 360 Showcase -->
  <section class="container section-block" data-baddy-section="hero-showcase">
    <div class="glass-card hero-grid">
      <div>
        <span class="hero-eyebrow" data-baddy-text data-i18n="hero_eyebrow">VIBE CART // DROP 01</span>
        <h1 data-baddy-text data-i18n="hero_title">HYPER-DROP // COLLEC&shy;TIVE 2027</h1>
        <p class="hero-sub" data-baddy-text data-i18n="hero_sub">Iridescent technical footwear, cyber-utility layers, and spatial audio gear engineered for the 2027 streetscape.</p>
        <div class="hero-ctas">
          <a href="#/product/vibe-boost-max-neon" class="btn btn-primary btn-live"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg><span data-baddy-text data-i18n="hero_cta_primary">Shop the drop</span></a>
          <div class="hero-countdown" role="timer" aria-label="Drop countdown" data-baddy-widget="hero-countdown">
            <div class="cd-box"><strong id="cd-h">04</strong><span data-i18n="cd_hrs">hrs</span></div>
            <div class="cd-box"><strong id="cd-m">12</strong><span data-i18n="cd_min">min</span></div>
            <div class="cd-box"><strong id="cd-s">35</strong><span data-i18n="cd_sec">sec</span></div>
          </div>
        </div>
      </div>

      <div class="hero-stage" data-baddy-widget="hero-360-viewer">
        <div class="stage-top-badges">
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="badge badge-ar" id="hero-ar-trigger" data-baddy-text data-i18n="badge_live_ar">LIVE AR TRY-ON</button>
            <span class="badge badge-hot" data-baddy-text data-i18n="badge_limited">LIMITED 1/500</span>
          </div>
          <span class="badge badge-360" id="hero-angle-label">360° • 1/4</span>
        </div>
        <div class="stage-img-wrap" id="hero-360-stage" tabindex="0" aria-label="Draggable 360 degree sneaker preview">
          <img id="hero-360-img" src="images/sneaker-neon-front.webp" data-baddy-image="sneaker-neon-front" width="800" height="800" fetchpriority="high" alt="Vibe Boost Max Neon iridescent sneaker front three-quarter view">
          <span class="badge badge-new cube-chip" data-baddy-text data-i18n="new_drop">New drop</span>
        </div>
        <div class="stage-controls">
          <span style="font-size:0.8rem;font-weight:700;color:var(--muted)" data-i18n="drag_360_hint">Drag or tap angles to rotate</span>
          <div class="angle-dots" id="hero-angle-dots">
            <button type="button" class="angle-dot active" data-angle="0">3/4</button>
            <button type="button" class="angle-dot" data-angle="1" data-i18n="angle_side">Side</button>
            <button type="button" class="angle-dot" data-angle="2" data-i18n="angle_heel">Heel</button>
            <button type="button" class="angle-dot" data-angle="3" data-i18n="angle_top">Top</button>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Baddy Section: Trending Row -->
  <section class="container section-block trending-row-section" data-baddy-section="trending-row">
    <div class="section-head">
      <h2 class="row-title" data-baddy-text data-i18n="trending_row">Trending products</h2>
      <a href="#/shop" class="link-more" data-baddy-text data-i18n="view_all_link">View all</a>
    </div>
    <div class="trending-row" id="home-trending-row" data-baddy-widget="trending-row"></div>
  </section>

  <!-- Baddy Section: Trending Products -->
  <section class="container section-block" data-baddy-section="trending-grid">
    <div class="section-head">
      <h2 data-baddy-text data-i18n="trending_heading">Shop the full drop</h2>
      <a href="#/shop" class="btn btn-secondary btn-sm" data-baddy-text data-i18n="shop_full_catalog">Full Catalog</a>
    </div>
    <div class="product-grid" id="home-trending-grid" data-baddy-widget="trending-products"></div>
  </section>

  <!-- Baddy Section: AR Try-On Teaser -->
  <section class="container section-block" data-baddy-section="ar-teaser">
    <div class="ar-teaser">
      <div>
        <span class="badge badge-ar" style="margin-bottom:12px;" data-baddy-text>AR STUDIO // SPATIAL</span>
        <h2 data-baddy-text data-i18n="ar_teaser_title">Test the silhouette in your own space</h2>
        <p data-baddy-text data-i18n="ar_teaser_desc">Place any Hyper-Drop sneaker or tech piece directly into a live room scene. Drag, scale, and inspect proportions before checkout.</p>
        <button type="button" class="btn btn-primary" id="teaser-open-ar" data-baddy-text data-i18n="ar_launch_btn">Launch AR Studio</button>
      </div>
      <div class="ar-teaser-media">
        <img src="images/ar-room-studio.webp" data-baddy-image="ar-room-studio" width="1280" height="720" loading="lazy" alt="Minimalist concrete loft room prepared for augmented reality product placement">
      </div>
    </div>
  </section>

  <!-- Baddy Section: Customer Reviews Marquee -->
  <section class="container section-block" data-baddy-section="reviews-marquee">
    <div class="section-head">
      <h2 data-baddy-text data-i18n="reviews_heading">Verified Collective Reviews</h2>
    </div>
    <div class="marquee-wrap" data-baddy-widget="reviews-marquee">
      <div class="marquee-track" id="reviews-track"></div>
    </div>
  </section>

  <!-- Baddy Section: 15% Off Quiz & Newsletter -->
  <section class="container section-block" data-baddy-section="quiz-and-newsletter">
    <div class="split-2">
      <div class="glass-card panel-box" data-baddy-widget="discount-quiz">
        <span class="badge badge-drop" style="margin-bottom:10px;" data-baddy-text data-i18n="quiz_badge">3-STEP STYLE QUIZ</span>
        <h2 data-baddy-text data-i18n="quiz_title">Unlock 15% Off Drop 01</h2>
        <p style="color:var(--muted);margin-top:8px;" data-baddy-text data-i18n="quiz_sub">Answer three quick questions to reveal your instant promo code VIBE15.</p>
        <div id="home-quiz-body"></div>
      </div>

      <div class="glass-card panel-box" data-baddy-widget="newsletter-form">
        <span class="badge badge-new" style="margin-bottom:10px;" data-baddy-text data-i18n="news_badge">EARLY ACCESS</span>
        <h2 data-baddy-text data-i18n="news_title">Join the Hyper-Drop List</h2>
        <p style="color:var(--muted);margin-top:8px;" data-baddy-text data-i18n="news_sub">Get 24-hour early access to numbered restocks and AR studio releases.</p>
        <form id="newsletter-form" novalidate style="margin-top:18px;" data-lead-slot>
          <label for="newsletter-email" class="field-label" data-i18n="email_label">Email address</label>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <input type="email" id="newsletter-email" class="input-field" style="flex:1;min-width:200px;" placeholder="you@domain.com" required>
            <button type="submit" class="btn btn-primary" data-baddy-text data-i18n="news_btn">Subscribe</button>
          </div>
          <div class="field-err" id="newsletter-err"></div>
        </form>
      </div>
    </div>
  </section>
</main>

<!-- ==================== VIEW: SHOP ==================== -->
<main data-view="shop">
  <!-- Baddy Section: Shop Catalog -->
  <section class="container section-block" data-baddy-section="shop-catalog">
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <a href="#/home" data-i18n="nav_home">Home</a>
      <span aria-hidden="true">/</span>
      <span data-i18n="nav_shop">Shop</span>
    </nav>
    <h1 style="margin-bottom:22px;" data-baddy-text data-i18n="shop_heading">Shop All Drops</h1>

    <div class="shop-layout">
      <aside class="glass-card filter-sidebar" data-baddy-widget="shop-filters">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <h2 style="font-size:1.1rem;" data-i18n="filters_title">Filters</h2>
          <button type="button" class="btn btn-secondary btn-sm" id="reset-filters-btn" data-i18n="reset_filters">Reset</button>
        </div>

        <div class="filter-group">
          <span class="filter-title" data-i18n="filter_category">Category</span>
          <div class="chip-row" id="filter-category-chips"></div>
        </div>

        <div class="filter-group">
          <label for="filter-price-range" class="filter-title"><span data-i18n="filter_max_price">Max Price:</span> $<span id="filter-price-val">250</span></label>
          <input type="range" id="filter-price-range" min="30" max="250" step="5" value="250" style="width:100%;">
        </div>

        <div class="filter-group">
          <span class="filter-title" data-i18n="filter_size">Size</span>
          <div class="chip-row" id="filter-size-chips"></div>
        </div>

        <div class="filter-group">
          <span class="filter-title" data-i18n="filter_colour">Colour</span>
          <div class="chip-row" id="filter-colour-chips"></div>
        </div>

        <div class="filter-group">
          <label style="display:flex;align-items:center;gap:8px;font-weight:600;font-size:0.88rem;cursor:pointer;">
            <input type="checkbox" id="filter-instock-chk">
            <span data-i18n="filter_in_stock">In stock only</span>
          </label>
        </div>
      </aside>

      <div>
        <div class="shop-toolbar">
          <span id="shop-count-label" style="font-weight:700;color:var(--muted);">16 items</span>
          <div style="display:flex;align-items:center;gap:8px;">
            <label for="shop-sort-select" style="font-size:0.86rem;font-weight:700;" data-i18n="sort_label">Sort:</label>
            <select id="shop-sort-select" class="input-field" style="width:auto;padding:8px 12px;">
              <option value="featured" data-i18n="sort_featured">Featured</option>
              <option value="price-asc" data-i18n="sort_price_asc">Price: Low to High</option>
              <option value="price-desc" data-i18n="sort_price_desc">Price: High to Low</option>
              <option value="rating" data-i18n="sort_rating">Top Rated</option>
            </select>
          </div>
        </div>
        <div class="product-grid" id="shop-product-grid" data-baddy-widget="shop-grid"></div>
        <div style="text-align:center;margin-top:26px;">
          <button type="button" class="btn btn-secondary" id="shop-load-more" data-i18n="load_more">Load More</button>
        </div>
      </div>
    </div>
  </section>
</main>

<!-- ==================== VIEW: PRODUCT DETAIL ==================== -->
<main data-view="product">
  <!-- Baddy Section: Product Detail -->
  <section class="container section-block" data-baddy-section="product-detail">
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <a href="#/home" data-i18n="nav_home">Home</a>
      <span aria-hidden="true">/</span>
      <a href="#/shop" data-i18n="nav_shop">Shop</a>
      <span aria-hidden="true">/</span>
      <span id="pdp-breadcrumb-name">VIBE BOOST MAX NEON</span>
    </nav>

    <div class="pdp-grid">
      <div>
        <div class="hero-stage" data-baddy-widget="pdp-360-gallery">
          <div class="stage-top-badges">
            <span class="badge badge-360" id="pdp-angle-badge">360° • 1/4</span>
            <button type="button" class="badge badge-ar" id="pdp-ar-btn" data-i18n="badge_live_ar">LIVE AR TRY-ON</button>
          </div>
          <div class="stage-img-wrap" id="pdp-stage">
            <img id="pdp-main-img" src="images/sneaker-neon-front.webp" data-baddy-image="sneaker-neon-front" width="800" height="800" loading="lazy" alt="Product main view">
          </div>
          <p style="font-size:0.78rem;color:var(--muted);margin:10px 0 0;font-weight:600;" data-i18n="drag_360_hint">Drag or tap angles to rotate</p>
        </div>
        <div class="pdp-thumbs" id="pdp-thumbs"></div>

        <div class="qr-box">
          <svg width="56" height="56" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <rect width="36" height="36" rx="6" fill="#0F1016"/>
            <rect x="4" y="4" width="10" height="10" stroke="#00F0FF" stroke-width="2"/>
            <rect x="7" y="7" width="4" height="4" fill="#00F0FF"/>
            <rect x="22" y="4" width="10" height="10" stroke="#00F0FF" stroke-width="2"/>
            <rect x="25" y="7" width="4" height="4" fill="#00F0FF"/>
            <rect x="4" y="22" width="10" height="10" stroke="#00F0FF" stroke-width="2"/>
            <rect x="7" y="25" width="4" height="4" fill="#00F0FF"/>
            <rect x="18" y="18" width="4" height="4" fill="#FFFFFF"/>
            <rect x="24" y="20" width="4" height="4" fill="#FFFFFF"/>
            <rect x="20" y="26" width="6" height="4" fill="#FFFFFF"/>
          </svg>
          <div>
            <strong style="display:block;font-size:0.9rem;" data-baddy-text data-i18n="qr_ar_title">Scan for Mobile AR</strong>
            <span style="font-size:0.8rem;color:var(--muted);" data-baddy-text data-i18n="qr_ar_sub">Or launch our instant browser AR studio above.</span>
          </div>
        </div>
      </div>

      <div class="glass-card panel-box">
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;" id="pdp-badges"></div>
        <h1 id="pdp-title" style="font-size:clamp(1.7rem,3.4vw,2.6rem);" data-baddy-text>VIBE BOOST MAX NEON</h1>
        <div style="display:flex;align-items:center;gap:12px;margin:10px 0 14px;flex-wrap:wrap;">
          <div class="price-wrap">
            <span class="price-now" id="pdp-price" style="font-size:1.55rem;">$119</span>
            <span class="price-old" id="pdp-old-price">$169</span>
          </div>
          <span class="badge badge-sale" id="pdp-stock-alert">Only 3 left</span>
          <span style="font-size:0.86rem;font-weight:700;color:var(--muted);" id="pdp-rating">4.9 ★ (184)</span>
        </div>

        <p id="pdp-long-desc" style="color:var(--muted);margin-bottom:18px;" data-baddy-text></p>

        <div style="margin-bottom:16px;">
          <span class="filter-title" data-i18n="select_colour">Colour</span>
          <div class="chip-row" id="pdp-colours"></div>
        </div>

        <div style="margin-bottom:18px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <span class="filter-title" style="margin:0;" data-i18n="select_size">Size</span>
            <button type="button" id="open-size-finder-btn" style="font-size:0.8rem;font-weight:700;color:var(--purple);text-decoration:underline;" data-i18n="size_finder_link">3-Step Size Finder</button>
          </div>
          <div class="chip-row" id="pdp-sizes"></div>
        </div>

        <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-bottom:22px;">
          <div class="qty-box">
            <button type="button" class="qty-btn" id="pdp-qty-dec" aria-label="Decrease quantity">-</button>
            <span class="qty-val" id="pdp-qty-val">1</span>
            <button type="button" class="qty-btn" id="pdp-qty-inc" aria-label="Increase quantity">+</button>
          </div>
          <div class="split-cta">
            <button type="button" id="pdp-add-btn" data-i18n="add_to_bag">Add to bag</button>
            <button type="button" id="pdp-buy-btn" data-i18n="one_click">One-click checkout</button>
          </div>
        </div>
        <div class="live-stock" data-baddy-widget="live-stock">
          <div class="live-stock-head"><span class="live-dot" aria-hidden="true"></span><strong data-i18n="live_stock">Live stock status</strong><span id="pdp-stock-text"></span></div>
          <div class="stock-bar"><i id="pdp-stock-bar"></i></div>
        </div>

        <!-- Size Finder Quiz -->
        <div id="pdp-size-finder" style="display:none;padding:16px;border-radius:14px;background:#FFFFFF;border:1px solid var(--line);margin-bottom:18px;" data-baddy-widget="size-finder-quiz"></div>

        <!-- Accordions -->
        <div data-baddy-widget="pdp-accordions">
          <div class="accordion-item open">
            <button type="button" class="accordion-trigger" data-acc-btn>
              <span data-i18n="acc_specs">Specs & Materials</span><span>+</span>
            </button>
            <div class="accordion-panel" data-i18n="acc_specs_body">Breathable iridescent ripstop mesh upper, dual-density nitrogen-infused midsole, translucent TPU heel stabilizer, and high-abrasion neon outsole.</div>
          </div>
          <div class="accordion-item">
            <button type="button" class="accordion-trigger" data-acc-btn>
              <span data-i18n="acc_size">Size & Fit Guide</span><span>+</span>
            </button>
            <div class="accordion-panel" data-i18n="acc_size_body">True to US unisex sizing. Wide feet should go up half a size. Apparel features a relaxed boxy streetwear drape.</div>
          </div>
          <div class="accordion-item">
            <button type="button" class="accordion-trigger" data-acc-btn>
              <span data-i18n="acc_shipping">Shipping & Returns</span><span>+</span>
            </button>
            <div class="accordion-panel" data-i18n="acc_shipping_body">Free express shipping on orders over $150. Dispatched within 24 hours with 30-day unworn returns.</div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Baddy Section: Customer Lookbook -->
  <section class="container section-block" data-baddy-section="customer-lookbook">
    <div class="section-head">
      <h2 class="row-title" data-baddy-text data-i18n="customer_lookbook">Customer lookbook</h2>
      <a href="#/lookbook" class="link-more" data-baddy-text data-i18n="view_all_link">View all</a>
    </div>
    <div class="customer-lookbook" id="pdp-lookbook"></div>
  </section>

  <!-- Baddy Section: Frequently Bought Together -->
  <section class="container section-block" data-baddy-section="fbt-bundle">
    <div class="glass-card panel-box" data-baddy-widget="bundle-builder">
      <div class="section-head">
        <h2 data-baddy-text data-i18n="fbt_title">Frequently Bought Together</h2>
        <button type="button" class="btn btn-primary" id="fbt-add-btn" data-i18n="fbt_add_all">Add Bundle to Cart</button>
      </div>
      <div class="product-grid" id="fbt-grid"></div>
    </div>
  </section>

  <!-- Baddy Section: Related Products -->
  <section class="container section-block" data-baddy-section="related-products">
    <div class="section-head">
      <h2 data-baddy-text data-i18n="related_title">Complete the Look</h2>
    </div>
    <div class="product-grid" id="pdp-related-grid"></div>
  </section>

  <div class="mobile-sticky-atc" id="mobile-sticky-atc">
    <div>
      <strong id="sticky-atc-name" style="display:block;font-size:0.85rem;">VIBE BOOST MAX NEON</strong>
      <span id="sticky-atc-price" style="font-size:0.82rem;color:var(--muted);">$119</span>
    </div>
    <button type="button" class="btn btn-primary btn-sm" id="sticky-atc-btn" data-i18n="add_to_cart">Add to Cart</button>
  </div>
</main>

<!-- ==================== VIEW: LOOKBOOK ==================== -->
<main data-view="lookbook">
  <!-- Baddy Section: Editorial Lookbook -->
  <section class="container section-block" data-baddy-section="lookbook-editorial">
    <h1 style="margin-bottom:12px;" data-baddy-text data-i18n="lookbook_title">The Lookbook & Editorial Drop</h1>
    <p style="color:var(--muted);max-width:62ch;margin-bottom:26px;" data-baddy-text data-i18n="lookbook_intro">Shot across rooftop concrete and neon-lit studios. Tap any hotspot pin on the editorial frames to shop the exact piece.</p>

    <div class="lookbook-grid" id="lookbook-grid" data-baddy-widget="lookbook-hotspots"></div>
  </section>

  <!-- Baddy Section: Typographic Story -->
  <section class="container section-block" data-baddy-section="lookbook-story">
    <div class="story-grid">
      <div>
        <h2 class="row-title" data-baddy-text data-i18n="story_title">Typographic story to products</h2>
        <p style="color:var(--muted);margin:12px 0 18px;" data-baddy-text data-i18n="story_sub">Every frame links to the exact piece: tap a look, see the fabric story, add it to your bag in one move.</p>
        <a href="#/shop" class="btn btn-primary btn-sm" data-baddy-text data-i18n="hero_cta_primary">Shop the drop</a>
      </div>
      <div class="story-products" id="story-products"></div>
    </div>
  </section>

  <!-- Baddy Section: Kinetic Video Block -->
  <section class="container section-block" data-baddy-section="lookbook-kinetic">
    <div class="kinetic-clip" id="kinetic-clip" data-baddy-widget="kinetic-reel">
      <div class="kinetic-reel-bg" aria-hidden="true"></div>
      <div style="position:relative;z-index:2;max-width:56ch;">
        <span class="badge badge-new" style="margin-bottom:10px;" data-baddy-text>COLLECTIVE 2027 // MOTION REEL</span>
        <h2 data-baddy-text data-i18n="kinetic_title">Neon Motion Study 01</h2>
        <p style="color:rgba(255,255,255,0.84);" data-baddy-text data-i18n="kinetic_sub">Kinetic light-reactive fabrics engineered to shift hue under urban LED streetlights.</p>
      </div>
      <button type="button" class="btn btn-primary" id="kinetic-toggle-btn" style="position:relative;z-index:2;" data-i18n="pause_reel">Pause Reel</button>
    </div>
  </section>
</main>

<!-- ==================== VIEW: JOURNAL ==================== -->
<main data-view="journal">
  <!-- Baddy Section: Editorial Journal -->
  <section class="container section-block" data-baddy-section="journal-articles">
    <h1 style="margin-bottom:12px;" data-baddy-text data-i18n="journal_title">Collective Journal</h1>
    <p style="color:var(--muted);max-width:60ch;margin-bottom:26px;" data-baddy-text data-i18n="journal_sub">Design notes, material experiments, and spatial commerce dispatches from our 2027 lab.</p>
    <div class="journal-grid" id="journal-grid"></div>
  </section>
</main>

<!-- ==================== VIEW: CHECKOUT ==================== -->
<main data-view="checkout">
  <!-- Baddy Section: Checkout Flow -->
  <section class="container section-block" data-baddy-section="checkout-flow">
    <h1 style="margin-bottom:22px;" data-baddy-text data-i18n="checkout_title">Smart cart &amp; instant checkout</h1>
    <div id="checkout-container"></div>
  </section>
</main>

<!-- ==================== VIEW: ACCOUNT ==================== -->
<main data-view="account">
  <!-- Baddy Section: Customer Account -->
  <section class="container section-block" data-baddy-section="account-hub">
    <h1 style="margin-bottom:22px;" data-baddy-text data-i18n="account_title">Collective Member Hub</h1>
    <div id="account-container"></div>
  </section>
</main>

<!-- Footer -->
<!-- Baddy Section: Site Footer -->
<footer class="site-footer" data-baddy-section="site-footer">
  <div class="container footer-grid">
    <div>
      <div class="brand-logo" style="margin-bottom:10px;" data-baddy-text>VIBE <span class="brand-slash">/</span> CART</div>
      <p style="color:var(--muted);font-size:0.88rem;" data-baddy-text data-i18n="footer_tagline">Hyper-Drop Collective 2027. Independent spatial streetwear & tech studio.</p>
    </div>
    <div>
      <h3 style="margin-bottom:10px;" data-baddy-text data-i18n="footer_explore">Explore</h3>
      <div style="display:flex;flex-direction:column;gap:6px;font-size:0.9rem;color:var(--muted);">
        <a href="#/shop" data-i18n="nav_shop">Shop</a>
        <a href="#/lookbook" data-i18n="nav_lookbook">Lookbook</a>
        <a href="#/journal" data-i18n="nav_journal">Journal</a>
        <a href="#/account" data-i18n="nav_account">Account</a>
      </div>
    </div>
    <div>
      <h3 style="margin-bottom:10px;" data-baddy-text data-i18n="footer_perks">Member Perks</h3>
      <p style="color:var(--muted);font-size:0.88rem;" data-baddy-text data-i18n="footer_perks_desc">Use codes VIBE15 (15% off), NEON10 ($10 off), or FREESHIP at checkout.</p>
    </div>
  </div>
</footer>

<!-- Cart Drawer -->
<div class="drawer-backdrop" id="cart-backdrop" role="dialog" aria-modal="true" aria-labelledby="cart-drawer-title">
  <div class="cart-drawer" data-baddy-widget="cart-drawer">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
      <h2 id="cart-drawer-title" style="font-size:1.3rem;" data-i18n="cart_title">Your Cart</h2>
      <button type="button" class="icon-btn" id="cart-close-btn" aria-label="Close cart">✕</button>
    </div>

    <div style="background:#F7F8FC;padding:12px;border-radius:12px;margin-bottom:14px;">
      <div id="free-ship-text" style="font-size:0.84rem;font-weight:700;"></div>
      <div class="progress-track"><div class="progress-fill" id="free-ship-bar" style="width:0%;"></div></div>
    </div>

    <div id="cart-items-list" style="flex:1;"></div>

    <div style="border-top:1px solid var(--line);padding-top:14px;margin-top:14px;">
      <form id="cart-promo-form" style="display:flex;gap:8px;margin-bottom:12px;">
        <label for="cart-promo-input" class="sr-only" data-i18n="promo_placeholder">Promo code</label>
        <input type="text" id="cart-promo-input" class="input-field" placeholder="VIBE15 / NEON10 / FREESHIP">
        <button type="submit" class="btn btn-dark btn-sm" data-i18n="apply_btn">Apply</button>
      </form>
      <div id="cart-totals" style="font-size:0.92rem;display:flex;flex-direction:column;gap:5px;margin-bottom:14px;"></div>
      <button type="button" class="btn btn-primary" id="cart-checkout-btn" style="width:100%;" data-i18n="proceed_checkout">Proceed to Checkout</button>
    </div>
  </div>
</div>

<!-- AR Studio Modal -->
<div class="modal-backdrop" id="ar-modal" role="dialog" aria-modal="true" aria-labelledby="ar-modal-title">
  <div class="modal-card" data-baddy-widget="ar-try-on-modal">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
      <h2 id="ar-modal-title" style="font-size:1.3rem;" data-i18n="ar_modal_title">AR Spatial Try-On Studio</h2>
      <button type="button" class="icon-btn" id="ar-close-btn" aria-label="Close AR modal">✕</button>
    </div>
    <p style="font-size:0.86rem;color:var(--muted);margin:6px 0;" data-i18n="ar_modal_hint">Drag the item to position it in the room and adjust scale below.</p>
    <div class="ar-canvas" id="ar-canvas">
      <img src="images/ar-room-studio.webp" data-baddy-image="ar-room-studio" width="1280" height="720" loading="lazy" class="ar-bg" alt="Studio room background for AR preview">
      <img src="images/sneaker-neon-front.webp" id="ar-overlay-img" class="ar-item" width="400" height="400" loading="lazy" alt="AR product preview">
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between;">
      <label style="display:flex;align-items:center;gap:8px;font-size:0.85rem;font-weight:700;">
        <span data-i18n="ar_scale">Scale</span>
        <input type="range" id="ar-scale-slider" min="90" max="320" value="190">
      </label>
      <div style="display:flex;gap:8px;">
        <button type="button" class="btn btn-secondary btn-sm" id="ar-flip-btn" data-i18n="ar_flip">Flip</button>
        <button type="button" class="btn btn-primary btn-sm" id="ar-snap-btn" data-i18n="ar_snap">Save Snapshot</button>
      </div>
    </div>
  </div>
</div>

<!-- Quick-Shop / Journal Reader Modal -->
<div class="modal-backdrop" id="info-modal" role="dialog" aria-modal="true" aria-labelledby="info-modal-title">
  <div class="modal-card">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
      <h2 id="info-modal-title" style="font-size:1.3rem;">Details</h2>
      <button type="button" class="icon-btn" id="info-modal-close" aria-label="Close modal">✕</button>
    </div>
    <div id="info-modal-body"></div>
  </div>
</div>

<!-- Mobile Bottom Navigation -->
<nav class="mobile-nav" aria-label="Mobile navigation" data-baddy-widget="mobile-bottom-nav">
  <a href="#/home" class="mobile-nav-btn" data-mnav="home">
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
    <span data-i18n="nav_home">Home</span>
  </a>
  <a href="#/shop" class="mobile-nav-btn" data-mnav="shop">
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>
    <span data-i18n="nav_shop">Shop</span>
  </a>
  <a href="#/lookbook" class="mobile-nav-btn" data-mnav="lookbook">
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>
    <span data-i18n="nav_lookbook">Lookbook</span>
  </a>
  <button type="button" class="mobile-nav-btn" id="mobile-cart-btn">
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/></svg>
    <span data-i18n="nav_cart">Cart</span>
  </button>
  <a href="#/account" class="mobile-nav-btn" data-mnav="account">
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
    <span data-i18n="nav_account">Account</span>
  </a>
</nav>

<div class="toast-stack" id="toast-stack" aria-live="polite"></div>

<script>
(() => {
  'use strict';

  const I18N = {
    en: {
      ticker_prefix: 'LIMITED DROP 2027 • ENDS IN',
      angle_side: 'Side',
      angle_heel: 'Heel',
      ticker_promo: 'FREE SHIPPING $150+ • CODE: VIBE15',
      ticker_edition: 'DROP 01 // 500 PAIRS WORLDWIDE',
      nav_home: 'Home',
      sign_up: 'Sign Up',
      cd_hrs: 'hrs',
      cd_min: 'min',
      cd_sec: 'sec',
      new_drop: 'New drop',
      trending_row: 'Trending products',
      view_all_link: 'View all',
      tile_video: 'Category video',
      tile_video_sub: 'Drop 01 motion reel',
      tile_cats: 'Dynamic categories',
      tile_cats_sub: 'Sneakers, apparel, tech',
      add_to_bag: 'Add to bag',
      one_click: 'One-click checkout',
      live_stock: 'Live stock status',
      customer_lookbook: 'Customer lookbook',
      motion_reel: 'Motion reel',
      angle_top: 'Top',
      shop_looks: 'Shop all looks →',
      shop_looks_sub: 'Every piece from the editorial, in one catalogue.',
      story_title: 'Typographic story to products',
      story_sub: 'Every frame links to the exact piece: tap a look, see the fabric story, add it to your bag in one move.',
      nav_shop: 'Shop',
      nav_catalog: 'Catalog',
      nav_lookbook: 'Lookbook',
      nav_journal: 'Journal',
      nav_ar: 'AR Studio',
      nav_cart: 'Cart',
      nav_account: 'Account',
      search_placeholder: 'Search sneakers, hoodies, shades, tech...',
      search_btn: 'Search',
      hero_eyebrow: 'VIBE CART // DROP 01',
      hero_title: 'HYPER-DROP // COLLEC\\u00ADTIVE 2027',
      hero_sub: 'Iridescent technical footwear, cyber-utility layers, and spatial audio gear engineered for the 2027 streetscape.',
      hero_cta_primary: 'Shop the drop',
      hero_cta_secondary: 'Explore collection',
      stat_pairs: 'Numbered Pairs',
      stat_ar: 'Live Spatial View',
      stat_rating: '1,240+ Reviews',
      badge_live_ar: 'LIVE AR TRY-ON',
      badge_limited: 'LIMITED 1/500',
      drag_360_hint: 'Drag or tap angles to rotate',
      cat_heading: 'Browse by Category',
      view_all: 'View All',
      cat_all: 'All Drops (16)',
      cat_sneakers: 'Sneakers (4)',
      cat_apparel: 'Apparel (5)',
      cat_accessories: 'Accessories (4)',
      cat_tech: 'Tech Gear (3)',
      trending_heading: 'Shop the full drop',
      shop_full_catalog: 'Full Catalog',
      ar_teaser_title: 'Test the silhouette in your own space',
      ar_teaser_desc: 'Place any Hyper-Drop sneaker or tech piece directly into a live room scene. Drag, scale, and inspect proportions before checkout.',
      ar_launch_btn: 'Launch AR Studio',
      reviews_heading: 'Verified Collective Reviews',
      quiz_badge: '3-STEP STYLE QUIZ',
      quiz_title: 'Unlock 15% Off Drop 01',
      quiz_sub: 'Answer three quick questions to reveal your instant promo code VIBE15.',
      news_badge: 'EARLY ACCESS',
      news_title: 'Join the Hyper-Drop List',
      news_sub: 'Get 24-hour early access to numbered restocks and AR studio releases.',
      email_label: 'Email address',
      news_btn: 'Subscribe',
      shop_heading: 'Shop All Drops',
      filters_title: 'Filters',
      reset_filters: 'Reset',
      filter_category: 'Category',
      filter_max_price: 'Max Price:',
      filter_size: 'Size',
      filter_colour: 'Colour',
      filter_in_stock: 'In stock only',
      sort_label: 'Sort:',
      sort_featured: 'Featured',
      sort_price_asc: 'Price: Low to High',
      sort_price_desc: 'Price: High to Low',
      sort_rating: 'Top Rated',
      load_more: 'Load More',
      qr_ar_title: 'Scan for Mobile AR',
      qr_ar_sub: 'Or launch our instant browser AR studio above.',
      select_colour: 'Colour',
      select_size: 'Size',
      size_finder_link: '3-Step Size Finder',
      add_to_cart: 'Add to Cart',
      buy_now: 'Buy Now',
      acc_specs: 'Specs & Materials',
      acc_specs_body: 'Breathable iridescent ripstop mesh upper, dual-density nitrogen-infused midsole, translucent TPU heel stabilizer, and high-abrasion neon outsole.',
      acc_size: 'Size & Fit Guide',
      acc_size_body: 'True to US unisex sizing. Wide feet should go up half a size. Apparel features a relaxed boxy streetwear drape.',
      acc_shipping: 'Shipping & Returns',
      acc_shipping_body: 'Free express shipping on orders over $150. Dispatched within 24 hours with 30-day unworn returns.',
      fbt_title: 'Frequently Bought Together',
      fbt_add_all: 'Add Bundle to Cart',
      related_title: 'Complete the Look',
      lookbook_title: 'The Lookbook & Editorial Drop',
      lookbook_intro: 'Shot across rooftop concrete and neon-lit studios. Tap any hotspot pin on the editorial frames to shop the exact piece.',
      kinetic_title: 'Neon Motion Study 01',
      kinetic_sub: 'Kinetic light-reactive fabrics engineered to shift hue under urban LED streetlights.',
      pause_reel: 'Pause Reel',
      play_reel: 'Play Reel',
      journal_title: 'Collective Journal',
      journal_sub: 'Design notes, material experiments, and spatial commerce dispatches from our 2027 lab.',
      checkout_title: 'Smart cart & instant checkout',
      account_title: 'Collective Member Hub',
      footer_tagline: 'Hyper-Drop Collective 2027. Independent spatial streetwear & tech studio.',
      footer_explore: 'Explore',
      footer_perks: 'Member Perks',
      footer_perks_desc: 'Use codes VIBE15 (15% off), NEON10 ($10 off), or FREESHIP at checkout.',
      cart_title: 'Your Cart',
      promo_placeholder: 'Promo code',
      apply_btn: 'Apply',
      proceed_checkout: 'Proceed to Checkout',
      ar_modal_title: 'AR Spatial Try-On Studio',
      ar_modal_hint: 'Drag the item to position it in the room and adjust scale below.',
      ar_scale: 'Scale',
      ar_flip: 'Flip',
      ar_snap: 'Save Snapshot'
    },
    ru: {
      ticker_prefix: 'ЛИМИТИРОВАННЫЙ ДРОП 2027 • ДО КОНЦА',
      angle_side: 'Сбоку',
      angle_heel: 'Пятка',
      ticker_promo: 'БЕСПЛАТНАЯ ДОСТАВКА ОТ $150 • ПРОМОКОД: VIBE15',
      ticker_edition: 'DROP 01 // 500 ПАР ПО ВСЕМУ МИРУ',
      nav_home: 'Главная',
      sign_up: 'Войти',
      cd_hrs: 'ч',
      cd_min: 'мин',
      cd_sec: 'сек',
      new_drop: 'Новинка',
      trending_row: 'В тренде',
      view_all_link: 'Смотреть все',
      tile_video: 'Видео коллекции',
      tile_video_sub: 'Ролик Drop 01',
      tile_cats: 'Все категории',
      tile_cats_sub: 'Кроссовки, одежда, гаджеты',
      add_to_bag: 'В корзину',
      one_click: 'Купить в один клик',
      live_stock: 'Наличие онлайн',
      customer_lookbook: 'Образы покупателей',
      motion_reel: 'Видеоролик',
      angle_top: 'Сверху',
      shop_looks: 'Все образы →',
      shop_looks_sub: 'Все вещи из съёмки — в одном каталоге.',
      story_title: 'От истории к товару',
      story_sub: 'Каждый кадр ведёт к конкретной вещи: выберите образ, узнайте о материалах и добавьте в корзину одним касанием.',
      nav_shop: 'Магазин',
      nav_catalog: 'Каталог',
      nav_lookbook: 'Лукбук',
      nav_journal: 'Журнал',
      nav_ar: 'AR-студия',
      nav_cart: 'Корзина',
      nav_account: 'Профиль',
      search_placeholder: 'Поиск кроссовок, худи, очков, гаджетов...',
      search_btn: 'Найти',
      hero_eyebrow: 'VIBE CART // DROP 01',
      hero_title: 'HYPER-DROP // COLLEC\\u00ADTIVE 2027',
      hero_sub: 'Переливающиеся технологичные кроссовки, кибер-стритвир и аудио-гаджеты нового поколения.',
      hero_cta_primary: 'Смотреть дроп',
      hero_cta_secondary: 'Весь каталог',
      stat_pairs: 'Номерных пар',
      stat_ar: 'Живой 3D и AR',
      stat_rating: '1 240+ отзывов',
      badge_live_ar: 'AR ПРИМЕРКА',
      badge_limited: 'ЛИМИТ 1/500',
      drag_360_hint: 'Потяните или выберите ракурс',
      cat_heading: 'Категории дропа',
      view_all: 'Все товары',
      cat_all: 'Весь дроп (16)',
      cat_sneakers: 'Кроссовки (4)',
      cat_apparel: 'Одежда (5)',
      cat_accessories: 'Аксессуары (4)',
      cat_tech: 'Техника (3)',
      trending_heading: 'Весь дроп',
      shop_full_catalog: 'Открыть каталог',
      ar_teaser_title: 'Примерьте силуэт в своём интерьере',
      ar_teaser_desc: 'Разместите любую модель кроссовок или гаджет в пространстве комнаты, измените масштаб и оцените детали до покупки.',
      ar_launch_btn: 'Открыть AR-студию',
      reviews_heading: 'Отзывы участников Collective',
      quiz_badge: 'КВИЗ • 3 ШАГА',
      quiz_title: 'Скидка 15% на Drop 01',
      quiz_sub: 'Ответьте на три вопроса и получите мгновенный промокод VIBE15.',
      news_badge: 'РАННИЙ ДОСТУП',
      news_title: 'Подписка на Hyper-Drop',
      news_sub: 'Получайте доступ к закрытым релизам и номерным парам на 24 часа раньше остальных.',
      email_label: 'Электронная почта',
      news_btn: 'Подписаться',
      shop_heading: 'Каталог дропа',
      filters_title: 'Фильтры',
      reset_filters: 'Сбросить',
      filter_category: 'Категория',
      filter_max_price: 'Макс. цена:',
      filter_size: 'Размер',
      filter_colour: 'Цвет',
      filter_in_stock: 'Только в наличии',
      sort_label: 'Сортировка:',
      sort_featured: 'Популярные',
      sort_price_asc: 'Сначала дешевле',
      sort_price_desc: 'Сначала дороже',
      sort_rating: 'По рейтингу',
      load_more: 'Показать ещё',
      qr_ar_title: 'Сканируйте для AR',
      qr_ar_sub: 'Или откройте браузерную AR-студию кнопкой выше.',
      select_colour: 'Цвет',
      select_size: 'Размер',
      size_finder_link: 'Подбор размера (3 шага)',
      add_to_cart: 'В корзину',
      buy_now: 'Купить сейчас',
      acc_specs: 'Характеристики и материалы',
      acc_specs_body: 'Дышащий переливающийся рипстоп, двухслойная подошва с азотной амортизацией, полупрозрачный фиксатор пятки из TPU и износостойкий неон-протектор.',
      acc_size: 'Размерная сетка',
      acc_size_body: 'Размер в размер по шкале US. Для широкой стопы рекомендуем брать на полразмера больше. Одежда имеет свободный бокси-крой.',
      acc_shipping: 'Доставка и возврат',
      acc_shipping_body: 'Бесплатная экспресс-доставка при заказе от $150. Отправка за 24 часа, возврат неношеных вещей в течение 30 дней.',
      fbt_title: 'С этим часто покупают',
      fbt_add_all: 'Добавить комплект',
      related_title: 'Дополните образ',
      lookbook_title: 'Лукбук и эдиториал',
      lookbook_intro: 'Съёмка в бетонных лофтах и неоновых студиях. Нажмите на точку на фото, чтобы сразу перейти к товару.',
      kinetic_title: 'Неоновое движение 01',
      kinetic_sub: 'Светореактивные ткани, меняющие оттенок под уличным LED-освещением.',
      pause_reel: 'Пауза',
      play_reel: 'Воспроизвести',
      journal_title: 'Журнал Collective',
      journal_sub: 'Заметки о дизайне, экспериментах с материалами и пространственном ритейле 2027 года.',
      checkout_title: 'Умная корзина и быстрая оплата',
      account_title: 'Личный кабинет Collective',
      footer_tagline: 'Hyper-Drop Collective 2027. Независимая студия уличной моды и технологий.',
      footer_explore: 'Разделы',
      footer_perks: 'Бонусы клуба',
      footer_perks_desc: 'Промокоды: VIBE15 (скидка 15%), NEON10 (-$10) и FREESHIP.',
      cart_title: 'Корзина',
      promo_placeholder: 'Промокод',
      apply_btn: 'Применить',
      proceed_checkout: 'Перейти к оплате',
      ar_modal_title: 'AR-студия примерки',
      ar_modal_hint: 'Перетаскивайте модель по комнате и настраивайте масштаб.',
      ar_scale: 'Масштаб',
      ar_flip: 'Отразить',
      ar_snap: 'Сохранить кадр'
    }
  };

  const PRODUCTS = [
    {
      id: 'vibe-boost-max-neon',
      name: 'VIBE BOOST MAX NEON',
      category: 'sneakers',
      price: 119,
      oldPrice: 169,
      colours: ['#00F0FF', '#FF2A6D', '#FFC700'],
      sizes: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11'],
      soldOutSizes: ['US 11'],
      stock: 3,
      rating: 4.9,
      reviews: 184,
      badges: ['HOT', '360°', 'AR'],
      images: [
        'images/sneaker-neon-front.webp',
        'images/sneaker-neon-side.webp',
        'images/sneaker-neon-back.webp',
        'images/sneaker-neon-top.webp'
      ],
      short: {
        en: 'Iridescent air-sole runner with translucent TPU cage.',
        ru: 'Переливающиеся кроссовки с воздушной подошвой и TPU-каркасом.'
      },
      long: {
        en: 'Our flagship Drop 01 silhouette pairs pastel-iridescent ripstop mesh with a full-length translucent neon air unit. Numbered 1 to 500.',
        ru: 'Флагманский силуэт Drop 01 сочетает пастельный переливающийся рипстоп с полноразмерной неоновой воздушной капсулой. Тираж 500 пар.'
      }
    },
    {
      id: 'aero-pulse-runner',
      name: 'AERO PULSE RUNNER',
      category: 'sneakers',
      price: 135,
      oldPrice: 165,
      colours: ['#00F0FF', '#7000FF', '#FF5A1F'],
      sizes: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11'],
      soldOutSizes: ['US 7'],
      stock: 7,
      rating: 4.8,
      reviews: 96,
      badges: ['NEW', 'SALE'],
      images: ['images/sneaker-aero-pulse.webp'],
      short: { en: 'Mint-cyan kinetic trainer with sculpted purple heel.', ru: 'Мятно-лазурные кроссовки со скульптурной фиолетовой пяткой.' },
      long: { en: 'Engineered for high-tempo city miles with breathable mono-mesh and ultra-lightweight EVA rebound foam.', ru: 'Созданы для динамичного городского ритма: дышащая сетка и сверхлёгкая упругая пена.' }
    },
    {
      id: 'terra-trail-v2',
      name: 'TERRA TRAIL V2',
      category: 'sneakers',
      price: 148,
      oldPrice: null,
      colours: ['#D6D2C4', '#FF5A1F', '#39FF14'],
      sizes: ['US 8', 'US 9', 'US 10', 'US 11'],
      soldOutSizes: ['US 10'],
      stock: 11,
      rating: 4.7,
      reviews: 64,
      badges: ['LIMITED DROP'],
      images: ['images/sneaker-terra-trail.webp'],
      short: { en: 'Chunky all-terrain sneaker with neon orange lug sole.', ru: 'Массивные трейл-кроссовки с ярко-оранжевым протектором.' },
      long: { en: 'Reinforced suede overlays and quick-lace bungee system built for concrete and off-grid trails alike.', ru: 'Усиленные замшевые накладки и быстрая шнуровка для города и пересечённой местности.' }
    },
    {
      id: 'prism-cloud-low',
      name: 'PRISM CLOUD LOW',
      category: 'sneakers',
      price: 129,
      oldPrice: null,
      colours: ['#FFFFFF', '#FF2A6D', '#00F0FF'],
      sizes: ['US 7', 'US 8', 'US 9', 'US 10'],
      soldOutSizes: ['US 9'],
      stock: 5,
      rating: 4.8,
      reviews: 52,
      badges: ['NEW'],
      images: ['images/sneaker-prism-cloud.webp'],
      short: { en: 'Minimalist pearl-white court silhouette with prism heel.', ru: 'Минималистичные белые кеды с призматической пяткой.' },
      long: { en: 'Clean tumbled leather upper contrasted by a dichroic heel tab that shifts from cyan to magenta.', ru: 'Зернистая кожа в сочетании с дихроичным задником, меняющим цвет с бирюзового на розовый.' }
    },
    {
      id: 'neon-aurora-crewneck',
      name: 'NEON AURORA CREWNECK',
      category: 'apparel',
      price: 89,
      oldPrice: 115,
      colours: ['#FF5A1F', '#FF2A6D', '#FFC700'],
      sizes: ['S', 'M', 'L', 'XL'],
      soldOutSizes: ['XL'],
      stock: 4,
      rating: 4.9,
      reviews: 142,
      badges: ['HOT', 'SALE'],
      images: ['images/apparel-aurora-crewneck.webp'],
      short: { en: 'Heavyweight 480gsm tie-dye solar fleece sweatshirt.', ru: 'Тяжёлый свитшот 480 г/м² в технике неонового тай-дай.' },
      long: { en: 'Garment-dyed organic French terry with dropped shoulders and custom pastel-sunset wash.', ru: 'Органический футер с эффектом ручного окрашивания и свободным кроем со спущенным плечом.' }
    },
    {
      id: 'hyper-graphic-tee',
      name: 'HYPER GRAPHIC TEE',
      category: 'apparel',
      price: 49,
      oldPrice: null,
      colours: ['#0F1016', '#39FF14'],
      sizes: ['S', 'M', 'L', 'XL'],
      soldOutSizes: ['S'],
      stock: 18,
      rating: 4.8,
      reviews: 110,
      badges: ['NEW'],
      images: ['images/apparel-hyper-tee.webp'],
      short: { en: 'Boxy 280gsm jet-black tee with reflective chest print.', ru: 'Плотная чёрная футболка оверсайз со светоотражающим принтом.' },
      long: { en: 'Combed ring-spun cotton cut in a modern boxy block with high-build neon chest typography.', ru: 'Гребенной хлопок 280 г/м² свободного силуэта с объёмным неоновым принтом.' }
    },
    {
      id: 'tech-cargo-trackpants',
      name: 'TECH CARGO TRACKPANTS',
      category: 'apparel',
      price: 95,
      oldPrice: null,
      colours: ['#0F1016', '#FF5A1F', '#FFC700'],
      sizes: ['S', 'M', 'L', 'XL'],
      soldOutSizes: ['L'],
      stock: 6,
      rating: 4.7,
      reviews: 73,
      badges: ['HOT'],
      images: ['images/apparel-tech-cargo.webp'],
      short: { en: 'Water-repellent nylon trackpants with neon piping.', ru: 'Влагостойкие нейлоновые брюки с неоновым кантом.' },
      long: { en: 'Articulated knee pleats, concealed zip cargo pockets, and adjustable ankle toggles.', ru: 'Анатомический крой коленей, скрытые карманы на молнии и утяжки по низу штанин.' }
    },
    {
      id: 'indigo-drop-denim',
      name: 'INDIGO DROP DENIM JACKET',
      category: 'apparel',
      price: 159,
      oldPrice: 195,
      colours: ['#4B6FA5', '#0F1016'],
      sizes: ['S', 'M', 'L', 'XL'],
      soldOutSizes: ['S'],
      stock: 2,
      rating: 4.9,
      reviews: 47,
      badges: ['SALE', 'LIMITED DROP'],
      images: ['images/apparel-denim-jacket.webp'],
      short: { en: '14oz washed indigo trucker jacket with distressed seams.', ru: 'Джинсовая куртка 14 унций с винтажной варкой и потёртостями.' },
      long: { en: 'Cropped boxy denim silhouette finished with brushed matte hardware and reinforced double-needle stitching.', ru: 'Укороченная джинсовая куртка с матовой фурнитурой и усиленной двойной строчкой.' }
    },
    {
      id: 'cyber-mesh-hoodie',
      name: 'CYBER MESH HOODIE',
      category: 'apparel',
      price: 112,
      oldPrice: null,
      colours: ['#7000FF', '#00F0FF'],
      sizes: ['S', 'M', 'L', 'XL'],
      soldOutSizes: ['XL'],
      stock: 9,
      rating: 4.8,
      reviews: 58,
      badges: ['NEW'],
      images: ['images/apparel-cyber-hoodie.webp'],
      short: { en: 'Layered ultraviolet tech hoodie with 3D spacer mesh.', ru: 'Ультрафиолетовое худи со вставками из объёмной 3D-сетки.' },
      long: { en: 'Double-layered hood and thumbhole cuffs built for transitional weather layering.', ru: 'Двойной капюшон и манжеты с прорезями для большого пальца для многослойных образов.' }
    },
    {
      id: 'cyber-visor-shades',
      name: 'CYBER VISOR SHADES',
      category: 'accessories',
      price: 68,
      oldPrice: null,
      colours: ['#0F1016', '#FF5A1F', '#7000FF'],
      sizes: ['ONE SIZE'],
      soldOutSizes: [],
      stock: 14,
      rating: 4.9,
      reviews: 129,
      badges: ['HOT', 'AR'],
      images: ['images/acc-cyber-shades.webp'],
      short: { en: 'Wraparound gradient flame-lens shield sunglasses.', ru: 'Обтекаемые очки-маска с градиентными оранжево-фиолетовыми линзами.' },
      long: { en: 'Featherweight TR90 matte black frame with UV400 polarized sunset-gradient polycarbonate shield.', ru: 'Ультралёгкая матовая оправа TR90 и поляризованная линза с защитой UV400.' }
    },
    {
      id: 'chrome-crossbody-sling',
      name: 'CHROME CROSSBODY SLING',
      category: 'accessories',
      price: 79,
      oldPrice: 95,
      colours: ['#C7CBD6', '#0F1016'],
      sizes: ['ONE SIZE'],
      soldOutSizes: [],
      stock: 8,
      rating: 4.8,
      reviews: 61,
      badges: ['SALE'],
      images: ['images/acc-chrome-sling.webp'],
      short: { en: 'Metallic ripstop crossbody bag with magnetic buckle.', ru: 'Металлизированная сумка через плечо с магнитной пряжкой.' },
      long: { en: '3.5L weather-sealed compartment with quick-release fidlock strap and padded tech sleeve.', ru: 'Влагозащищённое отделение на 3.5 л с быстросъёмной застёжкой и карманом для гаджетов.' }
    },
    {
      id: 'neon-ribbed-beanie',
      name: 'NEON RIBBED BEANIE',
      category: 'accessories',
      price: 34,
      oldPrice: null,
      colours: ['#FF5A1F', '#39FF14'],
      sizes: ['ONE SIZE'],
      soldOutSizes: [],
      stock: 22,
      rating: 4.7,
      reviews: 88,
      badges: ['NEW'],
      images: ['images/acc-neon-beanie.webp'],
      short: { en: 'Fisherman-cuff merino blend beanie in hyper orange.', ru: 'Короткая шапка-бини в рубчик из смесовой мериносовой шерсти.' },
      long: { en: 'Soft non-itch ribbed knit engineered to hold its structured cuff shape all season.', ru: 'Мягкая вязка из мериноса, сохраняющая форму отворота весь сезон.' }
    },
    {
      id: 'hologram-utility-cap',
      name: 'HOLOGRAM UTILITY CAP',
      category: 'accessories',
      price: 42,
      oldPrice: null,
      colours: ['#00F0FF', '#FF2A6D'],
      sizes: ['ONE SIZE'],
      soldOutSizes: [],
      stock: 15,
      rating: 4.6,
      reviews: 39,
      badges: ['LIMITED DROP'],
      images: ['images/acc-holo-cap.webp'],
      short: { en: '5-panel iridescent nylon cap with bungee cinch.', ru: 'Пятипанельная переливающаяся кепка с утяжкой на затылке.' },
      long: { en: 'Ultralight packable crown with laser-perforated side vents for airflow.', ru: 'Лёгкий складной верх с лазерной перфорацией по бокам для вентиляции.' }
    },
    {
      id: 'pulse-over-ear-anc',
      name: 'PULSE ANC HEADPHONES',
      category: 'tech',
      price: 229,
      oldPrice: 269,
      colours: ['#FFFFFF', '#00F0FF', '#0F1016'],
      sizes: ['ONE SIZE'],
      soldOutSizes: [],
      stock: 5,
      rating: 4.9,
      reviews: 105,
      badges: ['HOT', 'SALE'],
      images: ['images/tech-anc-headphones.webp'],
      short: { en: 'Spatial-audio wireless headphones with neon ring LEDs.', ru: 'Беспроводные наушники с пространственным звуком и неон-подсветкой.' },
      long: { en: '45-hour battery life, adaptive -42dB noise cancellation, and memory-foam acoustic cushions.', ru: 'До 45 часов автономности, адаптивное шумоподавление -42 дБ и амбушюры с эффектом памяти.' }
    },
    {
      id: 'chrono-oled-watch',
      name: 'CHRONO OLED SMARTWATCH',
      category: 'tech',
      price: 189,
      oldPrice: null,
      colours: ['#0F1016', '#FF5A1F'],
      sizes: ['ONE SIZE'],
      soldOutSizes: [],
      stock: 6,
      rating: 4.8,
      reviews: 77,
      badges: ['NEW'],
      images: ['images/tech-smartwatch.webp'],
      short: { en: 'Curved sapphire OLED timepiece with fluoroelastomer band.', ru: 'Смарт-часы с изогнутым OLED-экраном и фторэластомерным ремешком.' },
      long: { en: '5ATM waterproof titanium bezel with 10-day battery and custom Hyper-Drop watch faces.', ru: 'Титановый корпус с защитой 5ATM, 10 дней работы и фирменные циферблаты.' }
    },
    {
      id: 'flux-mag-pad',
      name: 'FLUX TRI-COIL CHARGING PAD',
      category: 'tech',
      price: 59,
      oldPrice: null,
      colours: ['#FFFFFF', '#7000FF'],
      sizes: ['ONE SIZE'],
      soldOutSizes: [],
      stock: 0,
      rating: 4.7,
      reviews: 44,
      badges: ['NEW'],
      images: ['images/tech-charging-pad.webp'],
      short: { en: 'Frosted acrylic 15W wireless desk charger with RGB halo.', ru: 'Матовая акриловая зарядная станция 15 Вт с неоновым ореолом.' },
      long: { en: 'Anodized aluminum base topped with frosted tempered glass for fast multi-device charging.', ru: 'Анодированная база и матовое закалённое стекло для быстрой беспроводной зарядки.' }
    }
  ];

  const LOOKBOOK_ITEMS = [
    { img: 'images/lookbook-1.webp', file: 'lookbook-1', productId: 'neon-aurora-crewneck', x: '52%', y: '56%', caption: { en: 'Drop 01 // Solar Fleece & Beanie', ru: 'Drop 01 // Неоновый флис и бини' } },
    { img: 'images/lookbook-2.webp', file: 'lookbook-2', productId: 'cyber-visor-shades', x: '48%', y: '34%', caption: { en: 'Drop 01 // Cyber Visor Optics', ru: 'Drop 01 // Кибер-оптика' } },
    { img: 'images/lookbook-3.webp', file: 'lookbook-3', productId: 'pulse-over-ear-anc', x: '50%', y: '44%', caption: { en: 'Studio // Ultraviolet Spatial', ru: 'Студия // Ультрафиолет' } },
    { img: 'images/lookbook-4.webp', file: 'lookbook-4', productId: 'hologram-utility-cap', x: '52%', y: '22%', caption: { en: 'Street // Hologram Utility', ru: 'Улица // Голографик' } },
    { img: 'images/lookbook-5.webp', file: 'lookbook-5', productId: 'cyber-mesh-hoodie', x: '50%', y: '52%', caption: { en: 'Layering // Hyper Orange & Tech', ru: 'Слои // Гипер-оранж' } }
  ];

  const JOURNAL_POSTS = [
    {
      id: 'j1',
      img: 'images/journal-1.webp',
      file: 'journal-1',
      date: '2026-12-08',
      title: { en: 'Engineering the Iridescent Ripstop Upper', ru: 'Как создавался переливающийся рипстоп' },
      excerpt: { en: 'Inside our 14-month material sprint to weave dichroic filaments without sacrificing breathability.', ru: '14 месяцев испытаний, чтобы объединить дихроичные нити и максимальную вентиляцию.' },
      body: { en: 'Traditional metallic textiles trap heat. For Vibe Boost Max Neon, our textile lab bonded micro-perforated ripstop nylon with a sub-micron optical film that refracts ambient neon light at every stride.', ru: 'Обычные металлизированные ткани плохо дышат. Для Vibe Boost Max Neon наша лаборатория соединила микроперфорированный нейлон с оптической плёнкой, преломляющей свет при каждом шаге.' }
    },
    {
      id: 'j2',
      img: 'images/journal-2.webp',
      file: 'journal-2',
      date: '2026-12-02',
      title: { en: 'Why Spatial AR Try-On Replaces Static Lookbooks', ru: 'Почему AR-примерка заменяет статичные лукбуки' },
      excerpt: { en: 'Testing silhouettes in real room lighting cuts sizing returns by 42% across Drop 01.', ru: 'Оценка силуэта в реальном интерьере снизила число возвратов на 42%.' },
      body: { en: 'Flat product shots hide scale and surface sheen. Browser-native spatial previews let collectors check heel height, color warmth, and volume before clicking checkout.', ru: 'Плоские фото скрывают реальный объём. Пространственный предпросмотр в браузере позволяет оценить высоту подошвы и оттенок материалов до заказа.' }
    },
    {
      id: 'j3',
      img: 'images/journal-3.webp',
      file: 'journal-3',
      date: '2026-11-24',
      title: { en: 'Collective 2027: Concrete, Neon & Acoustic Craft', ru: 'Collective 2027: бетон, неон и звук' },
      excerpt: { en: 'Behind the Tokyo-Berlin creative direction that shaped our first hardware and apparel capsule.', ru: 'Как эстетика ночных мегаполисов объединила одежду и аудио-гаджеты в одной капсуле.' },
      body: { en: 'Every piece in Collective 2027 shares a unified hardware language: matte anodized aluminum, translucent frosted polycarbonate, and high-visibility orange safety accents.', ru: 'Все вещи капсулы Collective 2027 объединяет общий визуальный код: матовый алюминий, дымчатый поликарбонат и сигнальный оранжевый акцент.' }
    }
  ];

  const REVIEWS = [
    { name: 'Kai M.', city: 'Tokyo', text: { en: 'The iridescent sole catches every streetlight. Easily my favorite 2027 pickup.', ru: 'Подошва ловит свет каждого фонаря. Лучшая покупка года.' } },
    { name: 'Elena V.', city: 'Berlin', text: { en: '480gsm Aurora crewneck feels indestructible and the gradient is unreal.', ru: 'Свитшот Aurora невероятно плотный, а градиент вживую ещё ярче.' } },
    { name: 'Marcus T.', city: 'London', text: { en: 'AR studio nailed the sizing and color check before I ordered.', ru: 'AR-студия помогла точно оценить размер и оттенок до заказа.' } },
    { name: 'Sora K.', city: 'Seoul', text: { en: 'Pulse ANC headphones block out the subway completely and look sculptural.', ru: 'Наушники Pulse полностью отсекают шум метро и выглядят футуристично.' } }
  ];

  // Safe storage helpers
  const safeGet = (k, fallback) => {
    try {
      const v = window.localStorage.getItem(k);
      return v ? JSON.parse(v) : fallback;
    } catch (_) { return fallback; }
  };
  const safeSet = (k, val) => {
    try { window.localStorage.setItem(k, JSON.stringify(val)); } catch (_) {}
  };

  const state = {
    lang: safeGet('vc_lang', 'en'),
    cart: safeGet('vc_cart', [{ id: 'vibe-boost-max-neon', qty: 1, size: 'US 9', colour: '#00F0FF' }]),
    wishlist: safeGet('vc_wishlist', ['vibe-boost-max-neon', 'cyber-visor-shades']),
    promo: null,
    loyaltyPoints: 420,
    orders: [
      { id: 'VC-2027-8841', date: '2026-12-05', total: 119, statusIndex: 2, items: ['VIBE BOOST MAX NEON (US 9)'] }
    ],
    addresses: ['742 Mercer Loft, Apt 4B, New York, NY 10013'],
    filters: { category: 'all', maxPrice: 250, size: 'all', colour: 'all', inStock: false, sort: 'featured', search: '' },
    shopLimit: 8,
    currentProductId: 'vibe-boost-max-neon',
    pdpAngle: 0,
    pdpSize: 'US 9',
    pdpColour: '#00F0FF',
    pdpQty: 1,
    heroAngle: 0,
    quizStep: 0,
    quizAnswers: [],
    sizeQuizStep: 0,
    sizeQuizAnswers: [],
    payTab: 'apple',
    arScale: 190,
    arFlip: false
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const t = (key) => (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;

  function showToast(msg) {
    const stack = $('#toast-stack');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    stack.appendChild(el);
    setTimeout(() => el.remove(), 3000);
  }

  function applyI18n() {
    document.documentElement.lang = state.lang;
    $$('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      el.textContent = t(key);
    });
    $$('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      el.setAttribute('placeholder', t(key));
    });
    $$('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === state.lang);
    });
  }

  function badgeLabel(b) {
    const ru = { 'NEW': 'НОВИНКА', 'SALE': 'СКИДКА', 'HOT': 'ХИТ', 'LIMITED DROP': 'ЛИМИТ' };
    return state.lang === 'ru' && ru[b] ? ru[b] : b;
  }
  function sizeLabel(s) {
    return state.lang === 'ru' && s === 'ONE SIZE' ? 'ЕДИНЫЙ' : s;
  }
  function badgeClass(b) {
    if (b === 'HOT') return 'badge-hot';
    if (b === 'NEW') return 'badge-new';
    if (b === 'SALE') return 'badge-sale';
    if (b === 'AR') return 'badge-ar';
    if (b === '360°') return 'badge-360';
    return 'badge-drop';
  }

  function createProductCard(p) {
    const wished = state.wishlist.includes(p.id);
    const card = document.createElement('article');
    card.className = 'product-card';
    card.innerHTML = \`
      <div class="card-media">
        <a href="#/product/\${p.id}" aria-label="\${p.name}">
          <img src="\${p.images[0]}" data-baddy-image="\${p.images[0].replace('images/', '').replace('.webp', '')}" width="600" height="600" loading="lazy" alt="\${p.name}">
        </a>
        <div class="card-badges">
          \${p.badges.map((b) => \`<span class="badge \${badgeClass(b)}">\${badgeLabel(b)}</span>\`).join('')}
        </div>
        <button type="button" class="wish-btn \${wished ? 'active' : ''}" data-wish="\${p.id}" aria-label="Toggle wishlist for \${p.name}">♥</button>
      </div>
      <a href="#/product/\${p.id}" class="card-title">\${p.name}</a>
      <p class="card-meta" style="margin:0;">\${p.short[state.lang]}</p>
      <div class="colour-chips">
        \${p.colours.map((c) => \`<span class="colour-chip" style="background:\${c};" title="\${c}"></span>\`).join('')}
      </div>
      <div class="card-bottom">
        <div class="price-wrap">
          <span class="price-now">$\${p.price}</span>
          \${p.oldPrice ? \`<span class="price-old">$\${p.oldPrice}</span>\` : ''}
        </div>
        <button type="button" class="quick-add-btn" data-quick-add="\${p.id}" aria-label="Quick add \${p.name} to cart" \${p.stock === 0 ? 'disabled style="opacity:.4;cursor:not-allowed;"' : ''}>+</button>
      </div>
    \`;
    return card;
  }

  function renderTrendingRow() {
    const row = $('#home-trending-row');
    if (!row) return;
    row.innerHTML = '';
    ['vibe-boost-max-neon', 'neon-aurora-crewneck', 'cyber-visor-shades'].forEach((id) => {
      const p = PRODUCTS.find((x) => x.id === id);
      if (!p) return;
      const c = createProductCard(p);
      c.classList.add('mini');
      row.appendChild(c);
    });
    [
      { img: 'images/lookbook-5.webp', file: 'lookbook-5', href: '#/lookbook', title: 'tile_video', sub: 'tile_video_sub' },
      { img: 'images/journal-1.webp', file: 'journal-1', href: '#/shop', title: 'tile_cats', sub: 'tile_cats_sub' }
    ].forEach((tile) => {
      const a = document.createElement('a');
      a.className = 'media-tile';
      a.href = tile.href;
      a.innerHTML = \`
        <img src="\${tile.img}" data-baddy-image="\${tile.file}" width="600" height="750" loading="lazy" alt="">
        <span class="play-btn" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg></span>
        <span class="tile-text"><strong>\${t(tile.title)}</strong><small>\${t(tile.sub)}</small></span>\`;
      row.appendChild(a);
    });
  }

  function renderHome() {
    renderTrendingRow();
    const grid = $('#home-trending-grid');
    grid.innerHTML = '';
    PRODUCTS.slice(0, 8).forEach((p) => grid.appendChild(createProductCard(p)));

    const track = $('#reviews-track');
    track.innerHTML = '';
    [...REVIEWS, ...REVIEWS].forEach((r) => {
      const d = document.createElement('article');
      d.className = 'review-card';
      d.innerHTML = \`
        <div class="stars" aria-label="5 out of 5 stars">★★★★★</div>
        <p style="font-size:0.9rem;margin:0 0 10px;">"\${r.text[state.lang]}"</p>
        <strong style="font-size:0.82rem;">\${r.name} • \${r.city}</strong>
      \`;
      track.appendChild(d);
    });
    renderHomeQuiz();
  }

  function renderHomeQuiz() {
    const box = $('#home-quiz-body');
    const questions = [
      {
        q: { en: '1. Pick your core 2027 silhouette:', ru: '1. Выберите основной силуэт 2027:' },
        opts: { en: ['Neon Runners', 'Boxy Fleece', 'Cyber Tech'], ru: ['Неоновые кроссовки', 'Оверсайз флис', 'Кибер-гаджеты'] }
      },
      {
        q: { en: '2. Preferred colour energy:', ru: '2. Предпочитаемая палитра:' },
        opts: { en: ['Hyper Orange', 'Cyan / UV', 'Monochrome'], ru: ['Гипер-оранж', 'Бирюза / УФ', 'Монохром'] }
      },
      {
        q: { en: '3. How do you shop drops?', ru: '3. Как вы выбираете дропы?' },
        opts: { en: ['AR Try-On First', 'Lookbook Pins', 'Fast Checkout'], ru: ['Сначала AR-примерка', 'По лукбуку', 'Быстрый заказ'] }
      }
    ];

    if (state.quizStep >= questions.length) {
      box.innerHTML = \`
        <div style="padding:16px;border-radius:14px;background:#FFFFFF;border:2px solid var(--lime);margin-top:12px;">
          <strong style="display:block;font-size:1.05rem;">\${state.lang === 'ru' ? 'Ваш код готов: VIBE15 (-15%)' : 'Unlocked: VIBE15 (15% OFF)'}</strong>
          <p style="margin:6px 0 12px;font-size:0.88rem;color:var(--muted);">\${state.lang === 'ru' ? 'Код уже применён к вашей корзине.' : 'Code VIBE15 has been applied to your cart automatically.'}</p>
          <button type="button" class="btn btn-dark btn-sm" id="quiz-reset-btn">\${state.lang === 'ru' ? 'Пройти заново' : 'Retake Quiz'}</button>
        </div>
      \`;
      $('#quiz-reset-btn').onclick = () => { state.quizStep = 0; state.quizAnswers = []; renderHomeQuiz(); };
      return;
    }

    const cur = questions[state.quizStep];
    box.innerHTML = \`
      <p style="font-weight:700;margin:14px 0 6px;">\${cur.q[state.lang]}</p>
      <div class="quiz-options">
        \${cur.opts[state.lang].map((o, idx) => \`<button type="button" class="quiz-opt" data-qopt="\${idx}">\${o}</button>\`).join('')}
      </div>
    \`;
    $$('[data-qopt]', box).forEach((btn) => {
      btn.onclick = () => {
        state.quizAnswers.push(btn.dataset.qopt);
        state.quizStep += 1;
        if (state.quizStep >= questions.length) {
          state.promo = 'VIBE15';
          renderCart();
          showToast(state.lang === 'ru' ? 'Промокод VIBE15 применён (-15%)' : 'Promo code VIBE15 applied (15% off)');
        }
        renderHomeQuiz();
      };
    });
  }

  function renderShop() {
    const cats = ['all', 'sneakers', 'apparel', 'accessories', 'tech'];
    const catWrap = $('#filter-category-chips');
    catWrap.innerHTML = cats.map((c) => \`<button type="button" class="filter-chip \${state.filters.category === c ? 'active' : ''}" data-fcat="\${c}">\${c.toUpperCase()}</button>\`).join('');
    $$('[data-fcat]', catWrap).forEach((b) => {
      b.onclick = () => { state.filters.category = b.dataset.fcat; state.shopLimit = 8; renderShop(); };
    });

    const sizes = ['all', 'US 8', 'US 9', 'US 10', 'S', 'M', 'L', 'ONE SIZE'];
    const sizeWrap = $('#filter-size-chips');
    sizeWrap.innerHTML = sizes.map((s) => \`<button type="button" class="filter-chip \${state.filters.size === s ? 'active' : ''}" data-fsize="\${s}">\${s === 'all' ? 'ALL' : s}</button>\`).join('');
    $$('[data-fsize]', sizeWrap).forEach((b) => {
      b.onclick = () => { state.filters.size = b.dataset.fsize; renderShop(); };
    });

    const colours = ['all', '#00F0FF', '#FF2A6D', '#FF5A1F', '#7000FF', '#0F1016', '#FFFFFF'];
    const colWrap = $('#filter-colour-chips');
    colWrap.innerHTML = colours.map((c) => c === 'all'
      ? \`<button type="button" class="filter-chip \${state.filters.colour === 'all' ? 'active' : ''}" data-fcol="all">ALL</button>\`
      : \`<button type="button" class="swatch-btn \${state.filters.colour === c ? 'active' : ''}" style="background:\${c};" data-fcol="\${c}" aria-label="Filter colour \${c}"></button>\`
    ).join('');
    $$('[data-fcol]', colWrap).forEach((b) => {
      b.onclick = () => { state.filters.colour = b.dataset.fcol; renderShop(); };
    });

    let list = PRODUCTS.filter((p) => {
      if (state.filters.category !== 'all' && p.category !== state.filters.category) return false;
      if (p.price > state.filters.maxPrice) return false;
      if (state.filters.size !== 'all' && !p.sizes.includes(state.filters.size)) return false;
      if (state.filters.colour !== 'all' && !p.colours.includes(state.filters.colour)) return false;
      if (state.filters.inStock && p.stock <= 0) return false;
      if (state.filters.search && !p.name.toLowerCase().includes(state.filters.search.toLowerCase())) return false;
      return true;
    });

    if (state.filters.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (state.filters.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (state.filters.sort === 'rating') list.sort((a, b) => b.rating - a.rating);

    $('#shop-count-label').textContent = \`\${list.length} \${state.lang === 'ru' ? 'товаров' : 'items'}\`;
    const grid = $('#shop-product-grid');
    grid.innerHTML = '';
    list.slice(0, state.shopLimit).forEach((p) => grid.appendChild(createProductCard(p)));
    $('#shop-load-more').style.display = list.length > state.shopLimit ? 'inline-flex' : 'none';
  }

  function renderProductPage(id) {
    const p = PRODUCTS.find((x) => x.id === id) || PRODUCTS[0];
    state.currentProductId = p.id;
    state.pdpAngle = 0;
    state.pdpQty = 1;
    state.pdpColour = p.colours[0];
    state.pdpSize = p.sizes.find((s) => !p.soldOutSizes.includes(s)) || p.sizes[0];

    $('#pdp-breadcrumb-name').textContent = p.name;
    $('#pdp-title').textContent = p.name;
    $('#pdp-price').textContent = \`$\${p.price}\`;
    $('#pdp-old-price').textContent = p.oldPrice ? \`$\${p.oldPrice}\` : '';
    $('#pdp-old-price').style.display = p.oldPrice ? 'inline' : 'none';
    $('#pdp-stock-alert').textContent = p.stock === 0 ? (state.lang === 'ru' ? 'Нет в наличии' : 'Sold out') : (state.lang === 'ru' ? \`Осталось \${p.stock} шт.\` : \`Only \${p.stock} left\`);
    $('#pdp-rating').textContent = \`\${p.rating} ★ (\${p.reviews})\`;
    $('#pdp-long-desc').textContent = p.long[state.lang];
    $('#pdp-qty-val').textContent = state.pdpQty;
    $('#sticky-atc-name').textContent = p.name;
    $('#sticky-atc-price').textContent = \`$\${p.price}\`;

    const stockMax = 20;
    $('#pdp-stock-text').textContent = p.stock === 0 ? (state.lang === 'ru' ? 'нет в наличии' : 'sold out') : (state.lang === 'ru' ? \`\${p.stock} шт. на складе\` : \`\${p.stock} units in stock\`);
    $('#pdp-stock-bar').style.width = \`\${Math.max(4, Math.min(100, Math.round((p.stock / stockMax) * 100)))}%\`;
    $('#pdp-stock-bar').classList.toggle('low', p.stock > 0 && p.stock <= 5);
    $('#pdp-lookbook').innerHTML = LOOKBOOK_ITEMS.map((item) => \`
      <a href="#/lookbook" class="cl-card"><img src="\${item.img}" data-baddy-image="\${item.file}" width="400" height="500" loading="lazy" alt="\${item.caption[state.lang]}"></a>\`).join('');

    $('#pdp-badges').innerHTML = p.badges.map((b) => \`<span class="badge \${badgeClass(b)}">\${badgeLabel(b)}</span>\`).join('');

    const galleryImgs = p.images.length >= 4 ? p.images : [p.images[0], p.images[0], p.images[0], p.images[0]];
    const updateStage = () => {
      const src = galleryImgs[state.pdpAngle % galleryImgs.length];
      const imgEl = $('#pdp-main-img');
      imgEl.src = src;
      imgEl.setAttribute('data-baddy-image', src.replace('images/', '').replace('.webp', ''));
      imgEl.alt = \`\${p.name} angle \${state.pdpAngle + 1}\`;
      $('#pdp-angle-badge').textContent = \`360° • \${(state.pdpAngle % galleryImgs.length) + 1}/\${galleryImgs.length}\`;
      $$('.pdp-thumb').forEach((th, idx) => th.classList.toggle('active', idx === (state.pdpAngle % galleryImgs.length)));
    };

    const thumbs = $('#pdp-thumbs');
    thumbs.innerHTML = galleryImgs.map((src, i) => \`
      <button type="button" class="pdp-thumb \${i === 0 ? 'active' : ''}" data-thumb="\${i}" aria-label="View angle \${i + 1}">
        <img src="\${src}" data-baddy-image="\${src.replace('images/', '').replace('.webp', '')}" width="180" height="180" loading="lazy" alt="\${p.name} thumbnail \${i + 1}">
      </button>
    \`).join('');
    $$('[data-thumb]', thumbs).forEach((btn) => {
      btn.onclick = () => { state.pdpAngle = Number(btn.dataset.thumb); updateStage(); };
    });
    updateStage();

    // Colours
    const colBox = $('#pdp-colours');
    colBox.innerHTML = p.colours.map((c) => \`<button type="button" class="swatch-btn \${state.pdpColour === c ? 'active' : ''}" style="background:\${c};" data-pcol="\${c}" aria-label="Select colour \${c}"></button>\`).join('');
    $$('[data-pcol]', colBox).forEach((b) => {
      b.onclick = () => {
        state.pdpColour = b.dataset.pcol;
        $$('[data-pcol]', colBox).forEach((x) => x.classList.toggle('active', x === b));
      };
    });

    // Sizes
    const sizeBox = $('#pdp-sizes');
    sizeBox.innerHTML = p.sizes.map((s) => {
      const sold = p.soldOutSizes.includes(s);
      return \`<button type="button" class="size-btn \${state.pdpSize === s ? 'active' : ''} \${sold ? 'sold-out' : ''}" data-psize="\${s}" \${sold ? 'disabled' : ''}>\${sizeLabel(s)}</button>\`;
    }).join('');
    $$('[data-psize]', sizeBox).forEach((b) => {
      b.onclick = () => {
        state.pdpSize = b.dataset.psize;
        $$('[data-psize]', sizeBox).forEach((x) => x.classList.toggle('active', x === b));
      };
    });

    // Frequently Bought Together
    const bundleIds = ['vibe-boost-max-neon', 'neon-aurora-crewneck', 'cyber-visor-shades'];
    const fbtGrid = $('#fbt-grid');
    fbtGrid.innerHTML = '';
    bundleIds.forEach((bid) => {
      const bp = PRODUCTS.find((x) => x.id === bid);
      if (bp) fbtGrid.appendChild(createProductCard(bp));
    });
    $('#fbt-add-btn').onclick = () => {
      bundleIds.forEach((bid) => addToCart(bid, 1));
      openCart();
    };

    // Related
    const relGrid = $('#pdp-related-grid');
    relGrid.innerHTML = '';
    PRODUCTS.filter((x) => x.id !== p.id).slice(0, 4).forEach((rp) => relGrid.appendChild(createProductCard(rp)));
  }

  function renderLookbook() {
    const grid = $('#lookbook-grid');
    grid.innerHTML = '';
    LOOKBOOK_ITEMS.forEach((item, idx) => {
      const p = PRODUCTS.find((x) => x.id === item.productId) || PRODUCTS[0];
      const card = document.createElement('article');
      card.className = 'lookbook-card';
      card.innerHTML = \`
        <img src="\${item.img}" data-baddy-image="\${item.file}" width="800" height="1000" loading="lazy" alt="\${item.caption[state.lang]}">
        <button type="button" class="hotspot-btn" style="left:\${item.x};top:\${item.y};" data-hotspot="\${p.id}" aria-label="Shop \${p.name}">+</button>
        <div style="padding:14px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <strong style="font-size:0.9rem;">0\${idx + 1} • \${item.caption[state.lang]}</strong>
          <button type="button" class="btn btn-secondary btn-sm" data-hotspot="\${p.id}">$\${p.price}</button>
        </div>
      \`;
      grid.appendChild(card);
      if (idx === 1) {
        const v = document.createElement('a');
        v.className = 'lookbook-video';
        v.href = '#kinetic-clip';
        v.innerHTML = \`
          <img src="images/journal-2.webp" data-baddy-image="journal-2" width="1200" height="800" loading="lazy" alt="">
          <span class="play-btn big" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg></span>
          <span class="video-tag">\${t('motion_reel')}</span>
          <span class="video-bar" aria-hidden="true"><i></i></span>\`;
        v.onclick = (e) => { e.preventDefault(); $('#kinetic-clip').scrollIntoView({ behavior: 'smooth', block: 'center' }); };
        grid.appendChild(v);
      }
    });
    const cta = document.createElement('a');
    cta.className = 'lookbook-cta';
    cta.href = '#/shop';
    cta.innerHTML = \`<strong>\${t('shop_looks')}</strong><span>\${t('shop_looks_sub')}</span>\`;
    grid.appendChild(cta);
    const story = $('#story-products');
    if (story) {
      story.innerHTML = '';
      ['hologram-utility-cap', 'cyber-mesh-hoodie', 'neon-aurora-crewneck'].forEach((id) => {
        const p = PRODUCTS.find((x) => x.id === id);
        if (p) story.appendChild(createProductCard(p));
      });
    }
    $$('[data-hotspot]', grid).forEach((btn) => {
      btn.onclick = () => openQuickShopModal(btn.dataset.hotspot);
    });
  }

  function renderJournal() {
    const grid = $('#journal-grid');
    grid.innerHTML = '';
    JOURNAL_POSTS.forEach((post) => {
      const card = document.createElement('article');
      card.className = 'glass-card journal-card';
      card.innerHTML = \`
        <img src="\${post.img}" data-baddy-image="\${post.file}" width="1280" height="720" loading="lazy" alt="\${post.title[state.lang]}">
        <div class="journal-body">
          <span style="font-size:0.78rem;font-weight:700;color:var(--muted);">\${post.date}</span>
          <h3>\${post.title[state.lang]}</h3>
          <p style="font-size:0.9rem;color:var(--muted);margin:0;">\${post.excerpt[state.lang]}</p>
          <button type="button" class="btn btn-secondary btn-sm" style="align-self:flex-start;margin-top:auto;" data-read-post="\${post.id}">\${state.lang === 'ru' ? 'Читать статью' : 'Read Article'}</button>
        </div>
      \`;
      grid.appendChild(card);
    });
    $$('[data-read-post]', grid).forEach((btn) => {
      btn.onclick = () => {
        const post = JOURNAL_POSTS.find((x) => x.id === btn.dataset.readPost);
        if (!post) return;
        $('#info-modal-title').textContent = post.title[state.lang];
        $('#info-modal-body').innerHTML = \`
          <img src="\${post.img}" data-baddy-image="\${post.file}" width="1280" height="720" loading="lazy" alt="\${post.title[state.lang]}" style="border-radius:14px;margin-bottom:14px;">
          <p style="color:var(--muted);line-height:1.65;">\${post.body[state.lang]}</p>
        \`;
        $('#info-modal').classList.add('open');
      };
    });
  }

  function openQuickShopModal(productId) {
    const p = PRODUCTS.find((x) => x.id === productId);
    if (!p) return;
    $('#info-modal-title').textContent = p.name;
    $('#info-modal-body').innerHTML = \`
      <div style="display:grid;grid-template-columns:140px 1fr;gap:16px;align-items:center;">
        <img src="\${p.images[0]}" data-baddy-image="\${p.images[0].replace('images/', '').replace('.webp', '')}" width="400" height="400" loading="lazy" alt="\${p.name}" style="border-radius:12px;border:1px solid var(--line);">
        <div>
          <p style="margin:0 0 8px;color:var(--muted);font-size:0.9rem;">\${p.short[state.lang]}</p>
          <strong style="display:block;font-size:1.25rem;margin-bottom:12px;">$\${p.price}</strong>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-primary btn-sm" id="qs-add-btn">\${t('add_to_cart')}</button>
            <a href="#/product/\${p.id}" class="btn btn-secondary btn-sm" id="qs-view-btn">\${state.lang === 'ru' ? 'Подробнее' : 'View Product'}</a>
          </div>
        </div>
      </div>
    \`;
    $('#info-modal').classList.add('open');
    $('#qs-add-btn').onclick = () => { addToCart(p.id, 1); $('#info-modal').classList.remove('open'); openCart(); };
    $('#qs-view-btn').onclick = () => { $('#info-modal').classList.remove('open'); };
  }

  function calcCartTotals() {
    let subtotal = 0;
    state.cart.forEach((item) => {
      const p = PRODUCTS.find((x) => x.id === item.id);
      if (p) subtotal += p.price * item.qty;
    });
    let discount = 0;
    if (state.promo === 'VIBE15') discount = Math.round(subtotal * 0.15);
    else if (state.promo === 'NEON10') discount = Math.min(subtotal, 10);
    const afterDisc = Math.max(0, subtotal - discount);
    const freeShip = afterDisc >= 150 || state.promo === 'FREESHIP' || subtotal === 0;
    const shipping = freeShip ? 0 : 15;
    return { subtotal, discount, shipping, total: afterDisc + shipping, freeShip };
  }

  function addToCart(id, qty = 1, size, colour) {
    const p = PRODUCTS.find((x) => x.id === id);
    if (!p || p.stock === 0) return;
    const chosenSize = size || p.sizes.find((s) => !p.soldOutSizes.includes(s)) || p.sizes[0];
    const chosenColour = colour || p.colours[0];
    const existing = state.cart.find((c) => c.id === id && c.size === chosenSize && c.colour === chosenColour);
    if (existing) existing.qty += qty;
    else state.cart.push({ id, qty, size: chosenSize, colour: chosenColour });
    safeSet('vc_cart', state.cart);
    renderCart();
    showToast(\`\${p.name} \${state.lang === 'ru' ? 'добавлен в корзину' : 'added to cart'}\`);
  }

  function renderCart() {
    const count = state.cart.reduce((acc, i) => acc + i.qty, 0);
    $('#header-cart-count').textContent = count;

    const { subtotal, discount, shipping, total } = calcCartTotals();
    const remain = Math.max(0, 150 - (subtotal - discount));
    const pct = Math.min(100, Math.round(((subtotal - discount) / 150) * 100));
    $('#free-ship-bar').style.width = \`\${pct}%\`;
    $('#free-ship-text').textContent = remain === 0
      ? (state.lang === 'ru' ? 'Бесплатная экспресс-доставка разблокирована!' : 'Free Express Shipping unlocked!')
      : (state.lang === 'ru' ? \`До бесплатной доставки осталось $\${remain}\` : \`Add $\${remain} more for Free Express Shipping\`);

    const list = $('#cart-items-list');
    if (state.cart.length === 0) {
      list.innerHTML = \`<p style="color:var(--muted);padding:24px 0;">\${state.lang === 'ru' ? 'Корзина пуста.' : 'Your cart is empty.'}</p>\`;
    } else {
      list.innerHTML = state.cart.map((item, idx) => {
        const p = PRODUCTS.find((x) => x.id === item.id);
        if (!p) return '';
        return \`
          <div class="cart-item">
            <img src="\${p.images[0]}" data-baddy-image="\${p.images[0].replace('images/', '').replace('.webp', '')}" width="120" height="120" loading="lazy" alt="\${p.name}">
            <div>
              <div style="display:flex;justify-content:space-between;gap:8px;">
                <strong style="font-size:0.9rem;">\${p.name}</strong>
                <button type="button" data-cart-rem="\${idx}" aria-label="Remove item" style="color:var(--muted);font-weight:700;">✕</button>
              </div>
              <span style="font-size:0.8rem;color:var(--muted);display:block;margin:2px 0 8px;">\${item.size} • $\${p.price}</span>
              <div class="qty-box">
                <button type="button" class="qty-btn" data-cart-dec="\${idx}" aria-label="Decrease quantity">-</button>
                <span class="qty-val">\${item.qty}</span>
                <button type="button" class="qty-btn" data-cart-inc="\${idx}" aria-label="Increase quantity">+</button>
              </div>
            </div>
          </div>
        \`;
      }).join('');
    }

    $$('[data-cart-inc]', list).forEach((b) => { b.onclick = () => { state.cart[b.dataset.cartInc].qty += 1; safeSet('vc_cart', state.cart); renderCart(); }; });
    $$('[data-cart-dec]', list).forEach((b) => {
      b.onclick = () => {
        const i = Number(b.dataset.cartDec);
        if (state.cart[i].qty > 1) state.cart[i].qty -= 1;
        else state.cart.splice(i, 1);
        safeSet('vc_cart', state.cart);
        renderCart();
      };
    });
    $$('[data-cart-rem]', list).forEach((b) => { b.onclick = () => { state.cart.splice(Number(b.dataset.cartRem), 1); safeSet('vc_cart', state.cart); renderCart(); }; });

    $('#cart-totals').innerHTML = \`
      <div style="display:flex;justify-content:space-between;"><span>\${state.lang === 'ru' ? 'Подытог' : 'Subtotal'}</span><strong>$\${subtotal}</strong></div>
      \${discount ? \`<div style="display:flex;justify-content:space-between;color:var(--purple);"><span>Promo (\${state.promo})</span><strong>-$\${discount}</strong></div>\` : ''}
      <div style="display:flex;justify-content:space-between;"><span>\${state.lang === 'ru' ? 'Доставка' : 'Shipping'}</span><strong>\${shipping === 0 ? 'FREE' : \`$\${shipping}\`}</strong></div>
      <div style="display:flex;justify-content:space-between;font-size:1.05rem;border-top:1px solid var(--line);padding-top:6px;"><strong>\${state.lang === 'ru' ? 'Итого' : 'Total'}</strong><strong>$\${total}</strong></div>
    \`;
  }

  function openCart() { $('#cart-backdrop').classList.add('open'); }
  function closeCart() { $('#cart-backdrop').classList.remove('open'); }

  function renderCheckout() {
    const box = $('#checkout-container');
    const { subtotal, discount, shipping, total } = calcCartTotals();
    if (state.cart.length === 0) {
      box.innerHTML = \`<div class="glass-card panel-box"><p>\${state.lang === 'ru' ? 'Ваша корзина пуста.' : 'Your cart is currently empty.'}</p><a href="#/shop" class="btn btn-primary">\${t('nav_shop')}</a></div>\`;
      return;
    }
    const ru = state.lang === 'ru';
    const remain = Math.max(0, 150 - (subtotal - discount));
    const pct = Math.min(100, Math.round(((subtotal - discount) / 150) * 100));
    box.innerHTML = \`
      <div class="checkout-grid">
        <div class="co-main">
          <div class="glass-card panel-box">
            <h2 class="co-h">\${ru ? 'Состав заказа' : 'Order items'}</h2>
            <div class="co-table" role="table">
              <div class="co-row co-head" role="row"><span>\${ru ? 'Товар' : 'Item'}</span><span>\${ru ? 'Цена' : 'Price'}</span><span>\${ru ? 'Количество' : 'Quantity'}</span><span>\${ru ? 'Сумма' : 'Total'}</span></div>
              \${state.cart.map((item, idx) => {
                const p = PRODUCTS.find((x) => x.id === item.id);
                return p ? \`<div class="co-row" role="row">
                  <span class="co-item"><img src="\${p.images[0]}" data-baddy-image="\${p.images[0].replace('images/', '').replace('.webp', '')}" width="120" height="120" loading="lazy" alt="\${p.name}"><span><strong>\${p.name}</strong><small>\${sizeLabel(item.size)}</small></span></span>
                  <span>$\${p.price}</span>
                  <span class="qty-box"><button type="button" class="qty-btn" data-co-dec="\${idx}" aria-label="Decrease quantity">-</button><span class="qty-val">\${item.qty}</span><button type="button" class="qty-btn" data-co-inc="\${idx}" aria-label="Increase quantity">+</button></span>
                  <strong>$\${p.price * item.qty}</strong>
                </div>\` : '';
              }).join('')}
            </div>
          </div>
          <form id="checkout-form" class="glass-card panel-box" novalidate data-baddy-widget="checkout-form" data-lead-slot>
            <h2 class="co-h">\${ru ? 'Доставка' : 'Shipping details'}</h2>
            <div class="form-grid two">
              <div>
                <label for="co-name" class="field-label">\${ru ? 'Имя и фамилия' : 'Full Name'}</label>
                <input id="co-name" class="input-field" required placeholder="Alex Rivera">
                <div class="field-err" id="err-name"></div>
              </div>
              <div>
                <label for="co-email" class="field-label">Email</label>
                <input id="co-email" type="email" class="input-field" required placeholder="alex@domain.com">
                <div class="field-err" id="err-email"></div>
              </div>
            </div>
            <div style="margin-top:8px;">
              <label for="co-address" class="field-label">\${ru ? 'Адрес доставки' : 'Street Address'}</label>
              <input id="co-address" class="input-field" required placeholder="742 Mercer Loft, New York, NY">
              <div class="field-err" id="err-address"></div>
            </div>
          </form>
        </div>

        <aside class="glass-card panel-box co-panel" data-baddy-widget="checkout-panel">
          <h2 class="co-h">\${ru ? 'Оформление' : 'Checkout'}</h2>
          <div class="co-ship \${remain === 0 ? 'done' : ''}">
            <strong>\${remain === 0 ? (ru ? 'Бесплатная доставка — есть' : 'Free shipping reached') : (ru ? \`До бесплатной доставки $\${remain}\` : \`$\${remain} to free shipping\`)}</strong>
            <div class="stock-bar"><i style="width:\${pct}%"></i></div>
          </div>
          <label for="co-promo" class="field-label">\${ru ? 'Промокод' : 'Discount coupon'}</label>
          <div class="co-promo">
            <input id="co-promo" class="input-field" placeholder="VIBE15 / NEON10 / FREESHIP" value="\${state.promo || ''}">
            <button type="button" class="btn btn-primary btn-sm" id="co-promo-btn">\${ru ? 'Применить' : 'Apply'}</button>
          </div>
          <div class="field-err" id="err-promo"></div>
          <span class="field-label" style="margin-top:14px;display:block;">\${ru ? 'Способ оплаты' : 'Payment method'}</span>
          <div class="pay-tabs">
            <button type="button" class="pay-tab \${state.payTab === 'apple' ? 'active' : ''}" data-paytab="apple">\${ru ? 'Экспресс' : 'Express Pay'}</button>
            <button type="button" class="pay-tab \${state.payTab === 'card' ? 'active' : ''}" data-paytab="card">\${ru ? 'Карта' : 'Card'}</button>
            <button type="button" class="pay-tab \${state.payTab === 'crypto' ? 'active' : ''}" data-paytab="crypto">\${ru ? 'Крипто' : 'Crypto'}</button>
          </div>
          <div id="pay-tab-fields">
            \${state.payTab === 'card' ? \`
              <div>
                <label for="co-card" class="field-label">\${ru ? 'Номер карты (16 цифр)' : 'Card Number (16 digits)'}</label>
                <input id="co-card" class="input-field" form="checkout-form" placeholder="4242 4242 4242 4242" maxlength="19">
                <div class="field-err" id="err-card"></div>
              </div>
            \` : state.payTab === 'crypto' ? \`
              <p class="co-note">\${ru ? 'Демо-оплата криптокошельком USDC / ETH • комиссия сети $0.00' : 'USDC / ETH Instant Wallet Simulation • Network Fee: $0.00'}</p>
            \` : \`
              <p class="co-note">\${ru ? 'Демо экспресс-оплаты с биометрией • готово к подтверждению.' : 'Biometric Express Pay Simulation • Ready to authorize.'}</p>
            \`}
          </div>
          <span class="field-label" style="margin-top:6px;display:block;">\${ru ? 'В заказе' : 'Order items'}</span>
          <div class="co-mini">
            \${state.cart.map((item) => {
              const p = PRODUCTS.find((x) => x.id === item.id);
              return p ? \`<div class="co-mini-row"><img src="\${p.images[0]}" data-baddy-image="\${p.images[0].replace('images/', '').replace('.webp', '')}" width="96" height="96" loading="lazy" alt=""><span><strong>\${p.name}</strong><small>\${sizeLabel(item.size)} × \${item.qty}</small></span><strong>$\${p.price * item.qty}</strong></div>\` : '';
            }).join('')}
          </div>
          <div class="co-totals">
            <div><span>\${ru ? 'Подытог' : 'Subtotal'}</span><strong>$\${subtotal}</strong></div>
            \${discount ? \`<div style="color:var(--purple);"><span>\${ru ? 'Скидка' : 'Discount'} (\${state.promo})</span><strong>-$\${discount}</strong></div>\` : ''}
            <div><span>\${ru ? 'Доставка' : 'Shipping'}</span><strong>\${shipping === 0 ? (ru ? 'БЕСПЛАТНО' : 'FREE') : \`$\${shipping}\`}</strong></div>
            <div class="co-total"><strong>\${ru ? 'Итого' : 'Total'}</strong><strong>$\${total}</strong></div>
          </div>
          <button type="submit" form="checkout-form" class="btn btn-primary" style="width:100%;margin-top:14px;">\${ru ? \`Оплатить $\${total}\` : \`Complete Order • $\${total}\`}</button>
        </aside>
      </div>
    \`;

    $$('[data-co-inc]', box).forEach((b) => { b.onclick = () => { state.cart[b.dataset.coInc].qty += 1; safeSet('vc_cart', state.cart); renderCart(); renderCheckout(); }; });
    $$('[data-co-dec]', box).forEach((b) => {
      b.onclick = () => {
        const i = Number(b.dataset.coDec);
        if (state.cart[i].qty > 1) state.cart[i].qty -= 1;
        else state.cart.splice(i, 1);
        safeSet('vc_cart', state.cart);
        renderCart();
        renderCheckout();
      };
    });
    $('#co-promo-btn').onclick = () => {
      const code = $('#co-promo').value.trim().toUpperCase();
      if (['VIBE15', 'NEON10', 'FREESHIP'].includes(code)) { state.promo = code; renderCart(); renderCheckout(); }
      else $('#err-promo').textContent = ru ? 'Неверный промокод' : 'Invalid code';
    };

    $$('[data-paytab]', box).forEach((b) => {
      b.onclick = () => { state.payTab = b.dataset.paytab; renderCheckout(); };
    });

    $('#checkout-form').onsubmit = (e) => {
      e.preventDefault();
      let ok = true;
      const name = $('#co-name').value.trim();
      const email = $('#co-email').value.trim();
      const addr = $('#co-address').value.trim();
      $('#err-name').textContent = name.length < 2 ? (state.lang === 'ru' ? 'Введите имя' : 'Enter your name') : '';
      if (name.length < 2) ok = false;
      $('#err-email').textContent = !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email) ? (state.lang === 'ru' ? 'Некорректный email' : 'Valid email required') : '';
      if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) ok = false;
      $('#err-address').textContent = addr.length < 6 ? (state.lang === 'ru' ? 'Введите полный адрес' : 'Full address required') : '';
      if (addr.length < 6) ok = false;

      if (state.payTab === 'card') {
        const digits = ($('#co-card').value || '').replace(/\\D/g, '');
        $('#err-card').textContent = digits.length < 16 ? (state.lang === 'ru' ? 'Введите 16 цифр карты' : 'Enter 16 card digits') : '';
        if (digits.length < 16) ok = false;
      }
      if (!ok) return;

      const form = $('#checkout-form');
      const itemsText = state.cart.map((c) => \`\${PRODUCTS.find((x) => x.id === c.id)?.name || c.id} (\${c.size}) ×\${c.qty || 1}\`).join(', ');
      const done = () => {
        const orderId = \`VC-2027-\${Math.floor(1000 + Math.random() * 9000)}\`;
        const earned = Math.round(total * 2);
        state.loyaltyPoints += earned;
        state.orders.unshift({
          id: orderId,
          date: '2026-12-12',
          total,
          statusIndex: 1,
          items: state.cart.map((c) => \`\${PRODUCTS.find((x) => x.id === c.id)?.name || c.id} (\${c.size})\`)
        });
        state.cart = [];
        safeSet('vc_cart', state.cart);
        renderCart();

        box.innerHTML = \`
          <div class="glass-card panel-box" style="text-align:center;max-width:620px;margin:0 auto;">
            <span class="badge badge-hot" style="margin-bottom:12px;">ORDER CONFIRMED</span>
            <h2 style="margin-bottom:10px;">\${state.lang === 'ru' ? 'Спасибо за заказ!' : 'Drop Secured!'}</h2>
            <p style="color:var(--muted);">\${state.lang === 'ru' ? 'Номер заказа' : 'Order Number'}: <strong>\${orderId}</strong> • +\${earned} \${state.lang === 'ru' ? 'бонусных баллов' : 'Loyalty Points earned'}</p>
            <div style="display:flex;justify-content:center;gap:12px;margin-top:20px;flex-wrap:wrap;">
              <a href="#/account" class="btn btn-primary">\${state.lang === 'ru' ? 'Отследить в профиле' : 'Track in Account'}</a>
              <a href="#/shop" class="btn btn-secondary">\${t('nav_shop')}</a>
            </div>
          </div>
        \`;
      };
      const fields = { type: 'order', name, email, address: addr, payment: state.payTab, items: itemsText, total: \`$\${total}\` };
      const sending = typeof window.siteLead === 'function' ? window.siteLead(form, fields) : null;
      if (!sending) { done(); return; }
      const btn = box.querySelector('button[type="submit"][form="checkout-form"]');
      if (btn) btn.disabled = true;
      sending.then(done, () => showToast(state.lang === 'ru' ? 'Не удалось отправить заказ. Попробуйте ещё раз.' : 'Could not send order. Please try again.'))
        .finally(() => { if (btn) btn.disabled = false; });
    };
  }

  function renderAccount() {
    const box = $('#account-container');
    const stepLabels = state.lang === 'ru'
      ? ['Оформлен', 'Упакован', 'В пути', 'Доставлен']
      : ['Confirmed', 'Packed', 'In Transit', 'Delivered'];
    const wishedProducts = PRODUCTS.filter((p) => state.wishlist.includes(p.id));

    box.innerHTML = \`
      <div class="split-2">
        <div class="glass-card panel-box">
          <span class="badge badge-360" style="margin-bottom:10px;">COLLECTIVE TIER • GOLD</span>
          <h2 style="font-size:1.3rem;margin-bottom:8px;">\${state.loyaltyPoints} \${state.lang === 'ru' ? 'баллов' : 'Loyalty Points'}</h2>
          <p style="color:var(--muted);font-size:0.9rem;">\${state.lang === 'ru' ? 'Мои заказы и отслеживание' : 'Recent Orders & Tracking'}</p>
          \${state.orders.map((o) => \`
            <div style="padding:14px;border:1px solid var(--line);border-radius:14px;background:#FFFFFF;margin-top:12px;">
              <div style="display:flex;justify-content:space-between;font-weight:700;"><span>\${o.id}</span><span>$\${o.total}</span></div>
              <div style="font-size:0.82rem;color:var(--muted);margin:4px 0;">\${o.items.join(', ')}</div>
              <div class="tracking-steps">
                \${stepLabels.map((lbl, idx) => \`<div class="track-step \${idx <= o.statusIndex ? 'done' : ''}">\${lbl}</div>\`).join('')}
              </div>
            </div>
          \`).join('')}
        </div>

        <div class="glass-card panel-box">
          <h2 style="font-size:1.3rem;margin-bottom:12px;">\${state.lang === 'ru' ? 'Сохранённые адреса' : 'Saved Addresses'}</h2>
          \${state.addresses.map((a) => \`<div style="padding:10px 14px;border-radius:12px;background:#FFFFFF;border:1px solid var(--line);margin-bottom:10px;font-size:0.9rem;">\${a}</div>\`).join('')}
          <h2 style="font-size:1.3rem;margin:20px 0 12px;">\${state.lang === 'ru' ? 'Избранное' : 'Wishlist'} (\${wishedProducts.length})</h2>
          <div class="product-grid" id="account-wishlist-grid"></div>
        </div>
      </div>
    \`;
    const wg = $('#account-wishlist-grid');
    wishedProducts.forEach((p) => wg.appendChild(createProductCard(p)));
  }

  // Hash Router
  function navigate() {
    closeCart();
    const raw = (window.location.hash || '#/home').replace(/^#\\/?/, '');
    const parts = raw.split('/');
    let view = parts[0] || 'home';
    if (!['home', 'shop', 'product', 'lookbook', 'journal', 'checkout', 'account'].includes(view)) view = 'home';

    $$('main[data-view]').forEach((m) => m.classList.toggle('active', m.dataset.view === view));
    $$('.nav-link[data-route]').forEach((a) => a.classList.toggle('active', a.dataset.route === view));
    $$('.mobile-nav-btn[data-mnav]').forEach((a) => a.classList.toggle('active', a.dataset.mnav === view));
    $('#mobile-sticky-atc').classList.toggle('visible', view === 'product');

    if (view === 'home') renderHome();
    else if (view === 'shop') renderShop();
    else if (view === 'product') renderProductPage(parts[1] || 'vibe-boost-max-neon');
    else if (view === 'lookbook') renderLookbook();
    else if (view === 'journal') renderJournal();
    else if (view === 'checkout') renderCheckout();
    else if (view === 'account') renderAccount();

    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  // 360 Drag Helper
  function attach360Drag(el, onStep) {
    let startX = null;
    el.addEventListener('pointerdown', (e) => { startX = e.clientX; });
    window.addEventListener('pointermove', (e) => {
      if (startX === null) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 36) {
        onStep(dx > 0 ? 1 : -1);
        startX = e.clientX;
      }
    });
    window.addEventListener('pointerup', () => { startX = null; });
  }

  // AR Studio Drag
  function initARModal() {
    const overlay = $('#ar-overlay-img');
    const canvas = $('#ar-canvas');
    let dragging = false;
    let ox = 0; let oy = 0;

    overlay.addEventListener('pointerdown', (e) => {
      dragging = true;
      const rect = overlay.getBoundingClientRect();
      ox = e.clientX - rect.left - rect.width / 2;
      oy = e.clientY - rect.top - rect.height / 2;
      overlay.setPointerCapture(e.pointerId);
    });
    overlay.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const crect = canvas.getBoundingClientRect();
      const x = Math.max(40, Math.min(crect.width - 40, e.clientX - crect.left - ox));
      const y = Math.max(40, Math.min(crect.height - 40, e.clientY - crect.top - oy));
      overlay.style.left = \`\${x}px\`;
      overlay.style.top = \`\${y}px\`;
    });
    overlay.addEventListener('pointerup', () => { dragging = false; });

    $('#ar-scale-slider').oninput = (e) => {
      state.arScale = Number(e.target.value);
      overlay.style.width = \`\${state.arScale}px\`;
    };
    $('#ar-flip-btn').onclick = () => {
      state.arFlip = !state.arFlip;
      overlay.style.transform = \`translate(-50%, -50%) scaleX(\${state.arFlip ? -1 : 1})\`;
    };
    $('#ar-snap-btn').onclick = () => showToast(state.lang === 'ru' ? 'AR-кадр сохранён в галерею!' : 'AR snapshot saved to studio gallery!');
    $('#ar-close-btn').onclick = () => $('#ar-modal').classList.remove('open');
  }

  function openARWithProduct(id) {
    const p = PRODUCTS.find((x) => x.id === id) || PRODUCTS[0];
    const img = $('#ar-overlay-img');
    img.src = p.images[0];
    img.alt = \`AR preview of \${p.name}\`;
    $('#ar-modal').classList.add('open');
  }

  // Global Event Listeners
  function initEvents() {
    // Countdown ticker
    let secs = 4 * 3600 + 12 * 60 + 35;
    setInterval(() => {
      secs = secs > 0 ? secs - 1 : 4 * 3600 + 12 * 60 + 35;
      const h = String(Math.floor(secs / 3600)).padStart(2, '0');
      const m = String(Math.floor((secs % 3600) / 60)).padStart(2, '0');
      const s = String(secs % 60).padStart(2, '0');
      $('#drop-countdown').textContent = \`\${h}:\${m}:\${s}\`;
      if ($('#cd-h')) { $('#cd-h').textContent = h; $('#cd-m').textContent = m; $('#cd-s').textContent = s; }
    }, 1000);

    // Language switch
    $$('.lang-btn').forEach((btn) => {
      btn.onclick = () => {
        state.lang = btn.dataset.lang;
        safeSet('vc_lang', state.lang);
        applyI18n();
        navigate();
        renderCart();
      };
    });

    // Search
    $('#search-toggle-btn').onclick = () => $('#search-drawer').classList.toggle('open');
    $('#search-go-btn').onclick = () => {
      state.filters.search = $('#global-search-input').value.trim();
      window.location.hash = '#/shop';
    };

    // Hero 360
    const heroAngles = ['images/sneaker-neon-front.webp', 'images/sneaker-neon-side.webp', 'images/sneaker-neon-back.webp', 'images/sneaker-neon-top.webp'];
    const setHeroAngle = (idx) => {
      state.heroAngle = (idx + 4) % 4;
      const src = heroAngles[state.heroAngle];
      const img = $('#hero-360-img');
      img.src = src;
      img.setAttribute('data-baddy-image', src.replace('images/', '').replace('.webp', ''));
      $('#hero-angle-label').textContent = \`360° • \${state.heroAngle + 1}/4\`;
      $$('.angle-dot').forEach((d) => d.classList.toggle('active', Number(d.dataset.angle) === state.heroAngle));
    };
    $$('.angle-dot').forEach((d) => { d.onclick = () => setHeroAngle(Number(d.dataset.angle)); });
    attach360Drag($('#hero-360-stage'), (dir) => setHeroAngle(state.heroAngle + dir));

    // PDP 360 drag
    attach360Drag($('#pdp-stage'), (dir) => {
      const p = PRODUCTS.find((x) => x.id === state.currentProductId) || PRODUCTS[0];
      const len = p.images.length >= 4 ? p.images.length : 4;
      state.pdpAngle = (state.pdpAngle + dir + len) % len;
      const th = $$('.pdp-thumb')[state.pdpAngle];
      if (th) th.click();
    });

    // Category carousel jump
    $$('[data-cat-jump]').forEach((btn) => {
      btn.onclick = () => {
        state.filters.category = btn.dataset.catJump;
        window.location.hash = '#/shop';
      };
    });

    // Shop controls
    $('#filter-price-range').oninput = (e) => {
      state.filters.maxPrice = Number(e.target.value);
      $('#filter-price-val').textContent = state.filters.maxPrice;
      renderShop();
    };
    $('#filter-instock-chk').onchange = (e) => { state.filters.inStock = e.target.checked; renderShop(); };
    $('#shop-sort-select').onchange = (e) => { state.filters.sort = e.target.value; renderShop(); };
    $('#shop-load-more').onclick = () => { state.shopLimit += 8; renderShop(); };
    $('#reset-filters-btn').onclick = () => {
      state.filters = { category: 'all', maxPrice: 250, size: 'all', colour: 'all', inStock: false, sort: 'featured', search: '' };
      $('#filter-price-range').value = 250;
      $('#filter-price-val').textContent = '250';
      $('#filter-instock-chk').checked = false;
      renderShop();
    };

    // PDP actions
    $('#pdp-qty-dec').onclick = () => { state.pdpQty = Math.max(1, state.pdpQty - 1); $('#pdp-qty-val').textContent = state.pdpQty; };
    $('#pdp-qty-inc').onclick = () => { state.pdpQty += 1; $('#pdp-qty-val').textContent = state.pdpQty; };
    $('#pdp-add-btn').onclick = () => { addToCart(state.currentProductId, state.pdpQty, state.pdpSize, state.pdpColour); openCart(); };
    $('#sticky-atc-btn').onclick = () => { addToCart(state.currentProductId, state.pdpQty, state.pdpSize, state.pdpColour); openCart(); };
    $('#pdp-buy-btn').onclick = () => { addToCart(state.currentProductId, state.pdpQty, state.pdpSize, state.pdpColour); window.location.hash = '#/checkout'; };

    // PDP Accordions
    $$('[data-acc-btn]').forEach((btn) => {
      btn.onclick = () => btn.closest('.accordion-item').classList.toggle('open');
    });

    // PDP Size Finder
    $('#open-size-finder-btn').onclick = () => {
      const box = $('#pdp-size-finder');
      box.style.display = box.style.display === 'none' ? 'block' : 'none';
      state.sizeQuizStep = 0;
      const renderSQ = () => {
        if (state.sizeQuizStep >= 3) {
          box.innerHTML = \`<strong>\${state.lang === 'ru' ? 'Рекомендованный размер: US 9' : 'Recommended Fit: US 9'}</strong> <button type="button" class="btn btn-primary btn-sm" id="sq-apply" style="margin-left:8px;">\${state.lang === 'ru' ? 'Выбрать' : 'Select'}</button>\`;
          $('#sq-apply').onclick = () => {
            state.pdpSize = 'US 9';
            $$('[data-psize]').forEach((x) => x.classList.toggle('active', x.dataset.psize === 'US 9'));
            box.style.display = 'none';
          };
          return;
        }
        const steps = [
          { q: 'Foot width / Width preference?', opts: ['Narrow', 'Standard', 'Wide'] },
          { q: 'Usual sneaker fit?', opts: ['Snug', 'True to size', 'Roomy'] },
          { q: 'Primary use?', opts: ['Daily street', 'Running', 'Layering'] }
        ];
        box.innerHTML = \`<p style="font-weight:700;margin:0 0 8px;">\${steps[state.sizeQuizStep].q}</p><div class="chip-row">\${steps[state.sizeQuizStep].opts.map((o) => \`<button type="button" class="filter-chip" data-sqo>\${o}</button>\`).join('')}</div>\`;
        $$('[data-sqo]', box).forEach((b) => { b.onclick = () => { state.sizeQuizStep += 1; renderSQ(); }; });
      };
      renderSQ();
    };

    // Global delegated clicks for Quick Add & Wishlist
    document.addEventListener('click', (e) => {
      const qa = e.target.closest('[data-quick-add]');
      if (qa) addToCart(qa.dataset.quickAdd, 1);
      const w = e.target.closest('[data-wish]');
      if (w) {
        const id = w.dataset.wish;
        const idx = state.wishlist.indexOf(id);
        if (idx >= 0) state.wishlist.splice(idx, 1);
        else state.wishlist.push(id);
        safeSet('vc_wishlist', state.wishlist);
        w.classList.toggle('active', state.wishlist.includes(id));
        showToast(state.wishlist.includes(id) ? (state.lang === 'ru' ? 'Добавлено в избранное' : 'Saved to wishlist') : (state.lang === 'ru' ? 'Удалено из избранного' : 'Removed from wishlist'));
      }
    });

    // Cart Drawer & Promo
    $('#cart-open-btn').onclick = openCart;
    $('#mobile-cart-btn').onclick = openCart;
    $('#cart-close-btn').onclick = closeCart;
    $('#cart-backdrop').onclick = (e) => { if (e.target === $('#cart-backdrop')) closeCart(); };
    $('#cart-checkout-btn').onclick = () => { closeCart(); window.location.hash = '#/checkout'; };
    $('#cart-promo-form').onsubmit = (e) => {
      e.preventDefault();
      const code = $('#cart-promo-input').value.trim().toUpperCase();
      if (['VIBE15', 'NEON10', 'FREESHIP'].includes(code)) {
        state.promo = code;
        renderCart();
        showToast(\`\${code} \${state.lang === 'ru' ? 'применён' : 'applied'}\`);
      } else {
        showToast(state.lang === 'ru' ? 'Неверный промокод' : 'Invalid promo code');
      }
    };

    // Newsletter validation
    $('#newsletter-form').onsubmit = (e) => {
      e.preventDefault();
      const form = $('#newsletter-form');
      const email = $('#newsletter-email').value.trim();
      if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) {
        $('#newsletter-err').textContent = state.lang === 'ru' ? 'Введите корректный email' : 'Please enter a valid email address.';
        return;
      }
      $('#newsletter-err').textContent = '';
      const done = () => {
        $('#newsletter-email').value = '';
        showToast(state.lang === 'ru' ? 'Вы подписаны на Hyper-Drop!' : 'Subscribed to Hyper-Drop early access!');
      };
      const sending = typeof window.siteLead === 'function' ? window.siteLead(form, { type: 'newsletter', email }) : null;
      if (!sending) { done(); return; }
      const btn = form.querySelector('button[type="submit"]');
      if (btn) btn.disabled = true;
      sending.then(done, () => { $('#newsletter-err').textContent = state.lang === 'ru' ? 'Не удалось отправить. Попробуйте ещё раз.' : 'Could not send. Please try again.'; })
        .finally(() => { if (btn) btn.disabled = false; });
    };

    // AR Triggers
    $('#header-ar-btn').onclick = () => openARWithProduct(state.currentProductId);
    $('#hero-ar-trigger').onclick = () => openARWithProduct('vibe-boost-max-neon');
    $('#teaser-open-ar').onclick = () => openARWithProduct('vibe-boost-max-neon');
    $('#pdp-ar-btn').onclick = () => openARWithProduct(state.currentProductId);
    $('#info-modal-close').onclick = () => $('#info-modal').classList.remove('open');

    // Lookbook Kinetic Clip toggle
    $('#kinetic-toggle-btn').onclick = () => {
      const clip = $('#kinetic-clip');
      clip.classList.toggle('paused');
      $('#kinetic-toggle-btn').textContent = clip.classList.contains('paused') ? t('play_reel') : t('pause_reel');
    };

    window.addEventListener('hashchange', navigate);
    window.addEventListener('popstate', navigate);
  }

  initARModal();
  initEvents();
  applyI18n();
  renderCart();
  navigate();
})();
<\/script>
</body>
</html>`,E={background:"#FFFFFF",surface:"#F6F4FF",text:"#0B0B12",primary:"#FF5A1F",accent:"#7C3AED",secondary:"#F6F4FF",muted:"#5B5B6B"},pn={id:"vibe-cart",category:"ecommerce",name:{en:"VIBE CART",ru:"VIBE CART"},description:{en:"Neon-pastel sneaker & streetwear drop store: storefront, shop with filters, product page with 360° view, lookbook, journal, checkout and account.",ru:"Магазин кроссовок и уличной одежды в неоново-пастельной эстетике: витрина, каталог с фильтрами, карточка с обзором 360°, лукбук, журнал, оформление заказа и личный кабинет."},build:_};function un(){if(b.hero.variants.includes(l))return;const t=w.hero,e=P["vibe-cart"],n=Q;e&&N("vibe-cart",n,e);const r=j(V,q,X,Object.keys(u),B,e?{manifest:n,hints:e,defaultColors:E}:void 0);w.hero=(s,c)=>s.variant===l?r(s,c):t(s,c),b.hero.variants.push(l),F.hero=new Set([...F.hero??[],l])}function _(t={}){if(!b.hero.variants.includes(l))throw new Error("VIBE CART runtime is not registered yet");const e=I(n=>({id:"vibe-cart",name:"VIBE CART",preset:"midnight",noHeader:!0,org:{type:"Organization",name:"VIBE CART",address:"Jakarta, Indonesia"},nav:[],pages:[{slug:"",title:["VIBE CART — Hyper-Drop Sneakers & Streetwear","VIBE CART — кроссовки и уличная одежда, лимитированный дроп"],description:["VIBE CART — neon-pastel sneaker and streetwear store with limited drops, 360° product view, AR try-on, lookbook, cart and checkout.","VIBE CART — магазин кроссовок и уличной одежды: лимитированные дропы, обзор 360°, AR-примерка, лукбук, корзина и оформление заказа."],sections:[["hero",{variant:l}]]}],forms:[{id:A,endpoint:"",notifyEmail:"",submitLabel:n("Complete Order","Оформить заказ"),successMessage:n("Drop Secured!","Спасибо за заказ!"),fields:[{name:"type",type:"text",label:n("Request type","Тип запроса"),required:!1,maxLength:40},{name:"name",type:"text",label:n("Name","Имя"),required:!1,maxLength:160},{name:"email",type:"email",label:n("Email","Email"),required:!0,maxLength:160},{name:"address",type:"text",label:n("Address","Адрес"),required:!1,maxLength:300},{name:"payment",type:"text",label:n("Payment method","Способ оплаты"),required:!1,maxLength:60},{name:"items",type:"textarea",label:n("Items","Товары"),required:!1,maxLength:1e3},{name:"total",type:"text",label:n("Total","Итого"),required:!1,maxLength:40}]}],themePatch:{colors:{...E}}}),t);e.layout.footer=null;for(const[n,r]of Object.entries(u))e.assets.push({path:"/assets/img/vibe-cart-"+n+".webp",mime:"image/webp",data:r});return e}export{_ as buildVibeCart,un as registerVibeCart,pn as vibeCart};
