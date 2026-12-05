import { createForgefieldRenderer } from './render.js';
import { runForgefield } from './browser.js';
import { css } from './styles.js';
import { photo } from './photo.js';

export const forgefieldScript = '(() => {const run = ('+runForgefield.toString()+');if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run,{once:true});else run();})();';
export const forgefieldPages = [
  ['', 'Build the cell your line needs', 'Роботизированная ячейка для вашей линии', 'Configure end-of-line automation around your loads, target throughput and available floor space.','Подберите автоматизацию конца линии под ваши грузы, целевую производительность и доступную площадь.'],
  ['systems','Automation systems','Системы автоматизации','Compare palletizing, depalletizing and case packing systems.','Сравните системы палетирования, депалетирования и упаковки в короба.'],
  ['pallet','Palletizing system','Палетирование','Build stable carton and product loads for dispatch.','Формируйте устойчивые паллеты из коробов и продукции для отгрузки.'],
  ['depallet','Depalletizing system','Депалетирование','Feed cartons from inbound pallets.','Подавайте короба с входящих паллет на линию.'],
  ['pack','Case packing system','Упаковка в короба','Pack products into shipping cases.','Укладывайте продукцию в транспортные короба.'],
  ['configure','Configure your automation system','Подбор оборудования','Enter product dimensions and rate, pallet size and floor clearance.','Укажите размеры продукта, производительность, размер паллеты и свободную площадь.'],
  ['specification','Configuration result','Результат подбора','Review the proposed cell and save its preliminary specification.','Проверьте предложенную ячейку и сохраните её предварительную спецификацию.'],
  ['layout','Layout drawing','Схема размещения','Review a demonstration floor plan and download the reference drawing.','Посмотрите демонстрационную схему цеха и скачайте справочный чертёж.'],
  ['requirements','Requirements checklist','Чек-лист требований','Check integration and site requirements before engineering review.','Проверьте требования к интеграции и площадке до инженерной экспертизы.'],
  ['resources','Resources','Материалы','Find planning documents and application guides.','Документы для планирования и отраслевые руководства.'],
  ['service','Service','Сервис','Plan installation, training and maintenance.','Спланируйте монтаж, обучение персонала и обслуживание.'],
  ['food-plant-case','End-of-line automation for food plants','Кейс пищевого производства','Explore a demonstration carton handling and palletizing workflow.','Демонстрационный процесс обработки коробов и палетирования.'],
  ['food-beverage','Automation for food & beverage plants','Автоматизация пищевых производств','Plan hygienic end-of-line packing and palletizing in food and beverage facilities.','Спланируйте гигиеничную упаковку и палетирование на производствах продуктов питания и напитков.'],
  ['high-mix-palletizing','Palletizing for high-mix lines','Палетирование для линий с частой сменой SKU','Compare layouts and equipment for lines with multiple carton sizes and fast changeovers.','Сравните планировки и оборудование для линий с разными форматами коробов и быстрой переналадкой.'],
  ['distribution-case','High-mix handling for distribution centers','Кейс распределительного центра','Explore sample mixed-carton palletizing requirements for distribution centers.','Пример требований к палетированию смешанных коробов в распределительном центре.'],
  ['request-quote','Request a quote','Запросить предложение','Review the attachment and prepare a demonstration engineering enquiry.','Проверьте вложение и подготовьте демонстрационный инженерный запрос.'],
  ['confirmation','Request confirmation','Подтверждение заявки','Review the local demonstration receipt.','Посмотрите демо-квитанцию, сохранённую в браузере.'],
];

export function registerForgefield(core) {
  const {b5:catalogue,bx:templates,S:sections,bn:renderers,bX:h,cd:raw,bL:buildTemplate}=core;
  const id='forgefield';
  if(catalogue.some(template=>template.id===id)) return;
  const template={
    id,category:'b2b',name:{en:'FORGEFIELD',ru:'FORGEFIELD'},
    description:{en:'Industrial automation catalogue, equipment configurator and specification-to-quote flow.',ru:'Промышленная автоматизация, подбор оборудования, спецификация и заявка.'},
    build(settings) {
      return buildTemplate(L=>({
        id,name:'FORGEFIELD',preset:'paper',noHeader:true,forms:[],org:{email:'',phone:''},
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
  const render=createForgefieldRenderer(h,raw,css,forgefieldScript,photo);
  renderers.hero=(section,context)=>section.variant===id?render(section,context):original(section,context);
  sections.hero.variants.push(id);
  const first=catalogue.findIndex(item=>item.category==='b2b');
  catalogue.splice(first<0?catalogue.length:first,0,template);
  if(templates!==catalogue) templates.unshift(template);
}
