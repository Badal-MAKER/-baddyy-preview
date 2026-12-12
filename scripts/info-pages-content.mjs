/**
 * Texts of the public info pages (EN + RU). Facts here must stay true to the app:
 * no accounts, no analytics/ads/trackers, projects only on the device, AI only on a server the user chooses,
 * purchases through App Store / Google Play (RevenueCat), Windows licence keys checked offline.
 * Prices and plan features mirror src/billing/plans.ts.
 */
export const UPDATED = { en: '5 December 2026', ru: '5 декабря 2026 года', iso: '2026-12-05' };

const contactLine = (c, lang) => {
  const soon = lang === 'ru' ? 'появится здесь в ближайшее время' : 'will be published here soon';
  return {
    email: c.email ? `<a href="mailto:${c.email}">${c.email}</a>` : `<span class="soon">${soon}</span>`,
    phone: c.phone ? `<a href="tel:${c.phone.replace(/[^+\d]/g, '')}">${c.phone}</a>` : `<span class="soon">${soon}</span>`,
    instagram: c.instagram ? `<a href="${c.instagram}" rel="me noopener" target="_blank">Instagram</a>` : `<span class="soon">${soon}</span>`,
  };
};

/** @returns {Record<string, {nav:string,title:string,description:string,h1:string,lead:string,sections:{id?:string,h2:string,html:string}[],faq?:[string,string][],type?:string}>} */
export function pages(lang, c) {
  const ru = lang === 'ru';
  const k = contactLine(c, lang);
  const office = c.office[ru ? 'ru' : 'en'];
  const contactRef = ru ? '<a href="../contact/">страницу «Контакты»</a>' : '<a href="../contact/">our Contact page</a>';
  const updated = (ru ? 'Последнее обновление: ' : 'Last updated: ') + UPDATED[ru ? 'ru' : 'en'];

  if (ru) return {
    about: {
      nav: 'О нас', type: 'AboutPage',
      title: 'О компании Baddy site builder — конструктор сайтов из Джакарты',
      description: 'Baddy site builder — молодая студия с командой опытных дизайнеров, разработчиков и SEO-специалистов. Конструктор сайтов, который работает на вашем устройстве.',
      h1: 'Мы делаем сайты доступными каждому — без компромиссов в качестве',
      lead: 'Baddy site builder — конструктор сайтов, который работает прямо на вашем устройстве. Нам один год, а за продуктом стоит команда опытных дизайнеров, разработчиков и SEO-специалистов.',
      sections: [
        { h2: 'Кто мы', html: `<p>Мы запустились в 2025 году. Головной офис находится в Джакарте (${office}), а работаем мы для людей и компаний по всему миру. Мы молоды как компания, но не как команда: каждый шаблон, каждая проверка и каждый экспорт сделаны людьми, которые много лет создают сайты, интернет-магазины и цифровые продукты.</p>` },
        { h2: 'Зачем мы создали Baddy site builder', html: `<p>Большинство конструкторов держат сайт «у себя»: уйти можно только с потерей дизайна, а данные пользователей проходят через чужие серверы. Мы сделали иначе. В Baddy site builder вы собираете сайт из профессиональных шаблонов, проверяете его по правилам Google и получаете чистый код — HTML, PHP или Next.js. Этот код ваш: его можно разместить на любом хостинге и дорабатывать без нас.</p>` },
        { h2: 'Наши принципы', html: `<ul>
<li><strong>Ваш сайт — ваша собственность.</strong> Экспорт в открытый код без привязки к нашей платформе.</li>
<li><strong>Конфиденциальность по умолчанию.</strong> Без регистрации, аналитики, рекламы и трекеров. Проекты хранятся на вашем устройстве.</li>
<li><strong>Качество, которое можно проверить.</strong> Встроенный аудит по правилам Google: заголовки, описания, alt-тексты, контраст, ссылки.</li>
<li><strong>ИИ под вашим контролем.</strong> Помощник работает на модели, которую вы запускаете сами, например в Ollama или LM Studio.</li>
<li><strong>Честные тарифы.</strong> Бесплатный план без ограничения по времени, подписки Pro и Studio.</li>
</ul>` },
        { h2: 'Baddy site builder в цифрах', html: `<ul class="facts">
<li><strong>260+</strong> готовых шаблонов</li>
<li><strong>13</strong> ниш — от интернет-магазина до портфолио</li>
<li><strong>3</strong> формата экспорта: HTML, PHP/SQLite, Next.js</li>
<li><strong>4</strong> платформы: веб, Windows, iOS, Android</li>
</ul>` },
        { h2: 'Присоединяйтесь', html: `<p>Мы только начинаем и внимательно слушаем первых пользователей. Напишите нам через ${contactRef} или в Instagram — каждое предложение читает команда продукта.</p>` },
      ],
    },
    features: {
      nav: 'Возможности', type: 'WebPage',
      title: 'Возможности Baddy site builder: шаблоны, ИИ, SEO, экспорт',
      description: 'Шаблоны для 13 ниш, визуальный редактор, ИИ на вашем компьютере, SEO-проверка по правилам Google, экспорт в HTML, PHP и Next.js, публикация на свой домен.',
      h1: 'Всё, чтобы создать сайт и запустить его на своём домене',
      lead: 'Baddy site builder объединяет профессиональные шаблоны, удобный редактор, проверку качества и экспорт в чистый код. Сайт получается быстрым, понятным поисковикам и полностью вашим.',
      sections: [
        { id: 'templates', h2: 'Более 260 шаблонов для 13 ниш', html: '<p>Интернет-магазин, B2B, SaaS, агентство, ресторан, клиника, недвижимость, образование, мероприятия, портфолио, медиа, лендинг и мультиссылка. Каждый шаблон можно посмотреть в живом демо до создания проекта.</p>' },
        { id: 'editor', h2: 'Редактор для новичков и профессионалов', html: '<p>«Простой старт» помогает быстро заменить тексты, фото и контакты, выбрать тему, порядок и видимость секций, не рискуя сломать вёрстку. «Гибкая настройка» (бесплатно на любом тарифе) добавляет страницы и секции, раскладки, отступы, цвета сайта, скрытие секций на телефоне, атрибуты и JSON. Изменения сохраняются автоматически, а снимки проекта помогают вернуться к прошлой версии.</p>' },
        { id: 'ai', h2: 'ИИ-помощник на вашем компьютере', html: '<p>Помощник пишет тексты секций, SEO-метатеги и alt-описания, а на Pro и Studio — создаёт сайт по описанию и переводит его. Он работает с моделью, которую вы запускаете сами (Ollama, LM Studio). Тексты не уходят на наши серверы: у нас их просто нет.</p>' },
        { id: 'qa', h2: 'SEO-проверка по правилам Google', html: '<p>Встроенный аудит находит пропущенные title и описания, alt-тексты, ошибки в структуре заголовков, битые ссылки, низкий контраст и тяжёлые изображения. На Pro и Studio Auto-Fix исправляет найденное и проверяет сайт повторно. То, что требует вашего решения, например домен или контакты, остаётся в отчёте.</p>' },
        { id: 'export', h2: 'Экспорт в чистый код', html: '<ul><li><strong>HTML5 + Tailwind CSS + JS</strong> — на любом тарифе, включая бесплатный.</li><li><strong>HTML + PHP/SQLite</strong> — для обычного хостинга с формами и данными (Pro).</li><li><strong>Next.js (App Router + TypeScript)</strong> — для команд разработки (Studio).</li></ul><p>Всё упаковывается в ZIP с инструкцией по загрузке. <a href="../../example-prism.html">Посмотрите пример готового архива</a>.</p>' },
        { id: 'publish', h2: 'Публикация и свой домен', html: '<p>Мастер публикации подсказывает, как загрузить сайт на хостинг, и проверяет DNS-записи вашего домена. Сайт работает на вашем хостинге без нашего участия.</p>' },
        { id: 'admin', h2: 'Админка для бизнеса и клиентов', html: '<p>На Studio к сайту добавляется панель /admin: контент, каталог и новости, SEO, заявки и бэкапы. White-label позволяет передать админку клиенту под его брендом.</p>' },
        { id: 'privacy', h2: 'Конфиденциальность без компромиссов', html: '<p>Без регистрации, аналитики, рекламы и трекеров. Проекты, резервные копии и настройки хранятся только на вашем устройстве. <a href="../privacy/">Подробнее в политике конфиденциальности</a>.</p>' },
        { id: 'platforms', h2: 'Веб, Windows, iOS и Android', html: '<p>Начните в браузере и продолжайте в приложении для компьютера или телефона. Без интернета редактор тоже работает: сеть нужна только для функций, которые вы запускаете сами.</p>' },
      ],
    },
    pricing: {
      nav: 'Тарифы', type: 'WebPage',
      title: 'Тарифы Baddy site builder: бесплатно, Pro, Studio',
      description: 'Бесплатный план без ограничения по времени, подписки Pro и Studio. Сравните возможности и цены Baddy site builder.',
      h1: 'Тарифы: начните бесплатно, растите вместе с проектом',
      lead: 'Бесплатный план — без ограничения по времени и без банковской карты. Когда понадобятся PHP, Next.js, Auto-Fix или админка, выберите Pro или Studio.',
      sections: [
        { h2: 'Сравнение планов', html: `<div class="plans">
<section><h3>Бесплатный</h3><p class="price">$0</p><ul><li>2 сайта, любое число языков</li><li>Оба режима редактирования: «Простой старт» и «Гибкая настройка»</li><li>Экспорт HTML5 + Tailwind CSS + JS</li><li>ИИ на вашей модели: тексты, SEO-метатеги, alt</li><li>Полный QA-аудит по правилам Google</li><li>Мастер публикации и домена, ZIP</li></ul></section>
<section><h3>Pro</h3><p class="price">$180 / год (≈ $15/мес)<br><small>или $19 помесячно</small></p><ul><li>7 сайтов, любое число языков</li><li>Всё из бесплатного плана</li><li>Экспорт HTML + PHP/SQLite с /admin</li><li>Сайт по описанию и перевод с ИИ</li><li>Auto-Fix с повторной проверкой</li><li>Без пометки «Built with Baddy site builder»</li></ul></section>
<section><h3>Studio</h3><p class="price">$348 / год (≈ $29/мес)<br><small>или $39 помесячно</small></p><ul><li>Без ограничения проектов и языков</li><li>Всё из Pro</li><li>Экспорт проекта Next.js</li><li>Админка /admin</li><li>White-label админки для клиентов</li></ul></section>
</div><p class="note">Цены указаны в долларах США для ориентира. App Store и Google Play показывают итоговую цену в вашей валюте с учётом налогов.</p>` },
        { h2: 'Как работает оплата', html: '<ul><li>На iOS и Android покупка оформляется через App Store или Google Play.</li><li>Подписка продлевается автоматически, пока вы её не отмените. Отменить можно в любой момент в настройках магазина не позднее чем за 24 часа до конца периода. Доступ сохраняется до конца оплаченного периода.</li><li>Возвраты рассматривают Apple и Google по своим правилам.</li><li>Для Windows используется лицензионный ключ — он проверяется без интернета.</li></ul>' },
        { h2: 'Что остаётся у вас при отмене', html: '<p>Все проекты и уже экспортированные сайты. Код принадлежит вам и продолжает работать на вашем хостинге в любом случае.</p>' },
      ],
    },
    help: {
      nav: 'Справка', type: 'FAQPage',
      title: 'Справочный центр Baddy site builder: как создать и опубликовать сайт',
      description: 'Пошаговые инструкции: выбор шаблона, редактирование, SEO-проверка, экспорт ZIP и публикация на хостинге. Ответы на частые вопросы о тарифах и покупках.',
      h1: 'Справочный центр',
      lead: 'Короткие инструкции, которые помогут пройти путь от шаблона до опубликованного сайта, и ответы на частые вопросы.',
      sections: [
        { id: 'start', h2: 'Как создать сайт: пошагово', html: '<ol><li>Откройте каталог и выберите шаблон своей ниши. Посмотрите демо, чтобы оценить все страницы.</li><li>Нажмите «В редактор» и выберите «Простой старт» или «Гибкую настройку».</li><li>Замените тексты, фото, цены и контакты на свои. Демо-данные в шаблонах служат примером.</li><li>Запустите проверку качества и исправьте найденное.</li><li>Экспортируйте сайт в ZIP.</li></ol>' },
        { id: 'publish', h2: 'Как опубликовать сайт', html: '<ol><li>Распакуйте ZIP и прочитайте README внутри архива.</li><li>Загрузите файлы сайта на хостинг. Для HTML подойдёт любой статический хостинг, для PHP-версии — хостинг с PHP.</li><li>В мастере домена проверьте DNS-записи и подключите свой домен.</li><li>Откройте сайт и добавьте его в Google Search Console.</li></ol>' },
        { id: 'seo', h2: 'SEO-чеклист перед запуском', html: '<ul><li>У каждой страницы уникальные title и meta description.</li><li>Один заголовок H1 на странице, логичная структура H2–H3.</li><li>Alt-описания у содержательных изображений.</li><li>Нет битых ссылок, контраст текста достаточный.</li><li>Указаны реальные контакты, а правовые страницы заполнены.</li><li>Изображения сжаты, страница быстро открывается на телефоне.</li></ul>' },
        { id: 'purchases', h2: 'Покупки и восстановление', html: '<p>Если вы купили подписку или Lifetime на другом устройстве с тем же аккаунтом App Store или Google Play, откройте «Тарифы» и нажмите «Восстановить покупки». Ключ Windows вводится в разделе «Ключ». Отменить подписку можно в настройках магазина.</p>' },
      ],
      faq: [
        ['Нужна ли регистрация?', 'Нет. Baddy site builder работает без аккаунта: проекты хранятся на вашем устройстве.'],
        ['Сколько стоит Baddy site builder?', 'Начать можно бесплатно и без ограничения по времени. Платные планы Pro и Studio открывают дополнительные форматы экспорта, Auto-Fix и админку.'],
        ['Кому принадлежит сайт?', 'Вам. Вы получаете исходный код в ZIP и можете разместить его на любом хостинге без нас.'],
        ['Где хранятся мои проекты?', 'Только на вашем устройстве — в браузере или в папке приложения. Мы их не получаем, поэтому храните резервные копии важных проектов.'],
        ['Как работает ИИ-помощник?', 'Он обращается к модели, которую вы запускаете сами, например в Ollama или LM Studio. Если вы укажете сервер не на своём компьютере, приложение сначала спросит разрешение.'],
        ['Подходят ли сайты для Google?', 'Шаблоны размечены по современным правилам, а встроенный аудит проверяет title, описания, заголовки, alt-тексты, ссылки и контраст перед публикацией.'],
        ['Можно ли делать сайты для клиентов?', 'Да. На Studio доступны админка и white-label, а экспорт Next.js подойдёт командам разработки.'],
        ['Работает ли Baddy site builder без интернета?', 'Да. Сеть нужна только для функций, которые вы запускаете сами: покупки, проверка домена или удалённый ИИ-сервер.'],
      ],
    },
    contact: {
      nav: 'Контакты', type: 'ContactPage',
      title: 'Контакты Baddy site builder — головной офис в Джакарте',
      description: 'Свяжитесь с командой Baddy site builder: вопросы о продукте, тарифах, сотрудничестве и конфиденциальности. Головной офис — Джакарта, Индонезия.',
      h1: 'Свяжитесь с нами',
      lead: 'Мы читаем каждое сообщение: вопросы о продукте и тарифах, идеи, сотрудничество и запросы о конфиденциальности.',
      sections: [
        { h2: 'Головной офис', html: `<p>${office}</p>` },
        { h2: 'Почта и телефон', html: `<dl><dt>Электронная почта</dt><dd>${k.email}</dd><dt>Телефон</dt><dd>${k.phone}</dd></dl>` },
        { id: 'social', h2: 'Соцсети', html: `<p>Новости, новые шаблоны и примеры сайтов — в нашем Instagram: ${k.instagram}.</p>` },
        { h2: 'Чтобы мы помогли быстрее', html: '<ul><li>Укажите платформу: веб, Windows, iOS или Android.</li><li>Опишите шаги, которые привели к проблеме, и приложите скриншот.</li><li>По вопросам покупок укажите магазин и дату покупки. Платёжные данные присылать не нужно.</li></ul>' },
      ],
    },
    privacy: {
      nav: 'Конфиденциальность', type: 'WebPage',
      title: 'Политика конфиденциальности Baddy site builder',
      description: 'Как Baddy site builder обращается с данными: без аккаунтов, аналитики и рекламы; проекты хранятся на вашем устройстве. Покупки, ИИ, хранение и ваши права.',
      h1: 'Политика конфиденциальности',
      lead: `${updated}. Коротко: у Baddy site builder нет аккаунтов, аналитики, рекламы и трекеров. Ваши проекты остаются на вашем устройстве.`,
      sections: [
        { h2: '1. Кто мы', html: `<p>Команда Baddy site builder (далее — «мы») разрабатывает приложение Baddy site builder для веба, Windows, iOS и Android. Головной офис: ${office}. Политика действует для этого сайта и приложений Baddy site builder.</p>` },
        { h2: '2. Какие данные мы не собираем', html: '<p>Мы не требуем регистрации, не используем аналитику, рекламу, трекеры и отчёты об ошибках, которые отправляются нам. У нас нет серверов, на которые попадают ваши проекты, тексты или изображения.</p>' },
        { h2: '3. Данные на вашем устройстве', html: '<ul><li>Проекты, резервные копии и настройки хранятся только на вашем устройстве: в хранилище браузера (IndexedDB, localStorage) или в папке приложения.</li><li>Экспортированные ZIP-архивы сохраняются туда, куда укажете вы.</li><li>Мы не можем просмотреть или удалить эти данные удалённо, потому что не получаем их.</li></ul>' },
        { h2: '4. Сетевые обращения — только по вашему действию', html: '<ul><li><strong>ИИ-помощник</strong> отправляет задание и тексты сайта только на сервер, адрес которого вы указали (по умолчанию — ваш компьютер). Перед отправкой на внешний сервер приложение просит разрешение.</li><li><strong>Покупки на iOS и Android</strong> обрабатывают Apple или Google, а статус подписки — платёжный сервис RevenueCat (история покупок и анонимный идентификатор). Эти данные не связываются с вашей личностью и не продаются.</li><li><strong>Мастер домена</strong> выполняет DNS-запросы через Cloudflare DNS-over-HTTPS и проверяет доступность домена, который вы ввели.</li><li><strong>Ключи Windows</strong> проверяются на компьютере без интернета.</li></ul>' },
        { h2: '5. Хостинг этого сайта', html: '<p>Сайт размещён на GitHub Pages (GitHub, Inc.). Как любой веб-сервер, GitHub может обрабатывать технические журналы, включая IP-адрес, для работы и защиты сервиса согласно своей политике конфиденциальности. Страницы-примеры экспорта загружают шрифты Google Fonts, поэтому ваш браузер передаёт Google IP-адрес при их открытии.</p>' },
        { h2: '6. Правовые основания', html: '<p>Мы обрабатываем минимальные данные о покупках, чтобы исполнить договор и открыть оплаченные функции, а сетевые функции запускаются с вашего согласия. Мы соблюдаем закон Индонезии о защите персональных данных (UU PDP № 27/2022), а для пользователей из ЕС — GDPR в применимой части.</p>' },
        { h2: '7. Хранение и удаление', html: '<p>Данные на устройстве хранятся, пока вы не удалите проект («Проекты → Удалить»), не очистите данные сайта в браузере или не удалите приложение. Записи о покупках хранят Apple и Google по своим правилам. RevenueCat хранит анонимный статус покупки, пока это нужно для подписки и выполнения требований закона; чтобы запросить удаление, свяжитесь с нами.</p>' },
        { h2: '8. Ваши права', html: `<p>Вы можете запросить информацию об обработке данных, их исправление или удаление, ограничить обработку и отозвать согласие. Отказаться от обработки покупок можно, отменив подписку в настройках магазина. Если вы считаете, что ваши права нарушены, вы вправе обратиться в надзорный орган своей страны. Запросы направляйте через ${contactRef}.</p>` },
        { h2: '9. Продажа данных и дети', html: '<p>Мы не продаём и не передаём персональные данные для рекламы. Сервис не предназначен для детей и не собирает их данные.</p>' },
        { h2: '10. Изменения', html: '<p>Если мы изменим политику, обновлённая версия появится на этой странице с новой датой. О существенных изменениях мы сообщим в приложении.</p>' },
        { h2: '11. Контакты', html: `<p>Вопросы о конфиденциальности направляйте через ${contactRef}. Электронная почта: ${k.email}.</p>` },
      ],
    },
    terms: {
      nav: 'Условия использования', type: 'WebPage',
      title: 'Условия использования Baddy site builder',
      description: 'Условия использования Baddy site builder: тарифы и подписки, права на сайты и шаблоны, допустимое использование, ИИ, ответственность и применимое право.',
      h1: 'Условия использования',
      lead: `${updated}. Используя сайт или приложение Baddy site builder, вы соглашаетесь с этими условиями.`,
      sections: [
        { h2: '1. Сервис', html: '<p>Baddy site builder позволяет создавать, проверять и экспортировать сайты на вашем устройстве. Сервис доступен в браузере и в приложениях для Windows, iOS и Android.</p>' },
        { h2: '2. Ваши сайты и код', html: '<p>Проекты и экспортированные файлы принадлежат вам. Вы можете использовать экспортированный код для своих сайтов и сайтов ваших клиентов. Запрещено распространять шаблоны Baddy site builder как самостоятельный продукт, например как набор шаблонов или тему для продажи.</p>' },
        { h2: '3. Демо-материалы', html: '<p>Тексты, цены, отзывы, имена и изображения в шаблонах служат примером. Перед публикацией замените их своими материалами или материалами, на которые у вас есть права, и укажите достоверную информацию о своём бизнесе.</p>' },
        { h2: '4. Допустимое использование', html: '<p>Нельзя создавать с помощью Baddy site builder сайты, которые нарушают закон или права других людей: фишинг и мошенничество, вредоносный код, выдачу себя за другую компанию или человека, незаконный контент, нарушение авторских прав и товарных знаков, спам. Мы можем отказать в поддержке и лицензии при нарушении этих правил.</p>' },
        { h2: '5. Тарифы и подписки', html: '<ul><li>Бесплатный план — без оплаты и без ограничения по времени.</li><li>Pro и Studio — подписки на месяц или год с автоматическим продлением.</li><li>Lifetime — разовая покупка без продления: функции Studio для одного пользователя и обновления версий 1.x.</li><li>Оплата списывается с аккаунта App Store или Google Play при подтверждении покупки. Подписка продлевается, если не отменить её не позднее чем за 24 часа до конца периода. Доступ сохраняется до конца оплаченного периода.</li><li>Возвраты рассматривают Apple и Google по своим правилам.</li></ul>' },
        { h2: '6. Ключи Windows', html: '<p>Ключ активирует приложение для Windows без интернета. Ключ персональный: его может использовать один человек на своих устройствах. Срок действия ключа подписки указан в самом ключе.</p>' },
        { h2: '7. ИИ-помощник', html: '<p>Помощник работает только с ИИ-сервером, который запускаете или выбираете вы. Мы не предоставляем модель и не видим её ответы. Проверяйте сгенерированные тексты перед публикацией.</p>' },
        { h2: '8. Ваша ответственность', html: '<p>Вы отвечаете за сайты, которые создаёте и публикуете: тексты, изображения, правовые страницы, соблюдение законов о данных, cookie и защите прав потребителей в вашей стране.</p>' },
        { h2: '9. Интеллектуальная собственность', html: '<p>Приложение, бренд Baddy site builder, дизайн интерфейса и шаблоны принадлежат нам или нашим лицензиарам. Сторонние компоненты с открытым кодом распространяются по своим лицензиям, список есть в приложении.</p>' },
        { h2: '10. Отказ от гарантий и ограничение ответственности', html: '<p>Сервис предоставляется «как есть». В пределах, разрешённых законом, мы не отвечаем за косвенные убытки и потерю данных. Делайте резервные копии важных проектов; приложение создаёт автоматические снимки. Ничто в этих условиях не ограничивает ваши права потребителя, которые нельзя ограничить по закону.</p>' },
        { h2: '11. Применимое право', html: '<p>Условия регулируются законодательством Республики Индонезия. Это не лишает вас защиты, которую предоставляет обязательное право страны вашего проживания.</p>' },
        { h2: '12. Изменения и контакты', html: `<p>Мы можем обновлять условия; новая версия появится на этой странице с датой. Вопросы направляйте через ${contactRef}.</p>` },
      ],
    },
    cookies: {
      nav: 'Cookie и хранение', type: 'WebPage',
      title: 'Политика cookie и хранения данных Baddy site builder',
      description: 'Baddy site builder не использует рекламные и аналитические cookie. Какие данные сохраняются в браузере для работы редактора и как их удалить.',
      h1: 'Cookie и хранение данных',
      lead: `${updated}. Мы не используем рекламные, аналитические и сторонние отслеживающие cookie.`,
      sections: [
        { h2: 'Что мы храним в вашем браузере', html: `<p>Чтобы редактор работал без аккаунта и без интернета, Baddy site builder сохраняет данные в хранилище вашего браузера. Эти данные не передаются нам.</p>
<table><thead><tr><th>Что</th><th>Где</th><th>Зачем</th><th>Срок</th></tr></thead><tbody>
<tr><td>Проекты и резервные копии</td><td>IndexedDB</td><td>Сохранять ваши сайты</td><td>Пока вы их не удалите</td></tr>
<tr><td>Язык и настройки</td><td>localStorage</td><td>Помнить ваш выбор</td><td>Пока вы их не удалите</td></tr>
<tr><td>Режим редактора</td><td>localStorage</td><td>Открывать проект в выбранном режиме</td><td>Пока вы их не удалите</td></tr>
<tr><td>Отметка об этом уведомлении</td><td>localStorage</td><td>Не показывать уведомление повторно</td><td>Пока вы её не удалите</td></tr>
</tbody></table>` },
        { h2: 'Нужно ли согласие', html: '<p>Это хранение строго необходимо для работы функций, которые вы сами запускаете, поэтому согласие на него не требуется. Мы просто сообщаем о нём один раз при первом посещении.</p>' },
        { h2: 'Сторонние сервисы', html: '<p>Хостинг GitHub Pages может устанавливать технические параметры для защиты сервиса. Страницы-примеры экспорта загружают шрифты Google Fonts. Сайты, созданные в Baddy site builder, не содержат наших трекеров. Если вы добавите на свой сайт аналитику или рекламу, вам понадобится собственный баннер согласия.</p>' },
        { h2: 'Как удалить данные', html: '<p>Удалите проект в разделе «Проекты» или очистите данные сайта в настройках браузера. Внимание: очистка удалит проекты безвозвратно. Сначала сохраните резервную копию или экспортируйте сайт.</p>' },
      ],
    },
    accessibility: {
      nav: 'Доступность', type: 'WebPage',
      title: 'Заявление о доступности Baddy site builder',
      description: 'Как мы делаем Baddy site builder и создаваемые в нём сайты доступными: ориентир WCAG 2.2 AA, клавиатура, контраст, альтернативные тексты. Сообщите нам о барьерах.',
      h1: 'Заявление о доступности',
      lead: `${updated}. Мы хотим, чтобы Baddy site builder и сайты, созданные в нём, были удобны каждому, в том числе людям с ограниченными возможностями.`,
      sections: [
        { h2: 'Наш ориентир', html: '<p>Мы ориентируемся на рекомендации WCAG 2.2 уровня AA. Сайт и приложение соответствуют им частично: мы постоянно проверяем и улучшаем интерфейс.</p>' },
        { h2: 'Что уже сделано', html: '<ul><li>Управление с клавиатуры и заметный фокус.</li><li>Контраст текста по требованиям AA на главной и в подвале.</li><li>Смысловая разметка: заголовки, ориентиры, подписи к кнопкам.</li><li>Учёт настройки «уменьшить движение».</li><li>QA-аудит проверяет alt-тексты, контраст и структуру заголовков в ваших сайтах.</li></ul>' },
        { h2: 'Известные ограничения', html: '<p>В некоторых демо-шаблонах встречаются изображения без заданных размеров и ссылки с недостаточным контрастом. Аудит перед экспортом показывает эти места, чтобы вы могли их исправить.</p>' },
        { h2: 'Обратная связь', html: `<p>Если вы столкнулись с барьером, напишите нам через ${contactRef}. Укажите страницу, устройство и вспомогательную технологию — мы постараемся решить проблему как можно скорее.</p>` },
      ],
    },
    'report-abuse': {
      nav: 'Сообщить о нарушении', type: 'WebPage',
      title: 'Сообщить о нарушении — Baddy site builder',
      description: 'Как сообщить о фишинге, мошенничестве, нарушении авторских прав или другом злоупотреблении в Baddy site builder или на сайте, созданном в нём.',
      h1: 'Сообщить о нарушении',
      lead: 'Мы не допускаем использования Baddy site builder для мошенничества, фишинга, вредоносного кода и нарушения чужих прав.',
      sections: [
        { h2: 'Сайт, созданный в Baddy site builder', html: '<p>Сайты, созданные в Baddy site builder, размещают их владельцы на своём хостинге. Мы не храним эти сайты и не можем удалить их сами. Чтобы быстро прекратить нарушение, обратитесь к хостинг-провайдеру или регистратору домена такого сайта. Нам тоже можно написать: при нарушении наших условий мы откажем владельцу в поддержке и лицензии.</p>' },
        { h2: 'Наш сайт и шаблоны', html: '<p>Если вы считаете, что материалы на этом сайте или в шаблонах нарушают ваши права, сообщите нам — мы проверим обращение и при необходимости удалим или заменим материал.</p>' },
        { h2: 'Что указать в обращении', html: `<ul><li>Адрес страницы или название шаблона.</li><li>Описание нарушения и, если это вопрос авторских прав, сведения о правообладателе.</li><li>Ваши контактные данные для ответа.</li></ul><p>Отправить обращение: ${contactRef}, электронная почта ${k.email}.</p>` },
      ],
    },
  };

  return {
    about: {
      nav: 'About us', type: 'AboutPage',
      title: 'About Baddy site builder — the website builder from Jakarta',
      description: 'Baddy site builder is a young company with a team of seasoned designers, engineers and SEO specialists, building a website builder that runs on your device.',
      h1: 'We make great websites possible for everyone — with no compromise on quality',
      lead: 'Baddy site builder is a website builder that runs right on your device. We are a year old, and the product is made by a team of seasoned designers, engineers and SEO specialists.',
      sections: [
        { h2: 'Who we are', html: `<p>We launched in 2025. Our head office is in Jakarta (${office}), and we build for people and companies all over the world. We are young as a company, not as a team: every template, check and export is made by people who have spent years building websites, online stores and digital products.</p>` },
        { h2: 'Why we built Baddy site builder', html: '<p>Most website builders keep your site on their platform: leaving means losing your design, and your visitors\' data passes through someone else\'s servers. We took a different path. With Baddy site builder you build from professional templates, check your site by Google\'s rules and get clean code — HTML, PHP or Next.js. The code is yours: host it anywhere and keep developing it without us.</p>' },
        { h2: 'What we stand for', html: `<ul>
<li><strong>Your website is your property.</strong> Export to open code with no platform lock-in.</li>
<li><strong>Privacy by default.</strong> No sign-up, analytics, ads or trackers. Projects stay on your device.</li>
<li><strong>Quality you can verify.</strong> A built-in audit by Google's rules: titles, descriptions, alt text, contrast and links.</li>
<li><strong>AI under your control.</strong> The assistant runs on a model you run yourself, for example in Ollama or LM Studio.</li>
<li><strong>Fair pricing.</strong> A free plan with no time limit and Pro and Studio subscriptions.</li>
</ul>` },
        { h2: 'Baddy site builder in numbers', html: `<ul class="facts">
<li><strong>260+</strong> ready-made templates</li>
<li><strong>13</strong> niches, from online stores to portfolios</li>
<li><strong>3</strong> export formats: HTML, PHP/SQLite, Next.js</li>
<li><strong>4</strong> platforms: web, Windows, iOS, Android</li>
</ul>` },
        { h2: 'Join us', html: `<p>We are just getting started and we listen closely to our first users. Write to us via ${contactRef} or on Instagram — the product team reads every suggestion.</p>` },
      ],
    },
    features: {
      nav: 'Features', type: 'WebPage',
      title: 'Baddy site builder features: templates, AI, SEO, export',
      description: 'Templates for 13 niches, a visual editor, on-device AI, an SEO check by Google\'s rules, export to HTML, PHP and Next.js, and publishing to your own domain.',
      h1: 'Everything you need to build a website and launch it on your own domain',
      lead: 'Baddy site builder brings together professional templates, a friendly editor, quality checks and export to clean code. Your site is fast, easy for search engines to understand and entirely yours.',
      sections: [
        { id: 'templates', h2: '260+ templates for 13 niches', html: '<p>Online store, B2B, SaaS, agency, restaurant, clinic, real estate, education, events, portfolio, media, landing page and link in bio. Preview every template in a live demo before you start a project.</p>' },
        { id: 'editor', h2: 'An editor for beginners and pros', html: '<p>Simple start lets you swap texts, photos and contacts, pick a theme, and reorder or hide sections without breaking the layout. Flexible editing (free on every plan) adds pages and sections, layout variants, spacing, site colors, hiding sections on phones, attributes and JSON. Changes are saved automatically, and project snapshots let you go back to an earlier version.</p>' },
        { id: 'ai', h2: 'An AI assistant on your own computer', html: '<p>The assistant writes section copy, SEO meta tags and alt text; on Pro and Studio it also builds a site from a brief and translates it. It works with a model you run yourself (Ollama, LM Studio). Your texts never reach our servers — we simply don\'t have any.</p>' },
        { id: 'qa', h2: 'An SEO check by Google\'s rules', html: '<p>The built-in audit finds missing titles and descriptions, alt text, heading-structure errors, broken links, low contrast and heavy images. On Pro and Studio, Auto-Fix repairs what it finds and checks the site again. Anything that needs your decision, such as the domain or contacts, stays in the report.</p>' },
        { id: 'export', h2: 'Export to clean code', html: '<ul><li><strong>HTML5 + Tailwind CSS + JS</strong> — on every plan, including Free.</li><li><strong>HTML + PHP/SQLite</strong> — for shared hosting with forms and data (Pro).</li><li><strong>Next.js (App Router + TypeScript)</strong> — for development teams (Studio).</li></ul><p>Everything is packed into a ZIP with upload instructions. <a href="../example-prism.html">See an example archive</a>.</p>' },
        { id: 'publish', h2: 'Publishing and a custom domain', html: '<p>The publishing wizard walks you through uploading the site to your hosting and checks your domain\'s DNS records. Your site runs on your hosting without us.</p>' },
        { id: 'admin', h2: 'An admin panel for businesses and clients', html: '<p>On Studio your site gets an /admin panel: content, catalogue and news, SEO, leads and backups. White-label lets you hand the admin panel over to a client under their own brand.</p>' },
        { id: 'privacy', h2: 'Privacy without compromise', html: '<p>No sign-up, analytics, ads or trackers. Projects, backups and settings stay only on your device. <a href="../privacy/">Read the Privacy Policy</a>.</p>' },
        { id: 'platforms', h2: 'Web, Windows, iOS and Android', html: '<p>Start in the browser and continue in the desktop or mobile app. The editor works offline too: the network is only needed for features you start yourself.</p>' },
      ],
    },
    pricing: {
      nav: 'Pricing', type: 'WebPage',
      title: 'Baddy site builder pricing: Free, Pro and Studio',
      description: 'A free plan with no time limit, Pro and Studio subscriptions. Compare the features and prices of the Baddy site builder.',
      h1: 'Pricing: start free, grow with your project',
      lead: 'The Free plan has no time limit and needs no card. When you need PHP, Next.js, Auto-Fix or an admin panel, choose Pro or Studio.',
      sections: [
        { h2: 'Compare plans', html: `<div class="plans">
<section><h3>Free</h3><p class="price">$0</p><ul><li>2 sites, unlimited languages</li><li>Both editing modes: Simple start and Flexible editing</li><li>Export HTML5 + Tailwind CSS + JS</li><li>AI on your model: copy, SEO meta, alt text</li><li>Full QA audit by Google's rules</li><li>Publishing &amp; domain wizard, ZIP</li></ul></section>
<section><h3>Pro</h3><p class="price">$180 / year (≈ $15/month)<br><small>or $19 monthly</small></p><ul><li>7 sites, unlimited languages</li><li>Everything in Free</li><li>Export HTML + PHP/SQLite with /admin</li><li>AI site from a brief and translation</li><li>Auto-Fix with re-check</li><li>No "Built with Baddy site builder" badge</li></ul></section>
<section><h3>Studio</h3><p class="price">$348 / year (≈ $29/month)<br><small>or $39 monthly</small></p><ul><li>Unlimited projects and languages</li><li>Everything in Pro</li><li>Next.js project export</li><li>/admin panel</li><li>White-label admin for clients</li></ul></section>
</div><p class="note">Prices are reference prices in US dollars. The App Store and Google Play show the final price in your currency, including taxes.</p>` },
        { h2: 'How payment works', html: '<ul><li>On iOS and Android you buy through the App Store or Google Play.</li><li>A subscription renews automatically until you cancel it. Cancel any time in your store settings at least 24 hours before the end of the period. Access continues until the end of the paid period.</li><li>Refunds are handled by Apple or Google under their policies.</li><li>Windows uses a licence key, which is verified offline.</li></ul>' },
        { h2: 'What you keep if you cancel', html: '<p>All your projects and every site you have exported. The code is yours and keeps running on your hosting either way.</p>' },
      ],
    },
    help: {
      nav: 'Help Center', type: 'FAQPage',
      title: 'Baddy site builder Help Center: how to build and publish a website',
      description: 'Step-by-step guides: choosing a template, editing, the SEO check, ZIP export and publishing on your hosting. Answers to common questions about plans and purchases.',
      h1: 'Help Center',
      lead: 'Short guides to take you from a template to a published website, plus answers to common questions.',
      sections: [
        { id: 'start', h2: 'How to build a website, step by step', html: '<ol><li>Open the catalogue and pick a template for your niche. Open the demo to see every page.</li><li>Click "Use template" and choose Simple start or Flexible editing.</li><li>Replace texts, photos, prices and contacts with your own. Demo content in templates is only an example.</li><li>Run the quality check and fix what it finds.</li><li>Export your site as a ZIP.</li></ol>' },
        { id: 'publish', h2: 'How to publish your website', html: '<ol><li>Unzip the archive and read the README inside.</li><li>Upload the site files to your hosting. Any static hosting works for HTML; the PHP version needs PHP hosting.</li><li>Use the domain wizard to check DNS records and connect your domain.</li><li>Open your site and add it to Google Search Console.</li></ol>' },
        { id: 'seo', h2: 'Pre-launch SEO checklist', html: '<ul><li>Every page has a unique title and meta description.</li><li>One H1 per page and a logical H2–H3 structure.</li><li>Alt text on meaningful images.</li><li>No broken links and sufficient text contrast.</li><li>Real contact details and completed legal pages.</li><li>Compressed images and a page that loads fast on phones.</li></ul>' },
        { id: 'purchases', h2: 'Purchases and restore', html: '<p>If you bought a subscription or Lifetime on another device with the same App Store or Google Play account, open Plans and tap "Restore Purchases". Enter a Windows key under "Key". Cancel a subscription in your store settings.</p>' },
      ],
      faq: [
        ['Do I need an account?', 'No. Baddy site builder works without an account: your projects are stored on your device.'],
        ['How much does Baddy site builder cost?', 'You can start free with no time limit. The paid Pro and Studio plans add more export formats, Auto-Fix and an admin panel.'],
        ['Who owns the website?', 'You do. You get the source code as a ZIP and can host it anywhere without us.'],
        ['Where are my projects stored?', 'Only on your device — in the browser or in the app folder. We never receive them, so keep backups of important projects.'],
        ['How does the AI assistant work?', 'It talks to a model you run yourself, for example in Ollama or LM Studio. If you point it to a server that is not on your own computer, the app asks for your permission first.'],
        ['Are the websites Google-friendly?', 'Templates follow current markup best practices, and the built-in audit checks titles, descriptions, headings, alt text, links and contrast before you publish.'],
        ['Can I build websites for clients?', 'Yes. Studio adds an admin panel and white-label, and the Next.js export suits development teams.'],
        ['Does Baddy site builder work offline?', 'Yes. The network is only needed for features you start yourself: purchases, the domain check or a remote AI server.'],
      ],
    },
    contact: {
      nav: 'Contact', type: 'ContactPage',
      title: 'Contact Baddy site builder — head office in Jakarta',
      description: 'Get in touch with the Baddy site builder team about the product, pricing, partnerships or privacy. Head office: Jakarta, Indonesia.',
      h1: 'Contact us',
      lead: 'We read every message: questions about the product and pricing, ideas, partnerships and privacy requests.',
      sections: [
        { h2: 'Head office', html: `<p>${office}</p>` },
        { h2: 'Email and phone', html: `<dl><dt>Email</dt><dd>${k.email}</dd><dt>Phone</dt><dd>${k.phone}</dd></dl>` },
        { id: 'social', h2: 'Social media', html: `<p>News, new templates and website examples on our Instagram: ${k.instagram}.</p>` },
        { h2: 'Help us help you faster', html: '<ul><li>Tell us your platform: web, Windows, iOS or Android.</li><li>Describe the steps that led to the problem and attach a screenshot.</li><li>For purchases, name the store and the purchase date. Never send payment details.</li></ul>' },
      ],
    },
    privacy: {
      nav: 'Privacy Policy', type: 'WebPage',
      title: 'Baddy site builder Privacy Policy',
      description: 'How Baddy site builder handles data: no accounts, analytics or ads; projects stay on your device. Purchases, AI, retention and your rights.',
      h1: 'Privacy Policy',
      lead: `${updated}. In short: Baddy site builder has no accounts, analytics, ads or trackers. Your projects stay on your device.`,
      sections: [
        { h2: '1. Who we are', html: `<p>The Baddy site builder team ("we") develops the Baddy site builder app for the web, Windows, iOS and Android. Head office: ${office}. This policy covers this website and the Baddy site builder apps.</p>` },
        { h2: '2. What we do not collect', html: '<p>We require no sign-up and use no analytics, advertising, trackers or crash reports sent to us. We have no servers that receive your projects, texts or images.</p>' },
        { h2: '3. Data on your device', html: '<ul><li>Projects, backups and settings are stored only on your device: in browser storage (IndexedDB, localStorage) or in the app folder.</li><li>Exported ZIP archives are saved wherever you choose.</li><li>We cannot view or delete this data remotely because we never receive it.</li></ul>' },
        { h2: '4. Network connections — only when you act', html: '<ul><li><strong>The AI assistant</strong> sends your prompt and site texts only to the server address you enter (your own computer by default). Before sending to an external server, the app asks for your permission.</li><li><strong>Purchases on iOS and Android</strong> are processed by Apple or Google, and the subscription status by our billing provider RevenueCat (purchase history and an anonymous ID). This is not linked to your identity and never sold.</li><li><strong>The domain wizard</strong> makes DNS lookups via Cloudflare DNS-over-HTTPS and checks the reachability of the domain you enter.</li><li><strong>Windows keys</strong> are verified offline on your computer.</li></ul>' },
        { h2: '5. Hosting of this website', html: '<p>This website is hosted on GitHub Pages (GitHub, Inc.). Like any web server, GitHub may process technical logs, including IP addresses, to operate and secure the service under its own privacy statement. The export example pages load Google Fonts, so your browser shares your IP address with Google when you open them.</p>' },
        { h2: '6. Legal bases', html: '<p>We process minimal purchase data to perform our contract with you and unlock the features you paid for; network features run with your consent. We comply with Indonesia\'s Personal Data Protection Law (UU PDP No. 27/2022) and, for users in the EU, with the GDPR where applicable.</p>' },
        { h2: '7. Retention and deletion', html: '<p>Data on your device stays until you delete the project (Projects → Delete), clear the site data in your browser or uninstall the app. Purchase records are kept by Apple and Google under their policies. RevenueCat keeps the anonymous purchase status as long as needed to provide the subscription and meet legal obligations; contact us to request its deletion.</p>' },
        { h2: '8. Your rights', html: `<p>You may ask about how your data is processed, and request correction, deletion or restriction, or withdraw consent. To stop purchase processing, cancel the subscription in your store settings. If you believe your rights have been violated, you may complain to the data protection authority in your country. Send requests via ${contactRef}.</p>` },
        { h2: '9. Selling data and children', html: '<p>We do not sell or share personal data for advertising. The service is not directed to children and collects no data from them.</p>' },
        { h2: '10. Changes', html: '<p>If we change this policy, the updated version will appear on this page with a new date. We will announce material changes in the app.</p>' },
        { h2: '11. Contact', html: `<p>Send privacy questions via ${contactRef}. Email: ${k.email}.</p>` },
      ],
    },
    terms: {
      nav: 'Terms of Use', type: 'WebPage',
      title: 'Baddy site builder Terms of Use',
      description: 'Terms of Use for the Baddy site builder: plans and subscriptions, rights to websites and templates, acceptable use, AI, liability and governing law.',
      h1: 'Terms of Use',
      lead: `${updated}. By using the Baddy site builder website or apps, you agree to these terms.`,
      sections: [
        { h2: '1. The service', html: '<p>Baddy site builder lets you create, check and export websites on your device. It is available in the browser and as apps for Windows, iOS and Android.</p>' },
        { h2: '2. Your websites and code', html: '<p>Your projects and exported files belong to you. You may use the exported code for your own websites and your clients\' websites. You may not redistribute Baddy site builder templates as a standalone product, such as a template pack or a theme for sale.</p>' },
        { h2: '3. Demo content', html: '<p>Texts, prices, reviews, names and images in templates are examples. Before publishing, replace them with your own material or material you have the rights to, and give accurate information about your business.</p>' },
        { h2: '4. Acceptable use', html: '<p>You may not use Baddy site builder to create websites that break the law or infringe the rights of others: phishing and fraud, malicious code, impersonating another company or person, illegal content, copyright or trademark infringement, or spam. We may refuse support and licences if these rules are broken.</p>' },
        { h2: '5. Plans and subscriptions', html: '<ul><li>Free — no payment and no time limit.</li><li>Pro and Studio — monthly or yearly auto-renewing subscriptions.</li><li>Lifetime — a one-time purchase with no renewal: Studio features for one user and 1.x version updates.</li><li>Payment is charged to your App Store or Google Play account when you confirm the purchase. A subscription renews unless cancelled at least 24 hours before the end of the period. Access continues until the end of the paid period.</li><li>Refunds are handled by Apple or Google under their policies.</li></ul>' },
        { h2: '6. Windows licence keys', html: '<p>A key activates the Windows app offline. A key is personal and may be used by one person on their own devices. A subscription key expires on the date encoded in the key.</p>' },
        { h2: '7. AI assistant', html: '<p>The assistant only works with an AI server you run or choose. We do not provide the model or see its output. Review generated texts before publishing them.</p>' },
        { h2: '8. Your responsibility', html: '<p>You are responsible for the websites you create and publish: texts, images, legal pages and compliance with the privacy, cookie and consumer laws that apply to your site.</p>' },
        { h2: '9. Intellectual property', html: '<p>The app, the Baddy site builder brand, the interface design and the templates belong to us or our licensors. Third-party open-source components are distributed under their own licences, listed in the app.</p>' },
        { h2: '10. No warranty and limitation of liability', html: '<p>The service is provided "as is". To the extent permitted by law, we are not liable for indirect damages or lost data. Keep backups of important projects; the app creates automatic snapshots. Nothing in these terms limits consumer rights that cannot be limited by law.</p>' },
        { h2: '11. Governing law', html: '<p>These terms are governed by the laws of the Republic of Indonesia. This does not deprive you of the protection given by the mandatory laws of your country of residence.</p>' },
        { h2: '12. Changes and contact', html: `<p>We may update these terms; the new version will appear on this page with its date. Send questions via ${contactRef}.</p>` },
      ],
    },
    cookies: {
      nav: 'Cookies & storage', type: 'WebPage',
      title: 'Baddy site builder Cookie and Storage Policy',
      description: 'Baddy site builder uses no advertising or analytics cookies. What the editor stores in your browser to work, and how to delete it.',
      h1: 'Cookies and storage',
      lead: `${updated}. We use no advertising, analytics or third-party tracking cookies.`,
      sections: [
        { h2: 'What we store in your browser', html: `<p>So that the editor works without an account and offline, Baddy site builder saves data in your browser's storage. This data is never sent to us.</p>
<table><thead><tr><th>What</th><th>Where</th><th>Why</th><th>How long</th></tr></thead><tbody>
<tr><td>Projects and backups</td><td>IndexedDB</td><td>To keep your websites</td><td>Until you delete them</td></tr>
<tr><td>Language and settings</td><td>localStorage</td><td>To remember your choices</td><td>Until you delete them</td></tr>
<tr><td>Editor mode</td><td>localStorage</td><td>To open a project in the mode you chose</td><td>Until you delete it</td></tr>
<tr><td>This notice was seen</td><td>localStorage</td><td>Not to show the notice again</td><td>Until you delete it</td></tr>
</tbody></table>` },
        { h2: 'Is consent required?', html: '<p>This storage is strictly necessary for features you start yourself, so it does not require consent. We simply tell you about it once, on your first visit.</p>' },
        { h2: 'Third-party services', html: '<p>GitHub Pages hosting may set technical parameters to protect the service. The export example pages load Google Fonts. Websites built with Baddy site builder contain none of our trackers. If you add analytics or advertising to your own site, you will need your own consent banner.</p>' },
        { h2: 'How to delete the data', html: '<p>Delete a project in Projects or clear the site data in your browser settings. Warning: clearing removes your projects permanently. Make a backup or export your site first.</p>' },
      ],
    },
    accessibility: {
      nav: 'Accessibility', type: 'WebPage',
      title: 'Baddy site builder Accessibility Statement',
      description: 'How we make Baddy site builder and the websites built with it accessible: a WCAG 2.2 AA target, keyboard support, contrast and alt text. Tell us about any barriers.',
      h1: 'Accessibility statement',
      lead: `${updated}. We want Baddy site builder and the websites built with it to work for everyone, including people with disabilities.`,
      sections: [
        { h2: 'Our target', html: '<p>We aim for the WCAG 2.2 guidelines at level AA. The website and apps partially conform, and we keep testing and improving the interface.</p>' },
        { h2: 'What we have done', html: '<ul><li>Keyboard operation and a visible focus indicator.</li><li>AA text contrast on the home page and in the footer.</li><li>Semantic markup: headings, landmarks and button labels.</li><li>Respect for the "reduce motion" setting.</li><li>The QA audit checks alt text, contrast and heading structure in your websites.</li></ul>' },
        { h2: 'Known limitations', html: '<p>Some demo templates contain images without set dimensions and links with insufficient contrast. The audit before export points these out so you can fix them.</p>' },
        { h2: 'Feedback', html: `<p>If you hit a barrier, write to us via ${contactRef}. Tell us the page, your device and any assistive technology — we will do our best to fix it quickly.</p>` },
      ],
    },
    'report-abuse': {
      nav: 'Report abuse', type: 'WebPage',
      title: 'Report abuse — Baddy site builder',
      description: 'How to report phishing, fraud, copyright infringement or other abuse involving Baddy site builder or a website built with Baddy site builder.',
      h1: 'Report abuse',
      lead: 'We do not allow Baddy site builder to be used for fraud, phishing, malicious code or infringing the rights of others.',
      sections: [
        { h2: 'A website built with Baddy site builder', html: '<p>Websites built with Baddy site builder are hosted by their owners on their own hosting. We do not store those websites and cannot take them down ourselves. To stop abuse quickly, contact the hosting provider or domain registrar of that website. You can also write to us: if our terms are broken, we will refuse the owner support and licences.</p>' },
        { h2: 'Our website and templates', html: '<p>If you believe material on this website or in our templates infringes your rights, tell us — we will review your report and remove or replace the material where needed.</p>' },
        { h2: 'What to include', html: `<ul><li>The page address or the template name.</li><li>A description of the issue and, for copyright, details of the rights holder.</li><li>Your contact details for our reply.</li></ul><p>Send your report via ${contactRef} or by email: ${k.email}.</p>` },
      ],
    },
  };
}
