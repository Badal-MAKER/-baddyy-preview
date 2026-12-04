import { BOUND_VARIANTS, buildTemplate, h, raw, RENDERERS, SECTIONS, type TemplateInfo } from '../../core';
import { createLearnifyRenderer } from './render.js';
import { runLearnify } from './browser.js';
import baseCss from './styles.css.txt?raw';
import portraitsCss from './portraits.css.txt?raw';

const css = baseCss + portraitsCss;

const id = 'learnify';
const pages = [
  ['', 'Master skills. Build your future.', 'Осваивайте навыки. Стройте карьеру.', 'Cohort-based learning with practical projects, mentors and certificates.', 'Обучение в потоках с проектами, наставниками и сертификатами.'],
  ['tracks','Follow a learning track.','Выберите свой трек','Go from foundations to a practical capstone with a clear study plan.','Пройдите путь от основ до итогового проекта по понятному плану.'],
  ['mentors','Meet your mentors.','Познакомьтесь с наставниками','Find an expert by specialty and the kind of feedback you want.','Выберите наставника по специализации и формату обратной связи.'],
  ['enterprise','Build skills across your team.','Развивайте навыки команды','Compare team plans, estimate seats and preview reporting.','Сравните тарифы, рассчитайте места и посмотрите примеры отчётов.'],
  ['login','Log in to Learnify','Вход в Learnify','Open the student workspace and see what a learner can do.','Откройте кабинет и проверьте сценарии студента.'],
  ['track-story','Cinematic Storytelling','Кинематографичный сторителлинг','Move from story structure to a short film pitch.','Пройдите путь от структуры истории до питча короткометражного фильма.'],
  ['track-trade','Global Trade & Supply Chain','Мировая торговля и цепочки поставок','Plan and present a complete cross-border supply scenario.','Разработайте и представьте сценарий трансграничной поставки.'],
  ['student','Welcome back, Jordan.','С возвращением, Джордан!','Pick up where you left off, check your next session and finish your course.','Продолжите курс, посмотрите ближайшее занятие и завершите обучение.'],
] as const;

const courses = [
  ['nlp','Applied Natural Language Processing','Прикладная обработка языка','Build and evaluate a text pipeline.','Соберите и оцените пайплайн обработки текста.','Intermediate','Средний'],
  ['story','Cinematic Storytelling','Кинематографичный сторителлинг','Develop a story through structure, scenes and a final pitch.','Разработайте историю через структуру, сцены и финальный питч.','Beginner','Начальный'],
  ['trade','Global Trade & Supply Chain','Мировая торговля и цепочки поставок','Work through a practical cross-border supply scenario.','Разберите практический сценарий международной поставки.','Advanced','Продвинутый'],
] as const;

const mentors = [
  ['maya','MC','Maya Chen','Майя Чен','Product design · UX research','Продуктовый дизайн · UX-исследования','Cinematic Storytelling','Кинематографичный сторителлинг','design','review written','4.8',
    'Get a structured review of your narrative, audience and project presentation.','Получите разбор истории, аудитории и презентации проекта.'],
  ['alex','AM','Alex Morgan','Алекс Морган','Web engineering · JavaScript','Веб-разработка · JavaScript','Applied Natural Language Processing','Прикладная обработка языка','web','live written','4.7',
    'Walk through a working pipeline and discuss developer trade-offs in a live workshop.','Разберите работающий пайплайн и инженерные решения на живом занятии.'],
  ['amara','AO','Amara Okafor','Амара Окафор','Data analysis · Reporting','Аналитика данных · Отчётность','Global Trade & Supply Chain','Мировая торговля и цепочки поставок','data','review live','4.8',
    'Review your assumptions and develop a clearer way to present data and decisions.','Разберите допущения и научитесь понятнее представлять данные и решения.'],
] as const;

const learnifyScript = '(' + runLearnify.toString() + ')();';

export const learnify: TemplateInfo = {
  id, category:'education', name:{en:'Learnify',ru:'Learnify'},
  description:{en:'Cohort courses, study tracks, mentor directory, team plans and a student workspace.',ru:'Курсы в потоках, учебные треки, каталог наставников, тарифы для команд и кабинет студента.'},
  build(settings) {
    return buildTemplate(L => {
      const fields = (localized: string[], plain: string[] = []) => [
        ...localized.map(key=>({key,label:L(key,key),type:'text' as const,localized:true,required:true})),
        ...plain.map(key=>({key,label:L(key,key),type:'text' as const,localized:false,required:true})),
      ];
      return {
        id, name:'Learnify', preset:'paper', noHeader:true, forms:[],
        org:{email:'',phone:''},
        themePatch:{colors:{background:'#f4f3fb',surface:'#ffffff',text:'#181743',primary:'#00777d',muted:'#525575',secondary:'#e5e5fc',accent:'#fa6f5e'}},
        nav:pages.slice(0,5).map(([slug,en,ru])=>['/'+slug,en,ru]),
        pages:pages.map(([slug,en,ru,desc,descRu])=>({
          slug,title:[en,ru],description:[desc,descRu],
          sections:[['hero',{variant:id,props:{learnifyPage:slug,heading:L(en,ru),subheading:L(desc,descRu)}}]],
        })),
        collections:[
          {id:'lf-courses',kind:'generic',label:L('Courses','Курсы'),fields:fields(['title','summary','level'],['levelKey']),
            items:courses.map(([id,en,ru,summary,summaryRu,level,levelRu])=>({id,slug:id,draft:false,
              data:{title:L(en,ru),summary:L(summary,summaryRu),level:L(level,levelRu),levelKey:level.toLowerCase()}}))},
          {id:'lf-mentors',kind:'generic',label:L('Mentors','Наставники'),fields:fields(['title','summary','course','bio'],['initials','area','formats','rating']),
            items:mentors.map(([id,initials,en,ru,summary,summaryRu,course,courseRu,area,formats,rating,bio,bioRu])=>({id,slug:id,draft:false,
              data:{initials,title:L(en,ru),summary:L(summary,summaryRu),course:L(course,courseRu),bio:L(bio,bioRu),area,formats,rating}}))},
        ],
      };
    },settings);
  },
};

export function registerLearnify() {
  if (SECTIONS.hero.variants.includes(id)) return;
  const original = RENDERERS.hero;
  const render = createLearnifyRenderer(h, raw, css, learnifyScript);
  RENDERERS.hero = (section, context) => section.variant === id ? render(section, context) : original(section, context);
  SECTIONS.hero.variants.push(id);
  BOUND_VARIANTS.hero = new Set([...(BOUND_VARIANTS.hero ?? []), id]);
}

export function addLearnifyToNext(files: Map<string, string | Uint8Array>, site: ReturnType<TemplateInfo['build']>) {
  if (!site.pages.some(page=>page.sections.some(section=>section.type==='hero' && section.variant===id))) return;
  const path = 'lib/core/sections/library.ts';
  const library = files.get(path);
  const hook = '  if (s.hidden) return null;';
  if (typeof library !== 'string' || !library.includes(hook)) throw new Error('Next.js renderer is incompatible with Learnify');
  files.set(path,"import { renderLearnify } from './learnify.mjs';\n"+library.replace(hook,
    hook+"\n  if (s.type === 'hero' && s.variant === 'learnify') return renderLearnify(s, ctx);"));
  files.set('lib/core/sections/learnify.mjs',"import { h, raw } from '../render/vnode';\nexport const renderLearnify = ("+
    createLearnifyRenderer.toString()+")(h, raw, '', '');\n");
  files.set('lib/core/sections/learnify.d.mts',"import type { Section } from '../schema';\nimport type { RenderCtx } from '../render/context';\nimport type { VNode } from '../render/vnode';\nexport function renderLearnify(section: Section, context: RenderCtx): VNode;\n");
  files.set('app/globals.css',String(files.get('app/globals.css'))+'\n'+css);
  files.set('public/site.js',String(files.get('public/site.js'))+'\n;'+learnifyScript);
}
