import { landings } from './content.js';
import { photos } from './photos.js';
import { makeLandingRenderer } from './render.js';
import { landingCSS } from './styles.js';
import { runLandings } from './browser.js';

export const landingScript='('+runLandings.toString()+')();';
const variants=landings.map(({mode})=>'landing-'+mode);

export function registerLandingStudios(core){
  const {b5:catalogue,bx:templates,S:sections,bn:renderers,bX:h,cd:raw,bL:build,bJ:validate,bN:defaultForm}=core;
  if(catalogue.some(template=>template.id==='moveform'))return;
  const renderLanding=makeLandingRenderer(h,raw,landingCSS,landingScript);
  const baseHero=renderers.hero;
  renderers.hero=(section,ctx)=>variants.includes(section.variant)?renderLanding(section,ctx):baseHero(section,ctx);
  sections.hero.variants.push(...variants);
  const entries=landings.map(landing=>({
    id:landing.id,category:'landing',
    // Catalogue card keeps the original brand (main's release smoke looks it up); the site itself is localised.
    name:{en:landing.nameRu||landing.name,ru:landing.nameRu||landing.name},
    description:{en:landing.copy[0],ru:landing.copy[1]},
    build(settings){
      const art=photos[landing.photo];
      const site=build(t=>{
        const field=(name,type,en,ru,maxLength)=>({name,type,label:t(en,ru),maxLength,required:true});
        const form={...defaultForm(t),id:'landing-request',notifyEmail:'',
          fields:[field('name','text','Name','Имя',120),field('email','email','Email','Почта',200),
            field('message','textarea','Your request','Ваша задача',1500),field('consent','checkbox','I agree to sending this request','Я согласен на отправку заявки',10)]};
        return {
          id:landing.id,name:settings?.locales?.[0]==='ru'&&landing.nameRu?landing.nameRu:landing.name,preset:'paper',org:{email:'',phone:''},nav:[],
          header:{variant:'default',props:{cta:{label:t(...landing.action),href:'#landing-request'}}},
          footer:{variant:'minimal',props:{text:t(landing.name,landing.nameRu||landing.name)}},
          pages:[{slug:'',title:landing.title,description:landing.copy,sections:[
            ['hero',{variant:'landing-'+landing.mode,props:{
              heading:t(...landing.title),subheading:t(...landing.copy),eyebrow:t(landing.name,landing.nameRu||landing.name),
              image:art?{src:art.path,alt:t(...landing.alt),width:art.width,height:art.height}:undefined,
              primaryCta:{label:t(...landing.action),href:'#landing-request'},
            }}],
            ['contact',{variant:'centered',attrs:{id:'landing-request'},props:{
              heading:t(...landing.action),form:form.id,intro:t('Use test contact details in the demo. Connect a form endpoint before collecting requests from the HTML export.',
                'В демо используйте тестовые контакты. Для сбора заявок из HTML-экспорта подключите обработчик формы.'),
            }}],
          ]}],forms:[form],
        };
      },settings);
      if(art)site.assets.push({path:art.path,mime:'image/webp',data:art.data});
      return validate(site);
    },
  }));
  const position=catalogue.findIndex(template=>template.category==='landing');
  catalogue.splice(position<0?catalogue.length:position,0,...entries);
  templates.unshift(...entries);
}
