import {clinicContent} from './content.js';
import {clinicPhotos} from './photos.js';
import {makeMedicalRenderer} from './render.js';
import {runMedical} from './browser.js';
import {medicalCSS} from './styles.js';

const variant = 'medical-clinic';
export const medicalScript = '(' + runMedical.toString() + ')();';

export function registerMedical(core) {
  const {b5:catalogue,bx:templates,S:sections,bn:renderers,bX:h,cd:raw,bL:build,bJ:validate,bN:defaultForm}=core;
  if (catalogue.some(entry => entry.id === 'medical-iva')) return;
  const render = makeMedicalRenderer(h,raw,medicalCSS,medicalScript);
  const previous = renderers.hero;
  renderers.hero = (section,context) => section.variant === variant ? render(section,context) : previous(section,context);
  sections.hero.variants.push(variant);
  sections.hero.fields.push(...[
    ['clinicCaption','Подпись к фото','Photo caption'],
    ['clinicDoctorCount','Число врачей','Doctor count'],
    ['clinicServiceCount','Число направлений','Department count'],
    ['clinicLocationCount','Число филиалов','Location count'],
  ].map(([key,ru,en]) => ({key,kind:'text',label:{ru,en},variants:[variant],max:100})));
  const entries = Object.entries(clinicContent).map(([mode,clinic]) => {
    const id = 'medical-' + mode;
    const art = clinicPhotos[mode];
    const path = '/assets/img/' + id + '.webp';
    return {
      id,category:'medical',name:{en:clinic.name,ru:clinic.name},
      description:{en:clinic.description[0],ru:clinic.description[1]},
      build(settings) {
        const site = build(t => makeClinic(t,mode,clinic,id,{...art,src:path},defaultForm),settings);
        site.assets.push({path,mime:'image/webp',data:art.data});
        return validate(site);
      },
    };
  });
  const first = catalogue.findIndex(entry => entry.category === 'medical');
  catalogue.splice(first < 0 ? catalogue.length : first,0,...entries);
  templates.unshift(...entries);
}

function makeClinic(t,mode,clinic,id,art,defaultForm) {
  const iva = mode === 'iva';
  const titles = {
    services:iva ? ['Services','Услуги'] : ['Departments','Направления'],
    doctors:['Doctors','Врачи'],locations:['Locations','Филиалы'],
    guide:['Patient directory','Справочник пациента'],about:['About the clinic','О клинике'],
    licenses:['Licenses and documents','Лицензии и документы'],appointment:['Request an appointment','Записаться'],
    privacy:['Privacy','Конфиденциальность'],
  };
  const notes = {
    services:['Browse services, then choose a doctor or request an appointment.','Посмотрите услуги, выберите врача или отправьте запрос на приём.'],
    doctors:['Find a doctor by name or specialty.','Найдите врача по имени или специальности.'],
    locations:['Browse the clinics and the care offered at each location.','Выберите филиал и уточните доступные услуги.'],
    guide:['Find a directory entry by topic. Contact the clinic about which specialist to see.','Найдите тему в справочнике. Чтобы уточнить, к кому записаться, свяжитесь с клиникой.'],
    about:['Explore the clinic, its doctors and services.','Познакомьтесь с клиникой, её врачами и услугами.'],
    licenses:['This is a demo. Published license details and verification links will appear here.','Это демонстрационный сайт. Здесь появятся данные лицензий и ссылки для их проверки.'],
    appointment:['The clinic will confirm availability after receiving your request. Do not send diagnoses, test results or other medical information in this form.','Клиника подтвердит время после получения заявки. Не отправляйте через эту форму диагнозы, результаты анализов и другие медицинские сведения.'],
    privacy:['Replace this sample with the clinic’s contact-data privacy notice before accepting requests.','Перед приёмом заявок разместите политику клиники по обработке контактных данных.'],
  };
  const navKeys = iva ? ['services','doctors','about'] : ['doctors','services','locations','guide'];
  const link = (label,href) => ({label:t(...label),href});
  const portrait = {src:art.src,width:art.width,height:art.height,alt:iva
    ? t('Illustrative portrait of a doctor','Иллюстративный портрет врача')
    : t('Illustrative photo of clinicians in a corridor','Иллюстративная фотография врачей в клинике')};
  const hero = (view,title,intro,props={}) => ['hero',{variant,props:{
    heading:t(...title),subheading:t(...intro),image:undefined,eyebrow:undefined,
    primaryCta:undefined,secondaryCta:undefined,clinicMode:mode,clinicView:view,...props,
  }}];
  const page = (slug,title,description,sections) => ({slug,title,description,sections});
  const field = (name,en,ru,type='text',required=true,maxLength=120) => ({name,label:t(en,ru),type,required,maxLength});
  const form = {
    ...defaultForm(t),id:'clinic-appointment',
    fields:[
      field('name','Name','Имя'),field('email','Email','Электронная почта','email',true,200),
      field('selection','Preferred doctor and time','Предпочтительный врач и время','text',false,240),
      field('consent','I agree to the processing of my contact details','Я согласен на обработку контактных данных','checkbox',true,10),
    ],
    submitLabel:t('Send appointment request','Отправить заявку на приём'),
    successMessage:t('Request sent. The clinic will contact you to confirm availability.','Заявка отправлена. Клиника свяжется с вами, чтобы согласовать время.'),
  };
  const f = (key,en,ru,type='text') => ({key,label:t(en,ru),type,localized:true,required:key==='title'});
  const collection = (key,en,ru,fields,rows,values) => ({
    id:key,kind:'generic',label:t(en,ru),fields,
    items:rows.map(row=>({id:row[0],slug:row[0],draft:false,data:{title:t(row[1],row[2]),...values(row)}})),
  });
  const titleField = f('title','Title','Название');
  const summaryField = f('summary','Description','Описание','richtext');
  const categoryField = {key:'category',label:t('Service slug','Ключ услуги'),type:'text'};
  const groups = [
    collection('clinic-doctors','Doctors and request slots','Врачи и время для заявок',[
      titleField,summaryField,categoryField,{key:'slots',label:t('Request times, one HH:MM per line','Время для заявок, по одному HH:MM в строке'),type:'richtext'},
      {key:'image',label:t('Doctor photo','Фото врача'),type:'image'},
    ],clinic.doctors,row=>({
      summary:t(row[3],row[4]),category:row[5],slots:'10:30\n12:00\n16:30',
      ...(iva && row[0]==='anna-lebedeva'?{image:portrait}:{}),
    })),
    collection('clinic-services','Services and prices','Услуги и цены',[
      titleField,summaryField,f('price','Published starting price','Опубликованная цена от'),
    ],clinic.services,row=>({summary:t(row[3],row[4]),price:row[5]?t(row[5],row[6]):undefined})),
    collection('clinic-locations','Locations','Филиалы',[titleField,summaryField],clinic.locations,row=>({summary:t(row[3],row[4])})),
    collection('clinic-guide','Patient directory','Справочник пациента',[titleField,summaryField,categoryField],clinic.topics,row=>({summary:t(row[3],row[4]),category:row[5]})),
    collection('clinic-documents','Licenses and documents','Лицензии и документы',[
      titleField,summaryField,{key:'url',label:t('Public verification URL','Публичная ссылка для проверки'),type:'url'},
    ],[],()=>({})),
  ];
  return {
    id,name:clinic.name,preset:'paper',adminPreset:'catalog',org:{type:'MedicalClinic',phone:'',email:''},
    themePatch:{colors:clinic.colors,fonts:{heading:iva?'system-serif':'geometric',body:'system-sans'},radius:iva?'sm':'none',container:1440},
    nav:navKeys.map(key=>['/'+key,...titles[key]]),
    header:{variant:'default',attrs:{className:'bd-clinic-header bd-clinic-header-'+mode,data:{}},
      props:{logoText:t(clinic.name),logo:undefined,phone:undefined,cta:link(titles.appointment,'/appointment')}},
    footer:{variant:'default',props:{text:t(clinic.name),columns:[{
      title:t('Clinic information','Информация о клинике'),links:[...navKeys,'licenses','privacy'].map(key=>link(titles[key],'/'+key)),
    }]}},
    pages:[
      page('',[clinic.name,clinic.name],clinic.description,[hero('home',clinic.heading,clinic.intro,{
        image:portrait,clinicCaption:iva?t('Anna Lebedeva · Primary care physician','Анна Лебедева · терапевт'):undefined,
        clinicDoctorCount:'120',clinicServiceCount:'28',clinicLocationCount:'6',
      })]),
      ...['services','doctors','locations','guide','about','licenses','privacy'].map(key=>
        page(key,titles[key],notes[key],[hero(key,titles[key],notes[key])])),
      page('appointment',titles.appointment,notes.appointment,[
        hero('appointment',titles.appointment,notes.appointment),
        ['contact',{variant:'split',props:{heading:t('Your contact details','Контакты для связи'),intro:undefined,form:'clinic-appointment'}}],
      ]),
    ],
    forms:[form],collections:groups,
  };
}
