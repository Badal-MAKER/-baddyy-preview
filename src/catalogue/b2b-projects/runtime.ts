import { BOUND_VARIANTS, buildTemplate, h, raw, RENDERERS, SECTIONS, type Collection, type CollectionField, type TemplateInfo } from '../../core';
import { specs } from './content';
import { makeProjectRenderer } from './render.js';
import { photos as fieldstandPhotos } from './fieldstand-photos.js';
import { photos as gridformPhotos } from './gridform-photos.js';
import browser from './browser.js?raw';
import leadClient from '../lead-client.js?raw';
import styles from './styles.css.txt?raw';

const script = leadClient + '\n;(() => {' + browser + '\n})();';
const privateViews = new Set(['brief', 'estimate', 'calculator', 'comparison', 'portfolio', 'request', 'confirmation', 'history']);

export function buildProject(id: string, options?: Parameters<TemplateInfo['build']>[0]) {
  const spec = specs[id]!;
  const first = options?.locales?.[0] === 'ru' ? 'ru' : 'en';
  const path = (key: string | number) => '/assets/img/' + id + '-' + key + '.webp';
  const site = buildTemplate(L => {
    const field = (key: string, en: string, ru: string, type: CollectionField['type'], localized = false): CollectionField =>
      ({ key, label:L(en,ru), type, localized, required:false });
    const number = (key: string, en: string, ru: string) => field(key,en,ru,'number');
    const localized = (key: string, en: string, ru: string) => field(key,en,ru,'text',true);
    const photo = (index: number, alt: [string,string] | readonly [string,string]) =>
      ({ src:path(index), alt:L(alt[0],alt[1]), width:768, height:512 });
    const groups = Object.entries(spec.entries).map(([key,entries]): Collection => {
      const fields = [
        localized('title','Title','Название'), localized('summary','Description','Описание'),
        field('image','Photo','Фото','image'),
      ];
      const configurationFields = [
        field('category','Category or sector key','Ключ категории или отрасли','text'),
        number('width','Width, m','Ширина, м'), number('depth','Depth, m','Глубина, м'),
        number('sides','Open sides','Открытые стороны'), number('price','Demo price, USD','Демо-цена, USD'),
        number('lead','Lead time, days','Срок, дней'), localized('contents','Included','В комплекте'),
        number('minimumArea','Minimum area, m²','Минимальная площадь, м²'),
        field('footprint','Stand key','Ключ стенда','text'), field('options','Included service keys','Ключи услуг','text'),
      ];
      fields.push(...configurationFields.filter(f => entries.some(item => Object.hasOwn(item,f.key))));
      return {
        id:key, kind:'generic', label: key==='systems'?L(spec.energy?'Energy solutions':'Stand systems',spec.energy?'Решения':'Конструкции')
          :key==='cases'?L('Case studies','Кейсы'):key==='sectors'?L('Industries','Отрасли'):L('Services','Услуги'),
        fields,
        items:entries.map(entry => {
          const {id:slug,title,summary,image,contents,...data}=entry;
          return {id:slug,slug,draft:false,data:{...data,title:L(...title),summary:L(...summary),
            ...(image!==undefined?{image:photo(image,title)}:{}), ...(contents?{contents:L(...contents)}:{})}};
        }),
      };
    });
    const formLabels = [
      ['company','Company','Компания'], ['contact','Contact name','Контактное лицо'],
      ['email','Work email','Рабочая почта'], ['notes','Notes','Примечания'],
      ['submit','Send demo request','Отправить демо-заявку'],
      ...(spec.energy ? [
        ['name','Site name','Название объекта'], ['annual','Annual consumption, kWh','Годовое потребление, кВт⋅ч'],
        ['tariff','Electricity tariff, USD/kWh','Тариф, USD/кВт⋅ч'], ['solar','Solar system, kW','Мощность генерации, кВт'],
        ['battery','Battery, kWh','Ёмкость накопителя, кВт⋅ч'], ['scenario','Preferred scenario','Выбранный сценарий'],
      ] : [
        ['event','Event name','Название мероприятия'], ['venue','Venue and city','Площадка и город'],
        ['date','Show opens','Начало выставки'], ['end','Show closes','Окончание выставки'],
        ['stand','Stand system','Конструкция'], ['width','Available width, m','Доступная ширина, м'],
        ['depth','Available depth, m','Доступная глубина, м'], ['zone','Primary zone','Основная зона'],
        ['attachment','Demo attachment','Демонстрационное вложение'],
      ]),
    ];
    groups.push({id:'form-labels',kind:'generic',label:L('Project form labels','Подписи полей и форм'),
      fields:[localized('title','Form label','Подпись поля')],
      items:formLabels.map(([slug,en,ru])=>({id:slug!,slug:slug!,draft:false,data:{title:L(en!,ru!)}}))});
    const rules = spec.energy ? {
      yield:1100, coincidence:0.67, efficiency:0.87, cycles:230, spread:0.18, solarCapex:950, storageCapex:410,
    } : { lead:14, rushDays:28, rushRate:0.15 };
    const labels = {
      yield:['Annual generation, kWh per kW','Годовая выработка, кВт⋅ч на кВт'],
      coincidence:['Direct-use fraction','Доля прямого потребления'], efficiency:['Battery round-trip efficiency','КПД цикла накопителя'],
      cycles:['Battery cycles per year','Циклы накопителя за год'], spread:['Estimate sensitivity','Чувствительность оценки'],
      solarCapex:['Solar capital cost, USD per kW','Капзатраты на генерацию, USD за кВт'],
      storageCapex:['Storage capital cost, USD per kWh','Капзатраты на накопитель, USD за кВт⋅ч'],
      lead:['Minimum lead time, days','Минимальный срок, дней'], rushDays:['Rush threshold, days','Порог срочности, дней'],
      rushRate:['Rush surcharge fraction','Доля доплаты за срочность'],
    } as const;
    groups.push({id:'rules',kind:'generic',label:L('Demo pricing and assumptions','Демо-тарифы и допущения'),
      fields:[...Object.keys(rules).map(key=>number(key,labels[key as keyof typeof labels][0],labels[key as keyof typeof labels][1])),
        localized('received','Received status','Статус получения'),localized('review','Review status','Статус проверки'),localized('done','Completed status','Статус завершения')],
      items:[{id:'defaults',slug:'defaults',draft:false,data:{...rules,
        received:L('Received','Получена'), review:L('In review','На проверке'),done:L('Reviewed','Проверена')}}]});
    return {
      id,name:spec.name,preset:'paper',noHeader:true,org:{email:'',phone:''},nav:spec.nav,
      // Exports send the project request to the lead pipeline (src/catalogue/lead-client.js).
      forms:[{id:'project-request',endpoint:'',notifyEmail:'',submitLabel:{},successMessage:L('Request received.','Заявка получена.'),
        fields:[
          {name:'name',type:'text' as const,label:L('Contact name','Контактное лицо'),required:true,maxLength:120},
          {name:'company',type:'text' as const,label:L('Company','Компания'),required:true,maxLength:120},
          {name:'email',type:'email' as const,label:L('Work email','Рабочая почта'),required:true,maxLength:160},
          {name:'notes',type:'textarea' as const,label:L('Notes','Примечания'),required:false,maxLength:600},
          // Flat project fields (Lead contract v1): energy sites or the exhibition stand brief.
          ...(spec.energy?[
            {name:'scenario',type:'text' as const,label:L('Scenario','Сценарий'),required:false,maxLength:120},
            {name:'sites',type:'textarea' as const,label:L('Sites','Объекты'),required:false,maxLength:4000},
            {name:'preferred',type:'text' as const,label:L('Preferred site','Предпочтительный объект'),required:false,maxLength:160},
          ]:[
            {name:'event',type:'text' as const,label:L('Event','Мероприятие'),required:false,maxLength:200},
            {name:'venue',type:'text' as const,label:L('Venue','Площадка'),required:false,maxLength:200},
            {name:'dates',type:'text' as const,label:L('Dates','Даты'),required:false,maxLength:80},
            {name:'stand',type:'text' as const,label:L('Stand','Стенд'),required:false,maxLength:200},
            {name:'options',type:'textarea' as const,label:L('Services','Услуги'),required:false,maxLength:2000},
            {name:'estimate',type:'text' as const,label:L('Preliminary estimate','Предварительная смета'),required:false,maxLength:60},
          ]),
        ]}],
      themePatch:{colors:spec.energy
        ? {background:'#111927',surface:'#182235',text:'#F5F8FD',primary:'#86F4C3',accent:'#B4ACFF',secondary:'#222C40',muted:'#B5BED1'}
        : {background:'#F8F6F0',surface:'#FFFFFF',text:'#161618',primary:'#4D38E8',accent:'#ECF85A',secondary:'#EBE7F9',muted:'#55545C'}},
      pages:spec.pages.map(([slug,title,description,view,item])=>({
        slug,title:[...title],description:[...description],
        sections:[['hero',{variant:id,props:{projectView:view,...(item?{projectItem:item}:{}),
          heading:L(...title),subheading:L(...description),
          ...(view==='home'?{image:photo(0,spec.energy?['Solar panels on a logistics roof','Солнечные панели на крыше склада']:['Modular display in an exhibition hall','Модульный стенд в выставочном зале']),
            projectAction:L(...spec.primary)}:{})}}]],
      })),
      collections:groups,
    };
  }, {...options,locales:[first, first==='ru'?'en':'ru']});
  site.layout.footer = null;
  for (const [key,data] of Object.entries(spec.energy?gridformPhotos:fieldstandPhotos))
    site.assets.push({path:path(key), mime:'image/webp',data});
  for (const page of site.pages) page.noindex = privateViews.has(String(page.sections[0]?.props.projectView));
  site.seo.ogImage = path(0);
  return site;
}

export function registerProjectTemplates() {
  if (SECTIONS.hero.variants.includes('fieldstand-exhibits')) return;
  const ids = Object.keys(specs);
  const previous = RENDERERS.hero;
  const render = makeProjectRenderer(h, raw, styles, script);
  RENDERERS.hero = (section,ctx) => ids.includes(section.variant) ? render(section,ctx) : previous(section,ctx);
  SECTIONS.hero.variants.splice(1,0,...ids);
  SECTIONS.hero.fields.push({key:'projectAction',label:{en:'Primary action',ru:'Главное действие'},kind:'text',variants:ids});
  BOUND_VARIANTS.hero = new Set([...(BOUND_VARIANTS.hero??[]),...ids]);
}

export function addProjectRendererToNext(files: Map<string,string|Uint8Array>, variants: string[]) {
  const key = 'lib/core/sections/library.ts';
  const source = files.get(key);
  const hook = '  if (s.hidden) return null;';
  if (typeof source !== 'string' || !source.includes(hook)) throw new Error('Next renderer insertion point not found');
  files.set(key,"import { renderProjectTemplate } from './b2b-projects.mjs';\n"+
    source.replace(hook,hook+'\n  if (s.type === "hero" && '+JSON.stringify(variants)+'.includes(s.variant)) return renderProjectTemplate(s,ctx);'));
  files.set('lib/core/sections/b2b-projects.mjs',"import { h, raw } from '../render/vnode';\nexport const renderProjectTemplate = ("+makeProjectRenderer.toString()+")(h, raw, '', '');\n");
  files.set('lib/core/sections/b2b-projects.d.mts',"import type { Section } from '../schema';\nimport type { RenderCtx } from '../render/context';\nimport type { VNode } from '../render/vnode';\nexport function renderProjectTemplate(s: Section,ctx: RenderCtx): VNode;\n");
  files.set('app/globals.css',String(files.get('app/globals.css'))+'\n'+styles);
  files.set('public/site.js',String(files.get('public/site.js'))+'\n;'+script);
}
