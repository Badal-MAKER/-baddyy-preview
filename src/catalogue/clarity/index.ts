import { assertSite, buildTemplate, BOUND_VARIANTS, h, raw, RENDERERS, SECTIONS, type PageDecl, type TemplateInfo } from '../../core';
import { createClarityRenderer } from './render.js';
import { runClarity } from './browser.js';
import css from './styles.css.txt?raw';

const id = 'clarity-clinic';
const textFields = ['title', 'specialty', 'keywords', 'details'] as const;
const people = [
  ['elena','EW','Dr. Elena Ward','Елена Уорд','Cardiology','Кардиология','heart chest blood pressure','сердце давление','4.98 ★ · 18 years','4,98 ★ · 18 лет','downtown','yes',120],
  ['maya','MC','Dr. Maya Chen','Майя Чен','Dermatology','Дерматология','skin rash acne','кожа сыпь акне','4.91 ★ · 12 years','4,91 ★ · 12 лет','riverside','yes',120],
  ['sam','SR','Dr. Sam Rivera','Сэм Ривера','Pediatrics','Педиатрия','children vaccine child','дети вакцина ребёнок','4.96 ★ · 15 years','4,96 ★ · 15 лет','north','yes',120],
  ['mri','MR','Imaging team','Команда диагностики','MRI scan','МРТ','imaging joint scan','диагностика сустав снимок','MRI imaging service','МРТ-диагностика','downtown','no',280],
  ['imani','IB','Dr. Imani Brooks','Имани Брукс','Annual check-up','Годовой чекап','preventive exam annual','профилактика осмотр анализы','4.93 ★ · 10 years','4,93 ★ · 10 лет','riverside','no',120],
] as const;

const pages = [
  ['specialties','Medical specialties','Медицинские направления','Explore cardiology, dermatology, pediatrics and imaging.','Кардиология, дерматология, педиатрия и диагностика.'],
  ['check-ups','Preventive check-ups','Профилактические осмотры','Browse available preventive appointments in the demo directory.','Посмотрите профилактические приёмы в демо-каталоге.'],
  ['locations','Clinic locations','Филиалы клиники','Browse the Downtown, Riverside and North Park demo locations.','Посмотрите демо-филиалы в Центре, Речном районе и Северном парке.'],
  ['patients','Patients & visitors','Пациентам и посетителям','Preview the patient portal, bill payment, careers and physician referral entry points.','Посмотрите разделы личного кабинета, оплаты, вакансий и направлений.'],
  ['prices','Visit prices','Цены на визиты','Compare sample consultation prices for insurance and self-pay.','Сравните тестовые цены консультаций по страховке и при самооплате.'],
  ['find-a-doctor','Find a doctor','Найти врача','Search and compare clinicians by specialty, service and location.','Найдите специалиста по услуге, направлению и району.'],
  ['location-downtown','Downtown clinic','Клиника в центре','View the cardiology and imaging teams at the example Downtown branch.','Кардиология и диагностика в демонстрационном филиале в центре.'],
  ['location-riverside','Riverside clinic','Клиника в Речном районе','Explore dermatology and preventive appointments at the sample Riverside branch.','Дерматология и профилактика в демонстрационном филиале в Речном районе.'],
  ['location-north','North Park clinic','Клиника в Северном парке','Meet the paediatrics team at the sample North Park branch.','Педиатрия в демонстрационном филиале в Северном парке.'],
  ['billing','Billing and payments','Счета и оплата','Review a demonstration statement and the billing workflow.','Посмотрите пример счёта и процесс оплаты.'],
  ['patient-portal','Patient portal','Личный кабинет','Preview visits, statements and other patient portal sections.','Посмотрите разделы кабинета: визиты, счета и выписки.'],
  ['careers','Careers at Clarity','Вакансии в Clarity','Explore example clinical and operations roles at Clarity Clinic.','Познакомьтесь с примерами вакансий клиники Clarity.'],
  ['referrals','For referring physicians','Направляющим врачам','Explore the referral workflow and the Clarity specialty directory.','Посмотрите процесс направления и каталог специальностей Clarity.'],
] as const;

export const clarityScript = '(' + runClarity.toString() + ')();';

export const clarityClinic: TemplateInfo = {
  id, category:'medical', name:{en:'Clarity Clinic',ru:'Clarity Clinic'},
  description:{en:'Medical portal with clinician search, six-day availability and clear visit pricing.',ru:'Медицинский портал с поиском врачей, календарём и прозрачными ценами.'},
  build(settings) {
    return assertSite(buildTemplate(L => ({
      id, name:'Clarity Clinic', preset:'paper', noHeader:true, nav:pages.slice(0,6).map(([slug,en,ru]) => ['/'+slug,en,ru]), forms:[],
      org:{email:'',phone:''},
      themePatch:{colors:{background:'#f1f6fc',surface:'#ffffff',text:'#0d1d36',primary:'#1651ed',muted:'#52647b',secondary:'#e3edff',accent:'#913650'}},
      collections:[{
        id:'care-options', kind:'generic', label:L('Doctors and services','Врачи и услуги'),
        fields:[
          ...textFields.map(key => ({key,label:L(key,key),type:'text' as const,localized:true,required:true})),
          ...['initials','location','video'].map(key => ({key,label:L(key,key),type:'text' as const,localized:false,required:true})),
          {key:'price',label:L('Self-pay price in USD','Цена самооплаты в USD'),type:'number',localized:false,required:true},
        ],
        items:people.map(([id, initials, en, ru, specialty, specialtyRu, keywords, keywordsRu, details, detailsRu, location, video, price]) => ({
          id,slug:id,draft:false,data:{initials,title:L(en,ru),specialty:L(specialty,specialtyRu),keywords:L(keywords,keywordsRu),details:L(details,detailsRu),location,video,price},
        })),
      }],
      pages:[{
        slug:'',title:['Clarity Clinic — Find a doctor and book a visit','Clarity Clinic — поиск врача и запись'],
        description:['Compare demo clinicians, clinic locations, video visits and appointment times.','Сравните врачей, филиалы, видеовизиты и время приёма в демо-каталоге.'],
        sections:[['hero',{variant:id,props:{
          eyebrow:L('Same-day appointments in 42 specialties','Запись на сегодня по 42 направлениям'),
          heading:L('World-class care,','Забота о здоровье'),
          highlight:L('booked in 60 seconds.','с записью за 60 секунд.'),
          subheading:L('Find the right clinician, compare visit formats and see the price before you book.','Найдите специалиста, сравните форматы приёма и узнайте цену до записи.'),
        }}]],
      },...pages.map(([slug,en,ru,description,descriptionRu]) => ({
        slug,title:[en,ru] as [string,string],description:[description,descriptionRu] as [string,string],
        sections:[['hero',{variant:id,props:{portalPage:slug,heading:L(en,ru),subheading:L(description,descriptionRu),
        }}]] as PageDecl['sections'],
      })),...people.map(([key, , en, ru, specialty, specialtyRu, , , , , area]) => ({
        slug:`care-${key}-${area}`,
        title:[`${en} — ${specialty}, ${area}`, `${ru} — ${specialtyRu}`] as [string,string],
        description:[`Explore ${specialty.toLowerCase()} and sample appointment options with ${en} in ${area}.`,
          `${specialtyRu}: демо-профиль «${ru}», форматы визита и тестовое расписание.`] as [string,string],
        sections:[['hero',{variant:id,props:{portalPage:`care-${key}-${area}`,provider:key,heading:L(en,ru),subheading:L(specialty,specialtyRu),
        }}]] as PageDecl['sections'],
      })),...people.map(([key, , name, , en, ru, , , , , area]) => ({
        slug:`specialty-${key}`,
        title:[`${en} — services and booking`,`${ru} — услуги и запись`] as [string,string],
        description:[`Compare ${en.toLowerCase()} appointment options with ${name} in ${area}.`,
          `${ru}: форматы визита и доступные варианты записи в демо-клинике.`] as [string,string],
        sections:[['hero',{variant:id,props:{portalPage:`specialty-${key}`,specialtyProvider:key,
          heading:L(en,ru),subheading:L('Meet the care team and compare appointment options.','Познакомьтесь с командой и сравните варианты приёма.'),
        }}]] as PageDecl['sections'],
      }))],
    }),settings));
  },
};

export function registerClarity() {
  if (SECTIONS.hero.variants.includes(id)) return;
  const original = RENDERERS.hero;
  const render = createClarityRenderer(h, raw, css, clarityScript);
  RENDERERS.hero = (section, context) => section.variant === id ? render(section, context) : original(section, context);
  SECTIONS.hero.variants.push(id);
  BOUND_VARIANTS.hero = new Set([...(BOUND_VARIANTS.hero ?? []), id]);
}

export function addClarityToNext(files: Map<string, string | Uint8Array>, site: ReturnType<TemplateInfo['build']>) {
  if (!site.pages.some(page => page.sections.some(section => section.variant === id && section.type === 'hero'))) return;
  const libraryPath = 'lib/core/sections/library.ts';
  const library = files.get(libraryPath);
  const hook = '  if (s.hidden) return null;';
  if (typeof library !== 'string' || !library.includes(hook)) throw new Error('Next.js renderer is incompatible with Clarity Clinic');
  files.set(libraryPath,"import { renderClarity } from './clarity.mjs';\n" + library.replace(hook,
    hook + "\n  if (s.type === 'hero' && s.variant === 'clarity-clinic') return renderClarity(s, ctx);"));
  files.set('lib/core/sections/clarity.mjs',"import { h, raw } from '../render/vnode';\nexport const renderClarity = (" +
    createClarityRenderer.toString() + ")(h, raw, '', '');\n");
  files.set('lib/core/sections/clarity.d.mts',"import type { Section } from '../schema';\nimport type { RenderCtx } from '../render/context';\nimport type { VNode } from '../render/vnode';\nexport function renderClarity(section: Section, context: RenderCtx): VNode;\n");
  files.set('app/globals.css', String(files.get('app/globals.css')) + '\n' + css);
  files.set('public/site.js', String(files.get('public/site.js')) + '\n;' + clarityScript);
}
