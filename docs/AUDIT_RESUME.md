# Финальный аудит — точка возобновления (сохранено 28.11.2026 перед лимитом сессии)

Задание владельца (финальный аудит, 5 пунктов): см. сообщение владельца в сессии; кратко — точка отката, 3 аудитора, исправления по приоритету, контрольный прогон двух сквозных сценариев («с нуля» и «из шаблона»), отчёт в 5 разделах + вывод о готовности к релизу. Матрица проверки: `docs/AUDIT_MATRIX.md`.

## 1. Точка отката (подтверждена)
- Коммит `9539f89c19ba89579489eba5fd3e37d981f338d3`, локальный тег `audit-baseline-20261128` (не запушен), ветка на GitHub до правок указывала на него.
- tar-архив исходников вне проекта: `/tmp/claude-0/-home-user-millennium-global-trade/fa34b3cc-de55-5d5c-b688-db9b572b4214/scratchpad/rollback-20261128/sources-9539f89.tar.gz`, SHA-256 `c34fe60547034c8e857e5f31027421236697e57c5c93a6e03de3717e811a7f9a`, 309 файлов, 0 расхождений с деревом. (Папка /tmp может не пережить новую сессию — тогда точка отката = коммит 9539f89 на GitHub.)
- git bundle не годится: репозиторий shallow — зафиксировано.

## 2. Среда (блокеры)
- Реальная ИИ-модель: ЗАБЛОКИРОВАНО — ollama.com, registry.ollama.ai, huggingface.co закрыты сетевой политикой; Ollama/LM Studio не запущены. ИИ проверяется тестовым OpenAI-совместимым сервером.
- Android: ЗАБЛОКИРОВАНО — Android SDK только с dl.google.com (закрыт); Gradle/Maven доступны.
- iOS: ЗАБЛОКИРОВАНО — нет macOS/Xcode. Windows: ЗАБЛОКИРОВАНО — нет Windows (cargo check проходит).
- Sandbox App Store / Google Play / RevenueCat: ЗАБЛОКИРОВАНО — нет аккаунтов. Google policy pages и домен webstudiobaddyy.app недоступны через прокси.
- Доступно: Node 22, PHP 8.3 + pdo_sqlite, Playwright Chromium, cargo + WebKitGTK.
- Базовый прогон до правок: typecheck 0, lint 0, 93 теста — логи `.e2e/audit/baseline-*.log` (не в git).

## 3. Уже исправлено (коммиты после 9539f89)
- `e2e934b`: пустой холст «С нуля» (`emptyCanvas`), новые страницы попадают в меню (`addPage`), редактор полей форм и создание форм, редактор меню, шапка/подвал не ссылаются на несуществующий /contact, дубли title в QA считаются внутри одного языка + предупреждение «не переведено»; тест `tests/scratch.test.ts`.
- Текущий коммит: guardrails с политикой `safe` в редакторе (не режут текст, не меняют колонки/цвета, не скрывают секции; смена режима не переписывает проект) — устраняет потерю данных F7/F8; тесты в `tests/core.test.ts`.

## 4. Находки аудиторов, ещё НЕ исправленные (делать по порядку)
Аудитор 1 (ядро/экспорт/admin/ИИ) — ещё работал в момент сохранения; его отчёт не получен — перезапустить или выполнить блок самому.

### P0 — права/происхождение шаблонов (аудитор 2)
- F1 Critical: шаблон `b2b-commodities` копирует реальные факты Mendeleev Trade (слоган, офисы Джакарта/Ереван, 20+ стран, 8 Mt, 15+ Mt, 5+ лет, линейка сера/глинозём/медь/калий/уголь/никель, история «вырос из трейдера серы», Speak Up, армянские/индонезийские имена руководства), пресет `emerald` = цвета Mendeleev (#0D7A70/#128C7E/#B5E23B) — `src/core/templates/library.ts:40-110`, `src/core/tokens.ts:30`; ARCHITECTURE.md использует «Mendeleev Trade» как пример. → Переписать на вымышленные факты/цвета.
- F2 High: реальные бренды — «Codepath Academy» (CodePath.org), «Flowboard» (бывший товарный знак FlowVella), клиенты Ledgerly (реальный продукт) и Lumen (Lumen Technologies) в логотипах/отзывах, реальный Lisbon Congress Centre — `library.ts:118,129,139,242,249`, `library-extra.ts:86,187,224,264,272,283`. Также риск: «Fieldnotes» (Field Notes brand), «Brightside Studio». Дефолтные логотипы реестра Northwind/Contoso/Fabrikam/Globex/Initech (`registry.ts` logos defaults) — заменить на явно вымышленные.
- F3 High: иконки `ICONS` в `src/core/sections/kit.ts:185-212` повторяют геометрию Feather/Lucide (users, star, clock, code, check, bolt) — добавить уведомление MIT (Feather) / ISC (Lucide) в приложение, репозиторий и экспортируемые сайты либо перерисовать.
- Статусы до правок: ЗАБЛОКИРОВАНО — b2b, saas, agency, online-school, events, portfolio (6); ДОПУЩЕНО* (после F3) — ecommerce, realestate, restaurant, clinic, landing-quiz, media-kb, link-in-bio (7). Минимум на категорию в ТЗ не задан.

### P1 — функции/данные
- F4 High: экспортный `src/export/assets/site.js` не реализует квиз (шаги/оценка), поиск по базе знаний и фильтр расписания — дописать (library2.ts на это рассчитывает).
- F-BILL-1 High: сохранённое состояние тарифа доверяется без проверки (`src/billing/service.ts:38,51`) — подмена `{plan:'lifetime'}` в IndexedDB/файле даёт Lifetime. → refresh() строит права только из ответов провайдеров; кэш — только офлайн и только для того же источника; лицензия перепроверяется.
- F-BILL-2 High: «White-label админки» продаётся, но не работает (`admin.whiteLabel` нигде не читается; `adminBrand` не передаётся из UI `Panels.tsx`) → поле бренда админки (Studio) в site.json/UI и передача в экспорт.
- F-BILL-3 Medium: Android RevenueCat присылает `productId:basePlan` — `planByProduct` (`plans.ts:50`) и поиск пакета в `providers/revenuecat.ts` должны отбрасывать `:basePlan`.
- F-BILL-4 Medium: лимит языков free обходится импортом (`store.ts` createProject/importProject) — проверять locales при создании/импорте и при экспорте.
- F-BILL-5 Medium: возврат Lifetime не снимает права (bestState) — решается переработкой refresh (F-BILL-1).
- F-BILL-6 Low: код sandbox попадает в релиз (неактивен) — `sandboxEnabled` читать `import.meta.env.DEV`/`VITE_BILLING_SANDBOX` статически; поправить формулировку в STORE_COMPLIANCE.
- F-BILL-7 Low: ключи ≤20 символов без сообщения (`License.tsx`).
- F9 Medium: дефолтные кнопки Hero ведут на /about и #contact, которых может не быть (`registry.ts:62-63`) → чистить ссылки при addSection; экспорт с ошибками QA — подтверждение «экспортировать всё равно?».
- F10 Medium: предпросмотр «1280» уже 1280 → масштабировать iframe (`Canvas.tsx:110`).
- F11 Medium: стиль редактора `[data-wb-field]{border-radius:3px}` искажает предпросмотр (`Canvas.tsx:50`).
- F12 Medium: модальные окна без фокуса/ловушки фокуса/Escape (`src/app/ui.tsx` Modal).
- F13 Medium: правка текста на холсте только мышью → tabindex + Enter в EDITOR_JS.
- F15 Low-Medium: загруженные изображения не оптимизируются (3 МБ PNG в экспорт и в site.json) → уменьшение до ≤2400px и перекодирование.
- F16/F17 Low: главная кнопка стартового экрана — «С нуля»; превью-миниатюры одинаковые; prompt() для страниц; удаление страниц только в Pro; эмодзи на кнопках устройств; у формы бронирования ресторана нет согласия; info@example.com по умолчанию не флагуется QA.

### SEO/QA (аудитор 3)
- F-SEO-1: исправлено (дубли по языку).
- F-SEO-2: heading-order помечен auto-fix, но не исправляется → убрать пометку fix.
- F-SEO-3: Auto-Fix слишком агрессивен: второй hero скрывается (→ понижать до H2), пункты меню с битым якорем удаляются (→ отрезать якорь), title 10–29 переписываются (→ фиксить только <10/>60/дубли), «(contact) (2):» в description (→ человекочитаемый суффикс), смена основного цвета без подтверждения (→ сообщать в applied).
- F-SEO-4: noindex-страницы закрываются в robots.txt (`src/export/files.ts:94`) — убрать, иначе Google не видит noindex.
- F-SEO-5 Low: PHP `item.php` без JSON-LD; аудит PHP/Next идёт по HTML-экспорту.
- F-SEO-6: страница 404 с canonical/hreflang на /404/ → не выводить canonical/hreflang для noindex.
- F-SEO-7: текст сообщения title «30–60» vs порог <10/>60.
- Производительность (лабораторно, Playwright): мобильный LCP 728–768 → 572–584 мс после Auto-Fix, CLS 0; INP НЕ измерялся; Lighthouse не установлен; полевых данных нет.

### Сторы/документы (аудитор 3)
- Paywall на Windows/web говорит про автопродление App Store/Google Play — для ключей нужен свой текст; на iOS не упоминать Google Play (`plans.ts:38`, `Paywall.tsx:114`).
- Нет `NSCameraUsageDescription` в `ios/App/App/Info.plist` (input file → «Снять фото»).
- `store/TERMS.md:3` показывает в приложении «Template — have it reviewed by a lawyer» — убрать из текста для пользователя.
- PRIVACY.md: нет разделов о хранении/удалении и отзыве согласия; метки приватности: добавить анонимный User ID (RevenueCat) в App Store label, PrivacyInfo, Play Data safety; описание стора «no data collection» противоречит label; в метаданных нет ссылки на Terms/EULA.
- Домен-заглушка `webstudiobaddyy.app` (privacy/support/marketing, buy/manage, ссылка значка в free-экспорте, $schema, e-mail) → вынести в одну настройку; без настроенного домена не показывать ссылки/кнопки покупки ключа, значок без ссылки.
- ИИ: при адресе сервера вне localhost/LAN показывать предупреждение о передаче текстов стороннему серверу.
- Документация: ARCHITECTURE §10 (7 шаблонов → 13; «экспортёры читают entitlements» — на деле проверка в слое приложения; описать честно или добавить сервисный слой `src/app/gates.ts`).

## 5. После исправлений (обязательно)
1. `npx tsc -b`, `npx eslint .`, `npx vitest run` (с `set -o pipefail`), `npm run build:all`, `RUN_NEXT_BUILD=1 npx vitest run tests/export-next.test.ts tests/export-php.test.ts`, e2e `node scripts/e2e.mjs <studio-key>` (ключ выпускается: `WSB_LICENSE_PRIVATE_KEY=<dev pkcs8> node scripts/issue-license.mjs issue studio_yearly` — dev-ключ в /tmp может пропасть; тогда сгенерировать новую dev-пару через `npm run license -- keygen`, временно подставить public key только для теста и вернуть).
2. Два сквозных сценария на свежих данных: «с нуля» и «из шаблона» (создание → предпросмотр → сохранение → перезагрузка → QA → экспорт 3 форматов → запуск сайтов) — добавить в `scripts/e2e.mjs`.
3. Повторная проверка прав шаблонов, подсчёт допущенных по категориям до/после.
4. Итоговый отчёт `docs/AUDIT_REPORT.md` (5 разделов + вывод о готовности) и матрица `docs/AUDIT_MATRIX.md` со статусами.

## 6. Прогресс (29.11.2026, после перезапуска сессии)
Аудитор 1 остановлен лимитом API; его доказательства в /tmp/…/scratchpad/audit/agent1/logs (обход 3 экспортов без 404, админка PHP/Next, гонка заявок 19/20 потеряно, правки Next не видны после перезапуска, Origin+порт PHP, шапка в /admin не на всех страницах, переключатель языка на item.php → 404, javascript: в src картинки, HTML-форма не сбрасывала статус).
Закрыто коммитами: a1a3823 (Next гонка/перезапуск, PHP Origin/шапка/язык/картинки), 0194cdd (entitlements: кэш не доверяется, возвраты, Play basePlan, слой gates, white-label, лимит языков, sandbox статически), cfc3ad3 (права шаблонов: B2B вымышленный, бренды/площадки заменены, уведомления об иконках, реестр TEMPLATE_PROVENANCE.md, стоп-лист tests/provenance.test.ts), f58ec6b (квиз/поиск/расписание в site.js + браузерный тест), 09ce1a8 (SEO F-SEO-2..7).
Статус: все исправления внесены, контрольный прогон пройден; итог — docs/AUDIT_REPORT.md, матрица — docs/AUDIT_MATRIX.md.

## 29.11.2026 — расширение каталога (завершено, коммит f95ee4f)
- Шаблонов 39 (по 3 на каждую из 13 ниш): `src/core/templates/library-pro.ts`, `library-pro2.ts`, общие помощники `helpers.ts`.
- 23 типа секций (новый `process`), 70 вариантов раскладки: `src/core/sections/variants.ts` + ветки в `library.ts`/`library2.ts`; первый вариант каждого типа не менялся (старые site.json рендерятся как раньше).
- 6 новых тем: carbon, paper, sage, plum, velvet, signal (`src/core/tokens.ts`).
- Проверки: typecheck 0, lint 0, тесты 235 passed / 3 skipped (новый `tests/variants.test.ts`), build:all exit 0, изоляция 9/9, запрещённых материалов в dist* — 0; браузерная проверка 39 шаблонов × все страницы × 390/768/1280 — без переполнения, ровно один H1, без ошибок JS.
- Права: `docs/TEMPLATE_PROVENANCE.md` (раздел «Расширение каталога»), стоп-лист расширен.
- Тестовая ссылка: Netlify-проект webstudio-baddyy (ветка claude/adoring-mendel-2cvlb2, base dir webstudio-baddyy, VITE_BILLING_SANDBOX=1), пока приватный.
- Идеи на потом: кнопка «Шаблоны» в шапке и заметная «← К проектам» на телефоне; фильтр каталога по нишам.
