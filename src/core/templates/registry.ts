import { buildTemplate, type TemplateDecl, type TemplateInfo, type Tx } from './build';

/** Опубликованный каталог. Заполняется при запуске модулем src/catalogue (в порядке опубликованной сборки). */
export const TEMPLATES: TemplateInfo[] = [];

export const contactPage = (L: Tx, intro: [string, string], faq?: [string, string, string, string][]) => ({
  slug: 'contact',
  title: ['Contact us', 'Контакты'] as [string, string],
  description: ['Send a request or contact our team by email or phone — we reply within one business day.', 'Оставьте заявку или свяжитесь с командой по почте или телефону — ответим в течение рабочего дня.'] as [string, string],
  sections: [
    ['hero', { variant: 'centered', props: { eyebrow: L('Contact', 'Контакты'), heading: L('Let’s talk about your task', 'Обсудим вашу задачу'), subheading: L(...intro), image: undefined, primaryCta: undefined, secondaryCta: undefined } }],
    ['contact', { props: { heading: L('Send a request', 'Оставить заявку'), form: 'contact' } }],
    ...(faq?.length ? [['faq', { props: { heading: L('Before you write', 'Перед тем как написать'), items: faq.map(([qe, qr, ae, ar]) => ({ q: L(qe, qr), a: L(ae, ar) })) } }] as const] : []),
  ] as TemplateDecl['pages'][number]['sections'],
});

/** Minimal valid project (Pro mode: "blank"). */
export const blankTemplate = (locales: string[] = ['en']) =>
  buildTemplate((L) => ({
    id: 'blank',
    name: 'New site',
    preset: 'indigo',
    nav: [['/', 'Home', 'Главная'], ['/contact', 'Contact', 'Контакты']],
    pages: [
      { slug: '', title: ['New site — welcome', 'Новый сайт — добро пожаловать'], description: ['Describe your website in one or two sentences: who it is for and what visitors can do here.', 'Опишите сайт в одном-двух предложениях: для кого он и что здесь можно сделать.'], sections: [['hero', { variant: 'centered' }], ['features', {}], ['cta', {}]] },
      contactPage(L, ['We reply within one business day.', 'Мы отвечаем в течение рабочего дня.']),
    ],
  }), { locales });

/**
 * Empty canvas ("from scratch"): one home page with no sections, a shared header/footer and a
 * ready contact form definition. Everything else is built by the user in the editor.
 */
export const emptyCanvas = (locales: string[] = ['en'], name?: string) =>
  buildTemplate(() => ({
    id: 'scratch',
    name: name || 'My website',
    preset: 'indigo',
    nav: [['/', 'Home', 'Главная']],
    pages: [{ slug: '', title: ['Home — My website', 'Главная — Мой сайт'], description: ['', ''], sections: [] }],
  }), { locales, name });
