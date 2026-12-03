import { programs } from './content.js';
import { photos } from './photos.js';

const block=(type,variant,props,style)=>[type,{variant,props,...(style?{style}:{})}];
const surface={background:'surface',paddingY:'md'};
const home=['Home','Главная'];

function interactive(t,course,request) {
  const heading=t(...course.tool);
  switch(course.mode) {
    case 'curriculum':
      return block('curriculum','accordion',{
        heading,modules:course.modules.map(([title,duration,lessons])=>({
          title:t(...title),duration:t(...duration),lessons:t(lessons.map(([en])=>en).join('\n'),lessons.map(([,ru])=>ru).join('\n')),
        })),
      },surface);
    case 'selection':
      return block('selection','single',{
        heading,intro:t(...course.prompt),selectionKey:course.id,
        groupLabel:t(...course.filters[0]),attributeLabel:t(...course.filters[1]),
        pickLabel:t('Choose group','Выбрать группу'),selectionTitle:t('Your trial group','Группа на пробный урок'),action:request,
        items:course.items.map(([key,title,spec,group,attribute])=>({
          key,title:t(...title),spec:t(...spec),group:t(...group),attribute:t(...attribute),
        })),
      },surface);
    case 'practice':
      return block('faq','accordion',{
        heading,items:course.practice.map(([question,answer])=>({q:t(...question),a:t(...answer)})),
      },surface);
    case 'estimate':
      return block('quiz','split',{
        heading,intro:t(...course.prompt),form:'estimate',basePrice:0,currency:t('€'),
        nextLabel:t('Next','Далее'),backLabel:t('Back','Назад'),
        finalTitle:t('Discuss the example estimate','Обсудите пример сметы'),
        steps:course.steps.map(([field,question,options])=>({
          field,question:t(...question),options:options.map(([label,price])=>({label:t(...label),price})),
        })),
      },surface);
    case 'search':
      return block('search','sidebar',{
        heading,collection:'requirements',placeholder:t('Transcript, statement, language…','Выписка, письмо, язык…'),
        emptyText:t('No results. Try a different word.','Ничего не найдено. Попробуйте другое слово.'),
      },surface);
    default: throw new Error('Unknown course type: '+course.mode);
  }
}

function requirements(t,articles) {
  if(!articles)return [];
  return [{
    id:'requirements',label:t('Requirements','Требования'),kind:'posts',
    fields:[
      {key:'title',label:t('Title','Название'),type:'text',required:true,localized:true},
      {key:'summary',label:t('Summary','Кратко'),type:'text',required:true,localized:true},
      {key:'body',label:t('Details','Подробности'),type:'richtext',required:true,localized:true},
    ],
    items:articles.map(([slug,title,summary,body])=>({
      id:'requirement-'+slug,slug,publishedAt:'2026-11-01T00:00:00.000Z',draft:false,
      data:{title:t(...title),summary:t(...summary),body:t(...body)},
    })),
  }];
}

function makeSite(t,course,photo,defaultForm) {
  const [background,surfaceColor,text,muted,primary,secondary,accent]=course.colors;
  const link=(label,href)=>({label:t(...label),href});
  const explore=link(course.action,'/explore');
  const about=link(course.detail,'/details');
  const request=link(course.contact,'/request');
  const image={src:photo.path,width:photo.width,height:photo.height,alt:t(...course.alt),priority:true};
  const hero=(title,intro,variant='centered',props={})=>block('hero',variant,{
    heading:t(...title),subheading:t(...intro),...props,
  });
  const lead=hero(course.title,course.intro,course.hero,{
    image,eyebrow:t(course.name),primaryCta:explore,secondaryCta:about,
  });
  const tool=interactive(t,course,request);
  const notes=course.notes.map(([title,body])=>({title:t(...title),text:t(...body)}));
  const process=block('process',course.mode==='curriculum'?'timeline':'numbered',{
    heading:t(...course.detail),items:notes,
  });
  const facts=block('features','list',{
    heading:t(...course.detail),items:notes.map(note=>({...note,icon:'check'})),
  },surface);
  const close=block('cta','card',{
    heading:t(...course.contact),cta:request,secondaryCta:explore,
  });
  const homeSections={
    'kiln-school':[lead,tool,process,close],
    'parlo-studio':[lead,facts,close],
    'proof-club':[lead,tool,close],
    'shift-campus':[lead,process,close],
    'northbridge-online':[lead,tool,facts,close],
  };
  const field=(name,type,label,required=true,maxLength=180)=>({name,type,label:t(...label),required,maxLength});
  const contactFields=[
    field('name','text',['Name','Имя']),
    field('email','email',['Email','Почта'],true,200),
    field('message','textarea',['Your question or goal','Ваш вопрос или цель'],true,1200),
    field('consent','checkbox',['I agree to the processing of my request','Я согласен на обработку заявки'],true,10),
  ];
  const form=(id,fields)=>({
    ...defaultForm(t),id,fields,notifyEmail:'',
    submitLabel:t('Send request','Отправить заявку'),successMessage:t('Request received.','Заявка принята.'),
  });
  const forms=[form('request',course.items
    ? [field('selection','text',['Selected group','Выбранная группа'],false,250),...contactFields]
    : contactFields)];
  if(course.steps){
    forms.push(form('estimate',[
      ...course.steps.map(([name,question])=>field(name,'text',question)),...contactFields,
    ]));
  }
  const page=(slug,title,description,sections)=>({slug,title,description,sections});
  return {
    id:course.id,name:course.name,preset:'paper',org:{email:'',phone:''},
    themePatch:{colors:{background,surface:surfaceColor,text,muted,primary,secondary,accent},
      fonts:{heading:course.font,body:'system-sans'},radius:course.radius,spacing:'compact',container:1120},
    header:{variant:course.header,props:{cta:request}},
    footer:{variant:'minimal',props:{text:t(course.name)}},
    nav:[['/',...home],['/explore',...course.action],['/details',...course.detail]],
    pages:[
      page('',course.title,course.intro,homeSections[course.id]),
      page('explore',course.action,course.prompt||course.intro,
        [hero(course.action,course.prompt||course.intro),tool,close]),
      page('details',course.detail,course.intro,[hero(course.detail,course.intro),process,close]),
      page('request',course.contact,course.request,[hero(course.contact,course.request),block('contact','centered',{
        heading:t('Contact details','Контактные данные'),form:'request',
        intro:t('Use sample data in the demo. Set a form endpoint before collecting requests on the static site.',
          'В демо используйте тестовые данные. Для сбора заявок со статического сайта подключите обработчик формы.'),
      })]),
    ],
    forms,collections:requirements(t,course.articles),
  };
}

export function registerEducationStudios({b5:catalogue,bx:templates,bL:build,bJ:validate,bN:defaultForm}) {
  const known=new Set(catalogue.map(template=>template.id));
  const entries=programs.filter(course=>!known.has(course.id)).map(course=>{
    const photo=photos[course.id];
    if(!photo)throw new Error('Missing education artwork: '+course.id);
    return {
      id:course.id,category:'education',name:{en:course.name,ru:course.name},
      description:{en:course.intro[0],ru:course.intro[1]},
      build(settings){
        const site=build(t=>makeSite(t,course,photo,defaultForm),settings);
        site.assets.push({path:photo.path,mime:'image/webp',data:photo.data});
        return validate(site);
      },
    };
  });
  const position=catalogue.findIndex(template=>template.category==='education');
  catalogue.splice(position===-1?catalogue.length:position,0,...entries);
  templates.unshift(...entries);
}
