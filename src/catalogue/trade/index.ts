import { BOUND_VARIANTS, buildTemplate, h, raw, RENDERERS, SECTIONS, type TemplateInfo } from '../../core';
import { createTradeRenderer } from './render.js';
import { runTrade } from './browser.js';
import css from './styles.css.txt?raw';

const id = 'mendeleev-trade';
const pages = [
  ['', 'Route exposure & deal readiness', 'Риски маршрутов и готовность сделок', 'Monitor corridor exposure, settlement gates and inspection readiness from one workspace.', 'Смотрите риски маршрутов, условия расчётов и готовность документов в одном кабинете.'],
  ['settlements','Settlements','Расчёты','Review L/C and escrow milestones, tranche gates and the transaction ledger.','Отслеживайте аккредитив и эскроу, условия траншей и историю операций.'],
  ['inspections','Inspections & documents','Инспекции и документы','Review sample lot inspection, conformity, customs and transport documents.','Проверьте готовность образцов документов партии: инспекция, соответствие, таможня и перевозка.'],
  ['corridors','Corridors','Коридоры','Compare illustrative trade routes, exposure factors and transit ranges.','Сравните демонстрационные маршруты, факторы риска и сроки транзита.'],
  ['start-deal','Start Deal','Начать сделку','Review corridor and lot details, select settlement preferences and prepare a sample draft.','Выберите коридор, укажите параметры партии и расчётов и подготовьте демо-черновик.'],
] as const;

const routes = [
  ['black-sea','Poti → Constanța','Поти → Констанца','europe','low','sea','4–6 days','4–6 дней','Weather windows and port operations','Погодные окна и портовые операции'],
  ['gulf-asia','Jebel Ali → Singapore','Джебель-Али → Сингапур','asia','high','sea','12–16 days','12–16 дней','Malacca congestion, transshipment and document readiness','Загруженность Малаккского пролива, перегрузка и готовность документов'],
  ['east-asia','Singapore → Shanghai','Сингапур → Шанхай','asia','watch','sea','4–7 days','4–7 дней','Port congestion and schedule variability','Загрузка портов и изменение расписания'],
] as const;
const tradeScript = '(() => {const run = ('+runTrade.toString()+');if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run,{once:true});else run();})();';

export const tradeDesk: TemplateInfo = {
  id,category:'b2b',name:{en:'Mendeleev Trade',ru:'Mendeleev Trade'},
  description:{en:'Commodity trade workspace with route risks, L/C and escrow, inspection readiness and deal drafts.',ru:'Портал товарных сделок с картой рисков, аккредитивом, эскроу, инспекциями и черновиками сделок.'},
  build(settings) {
    return buildTemplate(L=>({
      id,name:'Mendeleev Trade',preset:'paper',noHeader:true,forms:[],org:{email:'',phone:''},
      themePatch:{colors:{background:'#101820',surface:'#192631',text:'#f2f5f7',primary:'#e4bd77',muted:'#b4c1cb',secondary:'#20313e',accent:'#82d0a9'}},
      nav:pages.map(([slug,en,ru])=>['/'+slug,en,ru]),
      pages:pages.map(([slug,en,ru,description,descriptionRu])=>({
        slug,title:[en,ru],description:[description,descriptionRu],
        sections:[['hero',{variant:id,props:{tradePage:slug,heading:L(en,ru),subheading:L(description,descriptionRu)}}]],
      })),
      collections:[{
        id:'trade-corridors',kind:'generic',label:L('Trade corridors','Торговые коридоры'),
        fields:[
          ...['title','transit','factors'].map(key=>({key,label:L(key,key),type:'text' as const,localized:true,required:true})),
          ...['region','risk','mode'].map(key=>({key,label:L(key,key),type:'text' as const,localized:false,required:true})),
        ],
        items:routes.map(([id,en,ru,region,risk,mode,transit,transitRu,factors,factorsRu])=>({id,slug:id,draft:false,
          data:{title:L(en,ru),region,risk,mode,transit:L(transit,transitRu),factors:L(factors,factorsRu)}})),
      }],
    }),settings);
  },
};

export function registerTrade() {
  if (SECTIONS.hero.variants.includes(id)) return;
  const original=RENDERERS.hero;
  const render=createTradeRenderer(h,raw,css,tradeScript);
  RENDERERS.hero=(section,context)=>section.variant===id?render(section,context):original(section,context);
  SECTIONS.hero.variants.push(id);
  BOUND_VARIANTS.hero=new Set([...(BOUND_VARIANTS.hero??[]),id]);
}

export function addTradeToNext(files: Map<string,string|Uint8Array>,site: ReturnType<TemplateInfo['build']>) {
  if(!site.pages.some(page=>page.sections.some(section=>section.type==='hero'&&section.variant===id))) return;
  const path='lib/core/sections/library.ts';
  const library=files.get(path);
  const hook='  if (s.hidden) return null;';
  if(typeof library!=='string'||!library.includes(hook)) throw new Error('Next.js renderer is incompatible with Mendeleev Trade');
  files.set(path,"import { renderTrade } from './trade.mjs';\n"+library.replace(hook,hook+"\n  if (s.type === 'hero' && s.variant === 'mendeleev-trade') return renderTrade(s, ctx);"));
  files.set('lib/core/sections/trade.mjs',"import { h, raw } from '../render/vnode';\nexport const renderTrade = ("+createTradeRenderer.toString()+")(h, raw, '', '');\n");
  files.set('lib/core/sections/trade.d.mts',"import type { Section } from '../schema';\nimport type { RenderCtx } from '../render/context';\nimport type { VNode } from '../render/vnode';\nexport function renderTrade(section: Section, context: RenderCtx): VNode;\n");
  files.set('app/globals.css',String(files.get('app/globals.css'))+'\n'+css);
  files.set('public/site.js',String(files.get('public/site.js'))+'\n;'+tradeScript);
}
