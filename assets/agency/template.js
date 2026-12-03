import { studios } from './content.js';
import { photos } from './photos.js';

const labels = {
  home:['Home','Главная'], case:['Worked example','Пример проекта'],
  enquiry:['Discuss a project','Обсудить проект'], send:['Send brief','Отправить бриф'],
  example:['Fictional example','Учебный кейс'], task:['Tell us the task','Расскажите о задаче'],
};
const block = (type,variant,props,style) => [type,{variant,props,...(style?{style}:{})}];
const surface = {background:'surface'};

function tool(t,studio,enquiry) {
  const heading=t(...studio.service);
  const intro=t(...studio.instruction);
  switch(studio.mode) {
    case 'selection':
      return block('selection','multiple',{
        heading,intro,selectionKey:studio.id,groupLabel:t(...studio.filters[0]),attributeLabel:t(...studio.filters[1]),
        pickLabel:t('Add','Добавить'),selectionTitle:t('Your shortlist','Ваш список'),action:enquiry,
        items:studio.options.map(([key,title,spec,group,attribute])=>({
          key,title:t(...title),spec:t(...spec),group:t(...group),attribute:t(...attribute),
        })),
      },surface);
    case 'accordion':
      return block('curriculum','accordion',{
        heading,intro,modules:studio.phases.map(([title,duration,lessons])=>({title:t(...title),duration:t(...duration),lessons:t(...lessons)})),
      },surface);
    case 'quiz':
      return block('quiz','split',{
        heading,intro,form:'estimate',basePrice:750,currency:t('USD','USD'),
        finalTitle:t('Add the estimate to your brief','Добавьте расчёт в бриф'),nextLabel:t('Next','Далее'),backLabel:t('Back','Назад'),
        steps:studio.questions.map(([field,question,options])=>({
          field,question:t(...question),options:options.map(([label,price])=>({label:t(...label),price})),
        })),
      },surface);
    case 'search':
      return block('search','sidebar',{
        heading,intro,collection:'issues',placeholder:t('Search redirects, canonical, sitemap…','Редиректы, canonical, sitemap…'),
        emptyText:t('No findings. Try another term.','Ничего не найдено. Попробуйте другой запрос.'),
      },surface);
    default: throw new Error('Unsupported agency interaction: '+studio.mode);
  }
}

function collection(t,studio) {
  if (!studio.articles) return [];
  return [{
    id:'issues',label:t('Audit findings','Находки аудита'),kind:'posts',
    fields:[
      {key:'title',label:t('Title','Название'),type:'text',required:true,localized:true},
      {key:'summary',label:t('Symptom','Признак'),type:'text',required:true,localized:true},
      {key:'body',label:t('Verification','Проверка'),type:'richtext',required:true,localized:true},
    ],
    items:studio.articles.map(([slug,title,summary,body])=>({
      id:'issue_'+slug,slug,publishedAt:'2026-12-03T00:00:00.000Z',draft:false,
      data:{title:t(...title),summary:t(...summary),body:t(...body)},
    })),
  }];
}

function draft(t,studio,art,defaultForm) {
  const [background,surfaceColor,text,muted,primary,secondary,accent]=studio.colors;
  const image={src:art.path,width:art.width,height:art.height,alt:t(...studio.alt)};
  const link=(label,href)=>({label:t(...label),href});
  const explore=link(studio.action,'/service');
  const viewCase=link(labels.case,'/work');
  const enquiry=link(labels.enquiry,'/brief');
  const hero=(title,description,variant,props={})=>block('hero',variant,{heading:t(...title),subheading:t(...description),...props});
  const lead=hero(studio.title,studio.intro,studio.hero,{
    image:{...image,priority:true},eyebrow:t(studio.name),primaryCta:explore,secondaryCta:viewCase,
  });
  const interaction=tool(t,studio,enquiry);
  const proof=studio.proof.map(([title,text])=>({title:t(...title),text:t(...text)}));
  const process=block('process',studio.id==='index-office'?'timeline':'numbered',{
    heading:t('How the work takes shape','Как устроена работа'),items:proof,
  });
  const caseCard=block('services','list',{
    heading:t(...labels.case),
    items:[{title:t(...studio.case),text:t(...studio.scenario),link:viewCase}],
  });
  const critique=block('features',studio.id==='flow-frame'?'bento':'list',{
    heading:t('Decisions in this example','Решения в этом примере'),items:proof.map(item=>({...item,icon:'check'})),
  },surface);
  const close=block('cta',studio.id==='variant-lab'?'centered':'card',{heading:t(...labels.task),cta:enquiry});
  const layouts={
    'imprint-office':[lead,block('gallery','feature',{items:[{image,caption:t(...studio.alt)}]}),caseCard,close],
    'flow-frame':[lead,process,caseCard,close],
    'signal-metric':[lead,interaction,caseCard],
    'index-office':[lead,interaction,process,close],
    'variant-lab':[lead,caseCard,critique,close],
  };
  const field=(name,type,label,required,maxLength)=>({name,type,label:t(...label),required,maxLength});
  const fields=[
    field('name','text',['Name','Имя'],true,120),field('email','email',['Email','Почта'],true,200),
    field('selection','text',['Selected scope','Выбранный объём'],false,240),
    field('message','textarea',['Your task','Ваша задача'],true,1600),
    field('consent','checkbox',['I agree to the processing of this request','Я согласен на обработку этой заявки'],true,10),
  ];
  const form=(id,formFields)=>({
    ...defaultForm(t),id,fields:formFields,notifyEmail:'',submitLabel:t(...labels.send),
    successMessage:t('Brief details validated.','Данные брифа прошли проверку.'),
  });
  const forms=[form('brief',fields)];
  if(studio.questions) forms.push(form('estimate',[
    ...studio.questions.map(([name,question])=>field(name,'text',question,true,180)),
    ...fields.filter(item=>item.name!=='selection'),
  ]));
  const page=(slug,title,description,sections)=>({slug,title,description,sections});
  const briefDescription=['Describe the audience and the outcome you need.','Коротко опишите аудиторию и нужный результат.'];
  return {
    preset:'paper',id:studio.id,name:studio.name,org:{email:'',phone:''},
    themePatch:{colors:{background,surface:surfaceColor,text,muted,primary,secondary,accent},
      fonts:{heading:studio.font,body:'system-sans'},radius:studio.radius,spacing:studio.spacing,container:1200},
    header:{variant:studio.header,props:{cta:enquiry}},
    footer:{variant:studio.footer,props:{text:t(studio.name)}},
    nav:[['/',...labels.home],['/service',...studio.action],['/work',...labels.case]],
    pages:[
      page('',studio.title,studio.intro,layouts[studio.id]),
      page('service',studio.service,studio.instruction,[hero(studio.action,studio.intro,'centered'),interaction,studio.mode==='quiz'?caseCard:close]),
      page('work',studio.case,studio.scenario,[hero(studio.case,studio.scenario,studio.hero,{
        image:{...image,priority:true},eyebrow:t(...labels.example),primaryCta:explore,secondaryCta:enquiry,
      }),critique,close]),
      page('brief',labels.enquiry,briefDescription,[hero(labels.enquiry,briefDescription,'centered'),block('contact','centered',{
        heading:t(...labels.task),form:'brief',
        intro:t('Use test data in the demo. For an HTML export, configure a form endpoint before collecting requests.',
          'В демо используйте тестовые данные. Для отправки заявок из HTML-версии подключите обработчик формы.'),
      })]),
    ],
    forms,collections:collection(t,studio),
  };
}

export function registerAgency({b5:catalogue,bx:templates,bL:build,bJ:validate,bN:defaultForm}) {
  const entries=studios.filter(studio=>!catalogue.some(template=>template.id===studio.id)).map(studio=>{
    const art=photos[studio.id];
    if(!art?.data) throw new Error('Missing agency photo: '+studio.id);
    return {
      id:studio.id,category:'agency',name:{en:studio.name,ru:studio.name},
      description:{en:studio.intro[0],ru:studio.intro[1]},
      build(settings) {
        const site=build(t=>draft(t,studio,art,defaultForm),settings);
        site.assets.push({path:art.path,mime:'image/webp',data:art.data});
        return validate(site);
      },
    };
  });
  const first=catalogue.findIndex(template=>template.category==='agency');
  catalogue.splice(first<0?catalogue.length:first,0,...entries);
  templates.unshift(...entries);
}
