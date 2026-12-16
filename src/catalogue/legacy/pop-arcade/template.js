import {defaults,defaultsEn,markupEn} from './defaults.js';
import {fields} from './settings.js';
import {markup} from './markup.js';
import {renderer} from './render.js';
import {studioCSS} from './styles.js';
import {runPopArcade} from './browser.js';
import {withLegacyThemeStyle} from '../theme-bridge.js';

export const studioScript='('+runPopArcade.toString()+')();';
export function registerPopArcade(core){
 const {b5:catalogue,bx:templates,S:sections,bn:renderers,bX:h,cd:raw,bL:build,bJ:validate,lead}=core;
 const id='pop-arcade-studio',name='POP-ARCADE STUDIO';
 if(catalogue.some(t=>t.id===id))return;
 const render=renderer(h,raw,markup,studioCSS,lead.withClient(studioScript),markupEn),base=renderers.hero;
 renderers.hero=(section,ctx)=>section.variant===id?withLegacyThemeStyle(render(section,ctx),h,raw,id,ctx?.site?.theme):base(section,ctx);
 sections.hero.variants.push(id);sections.hero.fields.push(...fields);
 const template={id,category:'agency',lead:{formId:'brief'},name:{ru:name,en:name},description:{ru:'Комикс-витрина студии с мини-игрой, кейсами и брифом.',en:'Interactive comic studio with a mini-game, projects and a project brief.'},
  build(settings){
   return validate(build(t=>{
    // English text from defaultsEn where it exists; ids, colours and numbers are the same in both languages.
    const local=(obj,en={})=>Object.fromEntries(Object.entries(obj).map(([k,v])=>[k,t(String(en[k]??v),String(v))]));
    const props={
     heading:t(name),subheading:t(defaultsEn.tagline,defaults.tagline),...local(defaults.colors),
     ...local(Object.fromEntries(defaults.chapterTitles.map((v,i)=>['chapterTitle'+(i+1),v]))),
     characters:defaults.characters.map((c,i)=>local(c,defaultsEn.characters[i])),releases:defaults.releases.map((r,i)=>local(r,defaultsEn.releases[i])),
     chapters:defaults.chapters.map(({title,lines},i)=>{const en=defaultsEn.chapters[i];return local({title,first:lines[0],second:lines[1]},{title:en.title,first:en.lines[0],second:en.lines[1]})}),
     ...local({gameSeconds:defaults.game.seconds,gameGoal:defaults.game.goal,gameCount:defaults.game.count,gameSpeed:defaults.game.speed}),
     ...local({ctaTitle:defaults.cta.title,ctaCopy:defaults.cta.copy,ctaButton:defaults.cta.button},{ctaTitle:defaultsEn.cta.title,ctaCopy:defaultsEn.cta.copy,ctaButton:defaultsEn.cta.button}),
    };
    return {id,name,preset:'paper',org:{email:'',phone:''},
     // Lead contract v1: the project brief.
     forms:[{id:'brief',submitLabel:t('Send brief','Отправить бриф'),successMessage:t('Brief sent. We will get back to you.','Бриф отправлен. Ответим на указанный контакт.'),fields:[
      {name:'name',type:'text',label:t('Name','Имя'),required:true,maxLength:100},{name:'contact',type:'text',label:t('Email or phone','Email или телефон'),required:true,maxLength:160},
      {name:'note',type:'textarea',label:t('About the project','О проекте'),required:true,maxLength:1500}]}],nav:[],footer:{variant:'minimal',props:{text:t(name)}},
     pages:[{slug:'',title:[name,name],description:['Interactive studio portfolio','Интерактивная витрина студии'],sections:[['hero',{variant:id,props}]]}]};
   },settings));
  }};
 catalogue.splice(catalogue.findIndex(t=>t.category==='agency'),0,template);
 templates.unshift(template);
}
