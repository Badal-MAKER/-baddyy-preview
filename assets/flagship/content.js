// Each preset supplies its own language, image, design tokens and visitor workflow.
import relay from './photos/relay.js';
import vesper from './photos/vesper.js';
import northline from './photos/northline.js';
import proofwork from './photos/proofwork.js';
import terre from './photos/terre.js';
import fieldnotes from './photos/fieldnotes.js';
import signal from './photos/signal.js';
import frame from './photos/frame.js';
import oneRoom from './photos/one-room.js';
import aura from './photos/aura.js';
import orbit from './photos/orbit.js';
import method from './photos/method.js';

export const briefs = [
  {
    key:'relay', category:'saas', name:'RELAY LAB', image:relay, look:'console', mode:'sandbox',
    colors:['#12141D','#212635','#F5F3FF','#C6C1D4','#C5B7FA','#2C2643','#AA9CDA'],
    heading:['Hand off the shift. Keep the context.','Передайте смену. Сохраните контекст.'],
    intro:['Try a working handoff before you sign up. Assign an incident and see the next team’s queue update.','Попробуйте передачу смены до регистрации. Назначьте ответственного и проверьте очередь следующей команды.'],
    section:['Shift sandbox','Песочница смены'], action:['Request a walkthrough','Запросить демонстрацию'],
    extra:[['workflow','Workflow','Процесс','Review board, roles and handoff history.','Посмотрите доску, роли и историю передачи.'],['pricing','Plans','Тарифы','Compare team limits and what each plan includes.','Сравните лимиты команды и состав тарифов.'],['security','Security','Безопасность','Confirm data handling and access controls before connecting your tools.','Уточните обработку данных и права доступа перед подключением сервисов.']],
    evidence:['Example tasks · Demo history','Примеры задач · Демо-история'],
    alt:['Team working in an operations office','Команда в операционном офисе'],
    items:`
handoff|Line 02 handoff|Передача по линии 02|Incident|Инцидент|08:30 UTC|08:30 UTC|Assign a shift owner and record what the incoming team needs to check.|Назначьте ответственного и запишите, что нужно проверить новой смене.
stock|Stock reserve|Резерв расходников|Routine|Плановое|09:15 UTC|09:15 UTC|Confirm replenishment and move the task into the next shift queue.|Подтвердите пополнение и передайте задачу в очередь новой смены.
shutdown|Planned shutdown|Плановая остановка|Incident|Инцидент|14:00 UTC|14:00 UTC|Assign a handoff and review the result in the demo log.|Назначьте передачу и проверьте результат в журнале.`,
  },
  {
    key:'vesper',category:'ecommerce',name:'VESPER GOODS',image:vesper,look:'product',mode:'basket',
    colors:['#F4EDE5','#FFF8F1','#28211E','#624D45','#663B43','#9D5F48','#AB654B'],
    heading:['The evening edit.','Вечерняя коллекция.'],
    intro:['A small collection for an unhurried routine. Choose a size or build a set; see the total before ordering.','Небольшая коллекция для спокойного ритуала. Выберите объём или соберите набор и проверьте итог до заказа.'],
    section:['Build your basket','Соберите корзину'],action:['Continue to order enquiry','Уточнить заказ'],
    extra:[['drop','The drop','О коллекции','Meet the products and the materials behind the collection.','Узнайте о продуктах и материалах коллекции.'],['delivery','Delivery & returns','Доставка и возврат','Check the sample shipping charge and how to ask about a return.','Проверьте пример стоимости доставки и порядок запроса возврата.']],
    evidence:['Sample delivery from 350 ₽ · Materials on each card','Демо-доставка от 350 ₽ · Состав в карточке'],
    alt:['Amber bottles on a pale surface','Янтарные флаконы на светлой поверхности'],
    items:`
serum-30|Evening serum · 30 ml|Вечерняя сыворотка · 30 мл|Single|Один продукт|2,400 ₽|2 400 ₽|A compact bottle for a first order. Sample price and stock.|Небольшой флакон для первого заказа. Цена и наличие демонстрационные.|2400
serum-50|Evening serum · 50 ml|Вечерняя сыворотка · 50 мл|Single|Один продукт|3,600 ₽|3 600 ₽|The larger bottle in the same collection; compare the size and price.|Больший объём той же коллекции. Сравните объём и стоимость.|3600
ritual-set|Evening duo|Вечерний дуэт|Bundle|Набор|4,900 ₽|4 900 ₽|A sample set with a 30 ml serum and 100 ml cleanser. Items bought separately cost 5,400 ₽.|Демо-набор: сыворотка 30 мл и очищающее средство 100 мл. По отдельности — 5 400 ₽.|4900`,
  },
  {
    key:'northline',category:'realestate',name:'NORTHLINE',image:northline,look:'architecture',mode:'compare',
    colors:['#EEECE3','#E1E3D5','#272B26','#53594D','#314A3E','#765C3D','#506958'],
    heading:['Architecture worth a closer look.','Архитектура, к которой хочется присмотреться.'],
    intro:['Open the plans, compare real decision points and request a viewing with an address already selected.','Откройте планировки, сравните параметры и запишитесь на просмотр конкретного объекта.'],
    section:['Compare homes','Сравнить объекты'],action:['Request a viewing','Запросить просмотр'],
    extra:[['area','Neighbourhood','Район','Compare walking routes, nearby amenities and how the area feels at different times.','Сравните пешеходные маршруты, инфраструктуру и ритм района.'],['viewing','Viewing guide','Как проходит просмотр','See who to contact and what to check during a viewing.','Узнайте, с кем связаться и что проверить на просмотре.']],
    evidence:['Sample listings · Price, area and layout shown together','Демо-объекты · Цена, площадь и планировка рядом'],
    alt:['Contemporary house among trees','Современный дом среди деревьев'],
    items:`
pine-house|Pine House|Дом у сосен|House|Дом|118 m² · from 24.8m ₽|118 м² · от 24,8 млн ₽|Three bedrooms, living room towards the garden, separate entrance and covered terrace.|Три спальни, гостиная в сторону сада, отдельный вход и крытая терраса.|24800000
atrium-flat|Atrium Flat|Квартира с атриумом|Apartment|Квартира|74 m² · from 16.4m ₽|74 м² · от 16,4 млн ₽|Two bedrooms; combined living area; access via a courtyard and lift.|Две спальни, общая гостиная, вход через двор и лифт.|16400000
park-loft|Park Loft|Лофт у парка|Apartment|Квартира|92 m² · from 19.2m ₽|92 м² · от 19,2 млн ₽|Two bedrooms, separate workspace and windows facing the park.|Две спальни, отдельное рабочее место и окна на парк.|19200000`,
  },
  {
    key:'proofwork',category:'agency',name:'PROOFWORK',image:proofwork,look:'studio',mode:'select',
    colors:['#F0EEE7','#FBF8EF','#171816','#555047','#A72E27','#5D3934','#BA3D35'],
    heading:['Work that answers for itself.','Работы, которые говорят за себя.'],
    intro:['Read the brief, see the design decision and understand what changed before you start a conversation.','Изучите задачу, дизайнерское решение и итог проекта до первого разговора.'],
    section:['Shortlist cases','Подобрать кейсы'],action:['Send a short brief','Отправить бриф'],
    extra:[['services','Services','Услуги','Explore the scope of strategy, design and handover.','Изучите состав стратегии, дизайна и передачи материалов.'],['approach','Approach','Подход','Review decisions, responsibilities and delivery milestones.','Посмотрите, как устроены решения, ответственность и этапы сдачи.']],
    evidence:['Concept cases · Scope and evidence shown separately','Кейсы-концепты · Объём работ и доказательства отдельно'],
    alt:['Installation in a contemporary gallery','Инсталляция в современной галерее'],
    items:`
city-archive|City Archive|Городской архив|Identity|Айдентика|Visual system|Визуальная система|A concept uniting exhibitions and the digital catalogue through one set of navigation and labelling rules.|Концепт связывает выставки и цифровой каталог едиными правилами навигации и подписей.
second-floor|Second Floor|Второй этаж|Digital|Цифровой продукт|Event discovery|Афиша и запись|A concept that puts today’s programme and the booking path on the same screen.|Концепт показывает на одном экране сегодняшнюю программу и переход к записи.
print-fair|Open Print|Открытая печать|Identity|Айдентика|Campaign toolkit|Комплект кампании|A system for schedules, posters and exhibitor cards, designed for the organiser to update.|Система расписаний, афиш и карточек участников, которую организатор может обновлять.`,
  },
  {
    key:'terre',category:'horeca',name:'TERRE EVENING',image:terre,look:'cover',mode:'booking',
    colors:['#201714','#32231D','#FFF3E7','#DFCCBE','#EAB78B','#6C422D','#EAB78B'],
    heading:['A table for a long evening.','Столик для долгого вечера.'],
    intro:['Choose a date and a party size. The menu, kitchen hours and location are available before you request a table.','Выберите дату и количество гостей. Меню, часы кухни и адрес открыты до запроса столика.'],
    section:['Find a table','Подобрать столик'],action:['Send booking request','Отправить запрос на бронь'],
    extra:[['menu','Menu','Меню','Seasonal sample dishes. Ask the restaurant to confirm allergen and dietary information.','Примеры сезонных блюд. Состав и сведения об аллергенах уточняются в ресторане.'],['visit','Plan your visit','Как добраться','Find kitchen hours, travel details and accessibility information.','Узнайте часы кухни, как добраться и условия доступности.']],
    evidence:['Sample slots · Venue confirmation required','Демо-слоты · Требуется подтверждение ресторана'],
    alt:['Candlelit dining table in a restaurant','Стол со свечами в ресторане'],
    items:`
early|Early dinner|Ранний ужин|Terrace|Терраса|18:00 · up to 4|18:00 · до 4 гостей|An early service with a terrace option. Weather arrangements are confirmed separately.|Ранняя посадка с возможностью выбрать террасу. Условия по погоде подтверждаются отдельно.|4|18
prime|Evening table|Вечерняя посадка|Dining room|Зал|19:30 · up to 2|19:30 · до 2 гостей|A sample dining room slot for a small party.|Демонстрационный слот в зале для небольшой компании.|2|19
late|Late dinner|Поздний ужин|Dining room|Зал|21:00 · up to 6|21:00 · до 6 гостей|A later seating option with room for a group.|Поздняя посадка с местами для компании.|6|21`,
  },
  {
    key:'fieldnotes',category:'media',name:'FIELDNOTES',image:fieldnotes,look:'editorial',mode:'search',
    colors:['#F6F3EB','#FCFAF3','#222A27','#4F5B53','#3F644F','#536A62','#538267'],
    heading:['The city beyond the timetable.','Город за пределами расписания.'],
    intro:['Field reporting and practical notes on streets, late journeys and people keeping the city moving.','Репортажи и практические заметки об улицах, ночных маршрутах и людях, которые поддерживают движение города.'],
    section:['Search the archive','Поиск по архиву'],action:['Suggest a story','Предложить тему'],
    extra:[['topics','Topics','Рубрики','Start with transport, public space or everyday urban work.','Начните с транспорта, городского пространства или повседневной работы.'],['editorial','Editorial standards','Принципы редакции','Find submission, correction and source policies.','Узнайте правила подачи материалов, исправлений и работы с источниками.']],
    evidence:['Demo magazine · Genre and public sources by article','Демо-журнал · Жанры и открытые источники в статьях'],
    alt:['Night metro station seen from the platform','Ночная станция метро со стороны платформы'],
    items:`
last-train|After the last train|После последнего рейса|Transport|Транспорт|Report · 5 min|Репортаж · 5 мин|A sample story about where people decide whether to wait, transfer or walk home.|Демо-репортаж о том, где люди решают, ждать, пересаживаться или идти пешком.
street-signs|The street at eye level|Улица на уровне глаз|Public space|Городская среда|Essay · 4 min|Эссе · 4 мин|Follow a short route and note what helps people read a place after dark.|Пройдите короткий маршрут и отметьте, что помогает ориентироваться после наступления темноты.
transfer|Five minutes to transfer|Пять минут на пересадку|Transport|Транспорт|Guide · 3 min|Справка · 3 мин|An example of a practical guide breaking down the stages of a transfer.|Пример практической справки с разбором этапов пересадки.`,
  },
  {
    key:'signal',category:'events',name:'SIGNAL ASSEMBLY',image:signal,look:'poster',mode:'schedule',
    colors:['#191525','#2D233E','#FFF1EC','#E7C9DD','#FFAB83','#604376','#D9B0EF'],
    heading:['Two days. Three stages. Your route.','Два дня. Три сцены. Ваш маршрут.'],
    intro:['Find a session, see where it takes place and build a plan that fits your day.','Найдите событие, уточните площадку и соберите личную программу.'],
    section:['Build my programme','Собрать программу'],action:['Ask about tickets','Уточнить билеты'],
    extra:[['venues','Venues','Площадки','Compare entrances and the walking time between three sample venues.','Сравните входы и время перехода между тремя демонстрационными площадками.'],['access','Visitor information','Посетителям','Check tickets, venue access and how programme changes are announced.','Уточните условия билетов, доступа и публикации изменений.']],
    evidence:['Sample programme · Local timezone shown per session','Демо-программа · Часовой пояс указан в событиях'],
    alt:['Audience and lighting at a night festival','Зрители и сценический свет на вечернем фестивале'],
    items:`
echo|Architecture of Echo|Архитектура эха|Saturday|Суббота|14:00–15:00 · Pavilion|14:00–15:00 · Павильон|A guided sound walk. Sample departure at the Pavilion entrance.|Авторская звуковая прогулка. Демо-сбор у входа в павильон.|0|0|2027-06-12T14:00:00+07:00|2027-06-12T15:00:00+07:00
cities|City Frequencies|Частоты города|Saturday|Суббота|14:30–15:15 · Courtyard|14:30–15:15 · Двор|An open-air session; overlaps with Architecture of Echo.|Событие на открытом воздухе пересекается с «Архитектурой эха».|0|0|2027-06-12T14:30:00+07:00|2027-06-12T15:15:00+07:00
live-sound|How Live Sound Works|Как устроен живой звук|Sunday|Воскресенье|12:00–12:45 · Studio|12:00–12:45 · Студия|A short listening session and a demonstration at the Studio.|Короткий сеанс прослушивания и демонстрация в студии.|0|0|2027-06-13T12:00:00+07:00|2027-06-13T12:45:00+07:00`,
  },
  {
    key:'frame',category:'portfolio',name:'FRAME INDEX',image:frame,look:'gallery',mode:'select',
    colors:['#F1F0EB','#FCFAF5','#242521','#55554D','#6D513D','#574C41','#80664D'],
    heading:['Spaces, in sequence.','Пространства в последовательности.'],
    intro:['Explore the series in order, read what the photographer made, and send a shortlist to a collaborator.','Смотрите серии по порядку, узнайте роль фотографа и отправляйте подборки коллегам.'],
    section:['Select series','Выбрать серии'],action:['Discuss a shoot','Обсудить съёмку'],
    extra:[['reel','Showreel','Шоурил','Review the featured series, image order and the project credits.','Посмотрите избранные серии, последовательность кадров и авторство.'],['about','About the photographer','О фотографе','Review scope, delivery and usage permissions for a commission.','Уточните объём съёмки, передачу материалов и права использования.']],
    evidence:['Illustrative portfolio · Credits visible per project','Демо-портфолио · Авторство указано в проекте'],
    alt:['Light and shadow on a concrete facade','Свет и тень на бетонном фасаде'],
    items:`
concrete|Concrete in the Morning|Бетон и утро|Exterior|Экстерьер|Series · 01|Серия · 01|An example series showing form and material before direct sunlight reaches the facade.|Пример серии о форме и материале до появления прямого света на фасаде.
levels|Between Levels|Между уровнями|Interior|Интерьер|Series · 02|Серия · 02|Stairs and corridors shown in alternating wide and detail frames.|Лестницы и коридоры через чередование общих и детальных кадров.
closing|After Closing|После закрытия|Exhibition|Выставка|Series · 03|Серия · 03|A project format for capturing installation, layout and a space between events.|Формат проекта для съёмки инсталляций и пространства между событиями.`,
  },
  {
    key:'one-room',category:'linkinbio',name:'ONE ROOM',image:oneRoom,look:'profile',mode:'links',
    colors:['#EFE3D7','#FBEEE3','#2A222A','#574A58','#684565','#684565','#8C638B'],
    heading:['Mira. Pictures from the road.','Мира. Кадры из дороги.'],
    intro:['A photographer’s links in one place. Read the latest note, open a series or ask about working together.','Ссылки фотографа в одном месте. Откройте свежую заметку, фотосерию или напишите о сотрудничестве.'],
    section:['Start here','Начните здесь'],action:['Write to Mira','Написать Мире'],
    extra:[['media-kit','Media kit','Медиакит','Bio, image credit and themes for a feature or an invitation.','Биография, авторство снимков и темы для публикации или приглашения.'],['collaboration','Collaboration','Сотрудничество','Find the information that helps scope a photography brief.','Узнайте, какие сведения помогут обсудить фотопроект.']],
    evidence:['Illustrative creator profile · Featured links by purpose','Демо-профиль · Ссылки по задачам'],
    alt:['Photographer outdoors with a camera','Фотограф с камерой на природе'],
    items:`
diary|Latest field diary|Свежий полевой дневник|Read|Читать|4 min|4 мин|A note about taking a short route without packing too much gear.|Заметка о коротком маршруте без лишней техники.
far-light|The far light|Дальний свет|Watch|Смотреть|Photo series|Фотосерия|Open a visual field note about waiting for light rather than rushing through a location.|Визуальная заметка о том, как дождаться света на маршруте.
press|Contact for press|Контакт для прессы|Work together|Сотрудничать|Brief & contact|Бриф и контакт|A profile and starting points for commissions and interviews.|Профиль и варианты для обсуждения заказов и интервью.`,
  },
  {
    key:'aura',category:'medical',name:'AURA CARE',image:aura,look:'clinic',mode:'booking',
    colors:['#E8F2EE','#F7FCFA','#253332','#4B6662','#215B58','#3D776F','#48897C'],
    heading:['A visit with clear next steps.','Визит с понятным следующим шагом.'],
    intro:['Choose a visit type and review a sample duration and cost before requesting a callback.','Выберите формат визита, проверьте пример длительности и цены и запросите звонок.'],
    section:['Plan a callback','Запросить звонок'],action:['Open callback form','Открыть форму звонка'],
    extra:[['doctors','Doctors','Врачи','Use verified professional profiles, specialties and languages.','Разместите проверяемую квалификацию, специализации и языки врачей.'],['locations','Locations & access','Филиалы и доступность','Clarify access, hours and how to arrive before the appointment.','Уточните вход, часы работы и маршрут до визита.']],
    evidence:['Demo profile · Price and visit duration before booking','Демо-профиль · Цена и длительность до записи'],
    alt:['Dental professional with a model for patient education','Специалист с демонстрационной моделью зубов'],
    items:`
first-visit|Initial consultation|Первичная консультация|Visit|Приём|30 min · from 2,500 ₽|30 мин · от 2 500 ₽|Ask reception to confirm what is included before a real visit.|Перед реальным визитом уточните в регистратуре состав приёма.
follow-up|Follow-up visit|Повторный приём|Visit|Приём|20 min · from 1,900 ₽|20 мин · от 1 900 ₽|An enquiry option for people who already visited the clinic.|Вариант обращения для тех, кто уже был в клинике.
lab-visit|Laboratory visit|Лабораторный визит|Diagnostics|Диагностика|Price on request|Цена по запросу|Use the clinic’s official channel for records and sensitive details.|Для документов и чувствительных сведений используйте официальный канал клиники.`,
  },
  {
    key:'orbit',category:'landing',name:'ORBIT ONE',image:orbit,look:'launch',mode:'config',
    colors:['#171817','#282622','#FFF3EA','#E0CFC0','#FF9E5E','#774D38','#FF9E5E'],
    heading:['Pack for the shot.','Соберите комплект под кадр.'],
    intro:['Choose how you shoot and see which combination fits your trip before the launch.','Выберите сценарий съёмки и сравните комплекты до старта продаж.'],
    section:['Find my kit','Подобрать комплект'],action:['Notify me about this kit','Сообщить о запуске комплекта'],
    extra:[['compatibility','Compatibility','Совместимость','Check example mounts, dimensions and which pieces come with each kit.','Проверьте крепление, размеры и состав комплектов.'],['launch','Launch details','Условия запуска','See launch status and when pricing will be confirmed.','Узнайте статус запуска и когда подтвердят цену.']],
    evidence:['Example weights and prices · Specifications by kit','Демо-вес и цены · Характеристики по комплектам'],
    alt:['Camera lens against a dark studio backdrop','Объектив камеры на тёмном студийном фоне'],
    items:`
one|Orbit One|Orbit One|Travel light|Налегке|285 g · 8,900 ₽|285 г · 8 900 ₽|Compact module and protective case for short shoots.|Компактный модуль и защитный чехол для коротких съёмок.|8900|285
field|Orbit Field|Orbit Field|Reportage|Репортаж|410 g · 12,900 ₽|410 г · 12 900 ₽|Module, mount and additional storage for everyday fieldwork.|Модуль, крепление и отсек для повседневной полевой работы.|12900|410
travel|Orbit Travel|Orbit Travel|Long trips|Долгие поездки|530 g · 16,900 ₽|530 г · 16 900 ₽|An extended kit with room for additional equipment. Check the mounting details.|Расширенный комплект с местом для дополнительного оборудования. Проверьте крепление.|16900|530`,
  },
  {
    key:'method',category:'education',name:'METHOD SCHOOL',image:method,look:'syllabus',mode:'course',
    colors:['#F4F5FC','#E3E5FF','#25243B','#55516D','#4736C8','#6B59AF','#7C6DD8'],
    heading:['Learn it by making it.','Научитесь на своём проекте.'],
    intro:['Open a sample lesson, try an exercise and see what a completed project can look like.','Откройте пробный урок, выполните упражнение и посмотрите пример итогового проекта.'],
    section:['Try the syllabus','Посмотреть программу'],action:['Ask about the next cohort','Уточнить следующий поток'],
    extra:[['projects','Student work','Работы участников','Use licensed or consented examples to illustrate the expected outcomes.','Покажите работы с разрешением авторов и объясните, какой результат можно получить.'],['cohorts','Dates & price','Даты и оплата','Show upcoming dates, weekly workload and one-time or recurring payment terms.','Покажите даты, нагрузку и условия разовой оплаты или подписки.']],
    evidence:['Demo curriculum · Two to three hours per unit','Демо-программа · Два–три часа на модуль'],
    alt:['Open sketchbook and watercolours outdoors','Открытый скетчбук с акварелью на улице'],
    items:`
hypothesis|Find the problem|Найти проблему|Free lesson|Открытый урок|25 min · worksheet|25 мин · задание|Write one audience problem, one assumption, and one observable success criterion. Check whether another person could evaluate the criterion independently.|Запишите одну проблему аудитории, одно предположение и один наблюдаемый критерий. Проверьте, сможет ли другой человек оценить его самостоятельно.
prototype|Build a prototype|Собрать прототип|Practice|Практика|35 min · exercise|35 мин · упражнение|Sketch the shortest flow that tests the assumption. Mark the action and the expected result.|Нарисуйте кратчайший сценарий для проверки гипотезы. Отметьте действие и ожидаемый результат.
test|Run a test|Провести тест|Practice|Практика|30 min · project|30 мин · проект|Record what participants did, separate observations from interpretations and choose the next change.|Запишите действия участников, отделите наблюдения от интерпретаций и выберите следующую правку.`,
  },
];

export function rows(brief) {
  return brief.items.trim().split('\n').map(row=>{
    const [id,en,ru,groupEn,groupRu,detailEn,detailRu,bodyEn,bodyRu,amount='0',value='0',start='',end='']=row.split('|');
    return {id,title:[en,ru],group:[groupEn,groupRu],detail:[detailEn,detailRu],body:[bodyEn,bodyRu],amount:Number(amount),value:Number(value),start,end};
  });
}
