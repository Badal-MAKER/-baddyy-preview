import { createForgefieldRenderer } from './render.js';
import { runForgefield } from './browser.js';
import { css } from './styles.js';
import { photo } from './photo.js';
import { withLegacyThemeStyle } from '../theme-bridge.js';

export const forgefieldScript = '(() => {const run = ('+runForgefield.toString()+');if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run,{once:true});else run();})();';
export const forgefieldPages = [
  ['', 'Build the cell your line needs', 'Роботизированная ячейка для вашей линии', 'Configure end-of-line automation around your loads, target throughput and available floor space.','Подберите автоматизацию конца линии под ваши грузы, целевую производительность и доступную площадь.'],
  ['systems','Automation systems','Системы автоматизации','Compare palletizing, depalletizing and case packing systems.','Сравните системы палетирования, депалетирования и упаковки в короба.'],
  ['pallet','Palletizing system','Палетирование','Build stable carton and product loads for dispatch.','Формируйте устойчивые паллеты из коробов и продукции для отгрузки.'],
  ['depallet','Depalletizing system','Депалетирование','Feed cartons from inbound pallets.','Подавайте короба с входящих паллет на линию.'],
  ['pack','Case packing system','Упаковка в короба','Pack products into shipping cases.','Укладывайте продукцию в транспортные короба.'],
  ['configure','Configure your automation system','Подбор оборудования','Enter product dimensions and rate, pallet size and floor clearance.','Укажите размеры продукта, производительность, размер паллеты и свободную площадь.'],
  ['specification','Configuration result','Результат подбора','Review the proposed cell and save its preliminary specification.','Проверьте предложенную ячейку и сохраните её предварительную спецификацию.'],
  ['layout','Layout drawing','Схема размещения','Review an example floor plan and download the reference drawing.','Посмотрите пример схемы цеха и скачайте справочный чертёж.'],
  ['requirements','Requirements checklist','Чек-лист требований','Check integration and site requirements before engineering review.','Проверьте требования к интеграции и площадке до инженерной экспертизы.'],
  ['resources','Resources','Материалы','Find planning documents and application guides.','Документы для планирования и отраслевые руководства.'],
  ['service','Service','Сервис','Plan installation, training and maintenance.','Спланируйте монтаж, обучение персонала и обслуживание.'],
  ['food-plant-case','End-of-line automation for food plants','Кейс пищевого производства','Explore an example carton handling and palletizing workflow.','Пример процесса обработки коробов и палетирования.'],
  ['food-beverage','Automation for food & beverage plants','Автоматизация пищевых производств','Plan hygienic end-of-line packing and palletizing in food and beverage facilities.','Спланируйте гигиеничную упаковку и палетирование на производствах продуктов питания и напитков.'],
  ['high-mix-palletizing','Palletizing for high-mix lines','Палетирование для линий с частой сменой SKU','Compare layouts and equipment for lines with multiple carton sizes and fast changeovers.','Сравните планировки и оборудование для линий с разными форматами коробов и быстрой переналадкой.'],
  ['distribution-case','High-mix handling for distribution centers','Кейс распределительного центра','Explore sample mixed-carton palletizing requirements for distribution centers.','Пример требований к палетированию смешанных коробов в распределительном центре.'],
  ['request-quote','Request a quote','Запросить предложение','Review the attachment and send an engineering enquiry.','Проверьте вложение и отправьте инженерный запрос.'],
  ['confirmation','Request confirmation','Подтверждение заявки','The status of your request.','Статус вашей заявки.'],
];

// Lead contract v1: the quote request with the configurator parameters as flat labelled fields (raw inputs in _raw).
function quoteForm(L) {
  const text=(name,en,ru,maxLength=40,required=false)=>({name,type:'text',label:L(en,ru),required,maxLength});
  return {id:'quote-request',submitLabel:L('Send request','Отправить заявку'),
    successMessage:L('Request sent. We will reply by email.','Заявка отправлена. Ответим по электронной почте.'),
    fields:[text('company','Company','Компания',160,true),text('name','Contact name','Контактное лицо',140,true),
      {name:'email',type:'email',label:L('Work email','Рабочий e-mail'),required:true,maxLength:160},
      {name:'notes',type:'textarea',label:L('Project notes','Комментарий к проекту'),required:false,maxLength:2000},
      text('request_type','Request type','Тип запроса',160),text('family','Equipment family','Тип оборудования',80),text('model','Proposed model','Предложенная модель'),
      text('rate','Throughput, cases/min','Производительность, коробов/мин'),text('load_length','Load length, mm','Длина груза, мм'),text('load_width','Load width, mm','Ширина груза, мм'),
      text('load_height','Load height, mm','Высота груза, мм'),text('load_weight','Load weight, kg','Масса груза, кг'),text('pallet_length','Pallet length, mm','Длина паллеты, мм'),
      text('pallet_width','Pallet width, mm','Ширина паллеты, мм'),text('floor_length','Floor length, m','Длина площадки, м'),text('floor_width','Floor width, m','Ширина площадки, м'),
      text('checklist','Checklist confirmed','Отмечено в чек-листе',600)]};
}

export function registerForgefield(core) {
  const {b5:catalogue,bx:templates,S:sections,bn:renderers,bX:h,cd:raw,bL:buildTemplate,lead}=core;
  const id='forgefield';
  if(catalogue.some(template=>template.id===id)) return;
  const template={
    id,category:'b2b',lead:{formId:'quote-request'},name:{en:'FORGEFIELD',ru:'FORGEFIELD'},
    description:{en:'Industrial automation catalogue, equipment configurator and specification-to-quote flow.',ru:'Промышленная автоматизация, подбор оборудования, спецификация и заявка.'},
    build(settings) {
      return buildTemplate(L=>({
        id,name:'FORGEFIELD',preset:'paper',noHeader:true,forms:[quoteForm(L)],org:{email:'',phone:''},
        themePatch:{colors:{background:'#112fb6',surface:'#1b2737',text:'#f5f7ff',primary:'#ff7324',muted:'#bbc9db',secondary:'#101e61',accent:'#ff7324'}},
        nav:forgefieldPages.filter(([slug])=>['systems','configure','resources','service','request-quote'].includes(slug)).map(([slug,en,ru])=>['/'+slug,en,ru]),
        pages:forgefieldPages.map(([slug,en,ru,description,descriptionRu])=>({
          slug,title:[en,ru],description:[description,descriptionRu],
          sections:[['hero',{variant:id,props:{forgePage:slug,heading:L(en,ru),subheading:L(description,descriptionRu)}}]],
        })),
      }),settings);
    },
  };
  const original=renderers.hero;
  // The photo arrives after start-up (production loads template photos on demand), so the renderer is
  // rebuilt once it changes instead of keeping the empty placeholder it saw at install time.
  let render=null,seen=null;
  renderers.hero=(section,context)=>{
    if(section.variant!==id) return original(section,context);
    if(seen!==photo){seen=photo;render=createForgefieldRenderer(h,raw,css,lead.withClient(forgefieldScript),photo);}
    return withLegacyThemeStyle(render(section,context),h,raw,id,context?.site?.theme);
  };
  sections.hero.variants.push(id);
  const first=catalogue.findIndex(item=>item.category==='b2b');
  catalogue.splice(first<0?catalogue.length:first,0,template);
  if(templates!==catalogue) templates.unshift(template);
}
