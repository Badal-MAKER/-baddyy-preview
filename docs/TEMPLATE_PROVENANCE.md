# Реестр происхождения и прав шаблонов — webstudio Baddyy

Обновлено: 29.11.2026 (финальный аудит). Правило допуска: шаблон входит в каталог, только если все материалы — собственные либо под лицензией, разрешающей коммерческий каталог и передачу пользователю в экспортируемом сайте; реальные компании, люди, площадки, бренды и факты чужого бизнеса запрещены (проверяется тестом-стоп-листом `tests/provenance.test.ts`).

## Общие материалы (все шаблоны)

| Материал | Происхождение | Лицензия / право | Атрибуция |
|---|---|---|---|
| Макеты секций, код рендера, CSS-классы | Собственная разработка (`src/core/sections`, `src/core/render`) | Права разработчика продукта | — |
| Тексты EN/RU | Написаны для продукта; компании, люди, цифры — вымышленные | Права разработчика продукта | — |
| Иллюстрации | Генерируются кодом из цветов темы (`src/core/art.ts`), фотографий нет | Права разработчика продукта | — |
| Шрифты | Системные стеки (`FONT_STACKS`), файлы шрифтов не поставляются | Не требуется | — |
| Иконки | Собственная отрисовка; часть контуров следует геометрии Feather / Lucide | MIT (Feather), ISC (Lucide) — коммерческое использование разрешено | `THIRD_PARTY_NOTICES.txt` в репозитории, в приложении («Проект → Лицензии открытого ПО») и в каждом экспорте |

## Шаблоны

| Шаблон | Категория | Вымышленные названия | Статус до аудита | Статус после |
|---|---|---|---|---|
| b2b-commodities | B2B / сырьё | Corvane Trading (Роттердам/Сингапур), продукция: руда, уголь, ферросплавы, карбамид, заготовка | ЗАБЛОКИРОВАНО (факты и цвета Mendeleev Trade) | ДОПУЩЕН |
| saas | SaaS / IT | Sprintvale; клиенты Varnhold, Quillon Freight, Orvane Labs, Tessaly Bank, Brisk & Lowe, Kettlemere | ЗАБЛОКИРОВАНО (Flowboard, Ledgerly, Lumen) | ДОПУЩЕН |
| ecommerce | E-commerce | Oak & Thread | ДОПУЩЕН* | ДОПУЩЕН |
| realestate | Недвижимость | Atelier Stone | ДОПУЩЕН* | ДОПУЩЕН |
| agency | Агентство | Oakwren Studio; клиенты Varnhold, Kettlemere Coffee, Halden Museum of Craft | ЗАБЛОКИРОВАНО (Ledgerly) | ДОПУЩЕН |
| restaurant | HoReCa | Saffron Table | ДОПУЩЕН* | ДОПУЩЕН |
| clinic | Медицина | Clearview Clinic (описательное название; рекомендуется поиск по товарным знакам перед релизом) | ДОПУЩЕН* | ДОПУЩЕН |
| landing-quiz | Лендинг с квизом | BrightRoof Solar | ДОПУЩЕН* | ДОПУЩЕН |
| online-school | Онлайн-школа | Quillbridge School of Code | ЗАБЛОКИРОВАНО (Codepath) | ДОПУЩЕН |
| media-kb | Медиа / база знаний | Smallwork Notes | ДОПУЩЕН* (риск Field Notes) | ДОПУЩЕН |
| events | Мероприятия | Northlight Summit, Riverside Forum (вымышленная площадка) | ЗАБЛОКИРОВАНО (реальный Lisbon Congress Centre) | ДОПУЩЕН |
| portfolio | Портфолио | Elena Park; клиенты Varnhold, Quillon Freight, Orvane Labs | ЗАБЛОКИРОВАНО (Ledgerly) | ДОПУЩЕН |
| link-in-bio | Link-in-Bio | Mira Lane | ДОПУЩЕН* | ДОПУЩЕН |

\* до аудита — при условии уведомления об иконках (F3), которое добавлено.

Проверка новых названий: выборочный веб-поиск совпадений не нашёл (29.11.2026). Это не юридический поиск по товарным знакам — перед релизом рекомендуется проверка в реестрах (EUIPO, USPTO, Роспатент) для названий, видимых в каталоге.

## Расширение каталога (29.11.2026): +26 шаблонов, итого 39 (по 3 на каждую из 13 ниш)

Все материалы созданы для продукта: тексты EN/RU, вымышленные компании, люди, цифры и отзывы; иллюстрации генерируются кодом (`src/core/art.ts`); иконки — те же, что и раньше (уведомление Feather/Lucide). Сторонних фото, шрифтов и кода нет.

| Шаблон | Категория | Вымышленные названия | Статус |
|---|---|---|---|
| b2b-manufacturer | B2B | Veltrane Coatings; продукция VT * | ДОПУЩЕН |
| b2b-logistics | B2B | Corlund Logistics | ДОПУЩЕН |
| saas-dev-platform | SaaS | Vantile AI; клиенты Halvard Health, Nordrune, Pixelmoor, Questa Labs, Ironleaf | ДОПУЩЕН |
| saas-analytics | SaaS | Tallyfold; клиенты Brightwater Payroll, Kestrin Freight, Fernhollow HR | ДОПУЩЕН |
| shop-dtc-product | E-commerce | Emberfold Cookware | ДОПУЩЕН |
| shop-catalogue-search | E-commerce | Fennick Lighting; журналы Hearthline Quarterly, Northern Rooms, Atelier Notes, Living Craft | ДОПУЩЕН |
| realestate-development | Недвижимость | Solmara Residences | ДОПУЩЕН |
| realestate-lettings | Недвижимость | Wrenfield Lettings | ДОПУЩЕН |
| agency-brand-studio | Агентство | Studio Orlath; клиенты Harbour Museum, Keld Ceramics, Skarvik Festival, Fjelde Bank, Avelin Health, Morrow Press | ДОПУЩЕН |
| agency-performance | Агентство | Brevant Growth | ДОПУЩЕН |
| horeca-bakery | HoReCa | Ollery Bakehouse | ДОПУЩЕН |
| horeca-hotel | HoReCa | Hotel Aldermoor | ДОПУЩЕН |
| medical-dental | Медицина | Lindqvale Dental | ДОПУЩЕН |
| medical-physio | Медицина | Evenkeel Physio | ДОПУЩЕН |
| landing-webinar | Лендинг | Orrin Academy | ДОПУЩЕН |
| landing-app-launch | Лендинг | Pebblo; издания Kettlebrook Daily, Pinewire, Habitline Weekly, Morrowfield Post | ДОПУЩЕН |
| education-language | Образование | Vervell Language Studio | ДОПУЩЕН |
| education-executive | Образование | Orvell Executive Programme | ДОПУЩЕН |
| media-magazine | Медиа | The Longleaf Review | ДОПУЩЕН |
| media-help-centre | Медиа | Tessio Help Centre | ДОПУЩЕН |
| events-venue | Мероприятия | Willowmere Barn | ДОПУЩЕН |
| events-race | Мероприятия | Ashvale Half Marathon (вымышленный город) | ДОПУЩЕН |
| portfolio-photographer | Портфолио | Ilse Marten | ДОПУЩЕН |
| portfolio-product-designer | Портфолио | Tomas Rehn; работодатели Mendwell, Ostrand Bank, Quellan Insurance, Inkfield | ДОПУЩЕН |
| linkinbio-creator | Link-in-Bio | Sana Oduya | ДОПУЩЕН |
| linkinbio-musician | Link-in-Bio | Elio Marsh; площадки The Ropewalk Rooms, Harbour Hall, Zaal Noord, Kanalhaus | ДОПУЩЕН |

При проверке названий заменены совпадения с реальными компаниями, площадками и изданиями (Lattice, Northbeam, Carely, Fenwick, Plotline, Nordlys, Calm, Appwise, Habitat, Kleine Zaal, Uferkantine, Glasshouse) — они добавлены в стоп-лист `tests/provenance.test.ts`. Статус ЗАБЛОКИРОВАНО: 0 шаблонов. Перед релизом по-прежнему рекомендуется поиск видимых в каталоге названий по реестрам товарных знаков.

## Часть 4 (29.11.2026): витрины, снятые материалы, демоданные

### Источник, условия использования и атрибуция материалов витрин

| Витрина | Материал | Источник | Условия использования | Атрибуция |
|---|---|---|---|---|
| Corvane Trading (`b2b-commodities`) | Тексты EN/RU: компания, люди, продукция, типовые спецификации, условия поставки, форма запроса цены | Написаны для продукта; компания, люди и цифры вымышлены; спецификации — типовые отраслевые диапазоны без ссылок на чужие документы | Права разработчика продукта; передаются пользователю в экспорте | — |
| Corvane Trading | Иллюстрации `wb-industry-*`, `wb-abstract-*`, портреты `wb-portrait-*` | Генерируются кодом (`src/core/art.ts`) из цветов темы | Права разработчика продукта | — |
| Sprintvale (`saas`) | Иллюстрация интерфейса продукта `wb-ui-1` (окно приложения, доска спринта, прогресс) | **Новая собственная**: рисуется кодом (`uiSvg` в `src/core/art.ts`) только из цветов темы, без текста, шрифтов и чужих скриншотов | Права разработчика продукта | — |
| Sprintvale | Тексты, тарифы, отзывы, логотипы клиентов | Вымышленные; отзывы, цифры и клиенты помечены как демоданные | Права разработчика продукта | — |
| Emberfold Cookware (`shop-dtc-product`) | Тексты, наборы, цены-примеры, страница и форма заявки на заказ, иллюстрации `wb-food-*`, `wb-product-*` | Написаны / генерируются для продукта; бренд, отзывы и цифры вымышлены | Права разработчика продукта | — |
| Все витрины | Иконки | Собственная отрисовка; часть контуров по геометрии Feather / Lucide | MIT / ISC | `THIRD_PARTY_NOTICES.txt` в каждом экспорте |

### Исключено из поставки и экспорта

| Материал | Где был | Причина | Что сделано |
|---|---|---|---|
| Факты, люди и палитра реальной торговой компании (снятый «Northline Trade») | `b2b-commodities` до 28.11.2026 | Чужие деловые факты, имена, цвета | Шаблон переписан в аудите; **с Части 4** проекты, созданные из старой версии, не экспортируются, пока материал не заменён (`src/core/provenance.ts`, `findWithdrawn`) |
| Реальные бренды/площадки (Flowboard, Ledgerly, Lumen, Codepath Academy, Lisbon Congress Centre, Brightside Studio, Fieldnotes, Contoso и др.) | Шаблоны до 28.11.2026 | Чужие товарные знаки и площадки | То же: экспорт ограничен с причиной, списком мест, «Перейти» и «Заменить нейтральным текстом» |
| «SOC 2 Type II» и др. неподтверждённые сертификаты | Sprintvale (цифры), Vantile (подвал) | Заявления об аудите/сертификации без подтверждения | Удалены; стоп-лист `tests/provenance.test.ts` запрещает SOC 2 / Type II / ISO 27001 / HIPAA / PCI DSS |

Проверено на тестовой копии старого проекта (`docs/evidence/part4/old-project-9539f89.site.json`, код тега `audit-baseline-20261128`): 34 места найдены; причина и места показаны; после замены остальные данные не изменились (юнит-тест сравнивает все поля); экспорт HTML/PHP/Next запускается из ZIP без снятого материала (`docs/evidence/part4/withdrawn/`).

### Демоданные

Секции «Цифры», «Отзывы», «Логотипы» из шаблонов (и новые такие секции) помечены `data-wb-demo`. На холсте и в демо каталога над ними видна метка «Демо-… — замените»; в «Структуре» — «⚑ demo»; «Проверка» выдаёт предупреждение `demo-content`; кнопка «Это мои данные» снимает пометку. В экспортированный сайт метка не попадает.
