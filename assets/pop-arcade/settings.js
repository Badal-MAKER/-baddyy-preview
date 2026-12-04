const field=(key,ru,en,kind='text',extra={})=>({key,label:{ru,en},kind,...extra});
const text=(key,ru,en,max=160)=>field(key,ru,en,'text',{max});
const area=(key,ru,en)=>field(key,ru,en,'textarea',{max:500});
const list=(key,ru,en,maxItems,item)=>field(key,ru,en,'list',{maxItems,item});

export const fields=[
 ...[['yellow','Жёлтый','Yellow'],['cyan','Голубой','Cyan'],['pink','Розовый','Pink'],['ink','Чёрный','Ink'],['paper','Бумага','Paper']].map(([k,ru,en])=>text(k,ru+' · HEX',en+' · HEX',7)),
 ...[1,2,3,4].map(i=>text('chapterTitle'+i,'Название главы '+i,'Chapter '+i+' title')),
 list('characters','Персонажи','Characters',4,[text('id','Код','Code'),text('name','Имя','Name'),text('color','Цвет · HEX','Color · HEX',7),area('bubble','Реплика','Speech'),area('description','Описание','Description'),text('stats','Показатели','Stats')]),
 list('chapters','Комикс-сцены','Comic scenes',8,[text('title','Заголовок','Title'),area('first','Первая реплика','First line'),area('second','Вторая реплика','Second line')]),
 text('gameSeconds','Игра · время, сек.','Game · seconds',3),text('gameGoal','Игра · очки до победы','Game · target',3),text('gameCount','Игра · число капсул','Game · capsules',2),text('gameSpeed','Игра · скорость','Game · speed',4),
 list('releases','Работы студии','Studio releases',12,[text('title','Название','Title'),text('type','Направление','Type'),area('summary','Анонс','Summary'),area('details','Подробности','Details')]),
 text('ctaTitle','Заголовок брифа','Brief heading'),area('ctaCopy','Текст брифа','Brief copy'),text('ctaButton','Кнопка брифа','Brief button'),
].map(f=>({...f,variants:['pop-arcade-studio']}));
