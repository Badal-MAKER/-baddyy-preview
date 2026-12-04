import {markup} from './markup.js';
import {renderer} from './render.js';
import {studioCSS} from './styles.js';
import {runVortex} from './browser.js';

export const studioScript='('+runVortex.toString()+')();';
export function registerVortex(core){
  const {b5:catalogue,bx:templates,S:sections,bn:renderers,bX:h,cd:raw,bL:build,bJ:validate}=core;
  const id='vortex-labs';
  if(catalogue.some(t=>t.id===id))return;
  const render=renderer(h,raw,markup,studioCSS,studioScript);
  const base=renderers.hero;
  renderers.hero=(section,ctx)=>section.variant===id?render(section,ctx):base(section,ctx);
  sections.hero.variants.push(id);
  const name='VORTEX LABS';
  const template={id,category:'ecommerce',name:{ru:name,en:name},description:{ru:'Витрина стайлеров с конфигуратором отделки и обдува, корзиной и поддержкой.',en:'Hair styling store with a finish and airflow configurator, checkout and support.'},
    build(settings){
      return validate(build(t=>({id,name,preset:'paper',org:{email:'',phone:''},nav:[],footer:{variant:'minimal',props:{text:t(name)}},
        pages:[{slug:'',title:[name,name],description:['Hair styling systems','Техника для укладки'],sections:[['hero',{variant:id,props:{heading:t('THE PHYSICS OF PERFECT STYLE'),subheading:t('ENGINEERED AIR-FLOW. ZERO HEAT DAMAGE.')}}]]}],
      }),settings));
    }};
  catalogue.splice(catalogue.findIndex(t=>t.category==='ecommerce'),0,template);
  templates.unshift(template);
}
