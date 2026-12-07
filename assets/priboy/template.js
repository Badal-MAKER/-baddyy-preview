import * as core from '../core-DIQtvSQ8.js';
const files = {hero:'hero', chef:'chef', interior:'interior', seabass:'dish-1', crudo:'dish-2'};
async function loadPhoto(file) {
  const response = await fetch(new URL('./photos/'+file+'.webp',import.meta.url));
  if (!response.ok) throw new Error('Priboy photograph unavailable: '+file);
  const blob = await response.blob();
  return new Promise((resolve,reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}
const photos = Object.fromEntries(await Promise.all(Object.entries(files).map(async ([key,file]) => [key,await loadPhoto(file)])));
const path = key => '/assets/img/priboy-' + key + '.webp';
const name = {en:'Priboy — Restaurant', ru:'Прибой — ресторан'};
const description = {en:'A seafood restaurant on the Moika with a daily catch board, a charcoal grill and table requests.', ru:'Рыбный ресторан на Мойке с доской улова дня, грилем на углях и заявками на бронь.'};

export function registerPriboy(core) {
  const id = 'priboy-restaurant';
  if (core.b5.some(template => template.id === id)) return;
  const template = {id, category:'horeca', name, description, build(settings) {
    const site = core.bL(L => {
      const image = (key,en,ru) => ({src:path(key), alt:L(en,ru)});
      const heroBlock = (heading, subheading, photo, extra={}) => ['hero',{variant:'split', props:{heading, subheading, image:photo, ...extra}}];
      const list = (heading, rows) => ['features',{variant:'list',props:{heading, items:rows.map(([en,ru,body,copy])=>({title:L(en,ru),text:L(body,copy)}))}}];
      const menu = L('Menu','Меню');
      const book = L('Request a table','Забронировать стол');
      const form = core.bN(L, [
        {name:'visit_date',type:'text',label:L('Preferred date (YYYY-MM-DD)','Желаемая дата (ГГГГ-ММ-ДД)'),required:true,maxLength:10},
        {name:'visit_time',type:'text',label:L('Preferred time (HH:MM)','Желаемое время (ЧЧ:ММ)'),required:true,maxLength:5},
        {name:'guests',type:'text',label:L('Number of guests (1–12)','Число гостей (1–12)'),required:true,maxLength:2},
      ]);
      form.fields = form.fields.map(field => field.name === 'phone' ? {...field, required:true}
        : field.name === 'message' ? {...field, required:false,label:L('Occasion or special requests','Повод или пожелания')} : field);
      form.submitLabel = L('Request a table','Отправить заявку');
      form.successMessage = L('Request received. Please wait for the restaurant to confirm your table.','Заявка получена. Дождитесь подтверждения ресторана.');
      return {id,name:'Priboy · Прибой',preset:'paper',orgType:'Restaurant',
        themePatch:{colors:{background:'#F1F4F2',surface:'#FFFFFF',text:'#0F2733',muted:'#485D65',primary:'#0F2733',secondary:'#D5DCD8',accent:'#E9C46A'}},
        nav:[['/menu','Menu','Меню'],['/contact','Reservations','Бронирование']],
        pages:[
          {slug:'',title:[name.en,name.ru],description:[description.en,description.ru],sections:[
            heroBlock(L('The sea came in this morning','Море, которое приехало сегодня утром'),L('Fresh fish and shellfish over charcoal in Saint Petersburg.','Рыба и морепродукты на углях в Санкт-Петербурге.'),image('hero','Fresh oysters on ice with lemon','Свежие устрицы на льду с лимоном'),{primaryCta:{label:book,href:'/contact'},secondaryCta:{label:menu,href:'/menu'}}),
            list(L('On ice today','Что сегодня на льду'),[['King crab','Камчатский краб','Sea of Okhotsk · 2,900 ₽ / 100 g','Охотское море · 2 900 ₽ / 100 г'],['Gillardeau oysters','Устрицы Гилардо','Brittany · 690 ₽ each','Бретань · 690 ₽ / шт'],['Diver scallops','Морской гребешок','Murmansk · 540 ₽ each','Мурманск · 540 ₽ / шт']]),
            heroBlock(L('Artyom Volkov','Артём Волков'),L('“I wait to see what the sea brings, then try to stay out of its way.”','«Я жду, что привезёт море, и стараюсь ему не мешать».'),image('chef','The chef at the pass','Шеф на раздаче')),
            heroBlock(L('A window on the Moika','Окна на Мойку'),L('Ask for a window seat or a place at the open kitchen.','Попросите место у окна или за шеф-стойкой.'),image('interior','Dining room overlooking the canal','Зал с видом на канал')),
            list(L('Events and private dining','События и закрытые ужины'),[['Chef’s table','Шеф-стол','Seven courses · 9,500 ₽ per guest','Семь подач · 9 500 ₽ за гостя'],['Private dining','Банкет','Up to 64 guests','До 64 гостей'],['Oysters and champagne','Устрицы и шампанское','Oyster tasting with live jazz','Дегустация устриц под живой джаз']]),
            ['faq',{props:{heading:L('Before your visit','Перед визитом'),items:[{q:L('Is there a dress code?','Есть ли дресс-код?'),a:L('Come as you are.','Приходите так, как вам удобно.')},{q:L('Are children welcome?','Можно ли с детьми?'),a:L('Yes. Children’s menus and high chairs are available.','Да. Есть детское меню и высокие стулья.')} ]}}]
          ]},
          {slug:'menu',title:['Menu','Меню'],description:['From the charcoal grill and raw bar.','Блюда на углях и сырые закуски.'],sections:[
            heroBlock(L('Charcoal-grilled sea bass','Сибас на углях'),L('Roasted leek and beurre blanc · 3,400 ₽','Печёный порей, бёр-блан · 3 400 ₽'),image('seabass','Grilled sea bass','Сибас на углях')),
            heroBlock(L('Scallop crudo','Крудо из гребешка'),L('Yuzu, dill and salted gooseberries · 1,450 ₽','Юдзу, укроп и солёный крыжовник · 1 450 ₽'),image('crudo','Scallop crudo with citrus','Крудо из гребешка с цитрусами'))]},
          {slug:'contact',title:['Reservations','Бронирование'],description:['Request a table on the Moika.','Оставьте заявку на стол на Мойке.'],sections:[['contact',{props:{heading:book,intro:L('12 Moika Embankment. The restaurant will confirm availability.','Набережная Мойки, 12. Ресторан подтвердит наличие свободного стола.'),form:form.id}}]]}
        ],forms:[form]};
    },settings);
    for(const [key,url] of Object.entries(photos)) site.assets.push({path:path(key),mime:'image/webp',data:url.split(',')[1]});
    return core.bJ(site);
  }};
  core.b5.unshift(template);

}

registerPriboy(core);
