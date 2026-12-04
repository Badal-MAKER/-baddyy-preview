import { photos } from './photos.js';
import { makeApprovedRenderer } from './render.js';
import { approvedCSS } from './styles.js';
import { runApprovedStudios } from './browser.js';

export const approvedScript = '(' + runApprovedStudios.toString() + ')();';
const definitions = [
  {
    id:'currents-27', name:'CURRENTS / 27', category:'events', variant:'currents-conference',
    title:['Where money moves next.', 'Куда движутся деньги.'],
    copy:['An independent conference on the future of payments.', 'Независимая конференция о будущем платежей.'],
    alt:['Faceted blue glass', 'Гранёное синее стекло'],
    cta:['Get a pass', 'Получить билет'],
    colors:{background:'#f7fbfe',surface:'#ffffff',text:'#07132e',muted:'#445e72',primary:'#07132e',secondary:'#dceff8',accent:'#09a9c8'},
    nav:[['agenda','Agenda','Программа'],['speakers','Speakers','Спикеры'],['request','Tickets','Билеты']],
  },
  {
    id:'vesper-lab', name:'VESPER LAB', category:'ecommerce', variant:'vesper-shop',
    title:['A softer evening.', 'Мягкий вечер.'],
    copy:['Daily skincare for a quieter routine.', 'Ежедневный уход в спокойном ритме.'],
    alt:['Vesper Lab Night Concentrate bottle covered in water droplets', 'Флакон ночного концентрата Vesper Lab в каплях воды'],
    cta:['Ask about an order', 'Уточнить заказ'],
    colors:{background:'#f7f1ee',surface:'#ffffff',text:'#382138',muted:'#6c536a',primary:'#472643',secondary:'#f5e5d8',accent:'#9c7a9b'},
    nav:[['routine','Routine','Уход'],['shop','Shop','Магазин'],['bag','Bag','Корзина']],
  },
];
const variants = new Set(definitions.map(entry => entry.variant));

export function registerApprovedStudios(core) {
  const {b5:catalogue,bx:templates,S:sections,bn:renderers,bX:h,cd:raw,bL:build,bJ:validate,bN:defaultForm} = core;
  if (catalogue.some(template => template.id === 'currents-27')) return;
  const render = makeApprovedRenderer(h,raw,approvedCSS,approvedScript);
  const baseHero = renderers.hero;
  renderers.hero = (section,ctx) => variants.has(section.variant) ? render(section,ctx) : baseHero(section,ctx);
  sections.hero.variants.push(...variants);

  for (const {id,name,category,variant,title,copy,alt,cta,colors,nav} of definitions) {
    const template = {
      id, category, name:{en:name,ru:name}, description:{en:copy[0],ru:copy[1]},
      build(settings) {
        const art = photos[id];
        const site = build(t => {
          const field = (name,type,en,ru,maxLength) => ({name,type,label:t(en,ru),maxLength,required:true});
          const form = {
            ...defaultForm(t), id:'approved-request', notifyEmail:'',
            fields:[field('name','text','Name','Имя',120),field('email','email','Email','Почта',200),
              field('message','textarea','Your request','Ваш запрос',1500),
              field('consent','checkbox','I agree to sending this request','Я согласен на отправку заявки',10)],
          };
          return {
            id,name,preset:'paper',org:{email:'',phone:''},
            themePatch:{colors,fonts:{heading:'system-sans',body:'system-sans'},radius:'sm',container:1280},
            nav:nav.map(([anchor,en,ru]) => ['#'+anchor,en,ru]),
            header:{variant:'default',props:{cta:{label:t(...cta),href:'#request'}}},
            footer:{variant:'minimal',props:{text:t(name)}},
            pages:[{slug:'',title,description:copy,sections:[
              ['hero',{variant,props:{
                eyebrow:t(name),heading:t(...title),subheading:t(...copy),
                image:{src:art.path,alt:t(...alt),width:art.width,height:art.height},
                primaryCta:{label:t(...cta),href:'#request'},
              }}],
              ['contact',{variant:'centered',attrs:{id:'request'},props:{
                heading:t(...cta),form:form.id,
                intro:t('This is a sample form. Use test details in the demo.',
                  'Это демонстрационная форма. Используйте тестовые данные.'),
              }}],
            ]}],forms:[form],
          };
        },settings);
        site.assets.push({path:art.path,mime:'image/webp',data:art.data});
        return validate(site);
      },
    };
    const position = catalogue.findIndex(entry => entry.category === category);
    catalogue.splice(position === -1 ? catalogue.length : position,0,template);
    templates.unshift(template);
  }
}
