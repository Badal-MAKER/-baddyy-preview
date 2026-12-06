import { buildTemplate, BOUND_VARIANTS, RENDERERS, SECTIONS, h, raw, type Collection, type CollectionField, type TemplateInfo } from '../../core';
import { labels, propertySpec } from './content';
import { makePropertyRenderer } from './render.js';
import { photos as homes } from './common-hours-photos.js';
import { photos as depots } from './dockline-photos.js';
import client from './browser.js?raw';
import leadClient from '../lead-client.js?raw';
import styles from './styles.css.txt?raw';

const script = leadClient + '\n;(() => {' + client + '\n})();';
const variants = ['common-hours', 'dockline'];
const privateViews = new Set(['compare','saved','request','confirmation','account','cost']);

export function buildProperty(id: string, options?: Parameters<TemplateInfo['build']>[0]) {
  const dock = id === 'dockline';
  const spec = propertySpec(dock);
  const first = options?.locales?.[0] === 'ru' ? 'ru' : 'en';
  const path = (index: string|number) => '/assets/img/' + id + '-' + index + '.webp';
  const site = buildTemplate(L => {
    const field = (key: string, type: CollectionField['type'], localized = false, name = labels[key] || [key,key]): CollectionField =>
      ({key,type,localized,label:L(...name),required:false});
    const image = (index: number, title: readonly [string,string]) => ({src:path(index),alt:L(...title),width:840,height:570});
    const rows: Collection[] = [
      {
        id:'listings',kind:'generic',label:L('Editable listings','Редактируемые объекты'),
        fields:[
          field('title','text',true,['Title','Название']),field('summary','richtext',true,['Description','Описание']),
          field('image','image'),field('gallery','image'),field('zone','text'),field('type','text'),field('unavailable','boolean',false,['Hide from search','Снять с выдачи']),
          field('price','number',false,dock?['Asking USD/m²/month','Ставка USD/м²/мес.']:['Monthly rent USD','Аренда USD в месяц']),field('area','number'),
          ...(dock?[
            field('height','number'),field('docks','number'),field('power','number'),field('access','boolean'),
            field('available','number',false,['Available in days','Доступен через, дней']),field('plan','image'),
          ]:[
            field('rooms','number'),field('desk','boolean'),field('laundry','boolean'),field('pets','boolean'),
            field('minimum','number'),field('fees','number'),field('deposit','number'),
            field('blocked','text',false,['Blocked intervals: day offsets start:end','Занятые интервалы: смещения в днях начало:конец']),
          ]),
        ],
        items:spec.rows.map(({id:slug,title,summary,photo,...data})=>({
          id:slug,slug,draft:false,data:{...data,title:L(...title),summary:L(...summary),image:image(photo,title),gallery:image(dock?0:3,title),...(dock?{plan:image(3,['Illustrative site plan','Иллюстративная схема'])}:{})},
        })),
      },
      ...(['locations','scenarios'] as const).map((key):Collection=>({
        id:key,kind:'generic',label:key==='locations'?L('Locations','Локации'):L('Use cases','Отраслевые сценарии'),
        fields:[field('title','text',true),field('summary','text',true),field('image','image'),field('parent','text')],
        items:spec[key].map(({id:slug,title,summary,photo,parent})=>({id:slug,slug,draft:false,data:{title:L(...title),summary:L(...summary),image:image(photo,title),...(parent?{parent}:{})}})),
      })),
      {
        id:'form-labels',kind:'generic',label:L('Form labels','Подписи форм'),fields:[field('title','text',true),field('fieldKey','text')],
        items:Object.entries(labels).map(([key,title])=>({id:key,slug:key.replace(/[A-Z]/g, c=>'-'+c.toLowerCase()),draft:false,data:{fieldKey:key,title:L(...title)}})),
      },
      {
        id:'demo-rules',kind:'generic',label:L('Demo rules and statuses','Правила и статусы демо'),
        fields:[field('currency','text'),field('received','text',true),field('review','text',true),field('alternative','text',true),field('confirmed','text',true),field('closed','text',true)],
        items:[{id:'rules',slug:'rules',draft:false,data:{currency:'USD',
          received:L('Sent','Отправлена'),review:L(dock?'Clarifying requirements':'In review',dock?'Уточняются параметры':'На рассмотрении'),
          alternative:L(dock?'New viewing proposed':'Alternative dates proposed',dock?'Предложено другое время':'Предложены другие даты'),
          confirmed:L(dock?'Viewing scheduled':'Owner confirmed',dock?'Назначен осмотр':'Подтверждена владельцем'),
          closed:L(dock?'Completed':'Closed',dock?'Завершена':'Закрыта')}}],
      },
    ];
    return {
      id,name:spec.name,preset:'paper',noHeader:true,org:{email:'',phone:''},nav:spec.nav,
      // The request form posts to the export's lead pipeline (PHP api/form.php, Next /api/lead); the studio demo keeps its local flow.
      forms:[{id:'property-request',endpoint:'',notifyEmail:'',
        submitLabel:L(dock?'Request a site tour':'Send request',dock?'Запросить осмотр':'Отправить заявку'),
        successMessage:L('Request received.','Заявка получена.'),
        fields:[
          {name:'name',type:'text',label:L('Name','Имя'),required:true,maxLength:100},
          {name:'company',type:'text',label:L('Company','Компания'),required:false,maxLength:120},
          {name:'email',type:'email',label:L('Email','Электронная почта'),required:true,maxLength:160},
          {name:'notes',type:'textarea',label:L('Comment','Комментарий'),required:false,maxLength:600},
          {name:'selection',type:'textarea',label:L('Selection','Подборка'),required:false,maxLength:4000},
          {name:'when',type:'text',label:L(dock?'Viewing slot':'Dates',dock?'Время осмотра':'Даты'),required:false,maxLength:80},
          ...(dock?[]:[{name:'estimate',type:'text' as const,label:L('Estimate','Расчёт'),required:false,maxLength:60}]),
        ]}],
      themePatch:{colors:dock?{background:'#171A1B',text:'#171A1B',surface:'#F5F3EC',primary:'#F4E63D',secondary:'#A8B3B2',accent:'#F4E63D',muted:'#4a5351'}
        :{background:'#FAF8EF',surface:'#FAF8EF',text:'#102164',primary:'#173BC4',secondary:'#FFF0B9',accent:'#FF7848',muted:'#414969'}},
      pages:spec.pages.map(([slug,view,title,description,item])=>({slug,title:[...title],description:[...description],
        sections:[['hero',{variant:id,props:{propertyView:view,...(item?{propertyItem:item}:{}),heading:L(...title),subheading:L(...description),
          ...(view==='home'?{image:image(0,dock?['Loading bays at a warehouse','Погрузочные ворота склада']:['Sunlit furnished apartment','Светлая меблированная квартира']),
            projectAction:L(dock?'Check fit':'Find a stay',dock?'Проверить требования':'Найти квартиру')}:{}),
        }}]],
      })),
      collections:rows,
    };
  },{...options,locales:[first,first==='ru'?'en':'ru']});
  site.layout.footer=null;
  for(const [key,data] of Object.entries(dock?depots:homes)) site.assets.push({path:path(key),mime:'image/webp',data});
  for(const page of site.pages) page.noindex=privateViews.has(String(page.sections[0]?.props.propertyView));
  site.seo.ogImage=path(0);
  return site;
}

export function registerPropertyTemplates() {
  if (SECTIONS.hero.variants.includes('common-hours')) return;
  const previous=RENDERERS.hero;
  const render=makePropertyRenderer(h,raw,styles,script);
  RENDERERS.hero=(section,context)=>variants.includes(section.variant)?render(section,context):previous(section,context);
  SECTIONS.hero.variants.splice(1,0,...variants);
  SECTIONS.hero.fields.push({key:'projectAction',label:{en:'Search button',ru:'Кнопка поиска'},kind:'text',variants});
  BOUND_VARIANTS.hero=new Set([...(BOUND_VARIANTS.hero??[]),...variants]);
}

export function addPropertyRendererToNext(files:Map<string,string|Uint8Array>, ids:string[]) {
  const key='lib/core/sections/library.ts';
  const source=files.get(key);
  const hook='  if (s.hidden) return null;';
  if(typeof source!=='string'||!source.includes(hook)) throw new Error('Next property renderer insertion point not found');
  files.set(key,"import { renderProperty } from './property.mjs';\n"+source.replace(hook,hook+'\n  if (s.type==="hero" && '+JSON.stringify(ids)+'.includes(s.variant)) return renderProperty(s,ctx);'));
  files.set('lib/core/sections/property.mjs',"import { h, raw } from '../render/vnode';\nexport const renderProperty = ("+makePropertyRenderer.toString()+")(h,raw,'','');\n");
  files.set('lib/core/sections/property.d.mts',"import type { Section } from '../schema';\nimport type { RenderCtx } from '../render/context';\nimport type { VNode } from '../render/vnode';\nexport function renderProperty(s: Section,ctx: RenderCtx): VNode;\n");
  files.set('app/globals.css',String(files.get('app/globals.css'))+'\n'+styles);
  files.set('public/site.js',String(files.get('public/site.js'))+'\n;'+script);
}
