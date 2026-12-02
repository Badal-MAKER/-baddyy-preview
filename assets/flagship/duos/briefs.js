// Each brief defines editable copy, navigation, evidence and the sample data for one workflow.
const source = `
alloy|b2b|ALLOY DESK|foundry|estimate|202523,2E3531,F5F1E6,C7CDC4,F5CE65,526951,CAA855
Price the run. Then talk tooling.|Рассчитайте партию. Затем обсудите оснастку.|Compare three machining routes by volume and indicative setup cost.|Сравните три технологии по объёму партии и примерной стоимости запуска.
Estimate a production run|Рассчитать партию|Request an engineering review|Запросить оценку инженера|Demo pricing · Setup and unit rates shown|Демо-цены · Видны запуск и цена за штуку|CNC machining spindle|Шпиндель станка с ЧПУ
specification|Specifications|Спецификации|Mark critical tolerance, finish and material on the drawing. Changes in geometry or inspection may change the quote.|Отметьте критические допуски, покрытие и материал на чертеже. Геометрия и контроль влияют на итоговый запрос.
quality|Quality control|Контроль качества|Ask which dimensions the first-article report covers and agree measurement methods before production.|Уточните, какие размеры попадут в отчёт по первому изделию, и согласуйте метод измерения.
milled|CNC milling|Фрезеровка с ЧПУ|Aluminium|Алюминий|3-axis · housings and brackets|3 оси · корпуса и кронштейны|For flat faces and holes. Share critical dimensions and finish before engineering review.|Для плоскостей и отверстий. Перед оценкой укажите критические размеры и покрытие.|1800|9000
turned|CNC turning|Токарная обработка|Steel|Сталь|Round stock · shafts and bushes|Круглый прокат · валы и втулки|Specify diameter, length and where concentricity matters.|Укажите диаметр, длину и участки с требованиями к соосности.|1200|7500
prototype|Polymer prototype|Полимерный прототип|Polymer|Полимер|Fit check · short series|Проверка посадки · малая серия|Use it to check assembly before ordering production parts.|Подходит для проверки сборки перед запуском производства.|650|2200

coldspan|b2b|COLDSPAN|blueprint|compare|E5EEF4,F5FAFC,152C3C,496374,145171,426B7B,307891
Keep the cold chain visible.|Держите холодовую цепь под контролем.|Compare storage and transfer formats by temperature band and dwell time.|Сравните форматы хранения и передачи по температуре и сроку размещения.
Compare handling options|Сравнить условия перевозки|Discuss a shipment|Обсудить поставку|Sample lanes · Temperature and handoff stated|Демо-маршруты · Температура и передача груза указаны|Cold storage worker and racks|Сотрудник и стеллажи холодного склада
handoff|Handoff checklist|Передача груза|Record the logger location, seal reference and receiver before making a handoff.|Зафиксируйте место датчика, номер пломбы и ответственного до передачи груза.
handling|Handling conditions|Условия обращения|Confirm the required set point and handling window before selecting a lane.|Подтвердите режим и окно обработки перед выбором маршрута.
chilled|Chilled cross-dock|Охлаждаемый кросс-док|Chilled|Охлаждение|+2…+8 °C · up to 12 h|+2…+8 °C · до 12 ч|Transfer through a chilled dock with a recorded arrival and departure window.|Передача через охлаждаемую зону с фиксацией окна прибытия и отправления.
frozen|Frozen storage|Морозильное хранение|Frozen|Заморозка|−25…−18 °C · 7 days|−25…−18 °C · 7 дней|Confirm the set point, pallet count and documentation before booking.|До брони согласуйте режим, число палет и документы.
controlled|Controlled staging|Контролируемая буферная зона|Chilled|Охлаждение|+8…+15 °C · up to 48 h|+8…+15 °C · до 48 ч|Use as a sample layout for tightly scheduled handoffs.|Пример формата для передачи по согласованному графику.

switchyard|saas|SWITCHYARD|console|sandbox|121C29,1B3144,F2F8FC,BACFDF,87DFEF,375A7A,7FB3DD
Triage a request in one pass.|Разберите обращение за один проход.|Assign a demo incident, check who owns the action and reset the sample queue.|Назначьте исполнителя в демо и проверьте, кто отвечает за действие.
Try the queue|Попробовать очередь|Ask for a workspace|Обсудить рабочее пространство|Demo queue · Changes stay in the example|Демо-очередь · Изменения видны в примере|Engineers reviewing a tablet|Инженеры обсуждают данные на планшете
workflow|Workflow|Сценарий|Classify the request, assign an owner and pass the evidence to the incoming team.|Определите тип запроса, назначьте ответственного и передайте документы смене.
roles|Roles and access|Роли и доступ|Define who can receive, assign and close a request before connecting a live source.|Определите, кто принимает, назначает и закрывает запросы до подключения источника.
alarm|Line alarm|Сигнал на линии|Urgent|Срочные|08:40 · Plant A|08:40 · Цех А|Confirm the line identifier and send the case to the duty engineer.|Уточните номер линии и передайте случай дежурному инженеру.
maintenance|Maintenance request|Запрос обслуживания|Planned|Плановые|10:15 · Workshop|10:15 · Мастерская|Record the requested window and ask the receiving shift to confirm it.|Укажите желаемое окно и попросите принимающую смену его подтвердить.
spares|Parts shortage|Недостаток запчастей|Urgent|Срочные|12:10 · Warehouse|12:10 · Склад|Check the part reference and assign a stock owner.|Проверьте артикул и назначьте ответственного за запасы.

meterline|saas|METERLINE|ledger|estimate|EEEDF8,FFFFFF,282743,5A546F,4A34A0,6C538F,7460CC
Know the seat cost up front.|Узнайте стоимость команды заранее.|Estimate a monthly plan from team size and review the trade-offs before requesting a trial.|Оцените месячный тариф по численности и сравните условия до пробного доступа.
Estimate monthly cost|Рассчитать месяц|Request a trial walkthrough|Запросить демо тарифа|Sample rates · Price per seat and base shown|Демо-тарифы · Видны база и цена за участника|Support team at computer stations|Команда поддержки за компьютерами
limits|Plan limits|Лимиты|Check included history, workspace roles and optional services by plan.|Проверьте историю, роли и дополнительные услуги по тарифам.
setup|Implementation|Внедрение|Map existing team roles and test imports with sample records before rollout.|Разберите роли и проверьте импорт на тестовых записях.
basic|Team|Команда|Workspace|Рабочее пространство|Shared dashboard · weekly review|Общая панель · недельный обзор|A shared board with basic filters and roles.|Общая доска с базовыми фильтрами и ролями.|190|990
growth|Operations|Операции|Workspace|Рабочее пространство|Monthly reporting · role management|Месячные отчёты · управление ролями|Adds reporting and separate workflows for teams.|Добавляет отчётность и отдельные процессы команд.|390|1990
scale|Network|Сеть|Multi-site|Несколько площадок|Multiple sites · onboarding|Несколько площадок · настройка|A sample package for shared oversight across sites.|Пример пакета для централизованного контроля площадок.|590|3990

kiln|ecommerce|KILN & TABLE|product|basket|F2E8DA,FFF8ED,322921,654F3D,7E4130,75523D,AA6545
Set the table in your own way.|Соберите сервировку по-своему.|Choose handmade pieces or a matched set and see the delivered total before enquiry.|Выберите предметы ручной работы или набор и проверьте итог с доставкой.
Build the table set|Собрать сервировку|Ask about this order|Уточнить заказ|Sample prices · Shipping included in basket total|Демо-цены · Доставка учтена в итоговой корзине|Minimal white ceramic bowls|Минималистичная белая керамика
care|Care and materials|Материал и уход|Show the glaze, volume and care instructions for each piece, with size differences noted before purchase.|Покажите глазурь, объём и уход для каждого предмета. Различия размеров видны до заказа.
delivery|Delivery and returns|Доставка и возврат|Display the delivery charge and return instructions alongside stock information.|Укажите стоимость доставки и порядок возврата рядом с наличием.
cup|Dune cup|Чашка Dune|Single|Отдельный предмет|280 ml · 1,600 ₽|280 мл · 1 600 ₽|A small handleless cup with a satin glaze; each piece may vary slightly.|Небольшая чашка без ручки с матовой глазурью. Возможны различия.|1600
bowl|Shore bowl|Миска Shore|Single|Отдельный предмет|Ø 15 cm · 2,400 ₽|Ø 15 см · 2 400 ₽|A low bowl that fits a regular place setting.|Низкая миска для повседневной сервировки.|2400
duo|Breakfast pair|Пара для завтрака|Set|Набор|Cup + bowl · 3,600 ₽|Чашка и миска · 3 600 ₽|Two matching pieces. Individually the example prices total 4,000 ₽.|Два предмета в одном стиле. По отдельности в демо — 4 000 ₽.|3600

rivet|ecommerce|RIVET CARRY|launch|config|181E1B,252E27,F4F6E8,CDDACB,BEDF85,536742,A2D581
Pack only what the ride needs.|Берите только то, что нужно в пути.|Choose one carry kit and inspect how it fits the frame and daily load.|Выберите набор и проверьте, как он подходит раме и вашим вещам.
Find a carry kit|Подобрать набор|Ask about this kit|Уточнить комплект|Demo assortments · Fit and load by kit|Демо-комплекты · Крепление и объём по каждому набору|Touring bicycle fitted with bags|Туристический велосипед с сумками
fit|Fit guide|Как проверить посадку|Measure the frame triangle and clearance before selecting a bag. Confirm the mounting arrangement for your model.|Измерьте треугольник рамы и зазор перед выбором сумки. Уточните крепление для своей модели.
shipping|Order conditions|Условия заказа|Review stock, what ships in the box and the delivery estimate before ordering.|Проверьте наличие, состав коробки и срок доставки перед заказом.
daily|Daily Loop|Городской круг|Commute|Город|2 L · 4,900 ₽|2 л · 4 900 ₽|Compact handlebar carry for a short commute.|Небольшая сумка на руль для короткой поездки.|4900
frame-kit|Frame Relay|Рамный комплект|Day trip|На день|4 L · 7,900 ₽|4 л · 7 900 ₽|A slim frame bag with clearance for bottle access; check frame sizes.|Тонкая рамная сумка с доступом к бутылке. Проверьте размеры рамы.|7900
full-tour|Full Tour|Туристический набор|Multi-day|На несколько дней|8 L · 12,900 ₽|8 л · 12 900 ₽|A paired frame and saddle kit with separate wet storage.|Рамная и подседельная сумки с отдельным отсеком для влажных вещей.|12900

meridian-lofts|realestate|MERIDIAN LOFTS|architecture|compare|F1E8DB,F9F3E8,332E28,68594C,704B39,835A48,B5815A
See how each floor plan lives.|Посмотрите, как живёт каждая планировка.|Compare lofts by usable space, daylight and the details that decide a viewing.|Сравните лофты по полезной площади, свету и деталям перед просмотром.
Compare the lofts|Сравнить лофты|Request a viewing|Запросить просмотр|Sample properties · Areas and indicative prices|Демо-объекты · Площади и ориентиры цен|Contemporary loft living area|Современная гостиная в лофте
plans|How to read the plans|Как читать планы|Show where daylight enters, how rooms connect and whether the entrance is step-free.|Покажите, откуда идёт свет, как связаны комнаты и есть ли ступени на входе.
viewing|Arrange a viewing|Организация просмотра|Pick a unit and propose a date. An agent confirms the appointment separately.|Выберите лот и предложите дату. Агент отдельно подтвердит встречу.
atrium|Atrium 04|Атриум 04|One bedroom|Одна спальня|74 m² · from 18.1m ₽|74 м² · от 18,1 млн ₽|Central living room and one quiet bedroom facing the atrium.|Центральная гостиная и тихая спальня с окнами в атриум.
corner|Corner 17|Угловой 17|Two bedrooms|Две спальни|96 m² · from 23.6m ₽|96 м² · от 23,6 млн ₽|Two exposures and a workspace beside the entrance.|Окна на две стороны и рабочее место у входа.
terrace|Terrace 22|Терраса 22|Two bedrooms|Две спальни|106 m² · from 27.5m ₽|106 м² · от 27,5 млн ₽|Separate kitchen, two bedrooms and access to an outdoor terrace.|Отдельная кухня, две спальни и выход на открытую террасу.

wildacre|realestate|WILDACRE|gallery|select|E9ECE1,F6F8EF,233528,536453,315740,637552,66876D
Find a home shaped by its landscape.|Найдите дом, связанный с ландшафтом.|Save rural homes by access, position and what you can do with the land.|Соберите загородные дома по доступу, расположению и использованию участка.
Curate a viewing list|Собрать подборку|Send my shortlist|Отправить подборку|Illustrative listings · Access and floor notes per home|Демо-объекты · Доступ и план по каждому дому|Country house by the water|Загородный дом у воды
land|Land and access|Участок и доступ|Check vehicle access, boundaries and utility connections before proposing a viewing.|Проверьте подъезд, границы и подключения перед выбором даты просмотра.
documents|Listing documents|Документы по объекту|List which plans and records a buyer can request from the agent.|Укажите, какие планы и документы покупатель может запросить у агента.
waterside|Waterside house|Дом у воды|Riverside|У воды|3 bedrooms · private drive|3 спальни · отдельный подъезд|A two-level house with the living room opening to the river side.|Двухуровневый дом с гостиной в сторону реки.
orchard|Orchard cottage|Дом у сада|Garden|Сад|2 bedrooms · mature trees|2 спальни · взрослые деревья|A compact floor plan and a wide outdoor area behind the cottage.|Компактная планировка и открытая площадка за домом.
ridge|Ridge studio|Дом на гребне|Garden|Сад|2 bedrooms · separate studio|2 спальни · отдельная студия|Separate working space and wide views from the upper floor.|Обособленная мастерская и вид с верхнего этажа.

wayword|agency|WAYWORD|studio|select|EDE9DE,FCF8ED,1E211E,535247,8B3C26,6A4A3D,B65F41
Make a place legible.|Сделайте пространство понятным.|Shortlist projects by the decision facing your visitors: finding an entrance, a route or a story.|Подберите кейсы по задаче посетителя: найти вход, маршрут или историю.
Shortlist design cases|Собрать нужные кейсы|Brief the studio|Передать бриф студии|Concept cases · Roles and outputs in each brief|Кейсы-концепты · Роли и результаты подписаны|Paper installation in an exhibition gallery|Бумажная инсталляция в выставочном зале
work|Scope of work|Что входит в работу|Review research, information structure, visual prototypes and handover documents.|Посмотрите состав исследования, структуры, визуальных прототипов и передачи.
process|How we decide|Как принимаются решения|Test signs or labels in the space with a sample visitor route before rollout.|До запуска проверьте указатели или этикетки на пробном маршруте.
museum|Museum labels|Музейные подписи|Exhibitions|Экспозиции|Interpretation · type system|Интерпретация · типографика|Concept: identify reading distance and write labels that group information by visitor need.|Концепт: определить дистанцию чтения и сгруппировать подписи по задачам посетителя.
station|Station wayfinding|Навигация станции|Public space|Городская среда|Routing · signs and maps|Маршрут · таблички и карты|Concept: reduce decision points at one station interchange using clearer sign order.|Концепт: уменьшить число развилок на пересадке через порядок указателей.
district|District guide|Гид по кварталу|Public space|Городская среда|Printed guide · digital guide|Печатный и цифровой гид|Concept: design a family of guides users can read at street level and on mobile.|Концепт: сделать серию гидов для чтения на улице и с телефона.

material-office|agency|MATERIAL OFFICE|ledger|config|F0EBEF,FFF9FC,322631,614F60,623E64,865E72,9E6A8B
Start with the right design brief.|Начните с точной дизайн-задачи.|Choose an engagement based on the decision, scope and readiness of your team.|Выберите формат по задаче, масштабу и готовности команды.
Choose the engagement|Подобрать формат|Discuss your brief|Обсудить бриф|Example scopes · Deliverables defined per stage|Примеры объёма · Результат указан по этапам|An open editorial layout on a table|Раскрытое издание на столе
deliverables|Deliverables|Результаты работ|List the briefs, files and decisions your team will receive at handover.|Укажите, какие брифы, файлы и решения команда получит на сдаче.
evidence|Evidence and method|Метод и доказательства|Tie every claim about an outcome to one project and the measured period.|Привязывайте утверждение о результате к проекту и периоду наблюдений.
audit|Design audit|Дизайн-аудит|Diagnosis|Диагностика|2 weeks · diagnosis and decisions|2 недели · проблемы и решения|Bring one flow and user evidence. Leave with a prioritized redesign brief.|Предоставьте путь и данные. На выходе — бриф с приоритетами.|1
system|Design system sprint|Спринт дизайн-системы|Design|Дизайн|4 weeks · patterns and examples|4 недели · правила и образцы|Document shared components and show their use in real product screens.|Задокументируйте компоненты и покажите применение в рабочих экранах.|2
launch-system|Launch production|Подготовка запуска|Delivery|Выпуск|6 weeks · rollout and handover|6 недель · выпуск и передача|Coordinate production templates and handover with the implementation team.|Согласуйте шаблоны выпуска и передачу с командой внедрения.|3

morning-room|horeca|MORNING ROOM|cover|booking|2C201B,402D27,FFF4E5,DCC9BB,F2BD81,70503A,DE9F5F
A slower breakfast, by design.|Завтрак, для которого есть время.|Choose how many guests are coming and find a sample table before sending a request.|Укажите число гостей и подберите демонстрационный столик перед запросом.
Pick a breakfast table|Подобрать столик|Request a table|Запросить столик|Example service times · Confirmation required|Демо-время · Требуется подтверждение|Pancakes with fruit and cream|Панкейки с ягодами и сливками
menu|Breakfast menu|Меню завтраков|Show seasonal plates, prices and the venue contact for ingredient and allergy questions.|Покажите сезонные блюда, цены и контакт по составу и аллергенам.
visit|Arrival and hours|Как добраться и часы|Share opening hours, accessible entry and the nearest arrival point.|Укажите часы, доступный вход и ближайшую точку прибытия.
bar|At the counter|За стойкой|Counter|Стойка|08:30 · up to 2|08:30 · до 2 гостей|A quick breakfast seat close to the barista station.|Место для быстрого завтрака рядом со стойкой бариста.|2
window|Window table|Стол у окна|Dining room|Зал|10:00 · up to 4|10:00 · до 4 гостей|A brighter table with room for four and separate space for bags.|Светлый стол для четырёх с местом для сумок.|4
large|Long table|Большой стол|Dining room|Зал|11:30 · up to 6|11:30 · до 6 гостей|A sample booking option for a larger party.|Демо-вариант для большой компании.|6

forest-table|horeca|FOREST TABLE INN|retreat|stay|ECEADC,F9F6EB,2F3D2F,5A6759,405B42,667752,7D8B64
Stay one more morning.|Останьтесь ещё на одно утро.|Choose dates and compare the estimated cost of a quiet countryside stay.|Выберите даты и сравните предварительную стоимость загородного отдыха.
Estimate the stay|Оценить проживание|Send a stay request|Отправить запрос на проживание|Example nightly rates · Booking on confirmation|Демо-тарифы за ночь · Бронь по подтверждению|Cottage among trees in the countryside|Домик среди деревьев за городом
staying|Your stay|Проживание|See check-in, parking and breakfast details before asking about dates.|Узнайте о заезде, парковке и завтраке до запроса дат.
terms|Booking terms|Условия бронирования|Confirm availability and cancellation terms separately. Rates are sample figures.|Отдельно подтвердите наличие и правила отмены. Цены приведены для примера.
garden|Garden room|Номер в саду|Double|Двухместный|8,900 ₽ / night|8 900 ₽ за ночь|Ground-floor example with access to the garden.|Пример номера на первом этаже с выходом в сад.|8900
forest|Forest cabin|Домик у леса|Cabin|Домик|12,900 ₽ / night|12 900 ₽ за ночь|A separate cabin with a porch and a double bed.|Отдельный домик с крыльцом и двуспальной кроватью.|12900
family|Family suite|Семейный номер|Suite|Люкс|15,900 ₽ / night|15 900 ₽ за ночь|Two rooms with extra space for a family stay.|Две комнаты с дополнительным местом для семьи.|15900

aftershift|media|AFTERSHIFT JOURNAL|cover|search|162027,223640,F8EFE1,C9D7D9,F7B975,3B5B63,AA7958
Read the city after dark.|Читайте город после заката.|Search a compact editorial archive of night routes, street observations and public spaces.|Ищите в архиве ночных маршрутов, городских наблюдений и общественных пространств.
Search the issue|Поиск по выпуску|Send a story tip|Предложить сюжет|Sample editorial archive · Author and sources per story|Демо-архив · Автор и источники в каждой статье|Neon street scene and pedestrians at night|Ночная улица с неоном и пешеходами
archive|Reading archive|Архив|Browse reporting, essays and practical guides by theme.|Читайте репортажи, эссе и практические справки по темам.
standards|Corrections|Исправления|Link to the passage, describe what needs changing and include a source.|Приложите ссылку на фрагмент, опишите поправку и укажите источник.
transfer|Waiting after midnight|Ожидание после полуночи|Transport|Транспорт|Report · 6 min|Репортаж · 6 мин|A sample report that follows a passenger from one route to the next.|Пример репортажа, который следует за пассажиром при пересадке.
lit|The lit crossing|Освещённый переход|Public space|Городская среда|Essay · 4 min|Эссе · 4 мин|Observe how visibility changes between a crossing and the next junction.|Проследите, как меняется видимость от перехода до следующего перекрёстка.
owners|Who keeps the lights on|Кто оставляет свет включённым|Public space|Городская среда|Notes · 3 min|Заметка · 3 мин|A short outline for a story about the people opening and closing the city.|Короткая структура рассказа о людях, которые открывают и закрывают город.

material-index|media|MATERIAL INDEX|editorial|library|EFEADF,FBF7EC,292B23,5E5B4D,4B6046,6B6D54,748366
A field index for things we make.|Полевой указатель материалов.|Find reference cards by application and build a reading list for a project.|Найдите справки по применению и соберите список чтения для проекта.
Build a reading list|Собрать список чтения|Suggest a reference|Предложить материал|Illustrative references · Credits and sources in context|Демо-справки · Авторы и источники в контексте|Textile swatches and sketches|Образцы тканей и эскизы
method|How to read the index|Как читать указатель|Distinguish a visual reference from a tested specification. Cite the source and date when applying a claim.|Отделяйте визуальный пример от измеренной спецификации. Указывайте источник и дату.
sources|Source submissions|Предложить источник|Share a public reference and add the application or property it documents.|Пришлите открытый источник и укажите применение или свойство.
linen|Unbleached linen|Небелёный лён|Textiles|Текстиль|Reference · tactile surface|Справка · фактура|A material note for projects where the natural texture remains visible.|Справка для проектов, где нужна природная фактура.
paper|Heavy uncoated stock|Плотная немелованная бумага|Print|Печать|Reference · printed finish|Справка · отделка печати|Ask for an actual print proof before deciding on colour and folding.|Перед выбором цвета и сгиба запросите печатный образец.
felt|Cut felt panels|Фетровые панели|Textiles|Текстиль|Reference · modular shapes|Справка · модульные формы|Compare thickness, edge quality and attachment options using samples.|Сравните толщину, края и крепления на образцах.

light-circuit|events|LIGHT CIRCUIT|poster|schedule|21172F,38264A,FFF2F4,E7C8E6,F3A9DD,5C4272,BF8ED8
Three rooms. One night to explore.|Три зала. Одна ночь для открытий.|Save performances, spot overlapping times and export a personal calendar.|Сохраните выступления, отметьте пересечения и выгрузите личный календарь.
Plan the night|Собрать вечер|Ask about admission|Уточнить вход|Sample programme · Timezone UTC+7|Демо-программа · Часовой пояс UTC+7|Stage lighting and an audience at night|Сценическое освещение и зрители ночью
venues|Venue access|Входы и переходы|Check entry points and walking times between the three example rooms.|Проверьте входы и время перехода между демонстрационными залами.
tickets|Admission|Условия входа|Ticket options and capacity must be confirmed by the organiser.|Билеты и вместимость подтверждает организатор.
spectrum|Spectrum opening|Открытие спектра|Main stage|Главная сцена|18:00–19:00 · Main stage|18:00–19:00 · Главная сцена|An example opening set with a projection wall and live sound.|Пример открытия с проекцией и живым звуком.|0|0|2027-07-17T18:00:00+07:00|2027-07-17T19:00:00+07:00
glass|Through Glass|Сквозь стекло|Studio|Студия|18:35–19:15 · Studio|18:35–19:15 · Студия|A small visual performance. It overlaps the opening set.|Камерное визуальное выступление. Пересекается по времени с открытием.|0|0|2027-07-17T18:35:00+07:00|2027-07-17T19:15:00+07:00
roof|Roof Frequencies|Частоты крыши|Courtyard|Двор|20:00–21:00 · Courtyard|20:00–21:00 · Двор|An outdoor set. Confirm weather arrangements with the organiser.|Открытая площадка. Условия по погоде уточняются у организатора.|0|0|2027-07-17T20:00:00+07:00|2027-07-17T21:00:00+07:00

print-weekend|events|PRINT WEEKEND|studio|config|F2E9DA,FFF9EC,322422,6A544A,8E332D,77504B,B95244
Make a weekend out of print.|Проведите выходные в печатной мастерской.|Match a pass to the visit you want: browse the fair, attend a session or join a workshop.|Выберите подходящий билет: ярмарка, открытая сессия или мастер-класс.
Pick a pass|Подобрать билет|Ask about this pass|Уточнить билет|Sample passes · Check entry and workshop capacity|Демо-билеты · Уточните вход и вместимость мастерской|Books on sale at a print fair|Книги на ярмарке
programme|Fair programme|Программа ярмарки|Show workshop times, arrival windows and whether materials are included before the ticket request.|Покажите время занятий, прибытие и состав материалов до запроса билета.
exhibitors|Exhibitors|Участники|List presses and studios with their disciplines and locations at the fair.|Перечислите издательства и студии, направления и место на ярмарке.
browse|Fair access|Вход на ярмарку|Browse|Прогулка|Fair only · 700 ₽|Ярмарка · 700 ₽|For visiting stands and the open exhibition areas.|Для стендов и открытых выставочных зон.|700
session|Talk + fair|Лекция и ярмарка|Listen|Послушать|One talk · 1,200 ₽|Одна лекция · 1 200 ₽|Includes the fair and one example talk. Check the programme for timing.|Включает ярмарку и одну лекцию. Проверьте время в программе.|1200
workshop|Print workshop|Мастер-класс по печати|Make|Попробовать|Materials included · 2,600 ₽|Материалы включены · 2 600 ₽|Includes a workshop seat and paper for the sample print run.|Включает место в мастерской и бумагу для пробного тиража.|2600

soft-structure|portfolio|SOFT STRUCTURE|gallery|select|EDEDE7,FAF9F2,252922,555B50,61513D,6C6F60,897960
Read a building in sequence.|Читайте здание по кадрам.|Select architectural series and send a concise shortlist with credits and intended use.|Выберите архитектурные серии и отправьте подборку с авторством и назначением.
Select a photo sequence|Собрать фотоподборку|Discuss a commission|Обсудить съёмку|Illustrative imagery · Credits per series|Демо-фотографии · Авторство в серии|Concrete stairs in a modern building|Бетонная лестница современного здания
reel|Visual reel|Видеошоурил|Preview a silent sequence of architecture pictures and review the image context before discussing a commission.|Посмотрите короткую архитектурную последовательность без звука и контекст снимков до обсуждения проекта.
usage|Usage and handover|Использование и передача|Agree on crops, formats, credits and intended use in the brief.|Согласуйте кадрирование, форматы, авторство и каналы использования.
curve|The stair between floors|Лестница между этажами|Interiors|Интерьеры|Series · circulation|Серия · движение|A sequence of approaches, landings and details at a change of level.|Подходы, площадки и детали на переходе между уровнями.
court|A courtyard at noon|Двор в полдень|Exteriors|Экстерьеры|Series · light|Серия · свет|A study of how shade moves across a bounded space.|Наблюдение за тем, как тень перемещается по ограниченному пространству.
edge|Where surfaces meet|Стык поверхностей|Interiors|Интерьеры|Series · material|Серия · материал|A set of details about junctions and surface transitions.|Серия деталей о стыках и переходах между поверхностями.

fired-again|portfolio|FIRED AGAIN|editorial|library|F0E9E2,FBF6EF,342922,69594C,774636,86685A,A87764
Make the repair visible.|Покажите, как устроено восстановление.|Search documented restoration projects and select examples to discuss with the studio.|Найдите проекты реставрации и соберите примеры для разговора с мастерской.
Search restoration projects|Искать проекты реставрации|Discuss an object|Обсудить предмет|Sample cases · Process, provenance and limits|Демо-кейсы · Процесс, происхождение и ограничения|Hands repairing a ceramic plate|Руки мастера реставрируют керамическую тарелку
process|Assessment process|Как проходит оценка|Describe condition, provide size and surface details and arrange a direct review before any work.|Опишите состояние, размеры и поверхность и согласуйте осмотр до начала работ.
credits|Credits and records|Авторство и записи|Publish photographs with permission and record the origin of the object when known.|Публикуйте фотографии с разрешения и указывайте происхождение, когда оно известно.
plate|Painted porcelain plate|Расписная тарелка|Porcelain|Фарфор|Case · surface and edges|Кейс · поверхность и кромки|An illustrative case following documentation, treatment choices and delivery notes.|Демо-кейс с документацией, выбором подхода и заметками к передаче.
bowl|Stoneware bowl|Каменная чаша|Stoneware|Каменная масса|Case · joint and finish|Кейс · шов и отделка|A study of a join, surface colour and what was agreed before work.|Пример шва, цвета поверхности и согласования перед работой.
tile|Patterned tile|Плитка с узором|Porcelain|Фарфор|Case · pattern continuity|Кейс · рисунок|A series about documenting the pattern and labelling which areas were treated.|Серия о фиксации рисунка и отмеченных участках обработки.

route-mira|linkinbio|ROUTE / MIRA|profile|links|ECE3D7,FAEEE3,312731,655465,654662,755C6E,967993
Mira’s routes and field notes.|Маршруты и заметки Миры.|Open the latest route, a photo story or the profile for collaboration.|Откройте свежий маршрут, фотосерию или страницу сотрудничества.
Find a link|Найти ссылку|Write to Mira|Написать Мире|Illustrative creator profile · Clearly labelled destinations|Демо-профиль · Назначение ссылок подписано|A hiker in the mountains at sunset|Турист в горах на закате
about|About this journal|О дневнике|Short routes, field notes and photographs can each be reached directly from the hub.|Короткие маршруты, заметки и фотографии доступны прямо из профиля.
contact-kit|Media information|Материалы для прессы|Provide a biography, credits and a way for editors to ask for assets.|Дайте биографию, авторство и контакт для запроса материалов.
weekend|Weekend route|Маршрут выходного дня|Read|Читать|Field note · 4 min|Заметка · 4 мин|A short route built around daylight and the option to turn back early.|Короткий маршрут с учётом света и возможности повернуть обратно.
ridge-light|Light over the ridge|Свет над гребнем|Watch|Смотреть|Photo story|Фотосерия|A visual note about waiting for the last light with one camera.|Визуальная заметка о последнем свете и одной камере.
pitch|Propose an outing|Предложить прогулку|Collaborate|Сотрудничать|Contact and brief|Контакт и бриф|Share an idea, a location and the preferred time window.|Напишите идею, место и желаемое время.

ink-press|linkinbio|INK PRESS LINKS|zine|library|F2EBDE,FFFBF3,312A24,675749,723D26,7A553E,B07855
Prints, editions and things in progress.|Тиражи, плакаты и работа в процессе.|Find a print, save an edition to ask about, or open the workshop details.|Найдите плакат, сохраните нужный тираж или откройте информацию о мастерской.
Find or save an edition|Найти или сохранить тираж|Ask about an edition|Уточнить тираж|Illustrative link hub · Print format listed per edition|Демо-профиль · Формат печати указан для тиража|Hands working at a screen printing table|Работа за столом шелкографии
press|Press notes|Сведения о мастерской|Describe the printing process, the paper and edition size where available.|Опишите процесс печати, бумагу и размер тиража, если он известен.
workshop|Workshops|Мастер-классы|Show what a participant makes, what is included and how to ask about a session.|Покажите результат занятия, материалы и способ уточнить запись.
grid|The Grid edition|Тираж «Сетка»|Prints|Тиражи|Two colours · A3|Два цвета · A3|Example poster edition with two ink layers on uncoated stock.|Пример плаката с двумя слоями краски на немелованной бумаге.
night-print|Night Press|Ночная печать|Prints|Тиражи|One colour · A4|Один цвет · A4|An example small print for a smaller frame.|Пример небольшого отпечатка для компактной рамы.
hands-on|Try screen printing|Попробовать шелкографию|Workshop|Мастер-класс|Introduction · materials list|Введение · список материалов|See which materials are provided and what to ask before attending.|Посмотрите, какие материалы включены и что уточнить перед занятием.

dental-line|medical|DENTAL LINE|clinic|booking|E9F2EF,F9FCFB,293E39,4E6964,235A55,497E76,6F9E94
Know what to expect on arrival.|Знайте, чего ждать от визита.|Review sample visit times and costs, then request a callback from reception.|Посмотрите пример длительности и цены, затем запросите звонок из регистратуры.
Choose a visit|Выбрать формат визита|Request a callback|Запросить обратный звонок|Sample prices · Reception confirms the details|Демо-цены · Условия подтверждает регистратура|A contemporary dental treatment room|Современный кабинет стоматологии
doctors|Clinicians and qualifications|Врачи и квалификация|Publish verified specialties and languages. Keep professional records with each profile.|Укажите подтверждённые специализации и языки. Свяжите документы с профилем.
location|Visit the clinic|Как попасть в клинику|Provide entrance, lift and parking information alongside the official phone.|Укажите вход, лифт и парковку рядом с официальным телефоном.
intro-visit|First visit|Первичный визит|Consultation|Консультация|30 min · from 2,700 ₽|30 мин · от 2 700 ₽|A sample booking category. Confirm what is included with reception.|Пример категории записи. Уточните состав визита в регистратуре.
review|Review visit|Повторный визит|Consultation|Консультация|20 min · from 2,000 ₽|20 мин · от 2 000 ₽|For a follow-up arranged through the clinic’s official channel.|Повторный визит через официальный канал клиники.
office|Visit information|Справка о визите|Reception|Регистратура|Callback · no medical details|Звонок · без медицинских сведений|For practical questions about payment, entry or scheduling.|Для практических вопросов об оплате, входе или времени.

lab-door|medical|LAB DOOR|blueprint|config|EDF2F7,FAFCFF,243648,50667A,325578,55718A,6483A3
Find the right desk before you leave.|Найдите нужную стойку до поездки.|Choose the purpose of your visit and see where to ask about hours or access.|Выберите цель визита и узнайте, где уточнить часы и доступ.
Find visit information|Найти сведения о визите|Ask reception to call|Запросить звонок регистратуры|Illustrative reception · No medical data in the form|Демо-регистратура · Форма без медданных|Laboratory tubes in an organised rack|Пробирки в лабораторном штативе
arrival|Arrival and access|Вход и доступность|Show the entrance and reception hours, and where to request accessibility information.|Покажите вход, часы работы и где уточнить доступность.
privacy|Private documents|Конфиденциальные документы|Use a verified clinic channel for documents and results. The public callback form is for contact only.|Используйте официальный канал для документов и результатов. Форма звонка предназначена только для контактов.
hours|Confirm reception hours|Уточнить часы приёма|Arrival|Прибытие|Reception · ask for hours|Регистратура · уточнение часов|Ask where to check in and whether an appointment is required.|Спросите, где зарегистрироваться и нужна ли запись.|1
directions|Find the entrance|Найти вход|Access|Доступность|Entry · ask for directions|Вход · уточнение маршрута|Ask about step-free access and drop-off points before travelling.|Уточните безбарьерный вход и место высадки до поездки.|2
records|Request the official contact|Запросить официальный канал|Records|Документы|Reception · contact only|Регистратура · только контакт|Ask which official channel handles documents. Do not include the documents in the request.|Уточните официальный канал для документов. Не прикладывайте их к запросу.|3

outpour|landing|OUTPOUR|product|config|EFE5D7,FFF6EC,342720,655246,874B2E,78564A,B27353
Take good coffee further.|Берите хороший кофе с собой.|Compare travel mugs by the way you commute and what fits in your bag.|Сравните термокружки по своему маршруту и размеру сумки.
Find a mug|Подобрать термокружку|Notify me about this launch|Сообщить о запуске|Example sizes and launch prices|Демо-объёмы и стартовые цены|Coffee poured from an insulated flask|Кофе наливают из термоса
compatibility|Fit and lid|Размеры и крышка|Publish measured cup holder diameter, lid type and what fits in the box.|Укажите измеренный диаметр, тип крышки и комплектацию коробки.
launch|Launch status|Статус запуска|Explain the expected launch, reservation conditions and how prices will be confirmed.|Объясните планы запуска, условия брони и порядок подтверждения цены.
city|City 280|Город 280|Commute|Поездки|280 ml · 2,900 ₽|280 мл · 2 900 ₽|A compact mug for a short journey with a lightweight carry lid.|Компактная кружка для короткой дороги с лёгкой крышкой.|2900
trail|Trail 420|Тропа 420|Outdoors|Природа|420 ml · 3,900 ₽|420 мл · 3 900 ₽|A larger capacity for breaks on an outdoor route.|Больший объём для перерыва на маршруте.|3900
day|Day 550|День 550|Outdoors|Природа|550 ml · 4,600 ₽|550 мл · 4 600 ₽|The larger launch option. Review height and opening dimensions before choosing.|Большой вариант запуска. Проверьте высоту и диаметр горловины.|4600

window-warmth|landing|WINDOW WARMTH|retreat|estimate|E9EEE7,F8FAF4,28382C,526454,3C5E44,55765B,739879
A warmer room starts at the window.|Тепло в комнате начинается с окна.|Estimate a visit and selected work by window count before asking about the pilot.|Оцените выезд и работы по числу окон до заявки в пилот.
Estimate the pilot|Оценить участие|Ask for an assessment|Запросить оценку окон|Sample estimates · Final scope after inspection|Демо-оценка · Итоговый объём после осмотра|Home window with blinds and plants|Окно с жалюзи и растениями
pilot|Pilot conditions|Условия пилота|Show eligibility, what is included and how the final scope is confirmed on site.|Покажите условия участия, состав работ и порядок согласования после осмотра.
terms|Estimate details|Что входит в оценку|Separate the travel charge from the work per window and note excluded repairs.|Разделите стоимость выезда и работ по окнам, укажите исключения.
assessment|Assessment|Осмотр|Visit|Выезд|Inspection · initial review|Осмотр · предварительная проверка|An example price for assessing windows before agreeing a repair.|Пример цены за осмотр окон перед согласованием ремонта.|350|1800
seals|Seal renewal|Обновление уплотнителя|Work|Работы|Materials and installation|Материал и монтаж|A model line item for replacing accessible seals after inspection.|Демо-строка замены доступного уплотнителя после осмотра.|1200|2400
adjust|Adjustment and seals|Регулировка и уплотнение|Work|Работы|Two tasks · estimate only|Две задачи · предварительная оценка|Price the work per window and confirm where parts are needed.|Оцените работу по окнам и уточните, потребуется ли фурнитура.|1900|2400

pencil-city|education|PENCIL CITY|syllabus|course|F7EDCF,FFFAE9,332B22,695646,783F59,926A72,A36677
Turn a street into a sketch.|Превратите улицу в рисунок.|Open a sample exercise and keep track of lessons checked off during your visit.|Откройте пробное упражнение и отмечайте выполненные задания во время просмотра.
Try the first exercise|Попробовать первое задание|Ask about joining|Уточнить запись|Demo syllabus · Outcomes stated by lesson|Демо-программа · Результат указан по урокам|Artist sketching a street with watercolours|Художник рисует улицу акварелью
materials|Materials|Материалы|Start with a sketchbook and a pencil. Optional colours can be explained after the introduction.|Начните со скетчбука и карандаша. Краски можно добавить после вводного задания.
results|Example outcomes|Примеры результатов|Show student work with credit, brief and the criteria it demonstrates.|Покажите работы с указанием автора, задания и достигнутых критериев.
shape|Find the larger shapes|Найти крупные формы|Open lesson|Открытый урок|20 min · 3 thumbnails|20 мин · 3 миниатюры|Draw three miniatures of one view. In each, move the horizon and keep the largest masses visible.|Сделайте три миниатюры одного вида. Меняйте горизонт и оставляйте крупные пятна.
light|Organise the shadows|Собрать тени|Practice|Практика|28 min · value study|28 мин · тональный этюд|Choose a single shadow tone and reserve a clear shape for the brightest area.|Выберите один тон для тени и оставьте ясную форму для самого светлого места.
scale|Add people for scale|Добавить масштаб|Project|Проект|25 min · final sketch|25 мин · итоговый эскиз|Add three figures at different distances and check that their proportions read consistently.|Добавьте три фигуры на разном расстоянии и сравните пропорции.

first-joint|education|FIRST JOINT SCHOOL|foundry|config|ECE3D1,FCF7E9,382D24,6B5642,6F442A,746143,9A6E46
Learn at a real workbench.|Учитесь за настоящим верстаком.|Compare workshop formats by experience, time and what you make at the end.|Сравните мастер-классы по уровню, времени и итоговому изделию.
Choose a workshop|Выбрать мастер-класс|Ask about a cohort|Уточнить набор группы|Demo programme · Tools and outcomes by module|Демо-программа · Инструменты и результат по модулям|Hands using a tool on a woodworking bench|Руки мастера с инструментом у верстака
syllabus|Workshop syllabus|Программа занятий|List what participants prepare, the supervised practice and the result to take home.|Укажите подготовку, практику под руководством и результат занятия.
cohorts|Dates and costs|Даты и стоимость|Show session times, prerequisites and what the price covers before enrolment.|Покажите время, требования и состав цены до записи.
start|First hand tools|Первые ручные инструменты|Beginner|Начальный|2 h · practice piece|2 ч · пробная деталь|A supervised introduction to marking and checking straight cuts.|Вводное занятие с мастером: разметка и проверка прямого реза.|1
joint|Make a simple joint|Простое соединение|Practice|Практика|3 h · small joint sample|3 ч · образец соединения|Bring the practice piece and review loose and tight fits before final finishing.|Возьмите пробную деталь и разберите свободную и плотную посадку до финиша.|2
tray|Small tray project|Небольшой поднос|Project|Проект|2 sessions · finished tray|2 занятия · готовый поднос|Work through a dimensioned drawing and assemble a small tray with instructor feedback.|Разберите чертёж с размерами и соберите поднос с обратной связью мастера.|3
`;

export function parseDuos(images) {
  return source.trim().split(/\n\s*\n/).map(block=>{
    const [a,b,c,d,e,...items]=block.trim().split('\n');
    const [key,category,name,look,mode,palette]=a.split('|');
    const [headingEn,headingRu,introEn,introRu]=b.split('|');
    const [sectionEn,sectionRu,actionEn,actionRu,proofEn,proofRu,altEn,altRu]=c.split('|');
    if(!images[key]||!altRu||items.length!==3)throw new Error('Invalid new flagship: '+key);
    return {key,category,name,look,mode,image:images[key],colors:palette.split(',').map(hex=>'#'+hex),
      heading:[headingEn,headingRu],intro:[introEn,introRu],section:[sectionEn,sectionRu],action:[actionEn,actionRu],
      evidence:[proofEn,proofRu],alt:[altEn,altRu],extra:[d.split('|'),e.split('|')],items:items.join('\n')};
  });
}
