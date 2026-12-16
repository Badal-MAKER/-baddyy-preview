/**
 * Texts of the public info pages (EN + RU). Facts here must stay true to the app:
 * no accounts, no analytics/ads/trackers, projects only on the device, AI only on a server the user chooses,
 * purchases through App Store / Google Play (RevenueCat), Windows licence keys checked offline.
 * Prices and plan features mirror src/billing/plans.ts.
 */
export const UPDATED = { en: '12 December 2026', ru: '12 декабря 2026 года', iso: '2026-12-12' };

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

  const resetConsent = (label, done) => `<p><button type="button" class="reset-consent" data-done="${done}">${label}</button> <span class="consent-status" role="status"></span></p>
<script>document.querySelector('.reset-consent').addEventListener('click',function(){try{localStorage.removeItem('baddyy-cookie-choice-v1');localStorage.removeItem('baddyy-storage-notice-v1')}catch(e){}document.querySelector('.consent-status').textContent=this.dataset.done})</script>`;

  if (ru) return {
    about: {
      nav: 'О нас', type: 'AboutPage',
      title: 'О компании Baddy site builder — конструктор сайтов из Джакарты',
      description: 'Кто создаёт Baddy site builder: дизайнеры, разработчики и SEO-специалисты, которые делают конструктор сайтов, где сайт и его код остаются у вас.',
      h1: 'Профессиональные сайты для всех — и код, который принадлежит вам',
      lead: 'Baddy site builder — конструктор сайтов, который работает на вашем собственном устройстве. Мы начали в 2025 году в Джакарте, а люди, которые его делают, много лет проектировали сайты, интернет-магазины и цифровые продукты.',
      sections: [
        { h2: 'Кто мы', html: `<p>Мы небольшая компания с опытной командой. Головной офис — ${office}, а наши пользователи живут в разных странах: это фрилансеры, небольшие магазины и агентства, которые делают сайты для клиентов. Каждый шаблон, каждую проверку и каждый формат экспорта создавали люди, которые сами запускали реальные проекты и знают, где обычно всё ломается перед запуском.</p>` },
        { h2: 'Зачем мы создали Baddy site builder', html: '<p>Большинство конструкторов сайт не отдают, а сдают в аренду. Дизайн живёт на их платформе, переезд означает начать всё заново, а данные посетителей идут через чужие серверы. Нам хотелось наоборот: взять профессиональный шаблон, проверить сайт по рекомендациям Google для поиска и скачать чистый код на HTML, PHP или Next.js. Такой сайт можно разместить на любом хостинге и развивать дальше — с нами или без нас.</p>' },
        { h2: 'Во что мы верим', html: `<ul>
<li><strong>Сайт принадлежит вам.</strong> Вы получаете открытый, понятный код и не зависите от нашей платформы.</li>
<li><strong>Конфиденциальность по умолчанию.</strong> Ни регистрации, ни аналитики, ни рекламы, ни трекеров. Проекты остаются на вашем устройстве.</li>
<li><strong>Качество, которое видно.</strong> Перед публикацией встроенный аудит проверяет заголовки, описания, структуру, alt-тексты, контраст и ссылки.</li>
<li><strong>ИИ на ваших условиях.</strong> Помощник работает с моделью, которую вы запускаете сами, например в Ollama или LM Studio.</li>
<li><strong>Честные цены.</strong> Бесплатный тариф без ограничения по времени, а Pro и Studio — когда понадобится больше.</li>
</ul>` },
        { h2: 'Baddy site builder в цифрах', html: `<ul class="facts">
<li><strong>280+</strong> готовых шаблонов сайтов</li>
<li><strong>13</strong> направлений — от интернет-магазина до мультиссылки</li>
<li><strong>3</strong> формата экспорта: HTML, PHP/SQLite и Next.js</li>
<li><strong>4</strong> платформы: веб, Windows, iOS и Android</li>
</ul>` },
        { h2: 'Напишите нам', html: `<p>Мы в начале пути, и отзывы первых пользователей напрямую влияют на то, что мы делаем дальше. Пишите через ${contactRef} — команда продукта читает каждое сообщение.</p>` },
      ],
    },
    features: {
      nav: 'Возможности', type: 'WebPage',
      title: 'Конструктор сайтов Baddy: шаблоны, SEO-аудит, экспорт кода',
      description: 'Соберите сайт из 280+ шаблонов, отредактируйте его визуально, проверьте по рекомендациям Google и скачайте чистый код на HTML, PHP или Next.js для своего хостинга.',
      h1: 'Создайте сайт, проверьте его и заберите код себе',
      lead: 'В Baddy site builder есть всё, что нужно для запуска: профессиональные шаблоны, визуальный редактор, SEO-аудит и экспорт в чистый код. В итоге у вас быстрый сайт, понятный поисковым системам и полностью ваш.',
      sections: [
        { id: 'templates', h2: 'Более 280 шаблонов сайтов для 13 направлений', html: '<p>Интернет-магазины, B2B-компании, SaaS-сервисы, агентства, рестораны и кафе, клиники, недвижимость, школы и курсы, мероприятия, портфолио, блоги, лендинги и мультиссылки. Каждый шаблон — это готовый многостраничный сайт с продуманной структурой, а не один макет. До начала работы его можно открыть в живом демо на телефоне, планшете и компьютере.</p>' },
        { id: 'editor', h2: 'Визуальный редактор для новичков и профессионалов', html: '<p>В «Простом старте» вы меняете тексты, фото, цены и контакты, выбираете цветовую тему, переставляете и скрываете секции — вёрстка при этом не ломается. «Гибкая настройка», бесплатная на любом тарифе, добавляет страницы и секции, варианты раскладки, отступы, цвета сайта, отдельную видимость на телефоне, атрибуты и JSON. Всё сохраняется автоматически, а снимки проекта позволяют в любой момент вернуться к прежней версии.</p>' },
        { id: 'ai', h2: 'ИИ-помощник, который работает на вашем компьютере', html: '<p>Помощник пишет тексты секций, SEO-заголовки и описания, alt-тексты для изображений. На Pro и Studio он также собирает первую версию сайта по короткому описанию и переводит её на другие языки. Помощник подключается к модели, которую вы запускаете сами, например в Ollama или LM Studio, поэтому ваши тексты не проходят через наши серверы — их у нас просто нет.</p>' },
        { id: 'qa', h2: 'SEO-аудит по рекомендациям Google для поиска', html: '<p>Перед публикацией встроенный аудит ищет пропущенные и повторяющиеся title и description, пустые alt-тексты, нарушенный порядок заголовков, битые ссылки, слабый контраст и слишком тяжёлые изображения. На Pro и Studio функция Auto-Fix исправляет всё, что можно исправить автоматически, и запускает проверку ещё раз. То, что требует вашего решения, например домен или контакты, остаётся в отчёте с понятным пояснением.</p>' },
        { id: 'export', h2: 'Экспорт в чистый, читаемый код', html: '<ul><li><strong>HTML5 + Tailwind CSS + JS</strong> — на любом тарифе, включая бесплатный.</li><li><strong>HTML + PHP/SQLite</strong> — для обычного хостинга с формами и данными (Pro).</li><li><strong>Next.js (App Router + TypeScript)</strong> — для команд разработки (Studio).</li></ul><p>Каждый экспорт — это ZIP-архив с сайтом, файлом README и инструкцией по загрузке. <a href="../../example-prism.html">Скачайте пример архива</a>, чтобы увидеть, что именно вы получите.</p>' },
        { id: 'publish', h2: 'Публикация и собственный домен', html: '<p>Пошаговый мастер помогает загрузить сайт к вашему хостинг-провайдеру и проверяет DNS-записи домена — так вы точно знаете, когда сайт готов к запуску. После публикации сайт работает на вашем хостинге и от нас не зависит.</p>' },
        { id: 'admin', h2: 'Админка для бизнеса и клиентов', html: '<p>На тарифах Pro и Studio у сайта появляется панель /admin: контент, каталог и новости, настройки SEO, заявки и резервные копии. На Studio доступен white-label, чтобы передать админку клиенту под его собственным брендом.</p>' },
        { id: 'privacy', h2: 'Конфиденциальность встроена в продукт', html: '<p>Без регистрации, аналитики, рекламы и трекеров. Проекты, резервные копии и настройки хранятся только на вашем устройстве. <a href="../privacy/">Подробнее — в политике конфиденциальности</a>.</p>' },
        { id: 'platforms', h2: 'Веб, Windows, iOS и Android', html: '<p>Работайте в браузере или в приложениях для компьютера и телефона, а проект переносите между устройствами с помощью файла проекта. Редактор работает и без интернета: сеть нужна только для действий, которые вы запускаете сами, например для покупки или проверки домена.</p>' },
      ],
    },
    pricing: {
      nav: 'Тарифы', type: 'WebPage',
      title: 'Тарифы Baddy site builder: Free, Pro и Studio',
      description: 'Создайте сайт бесплатно — без ограничения по времени и без банковской карты. Сравните Free, Pro и Studio: число сайтов, форматы экспорта, Auto-Fix и админка.',
      h1: 'Тарифы: начните бесплатно и переходите на платный, когда понадобится',
      lead: 'Бесплатный тариф не ограничен по времени и не требует банковской карты. Pro или Studio пригодятся, когда нужен экспорт в PHP или Next.js, Auto-Fix или админка.',
      sections: [
        { h2: 'Сравнение тарифов', html: `<div class="plans">
<section><h3>Free</h3><p class="price">$0</p><ul><li>2 сайта, любое число языков</li><li>«Простой старт» и «Гибкая настройка»</li><li>Экспорт HTML5 + Tailwind CSS + JS</li><li>ИИ на вашей модели: тексты, SEO-теги, alt</li><li>Полный SEO-аудит и проверка качества</li><li>Мастер публикации и домена, скачивание ZIP</li></ul></section>
<section><h3>Pro</h3><p class="price">$180 в год (≈ $15 в месяц)<br><small>или $19 помесячно</small></p><ul><li>7 сайтов, любое число языков</li><li>Всё, что есть во Free</li><li>Экспорт HTML + PHP/SQLite с /admin</li><li>Сайт по описанию и перевод с помощью ИИ</li><li>Auto-Fix с повторной проверкой</li><li>Без значка «Built with Baddy site builder»</li></ul></section>
<section><h3>Studio</h3><p class="price">$348 в год (≈ $29 в месяц)<br><small>или $39 помесячно</small></p><ul><li>Без ограничений по сайтам и языкам</li><li>Всё, что есть в Pro</li><li>Экспорт проекта на Next.js</li><li>White-label админки /admin для ваших клиентов</li><li>Приоритетная поддержка</li></ul></section>
</div><p class="note">Цены указаны в долларах США для ориентира. При прямой оплате в вебе и на десктопе нашим <strong>Merchant of Record</strong> выступает <strong>Paddle (Paddle.com)</strong> — итоговая сумма в вашей валюте с учётом налогов (НДС / sales tax) отображается при оформлении заказа. На iOS и Android итоговую цену показывают App Store и Google Play.</p>` },
        { h2: 'Как проходит оплата', html: '<ul><li><strong>Веб и десктоп (прямая оплата):</strong> заказы, расчёт налогов, выставление счетов, биллинг и возвраты обрабатывает наш <strong>Merchant of Record — Paddle (Paddle.com)</strong>. Для прямых покупок действует право отказа (возврата) в течение 14 дней.</li><li><strong>iOS и Android:</strong> покупка оформляется через App Store или Google Play; возвраты рассматривают Apple и Google по своим правилам.</li><li>Подписка продлевается автоматически, пока вы её не отмените (не позднее чем за 24 часа до конца периода в личном кабинете или настройках магазина). Доступ сохраняется до конца оплаченного срока.</li><li>В Windows также поддерживаются офлайн-ключи лицензии, которые проверяются без подключения к интернету.</li></ul>' },
        { h2: 'Что остаётся у вас после отмены', html: '<p>Все проекты и все сайты, которые вы уже экспортировали. Код принадлежит вам и продолжит работать на вашем хостинге независимо от подписки.</p>' },
      ],
    },
    help: {
      nav: 'Справка', type: 'FAQPage',
      title: 'Как создать и опубликовать сайт — справка Baddy site builder',
      description: 'Пошаговые инструкции: выберите шаблон, отредактируйте сайт, пройдите SEO-аудит, скачайте ZIP и опубликуйте сайт на своём домене. Плюс ответы на частые вопросы.',
      h1: 'Справочный центр: от шаблона до работающего сайта',
      lead: 'Короткие практические инструкции, которые проведут вас от выбора шаблона до опубликованного сайта, и ответы на вопросы, которые нам задают чаще всего.',
      sections: [
        { id: 'start', h2: 'Как создать сайт: пошаговая инструкция', html: '<ol><li>Откройте каталог и выберите шаблон под свой вид бизнеса. Откройте демо, чтобы посмотреть все страницы на телефоне и компьютере.</li><li>Нажмите «В редактор» и выберите «Простой старт» или «Гибкую настройку» — переключиться можно в любой момент.</li><li>Замените тексты, фото, цены и контакты на свои. Всё содержимое шаблона — это пример.</li><li>Запустите проверку качества и исправьте то, что она нашла.</li><li>Скачайте сайт ZIP-архивом.</li></ol>' },
        { id: 'publish', h2: 'Как опубликовать сайт', html: '<ol><li>Распакуйте архив и прочитайте файл README.md внутри.</li><li>Загрузите файлы на хостинг. Для HTML-версии подойдёт любой статический хостинг, для PHP-версии нужен хостинг с поддержкой PHP.</li><li>В мастере домена проверьте DNS-записи и подключите свой домен.</li><li>Откройте опубликованный сайт и добавьте его в Google Search Console, чтобы Google быстрее его нашёл и проиндексировал.</li></ol>' },
        { id: 'seo', h2: 'SEO-чеклист перед запуском сайта', html: '<ul><li>У каждой страницы свой title и meta description.</li><li>На странице один заголовок H1, а H2 и H3 идут в логичном порядке.</li><li>У каждого содержательного изображения есть понятный alt-текст.</li><li>Нет битых ссылок, а текст хорошо читается на фоне.</li><li>Указаны настоящие контакты, заполнены правовые страницы (политика конфиденциальности, условия).</li><li>Изображения сжаты, а страницы быстро открываются на телефоне.</li></ul>' },
        { id: 'purchases', h2: 'Покупки и их восстановление', html: '<p>Купили подписку или Lifetime на другом устройстве с тем же аккаунтом App Store или Google Play? Откройте «Тарифы» и нажмите «Восстановить покупки». В Windows лицензионный ключ вводится в разделе «Ключ». Отменить подписку можно в настройках подписок вашего магазина.</p>' },
      ],
      faq: [
        ['Нужна ли регистрация?', 'Нет. Baddy site builder работает без регистрации, а проекты хранятся на вашем собственном устройстве.'],
        ['Можно ли создать сайт бесплатно?', 'Да. Тариф Free не ограничен по времени: на нём можно сделать и экспортировать два сайта. Pro и Studio добавляют больше сайтов, экспорт в PHP и Next.js, Auto-Fix и админку.'],
        ['Кому принадлежит созданный сайт?', 'Вам. Вы скачиваете полный исходный код в ZIP и можете разместить его у любого хостинг-провайдера без нашего участия.'],
        ['Нужно ли уметь программировать?', 'Нет. Тексты, фото и секции редактируются визуально. А если вы разработчик, экспорт даст чистый код на HTML, PHP или Next.js для дальнейшей работы.'],
        ['Можно ли подключить свой домен?', 'Да. Загрузите сайт на свой хостинг и подключите домен — мастер домена сам проверит DNS-записи.'],
        ['Где хранятся мои проекты?', 'Только на вашем устройстве — в браузере или в папке приложения. Мы их не получаем, поэтому делайте резервные копии важных проектов.'],
        ['Как работает ИИ-помощник?', 'Он обращается к модели, которую вы запускаете сами, например в Ollama или LM Studio. Если вы укажете сервер, который находится не на вашем компьютере, приложение сначала спросит разрешение.'],
        ['Будет ли сайт хорошо индексироваться в поиске?', 'Шаблоны построены на чистой семантической разметке, а встроенный аудит перед публикацией проверяет title, описания, заголовки, alt-тексты, ссылки и контраст. Позиции в поиске всё равно зависят от вашего контента и конкуренции, поэтому первое место не может гарантировать никто.'],
        ['Можно ли делать сайты для клиентов?', 'Да. На Studio есть админка и white-label, а экспорт на Next.js удобен командам разработки.'],
        ['Работает ли Baddy site builder без интернета?', 'Да. Сеть нужна только для действий, которые вы запускаете сами: покупки, проверки домена или обращения к удалённому ИИ-серверу.'],
      ],
    },
    contact: {
      nav: 'Контакты', type: 'ContactPage',
      title: 'Контакты Baddy site builder — поддержка и офис в Джакарте',
      description: 'Вопросы о конструкторе сайтов, тарифах, покупках, сотрудничестве или конфиденциальности? Свяжитесь с командой Baddy site builder. Головной офис — Джакарта.',
      h1: 'Свяжитесь с нами',
      lead: 'Вопросы о продукте и тарифах, идеи, предложения о сотрудничестве или запросы о конфиденциальности — мы читаем каждое сообщение.',
      sections: [
        { h2: 'Головной офис', html: `<p>${office}</p>` },
        { h2: 'Почта и телефон', html: `<dl><dt>Электронная почта</dt><dd>${k.email}</dd><dt>Телефон</dt><dd>${k.phone}</dd></dl>` },
        { id: 'social', h2: 'Соцсети', html: `<p>Новости, свежие шаблоны и примеры сайтов, созданных в Baddy site builder, — в нашем Instagram: ${k.instagram}.</p>` },
        { h2: 'Чтобы мы помогли быстрее', html: '<ul><li>Укажите платформу: веб, Windows, iOS или Android.</li><li>Опишите, какие действия привели к проблеме, и приложите скриншот.</li><li>Если вопрос о покупке, назовите магазин и дату покупки. Платёжные данные не присылайте никогда.</li></ul>' },
      ],
    },
    privacy: {
      nav: 'Конфиденциальность', type: 'WebPage',
      title: 'Политика конфиденциальности Baddy site builder',
      description: 'Как Baddy site builder обращается с данными: без аккаунтов, аналитики и рекламы, проекты остаются на вашем устройстве. Покупки, ИИ, сроки хранения и ваши права.',
      h1: 'Политика конфиденциальности',
      lead: `${updated}. Если коротко: никаких аккаунтов, аналитики, рекламы и трекеров. Ваши проекты остаются на вашем устройстве.`,
      sections: [
        { h2: '1. Кто мы', html: `<p>Команда Baddy site builder (далее — «мы») разрабатывает приложение Baddy site builder для веба, Windows, iOS и Android. Головной офис: ${office}. Политика распространяется на этот сайт и на приложения Baddy site builder.</p>` },
        { h2: '2. Чего мы не собираем', html: '<p>Мы не требуем регистрации и не используем аналитику, рекламу, трекеры или отчёты о сбоях, которые отправлялись бы нам. У нас нет серверов, на которые попадали бы ваши проекты, тексты или изображения.</p>' },
        { h2: '3. Данные на вашем устройстве', html: '<ul><li>Проекты, резервные копии и настройки хранятся только на вашем устройстве: в хранилище браузера (IndexedDB, localStorage) или в папке приложения.</li><li>Экспортированные ZIP-архивы сохраняются туда, куда вы укажете.</li><li>Мы не можем просмотреть или удалить эти данные удалённо, потому что никогда их не получаем.</li></ul>' },
        { h2: '4. Обращения к сети — только по вашему действию', html: '<ul><li><strong>ИИ-помощник</strong> отправляет запрос и тексты сайта только на сервер, адрес которого вы указали (по умолчанию — ваш собственный компьютер). Перед отправкой на внешний сервер приложение спрашивает разрешение.</li><li><strong>Прямые покупки в вебе и на десктопе</strong> обрабатывает наш <strong>Merchant of Record — Paddle (Paddle.com)</strong>. Paddle собирает и обрабатывает платёжные и налоговые данные для оформления заказа, выставления счетов и возвратов в соответствии со своей политикой конфиденциальности; мы получаем только статус подписки, идентификатор транзакции и email для активации и уведомлений.</li><li><strong>Покупки на iOS и Android</strong> обрабатывают Apple или Google, а статус подписки — наш платёжный провайдер RevenueCat (история покупок и анонимный идентификатор). Эти данные не связываются с вашей личностью и никогда не продаются.</li><li><strong>Мастер домена</strong> выполняет DNS-запросы через Cloudflare DNS-over-HTTPS и проверяет доступность введённого вами домена.</li><li><strong>Ключи Windows</strong> проверяются на вашем компьютере без подключения к интернету.</li></ul>' },
        { h2: '5. Хостинг этого сайта', html: '<p>Сайт размещён на GitHub Pages (GitHub, Inc.). Как и любой веб-сервер, GitHub может обрабатывать технические журналы, в том числе IP-адреса, чтобы обеспечивать работу и безопасность сервиса в соответствии со своей политикой конфиденциальности. Страницы с примерами экспорта загружают шрифты Google Fonts, поэтому при их открытии ваш браузер передаёт Google свой IP-адрес.</p>' },
        { h2: '6. Правовые основания', html: '<p>Минимальные данные о покупках мы обрабатываем, чтобы исполнить договор с вами и открыть оплаченные функции; сетевые функции работают с вашего согласия. Мы соблюдаем закон Индонезии о защите персональных данных (UU PDP № 27/2022), а в отношении пользователей из ЕС — GDPR в применимой части.</p>' },
        { h2: '7. Сроки хранения и удаление', html: '<p>Данные на устройстве хранятся, пока вы не удалите проект («Проекты» → «Удалить»), не очистите данные сайта в браузере или не удалите приложение. Платёжные и налоговые записи по прямым покупкам хранит Paddle (Merchant of Record) в течение сроков, установленных законом. Записи о мобильных покупках хранят Apple и Google по своим правилам, а RevenueCat — анонимный статус подписки столько, сколько нужно для её работы и выполнения требований закона; чтобы запросить удаление данных, свяжитесь с нами.</p>' },
        { h2: '8. Ваши права', html: `<p>Вы вправе узнать, как обрабатываются ваши данные, потребовать их исправления, удаления или ограничения обработки, а также отозвать согласие. Чтобы прекратить обработку данных о покупках, отмените подписку в настройках магазина. Если вы считаете, что ваши права нарушены, вы можете подать жалобу в орган по защите данных своей страны. Запросы направляйте через ${contactRef}.</p>` },
        { h2: '9. Продажа данных и дети', html: '<p>Мы не продаём персональные данные и не передаём их для рекламы. Сервис не предназначен для детей и не собирает их данные.</p>' },
        { h2: '10. Изменения политики', html: '<p>Если мы изменим политику, новая редакция появится на этой странице с новой датой. О существенных изменениях мы сообщим в приложении.</p>' },
        { h2: '11. Контакты', html: `<p>Вопросы о конфиденциальности направляйте через ${contactRef}. Электронная почта: ${k.email}.</p>` },
      ],
    },
    terms: {
      nav: 'Условия использования', type: 'WebPage',
      title: 'Условия использования Baddy site builder',
      description: 'Условия использования Baddy site builder: тарифы и подписки, права на сайты и шаблоны, допустимое использование, ИИ-помощник, ответственность и применимое право.',
      h1: 'Условия использования',
      lead: `${updated}. Пользуясь сайтом или приложениями Baddy site builder, вы принимаете эти условия.`,
      sections: [
        { h2: '1. Сервис', html: '<p>Baddy site builder позволяет создавать, проверять и экспортировать сайты прямо на вашем устройстве. Сервис доступен в браузере и в приложениях для Windows, iOS и Android.</p>' },
        { h2: '2. Ваши сайты и код', html: '<p>Проекты и экспортированные файлы принадлежат вам. Экспортированный код можно использовать для своих сайтов и сайтов ваших клиентов. Нельзя распространять шаблоны Baddy site builder как отдельный продукт — например, продавать их набором или в виде темы.</p>' },
        { h2: '3. Демонстрационные материалы', html: '<p>Тексты, цены, отзывы, имена и изображения в шаблонах — это примеры. Перед публикацией замените их своими материалами или материалами, на которые у вас есть права, и укажите достоверные сведения о своём бизнесе.</p>' },
        { h2: '4. Допустимое использование', html: '<p>С помощью Baddy site builder нельзя создавать сайты, которые нарушают закон или права других людей: фишинговые и мошеннические сайты, сайты с вредоносным кодом, сайты, выдающие себя за другую компанию или человека, незаконный контент, нарушения авторских прав и прав на товарные знаки, спам. При нарушении этих правил мы можем отказать в поддержке и лицензии.</p>' },
        { h2: '5. Тарифы, оплата и подписки', html: '<ul><li>Free — бесплатно и без ограничения по времени (2 редактируемых сайта, экспорт HTML с бейджем Built with Baddy site builder).</li><li>Pro (7 сайтов, экспорт PHP/SQLite с /admin) и Studio (безлимит сайтов, экспорт Next.js, white-label) — подписки на месяц или на год с автоматическим продлением.</li><li>Ранее приобретённые лицензии Lifetime (сняты с продажи для новых покупателей) продолжают действовать на прежних условиях (возможности Studio для одного пользователя и обновления 1.x).</li><li><strong>Прямые веб- и десктоп-покупки:</strong> заказы обрабатываются компанией <strong>Paddle (Paddle.com)</strong>, выступающей нашим <strong>Merchant of Record</strong> (оформление заказа, налоги, счета, продление и возвраты). Для прямых покупок действует право отказа (возврата) в течение 14 дней с момента покупки.</li><li><strong>Мобильные покупки:</strong> оплата списывается с аккаунта App Store или Google Play; возвраты рассматривают Apple и Google по своим правилам. Подписка продлевается автоматически, если не отменить её не позднее чем за 24 часа до конца периода. Доступ сохраняется до конца оплаченного срока.</li></ul>' },
        { h2: '6. Лицензионные ключи Windows', html: '<p>Ключ активирует приложение для Windows без подключения к интернету. Ключ персональный: им пользуется один человек на своих устройствах. Срок действия ключа подписки записан в самом ключе.</p>' },
        { h2: '7. ИИ-помощник', html: '<p>Помощник работает только с тем ИИ-сервером, который вы запускаете или выбираете сами. Мы не предоставляем модель и не видим её ответов. Проверяйте сгенерированные тексты перед публикацией.</p>' },
        { h2: '8. Ваша ответственность', html: '<p>Вы отвечаете за сайты, которые создаёте и публикуете: за тексты, изображения, правовые страницы и соблюдение законов о персональных данных, cookie и защите прав потребителей, которые действуют для вашего сайта.</p>' },
        { h2: '9. Интеллектуальная собственность', html: '<p>Приложение, бренд Baddy site builder, дизайн интерфейса и шаблоны принадлежат нам или нашим лицензиарам. Сторонние компоненты с открытым исходным кодом распространяются по своим лицензиям; их список есть в приложении.</p>' },
        { h2: '10. Отказ от гарантий и ограничение ответственности', html: '<p>Сервис предоставляется «как есть». В пределах, допустимых законом, мы не несём ответственности за косвенные убытки и потерю данных. Делайте резервные копии важных проектов; кроме того, приложение автоматически создаёт снимки. Ничто в этих условиях не ограничивает права потребителя, которые по закону ограничить нельзя.</p>' },
        { h2: '11. Применимое право', html: '<p>Эти условия регулируются законодательством Республики Индонезия. Это не лишает вас защиты, которую дают обязательные нормы права страны вашего проживания.</p>' },
        { h2: '12. Изменения и контакты', html: `<p>Мы можем обновлять эти условия; новая редакция появится на этой странице с датой. Вопросы направляйте через ${contactRef}.</p>` },
      ],
    },
    cookies: {
      nav: 'Cookie и хранение', type: 'WebPage',
      title: 'Политика cookie и хранения данных Baddy site builder',
      description: 'Baddy site builder не использует рекламные и аналитические cookie. Что редактор хранит в браузере, как изменить выбор в отношении cookie и как удалить данные.',
      h1: 'Cookie и хранение данных',
      lead: `${updated}. Мы не используем рекламные, аналитические и сторонние отслеживающие cookie.`,
      sections: [
        { h2: 'Что мы храним в вашем браузере', html: `<p>Чтобы редактор работал без аккаунта и без интернета, Baddy site builder сохраняет данные в хранилище вашего браузера. Нам эти данные не передаются.</p>
<table><thead><tr><th>Что</th><th>Где</th><th>Зачем</th><th>Как долго</th></tr></thead><tbody>
<tr><td>Проекты и резервные копии</td><td>IndexedDB</td><td>Хранить ваши сайты</td><td>Пока вы их не удалите</td></tr>
<tr><td>Язык и настройки</td><td>localStorage</td><td>Запоминать ваш выбор</td><td>Пока вы их не удалите</td></tr>
<tr><td>Режим редактора</td><td>localStorage</td><td>Открывать проект в выбранном режиме</td><td>Пока вы его не удалите</td></tr>
<tr><td>Ваш выбор в отношении cookie</td><td>localStorage</td><td>Не спрашивать повторно при каждом визите</td><td>Пока вы его не измените или не удалите</td></tr>
</tbody></table>` },
        { id: 'choice', h2: 'Ваш выбор', html: `<p>При первом посещении мы спрашиваем, разрешаете ли вы необязательные cookie или оставляете только необходимые. Сейчас необязательных cookie у нас нет совсем — ни аналитики, ни рекламы, — поэтому сайт работает одинаково при любом выборе. Если необязательные cookie когда-нибудь появятся, они будут работать только с вашего разрешения. Хранилище из таблицы выше строго необходимо для функций, которые вы запускаете сами, поэтому для него согласие не требуется.</p>
${resetConsent('Изменить выбор', 'Готово: при следующем открытии главной страницы мы спросим снова.')}` },
        { h2: 'Сторонние сервисы', html: '<p>Хостинг GitHub Pages может устанавливать технические параметры для защиты сервиса. Страницы с примерами экспорта загружают шрифты Google Fonts. В сайтах, созданных в Baddy site builder, наших трекеров нет. Если вы добавите на свой сайт аналитику или рекламу, вам понадобится собственный баннер согласия.</p>' },
        { h2: 'Как удалить данные', html: '<p>Удалите проект в разделе «Проекты» или очистите данные сайта в настройках браузера. Внимание: очистка удаляет проекты безвозвратно, поэтому сначала сделайте резервную копию или экспортируйте сайт.</p>' },
      ],
    },
    accessibility: {
      nav: 'Доступность', type: 'WebPage',
      title: 'Заявление о доступности Baddy site builder',
      description: 'Как мы делаем Baddy site builder и созданные в нём сайты доступными: ориентир WCAG 2.2 AA, управление с клавиатуры, контраст и alt-тексты. Сообщите нам о барьерах.',
      h1: 'Заявление о доступности',
      lead: `${updated}. Мы хотим, чтобы Baddy site builder и созданными в нём сайтами было удобно пользоваться всем, в том числе людям с инвалидностью.`,
      sections: [
        { h2: 'Наш ориентир', html: '<p>Мы ориентируемся на рекомендации WCAG 2.2 уровня AA. Сайт и приложения соответствуют им частично; мы продолжаем тестировать и улучшать интерфейс.</p>' },
        { h2: 'Что уже сделано', html: '<ul><li>Полное управление с клавиатуры и хорошо заметный фокус.</li><li>Контраст текста на уровне AA на главной странице и в подвале.</li><li>Семантическая разметка: заголовки, ориентиры и подписи кнопок.</li><li>Учёт системной настройки «Уменьшить движение».</li><li>Аудит качества проверяет alt-тексты, контраст и структуру заголовков на ваших сайтах.</li></ul>' },
        { h2: 'Известные ограничения', html: '<p>В некоторых демо-шаблонах есть изображения без заданных размеров и ссылки с недостаточным контрастом. Аудит перед экспортом указывает на такие места, чтобы вы могли их исправить.</p>' },
        { h2: 'Обратная связь', html: `<p>Если вы столкнулись с барьером, напишите нам через ${contactRef}. Укажите страницу, устройство и вспомогательную технологию, которой пользуетесь, — мы постараемся всё исправить как можно быстрее.</p>` },
      ],
    },
    'report-abuse': {
      nav: 'Сообщить о нарушении', type: 'WebPage',
      title: 'Сообщить о нарушении — Baddy site builder',
      description: 'Как сообщить о фишинге, мошенничестве, нарушении авторских прав или другом злоупотреблении в Baddy site builder или на сайте, созданном в нём.',
      h1: 'Сообщить о нарушении',
      lead: 'Мы не допускаем использования Baddy site builder для мошенничества, фишинга, распространения вредоносного кода и нарушения чужих прав.',
      sections: [
        { h2: 'Сайт, созданный в Baddy site builder', html: '<p>Сайты, созданные в Baddy site builder, их владельцы размещают на собственном хостинге. Мы эти сайты не храним и удалить их сами не можем. Чтобы быстро остановить нарушение, обратитесь к хостинг-провайдеру или регистратору домена такого сайта. Можно написать и нам: если владелец нарушает наши условия, мы откажем ему в поддержке и лицензии.</p>' },
        { h2: 'Наш сайт и шаблоны', html: '<p>Если вы считаете, что материалы на этом сайте или в наших шаблонах нарушают ваши права, сообщите нам. Мы рассмотрим обращение и при необходимости удалим или заменим материал.</p>' },
        { h2: 'Что указать в обращении', html: `<ul><li>Адрес страницы или название шаблона.</li><li>Описание нарушения, а для вопросов авторского права — сведения о правообладателе.</li><li>Ваши контакты для ответа.</li></ul><p>Отправьте обращение через ${contactRef} или на электронную почту: ${k.email}.</p>` },
      ],
    },
  };

  return {
    about: {
      nav: 'About us', type: 'AboutPage',
      title: 'About Baddy site builder — a website builder made in Jakarta',
      description: 'Meet the people behind Baddy site builder: designers, developers and SEO specialists building a website builder that leaves your site and its code with you.',
      h1: 'Professional websites for everyone, with code you own',
      lead: 'Baddy site builder is a website builder that runs on your own device. We started in Jakarta in 2025, and the people behind it have spent years designing websites, online stores and digital products.',
      sections: [
        { h2: 'Who we are', html: `<p>We are a small company with an experienced team. Our head office is in ${office}, and our users are spread around the world: freelancers, small shops and agencies that build sites for their clients. Every template, quality check and export format comes from people who have launched real projects and know where things tend to go wrong just before launch.</p>` },
        { h2: 'Why we built Baddy site builder', html: '<p>Most website builders rent you a site rather than give you one. Your design lives on their platform, moving away means starting over, and your visitors\' data passes through someone else\'s servers. We wanted the opposite: start from a professional template, check the site against Google\'s search guidelines, and download clean HTML, PHP or Next.js code. You can host it anywhere and keep developing it, with us or without us.</p>' },
        { h2: 'What we believe in', html: `<ul>
<li><strong>Your site belongs to you.</strong> You get open, readable code and no platform lock-in.</li>
<li><strong>Privacy by default.</strong> No sign-up, analytics, ads or trackers. Your projects stay on your device.</li>
<li><strong>Quality you can see.</strong> Before you publish, the built-in audit checks titles, descriptions, headings, alt text, contrast and links.</li>
<li><strong>AI on your terms.</strong> The assistant works with a model you run yourself, for example in Ollama or LM Studio.</li>
<li><strong>Honest pricing.</strong> A free plan with no time limit, and Pro and Studio when you need more.</li>
</ul>` },
        { h2: 'Baddy site builder in numbers', html: `<ul class="facts">
<li><strong>280+</strong> ready-made website templates</li>
<li><strong>13</strong> categories, from online stores to link-in-bio pages</li>
<li><strong>3</strong> export formats: HTML, PHP/SQLite and Next.js</li>
<li><strong>4</strong> platforms: web, Windows, iOS and Android</li>
</ul>` },
        { h2: 'Talk to us', html: `<p>We are still early, and feedback from our first users shapes what we build next. Write to us via ${contactRef} — the product team reads every message.</p>` },
      ],
    },
    features: {
      nav: 'Features', type: 'WebPage',
      title: 'Baddy site builder features: templates, SEO audit, code export',
      description: 'Build a website from 280+ templates, edit it visually, check it against Google search guidelines and export clean HTML, PHP or Next.js code for your own hosting.',
      h1: 'Build a website, check it and take the code with you',
      lead: 'Baddy site builder gives you everything you need to launch: professional templates, a visual editor, an SEO audit and export to clean code. The result is a fast site that search engines understand and that is entirely yours.',
      sections: [
        { id: 'templates', h2: '280+ website templates in 13 categories', html: '<p>Online stores, B2B companies, SaaS products, agencies, restaurants and cafés, clinics, real estate, schools and courses, events, portfolios, blogs, landing pages and link-in-bio pages. Each template is a finished multi-page site with a well-planned structure, not a single mock-up, and you can open a live demo on phone, tablet and desktop before you start.</p>' },
        { id: 'editor', h2: 'A visual editor for beginners and professionals', html: '<p>Simple start lets you change texts, photos, prices and contact details, pick a colour theme, and reorder or hide sections without breaking the layout. Flexible editing, free on every plan, adds pages and sections, layout variants, spacing, site colours, separate visibility on phones, custom attributes and JSON. Everything saves automatically, and project snapshots let you go back to an earlier version at any time.</p>' },
        { id: 'ai', h2: 'An AI writing assistant that runs on your computer', html: '<p>The assistant drafts section copy, SEO titles and descriptions, and alt text for images. On Pro and Studio it can also build a first version of a site from a short brief and translate it into other languages. It connects to a model you run yourself, such as Ollama or LM Studio, so your texts never pass through our servers — we don\'t have any.</p>' },
        { id: 'qa', h2: 'An SEO audit based on Google Search guidelines', html: '<p>Before you publish, the built-in audit looks for missing or duplicate titles and descriptions, empty alt text, headings out of order, broken links, low contrast and oversized images. On Pro and Studio, Auto-Fix corrects whatever can be fixed automatically and runs the check again. Anything that needs your decision, such as your domain or contact details, stays in the report with a clear explanation.</p>' },
        { id: 'export', h2: 'Export to clean, readable code', html: '<ul><li><strong>HTML5 + Tailwind CSS + JS</strong> — on every plan, including Free.</li><li><strong>HTML + PHP/SQLite</strong> — for standard shared hosting with forms and data (Pro).</li><li><strong>Next.js (App Router + TypeScript)</strong> — for development teams (Studio).</li></ul><p>Every export is a ZIP archive with the site, a README and upload instructions. <a href="../example-prism.html">Download an example archive</a> to see exactly what you get.</p>' },
        { id: 'publish', h2: 'Publishing and your own domain', html: '<p>A step-by-step wizard helps you upload the site to your hosting provider and checks your domain\'s DNS records, so you know when the site is ready to go live. Once it is published, the site runs on your hosting and does not depend on us.</p>' },
        { id: 'admin', h2: 'An admin panel for businesses and clients', html: '<p>With Pro and Studio, your site gets an /admin panel for content, catalogue and news, SEO settings, leads and backups. Studio adds white-label so you can hand the admin panel over to a client under their own brand.</p>' },
        { id: 'privacy', h2: 'Privacy built into the product', html: '<p>No sign-up, analytics, ads or trackers. Projects, backups and settings stay on your device and nowhere else. <a href="../privacy/">Read our Privacy Policy</a>.</p>' },
        { id: 'platforms', h2: 'Web, Windows, iOS and Android', html: '<p>Work in your browser or in the desktop and mobile apps, and move a project between devices with a project file. The editor also works offline: it only goes online for actions you start yourself, such as a purchase or a domain check.</p>' },
      ],
    },
    pricing: {
      nav: 'Pricing', type: 'WebPage',
      title: 'Baddy site builder pricing: Free, Pro and Studio plans',
      description: 'Build your website for free, with no time limit and no card. Compare the Free, Pro and Studio plans: number of sites, export formats, Auto-Fix and admin panel.',
      h1: 'Plans and pricing: start free, upgrade when you need to',
      lead: 'The Free plan has no time limit and doesn\'t ask for a card. Choose Pro or Studio when you need PHP or Next.js export, Auto-Fix or an admin panel.',
      sections: [
        { h2: 'Compare plans', html: `<div class="plans">
<section><h3>Free</h3><p class="price">$0</p><ul><li>2 sites, any number of languages</li><li>Simple start and Flexible editing</li><li>HTML5 + Tailwind CSS + JS export</li><li>AI on your own model: copy, SEO tags, alt text</li><li>Full SEO and quality audit</li><li>Publishing and domain wizard, ZIP download</li></ul></section>
<section><h3>Pro</h3><p class="price">$180 a year (≈ $15 a month)<br><small>or $19 billed monthly</small></p><ul><li>7 sites, any number of languages</li><li>Everything in Free</li><li>HTML + PHP/SQLite export with /admin</li><li>AI site from a brief, plus translation</li><li>Auto-Fix with a second check</li><li>No "Built with Baddy site builder" badge</li></ul></section>
<section><h3>Studio</h3><p class="price">$348 a year (≈ $29 a month)<br><small>or $39 billed monthly</small></p><ul><li>Unlimited sites and languages</li><li>Everything in Pro</li><li>Next.js project export</li><li>White-label /admin panel for your clients</li><li>Priority support</li></ul></section>
</div><p class="note">Prices are shown in US dollars for reference. For direct web and desktop purchases, <strong>Paddle (Paddle.com)</strong> acts as our <strong>Merchant of Record</strong> and shows the final price in your currency including applicable taxes (VAT / sales tax) at checkout. On iOS and Android, the App Store and Google Play show the final local price.</p>` },
        { h2: 'How payment works', html: '<ul><li><strong>Web and desktop (direct purchases):</strong> checkout, tax calculation, invoicing, billing and refunds are handled by our <strong>Merchant of Record, Paddle (Paddle.com)</strong>. Direct purchases include a 14-day right of withdrawal (refund).</li><li><strong>iOS and Android:</strong> purchases are processed by the App Store or Google Play; refunds are handled by Apple or Google under their own policies.</li><li>A subscription renews automatically until you cancel it (at least 24 hours before the end of the current period in your account or store settings). You keep access until the end of the period you have paid for.</li><li>On Windows, offline licence keys are also supported and verified locally without an internet connection.</li></ul>' },
        { h2: 'What you keep if you cancel', html: '<p>Every project and every site you have already exported. The code is yours and keeps running on your hosting whether or not you stay subscribed.</p>' },
      ],
    },
    help: {
      nav: 'Help Center', type: 'FAQPage',
      title: 'How to build and publish a website — Baddy site builder Help',
      description: 'Step-by-step guides: pick a template, edit it, run the SEO audit, export a ZIP and publish the site on your own domain. Plus answers to common questions.',
      h1: 'Help Center: from template to live website',
      lead: 'Short, practical guides that take you from choosing a template to a published site, plus answers to the questions we hear most often.',
      sections: [
        { id: 'start', h2: 'How to build a website, step by step', html: '<ol><li>Open the catalogue and choose a template for your type of business. Open its demo to see every page on phone and desktop.</li><li>Click "Use template" and choose Simple start or Flexible editing — you can switch at any time.</li><li>Replace the texts, photos, prices and contact details with your own. Everything in a template is placeholder content.</li><li>Run the quality check and fix whatever it reports.</li><li>Export the site as a ZIP archive.</li></ol>' },
        { id: 'publish', h2: 'How to publish your website', html: '<ol><li>Unzip the archive and read the README.md file inside.</li><li>Upload the files to your hosting. Any static hosting works for the HTML version; the PHP version needs hosting with PHP support.</li><li>Use the domain wizard to check your DNS records and connect your domain.</li><li>Open your live site and add it to Google Search Console so Google can find and index it sooner.</li></ol>' },
        { id: 'seo', h2: 'SEO checklist before you launch', html: '<ul><li>Every page has its own title and meta description.</li><li>One H1 per page, with H2 and H3 headings in a logical order.</li><li>Descriptive alt text on every meaningful image.</li><li>No broken links, and text that is easy to read against its background.</li><li>Real contact details and completed legal pages (privacy policy, terms).</li><li>Compressed images and pages that load quickly on a phone.</li></ul>' },
        { id: 'purchases', h2: 'Purchases and restoring them', html: '<p>Bought a subscription or Lifetime on another device with the same App Store or Google Play account? Open Plans and tap "Restore Purchases". On Windows, enter your licence key under "Key". To cancel a subscription, go to the subscription settings of your store.</p>' },
      ],
      faq: [
        ['Do I need an account?', 'No. Baddy site builder works without sign-up, and your projects are stored on your own device.'],
        ['Can I build a website for free?', 'Yes. The Free plan has no time limit and lets you build and export two sites. Pro and Studio add more sites, PHP and Next.js export, Auto-Fix and an admin panel.'],
        ['Who owns the website I build?', 'You do. You download the full source code as a ZIP and can host it with any provider, without us.'],
        ['Do I need to know how to code?', 'No. You edit texts, photos and sections visually. If you are a developer, the export gives you clean HTML, PHP or Next.js code to keep working on.'],
        ['Can I use my own domain?', 'Yes. Upload the site to your hosting and connect your domain; the domain wizard checks the DNS records for you.'],
        ['Where are my projects stored?', 'Only on your device — in the browser or in the app folder. We never receive them, so keep backups of important projects.'],
        ['How does the AI assistant work?', 'It talks to a model you run yourself, for example in Ollama or LM Studio. If you point it to a server that is not on your own computer, the app asks for your permission first.'],
        ['Will my site do well in search?', 'Templates use clean, semantic markup, and the built-in audit checks titles, descriptions, headings, alt text, links and contrast before you publish. Rankings still depend on your content and your competition, so nobody can honestly promise the top spot.'],
        ['Can I build websites for clients?', 'Yes. Studio adds an admin panel and white-label, and the Next.js export suits development teams.'],
        ['Does Baddy site builder work offline?', 'Yes. It only needs a connection for actions you start yourself: a purchase, a domain check or a remote AI server.'],
      ],
    },
    contact: {
      nav: 'Contact', type: 'ContactPage',
      title: 'Contact Baddy site builder — support and head office in Jakarta',
      description: 'Questions about the website builder, pricing, purchases, partnerships or privacy? Get in touch with the Baddy site builder team. Head office: Jakarta, Indonesia.',
      h1: 'Contact us',
      lead: 'Questions about the product or pricing, ideas, partnership proposals or privacy requests — we read every message.',
      sections: [
        { h2: 'Head office', html: `<p>${office}</p>` },
        { h2: 'Email and phone', html: `<dl><dt>Email</dt><dd>${k.email}</dd><dt>Phone</dt><dd>${k.phone}</dd></dl>` },
        { id: 'social', h2: 'Social media', html: `<p>News, new templates and examples of sites built with Baddy site builder on our Instagram: ${k.instagram}.</p>` },
        { h2: 'Help us help you faster', html: '<ul><li>Tell us your platform: web, Windows, iOS or Android.</li><li>Describe the steps that led to the problem and attach a screenshot.</li><li>For a purchase question, name the store and the purchase date. Never send payment details.</li></ul>' },
      ],
    },
    privacy: {
      nav: 'Privacy Policy', type: 'WebPage',
      title: 'Baddy site builder Privacy Policy',
      description: 'How Baddy site builder handles data: no accounts, analytics or ads, and your projects stay on your device. Purchases, AI, data retention and your rights.',
      h1: 'Privacy Policy',
      lead: `${updated}. The short version: no accounts, no analytics, no ads and no trackers. Your projects stay on your device.`,
      sections: [
        { h2: '1. Who we are', html: `<p>The Baddy site builder team ("we") develops the Baddy site builder app for the web, Windows, iOS and Android. Head office: ${office}. This policy covers this website and the Baddy site builder apps.</p>` },
        { h2: '2. What we do not collect', html: '<p>We require no sign-up and use no analytics, advertising, trackers or crash reports sent to us. We have no servers that receive your projects, texts or images.</p>' },
        { h2: '3. Data on your device', html: '<ul><li>Projects, backups and settings are stored only on your device: in browser storage (IndexedDB, localStorage) or in the app folder.</li><li>Exported ZIP archives are saved wherever you choose.</li><li>We cannot view or delete this data remotely, because we never receive it.</li></ul>' },
        { h2: '4. Network connections — only when you act', html: '<ul><li><strong>The AI assistant</strong> sends your prompt and site texts only to the server address you enter (your own computer by default). Before it sends anything to an external server, the app asks for your permission.</li><li><strong>Direct web and desktop purchases</strong> are processed by our <strong>Merchant of Record, Paddle (Paddle.com)</strong>. Paddle collects and processes payment and tax information to handle checkout, invoicing and refunds under its own privacy notice; we receive only subscription status, transaction identifiers and your email address for activation and notices.</li><li><strong>Purchases on iOS and Android</strong> are processed by Apple or Google, and the subscription status by our billing provider RevenueCat (purchase history and an anonymous ID). This is not linked to your identity and is never sold.</li><li><strong>The domain wizard</strong> makes DNS lookups via Cloudflare DNS-over-HTTPS and checks whether the domain you enter is reachable.</li><li><strong>Windows licence keys</strong> are verified offline on your computer.</li></ul>' },
        { h2: '5. Hosting of this website', html: '<p>This website is hosted on GitHub Pages (GitHub, Inc.). Like any web server, GitHub may process technical logs, including IP addresses, to operate and secure the service under its own privacy statement. The export example pages load Google Fonts, so your browser shares your IP address with Google when you open them.</p>' },
        { h2: '6. Legal bases', html: '<p>We process minimal purchase data to perform our contract with you and unlock the features you have paid for; network features run with your consent. We comply with Indonesia\'s Personal Data Protection Law (UU PDP No. 27/2022) and, for users in the EU, with the GDPR where it applies.</p>' },
        { h2: '7. Retention and deletion', html: '<p>Data on your device stays there until you delete the project (Projects → Delete), clear the site data in your browser or uninstall the app. Statutory payment and tax records for direct purchases are retained by Paddle (Merchant of Record) as required by law. Mobile purchase records are kept by Apple and Google under their own policies, and RevenueCat keeps the anonymous purchase status for as long as it is needed to provide the subscription and meet legal obligations; contact us to request deletion.</p>' },
        { h2: '8. Your rights', html: `<p>You can ask how your data is processed and request its correction, deletion or restriction, or withdraw your consent. To stop purchase processing, cancel the subscription in your store settings. If you believe your rights have been violated, you can complain to the data protection authority in your country. Send requests via ${contactRef}.</p>` },
        { h2: '9. Selling data and children', html: '<p>We do not sell personal data or share it for advertising. The service is not directed to children and collects no data from them.</p>' },
        { h2: '10. Changes to this policy', html: '<p>If we change this policy, the new version will appear on this page with a new date. We will announce material changes in the app.</p>' },
        { h2: '11. Contact', html: `<p>Send privacy questions via ${contactRef}. Email: ${k.email}.</p>` },
      ],
    },
    terms: {
      nav: 'Terms of Use', type: 'WebPage',
      title: 'Baddy site builder Terms of Use',
      description: 'Terms of Use for Baddy site builder: plans and subscriptions, rights to your sites and our templates, acceptable use, AI, liability and governing law.',
      h1: 'Terms of Use',
      lead: `${updated}. By using the Baddy site builder website or apps, you agree to these terms.`,
      sections: [
        { h2: '1. The service', html: '<p>Baddy site builder lets you create, check and export websites on your own device. It is available in the browser and as apps for Windows, iOS and Android.</p>' },
        { h2: '2. Your websites and code', html: '<p>Your projects and exported files belong to you. You may use the exported code for your own websites and for your clients\' websites. You may not redistribute Baddy site builder templates as a standalone product, such as a template pack or a theme for sale.</p>' },
        { h2: '3. Demo content', html: '<p>Texts, prices, reviews, names and images in templates are examples. Before publishing, replace them with your own material or material you have the rights to, and give accurate information about your business.</p>' },
        { h2: '4. Acceptable use', html: '<p>You may not use Baddy site builder to create websites that break the law or infringe the rights of others, including phishing and fraud, malicious code, impersonating another company or person, illegal content, copyright or trademark infringement, and spam. We may refuse support and licences if these rules are broken.</p>' },
        { h2: '5. Plans, billing and subscriptions', html: '<ul><li>Free — no payment and no time limit (2 editable sites, HTML export with the Built with Baddy site builder badge).</li><li>Pro (7 sites, PHP/SQLite export with /admin) and Studio (unlimited sites, Next.js export, white-label) — monthly or yearly subscriptions that renew automatically.</li><li>Previously purchased Lifetime licences (no longer offered to new buyers) remain honoured under their original terms (Studio features for one user and 1.x updates).</li><li><strong>Direct web and desktop purchases:</strong> orders are processed by <strong>Paddle (Paddle.com)</strong> as our <strong>Merchant of Record</strong> (checkout, taxes, invoicing, renewals and refunds). Direct purchases include a 14-day right of withdrawal (refund) from the date of purchase.</li><li><strong>Mobile purchases:</strong> payment is charged to your App Store or Google Play account, and refunds are handled by Apple or Google under their own policies. A subscription renews automatically unless cancelled at least 24 hours before the end of the current period. You keep access until the end of the period you have paid for.</li></ul>' },
        { h2: '6. Windows licence keys', html: '<p>A key activates the Windows app offline. A key is personal and may be used by one person on their own devices. A subscription key expires on the date encoded in the key.</p>' },
        { h2: '7. AI assistant', html: '<p>The assistant only works with an AI server that you run or choose. We do not provide the model and do not see its output. Review generated texts before you publish them.</p>' },
        { h2: '8. Your responsibility', html: '<p>You are responsible for the websites you create and publish: their texts, images and legal pages, and compliance with the privacy, cookie and consumer protection laws that apply to your site.</p>' },
        { h2: '9. Intellectual property', html: '<p>The app, the Baddy site builder brand, the interface design and the templates belong to us or our licensors. Third-party open-source components are distributed under their own licences, which are listed in the app.</p>' },
        { h2: '10. No warranty and limitation of liability', html: '<p>The service is provided "as is". To the extent permitted by law, we are not liable for indirect damages or lost data. Keep backups of important projects; the app also creates automatic snapshots. Nothing in these terms limits consumer rights that cannot be limited by law.</p>' },
        { h2: '11. Governing law', html: '<p>These terms are governed by the laws of the Republic of Indonesia. This does not deprive you of the protection given by the mandatory laws of your country of residence.</p>' },
        { h2: '12. Changes and contact', html: `<p>We may update these terms; the new version will appear on this page with its date. Send questions via ${contactRef}.</p>` },
      ],
    },
    cookies: {
      nav: 'Cookies & storage', type: 'WebPage',
      title: 'Baddy site builder Cookie and Storage Policy',
      description: 'Baddy site builder uses no advertising or analytics cookies. What the editor stores in your browser, how to change your cookie choice and how to delete the data.',
      h1: 'Cookies and storage',
      lead: `${updated}. We use no advertising, analytics or third-party tracking cookies.`,
      sections: [
        { h2: 'What we store in your browser', html: `<p>So that the editor works without an account and offline, Baddy site builder saves data in your browser's storage. This data is never sent to us.</p>
<table><thead><tr><th>What</th><th>Where</th><th>Why</th><th>How long</th></tr></thead><tbody>
<tr><td>Projects and backups</td><td>IndexedDB</td><td>To keep your websites</td><td>Until you delete them</td></tr>
<tr><td>Language and settings</td><td>localStorage</td><td>To remember your preferences</td><td>Until you delete them</td></tr>
<tr><td>Editor mode</td><td>localStorage</td><td>To open a project in the mode you chose</td><td>Until you delete it</td></tr>
<tr><td>Your cookie choice</td><td>localStorage</td><td>So we don't ask on every visit</td><td>Until you change or delete it</td></tr>
</tbody></table>` },
        { id: 'choice', h2: 'Your choice', html: `<p>On your first visit, we ask whether you allow optional cookies or want only the necessary ones. Right now we use no optional cookies at all — no analytics and no advertising — so the site works the same whichever you choose. If we ever add optional cookies, they will only run with your permission. The storage listed above is strictly necessary for features you start yourself, so it does not require consent.</p>
${resetConsent('Change my choice', 'Done. We will ask again the next time you open the home page.')}` },
        { h2: 'Third-party services', html: '<p>GitHub Pages hosting may set technical parameters to protect the service. The export example pages load Google Fonts. Websites built with Baddy site builder contain none of our trackers. If you add analytics or advertising to your own site, you will need your own consent banner.</p>' },
        { h2: 'How to delete the data', html: '<p>Delete a project in Projects or clear the site data in your browser settings. Note that clearing it removes your projects permanently, so make a backup or export your site first.</p>' },
      ],
    },
    accessibility: {
      nav: 'Accessibility', type: 'WebPage',
      title: 'Baddy site builder Accessibility Statement',
      description: 'How we make Baddy site builder and the sites built with it accessible: a WCAG 2.2 AA target, keyboard support, contrast and alt text. Tell us about any barriers.',
      h1: 'Accessibility statement',
      lead: `${updated}. We want Baddy site builder, and the websites built with it, to work for everyone, including people with disabilities.`,
      sections: [
        { h2: 'Our target', html: '<p>We aim to meet WCAG 2.2 at level AA. The website and apps partially conform, and we keep testing and improving the interface.</p>' },
        { h2: 'What we have done', html: '<ul><li>Full keyboard operation and a clearly visible focus indicator.</li><li>AA text contrast on the home page and in the footer.</li><li>Semantic markup: headings, landmarks and button labels.</li><li>Support for the system "Reduce motion" setting.</li><li>The quality audit checks alt text, contrast and heading structure in your websites.</li></ul>' },
        { h2: 'Known limitations', html: '<p>Some demo templates contain images without set dimensions and links with insufficient contrast. The audit before export points these out so you can fix them.</p>' },
        { h2: 'Feedback', html: `<p>If you run into a barrier, write to us via ${contactRef}. Tell us the page, your device and any assistive technology you use, and we will do our best to fix it quickly.</p>` },
      ],
    },
    'report-abuse': {
      nav: 'Report abuse', type: 'WebPage',
      title: 'Report abuse — Baddy site builder',
      description: 'How to report phishing, fraud, copyright infringement or other abuse involving Baddy site builder or a website built with it.',
      h1: 'Report abuse',
      lead: 'We do not allow Baddy site builder to be used for fraud, phishing, spreading malicious code or infringing the rights of others.',
      sections: [
        { h2: 'A website built with Baddy site builder', html: '<p>Websites built with Baddy site builder are hosted by their owners on their own hosting. We do not store those websites and cannot take them down ourselves. To stop abuse quickly, contact that website\'s hosting provider or domain registrar. You can also write to us: if the owner breaks our terms, we will refuse them support and licences.</p>' },
        { h2: 'Our website and templates', html: '<p>If you believe material on this website or in our templates infringes your rights, let us know. We will review your report and remove or replace the material where needed.</p>' },
        { h2: 'What to include', html: `<ul><li>The page address or the template name.</li><li>A description of the issue and, for copyright, details of the rights holder.</li><li>Your contact details so we can reply.</li></ul><p>Send your report via ${contactRef} or by email: ${k.email}.</p>` },
      ],
    },
  };
}
