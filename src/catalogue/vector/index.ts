import { BOUND_VARIANTS, buildTemplate, SECTIONS, type FieldDef, type FieldKind, type Section, type SectionType, type TemplateInfo } from '../../core';
import { VARIANT_RENDERERS } from '../../core/sections/variants';
import { createVectorRenderers } from './render';
import browser from './browser.js?raw';
import fonts from './fonts.css.txt?raw';
import styles from './styles.css.txt?raw';

export const vectorId = 'vector-b2b';
const variant = 'vector';

type L = Parameters<Parameters<typeof buildTemplate>[0]>[0];
type Decl = ReturnType<Parameters<typeof buildTemplate>[0]>;

const attrs = (id: string): Section['attrs'] => ({ id, className: '', data: {} });
const sec = (type: SectionType, v: string, props: Record<string, unknown>, id?: string, style?: Partial<Section['style']>): [SectionType, Partial<Section>] =>
  [type, { variant: v, props, ...(id ? { attrs: attrs(id) } : {}), ...(style ? { style: { background: 'background', paddingY: 'lg', columns: 1, align: 'left', ...style } } : {}) }];
const card = (icon: string, L: L, en: string, ru: string, ten: string, tru: string) => ({ icon, title: L(en, ru), text: L(ten, tru) });

function draft(L: L): Decl {
  const link = (en: string, ru: string, href: string) => ({ label: L(en, ru), href });
  const plan = (en: string, ru: string, price: string, ten: string, tru: string, features: [string, string], cta: [string, string], featured = false) => ({
    name: L(en, en === ru ? en : ru), text: L(ten, tru), price: L(price, price), period: L('/ month', '/ мес'), features: L(features[0], features[1]), cta: link(cta[0], cta[1], '#demo'), featured,
  });
  const col = (en: string, ru: string, links: [string, string, string][]) => ({ title: L(en, ru), links: links.map(([a, b, href]) => ({ label: L(a, b), href })) });
  return {
    id: vectorId, name: 'Vector', preset: 'paper', orgType: 'Organization',
    org: { email: '', phone: '' },
    forms: [{
      id: 'demo-request',
      fields: [
        { name: 'name', type: 'text', label: L('Name', 'Имя'), required: true, maxLength: 120 },
        { name: 'email', type: 'email', label: L('Work email', 'Рабочий email'), required: true, maxLength: 200 },
        { name: 'company', type: 'text', label: L('Company', 'Компания'), required: true, maxLength: 160 },
        { name: 'size', type: 'select', label: L('Company size', 'Размер компании'), required: true, maxLength: 20, options: ['1–50', '51–250', '251–1000', '1000+'] },
        { name: 'message', type: 'textarea', label: L('Message', 'Сообщение'), required: false, maxLength: 2000 },
        { name: 'consent', type: 'checkbox', label: L('I agree to the processing of my personal data', 'Я согласен на обработку персональных данных'), required: true, maxLength: 10 },
      ],
      submitLabel: L('Request a demo', 'Запросить демо'),
      successMessage: L('Request sent. We will contact you within one business day.', 'Заявка отправлена. Мы свяжемся с вами в течение рабочего дня.'),
      endpoint: '', notifyEmail: '',
    }],
    themePatch: { colors: { background: '#F6F7F9', surface: '#FFFFFF', text: '#0B1220', primary: '#1D4ED8', accent: '#F5A524', secondary: '#0B1220', muted: '#5B6475' } },
    nav: [['#modules', 'Product', 'Продукт'], ['#roi', 'ROI calculator', 'Калькулятор'], ['#pricing', 'Pricing', 'Тарифы'], ['#security', 'Security', 'Безопасность'], ['#faq', 'FAQ', 'FAQ']],
    header: { variant, props: { logoText: L('Vector', 'Vector'), signIn: link('Sign in', 'Войти', '#'), cta: link('Request a demo', 'Запросить демо', '#demo') } },
    footer: {
      variant,
      props: {
        brand: L('Vector', 'Vector'),
        text: L('Procurement platform for companies: requests, approvals and suppliers in one place.', 'Платформа закупок для компаний: заявки, согласования и поставщики в одном месте.'),
        columns: [
          col('Product', 'Продукт', [['Requests', 'Заявки', '#modules'], ['Approvals', 'Согласования', '#modules'], ['Suppliers', 'Поставщики', '#modules'], ['Analytics', 'Аналитика', '#modules']]),
          col('Company', 'Компания', [['ROI calculator', 'ROI-калькулятор', '#roi'], ['Pricing', 'Тарифы', '#pricing'], ['Security', 'Безопасность', '#security'], ['FAQ', 'Вопросы', '#faq']]),
          col('Contact', 'Контакты', [['Request a demo', 'Запросить демо', '#demo']]),
        ],
        copyright: L('All rights reserved.', 'Все права защищены.'),
        legalLinks: [link('Privacy policy', 'Политика конфиденциальности', '#'), link('Terms of use', 'Условия использования', '#')],
      },
    },
    pages: [{
      slug: '',
      title: ['Vector — procurement platform for B2B teams', 'Vector — платформа закупок для B2B-команд'],
      description: ['Requests, approvals and suppliers in one workspace. Calculate your savings and request a demo.', 'Заявки, согласования и поставщики в одном окне. Посчитайте экономию и запросите демо.'],
      sections: [
        sec('hero', variant, {
          badgeTag: L('NEW', 'NEW'), eyebrow: L('Smart approvals in 2.0', 'Умные согласования 2.0'),
          heading: L('Procurement that runs at the speed of', 'Закупки, которые работают со скоростью'), headingAccent: L('your business', 'вашего бизнеса'),
          subheading: L('Collect requests, approve spend and manage suppliers in one workspace — without spreadsheets and endless email chains.', 'Собирайте заявки, согласовывайте расходы и управляйте поставщиками в одном окне — без таблиц и бесконечных цепочек писем.'),
          primaryCta: link('Request a demo', 'Запросить демо', '#demo'), secondaryCta: link('Calculate savings', 'Посчитать экономию', '#roi'),
          trust: L('No credit card required\nLaunch in 14 days\nSSO and audit log included', 'Без банковской карты\nЗапуск за 14 дней\nSSO и журнал действий в комплекте'),
          mockTitle: L('Vector · Procurement', 'Vector · Закупки'),
          metrics: [{ label: L('Spend under management', 'Под управлением'), value: L('842', '842'), unit: L('M ₽', 'млн ₽') }, { label: L('Average approval', 'Среднее согласование'), value: L('1.4', '1,4'), unit: L('days', 'дня') }],
          chartTitle: L('Savings by week', 'Экономия по неделям'), chartNote: L('12 weeks', '12 недель'), chartData: L('32, 41, 38, 52, 49, 63, 58, 72, 69, 84, 91, 104', '32, 41, 38, 52, 49, 63, 58, 72, 69, 84, 91, 104'),
          queueTitle: L('Approval queue', 'Очередь согласований'),
          queue: [
            { title: L('Laptops, 40 pcs', 'Ноутбуки, 40 шт.'), meta: L('IT · 4.2 M ₽', 'ИТ · 4,2 млн ₽') },
            { title: L('Warehouse racks', 'Стеллажи для склада'), meta: L('Logistics · 1.8 M ₽', 'Логистика · 1,8 млн ₽') },
            { title: L('Office renovation', 'Ремонт офиса'), meta: L('Admin · 6.5 M ₽', 'АХО · 6,5 млн ₽') },
          ],
          approveLabel: L('Approve', 'Согласовать'), emptyText: L('All requests are approved. Nice work!', 'Все заявки согласованы. Отличная работа!'),
        }),
        sec('logos', variant, { heading: L('Trusted by 1,200+ companies', 'Более 1 200 компаний уже работают в Vector'), items: ['Nordline', 'Aurum Retail', 'Tessar Group', 'Kovalent', 'Brightpath', 'Orbis Pharma', 'Stroyinvest', 'Meridian'].map((n) => ({ name: L(n, n) })) }, undefined, { paddingY: 'sm', align: 'center' }),
        sec('process', variant, {
          eyebrow: L('Product modules', 'Модули продукта'), heading: L('Everything procurement needs, in one place', 'Всё, что нужно закупкам, — в одном месте'),
          modules: [
            { name: L('Requests', 'Заявки'), title: L('One entry point for every purchase', 'Единая точка входа для любой закупки'), text: L('Employees file a request in two minutes; the system routes it to the right owner.', 'Сотрудник оформляет заявку за две минуты, а система сама отправляет её нужному ответственному.'), points: L('Request templates by category\nAutomatic budget check\nStatus visible to everyone involved', 'Шаблоны заявок по категориям\nАвтоматическая проверка бюджета\nСтатус виден всем участникам'), flow: L('Request\nBudget check\nApproval\nOrder', 'Заявка\nПроверка бюджета\nСогласование\nЗаказ') },
            { name: L('Approvals', 'Согласования'), title: L('Approvals that take hours, not weeks', 'Согласования за часы, а не недели'), text: L('Flexible routes by amount, department and category with reminders and delegation.', 'Гибкие маршруты по сумме, подразделению и категории с напоминаниями и делегированием.'), points: L('Parallel and sequential routes\nApprove from your phone\nFull history of decisions', 'Параллельные и последовательные маршруты\nСогласование с телефона\nПолная история решений'), flow: L('Manager\nFinance\nSecurity\nDirector', 'Руководитель\nФинансы\nБезопасность\nДиректор') },
            { name: L('Suppliers', 'Поставщики'), title: L('A supplier base you can trust', 'База поставщиков, которой можно доверять'), text: L('Onboarding, verification and ratings of suppliers with documents and contracts at hand.', 'Онбординг, проверка и рейтинг поставщиков — документы и договоры всегда под рукой.'), points: L('Automatic counterparty checks\nTenders and price comparison\nContracts and expiry alerts', 'Автоматическая проверка контрагентов\nТендеры и сравнение цен\nДоговоры и напоминания о сроках'), flow: L('Invite\nVerification\nRating\nContract', 'Приглашение\nПроверка\nРейтинг\nДоговор') },
            { name: L('Analytics', 'Аналитика'), title: L('Spend you can finally see', 'Расходы, которые наконец видно'), text: L('Dashboards by category, supplier and department show where the money goes and where it can be saved.', 'Дашборды по категориям, поставщикам и подразделениям показывают, куда уходят деньги и где можно сэкономить.'), points: L('Savings report in one click\nBudget vs. actual\nExport to Excel and BI', 'Отчёт об экономии в один клик\nПлан против факта\nВыгрузка в Excel и BI'), flow: L('Data\nDashboard\nInsight\nSaving', 'Данные\nДашборд\nВывод\nЭкономия') },
          ],
        }, 'modules'),
        sec('features', `${variant}`, {
          eyebrow: L('Benefits', 'Преимущества'), heading: L('Control without bureaucracy', 'Контроль без бюрократии'),
          bigValue: L('−18%', '−18%'),
          items: [
            card('chart', L, 'Average savings on purchases', 'Средняя экономия на закупках', 'Our customers cut procurement costs in the first year thanks to tenders and transparent prices.', 'Клиенты снижают затраты на закупки уже в первый год благодаря тендерам и прозрачным ценам.'),
            card('bolt', L, 'Fast launch', 'Быстрый запуск', 'Ready integrations and import of suppliers.', 'Готовые интеграции и импорт поставщиков.'),
            card('shield', L, 'Spend control', 'Контроль расходов', 'Limits and budgets on every request.', 'Лимиты и бюджеты на каждой заявке.'),
            card('users', L, 'Roles and access', 'Роли и доступы', 'Rights by department and category.', 'Права по подразделениям и категориям.'),
            card('cpu', L, 'Integrations', 'Интеграции', '1C, SAP, ERP and e-signature.', '1С, SAP, ERP и электронная подпись.'),
            card('clock', L, 'Audit trail', 'История действий', 'Every decision is logged and exportable.', 'Каждое решение фиксируется и выгружается.'),
          ],
        }, 'features'),
        sec('features', `${variant}-calculator`, {
          eyebrow: L('ROI calculator', 'ROI-калькулятор'), heading: L('Calculate what Vector saves you', 'Посчитайте, сколько экономит Vector'),
          intro: L('Move the sliders — the estimate updates instantly.', 'Двигайте ползунки — расчёт обновляется сразу.'),
          currency: L('₽', '₽'),
          inputs: [
            { key: 'spend', label: L('Annual procurement volume', 'Годовой объём закупок'), min: 50000000, max: 2000000000, step: 10000000, value: 400000000, unit: L('', ''), format: 'money' },
            { key: 'staff', label: L('Employees', 'Сотрудников'), min: 10, max: 2000, step: 10, value: 250, unit: L('people', 'чел.'), format: 'number' },
            { key: 'requests', label: L('Requests per month', 'Заявок в месяц'), min: 100, max: 10000, step: 100, value: 1200, unit: L('requests', 'заявок'), format: 'number' },
          ],
          consts: [{ key: 'rate', value: 0.07 }, { key: 'minutes', value: 36 }, { key: 'hourCost', value: 1000 }, { key: 'setup', value: 2400000 }, { key: 'seat', value: 18000 }],
          results: [
            { label: L('Savings per year', 'Экономия в год'), formula: 'spend*rate + requests*12*minutes/60*hourCost', format: 'money' },
            { label: L('Hours saved', 'Сэкономлено часов'), formula: 'requests*12*minutes/60', format: 'hours' },
            { label: L('Payback', 'Окупаемость'), formula: '(setup + staff*seat) / ((spend*rate + requests*12*minutes/60*hourCost) / 12)', format: 'months' },
          ],
          note: L('Estimate based on average customer results. Edit the formula in the editor.', 'Оценка основана на средних результатах клиентов. Формулу можно изменить в редакторе.'),
          cta: link('Get the calculation', 'Получить расчёт', '#demo'), ctaPrefix: L('Please prepare a calculation. My estimate:', 'Прошу подготовить расчёт. Моя оценка:'),
        }, 'roi'),
        sec('testimonials', variant, {
          quote: L('We moved all purchases to Vector in a month. Approvals that took two weeks now take a day.', 'Мы перевели все закупки в Vector за месяц. Согласования, которые занимали две недели, теперь проходят за день.'),
          author: L('Irina Sokolova', 'Ирина Соколова'), role: L('Procurement Director', 'Директор по закупкам'), company: L('Nordline', 'Nordline'),
          kpis: [{ value: L('−21%', '−21%'), label: L('procurement costs', 'затрат на закупки') }, { value: L('6×', '6×'), label: L('faster approvals', 'быстрее согласования') }, { value: L('100%', '100%'), label: L('spend transparency', 'прозрачность расходов') }],
        }, 'cases'),
        sec('pricing', variant, {
          heading: L('Simple pricing', 'Простые тарифы'), intro: L('Pay yearly and save.', 'Платите за год и экономьте.'),
          monthLabel: L('Monthly', 'Месяц'), yearLabel: L('Yearly', 'Год'), discount: 20, popularLabel: L('Popular', 'Популярный'),
          plans: [
            plan('Start', 'Старт', '14 900 ₽', 'For small teams', 'Для небольших команд', ['Up to 25 users\nRequests and approvals\nEmail support', 'До 25 пользователей\nЗаявки и согласования\nПоддержка по email'], ['Choose Start', 'Выбрать Старт']),
            plan('Business', 'Бизнес', '49 900 ₽', 'For growing companies', 'Для растущих компаний', ['Up to 250 users\nSuppliers and tenders\nAnalytics and integrations\nPriority support', 'До 250 пользователей\nПоставщики и тендеры\nАналитика и интеграции\nПриоритетная поддержка'], ['Choose Business', 'Выбрать Бизнес'], true),
            plan('Enterprise', 'Enterprise', '149 900 ₽', 'For large organisations', 'Для крупных организаций', ['Unlimited users\nSSO and custom roles\nSLA 99.9%\nDedicated manager', 'Без ограничения пользователей\nSSO и свои роли\nSLA 99,9%\nПерсональный менеджер'], ['Contact sales', 'Связаться с отделом продаж']),
          ],
        }, 'pricing'),
        sec('features', `${variant}-security`, {
          eyebrow: L('Security', 'Безопасность'), heading: L('Your data is protected', 'Ваши данные под защитой'), intro: L('Certified processes and guarantees for companies of any size.', 'Сертифицированные процессы и гарантии для компаний любого масштаба.'),
          items: [
            card('shield', L, 'ISO 27001', 'ISO 27001', 'Information security management certified.', 'Сертифицированная система управления ИБ.'),
            card('lock', L, '152-FZ', '152-ФЗ', 'Personal data stored in Russia.', 'Персональные данные хранятся в России.'),
            card('key', L, 'SSO', 'SSO', 'SAML and OIDC single sign-on.', 'Единый вход по SAML и OIDC.'),
            card('clock', L, 'SLA 99.9%', 'SLA 99,9%', 'Guaranteed availability with compensation.', 'Гарантированная доступность с компенсацией.'),
          ],
        }, 'security', { background: 'dark' }),
        sec('faq', variant, {
          heading: L('Frequently asked questions', 'Частые вопросы'),
          items: [
            { q: L('How long does the launch take?', 'Сколько занимает запуск?'), a: L('Most teams start within 14 days: we import suppliers, configure routes and train users.', 'Большинство команд запускается за 14 дней: мы импортируем поставщиков, настраиваем маршруты и обучаем пользователей.') },
            { q: L('Can Vector integrate with our ERP?', 'Интегрируется ли Vector с нашей ERP?'), a: L('Yes. We have ready connectors for 1C, SAP and other systems, plus an open API.', 'Да. Есть готовые коннекторы для 1С, SAP и других систем, а также открытый API.') },
            { q: L('Where is the data stored?', 'Где хранятся данные?'), a: L('In certified data centres in Russia, with encryption at rest and in transit.', 'В сертифицированных ЦОД в России с шифрованием при хранении и передаче.') },
            { q: L('Can I try it before buying?', 'Можно ли попробовать до покупки?'), a: L('Request a demo and we will give you a sandbox with your sample data.', 'Запросите демо — мы подготовим песочницу с вашими примерами данных.') },
          ],
        }, 'faq'),
        sec('contact', variant, {
          eyebrow: L('Demo', 'Демо'), heading: L('See Vector in action', 'Посмотрите Vector в деле'), intro: L('Leave a request and we will show the platform on your scenario.', 'Оставьте заявку — покажем платформу на вашем сценарии.'),
          form: 'demo-request', points: L('30-minute personal demo\nCalculation of your savings\nNo obligations', 'Персональное демо на 30 минут\nРасчёт вашей экономии\nБез обязательств'),
        }, 'demo', { background: 'surface' }),
      ],
    }],
  };
}

export const vectorTemplate: TemplateInfo = {
  id: vectorId, category: 'b2b', name: { en: 'Vector — SaaS / B2B', ru: 'Vector — SaaS / B2B' },
  description: {
    en: 'A template for B2B and SaaS: a live product interface, ROI calculator, pricing and a demo request form.',
    ru: 'Шаблон для B2B и SaaS: живой интерфейс продукта, ROI-калькулятор, тарифы и форма заявки на демо.',
  },
  // The Next.js export copies the stock section renderers only, so it is not offered for this template.
  exports: ['html', 'php'],
  build(settings) {
    registerVector();
    const locale = settings?.locales?.[0] === 'ru' ? 'ru' : 'en';
    return buildTemplate(draft, { ...settings, locales: [locale, locale === 'ru' ? 'en' : 'ru'] });
  },
};

const f = (key: string, ru: string, en: string, kind: FieldKind, extra: Partial<FieldDef> = {}): FieldDef => ({ key, label: { ru, en }, kind, ...extra });

export function registerVector() {
  if (SECTIONS.hero.variants.includes(variant)) return;
  const R = createVectorRenderers(fonts + styles, browser);
  const add = (type: SectionType, v: string, render: (s: Section, ctx: never) => unknown, fields: FieldDef[]) => {
    SECTIONS[type].variants.push(v);
    SECTIONS[type].fields.push(...fields.map((x) => ({ ...x, variants: [v] })));
    (VARIANT_RENDERERS[type] ??= {})[v] = render as never;
    BOUND_VARIANTS[type] = new Set([...(BOUND_VARIANTS[type] ?? []), v]);
  };
  const item = (...fields: FieldDef[]) => fields;
  add('header', variant, R.header, [f('signIn', 'Кнопка «Войти»', 'Sign-in link', 'link')]);
  add('hero', variant, R.hero, [
    f('badgeTag', 'Метка бейджа (NEW)', 'Badge tag', 'text', { max: 12 }), f('headingAccent', 'Выделенная часть заголовка', 'Highlighted heading part', 'text', { max: 60 }),
    f('trust', 'Отметки доверия (по строке, до 3)', 'Trust marks (one per line, up to 3)', 'textarea', { max: 200 }),
    f('mockTitle', 'Название окна макета', 'Mock-up title', 'text', { max: 40 }),
    f('metrics', 'Метрики (две)', 'Metrics (two)', 'list', { maxItems: 2, item: item(f('label', 'Подпись', 'Label', 'text', { max: 40 }), f('value', 'Значение (число)', 'Value (number)', 'text', { max: 12 }), f('unit', 'Единица', 'Unit', 'text', { max: 12 })) }),
    f('chartTitle', 'Заголовок графика', 'Chart title', 'text', { max: 40 }), f('chartNote', 'Подпись графика', 'Chart note', 'text', { max: 30 }),
    f('chartData', 'Данные графика (числа через запятую)', 'Chart data (comma-separated numbers)', 'textarea', { max: 200 }),
    f('queueTitle', 'Заголовок очереди', 'Queue title', 'text', { max: 40 }),
    f('queue', 'Заявки в очереди', 'Queue requests', 'list', { maxItems: 6, item: item(f('title', 'Название', 'Title', 'text', { max: 50 }), f('meta', 'Детали', 'Details', 'text', { max: 50 })) }),
    f('approveLabel', 'Кнопка «Согласовать»', 'Approve button', 'text', { max: 20 }), f('emptyText', 'Текст пустой очереди', 'Empty queue text', 'text', { max: 80 }),
  ]);
  add('logos', variant, R.logos, []);
  add('process', variant, R.tabs, [
    f('modules', 'Вкладки модулей', 'Module tabs', 'list', { maxItems: 8, item: item(
      f('name', 'Название вкладки', 'Tab name', 'text', { max: 24 }), f('title', 'Заголовок', 'Title', 'text', { max: 80 }), f('text', 'Описание', 'Description', 'textarea', { max: 280 }),
      f('points', 'Преимущества (по строке)', 'Benefits (one per line)', 'textarea', { max: 400 }), f('flow', 'Схема процесса (шаг в строке)', 'Process flow (one step per line)', 'textarea', { max: 300 })) }),
  ]);
  add('features', variant, R.bento, [f('bigValue', 'Главный результат (крупная цифра)', 'Headline result (big figure)', 'text', { max: 10 })]);
  add('features', `${variant}-calculator`, R.calculator, [
    f('currency', 'Валюта', 'Currency', 'text', { max: 6 }),
    f('inputs', 'Ползунки', 'Sliders', 'list', { maxItems: 6, item: item(
      f('key', 'Имя в формуле', 'Formula name', 'text', { pro: true }), f('label', 'Название', 'Label', 'text', { max: 50 }), f('min', 'Минимум', 'Min', 'number'), f('max', 'Максимум', 'Max', 'number'),
      f('step', 'Шаг', 'Step', 'number'), f('value', 'По умолчанию', 'Default', 'number'), f('unit', 'Единицы', 'Units', 'text', { max: 12 }),
      f('format', 'Формат', 'Format', 'select', { options: ['number', 'money', 'hours', 'months', 'percent'] })) }),
    f('consts', 'Коэффициенты', 'Coefficients', 'list', { maxItems: 12, item: item(f('key', 'Имя в формуле', 'Formula name', 'text'), f('value', 'Значение', 'Value', 'number')) }),
    f('results', 'Результаты (первый — крупный)', 'Results (the first is large)', 'list', { maxItems: 4, item: item(
      f('label', 'Название', 'Label', 'text', { max: 50 }), f('formula', 'Формула (+ − * / скобки, имена ползунков и коэффициентов)', 'Formula (+ − * / parentheses, slider and coefficient names)', 'text'),
      f('format', 'Формат', 'Format', 'select', { options: ['money', 'hours', 'months', 'percent', 'number'] })) }),
    f('note', 'Примечание', 'Note', 'textarea', { max: 200 }), f('cta', 'Кнопка «Получить расчёт»', 'Get-estimate button', 'link'), f('ctaPrefix', 'Текст в форме перед расчётом', 'Message prefix in the form', 'text', { max: 80 }),
  ]);
  add('testimonials', variant, R.caseStudy, [
    f('quote', 'Цитата', 'Quote', 'textarea', { max: 320 }), f('author', 'Автор', 'Author', 'text', { max: 60 }), f('role', 'Должность', 'Role', 'text', { max: 60 }), f('company', 'Компания', 'Company', 'text', { max: 60 }),
    f('kpis', 'Метрики результата', 'Result metrics', 'list', { maxItems: 3, item: item(f('value', 'Значение', 'Value', 'text', { max: 10 }), f('label', 'Подпись', 'Label', 'text', { max: 40 })) }),
  ]);
  add('pricing', variant, R.pricing, [
    f('monthLabel', 'Подпись «Месяц»', 'Month label', 'text', { max: 16 }), f('yearLabel', 'Подпись «Год»', 'Year label', 'text', { max: 16 }),
    f('discount', 'Скидка за год, %', 'Yearly discount, %', 'number'), f('popularLabel', 'Метка «Популярный»', 'Popular label', 'text', { max: 20 }),
    f('plans', 'Тарифы', 'Plans', 'list', { maxItems: 4, item: item(
      f('name', 'Название', 'Name', 'text', { max: 30 }), f('text', 'Описание', 'Description', 'text', { max: 80 }), f('price', 'Цена за месяц', 'Monthly price', 'text', { max: 16 }), f('period', 'Период', 'Period', 'text', { max: 16 }),
      f('features', 'Возможности (по строке)', 'Features (one per line)', 'textarea', { max: 600 }), f('cta', 'Кнопка', 'Button', 'link'), f('featured', 'Популярный', 'Popular', 'boolean')) }),
  ]);
  add('features', `${variant}-security`, R.security, []);
  add('faq', variant, R.faq, []);
  add('contact', variant, R.demo, [f('points', 'Список преимуществ (по строке)', 'Benefits (one per line)', 'textarea', { max: 300 })]);
  add('footer', variant, R.footer, [
    f('brand', 'Название в подвале', 'Footer brand', 'text', { max: 40 }), f('copyright', 'Копирайт (после года)', 'Copyright text', 'text', { max: 80 }),
    f('legalLinks', 'Юридические ссылки', 'Legal links', 'list', { maxItems: 4, item: item(f('label', 'Текст', 'Label', 'text'), f('href', 'Адрес', 'URL', 'text')) }),
  ]);
}
