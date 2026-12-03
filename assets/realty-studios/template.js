import { studios } from './content.js';
import { photos } from './photos.js';

const makeBlock = (type, variant, props, style = {}) => [type, { variant, props, style }];
const surface = {background:'surface'};
const title = ['Home','Главная'];
const contactNote = [
  'This template uses fictional property details. Use sample contact data in the demo. Connect a form endpoint before using a static export to collect requests.',
  'Характеристики объектов вымышлены. В демо используйте тестовые контакты. Для сбора заявок со статического сайта подключите обработчик формы.',
];

function calculator(t, studio) {
  return makeBlock('quiz', studio.id === 'sale-room' ? 'wide' : 'split', {
    heading:t(...studio.tool), intro:t(...studio.prompt),
    form:'scenario', basePrice:0, currency:t('€'),
    nextLabel:t('Next','Далее'), backLabel:t('Back','Назад'),
    finalTitle:t('Review the result and discuss the next step','Проверьте итог и обсудите следующий шаг'),
    steps:studio.steps.map(([field, question, options]) => ({
      field, question:t(...question),
      options:options.map(([label, price]) => ({label:t(...label), price})),
    })),
  }, surface);
}

function shortlist(t, studio, request) {
  return makeBlock('selection','multiple',{
    heading:t(...studio.tool), intro:t(...studio.prompt), selectionKey:studio.id,
    groupLabel:t(...studio.filters[0]), attributeLabel:t(...studio.filters[1]),
    pickLabel:t('Shortlist','В список'), selectionTitle:t('Your shortlist','Ваш список'),
    action:request,
    items:studio.items.map(([key, name, spec, group, attribute]) => ({
      key, title:t(...name), spec:t(...spec), group:t(...group), attribute:t(...attribute),
    })),
  },surface);
}

function makeDraft(t, studio, photo, defaultForm) {
  const [background,surfaceColor,text,muted,primary,secondary,accent] = studio.colors;
  const image = {src:photo.path,width:photo.width,height:photo.height,alt:t(...studio.alt)};
  const link = (label, href) => ({ label:t(...label), href });
  const request = link(studio.contact,'/request');
  const explore = link(studio.action,'/explore');
  const details = link(studio.detail,'/details');
  const lead = makeBlock('hero',studio.hero,{
    heading:t(...studio.title), subheading:t(...studio.intro), eyebrow:t(studio.name),
    image:{...image,priority:true},primaryCta:explore,secondaryCta:details,
  });
  const tool = studio.mode === 'quote' ? calculator(t,studio) : shortlist(t,studio,request);
  const notes = studio.notes.map(([heading, paragraph]) => ({title:t(...heading),text:t(...paragraph)}));
  const insight = makeBlock('process', studio.id === 'formline-quarter' ? 'timeline' : 'numbered',{
    heading:t(...studio.detail), items:notes,
  });
  const checklist = makeBlock('features','list',{
    heading:t(...studio.detail), items:notes.map(note => ({...note, icon:'check'})),
  },surface);
  const close = makeBlock('cta', studio.id === 'sale-room' ? 'centered' : 'card', {
    heading:t(...studio.contact), cta:request,
  });
  const homeByStudio = {
    'courtyard-homes':[lead,tool,checklist,close],
    'lease-line':[lead,tool,insight,close],
    'formline-quarter':[lead,insight,tool,close],
    'sale-room':[lead,tool,insight,close],
    'dockfield':[lead,tool,checklist,close],
  };

  const field = (name,type,label,required=true,maxLength=120) => ({
    name,type,label:t(...label),required,maxLength,
  });
  const contactFields = [
    field('name','text',['Name','Имя']),
    field('email','email',['Email','Почта'],true,200),
    field('message','textarea',['What would you like to discuss?','Что хотите обсудить?'],true,1000),
    field('consent','checkbox',['I agree to the processing of this request','Я согласен на обработку заявки'],true,10),
  ];
  const form = (id, fields) => ({
    ...defaultForm(t),id,fields,notifyEmail:'',
    submitLabel:t('Send request','Отправить заявку'),
    successMessage:t('Request received.','Заявка принята.'),
  });
  const forms = [form('request',[
    field('selection','text',['Objects on your shortlist','Объекты в вашем списке'],false,240),
    ...contactFields,
  ])];
  if (studio.steps) {
    forms.push(form('scenario',[
      ...studio.steps.map(([name,question]) => field(name,'text',question)),
      ...contactFields,
    ]));
  }

  const page = (slug,heading,description,sections) => ({slug,title:heading,description,sections});
  const smallHero = (heading, description) => makeBlock('hero','centered',{
    heading:t(...heading),subheading:t(...description),
  });
  const requestCopy = ['Share your preferred date and what you want to check.','Укажите удобную дату и что хотите уточнить.'];
  return {
    id:studio.id,name:studio.name,preset:'paper',org:{email:'',phone:''},
    themePatch:{
      colors:{background,surface:surfaceColor,text,muted,primary,secondary,accent},
      fonts:{heading:studio.font,body:'system-sans'},radius:studio.radius,spacing:'comfortable',container:1200,
    },
    header:{variant:studio.header,props:{cta:request}},
    footer:{variant:'minimal',props:{text:t(studio.name)}},
    nav:[['/',...title],['/explore',...studio.action],['/details',...studio.detail]],
    pages:[
      page('',studio.title,studio.intro,homeByStudio[studio.id]),
      page('explore',studio.action,studio.prompt,[smallHero(studio.action,studio.intro),tool,close]),
      page('details',studio.detail,studio.intro,[smallHero(studio.detail,studio.intro),insight,close]),
      page('request',studio.contact,requestCopy,[smallHero(studio.contact,requestCopy),makeBlock('contact','centered',{
        heading:t('Contact details','Контактные данные'),intro:t(...contactNote),form:'request',
      })]),
    ],
    forms,
  };
}

export function registerRealtyStudios({b5:catalogue,bx:templates,bL:build,bJ:validate,bN:defaultForm}) {
  const known = new Set(catalogue.map(template => template.id));
  const entries = studios.filter(studio => !known.has(studio.id)).map(studio => {
    const photo = photos[studio.id];
    if (!photo?.data) throw new Error('Missing property photo: ' + studio.id);
    return {
      id:studio.id,category:'realestate',name:{en:studio.name,ru:studio.name},
      description:{en:studio.intro[0],ru:studio.intro[1]},
      build(settings) {
        const site = build(t => makeDraft(t,studio,photo,defaultForm),settings);
        site.assets.push({path:photo.path,mime:'image/webp',data:photo.data});
        return validate(site);
      },
    };
  });
  const position = catalogue.findIndex(template => template.category === 'realestate');
  catalogue.splice(position === -1 ? catalogue.length : position, 0, ...entries);
  templates.unshift(...entries);
}
