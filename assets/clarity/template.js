// Clarity Clinic module, adapted to the published catalogue runtime.
import { createClarityRenderer } from './render.js?release=portal';
import { runClarity } from './browser.js?release=portal';
import { css } from './styles.js?release=portal';

export function registerClarity(core) {
  const { b5: catalogue, bx: templates, S: sections, bn: renderers, bX: h, cd: raw,
    bL: buildTemplate, bJ: assertSite } = core;
  if (catalogue.some(template => template.id === 'clarity-clinic')) return;
  const id = 'clarity-clinic';
  const textFields = ['title', 'specialty', 'keywords', 'details'];
  const people = [
      ['elena', 'EW', 'Dr. Elena Ward', 'Елена Уорд', 'Cardiology', 'Кардиология', 'heart chest blood pressure', 'сердце давление', '4.98 ★ · 18 years', '4,98 ★ · 18 лет', 'downtown', 'yes', 120],
      ['maya', 'MC', 'Dr. Maya Chen', 'Майя Чен', 'Dermatology', 'Дерматология', 'skin rash acne', 'кожа сыпь акне', '4.91 ★ · 12 years', '4,91 ★ · 12 лет', 'riverside', 'yes', 120],
      ['sam', 'SR', 'Dr. Sam Rivera', 'Сэм Ривера', 'Pediatrics', 'Педиатрия', 'children vaccine child', 'дети вакцина ребёнок', '4.96 ★ · 15 years', '4,96 ★ · 15 лет', 'north', 'yes', 120],
      ['mri', 'MR', 'Imaging team', 'Команда диагностики', 'MRI scan', 'МРТ', 'imaging joint scan', 'диагностика сустав снимок', 'MRI imaging service', 'МРТ-диагностика', 'downtown', 'no', 280],
      ['imani', 'IB', 'Dr. Imani Brooks', 'Имани Брукс', 'Annual check-up', 'Годовой чекап', 'preventive exam annual', 'профилактика осмотр анализы', '4.93 ★ · 10 years', '4,93 ★ · 10 лет', 'riverside', 'no', 120],
  ];
  const pages = [
      ['specialties', 'Medical specialties', 'Медицинские направления', 'Explore cardiology, dermatology, pediatrics and imaging.', 'Кардиология, дерматология, педиатрия и диагностика.'],
      ['check-ups', 'Preventive check-ups', 'Профилактические осмотры', 'Browse available preventive appointments in the demo directory.', 'Посмотрите профилактические приёмы в демо-каталоге.'],
      ['locations', 'Clinic locations', 'Филиалы клиники', 'Browse the Downtown, Riverside and North Park demo locations.', 'Посмотрите демо-филиалы в Центре, Речном районе и Северном парке.'],
      ['patients', 'Patients & visitors', 'Пациентам и посетителям', 'Preview the patient portal, bill payment, careers and physician referral entry points.', 'Посмотрите разделы личного кабинета, оплаты, вакансий и направлений.'],
      ['prices', 'Visit prices', 'Цены на визиты', 'Compare sample consultation prices for insurance and self-pay.', 'Сравните тестовые цены консультаций по страховке и при самооплате.'],
      ['find-a-doctor', 'Find a doctor', 'Найти врача', 'Search and compare clinicians by specialty, service and location.', 'Найдите специалиста по услуге, направлению и району.'],
      ['location-downtown', 'Downtown clinic', 'Клиника в центре', 'View the cardiology and imaging teams at the example Downtown branch.', 'Кардиология и диагностика в демонстрационном филиале в центре.'],
      ['location-riverside', 'Riverside clinic', 'Клиника в Речном районе', 'Explore dermatology and preventive appointments at the sample Riverside branch.', 'Дерматология и профилактика в демонстрационном филиале в Речном районе.'],
      ['location-north', 'North Park clinic', 'Клиника в Северном парке', 'Meet the paediatrics team at the sample North Park branch.', 'Педиатрия в демонстрационном филиале в Северном парке.'],
      ['billing', 'Billing and payments', 'Счета и оплата', 'Review a demonstration statement and the billing workflow.', 'Посмотрите пример счёта и процесс оплаты.'],
      ['patient-portal', 'Patient portal', 'Личный кабинет', 'Preview visits, statements and other patient portal sections.', 'Посмотрите разделы кабинета: визиты, счета и выписки.'],
      ['careers', 'Careers at Clarity', 'Вакансии в Clarity', 'Explore example clinical and operations roles at Clarity Clinic.', 'Познакомьтесь с примерами вакансий клиники Clarity.'],
      ['referrals', 'For referring physicians', 'Направляющим врачам', 'Explore the referral workflow and the Clarity specialty directory.', 'Посмотрите процесс направления и каталог специальностей Clarity.'],
  ];
  const clarityScript = '(' + runClarity.toString() + ')();';
  const clarityClinic = {
      id, category: 'medical', name: { en: 'Clarity Clinic', ru: 'Clarity Clinic' },
      description: { en: 'Medical portal with clinician search, six-day availability and clear visit pricing.', ru: 'Медицинский портал с поиском врачей, календарём и прозрачными ценами.' },
      build(settings) {
          return assertSite(buildTemplate(L => ({
              id, name: 'Clarity Clinic', preset: 'paper', noHeader: true, nav: pages.slice(0, 6).map(([slug, en, ru]) => ['/' + slug, en, ru]), forms: [],
              org: { email: '', phone: '' },
              themePatch: { colors: { background: '#f1f6fc', surface: '#ffffff', text: '#0d1d36', primary: '#1651ed', muted: '#52647b', secondary: '#e3edff', accent: '#913650' } },
              collections: [{
                      id: 'care-options', kind: 'generic', label: L('Doctors and services', 'Врачи и услуги'),
                      fields: [
                          ...textFields.map(key => ({ key, label: L(key, key), type: 'text', localized: true, required: true })),
                          ...['initials', 'location', 'video'].map(key => ({ key, label: L(key, key), type: 'text', localized: false, required: true })),
                          { key: 'price', label: L('Self-pay price in USD', 'Цена самооплаты в USD'), type: 'number', localized: false, required: true },
                      ],
                      items: people.map(([id, initials, en, ru, specialty, specialtyRu, keywords, keywordsRu, details, detailsRu, location, video, price]) => ({
                          id, slug: id, draft: false, data: { initials, title: L(en, ru), specialty: L(specialty, specialtyRu), keywords: L(keywords, keywordsRu), details: L(details, detailsRu), location, video, price },
                      })),
                  }],
              pages: [{
                      slug: '', title: ['Clarity Clinic — Find a doctor and book a visit', 'Clarity Clinic — поиск врача и запись'],
                      description: ['Compare demo clinicians, clinic locations, video visits and appointment times.', 'Сравните врачей, филиалы, видеовизиты и время приёма в демо-каталоге.'],
                      sections: [['hero', { variant: id, props: {
                                      eyebrow: L('Same-day appointments in 42 specialties', 'Запись на сегодня по 42 направлениям'),
                                      heading: L('World-class care,', 'Забота о здоровье'),
                                      highlight: L('booked in 60 seconds.', 'с записью за 60 секунд.'),
                                      subheading: L('Find the right clinician, compare visit formats and see the price before you book.', 'Найдите специалиста, сравните форматы приёма и узнайте цену до записи.'),
                                  } }]],
                  }, ...pages.map(([slug, en, ru, description, descriptionRu]) => ({
                      slug, title: [en, ru], description: [description, descriptionRu],
                      sections: [['hero', { variant: id, props: { portalPage: slug, heading: L(en, ru), subheading: L(description, descriptionRu),
                                  } }]],
                  })), ...people.map(([key, , en, ru, specialty, specialtyRu, , , , , area]) => ({
                      slug: `care-${key}-${area}`,
                      title: [`${en} — ${specialty}, ${area}`, `${ru} — ${specialtyRu}`],
                      description: [`Explore ${specialty.toLowerCase()} and sample appointment options with ${en} in ${area}.`,
                          `${specialtyRu}: демо-профиль «${ru}», форматы визита и тестовое расписание.`],
                      sections: [['hero', { variant: id, props: { portalPage: `care-${key}-${area}`, provider: key, heading: L(en, ru), subheading: L(specialty, specialtyRu),
                                  } }]],
                  })), ...people.map(([key, , name, , en, ru, , , , , area]) => ({
                      slug: `specialty-${key}`,
                      title: [`${en} — services and booking`, `${ru} — услуги и запись`],
                      description: [`Compare ${en.toLowerCase()} appointment options with ${name} in ${area}.`,
                          `${ru}: форматы визита и доступные варианты записи в демо-клинике.`],
                      sections: [['hero', { variant: id, props: { portalPage: `specialty-${key}`, specialtyProvider: key,
                                      heading: L(en, ru), subheading: L('Meet the care team and compare appointment options.', 'Познакомьтесь с командой и сравните варианты приёма.'),
                                  } }]],
                  }))],
          }), settings));
      },
  };
  const original = renderers.hero;
  const render = createClarityRenderer(h, raw, css, clarityScript);
  renderers.hero = (section, context) => section.variant === id ? render(section, context) : original(section, context);
  sections.hero.variants.push(id);
  const firstMedical = catalogue.findIndex(template => template.category === 'medical');
  catalogue.splice(firstMedical < 0 ? catalogue.length : firstMedical, 0, clarityClinic);
  if (templates !== catalogue) templates.unshift(clarityClinic);
}
