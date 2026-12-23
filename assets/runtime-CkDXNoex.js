const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./photos--kz4opf7.js","./catalogue-series-CgJaKH7p.js","./vendor-zod-BacIF-hl.js"])))=>i.map(i=>d[i]);
import{d as L,_ as R,f as O,S as m,b as D}from"./catalogue-series-CgJaKH7p.js";import{e as N,t as B,r as P,h as F}from"./provenance-BtAYArGp.js";import{R as A}from"./library-Dsn-VuJL.js";import{B as k}from"./catalogue-variants-BVmlqknR.js";import{l as U}from"./lead-client-C2lMs7fM.js";import{r as M}from"./kit-D0EQXiVH.js";import{K as z}from"./kit-hints-6k-hdP3N.js";import{p as H}from"./preview-photos-CNdBDU4D.js";import{r as V}from"./shop-kit-BUXOKw5S.js";import"./vendor-zod-BacIF-hl.js";import"./kit-dom-bridge-TAPRgYDW.js";const s="neo-labs",w="neo-order";function W(t){return t.replaceAll("images/","/assets/img/neo-labs-")}function G(t,e,n,o=[],l="",c){const h=W(n),b=[...h.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map(v=>v[1]).join(`
`),f=h.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1]??"",x="safeGetStorage(STORAGE_LANG_KEY, 'en')";if(!f.includes(x))throw new Error("neo-labs: language init marker not found");const a=t,r=e;return function(y,d){const p=H("neo-labs",o,d),u=d.lead(w),E=f.replace(x,d.locale==="ru"?"'ru'":"'en'"),S=u?E.replaceAll(" data-lead-slot>",Object.entries(u.attrs).map(([T,I])=>` ${T}="${N(I)}"`).join("")+">"+B(u.hidden)):E.replaceAll(" data-lead-slot>",">"),i=V("neo-labs",y,d,o,S,c);return a("div",{id:"neo-labs","data-wb-section":d.editable?y.id:void 0},[p.script?a("script",{},[r(p.script)]):null,b?a("style",{},[r(p.resolve(b))]):null,i.extraCss?a("style",{},[r(i.extraCss)]):null,i.kitScript?a("script",{},[r(i.kitScript)]):null,l?a("script",{},[r(l)]):null,r(p.resolve(i.markup)),i.bridgeScript?a("script",{},[r(i.bridgeScript)]):null])}}let g={"audio-stack":"UklGRgAAAABXRUJQVlA4IA==","curved-oled":"UklGRgAAAABXRUJQVlA4IA==","electric-kettle":"UklGRgAAAABXRUJQVlA4IA==","espresso-back":"UklGRgAAAABXRUJQVlA4IA==","espresso-front":"UklGRgAAAABXRUJQVlA4IA==","espresso-side":"UklGRgAAAABXRUJQVlA4IA==","espresso-top":"UklGRgAAAABXRUJQVlA4IA==",headphones:"UklGRgAAAABXRUJQVlA4IA==","lifestyle-interior":"UklGRgAAAABXRUJQVlA4IA==","modular-speaker":"UklGRgAAAABXRUJQVlA4IA==","oled-exploded":"UklGRgAAAABXRUJQVlA4IA==","robot-vacuum":"UklGRgAAAABXRUJQVlA4IA==","robotic-arm":"UklGRgAAAABXRUJQVlA4IA==","smart-art-frame":"UklGRgAAAABXRUJQVlA4IA==","smart-fridge":"UklGRgAAAABXRUJQVlA4IA==","smart-toaster":"UklGRgAAAABXRUJQVlA4IA==","studio-monitor":"UklGRgAAAABXRUJQVlA4IA==",turntable:"UklGRgAAAABXRUJQVlA4IA==","window-robot":"UklGRgAAAABXRUJQVlA4IA=="};L("src/catalogue/neo-labs/photos.js",()=>R(()=>import("./photos--kz4opf7.js"),__vite__mapDeps([0,1,2]),import.meta.url).then(t=>{g=O(g,t.photos)}));const q=1,Y=JSON.parse('[{"k":"nav_home","page":"all","en":"Home","ru":"Главная"},{"k":"nav_catalog","page":"all","en":"Catalog","ru":"Каталог"},{"k":"nav_product","page":"all","en":"Spatial OLED","ru":"OLED-дисплей"},{"k":"nav_dashboard","page":"all","en":"Dashboard","ru":"Кабинет"},{"k":"log_in","page":"all","en":"Log in","ru":"Войти"},{"k":"sign_up","page":"all","en":"Sign Up","ru":"Регистрация"},{"k":"cart_btn","page":"all","en":"CART","ru":"КОРЗИНА"},{"k":"hero_badge","page":"all","en":"DROP 01 // TRANSPARENT CHASSIS ARCHITECTURE","ru":"РЕЛИЗ 01 // АРХИТЕКТУРА ПРОЗРАЧНЫХ КОРПУСОВ"},{"k":"hero_title","page":"all","en":"NEO / LABS // ARCHI­TECTURAL TECH // DROP 01","ru":"NEO / LABS // АРХИТЕКТУРНАЯ ТЕХНИКА // DROP 01"},{"k":"hero_search","page":"all","en":"Explore the spec matrix","ru":"Открыть матрицу характеристик"},{"k":"hero_subtitle","page":"all","en":"Precision domestic robotics, modular acoustics, and transparent polycarbonate appliances engineered with exposed titanium internals.","ru":"Прецизионная домашняя робототехника, модульная акустика и техника в корпусах из оптического поликарбоната с открытыми титановыми узлами."},{"k":"hero_cta_primary","page":"all","en":"EXPLORE SPEC MATRIX","ru":"ОТКРЫТЬ МАТРИЦУ МОДЕЛЕЙ"},{"k":"hero_cta_secondary","page":"all","en":"INSPECT NEO-01 CORE","ru":"ИЗУЧИТЬ NEO-01 CORE"},{"k":"kinetic_label","page":"all","en":"Extraction pressure","ru":"Давление экстракции"},{"k":"tag_boiler","page":"all","en":"Dual quartz thermoblock","ru":"Двойной кварцевый термоблок"},{"k":"tag_chassis","page":"all","en":"Optical polycarbonate shell","ru":"Корпус из оптического поликарбоната"},{"k":"orb_label","page":"all","en":"Interactive view","ru":"Интерактивный обзор"},{"k":"angle_front","page":"all","en":"01 // FRONT 3/4","ru":"01 // РАКУРС 3/4"},{"k":"angle_side","page":"all","en":"02 // PROFILE","ru":"02 // ПРОФИЛЬ"},{"k":"angle_back","page":"all","en":"03 // REAR MANIFOLD","ru":"03 // ЗАДНИЙ КОЛЛЕКТОР"},{"k":"angle_top","page":"all","en":"04 // TOP ARRAY","ru":"04 // ВЕРХНЯЯ ПАНЕЛЬ"},{"k":"trending_kicker","page":"all","en":"ALLOCATION LIVE // BATCH 01","ru":"АКТУАЛЬНАЯ КВОТА // ПАРТИЯ 01"},{"k":"trending_title","page":"all","en":"TRENDING ARCHITECTURAL DROPS","ru":"КЛЮЧЕВЫЕ МОДУЛИ РЕЛИЗА"},{"k":"view_all_btn","page":"all","en":"VIEW ALL 14 MODULES →","ru":"ВСЕ 14 МОДУЛЕЙ →"},{"k":"metric_1","page":"all","en":"DROP 01 ARCHITECTURAL UNITS","ru":"АРХИТЕКТУРНЫХ МОДУЛЕЙ В СЕРИИ"},{"k":"metric_2","page":"all","en":"OPTICAL CHASSIS CLARITY","ru":"ОПТИЧЕСКАЯ ПРОЗРАЧНОСТЬ"},{"k":"metric_3","page":"all","en":"ACOUSTIC NOISE FLOOR","ru":"ПОРОГ АКУСТИЧЕСКОГО ШУМА"},{"k":"metric_4","page":"all","en":"MODULAR HARDWARE WARRANTY","ru":"МОДУЛЬНАЯ ГАРАНТИЯ"},{"k":"inspector_kicker","page":"all","en":"INTERNAL TELEMETRY // X-RAY","ru":"ВНУТРЕННЯЯ ТЕЛЕМЕТРИЯ // РЕНТГЕН"},{"k":"inspector_title","page":"all","en":"EXPOSED COMPONENT ARCHITECTURE","ru":"ОТКРЫТАЯ КОМПОНЕНТНАЯ АРХИТЕКТУРА"},{"k":"part_1_name","page":"all","en":"Anti-Static Optical Polycarbonate","ru":"Антистатический оптический поликарбонат"},{"k":"part_2_name","page":"all","en":"CNC Grade-5 Matte Titanium Heat Sinks","ru":"Фрезерованные радиаторы из титана Grade-5"},{"k":"part_3_name","page":"all","en":"Matter-over-Thread & Ultra-Wideband Mesh","ru":"Протокол Matter-over-Thread и UWB-сеть"},{"k":"lifestyle_badge","page":"all","en":"SPATIAL INTEGRATION // ENVIRONMENT 01","ru":"ПРОСТРАНСТВЕННАЯ ИНТЕГРАЦИЯ // СРЕДА 01"},{"k":"lifestyle_title","page":"all","en":"DESIGNED TO DISSOLVE INTO ARCHITECTURAL SPACE","ru":"СОЗДАНО ДЛЯ РАСТВОРЕНИЯ В АРХИТЕКТУРЕ ИНТЕРЬЕРА"},{"k":"lifestyle_desc","page":"all","en":"Every NEO / LABS unit harmonizes with travertine, brushed aluminum, and raw concrete—turning utility hardware into kinetic sculpture.","ru":"Каждое устройство NEO / LABS органично сочетается с травертином, шлифованным алюминием и бетоном, превращая бытовые приборы в кинетическую скульптуру."},{"k":"lifestyle_cta","page":"all","en":"EXPERIENCE HORIZON OLED","ru":"ИЗУЧИТЬ HORIZON OLED"},{"k":"catalog_kicker","page":"all","en":"COMPLETE INVENTORY // 14 UNITS","ru":"ПОЛНЫЙ РЕЕСТР // 14 УСТРОЙСТВ"},{"k":"catalog_title","page":"all","en":"CATALOG // INTERACTIVE SPEC MATRIX","ru":"КАТАЛОГ // ИНТЕРАКТИВНАЯ МАТРИЦА"},{"k":"cat_all","page":"all","en":"ALL SYSTEMS","ru":"ВСЕ СИСТЕМЫ"},{"k":"cat_robotics","page":"all","en":"ROBOTICS","ru":"РОБОТОТЕХНИКА"},{"k":"cat_audio","page":"all","en":"MODULAR AUDIO","ru":"МОДУЛЬНОЕ АУДИО"},{"k":"cat_displays","page":"all","en":"SMART DISPLAYS","ru":"УМНЫЕ ДИСПЛЕИ"},{"k":"cat_appliances","page":"all","en":"APPLIANCES","ru":"ТЕХНИКА ДЛЯ ДОМА"},{"k":"filter_price","page":"all","en":"MAX PRICE","ru":"МАКС. ЦЕНА"},{"k":"filter_noise","page":"all","en":"ACOUSTIC CEILING","ru":"УРОВЕНЬ ШУМА"},{"k":"filter_conn","page":"all","en":"PROTOCOL / CONNECTIVITY","ru":"ПРОТОКОЛ СВЯЗИ"},{"k":"filter_sort","page":"all","en":"SORT MATRIX","ru":"СОРТИРОВКА"},{"k":"view_assembled","page":"all","en":"ASSEMBLED CHASSIS","ru":"СОБРАННЫЙ КОРПУС"},{"k":"view_exploded","page":"all","en":"EXPLODED LAYER VIEW","ru":"ПОСЛОЙНАЯ СХЕМА (EXPLODED)"},{"k":"ar_btn","page":"all","en":"AR SPATIAL QR","ru":"AR-ПРОЕКЦИЯ QR"},{"k":"select_config","page":"all","en":"SELECT CONFIGURATION / DIMENSION","ru":"ВЫБЕРИТЕ КОНФИГУРАЦИЮ / ДИАГОНАЛЬ"},{"k":"acquire_cta","page":"all","en":"ACQUIRE // ADD TO SYSTEM","ru":"ДОБАВИТЬ В СИСТЕМУ"},{"k":"acc_specs","page":"all","en":"01 // ARCHITECTURAL SPECIFICATIONS","ru":"01 // АРХИТЕКТУРНЫЕ ХАРАКТЕРИСТИКИ"},{"k":"acc_delivery","page":"all","en":"02 // WHITE-GLOVE SPATIAL DELIVERY","ru":"02 // БЕРЕЖНАЯ ДОСТАВКА И ИНСТАЛЛЯЦИЯ"},{"k":"acc_delivery_body","page":"all","en":"Complimentary insured architectural courier delivery on orders over $2,500. Includes unpacking, room placement, calibration, and eco-crate retrieval.","ru":"Бесплатная застрахованная доставка курьерской службой при заказе от $2,500. Включает распаковку, установку по уровню и калибровку."},{"k":"acc_warranty","page":"all","en":"03 // 5-YEAR MODULAR HARDWARE WARRANTY","ru":"03 // 5 ЛЕТ МОДУЛЬНОЙ ГАРАНТИИ"},{"k":"acc_warranty_body","page":"all","en":"Every subsystem is serialized and modular. Hot-swappable power boards and sensor arrays ship within 24 hours anywhere in our service network.","ru":"Каждый узел имеет серийный номер и модульную конструкцию. Сменные силовые платы и сенсорные блоки доставляются в течение 24 часов."},{"k":"related_title","page":"all","en":"COMPATIBLE ECOSYSTEM MODULES","ru":"СОВМЕСТИМЫЕ МОДУЛИ ЭКОСИСТЕМЫ"},{"k":"checkout_kicker","page":"all","en":"ENCRYPTED DISPATCH // DROP 01","ru":"ШИФРОВАННЫЙ ЗАКАЗ // DROP 01"},{"k":"checkout_title","page":"all","en":"SYSTEM ACQUISITION // CHECKOUT","ru":"ОФОРМЛЕНИЕ СИСТЕМЫ"},{"k":"ship_heading","page":"all","en":"01 // SPATIAL DESTINATION","ru":"01 // АДРЕС ИНСТАЛЛЯЦИИ"},{"k":"pay_heading","page":"all","en":"02 // SETTLEMENT METHOD","ru":"02 // СПОСОБ ОПЛАТЫ"},{"k":"place_order_btn","page":"all","en":"AUTHORIZE & DISPATCH ORDER","ru":"ПОДТВЕРДИТЬ И ОТПРАВИТЬ ЗАКАЗ"},{"k":"order_manifest","page":"all","en":"ORDER MANIFEST","ru":"СПЕЦИФИКАЦИЯ ЗАКАЗА"},{"k":"subtotal_lbl","page":"all","en":"SUBTOTAL","ru":"ПОДЫТОГ"},{"k":"shipping_lbl","page":"all","en":"WHITE-GLOVE COURIER","ru":"КУРЬЕРСКАЯ ДОСТАВКА"},{"k":"total_lbl","page":"all","en":"TOTAL","ru":"ИТОГО"},{"k":"dash_kicker","page":"all","en":"NODE OPERATOR // ONLINE","ru":"ОПЕРАТОР УЗЛА // В СЕТИ"},{"k":"dash_title","page":"all","en":"SYSTEM DASHBOARD // TELEMETRY","ru":"ПАНЕЛЬ УПРАВЛЕНИЯ // ТЕЛЕМЕТРИЯ"},{"k":"ping_btn","page":"all","en":"PING HARDWARE NODES","ru":"ОПРОСИТЬ УЗЛЫ"},{"k":"owned_devices_title","page":"all","en":"ACTIVE REGISTERED HARDWARE","ru":"АКТИВНЫЕ ЗАРЕГИСТРИРОВАННЫЕ УСТРОЙСТВА"},{"k":"orders_history_title","page":"all","en":"DISPATCH & ACQUISITION LOG","ru":"ЖУРНАЛ ЗАКАЗОВ И ЛОГИСТИКИ"},{"k":"smart_cart_title","page":"all","en":"Smart Cart","ru":"Умная корзина"},{"k":"ship_label","page":"all","en":"Progressive Free Delivery","ru":"Бесплатная доставка по порогу"},{"k":"apply_btn","page":"all","en":"APPLY","ru":"ПРИМЕНИТЬ"},{"k":"est_total","page":"all","en":"ESTIMATED TOTAL","ru":"ПРЕДВАРИТЕЛЬНЫЙ ИТОГ"},{"k":"checkout_cta","page":"all","en":"PROCEED TO CHECKOUT","ru":"ПЕРЕЙТИ К ОФОРМЛЕНИЮ"},{"k":"ar_modal_title","page":"all","en":"PROJECT IN YOUR SPACE","ru":"ПРОЕКЦИЯ В ВАШЕМ ИНТЕРЬЕРЕ"},{"k":"ar_modal_desc","page":"all","en":"Scan with iOS or Android camera to anchor a 1:1 scale transparent 3D model onto your floor or tabletop.","ru":"Наведите камеру смартфона, чтобы разместить прозрачную 3D-модель в масштабе 1:1 в вашей комнате."},{"k":"ar_sim_btn","page":"all","en":"SIMULATE AR CALIBRATION","ru":"ЗАПУСТИТЬ AR-КАЛИБРОВКУ"},{"k":"close_btn","page":"all","en":"CLOSE","ru":"ЗАКРЫТЬ"},{"k":"m_home","page":"all","en":"Home","ru":"Главная"},{"k":"m_catalog","page":"all","en":"Catalog","ru":"Каталог"},{"k":"m_product","page":"all","en":"Product","ru":"Обзор"},{"k":"m_cart","page":"all","en":"Cart","ru":"Корзина"},{"k":"m_dash","page":"all","en":"Dashboard","ru":"Пульт"},{"k":"footer_copy","page":"all","en":"ARCHITECTURAL HARDWARE & SPATIAL SYSTEMS. ALL UNITS SERIALIZED.","ru":"АРХИТЕКТУРНАЯ ТЕХНИКА И ПРОСТРАНСТВЕННЫЕ СИСТЕМЫ. ВСЕ УСТРОЙСТВА СЕРИАЛИЗОВАНЫ."},{"k":"sel:#neo-labs > header > div > a > span:nth-of-type(1)","page":"all","en":"N/L","ru":"N/L"},{"k":"sel:#neo-labs > header > div > a > span:nth-of-type(2)","page":"all","en":"NEO / LABS","ru":"NEO / LABS"},{"k":"sel:#neo-labs > header > div > div > div > button:nth-of-type(1)","page":"all","en":"EN","ru":"EN"},{"k":"sel:#neo-labs > header > div > div > div > button:nth-of-type(2)","page":"all","en":"RU","ru":"RU"},{"k":"sel:#barReadout","page":"all","en":"9.0 BAR","ru":"9.0 BAR"},{"k":"sel:#tempReadout","page":"all","en":"93.5°C // PID LOCKED","ru":"93.5°C // PID LOCKED"},{"k":"sel:#metricsStrip > div:nth-of-type(1) > div:nth-of-type(1)","page":"all","en":"14 MODULES","ru":"14 MODULES"},{"k":"sel:#metricsStrip > div:nth-of-type(3) > div:nth-of-type(1)","page":"all","en":"18 dBA","ru":"18 dBA"},{"k":"sel:#metricsStrip > div:nth-of-type(4) > div:nth-of-type(1)","page":"all","en":"5 YRS","ru":"5 YRS"},{"k":"sel:#inspectorCode","page":"all","en":"SPEC // MAT-PC-09","ru":"SPEC // MAT-PC-09"},{"k":"sel:#hotspotTag","page":"all","en":"LAYER 01 // PANEL","ru":"LAYER 01 // PANEL"},{"k":"sel:#detailSpecPower","page":"all","en":"145W","ru":"145W"},{"k":"sel:#detailSpecNoise","page":"all","en":"0 dBA","ru":"0 dBA"},{"k":"sel:#detailSpecConn","page":"all","en":"Wi-Fi 7 / UWB","ru":"Wi-Fi 7 / UWB"},{"k":"sel:#paymentMethodGroup > button:nth-of-type(2)","page":"all","en":"TITANIUM CARD •••• 4092","ru":"TITANIUM CARD •••• 4092"},{"k":"sel:#paymentMethodGroup > button:nth-of-type(3)","page":"all","en":"USDC / ETH WALLET","ru":"USDC / ETH WALLET"},{"k":"sel:#chkShipping","page":"all","en":"FREE","ru":"FREE"},{"k":"sel:#arModal > div > span","page":"all","en":"SPATIAL AR // LIDAR PREVIEW","ru":"SPATIAL AR // LIDAR PREVIEW"},{"k":"sel:#neo-labs > footer > div > div:nth-of-type(1) > div > span:nth-of-type(1)","page":"all","en":"N/L","ru":"N/L"},{"k":"sel:#neo-labs > footer > div > div:nth-of-type(1) > div > span:nth-of-type(2)","page":"all","en":"NEO / LABS // DROP 01","ru":"NEO / LABS // DROP 01"},{"k":"txt:Appliances","page":"all","en":"Appliances","ru":"Техника для дома"},{"k":"txt:NL-ESP-01 // ★ 4.9","page":"all","en":"NL-ESP-01 // ★ 4.9","ru":"NL-ESP-01 // ★ 4.9"},{"k":"txt:NEO-01 Espresso Core","page":"all","en":"NEO-01 Espresso Core","ru":"Кофемашина NEO-01 Espresso Core"},{"k":"txt:Transparent optical polycarbonate espresso machine with analog pressure gauge and CNC titanium grouphead.","page":"all","en":"Transparent optical polycarbonate espresso machine with analog pressure gauge and CNC titanium grouphead.","ru":"Эспрессо-машина в прозрачном оптическом поликарбонате с аналоговым манометром и фрезерованной титановой группой."},{"k":"txt:1450W","page":"all","en":"1450W","ru":"1450W"},{"k":"txt:42 dBA","page":"all","en":"42 dBA","ru":"42 dBA"},{"k":"txt:Thread / Wi-Fi 7","page":"all","en":"Thread / Wi-Fi 7","ru":"Thread / Wi-Fi 7"},{"k":"txt:INSPECT","page":"all","en":"INSPECT","ru":"ОБЗОР"},{"k":"txt:+ SYSTEM","page":"all","en":"+ SYSTEM","ru":"+ В СИСТЕМУ"},{"k":"txt:Smart Displays","page":"all","en":"Smart Displays","ru":"Умные дисплеи"},{"k":"txt:NL-DSP-09 // ★ 5.0","page":"all","en":"NL-DSP-09 // ★ 5.0","ru":"NL-DSP-09 // ★ 5.0"},{"k":"txt:Robotics","page":"all","en":"Robotics","ru":"Робототехника"},{"k":"txt:NL-ROB-02 // ★ 4.8","page":"all","en":"NL-ROB-02 // ★ 4.8","ru":"NL-ROB-02 // ★ 4.8"},{"k":"txt:AeroBot V2 Autonomous Sweeper","page":"all","en":"AeroBot V2 Autonomous Sweeper","ru":"Робот-пылесос AeroBot V2"},{"k":"txt:Low-profile autonomous floor sweeper with solid-state LiDAR dome and exposed cyclone turbine.","page":"all","en":"Low-profile autonomous floor sweeper with solid-state LiDAR dome and exposed cyclone turbine.","ru":"Низкопрофильный робот-пылесос с твердотельным лидаром и открытой циклонной турбиной."},{"k":"txt:65W","page":"all","en":"65W","ru":"65W"},{"k":"txt:24 dBA","page":"all","en":"24 dBA","ru":"24 dBA"},{"k":"txt:Thread / UWB","page":"all","en":"Thread / UWB","ru":"Thread / UWB"},{"k":"txt:Modular Audio","page":"all","en":"Modular Audio","ru":"Модульное аудио"},{"k":"txt:NL-AUD-05 // ★ 4.9","page":"all","en":"NL-AUD-05 // ★ 4.9","ru":"NL-AUD-05 // ★ 4.9"},{"k":"txt:SonicCore Modular Monitor","page":"all","en":"SonicCore Modular Monitor","ru":"Модульный монитор SonicCore"},{"k":"txt:Acoustic-damped transparent enclosure housing a beryllium tweeter and long-throw carbon woofer.","page":"all","en":"Acoustic-damped transparent enclosure housing a beryllium tweeter and long-throw carbon woofer.","ru":"Прозрачный демпфированный корпус с бериллиевым твитером и длинноходным карбоновым вуфером."},{"k":"txt:180W","page":"all","en":"180W","ru":"180W"},{"k":"txt:Balanced XLR / Wi-Fi 7","page":"all","en":"Balanced XLR / Wi-Fi 7","ru":"Balanced XLR / Wi-Fi 7"},{"k":"txt:NL-ROB-03 // ★ 5.0","page":"all","en":"NL-ROB-03 // ★ 5.0","ru":"NL-ROB-03 // ★ 5.0"},{"k":"txt:KineArm Desktop Manipulator","page":"all","en":"KineArm Desktop Manipulator","ru":"Робо-манипулятор KineArm Desktop"},{"k":"txt:6-axis articulated studio robotic arm with harmonic drive actuators in transparent housings.","page":"all","en":"6-axis articulated studio robotic arm with harmonic drive actuators in transparent housings.","ru":"Шестиосевой студийный робот-манипулятор с волновыми приводами в прозрачных корпусах."},{"k":"txt:120W","page":"all","en":"120W","ru":"120W"},{"k":"txt:22 dBA","page":"all","en":"22 dBA","ru":"22 dBA"},{"k":"txt:Wi-Fi 7 / USB-C","page":"all","en":"Wi-Fi 7 / USB-C","ru":"Wi-Fi 7 / USB-C"},{"k":"txt:NL-APP-12 // ★ 4.9","page":"all","en":"NL-APP-12 // ★ 4.9","ru":"NL-APP-12 // ★ 4.9"},{"k":"txt:CryoVault Monolith Refrigerator","page":"all","en":"CryoVault Monolith Refrigerator","ru":"Холодильник CryoVault Monolith"},{"k":"txt:Electrochromic smart-tint glass refrigerator with matte titanium doors and exposed inverter compressor.","page":"all","en":"Electrochromic smart-tint glass refrigerator with matte titanium doors and exposed inverter compressor.","ru":"Холодильник с электрохромным тонируемым стеклом, матовыми титановыми дверцами и открытым инверторным компрессором."},{"k":"txt:210W","page":"all","en":"210W","ru":"210W"},{"k":"txt:29 dBA","page":"all","en":"29 dBA","ru":"29 dBA"},{"k":"txt:NL-ROB-04 // ★ 4.7","page":"all","en":"NL-ROB-04 // ★ 4.7","ru":"NL-ROB-04 // ★ 4.7"},{"k":"txt:GlassGlide Window Crawler","page":"all","en":"GlassGlide Window Crawler","ru":"Робот-мойщик окон GlassGlide"},{"k":"txt:Ultrasonic dual-mist glass cleaning robot with transparent vacuum impeller core.","page":"all","en":"Ultrasonic dual-mist glass cleaning robot with transparent vacuum impeller core.","ru":"Ультразвуковой робот для мойки окон с двойным распылением и прозрачным вакуумным импеллером."},{"k":"txt:80W","page":"all","en":"80W","ru":"80W"},{"k":"txt:38 dBA","page":"all","en":"38 dBA","ru":"38 dBA"},{"k":"txt:Thread / BLE","page":"all","en":"Thread / BLE","ru":"Thread / BLE"},{"k":"txt:NL-AUD-06 // ★ 5.0","page":"all","en":"NL-AUD-06 // ★ 5.0","ru":"NL-AUD-06 // ★ 5.0"},{"k":"txt:AetherStack Hi-Fi Amplifier","page":"all","en":"AetherStack Hi-Fi Amplifier","ru":"Усилитель AetherStack Hi-Fi"},{"k":"txt:Modular stacked reference amplifier with illuminated gold-trace PCBs and CNC heatsink fins.","page":"all","en":"Modular stacked reference amplifier with illuminated gold-trace PCBs and CNC heatsink fins.","ru":"Модульный эталонный усилитель-стек с подсвеченными платами с золотыми дорожками и фрезерованными радиаторами."},{"k":"txt:320W","page":"all","en":"320W","ru":"320W"},{"k":"txt:Balanced XLR / Optical","page":"all","en":"Balanced XLR / Optical","ru":"Balanced XLR / Optical"},{"k":"txt:NL-AUD-07 // ★ 4.9","page":"all","en":"NL-AUD-07 // ★ 4.9","ru":"NL-AUD-07 // ★ 4.9"},{"k":"txt:LucidPhones Open-Back Planar","page":"all","en":"LucidPhones Open-Back Planar","ru":"Наушники LucidPhones Planar"},{"k":"txt:Open-back planar magnetic reference headphones with visible neodymium magnet arrays.","page":"all","en":"Open-back planar magnetic reference headphones with visible neodymium magnet arrays.","ru":"Эталонные открытые планарно-магнитные наушники с видимыми массивами неодимовых магнитов."},{"k":"txt:15W","page":"all","en":"15W","ru":"15W"},{"k":"txt:Balanced XLR / UWB","page":"all","en":"Balanced XLR / UWB","ru":"Balanced XLR / UWB"},{"k":"txt:NL-AUD-08 // ★ 4.9","page":"all","en":"NL-AUD-08 // ★ 4.9","ru":"NL-AUD-08 // ★ 4.9"},{"k":"txt:VortexDeck Direct-Drive Turntable","page":"all","en":"VortexDeck Direct-Drive Turntable","ru":"Проигрыватель винила VortexDeck"},{"k":"txt:Quartz-locked direct-drive turntable with frosted acrylic platter and carbon tonearm.","page":"all","en":"Quartz-locked direct-drive turntable with frosted acrylic platter and carbon tonearm.","ru":"Проигрыватель с прямым приводом и кварцевой стабилизацией, матовым акриловым диском и карбоновым тонармом."},{"k":"txt:35W","page":"all","en":"35W","ru":"35W"},{"k":"txt:14 dBA","page":"all","en":"14 dBA","ru":"14 dBA"},{"k":"txt:NL-DSP-10 // ★ 4.8","page":"all","en":"NL-DSP-10 // ★ 4.8","ru":"NL-DSP-10 // ★ 4.8"},{"k":"txt:Prism27 Studio Reference Display","page":"all","en":"Prism27 Studio Reference Display","ru":"Студийный монитор Prism27 5K"},{"k":"txt:27-inch 5K 120Hz reference monitor with counterbalanced transparent spine and milled titanium stand.","page":"all","en":"27-inch 5K 120Hz reference monitor with counterbalanced transparent spine and milled titanium stand.","ru":"Эталонный 27-дюймовый монитор 5K 120 Гц с уравновешенной прозрачной стойкой и фрезерованной титановой подставкой."},{"k":"txt:95W","page":"all","en":"95W","ru":"95W"},{"k":"txt:Thunderbolt / Wi-Fi 7","page":"all","en":"Thunderbolt / Wi-Fi 7","ru":"Thunderbolt / Wi-Fi 7"},{"k":"txt:NL-DSP-11 // ★ 4.8","page":"all","en":"NL-DSP-11 // ★ 4.8","ru":"NL-DSP-11 // ★ 4.8"},{"k":"txt:CanvasFrame E-Ink Architectural Art","page":"all","en":"CanvasFrame E-Ink Architectural Art","ru":"Арт-панель CanvasFrame E-Ink"},{"k":"txt:Zero-glare color reflective e-paper architectural canvas in a floating clear perimeter frame.","page":"all","en":"Zero-glare color reflective e-paper architectural canvas in a floating clear perimeter frame.","ru":"Цветной безбликовый холст на электронной бумаге в «парящей» прозрачной раме."},{"k":"txt:12W","page":"all","en":"12W","ru":"12W"},{"k":"txt:NL-APP-13 // ★ 4.9","page":"all","en":"NL-APP-13 // ★ 4.9","ru":"NL-APP-13 // ★ 4.9"},{"k":"txt:HydroPulse Precision Kettle","page":"all","en":"HydroPulse Precision Kettle","ru":"Чайник HydroPulse Precision"},{"k":"txt:Borosilicate glass and titanium gooseneck kettle with 0.5°C PID degree control and clear base.","page":"all","en":"Borosilicate glass and titanium gooseneck kettle with 0.5°C PID degree control and clear base.","ru":"Чайник с носиком «гусиная шея» из боросиликатного стекла и титана, PID-контроль температуры с точностью 0,5 °C и прозрачная база."},{"k":"txt:1200W","page":"all","en":"1200W","ru":"1200W"},{"k":"txt:25 dBA","page":"all","en":"25 dBA","ru":"25 dBA"},{"k":"txt:NL-APP-14 // ★ 4.7","page":"all","en":"NL-APP-14 // ★ 4.7","ru":"NL-APP-14 // ★ 4.7"},{"k":"txt:ThermoSlot Quartz Toaster","page":"all","en":"ThermoSlot Quartz Toaster","ru":"Тостер ThermoSlot Quartz"},{"k":"txt:Motorized-lift quartz toaster with borosilicate viewing chambers and titanium chassis.","page":"all","en":"Motorized-lift quartz toaster with borosilicate viewing chambers and titanium chassis.","ru":"Кварцевый тостер с моторизованным подъёмом, смотровыми камерами из боросиликатного стекла и титановым корпусом."},{"k":"txt:1100W","page":"all","en":"1100W","ru":"1100W"},{"k":"txt:SKU // NL-DSP-09","page":"all","en":"SKU // NL-DSP-09","ru":"SKU // NL-DSP-09"},{"k":"txt:IN STOCK // 9 UNITS","page":"all","en":"IN STOCK // 9 UNITS","ru":"В НАЛИЧИИ // 9 ШТ."},{"k":"txt:55\\" Spatial Curve","page":"all","en":"55\\" Spatial Curve","ru":"55\\", изогнутый"},{"k":"txt:65\\" Studio Reference (+$900)","page":"all","en":"65\\" Studio Reference (+$900)","ru":"65\\", студийный эталон (+$900)"},{"k":"txt:77\\" Architectural Wall (+$2,100)","page":"all","en":"77\\" Architectural Wall (+$2,100)","ru":"77\\", архитектурная стена (+$2,100)"},{"k":"txt:SN-ESP-00419","page":"all","en":"SN-ESP-00419","ru":"SN-ESP-00419"},{"k":"txt:● ONLINE","page":"all","en":"● ONLINE","ru":"● В СЕТИ"},{"k":"txt:DRAW","page":"all","en":"DRAW","ru":"ПОТРЕБЛЕНИЕ"},{"k":"txt:42W","page":"all","en":"42W","ru":"42W"},{"k":"txt:CORE TEMP","page":"all","en":"CORE TEMP","ru":"ТЕМП. ЯДРА"},{"k":"txt:93.5°C","page":"all","en":"93.5°C","ru":"93.5°C"},{"k":"txt:FIRMWARE","page":"all","en":"FIRMWARE","ru":"ПРОШИВКА"},{"k":"txt:v1.4.2-OTA","page":"all","en":"v1.4.2-OTA","ru":"v1.4.2-OTA"},{"k":"txt:SN-ROB-01182","page":"all","en":"SN-ROB-01182","ru":"SN-ROB-01182"},{"k":"txt:14W","page":"all","en":"14W","ru":"14W"},{"k":"txt:31.2°C","page":"all","en":"31.2°C","ru":"31.2°C"},{"k":"txt:SN-AUD-00904","page":"all","en":"SN-AUD-00904","ru":"SN-AUD-00904"},{"k":"txt:28W","page":"all","en":"28W","ru":"28W"},{"k":"txt:36.8°C","page":"all","en":"36.8°C","ru":"36.8°C"},{"k":"txt:SN-DSP-00211","page":"all","en":"SN-DSP-00211","ru":"SN-DSP-00211"},{"k":"txt:HorizonOLED Spatial Display","page":"all","en":"HorizonOLED Spatial Display","ru":"HorizonOLED Spatial Display"},{"k":"txt:118W","page":"all","en":"118W","ru":"118W"},{"k":"txt:39.4°C","page":"all","en":"39.4°C","ru":"39.4°C"},{"k":"txt:ORDER // NL-88412","page":"all","en":"ORDER // NL-88412","ru":"ЗАКАЗ // NL-88412"},{"k":"txt:DELIVERED // CALIBRATED","page":"all","en":"DELIVERED // CALIBRATED","ru":"ДОСТАВЛЕНО // ОТКАЛИБРОВАНО"},{"k":"txt:NEO-01 Espresso Core (x1), HydroPulse Kettle (x1)","page":"all","en":"NEO-01 Espresso Core (x1), HydroPulse Kettle (x1)","ru":"NEO-01 Espresso Core (x1), HydroPulse Kettle (x1)"},{"k":"txt:Add $650 for free white-glove delivery","page":"all","en":"Add $650 for free white-glove delivery","ru":"Ещё $650 до бесплатной доставки с установкой"},{"k":"txt:Single Boiler 110V","page":"all","en":"Single Boiler 110V","ru":"Один бойлер, 110 В"},{"k":"txt:REMOVE","page":"all","en":"REMOVE","ru":"УДАЛИТЬ"}]'),K={},X=["audio-stack","curved-oled","electric-kettle","espresso-back","espresso-front","espresso-side","espresso-top","headphones","lifestyle-interior","modular-speaker","oled-exploded","robot-vacuum","robotic-arm","smart-art-frame","smart-fridge","smart-toaster","studio-monitor","turntable","window-robot"],Z=[{var:"--bg-alabaster",value:"#F6F4EE"},{var:"--bg-card",value:"#EFECE4"},{var:"--titanium-light",value:"#E5E2DA"},{var:"--titanium-mid",value:"#8E8C84"},{var:"--titanium-dark",value:"#141413"},{var:"--ink-primary",value:"#141413"},{var:"--ink-secondary",value:"#52504A"},{var:"--accent-chartreuse",value:"#D4FF00"},{var:"--accent-vermilion",value:"#FF3B1D"},{var:"--accent-vermilion-hover",value:"#E02C10"},{var:"--accent-ultramarine",value:"#1A00FF"}],Q=[{id:"home",en:"Home",ru:"Главная"},{id:"catalog",en:"Catalog",ru:"Каталог"},{id:"product",en:"Product",ru:"Product"},{id:"dashboard",en:"Dashboard",ru:"Кабинет"},{id:"checkout",en:"PROCEED TO CHECKOUT",ru:"ПЕРЕЙТИ К ОФОРМЛЕНИЮ"}],j={version:q,texts:Y,content:K,photos:X,colors:Z,pages:Q},J=`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>NEO / LABS // ARCHITECTURAL TECH // DROP 01</title>
  <style>
@font-face{font-family:'Inter';font-style:normal;font-display:swap;font-weight:100 900;src:url(data:font/woff2;base64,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) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
@font-face{font-family:'Inter';font-style:normal;font-display:swap;font-weight:100 900;src:url(data:font/woff2;base64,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) format('woff2');unicode-range:U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}

    /* ==========================================================================
       1. DESIGN TOKENS & ARCHITECTURAL GRID SYSTEM
       ========================================================================== */
    :root {
      --bg-alabaster: #F6F4EE;
      --bg-card: #EFECE4;
      --bg-elevated: rgba(255, 255, 255, 0.68);
      --titanium-light: #E5E2DA;
      --titanium-mid: #8E8C84;
      --titanium-dark: #141413;
      --ink-primary: #141413;
      --ink-secondary: #52504A;
      --accent-chartreuse: #D4FF00;
      --accent-vermilion: #FF3B1D;
      --accent-vermilion-hover: #E02C10;
      --accent-ultramarine: #1A00FF;
      --grid-line: rgba(20, 20, 19, 0.08);
      --glass-border: rgba(255, 255, 255, 0.72);
      --shadow-subtle: 0 12px 32px rgba(20, 20, 19, 0.06);
      --shadow-floating: 0 24px 56px rgba(20, 20, 19, 0.14);
      --font-display: 'Inter', 'Arial Black', 'Helvetica Neue', sans-serif;
      --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      --font-mono: ui-monospace, 'SFMono-Regular', Menlo, Monaco, Consolas, monospace;
      --radius-sm: 10px;
      --radius-md: 16px;
      --radius-lg: 24px;
      --radius-pill: 999px;
      --header-h: 72px;
      --bottom-nav-h: 68px;
    }

    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    html {
      scroll-behavior: smooth;
      background-color: var(--bg-alabaster);
      color: var(--ink-primary);
      font-family: var(--font-sans);
      font-size: 16px;
      line-height: 1.5;
      -webkit-font-smoothing: antialiased;
    }

    body {
      min-height: 100vh;
      overflow-x: hidden;
      background-color: var(--bg-alabaster);
      background-image:
        linear-gradient(to right, var(--grid-line) 1px, transparent 1px),
        linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px);
      background-size: 64px 64px;
      padding-bottom: calc(var(--bottom-nav-h) + 24px);
    }

    @media (min-width: 900px) {
      body {
        padding-bottom: 0;
      }
    }

    /* Accessibility Focus States */
    :focus-visible {
      outline: 2px solid var(--accent-ultramarine);
      outline-offset: 3px;
    }

    /* Reduced Motion Guard */
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
        scroll-behavior: auto !important;
      }
    }

    img {
      display: block;
      max-width: 100%;
      height: auto;
    }

    button, input, select {
      font-family: inherit;
      color: inherit;
    }

    button {
      cursor: pointer;
      background: none;
      border: none;
    }

    a {
      color: inherit;
      text-decoration: none;
    }

    /* ==========================================================================
       2. TYPOGRAPHY & UTILITY CLASSES
       ========================================================================== */
    .mono {
      font-family: var(--font-mono);
      letter-spacing: -0.02em;
    }

    .display-title {
      font-family: var(--font-display);
      font-weight: 800;
      line-height: 0.94;
      letter-spacing: -0.035em;
      text-transform: uppercase;
      overflow-wrap: break-word;
      word-break: normal;
    }

    .container {
      width: 100%;
      max-width: 1440px;
      margin: 0 auto;
      padding: 0 20px;
    }

    @media (min-width: 768px) {
      .container {
        padding: 0 36px;
      }
    }

    .glass-panel {
      background: var(--bg-elevated);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border: 1px solid var(--glass-border);
      box-shadow: var(--shadow-subtle);
    }

    .badge-chartreuse {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: var(--accent-chartreuse);
      color: var(--ink-primary);
      font-family: var(--font-mono);
      font-size: 0.75rem;
      font-weight: 700;
      padding: 4px 10px;
      border-radius: var(--radius-pill);
      border: 1px solid rgba(20, 20, 19, 0.15);
      text-transform: uppercase;
    }

    .badge-ultramarine {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: var(--accent-ultramarine);
      color: #FFFFFF;
      font-family: var(--font-mono);
      font-size: 0.72rem;
      font-weight: 600;
      padding: 4px 10px;
      border-radius: var(--radius-pill);
      text-transform: uppercase;
    }

    .btn-primary {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      background: var(--accent-vermilion);
      color: #FFFFFF;
      font-family: var(--font-mono);
      font-weight: 700;
      font-size: 0.85rem;
      letter-spacing: 0.03em;
      text-transform: uppercase;
      padding: 14px 24px;
      border-radius: var(--radius-pill);
      border: 1px solid rgba(20, 20, 19, 0.1);
      box-shadow: 0 8px 20px rgba(255, 59, 29, 0.25);
      transition: transform 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
    }

    .btn-primary:hover {
      background: var(--accent-vermilion-hover);
      transform: translateY(-2px);
      box-shadow: 0 12px 26px rgba(255, 59, 29, 0.35);
    }

    .btn-secondary {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      background: var(--ink-primary);
      color: var(--bg-alabaster);
      font-family: var(--font-mono);
      font-weight: 600;
      font-size: 0.8rem;
      text-transform: uppercase;
      padding: 12px 20px;
      border-radius: var(--radius-pill);
      transition: transform 0.2s ease, opacity 0.2s ease;
    }

    .btn-secondary:hover {
      opacity: 0.9;
      transform: translateY(-1px);
    }

    .btn-outline {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      background: rgba(255, 255, 255, 0.6);
      color: var(--ink-primary);
      font-family: var(--font-mono);
      font-weight: 600;
      font-size: 0.8rem;
      text-transform: uppercase;
      padding: 11px 18px;
      border-radius: var(--radius-pill);
      border: 1px solid rgba(20, 20, 19, 0.18);
      transition: background-color 0.2s ease, border-color 0.2s ease;
    }

    .btn-outline:hover, .btn-outline.active {
      background: var(--ink-primary);
      color: var(--bg-alabaster);
      border-color: var(--ink-primary);
    }

    /* ==========================================================================
       3. HEADER & NAVIGATION
       ========================================================================== */
    .site-header {
      position: sticky;
      top: 0;
      z-index: 90;
      height: var(--header-h);
      background: rgba(246, 244, 238, 0.82);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      border-bottom: 1px solid var(--grid-line);
    }

    .header-inner {
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
    }

    .brand-logo {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-family: var(--font-display);
      font-weight: 800;
      font-size: 1.15rem;
      letter-spacing: -0.03em;
    }

    .brand-mark {
      width: 28px;
      height: 28px;
      border-radius: 8px;
      background: var(--ink-primary);
      color: var(--accent-chartreuse);
      display: grid;
      place-items: center;
      font-family: var(--font-mono);
      font-size: 0.75rem;
      font-weight: 800;
    }

    .desktop-nav {
      display: none;
      align-items: center;
      gap: 28px;
    }

    @media (min-width: 900px) {
      .desktop-nav {
        display: flex;
      }
    }

    .nav-link {
      font-family: var(--font-mono);
      font-size: 0.8rem;
      font-weight: 600;
      text-transform: uppercase;
      color: var(--ink-secondary);
      padding: 6px 2px;
      position: relative;
      transition: color 0.2s ease;
    }

    .nav-link:hover, .nav-link.active {
      color: var(--ink-primary);
    }

    .nav-link.active::after {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      bottom: -2px;
      height: 2px;
      background: var(--accent-vermilion);
    }

    .header-actions {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .lang-toggle {
      display: inline-flex;
      background: var(--titanium-light);
      padding: 3px;
      border-radius: var(--radius-pill);
      border: 1px solid rgba(20, 20, 19, 0.1);
    }

    .lang-btn {
      font-family: var(--font-mono);
      font-size: 0.72rem;
      font-weight: 700;
      padding: 5px 10px;
      border-radius: var(--radius-pill);
      color: var(--ink-secondary);
      transition: all 0.2s ease;
    }

    .lang-btn.active {
      background: var(--ink-primary);
      color: #FFFFFF;
    }

    .cart-trigger {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: var(--ink-primary);
      color: #FFFFFF;
      padding: 8px 14px;
      border-radius: var(--radius-pill);
      font-family: var(--font-mono);
      font-size: 0.78rem;
      font-weight: 700;
    }

    .cart-count-pill {
      background: var(--accent-chartreuse);
      color: var(--ink-primary);
      padding: 1px 7px;
      border-radius: var(--radius-pill);
      font-size: 0.72rem;
    }

    /* Mobile Bottom Nav */
    .mobile-bottom-nav {
      position: fixed;
      bottom: 0;
      left: 0;
      right: 0;
      height: var(--bottom-nav-h);
      z-index: 95;
      background: rgba(246, 244, 238, 0.94);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      border-top: 1px solid rgba(20, 20, 19, 0.12);
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      padding: 6px 4px;
    }

    @media (min-width: 900px) {
      .mobile-bottom-nav {
        display: none;
      }
    }

    .mobile-nav-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 3px;
      font-family: var(--font-mono);
      font-size: 0.65rem;
      font-weight: 600;
      color: var(--ink-secondary);
      position: relative;
    }

    .mobile-nav-item.active {
      color: var(--ink-primary);
    }

    .mobile-nav-item.active svg {
      stroke: var(--accent-vermilion);
    }

    /* ==========================================================================
       4. VIEW ROUTING & SECTIONS
       ========================================================================== */
    main[data-view] {
      display: none;
      padding-top: 24px;
      padding-bottom: 64px;
    }

    main[data-view].active {
      display: block;
      animation: viewFade 0.3s ease;
    }

    @keyframes viewFade {
      from { opacity: 0; transform: translateY(6px); }
      to { opacity: 1; transform: translateY(0); }
    }

    /* ==========================================================================
       5. HOME VIEW: SPATIAL HERO & 360° INTERACTIVE STAGE
       ========================================================================== */
    .hero-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 32px;
      align-items: center;
      position: relative;
      padding: 16px 0 48px;
    }

    @media (min-width: 1024px) {
      .hero-grid {
        grid-template-columns: 1.05fr 0.95fr;
        gap: 40px;
        padding: 28px 0 64px;
      }
    }

    .hero-headline {
      font-size: clamp(2.4rem, 5.4vw, 4.85rem);
      margin: 16px 0 20px;
      color: var(--ink-primary);
    }

    .hero-sub {
      font-size: 1.05rem;
      color: var(--ink-secondary);
      max-width: 540px;
      margin-bottom: 28px;
    }

    .hero-cta-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 14px;
      margin-bottom: 36px;
    }

    /* Kinetic Counter Control (inspired by mockup) */
    .kinetic-widget {
      display: inline-flex;
      flex-direction: column;
      gap: 10px;
      padding: 16px 20px;
      border-radius: var(--radius-md);
      max-width: 340px;
    }

    .stepper-pill {
      display: inline-flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      background: var(--bg-alabaster);
      border: 1px solid rgba(20, 20, 19, 0.14);
      border-radius: var(--radius-pill);
      padding: 6px 12px;
    }

    .stepper-btn {
      width: 28px;
      height: 28px;
      border-radius: 50%;
      background: #FFFFFF;
      border: 1px solid rgba(20, 20, 19, 0.12);
      display: grid;
      place-items: center;
      font-weight: 700;
    }

    .stepper-btn:hover {
      background: var(--accent-chartreuse);
    }

    /* Hero 360° Interactive Stage */
    .hero-stage {
      position: relative;
      background: linear-gradient(145deg, #EFECE4 0%, #E7E3D9 100%);
      border-radius: var(--radius-lg);
      border: 1px solid rgba(20, 20, 19, 0.1);
      padding: 28px;
      min-height: 440px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      box-shadow: var(--shadow-subtle);
    }

    @media (min-width: 768px) {
      .hero-stage {
        min-height: 540px;
        padding: 40px;
      }
    }

    .hero-stage::before {
      content: '';
      position: absolute;
      width: 340px;
      height: 340px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(26, 0, 255, 0.14) 0%, rgba(212, 255, 0, 0.12) 45%, transparent 72%);
      pointer-events: none;
    }

    .hero-product-img {
      width: 100%;
      max-width: 410px;
      aspect-ratio: 1 / 1;
      object-fit: contain;
      border-radius: var(--radius-md);
      position: relative;
      z-index: 2;
      transition: transform 0.35s ease, opacity 0.25s ease;
    }

    /* Floating Draggable 360° Orb */
    .orb-360 {
      position: absolute;
      top: 22px;
      right: 22px;
      z-index: 15;
      width: 108px;
      height: 108px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.72);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border: 1.5px solid rgba(255, 255, 255, 0.9);
      box-shadow: var(--shadow-floating);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 10px;
      cursor: grab;
      user-select: none;
      touch-action: none;
    }

    .orb-360:active {
      cursor: grabbing;
    }

    .orb-360 strong {
      font-family: var(--font-display);
      font-size: 1.25rem;
      line-height: 1;
    }

    .orb-360 span {
      font-family: var(--font-mono);
      font-size: 0.62rem;
      color: var(--ink-secondary);
      margin-top: 3px;
    }

    /* Acid Chartreuse Callout Tags */
    .callout-tag {
      position: absolute;
      z-index: 10;
      background: var(--accent-chartreuse);
      color: var(--ink-primary);
      font-family: var(--font-mono);
      font-size: 0.7rem;
      font-weight: 700;
      padding: 6px 12px;
      border-radius: var(--radius-pill);
      border: 1px solid rgba(20, 20, 19, 0.2);
      box-shadow: 0 8px 20px rgba(20, 20, 19, 0.1);
      display: inline-flex;
      align-items: center;
      gap: 6px;
      transition: transform 0.2s ease;
    }

    .callout-tag:hover {
      transform: scale(1.05);
    }

    .callout-tag::before {
      content: '';
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--accent-ultramarine);
    }

    .callout-top-left {
      top: 26px;
      left: 22px;
    }

    .callout-bottom-right {
      bottom: 72px;
      right: 22px;
    }

    /* Floating Iridescent Particle Badges */
    .particle-badge {
      position: absolute;
      border-radius: 50%;
      background: radial-gradient(circle at 30% 30%, rgba(255,255,255,0.95), rgba(26,0,255,0.22) 60%, rgba(212,255,0,0.35));
      border: 1px solid rgba(255,255,255,0.8);
      backdrop-filter: blur(8px);
      pointer-events: none;
      animation: floatSlow 6s ease-in-out infinite;
    }

    @keyframes floatSlow {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-10px); }
    }

    .angle-switcher {
      position: relative;
      z-index: 10;
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 8px;
      margin-top: 18px;
    }

    .angle-btn {
      font-family: var(--font-mono);
      font-size: 0.72rem;
      font-weight: 700;
      padding: 6px 12px;
      border-radius: var(--radius-pill);
      background: rgba(255, 255, 255, 0.75);
      border: 1px solid rgba(20, 20, 19, 0.15);
    }

    .angle-btn.active {
      background: var(--ink-primary);
      color: var(--accent-chartreuse);
    }

    /* Kinetic Spec Counters Bar */
    .metrics-strip {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 16px;
      margin: 24px 0 56px;
    }

    @media (min-width: 768px) {
      .metrics-strip {
        grid-template-columns: repeat(4, 1fr);
      }
    }

    .metric-card {
      padding: 22px;
      border-radius: var(--radius-md);
      background: rgba(255, 255, 255, 0.65);
      border: 1px solid rgba(20, 20, 19, 0.08);
    }

    .metric-val {
      font-family: var(--font-display);
      font-size: clamp(1.8rem, 3vw, 2.6rem);
      font-weight: 800;
      line-height: 1.05;
    }

    .metric-label {
      font-family: var(--font-mono);
      font-size: 0.74rem;
      color: var(--ink-secondary);
      text-transform: uppercase;
      margin-top: 6px;
    }

    /* Interactive Feature Inspector */
    .section-header {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      justify-content: space-between;
      gap: 16px;
      margin-bottom: 28px;
    }

    .section-title {
      font-family: var(--font-display);
      font-size: clamp(1.65rem, 3vw, 2.4rem);
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: -0.025em;
      line-height: 1.05;
    }

    .inspector-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 24px;
      margin-bottom: 64px;
    }

    @media (min-width: 900px) {
      .inspector-grid {
        grid-template-columns: 1fr 1.1fr;
      }
    }

    .inspector-tabs {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .inspector-tab {
      text-align: left;
      padding: 18px 20px;
      border-radius: var(--radius-md);
      background: rgba(255, 255, 255, 0.55);
      border: 1px solid rgba(20, 20, 19, 0.1);
      transition: all 0.2s ease;
    }

    .inspector-tab.active, .inspector-tab:hover {
      background: #FFFFFF;
      border-color: var(--ink-primary);
      box-shadow: var(--shadow-subtle);
    }

    .inspector-display {
      padding: 28px;
      border-radius: var(--radius-lg);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 20px;
    }

    /* Product Cards & Bento Grid */
    .cards-grid {
      display: grid;
      grid-template-columns: repeat(1, 1fr);
      gap: 22px;
    }

    @media (min-width: 600px) {
      .cards-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (min-width: 1024px) {
      .cards-grid {
        grid-template-columns: repeat(3, 1fr);
      }
      .bento-grid .product-card:nth-child(1),
      .bento-grid .product-card:nth-child(5) {
        grid-column: span 2;
      }
    }

    .product-card {
      background: rgba(255, 255, 255, 0.72);
      border: 1px solid rgba(20, 20, 19, 0.1);
      border-radius: var(--radius-lg);
      padding: 20px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 16px;
      transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
    }

    .product-card:hover {
      transform: translateY(-4px);
      border-color: var(--ink-primary);
      box-shadow: var(--shadow-floating);
    }

    .card-top-meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    .card-img-wrap {
      background: var(--bg-alabaster);
      border-radius: var(--radius-md);
      padding: 16px;
      display: grid;
      place-items: center;
      aspect-ratio: 1 / 1;
      max-height: 260px;
      width: 100%;
      overflow: hidden;
    }

    .card-img-wrap img {
      max-height: 220px;
      width: auto;
      object-fit: contain;
      transition: transform 0.35s ease;
    }

    .product-card:hover .card-img-wrap img {
      transform: scale(1.04);
    }

    .card-specs-row {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }

    .spec-chip {
      font-family: var(--font-mono);
      font-size: 0.68rem;
      background: var(--bg-card);
      padding: 4px 8px;
      border-radius: 6px;
      color: var(--ink-secondary);
    }

    .card-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding-top: 12px;
      border-top: 1px solid var(--grid-line);
    }

    /* Spatial Living Lifestyle Banner */
    .lifestyle-banner {
      margin-top: 64px;
      border-radius: var(--radius-lg);
      overflow: hidden;
      position: relative;
      border: 1px solid rgba(20, 20, 19, 0.12);
      background: var(--ink-primary);
      color: #FFFFFF;
    }

    .lifestyle-banner img {
      width: 100%;
      aspect-ratio: 16 / 9;
      max-height: 540px;
      object-fit: cover;
      opacity: 0.84;
    }

    .lifestyle-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(to top, rgba(20, 20, 19, 0.86) 0%, rgba(20, 20, 19, 0.15) 60%, transparent 100%);
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      padding: 28px;
    }

    @media (min-width: 768px) {
      .lifestyle-overlay {
        padding: 44px;
      }
    }

    /* ==========================================================================
       6. CATALOG VIEW: INTERACTIVE SPEC MATRIX
       ========================================================================== */
    .filter-bar {
      padding: 20px;
      border-radius: var(--radius-lg);
      margin-bottom: 28px;
      display: flex;
      flex-direction: column;
      gap: 18px;
    }

    .category-pills {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .spec-controls {
      display: grid;
      grid-template-columns: 1fr;
      gap: 16px;
    }

    @media (min-width: 768px) {
      .spec-controls {
        grid-template-columns: repeat(4, 1fr);
      }
    }

    .control-group {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .control-group label {
      font-family: var(--font-mono);
      font-size: 0.72rem;
      font-weight: 700;
      text-transform: uppercase;
      color: var(--ink-secondary);
    }

    .control-group select, .control-group input[type="range"] {
      width: 100%;
      padding: 8px 12px;
      border-radius: var(--radius-sm);
      border: 1px solid rgba(20, 20, 19, 0.18);
      background: #FFFFFF;
      font-family: var(--font-mono);
      font-size: 0.78rem;
    }

    /* ==========================================================================
       7. PRODUCT DETAIL VIEW: 360° / EXPLODED HOTSPOTS & AR MODAL
       ========================================================================== */
    .product-detail-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 36px;
      align-items: start;
    }

    @media (min-width: 1024px) {
      .product-detail-grid {
        grid-template-columns: 1.15fr 0.85fr;
      }
    }

    .product-stage-card {
      background: #FFFFFF;
      border-radius: var(--radius-lg);
      border: 1px solid rgba(20, 20, 19, 0.1);
      padding: 24px;
      position: relative;
    }

    .stage-toolbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 16px;
    }

    .hotspot-viewport {
      position: relative;
      background: var(--bg-alabaster);
      border-radius: var(--radius-md);
      padding: 24px;
      display: grid;
      place-items: center;
      min-height: 360px;
    }

    .hotspot-viewport img {
      max-height: 440px;
      width: auto;
      object-fit: contain;
    }

    .hotspot-pin {
      position: absolute;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: var(--accent-chartreuse);
      color: var(--ink-primary);
      border: 2px solid var(--ink-primary);
      font-family: var(--font-mono);
      font-weight: 800;
      font-size: 0.78rem;
      display: grid;
      place-items: center;
      box-shadow: 0 6px 16px rgba(20, 20, 19, 0.2);
      transition: transform 0.2s ease;
    }

    .hotspot-pin:hover, .hotspot-pin.active {
      transform: scale(1.16);
      background: var(--accent-ultramarine);
      color: #FFFFFF;
    }

    .hotspot-popover {
      margin-top: 16px;
      padding: 16px;
      border-radius: var(--radius-md);
      background: var(--bg-card);
      border-left: 4px solid var(--accent-ultramarine);
    }

    .variant-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin: 12px 0 24px;
    }

    .variant-chip {
      padding: 10px 18px;
      border-radius: var(--radius-pill);
      border: 1.5px solid rgba(20, 20, 19, 0.18);
      font-family: var(--font-mono);
      font-weight: 700;
      font-size: 0.82rem;
      background: #FFFFFF;
    }

    .variant-chip.active {
      background: var(--ink-primary);
      color: var(--accent-chartreuse);
      border-color: var(--ink-primary);
    }

    .accordion-item {
      border-bottom: 1px solid rgba(20, 20, 19, 0.12);
    }

    .accordion-trigger {
      width: 100%;
      padding: 16px 0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-family: var(--font-mono);
      font-weight: 700;
      font-size: 0.85rem;
      text-transform: uppercase;
    }

    .accordion-content {
      display: none;
      padding-bottom: 16px;
      font-size: 0.92rem;
      color: var(--ink-secondary);
    }

    .accordion-item.open .accordion-content {
      display: block;
    }

    /* ==========================================================================
       8. SMART CART DRAWER & CHECKOUT & DASHBOARD
       ========================================================================== */
    .drawer-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(20, 20, 19, 0.45);
      backdrop-filter: blur(4px);
      z-index: 120;
      display: none;
    }

    .drawer-backdrop.open {
      display: block;
    }

    .cart-drawer {
      position: fixed;
      top: 0;
      right: 0;
      bottom: 0;
      width: 100%;
      max-width: 460px;
      z-index: 130;
      background: linear-gradient(165deg, rgba(246, 244, 238, 0.96) 0%, rgba(235, 233, 245, 0.96) 100%);
      backdrop-filter: blur(22px);
      -webkit-backdrop-filter: blur(22px);
      border-left: 1px solid rgba(255, 255, 255, 0.8);
      box-shadow: -16px 0 48px rgba(20, 20, 19, 0.18);
      transform: translateX(100%);
      transition: transform 0.3s ease;
      display: flex;
      flex-direction: column;
    }

    .cart-drawer.open {
      transform: translateX(0);
    }

    .drawer-header {
      padding: 20px 24px;
      border-bottom: 1px solid rgba(20, 20, 19, 0.1);
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .shipping-bar-wrap {
      padding: 14px 24px;
      background: rgba(255, 255, 255, 0.65);
      border-bottom: 1px solid rgba(20, 20, 19, 0.08);
    }

    .progress-track {
      height: 8px;
      background: var(--titanium-light);
      border-radius: var(--radius-pill);
      overflow: hidden;
      margin-top: 8px;
    }

    .progress-fill {
      height: 100%;
      background: linear-gradient(90deg, var(--accent-ultramarine), var(--accent-chartreuse));
      transition: width 0.3s ease;
    }

    .drawer-items {
      flex: 1;
      overflow-y: auto;
      padding: 20px 24px;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .cart-item {
      display: grid;
      grid-template-columns: 68px 1fr auto;
      gap: 12px;
      align-items: center;
      background: rgba(255, 255, 255, 0.8);
      padding: 12px;
      border-radius: var(--radius-md);
      border: 1px solid rgba(20, 20, 19, 0.08);
    }

    .cart-item img {
      width: 68px;
      height: 68px;
      object-fit: contain;
      background: var(--bg-alabaster);
      border-radius: 10px;
      padding: 4px;
    }

    .drawer-footer {
      padding: 20px 24px;
      border-top: 1px solid rgba(20, 20, 19, 0.1);
      background: rgba(255, 255, 255, 0.82);
    }

    .promo-row {
      display: flex;
      gap: 8px;
      margin-bottom: 14px;
    }

    .promo-row input {
      flex: 1;
      padding: 10px 12px;
      border-radius: var(--radius-pill);
      border: 1px solid rgba(20, 20, 19, 0.2);
      font-family: var(--font-mono);
      font-size: 0.78rem;
      background: #FFFFFF;
    }

    .express-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
      margin-top: 10px;
    }

    /* Checkout & Dashboard Grids */
    .two-col-layout {
      display: grid;
      grid-template-columns: 1fr;
      gap: 28px;
    }

    @media (min-width: 900px) {
      .two-col-layout {
        grid-template-columns: 1.2fr 0.8fr;
      }
    }

    .form-card {
      background: rgba(255, 255, 255, 0.78);
      border: 1px solid rgba(20, 20, 19, 0.1);
      border-radius: var(--radius-lg);
      padding: 24px;
    }

    .field-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 14px;
      margin-top: 14px;
    }

    @media (min-width: 600px) {
      .field-grid.two {
        grid-template-columns: 1fr 1fr;
      }
    }

    .input-field {
      width: 100%;
      padding: 12px 14px;
      border-radius: var(--radius-sm);
      border: 1px solid rgba(20, 20, 19, 0.18);
      background: #FFFFFF;
      font-size: 0.9rem;
    }

    .telemetry-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 18px;
    }

    @media (min-width: 768px) {
      .telemetry-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    .telemetry-card {
      background: rgba(255, 255, 255, 0.82);
      border: 1px solid rgba(20, 20, 19, 0.12);
      border-radius: var(--radius-lg);
      padding: 20px;
    }

    .telemetry-stats {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;
      margin-top: 16px;
      padding-top: 14px;
      border-top: 1px solid var(--grid-line);
    }

    /* AR Modal & Toast */
    .modal-overlay {
      position: fixed;
      inset: 0;
      z-index: 150;
      background: rgba(20, 20, 19, 0.6);
      backdrop-filter: blur(8px);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }

    .modal-overlay.open {
      display: flex;
    }

    .modal-box {
      background: var(--bg-alabaster);
      border: 1px solid rgba(255, 255, 255, 0.9);
      border-radius: var(--radius-lg);
      max-width: 440px;
      width: 100%;
      padding: 28px;
      text-align: center;
      box-shadow: var(--shadow-floating);
    }

    .toast-banner {
      position: fixed;
      bottom: calc(var(--bottom-nav-h) + 16px);
      left: 50%;
      transform: translateX(-50%) translateY(20px);
      background: var(--ink-primary);
      color: var(--accent-chartreuse);
      font-family: var(--font-mono);
      font-size: 0.78rem;
      padding: 10px 18px;
      border-radius: var(--radius-pill);
      box-shadow: var(--shadow-floating);
      opacity: 0;
      pointer-events: none;
      transition: all 0.25s ease;
      z-index: 200;
    }

    @media (min-width: 900px) {
      .toast-banner {
        bottom: 24px;
      }
    }

    .toast-banner.show {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
    }

    .site-footer {
      border-top: 1px solid var(--grid-line);
      padding: 40px 0;
      margin-top: 48px;
      background: rgba(255, 255, 255, 0.45);
    }
  
    /* Narrow screens: every column stays inside the viewport */
    html { overflow-x: clip; }
    .hero-grid, .inspector-grid, .product-detail-grid, .two-col-layout, .field-grid { grid-template-columns: minmax(0, 1fr); }
    @media (min-width: 1024px) {
      .hero-grid { grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr); }
      .hero-headline { font-size: min(4.85rem, 4.6vw); }
      .product-detail-grid { grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr); }
    }
    .callout-bottom-right { bottom: 150px; }
    @media (min-width: 900px) {
      .inspector-grid { grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); }
      .two-col-layout { grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr); }
    }
    @media (min-width: 600px) { .field-grid { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); } }
    .hero-grid > *, .inspector-grid > *, .product-detail-grid > *, .two-col-layout > *, .field-grid > *, .cards-grid > *, .telemetry-grid > * { min-width: 0; }
    @media (max-width: 520px) {
      .hero-headline { font-size: clamp(1.75rem, 9.4vw, 2.4rem); }
      [data-i18n="catalog_title"] { font-size: clamp(1.5rem, 7.2vw, 2rem) !important; }
      .hero-cta-row > * { max-width: 100%; }
      .section-title { font-size: clamp(1.3rem, 6vw, 1.65rem); }
      .header-inner { gap: 8px; }
      .cart-trigger { padding: 8px 10px; gap: 6px; }
      #detailStock { white-space: normal; max-width: 100%; }
    }

    /* Design board 1:1: warm paper background, black rectangular buttons, acid chartreuse tags, cool grey tiles */
    :root {
      --bg-alabaster: #F5F4EF;
      --bg-card: #E1E4EB;
      --titanium-light: #E1E4EB;
      --ink-primary: #111111;
      --ink-secondary: #5D5F63;
      --accent-chartreuse: #DBFC3B;
      --accent-vermilion: #F6532A;
      --accent-vermilion-hover: #E2441D;
      --accent-ultramarine: #3B3FE8;
      --grid-line: rgba(17, 17, 17, 0.05);
      --font-mono: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      --radius-btn: 6px;
    }
    body { background-size: 120px 120px; }
    .display-title { font-weight: 800; letter-spacing: -0.035em; line-height: 0.98; }
    #detailTitle { text-transform: none; letter-spacing: -0.03em; line-height: 1.05; font-weight: 700; }
    .mono { letter-spacing: 0.01em; }

    .site-header { background: rgba(245, 244, 239, 0.94); border-bottom: 1px solid rgba(17, 17, 17, 0.08); box-shadow: none; }
    .brand-mark { display: none; }
    .brand-logo { font-weight: 600; font-size: 1.3rem; letter-spacing: -0.02em; }
    .nav-link { font-family: var(--font-sans); text-transform: uppercase; font-size: 0.8rem; font-weight: 500; letter-spacing: 0.02em; color: #222222; }
    .auth-btn { display: inline-flex; align-items: center; justify-content: center; min-height: 36px; padding: 7px 14px; border-radius: var(--radius-btn); font-weight: 500; font-size: 0.9rem; white-space: nowrap; border: 1px solid rgba(17, 17, 17, 0.22); transition: background 0.2s ease, color 0.2s ease; }
    .login-btn { background: #FFFFFF; color: var(--ink-primary); }
    .login-btn:hover { background: #EDEDEA; }
    .signup-btn { background: #212322; border-color: #212322; color: #FFFFFF; }
    .signup-btn:hover { background: #000000; }
    .cart-trigger, .lang-toggle { border-radius: var(--radius-btn); }
    .lang-btn { border-radius: 4px; }
    @media (max-width: 1099px) { .login-btn { display: none; } }
    @media (max-width: 640px) { .signup-btn { display: none; } }

    .btn-primary, .btn-outline, .btn-secondary { border-radius: var(--radius-btn); font-family: var(--font-sans); letter-spacing: 0.01em; box-shadow: none; }
    .btn-primary { background: #111111; border-color: #111111; }
    .btn-primary:hover { background: #000000; }
    #detailAddToCartBtn { background: var(--accent-vermilion); border-color: var(--accent-vermilion); border-radius: var(--radius-pill); box-shadow: 0 10px 24px rgba(246, 83, 42, 0.28); }
    #detailAddToCartBtn:hover { background: var(--accent-vermilion-hover); }

    /* Hero */
    .hero-headline { white-space: pre-line; text-transform: uppercase; }
    .hero-head .badge-chartreuse, .hero-copy .hero-sub, .hero-copy .hero-cta-row { display: none; }
    .hero-search-pill { display: inline-flex; align-items: center; gap: 7px; margin-top: 18px; padding: 7px 14px; border-radius: var(--radius-pill); border: 1px solid rgba(17, 17, 17, 0.18); background: rgba(255, 255, 255, 0.7); font-size: 0.82rem; font-weight: 500; color: #222222; }
    .hero-search-pill:hover { background: #FFFFFF; }
    .hero-stage { background: transparent; border: 0; box-shadow: none; overflow: visible; min-height: 400px; padding: 10px; }
    .hero-stage::before { width: 86%; height: auto; aspect-ratio: 1 / 1; background: radial-gradient(circle, rgba(196, 160, 255, 0.34) 0%, rgba(140, 200, 255, 0.22) 38%, rgba(255, 190, 230, 0.12) 56%, transparent 70%); filter: blur(10px); }
    .hero-product-img { max-width: 100%; mix-blend-mode: multiply; -webkit-mask-image: radial-gradient(closest-side, #000 84%, transparent 100%); mask-image: radial-gradient(closest-side, #000 84%, transparent 100%); }
    .orbit-ring { position: absolute; left: 50%; top: 54%; width: 104%; aspect-ratio: 2.7 / 1; transform: translate(-50%, -50%) rotate(-10deg); border-radius: 50%; border: 2px solid rgba(150, 215, 255, 0.85); box-shadow: 0 0 10px rgba(120, 190, 255, 0.75), 0 0 34px rgba(170, 140, 255, 0.45), inset 0 0 10px rgba(120, 190, 255, 0.6), inset 0 0 30px rgba(190, 150, 255, 0.3); pointer-events: none; z-index: 3; }
    .orbit-ring::after { content: ''; position: absolute; top: 6%; left: 70%; width: 7px; height: 7px; border-radius: 50%; background: #FFFFFF; box-shadow: 0 0 10px 4px rgba(150, 215, 255, 0.95); }
    .particle-badge { background: radial-gradient(circle at 30% 30%, #FFFFFF, rgba(180, 200, 255, 0.55) 55%, rgba(255, 190, 240, 0.5)); border-color: rgba(255, 255, 255, 0.9); }
    .orb-360 { background: rgba(255, 255, 255, 0.92); border: 0; color: var(--ink-primary); box-shadow: 0 0 0 2px rgba(196, 170, 255, 0.85), 0 0 0 7px rgba(255, 255, 255, 0.6), 0 14px 34px rgba(80, 60, 160, 0.16); }
    .orb-360 strong { font-family: var(--font-sans); font-size: 1.6rem; font-weight: 600; letter-spacing: -0.02em; color: var(--ink-primary); }
    .orb-360 span { font-family: var(--font-sans); font-size: 0.72rem; font-weight: 500; text-transform: none; letter-spacing: 0; color: #333333; text-align: center; line-height: 1.2; }
    .callout-tag { background: var(--accent-chartreuse); color: #111111; border: 0; box-shadow: none; font-family: var(--font-sans); font-size: 0.74rem; font-weight: 500; padding: 5px 11px; overflow: visible; }
    .callout-tag::before { content: ''; position: absolute; width: 8px; height: 8px; border-radius: 50%; background: #C6EE2A; box-shadow: 0 0 10px 3px rgba(212, 255, 60, 0.75); }
    .callout-tag::after { content: ''; position: absolute; top: 50%; width: 76px; height: 1.5px; background: #B7D93A; pointer-events: none; }
    .callout-top-left::after { left: 100%; transform-origin: left center; transform: rotate(35deg); }
    .callout-top-left::before { left: calc(100% + 58px); top: calc(50% + 39px); }
    .callout-bottom-right::after { right: 100%; transform-origin: right center; transform: rotate(35deg); }
    .callout-bottom-right::before { right: calc(100% + 58px); top: calc(50% - 47px); }
    .angle-btn { border-radius: var(--radius-pill); font-family: var(--font-sans); font-size: 0.7rem; }

    .kinetic-widget { padding: 0; background: transparent; border: 0; box-shadow: none; backdrop-filter: none; gap: 8px; margin-top: 8px; max-width: 240px; }
    .kinetic-widget > div:first-child { flex-direction: column; align-items: flex-start !important; gap: 2px; order: 0; }
    .kinetic-widget > div:first-child .mono { font-family: var(--font-sans); font-size: 0.8rem !important; font-weight: 500 !important; color: #222222; }
    .kinetic-widget #barReadout { background: transparent; color: #7A7C80; padding: 0; font-family: var(--font-sans); font-size: 0.74rem; font-weight: 500; order: 2; }
    .kinetic-widget .stepper-pill { background: transparent; border: 0; padding: 0; gap: 12px; justify-content: flex-start; }
    .kinetic-widget .stepper-btn { width: 30px; height: 30px; background: #FFFFFF; color: #222222; border: 1px solid rgba(17, 17, 17, 0.3); font-weight: 400; font-size: 1.1rem; }
    .kinetic-widget .stepper-btn:hover { background: var(--accent-chartreuse); }
    .kinetic-widget #tempReadout { font-size: 0 !important; width: 44px; height: 2px; border-radius: 2px; background: linear-gradient(90deg, #8E9095 60%, #D5D6D9 60%); overflow: hidden; }

    @media (min-width: 1024px) {
      .hero-grid { display: block; position: relative; min-height: 1010px; padding: 44px 0 40px; }
      .hero-head { position: static; }
      .hero-headline { font-size: min(6.6rem, 6.9vw); max-width: none; hyphens: none; -webkit-hyphens: none; position: relative; z-index: 1; }
      .hero-search-pill { position: absolute; top: 56px; right: 0; margin: 0; }
      .hero-copy { position: absolute; left: 0; top: 690px; z-index: 6; }
      .hero-stage { position: absolute; left: 25%; top: 280px; width: min(640px, 46%); min-height: 0; padding: 0; z-index: 2; }
      .hero-stage .orb-360 { top: 4%; right: -16%; }
      .callout-top-left { top: 36%; left: -34%; }
      .callout-bottom-right { top: auto; bottom: 18%; right: -18%; }
      .hero-stage .angle-switcher { bottom: -44px; }
    }
    @media (max-width: 1023px) {
      .callout-top-left { top: 12%; left: 4%; }
      .callout-bottom-right { bottom: 84px; right: 4%; }
      .callout-tag::after { width: 30px; }
      .callout-top-left::before { left: calc(100% + 22px); top: calc(50% + 15px); }
      .callout-bottom-right::before { right: calc(100% + 22px); top: calc(50% - 21px); }
    }

    /* Tiles and catalog cards */
    .section-title { text-transform: none; font-weight: 700; letter-spacing: -0.025em; }
    @media (min-width: 1024px) {
      .bento-grid .product-card:nth-child(1),
      .bento-grid .product-card:nth-child(5) { grid-column: auto; }
    }
    .product-card { background: #FBFBF8; border: 1px solid rgba(17, 17, 17, 0.07); border-radius: 12px; box-shadow: 0 10px 28px rgba(30, 34, 45, 0.06); }
    .card-img-wrap { display: block; position: relative; padding: 0; aspect-ratio: 1 / 1; max-height: none; background: #E1E4EB; border-radius: 10px; }
    .card-img-wrap img { display: block; width: 100%; height: 100%; max-height: none; object-fit: cover; }
    .card-img-wrap::after { content: ''; position: absolute; inset: 0; background: #EEF1F8; mix-blend-mode: multiply; pointer-events: none; }
    .glass-panel, .form-card { border-radius: 12px; }

    /* Smart cart drawer */
    .cart-drawer { background: #FFFFFF; }
    .cart-drawer .drawer-header h2 { font-weight: 600 !important; letter-spacing: -0.02em; }
    .ship-label { font-weight: 600; font-size: 0.95rem; letter-spacing: -0.01em; margin-bottom: 6px; }
    #shippingGoalText, #shippingGoalPct { font-family: var(--font-sans); font-weight: 500; color: #5D5F63; }
    .progress-track { height: 4px; background: #E3E4E8; }
    .progress-fill { background: #111111 !important; }
    .cart-item { background: #F8F9F4; border-radius: 12px; }
    #promoInput { border-radius: var(--radius-btn); }
    .express-dark { background: #000000; color: #FFFFFF; border-color: #000000; }
    .express-dark:hover { background: #222222; color: #FFFFFF; }
    .express-grid .btn-outline { background: #FFFFFF; }
    .express-grid .btn-outline::first-letter { color: #3D7BF7; }
    .mobile-nav-item.active { color: #111111; }
    .mobile-nav-item.active svg { stroke: #111111; color: #111111; }
    .metrics-strip { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    @media (min-width: 768px) { .metrics-strip { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
    @media (max-width: 520px) { .metric-val { font-size: clamp(1.35rem, 6.6vw, 1.8rem); } .metric-card { padding-left: 14px; padding-right: 14px; } }

    /* Hero detail pass, sampled from the design board */
    body { background-size: 336px 336px; background-image: linear-gradient(to right, rgba(17, 17, 17, 0.065) 1px, transparent 1px), linear-gradient(to bottom, rgba(17, 17, 17, 0.045) 1px, transparent 1px); }
    @media (min-width: 1024px) {
      .hero-grid::after { content: ''; position: absolute; left: -20px; right: -20px; top: 520px; bottom: 0; z-index: 0; pointer-events: none;
        background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 500' preserveAspectRatio='none'%3E%3Cg stroke='%23DAD9D3' stroke-width='1.2' fill='none'%3E%3Cpath d='M720 0 L-400 500 M720 0 L0 500 M720 0 L360 500 M720 0 L720 500 M720 0 L1080 500 M720 0 L1440 500 M720 0 L1840 500'/%3E%3Cpath d='M0 120 H1440 M0 270 H1440 M0 460 H1440' stroke='%23E2E1DB'/%3E%3C/g%3E%3C/svg%3E") center / 100% 100% no-repeat; opacity: 0.8; }
      .hero-head, .hero-copy, .hero-stage { z-index: 2; }
      .hero-copy { z-index: 6; }
    }
    .hero-stage::before { width: 96%; aspect-ratio: 1.15 / 1; border-radius: 50%; background: radial-gradient(ellipse at 45% 50%, rgba(214, 205, 240, 0.85) 0%, rgba(226, 220, 242, 0.6) 34%, rgba(240, 222, 238, 0.32) 52%, transparent 70%); filter: blur(14px); }
    .hero-product-img { filter: saturate(0.5) brightness(1.07) contrast(0.95); }
    .orbit-ring { width: 128%; aspect-ratio: 3.3 / 1; top: 56%; transform: translate(-50%, -50%) rotate(-11deg); border: 2px solid rgba(242, 252, 255, 0.98);
      box-shadow: 0 0 5px 1px rgba(160, 222, 255, 0.75), 0 0 16px 4px rgba(176, 200, 255, 0.4), inset 0 0 5px 1px rgba(160, 222, 255, 0.7), inset 0 0 16px 4px rgba(190, 196, 255, 0.32); }
    .orbit-ring::after { top: 4%; left: 66%; width: 5px; height: 5px; box-shadow: 0 0 8px 3px rgba(170, 225, 255, 0.95); }
    .particle-badge { background: radial-gradient(circle at 32% 30%, #FFFFFF 0%, rgba(214, 226, 255, 0.85) 30%, rgba(196, 184, 255, 0.6) 58%, rgba(255, 196, 236, 0.55) 80%, rgba(190, 240, 255, 0.6)); border: 1px solid rgba(255, 255, 255, 0.95); box-shadow: inset -2px -3px 6px rgba(140, 150, 255, 0.25); }

    .orb-360 { width: 112px; height: 112px; background: radial-gradient(circle at 50% 56%, #E6E3EE 0%, #ECEBF0 55%, #F3F3F3 100%); box-shadow: 0 12px 30px rgba(70, 60, 110, 0.13), 0 2px 6px rgba(70, 60, 110, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.9); gap: 0; }
    .orb-360::before { content: ''; position: absolute; inset: 9px; pointer-events: none;
      background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' fill='none' stroke='%239A8EE2' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M30 9.5 A44 44 0 0 1 86 26'/%3E%3Cpath d='M80 22 L86.5 26.5 L87 18.5'/%3E%3Cpath d='M70 90.5 A44 44 0 0 1 14 74'/%3E%3Cpath d='M20 78 L13.5 73.5 L13 81.5'/%3E%3C/svg%3E") center / contain no-repeat; }
    .orb-360 strong { font-size: 1.75rem; font-weight: 600; line-height: 1; letter-spacing: -0.03em; color: #111111; }
    .orb-360 span { font-size: 0.74rem; font-weight: 400; color: #222222; max-width: 76px; margin-top: 3px; }

    .callout-tag { background: #DBFC3B; color: #1A1A1A; font-size: 0.75rem; font-weight: 500; padding: 5px 12px; }
    .callout-tag::before { display: none; }
    .callout-tag::after { width: 92px; height: 62px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 92 62' fill='none'%3E%3Cpolyline points='0,1 42,1 85,54' stroke='%23C3DB38' stroke-width='1.4'/%3E%3Ccircle cx='85' cy='54' r='7' fill='%23DDF56A' opacity='0.35'/%3E%3Ccircle cx='85' cy='54' r='4.2' fill='%23CFE640'/%3E%3C/svg%3E") 0 0 / 100% 100% no-repeat; transform: none !important; top: 50%; }
    .callout-top-left::after { left: 100%; }
    .callout-bottom-right::after { right: 100%; left: auto; top: auto; bottom: 50%; transform: scale(-1, -1) !important; }
    @media (max-width: 1023px) { .callout-tag::after { width: 46px; height: 31px; } }

    .kinetic-widget > div:first-child { display: contents; }
    .kinetic-widget > div:first-child .mono { order: 0; }
    .kinetic-widget .stepper-pill { order: 1; }
    .kinetic-widget #barReadout { order: 2; color: #A5A6A1; font-size: 0.76rem; font-weight: 400; }
    .kinetic-widget #barReadout::before { content: '('; } .kinetic-widget #barReadout::after { content: ')'; }
    .kinetic-widget .stepper-btn { width: 34px; height: 34px; background: #F7F6F2; border: 1px solid #E3E3DE; box-shadow: 0 2px 6px rgba(17, 17, 17, 0.06); color: #222222; font-size: 1.15rem; font-weight: 300; }
    .kinetic-widget #tempReadout { width: 52px; height: 3px; background: linear-gradient(90deg, #686868 0%, #A9AAA5 55%, #D6D7D1 100%); }

    /* Geometry measured from the design board (board px x 1.55 = 1440 layout) */
    .display-title { font-weight: 700; letter-spacing: -0.028em; }
    .hero-product-img { filter: saturate(0.32) brightness(1.13) contrast(0.9); }
    .hero-stage::after { content: ''; position: absolute; left: 30%; top: 22%; width: 42%; height: 46%; border-radius: 50%; background: radial-gradient(circle, rgba(120, 150, 255, 0.34) 0%, rgba(160, 140, 255, 0.16) 45%, transparent 72%); mix-blend-mode: screen; pointer-events: none; z-index: 3; filter: blur(6px); }
    @media (min-width: 1024px) {
      .hero-grid { min-height: 1000px; padding-top: 52px; }
      .hero-search-pill { top: 64px; }
      .hero-copy { left: 174px; top: 698px; }
      .hero-stage { left: calc(50% - 370px); top: 228px; width: 700px; }
      .hero-stage .orb-360 { width: 147px; height: 147px; top: 117px; right: -109px; }
      .hero-stage .orb-360 strong { font-size: 2.2rem; }
      .hero-stage .orb-360 span { font-size: 0.92rem; max-width: 100px; }
      .callout-top-left { top: 320px; left: -303px; right: auto; bottom: auto; }
      .callout-bottom-right { top: 623px; right: -50px; bottom: auto; left: auto; }
      .callout-top-left::after { width: 118px; height: 54px; }
      .callout-bottom-right::after { width: 112px; height: 72px; }
      .orbit-ring { width: 94%; aspect-ratio: 3.1 / 1; top: 57%; }
      .hero-stage .angle-switcher { bottom: -36px; }
    }
    @media (min-width: 1024px) and (max-width: 1300px) {
      .hero-stage { left: calc(50% - 330px); width: 620px; }
      .callout-top-left { left: -220px; }
      .hero-copy { left: 0; }
    }

    /* Second geometry pass */
    .site-header .brand-logo { font-size: 1.45rem; }
    .nav-link { font-size: 0.9rem; }
    .auth-btn { min-height: 42px; font-size: 1rem; padding: 8px 18px; }
    .kinetic-widget { max-width: 280px; gap: 10px; }
    .kinetic-widget > div:first-child .mono { font-size: 0.95rem !important; }
    .kinetic-widget .stepper-btn { width: 44px; height: 44px; font-size: 1.4rem; }
    .kinetic-widget #tempReadout { width: 64px; }
    .kinetic-widget #barReadout { font-size: 0.85rem; }
    .callout-tag { font-size: 0.85rem; padding: 6px 14px; }
    @media (min-width: 1024px) {
      .hero-grid { padding-top: 22px; min-height: 940px; }
      .hero-headline { font-size: min(7.4rem, 7.6vw); }
      .hero-search-pill { top: 40px; font-size: 0.9rem; padding: 8px 16px; }
      .hero-copy { top: 696px; }
      .hero-stage { top: 170px; left: calc(50% - 350px); }
      .callout-top-left { top: 378px; left: -290px; }
      .callout-bottom-right { top: 700px; right: -84px; }
      .orbit-ring { width: 118%; left: 54%; aspect-ratio: 3.05 / 1; top: 58%; }
      .hero-stage .orb-360 { width: 160px; height: 160px; top: 190px; right: -130px; }
      .hero-stage .angle-switcher { display: none; }
    }
    [data-baddy-section="trending-drops"] { margin-top: 8px; }

    /* Third pass: headline above the product, larger product, cooler glass tint */
    .nav-link::after { display: none !important; }
    .nav-link.active { color: #111111; font-weight: 600; }
    .hero-headline { position: relative; z-index: 5; }
    .hero-stage::after { left: 26%; top: 18%; width: 50%; height: 56%; background: radial-gradient(circle, rgba(110, 140, 255, 0.5) 0%, rgba(170, 140, 255, 0.24) 42%, transparent 70%); }
    @media (min-width: 1024px) {
      .hero-stage { top: 196px; left: calc(50% - 400px); width: 800px; }
      .callout-top-left { top: 352px; left: -250px; }
      .callout-bottom-right { top: 702px; right: -40px; }
      .hero-stage .orb-360 { top: 150px; right: -60px; }
      .orbit-ring { width: 108%; top: 60%; }
      .hero-copy { top: 700px; }
      .hero-grid { min-height: 1000px; }
    }
    @media (min-width: 1024px) and (max-width: 1300px) {
      .hero-stage { left: calc(50% - 330px); width: 660px; }
      .callout-top-left { left: -190px; }
      .hero-stage .orb-360 { right: -20px; width: 130px; height: 130px; }
    }
    .orbit-ring { border: 2.5px solid #F0FBFF; box-shadow: 0 0 6px 2px rgba(110, 205, 255, 0.9), 0 0 22px 7px rgba(160, 130, 255, 0.45), inset 0 0 6px 2px rgba(110, 205, 255, 0.85), inset 0 0 22px 7px rgba(170, 140, 255, 0.35); }

    /* Catalog cards as on the board: the grey tile is the card, badge in its corner, title below */
    .product-card { background: transparent; border: 0; box-shadow: none; padding: 0; border-radius: 0; }
    .product-card:hover { box-shadow: none; transform: none; }
    .product-card > div:first-child { position: relative; }
    .card-top-meta { position: absolute; top: 12px; right: 12px; z-index: 3; margin: 0; }
    .card-top-meta .mono { display: none; }
    .card-top-meta .badge-chartreuse { font-family: var(--font-sans); font-size: 0.68rem; padding: 3px 9px; }
    .card-img-wrap { margin: 0 0 14px !important; border-radius: 14px; }
    .card-img-wrap::after { background: #EDF0FA; }
    .product-card h3 { font-family: var(--font-sans) !important; font-weight: 500 !important; font-size: 1.08rem !important; letter-spacing: -0.01em; }
    [data-baddy-section="catalog-matrix"] .display-title { font-size: clamp(1.6rem, 2.6vw, 2.2rem) !important; font-weight: 600; letter-spacing: -0.02em; }
    .filter-bar { background: transparent; border: 0; box-shadow: none; padding-left: 0; padding-right: 0; backdrop-filter: none; }
    .filter-bar button, .filter-bar select { border-radius: 8px; }

    /* Drawer as on the board */
    .cart-drawer { background: #F3F3F4; }
    .ship-label { font-size: 1.05rem; font-weight: 600; }
    .progress-track { height: 6px; border-radius: 6px; background: #DADBDF; }
    .progress-fill { border-radius: 6px; }
    #proceedCheckoutBtn { min-height: 52px; border-radius: 8px; font-size: 0.95rem; background: #000000; border-color: #000000; }
    .express-grid { grid-template-columns: 1fr; }
    .express-grid .express-dark { display: none; }
    .express-grid .btn-outline { min-height: 48px; border-radius: 8px; border: 1px solid #C9CACE; font-size: 0.9rem !important; }
    .express-grid .btn-outline::first-letter { color: #3D7BF7; font-size: 1.15em; }
    .drawer-footer [data-i18n="est_total"] { font-family: var(--font-sans); font-size: 1rem !important; font-weight: 600 !important; }
    .drawer-header, .drawer-footer, .shipping-bar-wrap { background: transparent; }
    .express-grid .btn-outline::first-letter { color: inherit; font-size: inherit; }
    .express-grid .btn-outline { gap: 10px; }
    .express-grid .btn-outline::before { content: ''; width: 18px; height: 18px; border-radius: 50%; flex: none; background: radial-gradient(circle at 50% 50%, #FFFFFF 0 3px, transparent 3.5px), radial-gradient(circle, #3D7BF7 0 6px, #7FA8FF 6.5px 9px); }
    @media (max-width: 599px) {
      .cards-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px 12px; }
      .product-card h3 { font-size: 0.92rem !important; line-height: 1.25 !important; }
      .product-card h3 + p, .product-card .spec-chips, .product-card [class*="spec"] { display: none; }
      .product-card .card-top-meta { top: 8px; right: 8px; }
      .product-card .card-top-meta .badge-chartreuse { font-size: 0.6rem; padding: 2px 7px; }
      .filter-bar .filter-chip, .filter-bar [data-filter] { padding: 7px 11px; font-size: 0.72rem; }
    }
    @media (max-width: 599px) {
      .product-card .card-footer { flex-direction: column; align-items: stretch; gap: 8px; padding-top: 8px; }
      .product-card .card-footer > div:first-child span:first-child { font-size: 1.05rem !important; }
      .product-card .card-footer > div:last-child { display: grid !important; grid-template-columns: 1fr; }
      .product-card .card-footer .btn-outline { display: none; }
      .product-card .card-footer .quick-add-btn { width: 100%; }
    }

    /* Pass 4: positions measured against the board at 1440 px */
    .site-header .brand-logo { font-size: 1.55rem; font-weight: 600; }
    .nav-link { font-size: 1rem; font-weight: 500; letter-spacing: 0.01em; }
    .desktop-nav { gap: 34px; }
    .auth-btn { min-height: 44px; font-size: 1.05rem; padding: 8px 20px; border-radius: 7px; }
    .kinetic-widget > div:first-child { display: contents !important; }
    @media (min-width: 1024px) {
      .container { padding-left: 32px; padding-right: 32px; }
      .hero-grid { padding-top: 6px; }
      .hero-search-pill { top: 30px; }
      .hero-stage .particle-badge:nth-of-type(1) { left: 44px !important; top: 300px !important; width: 30px !important; height: 30px !important; right: auto !important; bottom: auto !important; }
      .hero-stage .particle-badge:nth-of-type(2) { left: 716px !important; top: 486px !important; width: 40px !important; height: 40px !important; right: auto !important; bottom: auto !important; }
      .hero-stage .particle-badge:nth-of-type(3) { left: 678px !important; top: 236px !important; width: 22px !important; height: 22px !important; right: auto !important; bottom: auto !important; border: 0; box-shadow: none; animation: none;
        background: radial-gradient(circle, #FFFFFF 0 1.5px, transparent 2px), linear-gradient(#FFFFFF, #FFFFFF) center / 1.5px 100% no-repeat, linear-gradient(90deg, #FFFFFF, #FFFFFF) center / 100% 1.5px no-repeat; filter: drop-shadow(0 0 3px rgba(150, 190, 255, 0.95)); clip-path: polygon(50% 0, 58% 42%, 100% 50%, 58% 58%, 50% 100%, 42% 58%, 0 50%, 42% 42%); }
      .hero-stage .orb-360 { width: 160px; height: 160px; top: 162px; right: -84px; }
      .callout-top-left { left: -284px; top: 380px; }
      .callout-bottom-right { top: 690px; right: -54px; }
      .callout-bottom-right::after { width: 110px; height: 76px; }
      .orbit-ring { width: 118%; left: 59%; top: 59%; aspect-ratio: 2.9 / 1; transform: translate(-50%, -50%) rotate(-12deg); }
      .hero-copy { top: 700px; left: 182px; }
    }
    .kinetic-widget { gap: 12px; }
    .kinetic-widget .stepper-pill { margin-top: 4px; }
    .orbit-ring { border: 2px solid #FBFEFF; box-shadow: 0 0 4px 1px rgba(150, 225, 255, 0.95), 0 0 14px 4px rgba(120, 200, 255, 0.55), 0 0 30px 8px rgba(175, 145, 255, 0.35), inset 0 0 4px 1px rgba(150, 225, 255, 0.9), inset 0 0 14px 4px rgba(120, 200, 255, 0.45), inset 0 0 30px 8px rgba(175, 145, 255, 0.28); }
    body { background-size: 474px 474px; background-position: -2px 0; }
    @media (min-width: 1024px) {
      .container { padding-left: 50px; padding-right: 38px; }
      .hero-headline { font-size: min(6.98rem, 7.75vw); }
      .site-header .brand-logo { font-size: 1.62rem; letter-spacing: 0; }
    }
    @media (min-width: 1024px) {
      .hero-headline { font-size: min(6.77rem, 7.53vw); }
      .hero-grid { padding-top: 15px; }
      .header-inner { position: relative; }
      .desktop-nav { position: absolute; left: 50%; transform: translateX(-50%); }
    }

    /* Pass 5: pixel targets from the board (1440 px) */
    .header-actions .lang-toggle { order: -2; }
    .header-actions .cart-trigger { order: -1; }
    .auth-btn { min-height: 39px; font-size: 1.02rem; padding: 0 20px; }
    .login-btn { min-width: 93px; }
    .signup-btn { min-width: 126px; }
    .callout-tag { font-size: 0.82rem; padding: 5px 13px; }
    .kinetic-widget { gap: 9px; }
    .kinetic-widget .stepper-pill { margin-top: 0; gap: 11px; }
    .kinetic-widget #tempReadout { width: 60px; }
    .kinetic-widget #barReadout { padding-left: 14px; }
    @media (min-width: 1024px) {
      .container { padding-right: 48px; }
      .hero-search-pill { top: 40px; right: 7px; padding: 6px 15px; font-size: 0.86rem; }
      .orbit-ring { width: 85.25%; left: 50.4%; top: 48.5%; aspect-ratio: 2.57 / 1; transform: translate(-50%, -50%) rotate(-11.8deg); }
      .hero-stage .orb-360 { width: 166px; height: 166px; top: 131px; right: -80px; }
      .hero-stage .particle-badge:nth-of-type(1) { left: 37px !important; top: 281px !important; }
      .hero-stage .particle-badge:nth-of-type(2) { left: 708px !important; top: 462px !important; }
      .hero-stage .particle-badge:nth-of-type(3) { left: 669px !important; top: 208px !important; }
      .callout-top-left { left: -277px; top: 359px; }
      .callout-bottom-right { top: 674px; }
      .hero-copy { left: 147px; top: 695px; }
    }
    /* Pass 6: colours corrected from the colour test */
    .callout-tag { background: #D8F834; }
    .site-header { background: rgba(243, 242, 237, 0.97); }
    .kinetic-widget .stepper-btn { background: #EFF0EB; }
    .hero-stage::before { background: radial-gradient(ellipse at 45% 50%, rgba(206, 214, 240, 0.9) 0%, rgba(220, 226, 244, 0.65) 34%, rgba(232, 230, 242, 0.32) 54%, transparent 70%); }
    @media (min-width: 1024px) {
      .desktop-nav .nav-link[data-route="product"] { display: none; }
      .desktop-nav { gap: 44px; }
      .cart-trigger [data-i18n="cart_btn"] { display: none; }
      .cart-trigger { min-height: 39px; padding: 0 12px; background: transparent; color: #111111; border: 1px solid rgba(17, 17, 17, 0.22); }
      .cart-trigger .cart-count-pill { background: #D8F834; color: #111111; }
      .lang-toggle { background: transparent; border: 1px solid rgba(17, 17, 17, 0.14); }
      .header-actions { gap: 9px; }
    }
    @media (min-width: 1024px) { .nav-link { font-size: 1.12rem; } .desktop-nav { gap: 52px; } }
    /* Tiles under the hero, staggered as on the board */
    @media (min-width: 1024px) {
      [data-baddy-section="trending-drops"] > .section-header { display: none; }
      [data-baddy-section="trending-drops"] { margin-top: 0; }
      #homeTrendingGrid { grid-template-columns: 2.62fr 1fr 1fr; gap: 0 24px; align-items: start; }
      #homeTrendingGrid .product-card:nth-child(n+4) { display: none; }
      #homeTrendingGrid .product-card:nth-child(1) { grid-column: auto !important; }
      #homeTrendingGrid .product-card:nth-child(1) .card-img-wrap { aspect-ratio: 735 / 560; }
      #homeTrendingGrid .product-card:nth-child(2) { margin-top: 50px; }
      #homeTrendingGrid .product-card:nth-child(3) { margin-top: 100px; }
      #homeTrendingGrid .product-card:nth-child(n+2) .card-img-wrap { aspect-ratio: 280 / 420; }
    }
    @media (min-width: 1024px) {
      .hero-grid { min-height: 1070px; }
      #homeTrendingGrid .card-img-wrap { padding: 7% 9%; }
      #homeTrendingGrid .card-img-wrap img { object-fit: contain; }
    }
    .card-img-wrap { background: #F3F1ED; }
/* WCAG AA contrast: darker or lighter shades of the template colours, so a changed colour keeps working */
#detailAddToCartBtn,#detailAddToCartBtn:hover{background:color-mix(in srgb,var(--accent-vermilion) 80%,#000);border-color:transparent}
</style>
</head>
<body>

  <!-- Baddy Section: Global Navigation Header -->
  <header class="site-header" data-baddy-section="global-header">
    <div class="container header-inner">
      <a href="#/home" class="brand-logo" data-baddy-text>
        <span class="brand-mark" aria-hidden="true">N/L</span>
        <span>NEO / LABS</span>
      </a>

      <nav class="desktop-nav" aria-label="Primary Navigation">
        <a href="#/home" class="nav-link" data-route="home" data-i18n="nav_home" data-baddy-text>Home</a>
        <a href="#/catalog" class="nav-link" data-route="catalog" data-i18n="nav_catalog" data-baddy-text>Catalog</a>
        <a href="#/product/oled-09" class="nav-link" data-route="product" data-i18n="nav_product" data-baddy-text>Spatial OLED</a>
        <a href="#/dashboard" class="nav-link" data-route="dashboard" data-i18n="nav_dashboard" data-baddy-text>Dashboard</a>
      </nav>

      <div class="header-actions">
        <div class="lang-toggle" role="group" aria-label="Language Switcher" data-baddy-widget="language-switcher">
          <button type="button" class="lang-btn active" data-lang="en">EN</button>
          <button type="button" class="lang-btn" data-lang="ru">RU</button>
        </div>

        <a href="#/dashboard" class="auth-btn login-btn" data-i18n="log_in" data-baddy-text>Log in</a>
        <a href="#/dashboard" class="auth-btn signup-btn" data-i18n="sign_up" data-baddy-text>Sign Up</a>

        <button type="button" class="cart-trigger" id="openCartBtn" title="Open Smart Cart" data-baddy-widget="cart-trigger">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
          <span data-i18n="cart_btn" data-baddy-text>CART</span>
          <span class="cart-count-pill" id="headerCartCount">0</span>
        </button>
      </div>
    </div>
  </header>

  <!-- ========================================================================
       VIEW 1: HOME // SPATIAL LIVING
       ======================================================================== -->
  <main data-view="home" class="active">
    <div class="container">
      <!-- Baddy Section: Spatial Hero Showcase -->
      <section class="hero-grid" data-baddy-section="hero-spatial">
        <div class="hero-head">
          <span class="badge-chartreuse" data-i18n="hero_badge" data-baddy-text>DROP 01 // TRANSPARENT CHASSIS ARCHITECTURE</span>
          <h1 class="display-title hero-headline" data-i18n="hero_title" data-baddy-text>NEO / LABS //
ARCHI&shy;TECTURAL TECH
// DROP 01</h1>
          <a href="#/catalog" class="hero-search-pill"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span data-i18n="hero_search" data-baddy-text>Explore the spec matrix</span></a>
        </div>
        <div class="hero-copy">
          <p class="hero-sub" data-i18n="hero_subtitle" data-baddy-text>Precision domestic robotics, modular acoustics, and transparent polycarbonate appliances engineered with exposed titanium internals.</p>

          <div class="hero-cta-row">
            <a href="#/catalog" class="btn-primary" data-i18n="hero_cta_primary" data-baddy-text>EXPLORE SPEC MATRIX</a>
            <a href="#/product/espresso-01" class="btn-outline" data-i18n="hero_cta_secondary" data-baddy-text>INSPECT NEO-01 CORE</a>
          </div>

          <!-- Kinetic Pressure / Extraction Counter -->
          <div class="kinetic-widget" data-baddy-widget="kinetic-pressure-counter">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="mono" style="font-size:0.72rem;font-weight:700;" data-i18n="kinetic_label" data-baddy-text>Extraction pressure</span>
              <span class="badge-ultramarine" id="barReadout">9.0 BAR</span>
            </div>
            <div class="stepper-pill">
              <button type="button" class="stepper-btn" id="barMinus" aria-label="Decrease pressure">−</button>
              <span class="mono" style="font-weight:700;font-size:0.9rem;" id="tempReadout">93.5°C // PID LOCKED</span>
              <button type="button" class="stepper-btn" id="barPlus" aria-label="Increase pressure">+</button>
            </div>
          </div>
        </div>

        <!-- 360° Interactive Stage -->
        <div class="hero-stage" id="heroStage" data-baddy-widget="hero-360-stage">
          <span class="particle-badge" style="width:34px;height:34px;top:18%;left:14%;"></span>
          <span class="particle-badge" style="width:22px;height:22px;bottom:24%;left:18%;animation-delay:1.5s;"></span>
          <span class="particle-badge" style="width:28px;height:28px;top:45%;right:12%;animation-delay:2.8s;"></span>

          <span class="orbit-ring" aria-hidden="true"></span>
          <div class="callout-tag callout-top-left" data-i18n="tag_boiler" data-baddy-text>Dual quartz thermoblock</div>
          <div class="callout-tag callout-bottom-right" data-i18n="tag_chassis" data-baddy-text>Optical polycarbonate shell</div>

          <!-- Draggable 360° Circular Glass Badge -->
          <div class="orb-360" id="draggable360Orb" role="button" tabindex="0" title="Drag or click to rotate 360 degree product view" data-baddy-widget="draggable-360-orb">
            <strong>360°</strong>
            <span data-i18n="orb_label" data-baddy-text>Interactive view</span>
          </div>

          <img
            id="heroEspressoImg"
            class="hero-product-img"
            src="images/espresso-front.webp"
            data-baddy-image="espresso-front"
            alt="NEO-01 Espresso Core transparent polycarbonate espresso machine front three-quarter view"
            width="600"
            height="600"
            fetchpriority="high"
          >

          <div class="angle-switcher" role="group" aria-label="Camera Angles">
            <button type="button" class="angle-btn active" data-angle="0" data-i18n="angle_front">01 // FRONT 3/4</button>
            <button type="button" class="angle-btn" data-angle="1" data-i18n="angle_side">02 // PROFILE</button>
            <button type="button" class="angle-btn" data-angle="2" data-i18n="angle_back">03 // REAR MANIFOLD</button>
            <button type="button" class="angle-btn" data-angle="3" data-i18n="angle_top">04 // TOP ARRAY</button>
          </div>
        </div>
      </section>

      <!-- Baddy Section: Trending Drop 01 Modules -->
      <section data-baddy-section="trending-drops">
        <div class="section-header">
          <div>
            <span class="badge-chartreuse" data-i18n="trending_kicker" data-baddy-text>ALLOCATION LIVE // BATCH 01</span>
            <h2 class="section-title" style="margin-top:8px;" data-i18n="trending_title" data-baddy-text>TRENDING ARCHITECTURAL DROPS</h2>
          </div>
          <a href="#/catalog" class="btn-outline" data-i18n="view_all_btn" data-baddy-text>VIEW ALL 14 MODULES →</a>
        </div>

        <div class="cards-grid" id="homeTrendingGrid"></div>
      </section>

      <!-- Baddy Section: Kinetic Telemetry Metrics -->
      <section class="metrics-strip" id="metricsStrip" data-baddy-section="kinetic-metrics">
        <div class="metric-card">
          <div class="metric-val" data-target="14" data-suffix=" MODULES">14 MODULES</div>
          <div class="metric-label" data-i18n="metric_1" data-baddy-text>DROP 01 ARCHITECTURAL UNITS</div>
        </div>
        <div class="metric-card">
          <div class="metric-val" data-target="99.4" data-suffix="%">99.4%</div>
          <div class="metric-label" data-i18n="metric_2" data-baddy-text>OPTICAL CHASSIS CLARITY</div>
        </div>
        <div class="metric-card">
          <div class="metric-val" data-target="18" data-suffix=" dBA">18 dBA</div>
          <div class="metric-label" data-i18n="metric_3" data-baddy-text>ACOUSTIC NOISE FLOOR</div>
        </div>
        <div class="metric-card">
          <div class="metric-val" data-target="5" data-suffix=" YRS">5 YRS</div>
          <div class="metric-label" data-i18n="metric_4" data-baddy-text>MODULAR HARDWARE WARRANTY</div>
        </div>
      </section>

      <!-- Baddy Section: Interactive Architecture Inspector -->
      <section data-baddy-section="architecture-inspector">
        <div class="section-header">
          <div>
            <span class="badge-ultramarine" data-i18n="inspector_kicker" data-baddy-text>INTERNAL TELEMETRY // X-RAY</span>
            <h2 class="section-title" style="margin-top:8px;" data-i18n="inspector_title" data-baddy-text>EXPOSED COMPONENT ARCHITECTURE</h2>
          </div>
        </div>

        <div class="inspector-grid" data-baddy-widget="component-inspector">
          <div class="inspector-tabs" id="inspectorTabs">
            <button type="button" class="inspector-tab active" data-part="0">
              <div class="mono" style="font-size:0.72rem;color:var(--accent-ultramarine);font-weight:700;" data-tr="01 // CHASSIS">01 // CHASSIS</div>
              <div style="font-weight:700;font-size:1.05rem;margin-top:4px;" data-i18n="part_1_name" data-baddy-text>Anti-Static Optical Polycarbonate</div>
            </button>
            <button type="button" class="inspector-tab" data-part="1">
              <div class="mono" style="font-size:0.72rem;color:var(--accent-ultramarine);font-weight:700;" data-tr="02 // THERMAL & ACOUSTIC">02 // THERMAL & ACOUSTIC</div>
              <div style="font-weight:700;font-size:1.05rem;margin-top:4px;" data-i18n="part_2_name" data-baddy-text>CNC Grade-5 Matte Titanium Heat Sinks</div>
            </button>
            <button type="button" class="inspector-tab" data-part="2">
              <div class="mono" style="font-size:0.72rem;color:var(--accent-ultramarine);font-weight:700;" data-tr="03 // CONNECTIVITY">03 // CONNECTIVITY</div>
              <div style="font-weight:700;font-size:1.05rem;margin-top:4px;" data-i18n="part_3_name" data-baddy-text>Matter-over-Thread & Ultra-Wideband Mesh</div>
            </button>
          </div>

          <div class="glass-panel inspector-display" id="inspectorDisplay">
            <div>
              <span class="badge-chartreuse" id="inspectorCode">SPEC // MAT-PC-09</span>
              <h3 style="font-family:var(--font-display);font-size:1.5rem;margin-top:14px;" id="inspectorHeading" data-tr="Anti-Static Optical Polycarbonate">Anti-Static Optical Polycarbonate</h3>
              <p style="color:var(--ink-secondary);margin-top:10px;" id="inspectorDesc" data-tr="Injection-molded 6mm aerospace-grade clear polymer engineered to resist UV yellowing, thermal expansion, and acoustic resonance while revealing precision internal routing.">Injection-molded 6mm aerospace-grade clear polymer engineered to resist UV yellowing, thermal expansion, and acoustic resonance while revealing precision internal routing.</p>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:12px;">
              <span class="spec-chip" id="inspectorStat1" data-tr="TRANSMITTANCE: 99.4%">TRANSMITTANCE: 99.4%</span>
              <span class="spec-chip" id="inspectorStat2" data-tr="THERMAL LIMIT: 145°C">THERMAL LIMIT: 145°C</span>
              <span class="spec-chip" id="inspectorStat3" data-tr="RECYCLABLE GRADE: 100%">RECYCLABLE GRADE: 100%</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Baddy Section: Spatial Living Lifestyle Showcase -->
      <section class="lifestyle-banner" data-baddy-section="spatial-lifestyle">
        <img
          src="images/lifestyle-interior.webp"
          data-baddy-image="lifestyle-interior"
          alt="Minimalist brutalist concrete and warm travertine living space furnished with NEO LABS transparent devices"
          width="1600"
          height="900"
          loading="lazy"
        >
        <div class="lifestyle-overlay">
          <span class="badge-chartreuse" style="width:fit-content;margin-bottom:12px;" data-i18n="lifestyle_badge" data-baddy-text>SPATIAL INTEGRATION // ENVIRONMENT 01</span>
          <h2 class="display-title" style="font-size:clamp(1.6rem,3.4vw,2.9rem);max-width:720px;margin-bottom:14px;" data-i18n="lifestyle_title" data-baddy-text>DESIGNED TO DISSOLVE INTO ARCHITECTURAL SPACE</h2>
          <p style="max-width:560px;color:rgba(255,255,255,0.85);margin-bottom:20px;" data-i18n="lifestyle_desc" data-baddy-text>Every NEO / LABS unit harmonizes with travertine, brushed aluminum, and raw concrete—turning utility hardware into kinetic sculpture.</p>
          <div>
            <a href="#/product/oled-09" class="btn-primary" data-i18n="lifestyle_cta" data-baddy-text>EXPERIENCE HORIZON OLED</a>
          </div>
        </div>
      </section>
    </div>
  </main>

  <!-- ========================================================================
       VIEW 2: CATALOG // INTERACTIVE SPEC MATRIX
       ======================================================================== -->
  <main data-view="catalog">
    <div class="container">
      <!-- Baddy Section: Catalog Header & Spec Matrix Filters -->
      <section data-baddy-section="catalog-matrix">
        <div class="section-header">
          <div>
            <span class="badge-chartreuse" data-i18n="catalog_kicker" data-baddy-text>COMPLETE INVENTORY // 14 UNITS</span>
            <h1 class="display-title" style="font-size:clamp(2rem,4vw,3.4rem);margin-top:8px;" data-i18n="catalog_title" data-baddy-text>CATALOG // INTERACTIVE SPEC MATRIX</h1>
          </div>
          <div class="mono" style="font-weight:700;font-size:0.85rem;" id="catalogResultCount">SHOWING 14 OF 14 MODULES</div>
        </div>

        <div class="glass-panel filter-bar" data-baddy-widget="spec-matrix-filters">
          <div class="category-pills" id="categoryFilterBar" role="group" aria-label="Product Categories">
            <button type="button" class="btn-outline active" data-cat="All" data-i18n="cat_all">ALL SYSTEMS</button>
            <button type="button" class="btn-outline" data-cat="Robotics" data-i18n="cat_robotics">ROBOTICS</button>
            <button type="button" class="btn-outline" data-cat="Modular Audio" data-i18n="cat_audio">MODULAR AUDIO</button>
            <button type="button" class="btn-outline" data-cat="Smart Displays" data-i18n="cat_displays">SMART DISPLAYS</button>
            <button type="button" class="btn-outline" data-cat="Appliances" data-i18n="cat_appliances">APPLIANCES</button>
          </div>

          <div class="spec-controls">
            <div class="control-group">
              <label for="priceRangeInput"><span data-i18n="filter_price">MAX PRICE</span>: <span id="priceRangeVal">$4,500</span></label>
              <input type="range" id="priceRangeInput" min="300" max="4500" step="50" value="4500">
            </div>

            <div class="control-group">
              <label for="noiseFilterSelect" data-i18n="filter_noise">ACOUSTIC CEILING</label>
              <select id="noiseFilterSelect">
                <option value="all" data-tr="ALL ACOUSTIC LEVELS">ALL ACOUSTIC LEVELS</option>
                <option value="silent" data-tr="ULTRA-SILENT (≤ 25 dBA)">ULTRA-SILENT (&le; 25 dBA)</option>
                <option value="quiet" data-tr="LOW NOISE (≤ 45 dBA)">LOW NOISE (&le; 45 dBA)</option>
              </select>
            </div>

            <div class="control-group">
              <label for="connFilterSelect" data-i18n="filter_conn">PROTOCOL / CONNECTIVITY</label>
              <select id="connFilterSelect">
                <option value="all">ALL PROTOCOLS</option>
                <option value="Thread">MATTER / THREAD</option>
                <option value="Wi-Fi 7">WI-FI 7 / UWB</option>
                <option value="Balanced XLR">BALANCED XLR / OPTICAL</option>
              </select>
            </div>

            <div class="control-group">
              <label for="sortSelect" data-i18n="filter_sort">SORT MATRIX</label>
              <select id="sortSelect">
                <option value="featured">ARCHITECTURAL ORDER</option>
                <option value="price-asc">PRICE: LOW TO HIGH</option>
                <option value="price-desc">PRICE: HIGH TO LOW</option>
                <option value="rating">TELEMETRY RATING</option>
              </select>
            </div>
          </div>
        </div>

        <div class="cards-grid bento-grid" id="catalogGrid"></div>
      </section>
    </div>
  </main>

  <!-- ========================================================================
       VIEW 3: PRODUCT DETAIL // 360° & EXPLODED VIEW
       ======================================================================== -->
  <main data-view="product">
    <div class="container">
      <!-- Baddy Section: Product Detail & Exploded View -->
      <section class="product-detail-grid" data-baddy-section="product-detail-main">
        <!-- Left: Interactive Exploded / Standard Viewer -->
        <div class="product-stage-card" data-baddy-widget="exploded-view-stage">
          <div class="stage-toolbar">
            <div style="display:flex;gap:8px;flex-wrap:wrap;" id="viewModeButtons">
              <button type="button" class="btn-outline active" id="modeStandardBtn" data-i18n="view_assembled">ASSEMBLED CHASSIS</button>
              <button type="button" class="btn-outline" id="modeExplodedBtn" data-i18n="view_exploded">EXPLODED LAYER VIEW</button>
            </div>
            <button type="button" class="btn-secondary" id="openArModalBtn" data-baddy-widget="ar-qr-trigger">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
              <span data-i18n="ar_btn">AR SPATIAL QR</span>
            </button>
          </div>

          <div class="hotspot-viewport" id="productViewport">
            <img
              id="detailMainImg"
              src="images/curved-oled.webp"
              data-baddy-image="curved-oled"
              alt="HorizonOLED Curved Spatial Display"
              width="600"
              height="600"
              loading="lazy"
            >
            <div id="hotspotPinsContainer"></div>
          </div>

          <div class="hotspot-popover" id="hotspotDetailBox">
            <div class="mono" style="font-size:0.72rem;font-weight:700;color:var(--accent-ultramarine);" id="hotspotTag">LAYER 01 // PANEL</div>
            <div style="font-weight:700;margin-top:4px;" id="hotspotTitle">Micro-Lens Tandem OLED Matrix</div>
            <p style="font-size:0.86rem;color:var(--ink-secondary);margin-top:4px;" id="hotspotBody">2,400-nit peak luminance bonded to 3.8mm anti-reflective sapphire-coated glass with zero bezel border.</p>
          </div>
        </div>

        <!-- Right: Specifications, Variant Selector & Add to Cart -->
        <div>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <span class="badge-chartreuse" id="detailCategoryBadge">SMART DISPLAYS</span>
            <span class="mono" style="font-size:0.78rem;color:var(--ink-secondary);" id="detailSku">SKU // NL-OLED-09</span>
          </div>

          <h1 class="display-title" style="font-size:clamp(1.9rem,3.6vw,3rem);margin:14px 0 12px;" id="detailTitle" data-baddy-text>HorizonOLED Curved Spatial Display</h1>
          <p style="color:var(--ink-secondary);margin-bottom:20px;" id="detailShortDesc" data-baddy-text>Curved 1800R transparent-back OLED display with floating titanium acoustic pedestal and exposed logic board.</p>

          <div style="display:flex;align-items:baseline;flex-wrap:wrap;gap:8px 14px;margin-bottom:22px;">
            <span style="font-family:var(--font-display);font-size:2.3rem;font-weight:800;" id="detailPrice">$3,490</span>
            <span class="mono" style="text-decoration:line-through;color:var(--ink-secondary);font-size:1rem;" id="detailOldPrice">$3,890</span>
            <span class="badge-ultramarine" id="detailStock">IN STOCK // READY TO SHIP</span>
          </div>

          <!-- Size / Configuration Chips -->
          <div>
            <div class="mono" style="font-size:0.75rem;font-weight:700;text-transform:uppercase;" data-i18n="select_config">SELECT CONFIGURATION / DIMENSION</div>
            <div class="variant-chips" id="detailVariants" role="group" aria-label="Product Variants"></div>
          </div>

          <!-- Quantity & Primary CTA -->
          <div style="display:flex;flex-wrap:wrap;gap:14px;align-items:center;margin-bottom:28px;">
            <div class="stepper-pill" style="padding:8px 16px;">
              <button type="button" class="stepper-btn" id="detailQtyMinus" aria-label="Decrease quantity">−</button>
              <span class="mono" style="font-weight:700;min-width:24px;text-align:center;" id="detailQtyVal">1</span>
              <button type="button" class="stepper-btn" id="detailQtyPlus" aria-label="Increase quantity">+</button>
            </div>

            <button type="button" class="btn-primary" id="detailAddToCartBtn" style="flex:1;min-width:230px;" data-i18n="acquire_cta" data-baddy-text>ACQUIRE // ADD TO SYSTEM</button>
          </div>

          <!-- Technical Spec Pills -->
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:24px;">
            <div class="metric-card" style="padding:14px;">
              <div class="mono" style="font-size:0.68rem;color:var(--ink-secondary);" data-tr="POWER">POWER</div>
              <div class="mono" style="font-weight:700;font-size:0.88rem;margin-top:4px;" id="detailSpecPower">145W</div>
            </div>
            <div class="metric-card" style="padding:14px;">
              <div class="mono" style="font-size:0.68rem;color:var(--ink-secondary);" data-tr="ACOUSTICS">ACOUSTICS</div>
              <div class="mono" style="font-weight:700;font-size:0.88rem;margin-top:4px;" id="detailSpecNoise">0 dBA</div>
            </div>
            <div class="metric-card" style="padding:14px;">
              <div class="mono" style="font-size:0.68rem;color:var(--ink-secondary);" data-tr="INTERFACE">INTERFACE</div>
              <div class="mono" style="font-weight:700;font-size:0.88rem;margin-top:4px;" id="detailSpecConn">Wi-Fi 7 / UWB</div>
            </div>
          </div>

          <!-- Accordions -->
          <div data-baddy-widget="product-accordions">
            <div class="accordion-item open">
              <button type="button" class="accordion-trigger" aria-expanded="true">
                <span data-i18n="acc_specs">01 // ARCHITECTURAL SPECIFICATIONS</span>
                <span>+</span>
              </button>
              <div class="accordion-content" id="detailLongDesc">
                Precision CNC-milled Grade 5 titanium frame paired with an optically clear polycarbonate rear enclosure showcasing gold-plated PCB traces, custom GaN power regulation, and zero-latency wireless video receiver.
              </div>
            </div>
            <div class="accordion-item">
              <button type="button" class="accordion-trigger" aria-expanded="false">
                <span data-i18n="acc_delivery">02 // WHITE-GLOVE SPATIAL DELIVERY</span>
                <span>+</span>
              </button>
              <div class="accordion-content" data-i18n="acc_delivery_body">
                Complimentary insured architectural courier delivery on orders over $2,500. Includes unpacking, room placement, calibration, and eco-crate retrieval.
              </div>
            </div>
            <div class="accordion-item">
              <button type="button" class="accordion-trigger" aria-expanded="false">
                <span data-i18n="acc_warranty">03 // 5-YEAR MODULAR HARDWARE WARRANTY</span>
                <span>+</span>
              </button>
              <div class="accordion-content" data-i18n="acc_warranty_body">
                Every subsystem is serialized and modular. Hot-swappable power boards and sensor arrays ship within 24 hours anywhere in our service network.
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Baddy Section: Related Modules -->
      <section style="margin-top:64px;" data-baddy-section="related-products">
        <div class="section-header">
          <h2 class="section-title" data-i18n="related_title" data-baddy-text>COMPATIBLE ECOSYSTEM MODULES</h2>
        </div>
        <div class="cards-grid" id="relatedProductsGrid"></div>
      </section>
    </div>
  </main>

  <!-- ========================================================================
       VIEW 4: CHECKOUT // SYSTEM ACQUISITION
       ======================================================================== -->
  <main data-view="checkout">
    <div class="container">
      <!-- Baddy Section: Checkout Form & Summary -->
      <section data-baddy-section="checkout-flow">
        <div class="section-header">
          <div>
            <span class="badge-chartreuse" data-i18n="checkout_kicker" data-baddy-text>ENCRYPTED DISPATCH // DROP 01</span>
            <h1 class="display-title" style="font-size:clamp(2rem,4vw,3.2rem);margin-top:8px;" data-i18n="checkout_title" data-baddy-text>SYSTEM ACQUISITION // CHECKOUT</h1>
          </div>
        </div>

        <div id="checkoutContainer" class="two-col-layout">
          <form class="form-card" id="checkoutForm" data-baddy-widget="checkout-form" data-lead-slot>
            <h2 style="font-family:var(--font-display);font-size:1.3rem;" data-i18n="ship_heading">01 // SPATIAL DESTINATION</h2>
            <div class="field-grid two">
              <input type="text" class="input-field" id="chkName" required placeholder="Full Name / Architect Studio" value="Alexei Vance">
              <input type="email" class="input-field" id="chkEmail" required placeholder="Email for Telemetry Key" value="vance@atelier-spatial.io">
            </div>
            <div class="field-grid">
              <input type="text" class="input-field" id="chkAddress" required placeholder="Architectural Street Address" value="740 Mercer St, Penthouse B">
            </div>
            <div class="field-grid two">
              <input type="text" class="input-field" id="chkCity" required placeholder="City" value="New York, NY">
              <input type="text" class="input-field" id="chkZip" required placeholder="Postal Code" value="10013">
            </div>

            <h2 style="font-family:var(--font-display);font-size:1.3rem;margin-top:26px;" data-i18n="pay_heading">02 // SETTLEMENT METHOD</h2>
            <div class="variant-chips" id="paymentMethodGroup">
              <button type="button" class="variant-chip active" data-pay="Express Pay" data-tr="EXPRESS PAY">EXPRESS PAY</button>
              <button type="button" class="variant-chip" data-pay="Titanium Card">TITANIUM CARD •••• 4092</button>
              <button type="button" class="variant-chip" data-pay="USDC Crypto">USDC / ETH WALLET</button>
            </div>

            <button type="submit" class="btn-primary" style="width:100%;margin-top:12px;" data-i18n="place_order_btn">AUTHORIZE & DISPATCH ORDER</button>
          </form>

          <div class="form-card" data-baddy-widget="checkout-summary">
            <h2 style="font-family:var(--font-display);font-size:1.3rem;margin-bottom:16px;" data-i18n="order_manifest">ORDER MANIFEST</h2>
            <div id="checkoutItemsList" style="display:flex;flex-direction:column;gap:12px;margin-bottom:18px;"></div>
            <div style="border-top:1px solid var(--grid-line);padding-top:14px;display:flex;flex-direction:column;gap:8px;" class="mono">
              <div style="display:flex;justify-content:space-between;">
                <span data-i18n="subtotal_lbl">SUBTOTAL</span>
                <span id="chkSubtotal">$0</span>
              </div>
              <div style="display:flex;justify-content:space-between;">
                <span data-i18n="shipping_lbl">WHITE-GLOVE COURIER</span>
                <span id="chkShipping">FREE</span>
              </div>
              <div style="display:flex;justify-content:space-between;font-weight:800;font-size:1.1rem;padding-top:8px;border-top:1px solid var(--grid-line);">
                <span data-i18n="total_lbl">TOTAL</span>
                <span id="chkTotal">$0</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  </main>

  <!-- ========================================================================
       VIEW 5: DASHBOARD // ORDERS & LIVE DEVICE TELEMETRY
       ======================================================================== -->
  <main data-view="dashboard">
    <div class="container">
      <!-- Baddy Section: Client Telemetry & Orders Dashboard -->
      <section data-baddy-section="client-dashboard">
        <div class="section-header">
          <div>
            <span class="badge-ultramarine" data-i18n="dash_kicker" data-baddy-text>NODE OPERATOR // ONLINE</span>
            <h1 class="display-title" style="font-size:clamp(2rem,4vw,3.2rem);margin-top:8px;" data-i18n="dash_title" data-baddy-text>SYSTEM DASHBOARD // TELEMETRY</h1>
          </div>
          <button type="button" class="btn-outline" id="refreshTelemetryBtn" data-i18n="ping_btn">PING HARDWARE NODES</button>
        </div>

        <h2 class="section-title" style="font-size:1.4rem;margin-bottom:16px;" data-i18n="owned_devices_title">ACTIVE REGISTERED HARDWARE</h2>
        <div class="telemetry-grid" id="telemetryDevicesGrid" data-baddy-widget="telemetry-grid"></div>

        <h2 class="section-title" style="font-size:1.4rem;margin:40px 0 16px;" data-i18n="orders_history_title">DISPATCH & ACQUISITION LOG</h2>
        <div id="ordersListContainer" style="display:flex;flex-direction:column;gap:14px;" data-baddy-widget="orders-list"></div>
      </section>
    </div>
  </main>

  <!-- ========================================================================
       SLIDE-OUT SMART CART DRAWER
       ======================================================================== -->
  <div class="drawer-backdrop" id="cartBackdrop"></div>
  <aside class="cart-drawer" id="cartDrawer" aria-label="Smart Cart Drawer" data-baddy-section="smart-cart-drawer">
    <div class="drawer-header">
      <div>
        <span class="mono" style="font-size:0.7rem;color:var(--accent-ultramarine);font-weight:700;" data-tr="NEO / LABS // ALLOCATION">NEO / LABS // ALLOCATION</span>
        <h2 style="font-family:var(--font-display);font-size:1.35rem;font-weight:800;" data-i18n="smart_cart_title">Smart Cart</h2>
      </div>
      <button type="button" class="btn-outline" id="closeCartBtn" aria-label="Close Smart Cart" style="padding:8px 12px;">✕</button>
    </div>

    <div class="shipping-bar-wrap">
      <div class="ship-label" data-i18n="ship_label">Progressive Free Delivery</div>
      <div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:0.72rem;font-weight:700;">
        <span id="shippingGoalText">Add $2,500 for free white-glove delivery</span>
        <span id="shippingGoalPct">0%</span>
      </div>
      <div class="progress-track">
        <div class="progress-fill" id="shippingProgressFill" style="width:0%;"></div>
      </div>
    </div>

    <div class="drawer-items" id="cartItemsContainer"></div>

    <div class="drawer-footer">
      <div class="promo-row">
        <input type="text" id="promoInput" placeholder="PROMO CODE (TRY: NEOLABS10)" aria-label="Promo code">
        <button type="button" class="btn-secondary" id="applyPromoBtn" data-i18n="apply_btn">APPLY</button>
      </div>
      <div id="promoFeedback" class="mono" style="font-size:0.72rem;color:var(--accent-ultramarine);margin-bottom:10px;"></div>

      <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:14px;">
        <span class="mono" style="font-weight:700;font-size:0.85rem;" data-i18n="est_total">ESTIMATED TOTAL</span>
        <span style="font-family:var(--font-display);font-size:1.7rem;font-weight:800;" id="drawerTotalPrice">$0</span>
      </div>

      <a href="#/checkout" class="btn-primary" id="proceedCheckoutBtn" style="width:100%;" data-i18n="checkout_cta">PROCEED TO CHECKOUT</a>

      <div class="express-grid">
        <button type="button" class="btn-secondary express-dark" data-express="Express Pay" style="width:100%;font-size:0.74rem;" data-tr="EXPRESS PAY">EXPRESS PAY</button>
        <button type="button" class="btn-outline" data-express="Crypto USDC" style="width:100%;font-size:0.74rem;" data-tr="CRYPTO CHECKOUT">CRYPTO CHECKOUT</button>
      </div>
    </div>
  </aside>

  <!-- ========================================================================
       AR SPATIAL QR MODAL
       ======================================================================== -->
  <div class="modal-overlay" id="arModal" role="dialog" aria-modal="true" aria-labelledby="arModalTitle">
    <div class="modal-box">
      <span class="badge-chartreuse" style="margin-bottom:12px;">SPATIAL AR // LIDAR PREVIEW</span>
      <h2 id="arModalTitle" style="font-family:var(--font-display);font-size:1.45rem;margin-bottom:8px;" data-i18n="ar_modal_title">PROJECT IN YOUR SPACE</h2>
      <p style="font-size:0.88rem;color:var(--ink-secondary);margin-bottom:18px;" data-i18n="ar_modal_desc">Scan with iOS or Android camera to anchor a 1:1 scale transparent 3D model onto your floor or tabletop.</p>

      <!-- Crisp Inline SVG QR Code -->
      <div style="background:#FFFFFF;padding:18px;border-radius:16px;display:inline-block;border:1px solid rgba(20,20,19,0.12);margin-bottom:18px;">
        <svg width="160" height="160" viewBox="0 0 100 100" fill="#141413" aria-label="AR Spatial QR Code">
          <rect x="5" y="5" width="25" height="25" fill="none" stroke="#141413" stroke-width="5"/>
          <rect x="12" y="12" width="11" height="11"/>
          <rect x="70" y="5" width="25" height="25" fill="none" stroke="#141413" stroke-width="5"/>
          <rect x="77" y="12" width="11" height="11"/>
          <rect x="5" y="70" width="25" height="25" fill="none" stroke="#141413" stroke-width="5"/>
          <rect x="12" y="77" width="11" height="11"/>
          <rect x="40" y="10" width="8" height="8"/><rect x="52" y="18" width="8" height="8"/>
          <rect x="38" y="38" width="24" height="24" fill="#1A00FF"/>
          <rect x="44" y="44" width="12" height="12" fill="#D4FF00"/>
          <rect x="10" y="42" width="14" height="8"/><rect x="72" y="45" width="18" height="8"/>
          <rect x="42" y="72" width="10" height="18"/><rect x="65" y="70" width="12" height="12"/>
          <rect x="82" y="82" width="12" height="12"/>
        </svg>
      </div>

      <div style="display:flex;gap:10px;justify-content:center;">
        <button type="button" class="btn-primary" id="simulateArLaunchBtn" data-i18n="ar_sim_btn">SIMULATE AR CALIBRATION</button>
        <button type="button" class="btn-outline" id="closeArModalBtn" data-i18n="close_btn">CLOSE</button>
      </div>
    </div>
  </div>

  <!-- Mobile Bottom Navigation Bar -->
  <nav class="mobile-bottom-nav" aria-label="Mobile Navigation" data-baddy-section="mobile-bottom-nav">
    <a href="#/home" class="mobile-nav-item active" data-route="home">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
      <span data-i18n="m_home">Home</span>
    </a>
    <a href="#/catalog" class="mobile-nav-item" data-route="catalog">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
      <span data-i18n="m_catalog">Catalog</span>
    </a>
    <a href="#/product/oled-09" class="mobile-nav-item" data-route="product">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
      <span data-i18n="m_product">Product</span>
    </a>
    <button type="button" class="mobile-nav-item" id="mobileCartBtn">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
      <span data-i18n="m_cart">Cart</span>
    </button>
    <a href="#/dashboard" class="mobile-nav-item" data-route="dashboard">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
      <span data-i18n="m_dash">Dashboard</span>
    </a>
  </nav>

  <!-- Toast Notification Banner -->
  <div class="toast-banner" id="toastBanner" role="status" aria-live="polite"></div>

  <!-- Baddy Section: Global Footer -->
  <footer class="site-footer" data-baddy-section="global-footer">
    <div class="container" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px;">
      <div>
        <div class="brand-logo"><span class="brand-mark">N/L</span><span>NEO / LABS // DROP 01</span></div>
        <p class="mono" style="font-size:0.75rem;color:var(--ink-secondary);margin-top:6px;" data-i18n="footer_copy" data-baddy-text>ARCHITECTURAL HARDWARE & SPATIAL SYSTEMS. ALL UNITS SERIALIZED.</p>
      </div>
      <div class="mono" style="font-size:0.75rem;color:var(--ink-secondary);" data-baddy-text>
        
      </div>
    </div>
  </footer>

  <script>
    (() => {
      'use strict';

      /* ========================================================================
         1. BILINGUAL I18N DICTIONARY (EN + NATIVE TECHNICAL RU)
         ======================================================================== */
      const I18N = {
        en: {
          nav_home: 'Home',
          nav_catalog: 'Catalog',
          nav_product: 'Spatial OLED',
          nav_dashboard: 'Dashboard',
          log_in: 'Log in',
          sign_up: 'Sign Up',
          ship_label: 'Progressive Free Delivery',
          cart_btn: 'CART',
          hero_badge: 'DROP 01 // TRANSPARENT CHASSIS ARCHITECTURE',
          hero_title: 'NEO / LABS //\\nARCHI\\u00ADTECTURAL TECH\\n// DROP 01',
          hero_search: 'Explore the spec matrix',
          hero_subtitle: 'Precision domestic robotics, modular acoustics, and transparent polycarbonate appliances engineered with exposed titanium internals.',
          hero_cta_primary: 'EXPLORE SPEC MATRIX',
          hero_cta_secondary: 'INSPECT NEO-01 CORE',
          kinetic_label: 'Extraction pressure',
          tag_boiler: 'Dual quartz thermoblock',
          tag_chassis: 'Optical polycarbonate shell',
          orb_label: 'Interactive view',
          angle_front: '01 // FRONT 3/4',
          angle_side: '02 // PROFILE',
          angle_back: '03 // REAR MANIFOLD',
          angle_top: '04 // TOP ARRAY',
          metric_1: 'DROP 01 ARCHITECTURAL UNITS',
          metric_2: 'OPTICAL CHASSIS CLARITY',
          metric_3: 'ACOUSTIC NOISE FLOOR',
          metric_4: 'MODULAR HARDWARE WARRANTY',
          inspector_kicker: 'INTERNAL TELEMETRY // X-RAY',
          inspector_title: 'EXPOSED COMPONENT ARCHITECTURE',
          part_1_name: 'Anti-Static Optical Polycarbonate',
          part_2_name: 'CNC Grade-5 Matte Titanium Heat Sinks',
          part_3_name: 'Matter-over-Thread & Ultra-Wideband Mesh',
          trending_kicker: 'ALLOCATION LIVE // BATCH 01',
          trending_title: 'TRENDING ARCHITECTURAL DROPS',
          view_all_btn: 'VIEW ALL 14 MODULES →',
          lifestyle_badge: 'SPATIAL INTEGRATION // ENVIRONMENT 01',
          lifestyle_title: 'DESIGNED TO DISSOLVE INTO ARCHITECTURAL SPACE',
          lifestyle_desc: 'Every NEO / LABS unit harmonizes with travertine, brushed aluminum, and raw concrete—turning utility hardware into kinetic sculpture.',
          lifestyle_cta: 'EXPERIENCE HORIZON OLED',
          catalog_kicker: 'COMPLETE INVENTORY // 14 UNITS',
          catalog_title: 'CATALOG // INTERACTIVE SPEC MATRIX',
          cat_all: 'ALL SYSTEMS',
          cat_robotics: 'ROBOTICS',
          cat_audio: 'MODULAR AUDIO',
          cat_displays: 'SMART DISPLAYS',
          cat_appliances: 'APPLIANCES',
          filter_price: 'MAX PRICE',
          filter_noise: 'ACOUSTIC CEILING',
          filter_conn: 'PROTOCOL / CONNECTIVITY',
          filter_sort: 'SORT MATRIX',
          view_assembled: 'ASSEMBLED CHASSIS',
          view_exploded: 'EXPLODED LAYER VIEW',
          ar_btn: 'AR SPATIAL QR',
          select_config: 'SELECT CONFIGURATION / DIMENSION',
          acquire_cta: 'ACQUIRE // ADD TO SYSTEM',
          acc_specs: '01 // ARCHITECTURAL SPECIFICATIONS',
          acc_delivery: '02 // WHITE-GLOVE SPATIAL DELIVERY',
          acc_delivery_body: 'Complimentary insured architectural courier delivery on orders over $2,500. Includes unpacking, room placement, calibration, and eco-crate retrieval.',
          acc_warranty: '03 // 5-YEAR MODULAR HARDWARE WARRANTY',
          acc_warranty_body: 'Every subsystem is serialized and modular. Hot-swappable power boards and sensor arrays ship within 24 hours anywhere in our service network.',
          related_title: 'COMPATIBLE ECOSYSTEM MODULES',
          checkout_kicker: 'ENCRYPTED DISPATCH // DROP 01',
          checkout_title: 'SYSTEM ACQUISITION // CHECKOUT',
          ship_heading: '01 // SPATIAL DESTINATION',
          pay_heading: '02 // SETTLEMENT METHOD',
          place_order_btn: 'AUTHORIZE & DISPATCH ORDER',
          order_manifest: 'ORDER MANIFEST',
          subtotal_lbl: 'SUBTOTAL',
          shipping_lbl: 'WHITE-GLOVE COURIER',
          total_lbl: 'TOTAL',
          dash_kicker: 'NODE OPERATOR // ONLINE',
          dash_title: 'SYSTEM DASHBOARD // TELEMETRY',
          ping_btn: 'PING HARDWARE NODES',
          owned_devices_title: 'ACTIVE REGISTERED HARDWARE',
          orders_history_title: 'DISPATCH & ACQUISITION LOG',
          smart_cart_title: 'Smart Cart',
          apply_btn: 'APPLY',
          est_total: 'ESTIMATED TOTAL',
          checkout_cta: 'PROCEED TO CHECKOUT',
          ar_modal_title: 'PROJECT IN YOUR SPACE',
          ar_modal_desc: 'Scan with iOS or Android camera to anchor a 1:1 scale transparent 3D model onto your floor or tabletop.',
          ar_sim_btn: 'SIMULATE AR CALIBRATION',
          close_btn: 'CLOSE',
          m_home: 'Home',
          m_catalog: 'Catalog',
          m_product: 'Product',
          m_cart: 'Cart',
          m_dash: 'Dashboard',
          footer_copy: 'ARCHITECTURAL HARDWARE & SPATIAL SYSTEMS. ALL UNITS SERIALIZED.',
          add_short: '+ SYSTEM',
          inspect_short: 'INSPECT'
        },
        ru: {
          nav_home: 'Главная',
          nav_catalog: 'Каталог',
          nav_product: 'OLED-дисплей',
          nav_dashboard: 'Кабинет',
          log_in: 'Войти',
          sign_up: 'Регистрация',
          ship_label: 'Бесплатная доставка по порогу',
          cart_btn: 'КОРЗИНА',
          hero_badge: 'РЕЛИЗ 01 // АРХИТЕКТУРА ПРОЗРАЧНЫХ КОРПУСОВ',
          hero_title: 'NEO / LABS //\\nАРХИТЕКТУРНАЯ ТЕХНИКА\\n// DROP 01',
          hero_search: 'Открыть матрицу характеристик',
          hero_subtitle: 'Прецизионная домашняя робототехника, модульная акустика и техника в корпусах из оптического поликарбоната с открытыми титановыми узлами.',
          hero_cta_primary: 'ОТКРЫТЬ МАТРИЦУ МОДЕЛЕЙ',
          hero_cta_secondary: 'ИЗУЧИТЬ NEO-01 CORE',
          kinetic_label: 'Давление экстракции',
          tag_boiler: 'Двойной кварцевый термоблок',
          tag_chassis: 'Корпус из оптического поликарбоната',
          orb_label: 'Интерактивный обзор',
          angle_front: '01 // РАКУРС 3/4',
          angle_side: '02 // ПРОФИЛЬ',
          angle_back: '03 // ЗАДНИЙ КОЛЛЕКТОР',
          angle_top: '04 // ВЕРХНЯЯ ПАНЕЛЬ',
          metric_1: 'АРХИТЕКТУРНЫХ МОДУЛЕЙ В СЕРИИ',
          metric_2: 'ОПТИЧЕСКАЯ ПРОЗРАЧНОСТЬ',
          metric_3: 'ПОРОГ АКУСТИЧЕСКОГО ШУМА',
          metric_4: 'МОДУЛЬНАЯ ГАРАНТИЯ',
          inspector_kicker: 'ВНУТРЕННЯЯ ТЕЛЕМЕТРИЯ // РЕНТГЕН',
          inspector_title: 'ОТКРЫТАЯ КОМПОНЕНТНАЯ АРХИТЕКТУРА',
          part_1_name: 'Антистатический оптический поликарбонат',
          part_2_name: 'Фрезерованные радиаторы из титана Grade-5',
          part_3_name: 'Протокол Matter-over-Thread и UWB-сеть',
          trending_kicker: 'АКТУАЛЬНАЯ КВОТА // ПАРТИЯ 01',
          trending_title: 'КЛЮЧЕВЫЕ МОДУЛИ РЕЛИЗА',
          view_all_btn: 'ВСЕ 14 МОДУЛЕЙ →',
          lifestyle_badge: 'ПРОСТРАНСТВЕННАЯ ИНТЕГРАЦИЯ // СРЕДА 01',
          lifestyle_title: 'СОЗДАНО ДЛЯ РАСТВОРЕНИЯ В АРХИТЕКТУРЕ ИНТЕРЬЕРА',
          lifestyle_desc: 'Каждое устройство NEO / LABS органично сочетается с травертином, шлифованным алюминием и бетоном, превращая бытовые приборы в кинетическую скульптуру.',
          lifestyle_cta: 'ИЗУЧИТЬ HORIZON OLED',
          catalog_kicker: 'ПОЛНЫЙ РЕЕСТР // 14 УСТРОЙСТВ',
          catalog_title: 'КАТАЛОГ // ИНТЕРАКТИВНАЯ МАТРИЦА',
          cat_all: 'ВСЕ СИСТЕМЫ',
          cat_robotics: 'РОБОТОТЕХНИКА',
          cat_audio: 'МОДУЛЬНОЕ АУДИО',
          cat_displays: 'УМНЫЕ ДИСПЛЕИ',
          cat_appliances: 'ТЕХНИКА ДЛЯ ДОМА',
          filter_price: 'МАКС. ЦЕНА',
          filter_noise: 'УРОВЕНЬ ШУМА',
          filter_conn: 'ПРОТОКОЛ СВЯЗИ',
          filter_sort: 'СОРТИРОВКА',
          view_assembled: 'СОБРАННЫЙ КОРПУС',
          view_exploded: 'ПОСЛОЙНАЯ СХЕМА (EXPLODED)',
          ar_btn: 'AR-ПРОЕКЦИЯ QR',
          select_config: 'ВЫБЕРИТЕ КОНФИГУРАЦИЮ / ДИАГОНАЛЬ',
          acquire_cta: 'ДОБАВИТЬ В СИСТЕМУ',
          acc_specs: '01 // АРХИТЕКТУРНЫЕ ХАРАКТЕРИСТИКИ',
          acc_delivery: '02 // БЕРЕЖНАЯ ДОСТАВКА И ИНСТАЛЛЯЦИЯ',
          acc_delivery_body: 'Бесплатная застрахованная доставка курьерской службой при заказе от $2,500. Включает распаковку, установку по уровню и калибровку.',
          acc_warranty: '03 // 5 ЛЕТ МОДУЛЬНОЙ ГАРАНТИИ',
          acc_warranty_body: 'Каждый узел имеет серийный номер и модульную конструкцию. Сменные силовые платы и сенсорные блоки доставляются в течение 24 часов.',
          related_title: 'СОВМЕСТИМЫЕ МОДУЛИ ЭКОСИСТЕМЫ',
          checkout_kicker: 'ШИФРОВАННЫЙ ЗАКАЗ // DROP 01',
          checkout_title: 'ОФОРМЛЕНИЕ СИСТЕМЫ',
          ship_heading: '01 // АДРЕС ИНСТАЛЛЯЦИИ',
          pay_heading: '02 // СПОСОБ ОПЛАТЫ',
          place_order_btn: 'ПОДТВЕРДИТЬ И ОТПРАВИТЬ ЗАКАЗ',
          order_manifest: 'СПЕЦИФИКАЦИЯ ЗАКАЗА',
          subtotal_lbl: 'ПОДЫТОГ',
          shipping_lbl: 'КУРЬЕРСКАЯ ДОСТАВКА',
          total_lbl: 'ИТОГО',
          dash_kicker: 'ОПЕРАТОР УЗЛА // В СЕТИ',
          dash_title: 'ПАНЕЛЬ УПРАВЛЕНИЯ // ТЕЛЕМЕТРИЯ',
          ping_btn: 'ОПРОСИТЬ УЗЛЫ',
          owned_devices_title: 'АКТИВНЫЕ ЗАРЕГИСТРИРОВАННЫЕ УСТРОЙСТВА',
          orders_history_title: 'ЖУРНАЛ ЗАКАЗОВ И ЛОГИСТИКИ',
          smart_cart_title: 'Умная корзина',
          apply_btn: 'ПРИМЕНИТЬ',
          est_total: 'ПРЕДВАРИТЕЛЬНЫЙ ИТОГ',
          checkout_cta: 'ПЕРЕЙТИ К ОФОРМЛЕНИЮ',
          ar_modal_title: 'ПРОЕКЦИЯ В ВАШЕМ ИНТЕРЬЕРЕ',
          ar_modal_desc: 'Наведите камеру смартфона, чтобы разместить прозрачную 3D-модель в масштабе 1:1 в вашей комнате.',
          ar_sim_btn: 'ЗАПУСТИТЬ AR-КАЛИБРОВКУ',
          close_btn: 'ЗАКРЫТЬ',
          m_home: 'Главная',
          m_catalog: 'Каталог',
          m_product: 'Обзор',
          m_cart: 'Корзина',
          m_dash: 'Пульт',
          footer_copy: 'АРХИТЕКТУРНАЯ ТЕХНИКА И ПРОСТРАНСТВЕННЫЕ СИСТЕМЫ. ВСЕ УСТРОЙСТВА СЕРИАЛИЗОВАНЫ.',
          add_short: '+ В СИСТЕМУ',
          inspect_short: 'ОБЗОР'
        }
      };

      /* ========================================================================
         2. COMPLETE 14-PRODUCT CATALOGUE ARRAY
         ======================================================================== */
      const PRODUCTS = [
        {
          id: 'espresso-01',
          sku: 'NL-ESP-01',
          name: 'NEO-01 Espresso Core',
          name_ru: 'Кофемашина NEO-01 Espresso Core',
          category: 'Appliances',
          price: 1850,
          oldPrice: 2100,
          variants: [
            { label: 'Single Boiler 110V', delta: 0 },
            { label: 'Dual Thermoblock 220V', delta: 340 },
            { label: 'Plumbed Studio Edition', delta: 520 }
          ],
          specs: { power: '1450W', noise: '42 dBA', connectivity: 'Thread / Wi-Fi 7' },
          stock: 14,
          rating: 4.9,
          images: ['espresso-front.webp', 'espresso-side.webp', 'espresso-back.webp', 'espresso-top.webp'],
          shortDesc: 'Transparent optical polycarbonate espresso machine with analog pressure gauge and CNC titanium grouphead.',
          longDesc: 'Engineered with a crystal-clear 6mm polycarbonate housing revealing dual quartz thermoblocks, braided PTFE hydraulic lines, and a PID-stabilized rotary vane pump.'
        },
        {
          id: 'vacuum-02',
          sku: 'NL-ROB-02',
          name: 'AeroBot V2 Autonomous Sweeper',
          name_ru: 'Робот-пылесос AeroBot V2',
          category: 'Robotics',
          price: 1190,
          oldPrice: 1350,
          variants: [
            { label: 'Standard LiDAR Core', delta: 0 },
            { label: 'Auto-Empty Glass Dock', delta: 350 }
          ],
          specs: { power: '65W', noise: '24 dBA', connectivity: 'Thread / UWB' },
          stock: 22,
          rating: 4.8,
          images: ['robot-vacuum.webp'],
          shortDesc: 'Low-profile autonomous floor sweeper with solid-state LiDAR dome and exposed cyclone turbine.',
          longDesc: 'Features 8,500 Pa brushless suction visible through an anti-static clear shell, millimeter-wave obstacle avoidance, and whisper-quiet acoustic baffling.'
        },
        {
          id: 'arm-03',
          sku: 'NL-ROB-03',
          name: 'KineArm Desktop Manipulator',
          name_ru: 'Робо-манипулятор KineArm Desktop',
          category: 'Robotics',
          price: 2450,
          oldPrice: null,
          variants: [
            { label: '6-Axis Precision Gripper', delta: 0 },
            { label: 'Camera + Soldering End-Effector', delta: 420 }
          ],
          specs: { power: '120W', noise: '22 dBA', connectivity: 'Wi-Fi 7 / USB-C' },
          stock: 8,
          rating: 5.0,
          images: ['robotic-arm.webp'],
          shortDesc: '6-axis articulated studio robotic arm with harmonic drive actuators in transparent housings.',
          longDesc: 'Built for architectural model assembly, camera motion control, and precision lab automation with 0.05mm repeatability and zero-backlash strain wave gears.'
        },
        {
          id: 'window-04',
          sku: 'NL-ROB-04',
          name: 'GlassGlide Window Crawler',
          name_ru: 'Робот-мойщик окон GlassGlide',
          category: 'Robotics',
          price: 690,
          oldPrice: 790,
          variants: [
            { label: 'Single Facade Unit', delta: 0 },
            { label: 'Dual-Pane Architect Kit', delta: 190 }
          ],
          specs: { power: '80W', noise: '38 dBA', connectivity: 'Thread / BLE' },
          stock: 19,
          rating: 4.7,
          images: ['window-robot.webp'],
          shortDesc: 'Ultrasonic dual-mist glass cleaning robot with transparent vacuum impeller core.',
          longDesc: 'Adheres securely to floor-to-ceiling architectural glazing using a 3,800 Pa variable vacuum turbine while ultrasonic atomizers dissolve mineral residue.'
        },
        {
          id: 'speaker-05',
          sku: 'NL-AUD-05',
          name: 'SonicCore Modular Monitor',
          name_ru: 'Модульный монитор SonicCore',
          category: 'Modular Audio',
          price: 980,
          oldPrice: 1150,
          variants: [
            { label: 'Single Studio Monitor', delta: 0 },
            { label: 'Matched Stereo Pair', delta: 880 }
          ],
          specs: { power: '180W', noise: '0 dBA', connectivity: 'Balanced XLR / Wi-Fi 7' },
          stock: 16,
          rating: 4.9,
          images: ['modular-speaker.webp'],
          shortDesc: 'Acoustic-damped transparent enclosure housing a beryllium tweeter and long-throw carbon woofer.',
          longDesc: 'Internal titanium bracing eliminates cabinet diffraction while exposing the custom toroidal crossover network and Class-D GaN amplification stage.'
        },
        {
          id: 'stack-06',
          sku: 'NL-AUD-06',
          name: 'AetherStack Hi-Fi Amplifier',
          name_ru: 'Усилитель AetherStack Hi-Fi',
          category: 'Modular Audio',
          price: 2790,
          oldPrice: 3100,
          variants: [
            { label: '2-Tier Preamp + Amp', delta: 0 },
            { label: '3-Tier + R2R Ladder DAC', delta: 690 }
          ],
          specs: { power: '320W', noise: '0 dBA', connectivity: 'Balanced XLR / Optical' },
          stock: 7,
          rating: 5.0,
          images: ['audio-stack.webp'],
          shortDesc: 'Modular stacked reference amplifier with illuminated gold-trace PCBs and CNC heatsink fins.',
          longDesc: 'Delivers 250W per channel into 4 ohms with zero feedback distortion, housed in interlocking clear polycarbonate and bead-blasted titanium chassis blocks.'
        },
        {
          id: 'phones-07',
          sku: 'NL-AUD-07',
          name: 'LucidPhones Open-Back Planar',
          name_ru: 'Наушники LucidPhones Planar',
          category: 'Modular Audio',
          price: 740,
          oldPrice: null,
          variants: [
            { label: '4.4mm Balanced Silver Cable', delta: 0 },
            { label: 'Lossless UWB Wireless Module', delta: 160 }
          ],
          specs: { power: '15W', noise: '0 dBA', connectivity: 'Balanced XLR / UWB' },
          stock: 25,
          rating: 4.9,
          images: ['headphones.webp'],
          shortDesc: 'Open-back planar magnetic reference headphones with visible neodymium magnet arrays.',
          longDesc: 'Ultra-thin 2-micron diaphragm suspended inside transparent acoustic grilles with CNC titanium gimbals and breathable Alcantara ear cushions.'
        },
        {
          id: 'deck-08',
          sku: 'NL-AUD-08',
          name: 'VortexDeck Direct-Drive Turntable',
          name_ru: 'Проигрыватель винила VortexDeck',
          category: 'Modular Audio',
          price: 1650,
          oldPrice: 1890,
          variants: [
            { label: 'Moving Magnet Cartridge', delta: 0 },
            { label: 'MC Reference Cartridge', delta: 450 }
          ],
          specs: { power: '35W', noise: '14 dBA', connectivity: 'Balanced XLR / Wi-Fi 7' },
          stock: 11,
          rating: 4.9,
          images: ['turntable.webp'],
          shortDesc: 'Quartz-locked direct-drive turntable with frosted acrylic platter and carbon tonearm.',
          longDesc: 'Suspended on three isolated silicone-titanium feet, revealing the coreless stator coils and precision optical speed sensor beneath a monolithic clear plinth.'
        },
        {
          id: 'oled-09',
          sku: 'NL-DSP-09',
          name: 'HorizonOLED Curved Spatial Display',
          name_ru: 'Изогнутый дисплей HorizonOLED',
          category: 'Smart Displays',
          price: 3490,
          oldPrice: 3890,
          variants: [
            { label: '55" Spatial Curve', delta: 0 },
            { label: '65" Studio Reference', delta: 900 },
            { label: '77" Architectural Wall', delta: 2100 }
          ],
          specs: { power: '145W', noise: '0 dBA', connectivity: 'Wi-Fi 7 / UWB' },
          stock: 9,
          rating: 5.0,
          images: ['curved-oled.webp', 'oled-exploded.webp'],
          shortDesc: 'Curved 1800R transparent-back OLED display with floating titanium acoustic pedestal and exposed logic board.',
          longDesc: 'Precision CNC-milled Grade 5 titanium frame paired with an optically clear polycarbonate rear enclosure showcasing gold-plated PCB traces, custom GaN power regulation, and zero-latency wireless video receiver.'
        },
        {
          id: 'monitor-10',
          sku: 'NL-DSP-10',
          name: 'Prism27 Studio Reference Display',
          name_ru: 'Студийный монитор Prism27 5K',
          category: 'Smart Displays',
          price: 1590,
          oldPrice: 1750,
          variants: [
            { label: '27" 5K Standard Glass', delta: 0 },
            { label: '27" Nano-Texture Matte', delta: 250 }
          ],
          specs: { power: '95W', noise: '0 dBA', connectivity: 'Thunderbolt / Wi-Fi 7' },
          stock: 18,
          rating: 4.8,
          images: ['studio-monitor.webp'],
          shortDesc: '27-inch 5K 120Hz reference monitor with counterbalanced transparent spine and milled titanium stand.',
          longDesc: 'Factory-calibrated to Delta-E < 0.4 across 99.8% DCI-P3, featuring an exposed rear timing-controller board and magnetic ambient bias lighting.'
        },
        {
          id: 'frame-11',
          sku: 'NL-DSP-11',
          name: 'CanvasFrame E-Ink Architectural Art',
          name_ru: 'Арт-панель CanvasFrame E-Ink',
          category: 'Smart Displays',
          price: 890,
          oldPrice: null,
          variants: [
            { label: '32" Gallery Portrait', delta: 0 },
            { label: '42" Monolith Gallery', delta: 380 }
          ],
          specs: { power: '12W', noise: '0 dBA', connectivity: 'Thread / Wi-Fi 7' },
          stock: 27,
          rating: 4.8,
          images: ['smart-art-frame.webp'],
          shortDesc: 'Zero-glare color reflective e-paper architectural canvas in a floating clear perimeter frame.',
          longDesc: 'Consumes power only when switching generative artwork or architectural blueprints, running up to 6 months per charge with zero backlight emission.'
        },
        {
          id: 'fridge-12',
          sku: 'NL-APP-12',
          name: 'CryoVault Monolith Refrigerator',
          name_ru: 'Холодильник CryoVault Monolith',
          category: 'Appliances',
          price: 4290,
          oldPrice: 4690,
          variants: [
            { label: '24" Counter-Depth Column', delta: 0 },
            { label: '36" Dual-Zone French Door', delta: 1100 }
          ],
          specs: { power: '210W', noise: '29 dBA', connectivity: 'Thread / Wi-Fi 7' },
          stock: 5,
          rating: 4.9,
          images: ['smart-fridge.webp'],
          shortDesc: 'Electrochromic smart-tint glass refrigerator with matte titanium doors and exposed inverter compressor.',
          longDesc: 'Triple-pane argon-insulated glazing shifts from frosted opaque to crystal clear upon proximity detection, highlighting precision-chilled titanium shelving.'
        },
        {
          id: 'kettle-13',
          sku: 'NL-APP-13',
          name: 'HydroPulse Precision Kettle',
          name_ru: 'Чайник HydroPulse Precision',
          category: 'Appliances',
          price: 340,
          oldPrice: 390,
          variants: [
            { label: '0.9L Gooseneck Pour-Over', delta: 0 },
            { label: '1.2L Architectural Carafe', delta: 50 }
          ],
          specs: { power: '1200W', noise: '25 dBA', connectivity: 'Thread / BLE' },
          stock: 34,
          rating: 4.9,
          images: ['electric-kettle.webp'],
          shortDesc: 'Borosilicate glass and titanium gooseneck kettle with 0.5°C PID degree control and clear base.',
          longDesc: 'Features a counterbalanced titanium handle, real-time OLED rotary dial on a transparent power plinth, and rapid silent induction heating.'
        },
        {
          id: 'toaster-14',
          sku: 'NL-APP-14',
          name: 'ThermoSlot Quartz Toaster',
          name_ru: 'Тостер ThermoSlot Quartz',
          category: 'Appliances',
          price: 390,
          oldPrice: null,
          variants: [
            { label: '2-Slice Compact Core', delta: 0 },
            { label: '4-Slice Long-Slot Studio', delta: 140 }
          ],
          specs: { power: '1100W', noise: '18 dBA', connectivity: 'Thread / BLE' },
          stock: 29,
          rating: 4.7,
          images: ['smart-toaster.webp'],
          shortDesc: 'Motorized-lift quartz toaster with borosilicate viewing chambers and titanium chassis.',
          longDesc: 'Infrared quartz heating elements toast evenly in 55 seconds while optical browning sensors monitor surface caramelization through transparent side panels.'
        }
      ];

      /* ========================================================================
         3. APPLICATION STATE & SAFE LOCALSTORAGE HELPERS
         ======================================================================== */
      const STORAGE_CART_KEY = 'neolabs_cart_v1';
      const STORAGE_LANG_KEY = 'neolabs_lang_v1';

      function safeGetStorage(key, fallback) {
        try {
          const raw = window.localStorage.getItem(key);
          return raw ? JSON.parse(raw) : fallback;
        } catch (err) {
          return fallback;
        }
      }

      function safeSetStorage(key, value) {
        try {
          window.localStorage.setItem(key, JSON.stringify(value));
        } catch (err) {
          // Graceful fallback in restricted sandboxes
        }
      }

      const state = {
        lang: safeGetStorage(STORAGE_LANG_KEY, 'en'),
        cart: safeGetStorage(STORAGE_CART_KEY, [
          { id: 'espresso-01', variantIdx: 0, qty: 1 }
        ]),
        promoDiscount: 0,
        promoCode: '',
        activeView: 'home',
        activeProductId: 'oled-09',
        selectedVariantIdx: 0,
        detailQty: 1,
        explodedMode: false,
        activeHotspot: 0,
        espressoAngle: 0,
        pressureBar: 9.0,
        filters: {
          category: 'All',
          maxPrice: 4500,
          noise: 'all',
          connectivity: 'all',
          sort: 'featured'
        },
        orders: [
          {
            id: 'NL-88412',
            date: '2026-11-28',
            status: 'DELIVERED // CALIBRATED',
            total: 2840,
            items: 'NEO-01 Espresso Core (x1), HydroPulse Kettle (x1)'
          }
        ],
        ownedDevices: [
          { id: 'espresso-01', name: 'NEO-01 Espresso Core', serial: 'SN-ESP-00419', watts: 42, temp: 93.5, online: true },
          { id: 'vacuum-02', name: 'AeroBot V2 Autonomous Sweeper', serial: 'SN-ROB-01182', watts: 14, temp: 31.2, online: true },
          { id: 'speaker-05', name: 'SonicCore Modular Monitor', serial: 'SN-AUD-00904', watts: 28, temp: 36.8, online: true },
          { id: 'oled-09', name: 'HorizonOLED Spatial Display', serial: 'SN-DSP-00211', watts: 118, temp: 39.4, online: true }
        ]
      };

      /* ========================================================================
         4. UI HELPERS: TOAST, TRANSLATION, FORMATTING
         ======================================================================== */
      let toastTimer = null;
      function showToast(msg) {
        const el = document.getElementById('toastBanner');
        if (!el) return;
        el.textContent = msg;
        el.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
      }

      function formatUSD(amount) {
        return '$' + Math.round(amount).toLocaleString('en-US');
      }

      function getProductName(product) {
        return state.lang === 'ru' && product.name_ru ? product.name_ru : product.name;
      }
      const TR_RU = {"01 // CHASSIS": "01 // КОРПУС", "02 // THERMAL & ACOUSTIC": "02 // ТЕПЛО И АКУСТИКА", "03 // CONNECTIVITY": "03 // СВЯЗЬ", "TRANSMITTANCE: 99.4%": "ПРОЗРАЧНОСТЬ: 99,4 %", "THERMAL LIMIT: 145°C": "ТЕРМОПРЕДЕЛ: 145 °C", "RECYCLABLE GRADE: 100%": "ПЕРЕРАБОТКА: 100 %", "DISSIPATION: 320W PASSIVE": "ТЕПЛООТВОД: 320 ВТ ПАССИВНО", "ACOUSTIC FLOOR: 0 dBA": "ШУМ: 0 дБА", "FINISH: MICRO-BEAD MATTE": "ОТДЕЛКА: МАТОВАЯ МИКРОДРОБЬ", "LATENCY: < 1.2 MS": "ЗАДЕРЖКА: < 1,2 МС", "ENCRYPTION: AES-256-GCM": "ШИФРОВАНИЕ: AES-256-GCM", "LOCAL-FIRST: 100%": "ЛОКАЛЬНАЯ РАБОТА: 100 %", "ALL ACOUSTIC LEVELS": "ЛЮБОЙ УРОВЕНЬ ШУМА", "ULTRA-SILENT (≤ 25 dBA)": "ПОЧТИ БЕСШУМНО (≤ 25 дБА)", "LOW NOISE (≤ 45 dBA)": "ТИХО (≤ 45 дБА)", "Appliances": "Техника для дома", "Modular Audio": "Модульное аудио", "Robotics": "Робототехника", "Smart Displays": "Умные дисплеи", "27-inch 5K 120Hz reference monitor with counterbalanced transparent spine and milled titanium stand.": "Эталонный 27-дюймовый монитор 5K 120 Гц с уравновешенной прозрачной стойкой и фрезерованной титановой подставкой.", "6-axis articulated studio robotic arm with harmonic drive actuators in transparent housings.": "Шестиосевой студийный робот-манипулятор с волновыми приводами в прозрачных корпусах.", "Acoustic-damped transparent enclosure housing a beryllium tweeter and long-throw carbon woofer.": "Прозрачный демпфированный корпус с бериллиевым твитером и длинноходным карбоновым вуфером.", "Borosilicate glass and titanium gooseneck kettle with 0.5°C PID degree control and clear base.": "Чайник с носиком «гусиная шея» из боросиликатного стекла и титана, PID-контроль температуры с точностью 0,5 °C и прозрачная база.", "Curved 1800R transparent-back OLED display with floating titanium acoustic pedestal and exposed logic board.": "Изогнутый OLED-дисплей 1800R с прозрачной задней панелью, «парящим» титановым акустическим пьедесталом и открытой платой.", "Electrochromic smart-tint glass refrigerator with matte titanium doors and exposed inverter compressor.": "Холодильник с электрохромным тонируемым стеклом, матовыми титановыми дверцами и открытым инверторным компрессором.", "Low-profile autonomous floor sweeper with solid-state LiDAR dome and exposed cyclone turbine.": "Низкопрофильный робот-пылесос с твердотельным лидаром и открытой циклонной турбиной.", "Modular stacked reference amplifier with illuminated gold-trace PCBs and CNC heatsink fins.": "Модульный эталонный усилитель-стек с подсвеченными платами с золотыми дорожками и фрезерованными радиаторами.", "Open-back planar magnetic reference headphones with visible neodymium magnet arrays.": "Эталонные открытые планарно-магнитные наушники с видимыми массивами неодимовых магнитов.", "Quartz-locked direct-drive turntable with frosted acrylic platter and carbon tonearm.": "Проигрыватель с прямым приводом и кварцевой стабилизацией, матовым акриловым диском и карбоновым тонармом.", "Transparent optical polycarbonate espresso machine with analog pressure gauge and CNC titanium grouphead.": "Эспрессо-машина в прозрачном оптическом поликарбонате с аналоговым манометром и фрезерованной титановой группой.", "Ultrasonic dual-mist glass cleaning robot with transparent vacuum impeller core.": "Ультразвуковой робот для мойки окон с двойным распылением и прозрачным вакуумным импеллером.", "Zero-glare color reflective e-paper architectural canvas in a floating clear perimeter frame.": "Цветной безбликовый холст на электронной бумаге в «парящей» прозрачной раме.", "Adheres securely to floor-to-ceiling architectural glazing using a 3,800 Pa variable vacuum turbine while ultrasonic atomizers dissolve mineral residue.": "Надёжно держится на панорамном остеклении от пола до потолка благодаря вакуумной турбине 3 800 Па, а ультразвуковые распылители растворяют минеральный налёт.", "Built for architectural model assembly, camera motion control, and precision lab automation with 0.05mm repeatability and zero-backlash strain wave gears.": "Для сборки архитектурных макетов, управления движением камеры и точной лабораторной автоматизации: повторяемость 0,05 мм и волновые передачи без люфта.", "Consumes power only when switching generative artwork or architectural blueprints, running up to 6 months per charge with zero backlight emission.": "Потребляет энергию только при смене генеративных работ или архитектурных чертежей: до 6 месяцев на одном заряде и никакой подсветки.", "Delivers 250W per channel into 4 ohms with zero feedback distortion, housed in interlocking clear polycarbonate and bead-blasted titanium chassis blocks.": "250 Вт на канал на 4 Ом без искажений обратной связи; корпус из сцепляющихся блоков прозрачного поликарбоната и пескоструйного титана.", "Engineered with a crystal-clear 6mm polycarbonate housing revealing dual quartz thermoblocks, braided PTFE hydraulic lines, and a PID-stabilized rotary vane pump.": "Прозрачный корпус из 6-мм поликарбоната открывает двойные кварцевые термоблоки, армированные PTFE-магистрали и роторный помпу с PID-стабилизацией.", "Factory-calibrated to Delta-E < 0.4 across 99.8% DCI-P3, featuring an exposed rear timing-controller board and magnetic ambient bias lighting.": "Заводская калибровка Delta-E < 0,4 на 99,8 % DCI-P3, открытая плата контроллера сзади и магнитная фоновая подсветка.", "Features 8,500 Pa brushless suction visible through an anti-static clear shell, millimeter-wave obstacle avoidance, and whisper-quiet acoustic baffling.": "Бесщёточное всасывание 8 500 Па видно сквозь антистатический прозрачный корпус; миллиметровый радар объезжает препятствия, а шумоизоляция делает работу почти бесшумной.", "Features a counterbalanced titanium handle, real-time OLED rotary dial on a transparent power plinth, and rapid silent induction heating.": "Уравновешенная титановая ручка, поворотный OLED-регулятор на прозрачной базе и быстрый бесшумный индукционный нагрев.", "Infrared quartz heating elements toast evenly in 55 seconds while optical browning sensors monitor surface caramelization through transparent side panels.": "Инфракрасные кварцевые нагреватели равномерно поджаривают за 55 секунд, а оптические датчики следят за карамелизацией через прозрачные боковые панели.", "Internal titanium bracing eliminates cabinet diffraction while exposing the custom toroidal crossover network and Class-D GaN amplification stage.": "Внутренние титановые распорки устраняют дифракцию корпуса и открывают взгляду тороидальный кроссовер и GaN-усилитель класса D.", "Precision CNC-milled Grade 5 titanium frame paired with an optically clear polycarbonate rear enclosure showcasing gold-plated PCB traces, custom GaN power regulation, and zero-latency wireless video receiver.": "Фрезерованная рама из титана Grade 5 и прозрачная задняя панель из поликарбоната, сквозь которую видны позолоченные дорожки плат, GaN-питание и беспроводной видеоприёмник без задержки.", "Suspended on three isolated silicone-titanium feet, revealing the coreless stator coils and precision optical speed sensor beneath a monolithic clear plinth.": "Стоит на трёх развязанных силиконово-титановых опорах; под монолитной прозрачной базой видны бессердечниковые катушки статора и оптический датчик скорости.", "Triple-pane argon-insulated glazing shifts from frosted opaque to crystal clear upon proximity detection, highlighting precision-chilled titanium shelving.": "Тройной стеклопакет с аргоном становится из матового прозрачным, когда вы подходите, и показывает титановые полки с точным охлаждением.", "Ultra-thin 2-micron diaphragm suspended inside transparent acoustic grilles with CNC titanium gimbals and breathable Alcantara ear cushions.": "Ультратонкая мембрана 2 мкм в прозрачных акустических решётках, фрезерованные титановые подвесы и дышащие амбушюры из алькантары.", "0.9L Gooseneck Pour-Over": "0,9 л, носик для пуровера", "1.2L Architectural Carafe": "1,2 л, графин", "2-Slice Compact Core": "На 2 ломтика, компактный", "2-Tier Preamp + Amp": "2 модуля: предусилитель + усилитель", "24\\" Counter-Depth Column": "24\\", колонна под столешницу", "27\\" 5K Standard Glass": "27\\" 5K, стандартное стекло", "27\\" Nano-Texture Matte": "27\\", матовое нанотекстурное", "3-Tier + R2R Ladder DAC": "3 модуля + резистивный ЦАП R2R", "32\\" Gallery Portrait": "32\\", портретная галерея", "36\\" Dual-Zone French Door": "36\\", двухзонный French Door", "4-Slice Long-Slot Studio": "На 4 ломтика, длинные слоты", "4.4mm Balanced Silver Cable": "Балансный серебряный кабель 4,4 мм", "42\\" Monolith Gallery": "42\\", монолитная галерея", "55\\" Spatial Curve": "55\\", изогнутый", "6-Axis Precision Gripper": "6 осей, прецизионный захват", "65\\" Studio Reference": "65\\", студийный эталон", "77\\" Architectural Wall": "77\\", архитектурная стена", "Auto-Empty Glass Dock": "Стеклянная станция самоочистки", "Camera + Soldering End-Effector": "Камера + паяльная насадка", "Dual Thermoblock 220V": "Два термоблока, 220 В", "Dual-Pane Architect Kit": "Комплект для двойного остекления", "Lossless UWB Wireless Module": "Беспроводной UWB-модуль без потерь", "MC Reference Cartridge": "Эталонная MC-головка", "Matched Stereo Pair": "Подобранная стереопара", "Moving Magnet Cartridge": "MM-головка", "Plumbed Studio Edition": "Студийная версия с подключением к воде", "Single Boiler 110V": "Один бойлер, 110 В", "Single Facade Unit": "Один модуль для фасада", "Single Studio Monitor": "Один студийный монитор", "Standard LiDAR Core": "Стандартный лидар", "Anti-Static Optical Polycarbonate": "Антистатический оптический поликарбонат", "Injection-molded 6mm aerospace-grade clear polymer engineered to resist UV yellowing, thermal expansion, and acoustic resonance while revealing precision internal routing.": "Литой прозрачный полимер авиационного класса толщиной 6 мм не желтеет от УФ, устойчив к тепловому расширению и резонансу и открывает точную внутреннюю разводку.", "CNC Grade-5 Matte Titanium Heat Sinks": "Матовые титановые радиаторы Grade 5 с ЧПУ", "Five-axis milled Ti-6Al-4V thermal dissipation blocks allow passive, fanless operation across amplifiers, displays, and autonomous compute cores.": "Пятиосевые фрезерованные блоки из Ti-6Al-4V отводят тепло пассивно, без вентиляторов, в усилителях, дисплеях и вычислительных модулях.", "Matter-over-Thread & Ultra-Wideband Mesh": "Сеть Matter-over-Thread и сверхширокополосная связь", "Sub-millisecond spatial synchronization lets every NEO / LABS unit coordinate power load, multi-room audio phase, and predictive maintenance locally.": "Синхронизация быстрее миллисекунды позволяет каждому устройству NEO / LABS локально согласовывать нагрузку, фазу звука в нескольких комнатах и предиктивное обслуживание.", "Micro-Lens Tandem OLED Matrix": "Тандемная OLED-матрица с микролинзами", "2,400-nit peak luminance bonded to 3.8mm anti-reflective sapphire-coated glass with zero bezel border.": "Пиковая яркость 2 400 нит, вклеенное 3,8-мм антибликовое стекло с сапфировым покрытием и без рамки.", "Transparent Polycarbonate Logic Backplane": "Прозрачная поликарбонатная задняя плата", "Gold-plated 12-layer neural video processor with passive CNC titanium heat spreaders visible through the rear chassis.": "Позолоченный 12-слойный нейровидеопроцессор с пассивными титановыми теплораспределителями, видимыми сквозь заднюю панель.", "Beryllium Planar Waveguide Array": "Бериллиевый планарный волноводный массив", "Dual downward-firing spatial transducers calibrated to project dialogue directly from the curved screen center.": "Два излучателя, направленных вниз, откалиброваны так, чтобы диалоги звучали прямо из центра изогнутого экрана.", "Grade-5 Milled Titanium Cantilever Stand": "Консольная подставка из фрезерованного титана Grade 5", "Counterweighted architectural plinth concealing braided fiber-optic power and data routing.": "Уравновешенный пьедестал скрывает оплетённые оптоволоконные линии питания и данных.", "Optical Polycarbonate Enclosure": "Корпус из оптического поликарбоната", "6mm precision-molded transparent housing revealing internal routing.": "Прецизионно отлитый прозрачный корпус 6 мм открывает внутреннюю разводку.", "Titanium Thermal Architecture": "Титановая тепловая архитектура", "Low-Latency Mesh Transceiver": "Mesh-трансивер с низкой задержкой", "POWER": "МОЩНОСТЬ", "ACOUSTICS": "ШУМ", "INTERFACE": "ИНТЕРФЕЙС", "DRAW": "ПОТРЕБЛЕНИЕ", "CORE TEMP": "ТЕМП. ЯДРА", "FIRMWARE": "ПРОШИВКА", "REMOVE": "УДАЛИТЬ", "DELIVERED // CALIBRATED": "ДОСТАВЛЕНО // ОТКАЛИБРОВАНО", "NEO / LABS // ALLOCATION": "NEO / LABS // РЕЗЕРВ", " PAY EXPRESS": "ЭКСПРЕСС-ОПЛАТА", "EXPRESS PAY": "ЭКСПРЕСС-ОПЛАТА", "◈ CRYPTO PAY": "◈ КРИПТО-ОПЛАТА", "CRYPTO CHECKOUT": "КРИПТО-ОПЛАТА", "Motorized-lift quartz toaster with borosilicate viewing chambers and titanium chassis.": "Кварцевый тостер с моторизованным подъёмом, смотровыми камерами из боросиликатного стекла и титановым корпусом."};
      function tr(text) {
        return state.lang === 'ru' && TR_RU[text] ? TR_RU[text] : text;
      }
      function applyTr() {
        document.querySelectorAll('[data-tr]').forEach((el) => { el.textContent = tr(el.getAttribute('data-tr')); });
      }


      function applyLanguage(lang) {
        state.lang = lang === 'ru' ? 'ru' : 'en';
        safeSetStorage(STORAGE_LANG_KEY, state.lang);
        document.documentElement.lang = state.lang;

        document.querySelectorAll('.lang-btn').forEach(btn => {
          btn.classList.toggle('active', btn.dataset.lang === state.lang);
        });

        const dict = I18N[state.lang] || I18N.en;
        document.querySelectorAll('[data-i18n]').forEach(el => {
          const key = el.getAttribute('data-i18n');
          if (dict[key]) {
            el.textContent = dict[key];
          }
        });

        applyTr();
        renderHomeTrending();
        renderCatalog();
        renderProductDetail();
        renderCart();
        if (typeof renderDashboard === 'function') renderDashboard();
      }

      /* ========================================================================
         5. HASH ROUTER (#/home, #/catalog, #/product/<id>, #/checkout, #/dashboard)
         ======================================================================== */
      function parseHash() {
        const raw = window.location.hash.replace(/^#\\/?/, '');
        const parts = raw.split('/').filter(Boolean);
        const route = parts[0] || 'home';
        const param = parts[1] || null;
        return { route, param };
      }

      function syncRoute() {
        // Dismiss transient UI on every route, including demo-captured links and back/forward.
        closeCartDrawer();
        const { route, param } = parseHash();
        const validViews = ['home', 'catalog', 'product', 'checkout', 'dashboard'];
        const targetView = validViews.includes(route) ? route : 'home';
        state.activeView = targetView;

        if (targetView === 'product' && param) {
          const found = PRODUCTS.find(p => p.id === param);
          if (found) {
            state.activeProductId = found.id;
            state.selectedVariantIdx = 0;
            state.detailQty = 1;
            state.explodedMode = false;
          }
        }

        document.querySelectorAll('main[data-view]').forEach(main => {
          main.classList.toggle('active', main.dataset.view === targetView);
        });

        document.querySelectorAll('[data-route]').forEach(link => {
          link.classList.toggle('active', link.dataset.route === targetView);
        });

        if (targetView === 'product') renderProductDetail();
        if (targetView === 'checkout') renderCheckout();
        if (targetView === 'dashboard') renderDashboard();

        window.scrollTo({ top: 0, behavior: 'auto' });
      }

      window.addEventListener('hashchange', syncRoute);

      /* ========================================================================
         6. HOME INTERACTIONS: 360° DRAGGABLE ORB, STEPPER, COUNTERS, INSPECTOR
         ======================================================================== */
      const ESPRESSO_ANGLES = [
        { file: 'espresso-front.webp', alt: 'NEO-01 Espresso Core front three-quarter view' },
        { file: 'espresso-side.webp', alt: 'NEO-01 Espresso Core side profile view' },
        { file: 'espresso-back.webp', alt: 'NEO-01 Espresso Core rear manifold view' },
        { file: 'espresso-top.webp', alt: 'NEO-01 Espresso Core top control array view' }
      ];

      function setEspressoAngle(index) {
        const normalized = ((index % 4) + 4) % 4;
        state.espressoAngle = normalized;
        const img = document.getElementById('heroEspressoImg');
        const entry = ESPRESSO_ANGLES[normalized];
        if (img && entry) {
          img.src = 'images/' + entry.file;
          img.setAttribute('data-baddy-image', entry.file.replace('.webp', ''));
          img.alt = entry.alt;
        }
        document.querySelectorAll('.angle-btn').forEach(btn => {
          btn.classList.toggle('active', Number(btn.dataset.angle) === normalized);
        });
      }

      function initHero360() {
        const orb = document.getElementById('draggable360Orb');
        const stage = document.getElementById('heroStage');
        if (!orb || !stage) return;

        let isDragging = false;
        let startX = 0;
        let startY = 0;
        let origLeft = 0;
        let origTop = 0;
        let lastStepX = 0;

        orb.addEventListener('pointerdown', e => {
          isDragging = true;
          startX = e.clientX;
          startY = e.clientY;
          lastStepX = e.clientX;
          const rect = orb.getBoundingClientRect();
          const parentRect = stage.getBoundingClientRect();
          origLeft = rect.left - parentRect.left;
          origTop = rect.top - parentRect.top;
          orb.style.right = 'auto';
          orb.style.left = origLeft + 'px';
          orb.style.top = origTop + 'px';
          orb.setPointerCapture(e.pointerId);
        });

        orb.addEventListener('pointermove', e => {
          if (!isDragging) return;
          const dx = e.clientX - startX;
          const dy = e.clientY - startY;
          const maxLeft = stage.clientWidth - orb.offsetWidth - 12;
          const maxTop = stage.clientHeight - orb.offsetHeight - 12;
          const nextLeft = Math.max(12, Math.min(maxLeft, origLeft + dx));
          const nextTop = Math.max(12, Math.min(maxTop, origTop + dy));
          orb.style.left = nextLeft + 'px';
          orb.style.top = nextTop + 'px';

          if (Math.abs(e.clientX - lastStepX) > 36) {
            const dir = e.clientX > lastStepX ? 1 : -1;
            setEspressoAngle(state.espressoAngle + dir);
            lastStepX = e.clientX;
          }
        });

        orb.addEventListener('pointerup', e => {
          if (!isDragging) return;
          const moved = Math.hypot(e.clientX - startX, e.clientY - startY);
          isDragging = false;
          if (moved < 6) {
            setEspressoAngle(state.espressoAngle + 1);
          }
        });

        orb.addEventListener('keydown', e => {
          if (e.key === 'ArrowRight' || e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setEspressoAngle(state.espressoAngle + 1);
          } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            setEspressoAngle(state.espressoAngle - 1);
          }
        });

        document.querySelectorAll('.angle-btn').forEach(btn => {
          btn.addEventListener('click', () => setEspressoAngle(Number(btn.dataset.angle)));
        });

        // Kinetic Barometric Counter
        const barMinus = document.getElementById('barMinus');
        const barPlus = document.getElementById('barPlus');
        const barReadout = document.getElementById('barReadout');
        const tempReadout = document.getElementById('tempReadout');

        function updateBarDisplay() {
          const temp = (89 + state.pressureBar * 0.5).toFixed(1);
          if (barReadout) barReadout.textContent = state.pressureBar.toFixed(1) + ' BAR';
          if (tempReadout) tempReadout.textContent = \`\${temp}°C // PID LOCKED\`;
        }

        if (barMinus) {
          barMinus.addEventListener('click', () => {
            state.pressureBar = Math.max(6.0, +(state.pressureBar - 0.5).toFixed(1));
            updateBarDisplay();
          });
        }
        if (barPlus) {
          barPlus.addEventListener('click', () => {
            state.pressureBar = Math.min(12.0, +(state.pressureBar + 0.5).toFixed(1));
            updateBarDisplay();
          });
        }
      }

      // Kinetic Spec Counters on Scroll/View
      function initKineticCounters() {
        const counters = document.querySelectorAll('.metric-val[data-target]');
        const animateCounter = el => {
          if (el.dataset.animated) return;
          el.dataset.animated = '1';
          if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
          const target = parseFloat(el.dataset.target);
          const suffix = el.dataset.suffix || '';
          const isDecimal = String(target).includes('.');
          const duration = 900;
          const start = performance.now();

          function tick(now) {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            const val = target * eased;
            el.textContent = (isDecimal ? val.toFixed(1) : Math.round(val)) + suffix;
            if (p < 1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
        };

        if ('IntersectionObserver' in window) {
          const io = new IntersectionObserver(entries => {
            entries.forEach(entry => {
              if (entry.isIntersecting) animateCounter(entry.target);
            });
          }, { threshold: 0.25 });
          counters.forEach(c => io.observe(c));
        } else {
          counters.forEach(animateCounter);
        }
      }

      // Interactive Architecture Inspector
      const INSPECTOR_DATA = [
        {
          code: 'SPEC // MAT-PC-09',
          title: 'Anti-Static Optical Polycarbonate',
          desc: 'Injection-molded 6mm aerospace-grade clear polymer engineered to resist UV yellowing, thermal expansion, and acoustic resonance while revealing precision internal routing.',
          stats: ['TRANSMITTANCE: 99.4%', 'THERMAL LIMIT: 145°C', 'RECYCLABLE GRADE: 100%']
        },
        {
          code: 'SPEC // TI-GR5-CNC',
          title: 'CNC Grade-5 Matte Titanium Heat Sinks',
          desc: 'Five-axis milled Ti-6Al-4V thermal dissipation blocks allow passive, fanless operation across amplifiers, displays, and autonomous compute cores.',
          stats: ['DISSIPATION: 320W PASSIVE', 'ACOUSTIC FLOOR: 0 dBA', 'FINISH: MICRO-BEAD MATTE']
        },
        {
          code: 'SPEC // MESH-UWB-07',
          title: 'Matter-over-Thread & Ultra-Wideband Mesh',
          desc: 'Sub-millisecond spatial synchronization lets every NEO / LABS unit coordinate power load, multi-room audio phase, and predictive maintenance locally.',
          stats: ['LATENCY: < 1.2 MS', 'ENCRYPTION: AES-256-GCM', 'LOCAL-FIRST: 100%']
        }
      ];

      function initInspector() {
        const tabs = document.querySelectorAll('.inspector-tab');
        tabs.forEach(tab => {
          const activate = () => {
            const idx = Number(tab.dataset.part);
            const item = INSPECTOR_DATA[idx];
            if (!item) return;
            tabs.forEach(t => t.classList.toggle('active', t === tab));
            document.getElementById('inspectorCode').textContent = item.code;
            document.getElementById('inspectorHeading').textContent = tr(item.title); document.getElementById('inspectorHeading').setAttribute('data-tr', item.title);
            document.getElementById('inspectorDesc').textContent = tr(item.desc); document.getElementById('inspectorDesc').setAttribute('data-tr', item.desc);
            document.getElementById('inspectorStat1').textContent = tr(item.stats[0]); document.getElementById('inspectorStat1').setAttribute('data-tr', item.stats[0]);
            document.getElementById('inspectorStat2').textContent = tr(item.stats[1]); document.getElementById('inspectorStat2').setAttribute('data-tr', item.stats[1]);
            document.getElementById('inspectorStat3').textContent = tr(item.stats[2]); document.getElementById('inspectorStat3').setAttribute('data-tr', item.stats[2]);
          };
          tab.addEventListener('click', activate);
          tab.addEventListener('mouseenter', activate);
        });
      }

      /* ========================================================================
         7. PRODUCT CARDS & CATALOG MATRIX RENDERING
         ======================================================================== */
      function createProductCardHTML(product) {
        const dict = I18N[state.lang] || I18N.en;
        const title = getProductName(product);
        const imgFile = product.images[0];
        return \`
          <article class="product-card" data-product-id="\${product.id}">
            <div>
              <div class="card-top-meta">
                <span class="badge-chartreuse">\${tr(product.category)}</span>
                <span class="mono" style="font-size:0.72rem;color:var(--ink-secondary);">\${product.sku} // ★ \${product.rating.toFixed(1)}</span>
              </div>

              <a href="#/product/\${product.id}" class="card-img-wrap" style="margin:14px 0;">
                <img
                  src="images/\${imgFile}"
                  data-baddy-image="\${imgFile.replace('.webp', '')}"
                  alt="\${title}"
                  width="400"
                  height="400"
                  loading="lazy"
                >
              </a>

              <h3 style="font-family:var(--font-display);font-size:1.15rem;font-weight:800;line-height:1.2;">
                <a href="#/product/\${product.id}">\${title}</a>
              </h3>
              <p style="font-size:0.84rem;color:var(--ink-secondary);margin:6px 0 12px;">\${tr(product.shortDesc)}</p>

              <div class="card-specs-row">
                <span class="spec-chip">\${product.specs.power}</span>
                <span class="spec-chip">\${product.specs.noise}</span>
                <span class="spec-chip">\${product.specs.connectivity}</span>
              </div>
            </div>

            <div class="card-footer">
              <div>
                <span style="font-family:var(--font-display);font-weight:800;font-size:1.25rem;">\${formatUSD(product.price)}</span>
                \${product.oldPrice ? \`<span class="mono" style="font-size:0.78rem;text-decoration:line-through;color:var(--ink-secondary);margin-left:6px;">\${formatUSD(product.oldPrice)}</span>\` : ''}
              </div>
              <div style="display:flex;gap:8px;">
                <a href="#/product/\${product.id}" class="btn-outline" style="padding:8px 12px;font-size:0.72rem;">\${dict.inspect_short}</a>
                <button type="button" class="btn-primary quick-add-btn" data-add-id="\${product.id}" style="padding:8px 14px;font-size:0.72rem;">\${dict.add_short}</button>
              </div>
            </div>
          </article>
        \`;
      }

      function renderHomeTrending() {
        const grid = document.getElementById('homeTrendingGrid');
        if (!grid) return;
        const featuredIds = ['espresso-01', 'oled-09', 'vacuum-02', 'speaker-05', 'arm-03', 'fridge-12'];
        const items = featuredIds.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);
        grid.innerHTML = items.map(createProductCardHTML).join('');
      }

      function renderCatalog() {
        const grid = document.getElementById('catalogGrid');
        const countEl = document.getElementById('catalogResultCount');
        if (!grid) return;

        let list = PRODUCTS.filter(p => {
          if (state.filters.category !== 'All' && p.category !== state.filters.category) return false;
          if (p.price > state.filters.maxPrice) return false;
          const db = parseInt(p.specs.noise, 10) || 0;
          if (state.filters.noise === 'silent' && db > 25) return false;
          if (state.filters.noise === 'quiet' && db > 45) return false;
          if (state.filters.connectivity !== 'all' && !p.specs.connectivity.includes(state.filters.connectivity)) return false;
          return true;
        });

        if (state.filters.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
        if (state.filters.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
        if (state.filters.sort === 'rating') list.sort((a, b) => b.rating - a.rating);

        if (countEl) {
          countEl.textContent = state.lang === 'ru' ? \`ПОКАЗАНО \${list.length} ИЗ \${PRODUCTS.length}\` : \`SHOWING \${list.length} OF \${PRODUCTS.length} MODULES\`;
        }
        grid.innerHTML = list.map(createProductCardHTML).join('');
      }

      function initCatalogFilters() {
        document.querySelectorAll('#categoryFilterBar button').forEach(btn => {
          btn.addEventListener('click', () => {
            state.filters.category = btn.dataset.cat;
            document.querySelectorAll('#categoryFilterBar button').forEach(b => b.classList.toggle('active', b === btn));
            renderCatalog();
          });
        });

        const priceInput = document.getElementById('priceRangeInput');
        const priceVal = document.getElementById('priceRangeVal');
        if (priceInput) {
          priceInput.addEventListener('input', () => {
            state.filters.maxPrice = Number(priceInput.value);
            if (priceVal) priceVal.textContent = formatUSD(state.filters.maxPrice);
            renderCatalog();
          });
        }

        const noiseSel = document.getElementById('noiseFilterSelect');
        if (noiseSel) {
          noiseSel.addEventListener('change', () => {
            state.filters.noise = noiseSel.value;
            renderCatalog();
          });
        }

        const connSel = document.getElementById('connFilterSelect');
        if (connSel) {
          connSel.addEventListener('change', () => {
            state.filters.connectivity = connSel.value;
            renderCatalog();
          });
        }

        const sortSel = document.getElementById('sortSelect');
        if (sortSel) {
          sortSel.addEventListener('change', () => {
            state.filters.sort = sortSel.value;
            renderCatalog();
          });
        }
      }

      /* ========================================================================
         8. PRODUCT DETAIL VIEW: EXPLODED LAYERS, HOTSPOTS, VARIANTS & AR MODAL
         ======================================================================== */
      const OLED_HOTSPOTS = [
        {
          x: '24%', y: '28%',
          tag: 'LAYER 01 // PANEL',
          title: 'Micro-Lens Tandem OLED Matrix',
          body: '2,400-nit peak luminance bonded to 3.8mm anti-reflective sapphire-coated glass with zero bezel border.'
        },
        {
          x: '52%', y: '22%',
          tag: 'LAYER 02 // LOGIC CORE',
          title: 'Transparent Polycarbonate Logic Backplane',
          body: 'Gold-plated 12-layer neural video processor with passive CNC titanium heat spreaders visible through the rear chassis.'
        },
        {
          x: '74%', y: '48%',
          tag: 'LAYER 03 // ACOUSTICS',
          title: 'Beryllium Planar Waveguide Array',
          body: 'Dual downward-firing spatial transducers calibrated to project dialogue directly from the curved screen center.'
        },
        {
          x: '50%', y: '78%',
          tag: 'LAYER 04 // PEDESTAL',
          title: 'Grade-5 Milled Titanium Cantilever Stand',
          body: 'Counterweighted architectural plinth concealing braided fiber-optic power and data routing.'
        }
      ];

      function renderProductDetail() {
        const product = PRODUCTS.find(p => p.id === state.activeProductId) || PRODUCTS.find(p => p.id === 'oled-09');
        if (!product) return;

        const variant = product.variants[state.selectedVariantIdx] || product.variants[0];
        const unitPrice = product.price + (variant ? variant.delta : 0);

        document.getElementById('detailCategoryBadge').textContent = tr(product.category).toUpperCase();
        document.getElementById('detailSku').textContent = \`SKU // \${product.sku}\`;
        document.getElementById('detailTitle').textContent = getProductName(product);
        document.getElementById('detailShortDesc').textContent = tr(product.shortDesc);
        document.getElementById('detailLongDesc').textContent = tr(product.longDesc);
        document.getElementById('detailPrice').textContent = formatUSD(unitPrice);
        document.getElementById('detailOldPrice').textContent = product.oldPrice ? formatUSD(product.oldPrice + (variant ? variant.delta : 0)) : '';
        document.getElementById('detailStock').textContent = state.lang === 'ru' ? \`В НАЛИЧИИ // \${product.stock} ШТ.\` : \`IN STOCK // \${product.stock} UNITS\`;
        document.getElementById('detailSpecPower').textContent = product.specs.power;
        document.getElementById('detailSpecNoise').textContent = product.specs.noise;
        document.getElementById('detailSpecConn').textContent = product.specs.connectivity;
        document.getElementById('detailQtyVal').textContent = String(state.detailQty);

        // Main Image (Exploded toggle for OLED or angle switcher for Espresso)
        const mainImg = document.getElementById('detailMainImg');
        const modeStdBtn = document.getElementById('modeStandardBtn');
        const modeExpBtn = document.getElementById('modeExplodedBtn');
        let chosenFile = product.images[0];
        if (state.explodedMode && product.images.length > 1) {
          chosenFile = product.images[1];
        }
        mainImg.src = 'images/' + chosenFile;
        mainImg.setAttribute('data-baddy-image', chosenFile.replace('.webp', ''));
        mainImg.alt = getProductName(product);

        modeStdBtn.classList.toggle('active', !state.explodedMode);
        modeExpBtn.classList.toggle('active', state.explodedMode);

        // Hotspot Pins
        const pinsWrap = document.getElementById('hotspotPinsContainer');
        const hotspots = product.id === 'oled-09' ? OLED_HOTSPOTS : [
          { x: '30%', y: '34%', tag: 'NODE 01 // CHASSIS', title: 'Optical Polycarbonate Enclosure', body: '6mm precision-molded transparent housing revealing internal routing.' },
          { x: '62%', y: '44%', tag: 'NODE 02 // CORE', title: 'Titanium Thermal Architecture', body: state.lang === 'ru' ? \`Длительная нагрузка \${product.specs.power}, уровень шума \${product.specs.noise}.\` : \`Rated at \${product.specs.power} continuous load with \${product.specs.noise} acoustic floor.\` },
          { x: '48%', y: '70%', tag: 'NODE 03 // INTERFACE', title: 'Low-Latency Mesh Transceiver', body: state.lang === 'ru' ? \`Встроенный модуль телеметрии \${product.specs.connectivity} с обновлением прошивки по воздуху.\` : \`Integrated \${product.specs.connectivity} telemetry module with OTA firmware support.\` }
        ];

        pinsWrap.innerHTML = hotspots.map((h, i) => \`
          <button type="button" class="hotspot-pin \${state.activeHotspot === i ? 'active' : ''}" style="left:\${h.x};top:\${h.y};" data-hs-idx="\${i}" aria-label="0\${i + 1} — inspect \${h.title}">0\${i + 1}</button>
        \`).join('');

        const activeHs = hotspots[state.activeHotspot] || hotspots[0];
        document.getElementById('hotspotTag').textContent = activeHs.tag;
        document.getElementById('hotspotTitle').textContent = tr(activeHs.title);
        document.getElementById('hotspotBody').textContent = tr(activeHs.body);

        pinsWrap.querySelectorAll('.hotspot-pin').forEach(btn => {
          btn.addEventListener('click', () => {
            state.activeHotspot = Number(btn.dataset.hsIdx);
            renderProductDetail();
          });
        });

        // Variant Chips
        const varWrap = document.getElementById('detailVariants');
        varWrap.innerHTML = product.variants.map((v, idx) => \`
          <button type="button" class="variant-chip \${state.selectedVariantIdx === idx ? 'active' : ''}" data-var-idx="\${idx}">
            \${tr(v.label)} \${v.delta > 0 ? \`(+\${formatUSD(v.delta)})\` : ''}
          </button>
        \`).join('');

        varWrap.querySelectorAll('.variant-chip').forEach(btn => {
          btn.addEventListener('click', () => {
            state.selectedVariantIdx = Number(btn.dataset.varIdx);
            renderProductDetail();
          });
        });

        // Related Products
        const relGrid = document.getElementById('relatedProductsGrid');
        if (relGrid) {
          const related = PRODUCTS.filter(p => p.id !== product.id).slice(0, 3);
          relGrid.innerHTML = related.map(createProductCardHTML).join('');
        }
      }

      function initProductDetailControls() {
        document.getElementById('modeStandardBtn').addEventListener('click', () => {
          state.explodedMode = false;
          renderProductDetail();
        });
        document.getElementById('modeExplodedBtn').addEventListener('click', () => {
          state.explodedMode = true;
          renderProductDetail();
        });
        document.getElementById('detailQtyMinus').addEventListener('click', () => {
          state.detailQty = Math.max(1, state.detailQty - 1);
          renderProductDetail();
        });
        document.getElementById('detailQtyPlus').addEventListener('click', () => {
          state.detailQty = Math.min(10, state.detailQty + 1);
          renderProductDetail();
        });
        document.getElementById('detailAddToCartBtn').addEventListener('click', () => {
          addToCart(state.activeProductId, state.selectedVariantIdx, state.detailQty);
          openCartDrawer();
        });

        // Accordions
        document.querySelectorAll('.accordion-trigger').forEach(trigger => {
          trigger.addEventListener('click', () => {
            const item = trigger.closest('.accordion-item');
            const isOpen = item.classList.toggle('open');
            trigger.setAttribute('aria-expanded', String(isOpen));
          });
        });

        // AR Modal
        const arModal = document.getElementById('arModal');
        document.getElementById('openArModalBtn').addEventListener('click', () => arModal.classList.add('open'));
        document.getElementById('closeArModalBtn').addEventListener('click', () => arModal.classList.remove('open'));
        document.getElementById('simulateArLaunchBtn').addEventListener('click', () => {
          arModal.classList.remove('open');
          showToast('AR LIDAR ANCHOR LOCKED // 1:1 SCALE READY');
        });
        arModal.addEventListener('click', e => {
          if (e.target === arModal) arModal.classList.remove('open');
        });
      }

      /* ========================================================================
         9. SMART CART DRAWER & CHECKOUT & DASHBOARD
         ======================================================================== */
      function addToCart(productId, variantIdx = 0, qty = 1) {
        const existing = state.cart.find(item => item.id === productId && item.variantIdx === variantIdx);
        if (existing) {
          existing.qty += qty;
        } else {
          state.cart.push({ id: productId, variantIdx, qty });
        }
        safeSetStorage(STORAGE_CART_KEY, state.cart);
        renderCart();
        const prod = PRODUCTS.find(p => p.id === productId);
        showToast(\`ADDED TO SYSTEM // \${prod ? prod.name.toUpperCase() : productId}\`);
      }

      function computeCartTotals() {
        let subtotal = 0;
        let totalCount = 0;
        const enriched = state.cart.map(entry => {
          const product = PRODUCTS.find(p => p.id === entry.id);
          if (!product) return null;
          const variant = product.variants[entry.variantIdx] || product.variants[0];
          const unitPrice = product.price + (variant ? variant.delta : 0);
          const lineTotal = unitPrice * entry.qty;
          subtotal += lineTotal;
          totalCount += entry.qty;
          return { ...entry, product, variant, unitPrice, lineTotal };
        }).filter(Boolean);

        const discount = Math.round(subtotal * state.promoDiscount);
        const total = Math.max(0, subtotal - discount);
        const shipping = subtotal >= 2500 || subtotal === 0 ? 0 : 120;
        return { enriched, subtotal, discount, total, totalCount, shipping, grandTotal: total + shipping };
      }

      function renderCart() {
        const { enriched, subtotal, discount, total, totalCount } = computeCartTotals();
        document.getElementById('headerCartCount').textContent = String(totalCount);

        // Free Delivery Progress ($2,500 threshold)
        const threshold = 2500;
        const pct = Math.min(100, Math.round((subtotal / threshold) * 100));
        const remaining = Math.max(0, threshold - subtotal);
        document.getElementById('shippingProgressFill').style.width = pct + '%';
        document.getElementById('shippingGoalPct').textContent = pct + '%';
        document.getElementById('shippingGoalText').textContent = remaining === 0
          ? (state.lang === 'ru' ? 'Бесплатная доставка с установкой открыта' : 'Free white-glove delivery unlocked')
          : (state.lang === 'ru' ? \`Ещё \${formatUSD(remaining)} до бесплатной доставки с установкой\` : \`Add \${formatUSD(remaining)} for free white-glove delivery\`);

        const container = document.getElementById('cartItemsContainer');
        if (enriched.length === 0) {
          container.innerHTML = \`<div class="mono" style="text-align:center;padding:40px 16px;color:var(--ink-secondary);">SYSTEM ALLOCATION EMPTY // ADD MODULES FROM CATALOG</div>\`;
        } else {
          container.innerHTML = enriched.map((item, idx) => \`
            <div class="cart-item">
              <img src="images/\${item.product.images[0]}" alt="\${getProductName(item.product)}" width="68" height="68">
              <div>
                <div style="font-weight:700;font-size:0.88rem;">\${getProductName(item.product)}</div>
                <div class="mono" style="font-size:0.7rem;color:var(--ink-secondary);">\${item.variant ? tr(item.variant.label) : ''}</div>
                <div class="mono" style="font-weight:700;font-size:0.82rem;margin-top:4px;">\${formatUSD(item.lineTotal)}</div>
              </div>
              <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px;">
                <button type="button" class="mono" style="font-size:0.7rem;color:var(--ink-secondary);" data-remove-idx="\${idx}" aria-label="\${state.lang === 'ru' ? 'Удалить товар' : 'Remove item'}">\${tr('REMOVE')}</button>
                <div class="stepper-pill" style="padding:3px 8px;gap:8px;">
                  <button type="button" class="stepper-btn" style="width:22px;height:22px;" data-cart-delta="-1" data-cart-idx="\${idx}" aria-label="Decrease">−</button>
                  <span class="mono" style="font-size:0.78rem;font-weight:700;">\${item.qty}</span>
                  <button type="button" class="stepper-btn" style="width:22px;height:22px;" data-cart-delta="1" data-cart-idx="\${idx}" aria-label="Increase">+</button>
                </div>
              </div>
            </div>
          \`).join('');
        }

        document.getElementById('drawerTotalPrice').textContent = formatUSD(total);
        if (discount > 0) {
          document.getElementById('promoFeedback').textContent = \`PROMO \${state.promoCode} ACTIVE (-\${formatUSD(discount)})\`;
        }
      }

      function openCartDrawer() {
        document.getElementById('cartDrawer').classList.add('open');
        document.getElementById('cartBackdrop').classList.add('open');
      }

      function closeCartDrawer() {
        document.getElementById('cartDrawer').classList.remove('open');
        document.getElementById('cartBackdrop').classList.remove('open');
      }

      function completeOrder(paymentMethod) {
        const { enriched, grandTotal: total } = computeCartTotals();
        if (enriched.length === 0) {
          showToast('CART IS EMPTY // ADD A MODULE FIRST');
          return;
        }
        const orderId = 'NL-' + Math.floor(10000 + Math.random() * 89999);
        const summaryStr = enriched.map(i => \`\${i.product.name} (x\${i.qty})\`).join(', ');
        state.orders.unshift({
          id: orderId,
          date: '2026-12-12',
          status: \`DISPATCHING // \${paymentMethod.toUpperCase()}\`,
          total,
          items: summaryStr
        });

        enriched.forEach(item => {
          if (!state.ownedDevices.some(d => d.id === item.product.id)) {
            state.ownedDevices.unshift({
              id: item.product.id,
              name: item.product.name,
              serial: 'SN-' + Math.floor(10000 + Math.random() * 89999),
              watts: parseInt(item.product.specs.power, 10) || 45,
              temp: 34.5,
              online: true
            });
          }
        });

        state.cart = [];
        safeSetStorage(STORAGE_CART_KEY, state.cart);
        renderCart();
        closeCartDrawer();
        showToast(\`ORDER \${orderId} CONFIRMED // TELEMETRY REGISTERED\`);
        window.location.hash = '#/dashboard';
      }

      function initCartEvents() {
        document.getElementById('openCartBtn').addEventListener('click', openCartDrawer);
        document.getElementById('mobileCartBtn').addEventListener('click', openCartDrawer);
        document.getElementById('closeCartBtn').addEventListener('click', closeCartDrawer);
        document.getElementById('cartBackdrop').addEventListener('click', closeCartDrawer);
        document.getElementById('proceedCheckoutBtn').addEventListener('click', closeCartDrawer);

        document.getElementById('cartItemsContainer').addEventListener('click', e => {
          const remBtn = e.target.closest('[data-remove-idx]');
          if (remBtn) {
            state.cart.splice(Number(remBtn.dataset.removeIdx), 1);
            safeSetStorage(STORAGE_CART_KEY, state.cart);
            renderCart();
            return;
          }
          const deltaBtn = e.target.closest('[data-cart-delta]');
          if (deltaBtn) {
            const idx = Number(deltaBtn.dataset.cartIdx);
            const delta = Number(deltaBtn.dataset.cartDelta);
            if (state.cart[idx]) {
              state.cart[idx].qty += delta;
              if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
              safeSetStorage(STORAGE_CART_KEY, state.cart);
              renderCart();
            }
          }
        });

        document.getElementById('applyPromoBtn').addEventListener('click', () => {
          const code = document.getElementById('promoInput').value.trim().toUpperCase();
          if (code === 'NEOLABS10' || code === 'DROP01') {
            state.promoDiscount = 0.10;
            state.promoCode = code;
            renderCart();
          } else {
            document.getElementById('promoFeedback').textContent = 'INVALID CODE // USE NEOLABS10';
          }
        });

        document.querySelectorAll('[data-express]').forEach(btn => {
          btn.addEventListener('click', () => completeOrder(btn.dataset.express));
        });

        // Delegate Quick Add buttons across Home/Catalog/Product
        document.body.addEventListener('click', e => {
          const quickBtn = e.target.closest('.quick-add-btn');
          if (quickBtn) {
            addToCart(quickBtn.dataset.addId, 0, 1);
          }
        });
      }

      function renderCheckout() {
        const { enriched, subtotal, shipping, grandTotal } = computeCartTotals();
        const listEl = document.getElementById('checkoutItemsList');
        if (!listEl) return;

        if (enriched.length === 0) {
          listEl.innerHTML = \`<p class="mono" style="font-size:0.8rem;color:var(--ink-secondary);">No items in active manifest. Add products from Catalog.</p>\`;
        } else {
          listEl.innerHTML = enriched.map(item => \`
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.88rem;">
              <span>\${getProductName(item.product)} <strong>x\${item.qty}</strong></span>
              <span class="mono" style="font-weight:700;">\${formatUSD(item.lineTotal)}</span>
            </div>
          \`).join('');
        }

        document.getElementById('chkSubtotal').textContent = formatUSD(subtotal);
        document.getElementById('chkShipping').textContent = shipping === 0 ? 'FREE' : formatUSD(shipping);
        document.getElementById('chkTotal').textContent = formatUSD(grandTotal);
      }

      function initCheckoutForm() {
        let selectedMethod = 'Express Pay';
        document.querySelectorAll('#paymentMethodGroup .variant-chip').forEach(chip => {
          chip.addEventListener('click', () => {
            selectedMethod = chip.dataset.pay;
            document.querySelectorAll('#paymentMethodGroup .variant-chip').forEach(c => c.classList.toggle('active', c === chip));
          });
        });

        const form = document.getElementById('checkoutForm');
        if (form) {
          form.addEventListener('submit', e => {
            e.preventDefault();
            const done = () => completeOrder(selectedMethod);
            const items = state.cart.map(c => {
              const p = PRODUCTS.find(x => x.id === c.productId);
              return \`\${p ? p.name : c.productId} (\${c.variant}) ×\${c.qty}\`;
            }).join(', ');
            const subtotal = state.cart.reduce((s, c) => {
              const p = PRODUCTS.find(x => x.id === c.productId);
              return s + (p ? p.price : 0) * c.qty;
            }, 0);
            const fields = {
              name: (document.getElementById('chkName')?.value || '').trim(),
              email: (document.getElementById('chkEmail')?.value || '').trim(),
              address: [
                (document.getElementById('chkAddress')?.value || '').trim(),
                (document.getElementById('chkCity')?.value || '').trim(),
                (document.getElementById('chkZip')?.value || '').trim(),
              ].filter(Boolean).join(', '),
              payment: selectedMethod,
              items,
              total: '$' + subtotal.toLocaleString(),
            };
            const sending = typeof window.siteLead === 'function' ? window.siteLead(form, fields) : null;
            if (!sending) { done(); return; }
            const btn = form.querySelector('button[type="submit"]');
            if (btn) btn.disabled = true;
            sending.then(done, () => showToast(state.lang === 'ru' ? 'Не удалось отправить заказ. Попробуйте ещё раз.' : 'Could not send order. Please try again.'))
              .finally(() => { if (btn) btn.disabled = false; });
          });
        }
      }

      function renderDashboard() {
        const devGrid = document.getElementById('telemetryDevicesGrid');
        const ordList = document.getElementById('ordersListContainer');
        if (!devGrid || !ordList) return;

        devGrid.innerHTML = state.ownedDevices.map((dev, idx) => \`
          <div class="telemetry-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
              <div>
                <span class="mono" style="font-size:0.7rem;color:var(--ink-secondary);">\${dev.serial}</span>
                <h3 style="font-family:var(--font-display);font-size:1.1rem;font-weight:800;">\${dev.name}</h3>
              </div>
              <button type="button" class="\${dev.online ? 'badge-chartreuse' : 'btn-outline'}" data-toggle-dev="\${idx}" style="padding:5px 12px;font-size:0.72rem;">
                \${dev.online ? (state.lang === 'ru' ? '● В СЕТИ' : '● ONLINE') : (state.lang === 'ru' ? '○ ОЖИДАНИЕ' : '○ STANDBY')}
              </button>
            </div>
            <div class="telemetry-stats mono">
              <div>
                <div style="font-size:0.65rem;color:var(--ink-secondary);">\${tr('DRAW')}</div>
                <div style="font-weight:700;">\${dev.online ? dev.watts + 'W' : '1.2W'}</div>
              </div>
              <div>
                <div style="font-size:0.65rem;color:var(--ink-secondary);">\${tr('CORE TEMP')}</div>
                <div style="font-weight:700;">\${dev.online ? dev.temp.toFixed(1) + '°C' : '22.0°C'}</div>
              </div>
              <div>
                <div style="font-size:0.65rem;color:var(--ink-secondary);">\${tr('FIRMWARE')}</div>
                <div style="font-weight:700;color:var(--accent-ultramarine);">v1.4.2-OTA</div>
              </div>
            </div>
          </div>
        \`).join('');

        devGrid.querySelectorAll('[data-toggle-dev]').forEach(btn => {
          btn.addEventListener('click', () => {
            const idx = Number(btn.dataset.toggleDev);
            state.ownedDevices[idx].online = !state.ownedDevices[idx].online;
            renderDashboard();
          });
        });

        ordList.innerHTML = state.orders.map(ord => \`
          <div class="form-card" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
            <div>
              <div style="display:flex;align-items:center;gap:10px;">
                <span class="mono" style="font-weight:800;">\${state.lang === 'ru' ? 'ЗАКАЗ' : 'ORDER'} // \${ord.id}</span>
                <span class="badge-chartreuse">\${tr(ord.status)}</span>
              </div>
              <div style="font-size:0.88rem;color:var(--ink-secondary);margin-top:6px;">\${ord.items}</div>
            </div>
            <div style="text-align:right;">
              <div style="font-family:var(--font-display);font-weight:800;font-size:1.25rem;">\${formatUSD(ord.total)}</div>
              <div class="mono" style="font-size:0.72rem;color:var(--ink-secondary);">\${ord.date}</div>
            </div>
          </div>
        \`).join('');
      }

      /* ========================================================================
         10. INITIALIZATION BOOTSTRAP
         ======================================================================== */
      document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
      });

      const refreshBtn = document.getElementById('refreshTelemetryBtn');
      if (refreshBtn) {
        refreshBtn.addEventListener('click', () => {
          state.ownedDevices.forEach(d => {
            if (d.online) {
              d.watts = Math.max(8, d.watts + Math.floor(Math.random() * 7) - 3);
              d.temp = +(d.temp + (Math.random() * 0.8 - 0.4)).toFixed(1);
            }
          });
          renderDashboard();
          showToast('TELEMETRY NODES SYNCHRONIZED');
        });
      }

      initHero360();
      initKineticCounters();
      initInspector();
      initCatalogFilters();
      initProductDetailControls();
      initCartEvents();
      initCheckoutForm();
      applyLanguage(state.lang);
      syncRoute();
    })();
  <\/script>
</body>
</html>`,C={background:"#F4F3EF",surface:"#FFFFFF",text:"#0B0B0B",primary:"#FF3B1F",accent:"#D4FF3A",secondary:"#FFFFFF",muted:"#5C5C5C"},pn={id:"neo-labs",category:"ecommerce",name:{en:"NEO / LABS",ru:"NEO / LABS"},description:{en:"Architectural transparent-chassis tech store: storefront, interactive spec-matrix catalogue, product page with exploded view, checkout and owner dashboard.",ru:"Магазин техники в прозрачных корпусах в архитектурном стиле: витрина, интерактивный каталог с фильтрами, карточка с послойной схемой, оформление заказа и панель владельца."},build:_};function gn(){if(m.hero.variants.includes(s))return;const t=A.hero,e=z["neo-labs"],n=j;e&&M("neo-labs",n,e);const o=G(F,P,J,Object.keys(g),U,e?{manifest:n,hints:e,defaultColors:C}:void 0);A.hero=(l,c)=>l.variant===s?o(l,c):t(l,c),m.hero.variants.push(s),k.hero=new Set([...k.hero??[],s])}function _(t={}){if(!m.hero.variants.includes(s))throw new Error("NEO / LABS runtime is not registered yet");const e=D(n=>({id:"neo-labs",name:"NEO / LABS",preset:"midnight",noHeader:!0,org:{type:"Organization",name:"NEO / LABS",address:"Jakarta, Indonesia"},nav:[],pages:[{slug:"",title:["NEO / LABS — Architectural Tech, Transparent Chassis","NEO / LABS — архитектурная техника в прозрачных корпусах"],description:["NEO / LABS — store for transparent-chassis home robotics, modular audio and smart appliances with spec matrix, cart and checkout.","NEO / LABS — магазин домашней робототехники, модульного аудио и умной техники в прозрачных корпусах: матрица характеристик, корзина и оформление заказа."],sections:[["hero",{variant:s}]]}],forms:[{id:w,endpoint:"",notifyEmail:"",submitLabel:n("Authorize & Dispatch Order","Подтвердить и отправить заказ"),successMessage:n("Order dispatched","Заказ оформлен"),fields:[{name:"name",type:"text",label:n("Name","Имя"),required:!0,maxLength:160},{name:"email",type:"email",label:n("Email","Email"),required:!0,maxLength:160},{name:"address",type:"text",label:n("Address","Адрес"),required:!1,maxLength:300},{name:"payment",type:"text",label:n("Payment method","Способ оплаты"),required:!1,maxLength:60},{name:"items",type:"textarea",label:n("Items","Товары"),required:!1,maxLength:1e3},{name:"total",type:"text",label:n("Total","Итого"),required:!1,maxLength:40}]}],themePatch:{colors:{...C}}}),t);e.layout.footer=null;for(const[n,o]of Object.entries(g))e.assets.push({path:"/assets/img/neo-labs-"+n+".webp",mime:"image/webp",data:o});return e}export{_ as buildNeoLabs,pn as neoLabs,gn as registerNeoLabs};
