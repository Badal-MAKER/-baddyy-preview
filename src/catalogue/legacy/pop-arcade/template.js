import {defaults} from './defaults.js';
import {fields} from './settings.js';
import {markup} from './markup.js';
import {renderer} from './render.js';
import {studioCSS} from './styles.js';
import {runPopArcade} from './browser.js';

export const studioScript='('+runPopArcade.toString()+')();';
export function registerPopArcade(core){
 const {b5:catalogue,bx:templates,S:sections,bn:renderers,bX:h,cd:raw,bL:build,bJ:validate,lead}=core;
 const id='pop-arcade-studio',name='POP-ARCADE STUDIO';
 if(catalogue.some(t=>t.id===id))return;
 const render=renderer(h,raw,markup,studioCSS,lead.withClient(studioScript)),base=renderers.hero;
 renderers.hero=(section,ctx)=>section.variant===id?render(section,ctx):base(section,ctx);
 sections.hero.variants.push(id);sections.hero.fields.push(...fields);
 const template={id,category:'agency',lead:{formId:'brief'},name:{ru:name,en:name},description:{ru:'Комикс-витрина студии с мини-игрой, кейсами и локальным брифом.',en:'Interactive comic studio with a mini-game, projects and a local demo brief.'},
  build(settings){
   return validate(build(t=>{
    const local=obj=>Object.fromEntries(Object.entries(obj).map(([k,v])=>[k,t(String(v))]));
    const props={
     heading:t(name),subheading:t(defaults.tagline),...local(defaults.colors),
     ...local(Object.fromEntries(defaults.chapterTitles.map((v,i)=>['chapterTitle'+(i+1),v]))),
     characters:defaults.characters.map(local),releases:defaults.releases.map(local),
     chapters:defaults.chapters.map(({title,lines})=>local({title,first:lines[0],second:lines[1]})),
     ...local({gameSeconds:defaults.game.seconds,gameGoal:defaults.game.goal,gameCount:defaults.game.count,gameSpeed:defaults.game.speed}),
     ...local({ctaTitle:defaults.cta.title,ctaCopy:defaults.cta.copy,ctaButton:defaults.cta.button}),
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
