export const id='prism-beauty';
export const nav=[['skincare','Skincare','Уход за лицом'],['makeup','Makeup','Макияж'],['body','Hair & Body','Волосы и тело'],['brands','Brands','Бренды'],['new-in','New In','Новинки'],['deals','Deals','Предложения']];
export const products=[
  ['water-cream','Hyaluronic Water Cream','Увлажняющий крем с гиалуроновой кислотой','veil-lab','skincare','hydration','hyaluronic-acid',18,'30|12;50|0','Lightweight gel cream for a simple daily routine.','Лёгкий гель-крем для ежедневного ухода.','Aqua, glycerin, sodium hyaluronate'],
  ['vitamin-serum','Vitamin C Brightening Serum','Сыворотка с витамином C','day-works','skincare','radiance,texture','vitamin-c',24,'15|6;30|9','A lightweight serum for a fresh-looking finish.','Лёгкая сыворотка для ухода за тусклой кожей.','Aqua, glycerin, ascorbyl glucoside'],
  ['barrier-cream','Ceramide Barrier Cream','Крем с церамидами','veil-lab','skincare','barrier,soothing','ceramides',20,'30|10;50|8','Rich cream with a soft finish.','Насыщенный крем с мягким финишем.','Aqua, glycerin, ceramide NP'],
  ['daily-cleanser','Daily Soft Cleanser','Мягкое средство для умывания','veil-lab','skincare','barrier,blemish','glycerin',14,'75|7;150|12','A gentle rinse-off cleanser.','Мягкое смываемое средство для лица.','Aqua, glycerin, coco-glucoside'],
  ['rose-mist','Rose Water Mist','Увлажняющий мист','day-works','skincare','hydration','glycerin',16,'50|6;100|0','A fine facial mist with a fresh finish.','Мелкодисперсный мист для лица.','Aqua, glycerin, rosa damascena flower water'],
  ['body-lotion','Daily Body Lotion','Ежедневный лосьон для тела','day-works','body','hydration','ceramides',22,'100|12;200|4','A light lotion for everyday body care.','Лёгкий лосьон для ежедневного ухода за телом.','Aqua, glycerin, ceramide NP'],
  ['soft-lip-tint','Soft Lip Tint','Тинт для губ','day-works','makeup','','',17,'6|10','A sheer wash of color for lips.','Полупрозрачный оттенок для губ.','Ricinus communis seed oil, candelilla wax, color pigments'],
];
export const needs=[['hydration','Hydration','Увлажнение'],['radiance','Brightening','Сияние'],['blemish','Blemish Care','Уход за проблемной кожей'],['texture','Texture Care','Уход за текстурой кожи'],['soothing','Soothing','Успокаивающий уход'],['barrier','Barrier Care','Уход за защитным барьером']];
export const ingredients=[
  ['hyaluronic-acid','Hyaluronic acid','Гиалуроновая кислота','Explore products formulated with sodium hyaluronate.','Подборка средств с гиалуронатом натрия.'],
  ['vitamin-c','Vitamin C','Витамин C','Browse formulas with a vitamin C derivative.','Средства с производным витамина C.'],
  ['ceramides','Ceramides','Церамиды','Find ceramide formulas for face and body.','Средства с церамидами для лица и тела.'],
  ['glycerin','Glycerin','Глицерин','Discover everyday formulas with glycerin.','Средства с глицерином для ежедневного ухода.'],
];
export const brands=[
  ['veil-lab','Veil Lab','Veil Lab','Simple face care with a focus on texture.','Базовый уход за лицом с акцентом на текстуры.'],
  ['day-works','Day Works','Day Works','Everyday products for face and body.','Ежедневные средства для лица и тела.'],
];
export const guides=[
  ['build-a-routine','Build a simple routine','Соберите простой уход','Start with cleansing and a moisturizer. Compare textures and introduce one new product at a time.','Начните с очищения и увлажнения. Сравнивайте текстуры и вводите по одному новому средству.'],
  ['read-a-label','Read an ingredient label','Как читать состав','Use the ingredient directory to find formulas. Review the complete INCI list on each product.','Используйте справочник для поиска средств. Полный список INCI смотрите в карточке товара.'],
];
export const pages=[
  ['', 'Find what fits your skin','Подберите уход для своей кожи','Discover skincare, makeup, hair & body essentials for your unique needs.','Найдите косметику и уход за лицом, волосами и телом под свои задачи.','home'],
  ['finder','Skin Finder','Подбор ухода','Select a goal, ingredient and budget to see why each product matches.','Выберите задачу, ингредиент и бюджет. В выдаче видна причина подбора.','finder'],
  ['skincare','Skincare','Уход за лицом','Compare cleansers, creams, serums and facial mists.','Сравните очищающие средства, кремы, сыворотки и мисты.','catalogue'],
  ['body','Hair & Body','Волосы и тело','Explore everyday personal care.','Средства для ежедневного ухода.','catalogue'],
  ['makeup','Makeup','Макияж','Browse color cosmetics and makeup essentials.','Декоративная косметика и средства для макияжа.','catalogue'],
  ['new-in','New In','Новинки','Discover the latest additions to the demo catalogue.','Недавние поступления в демо-каталоге.','catalogue'],
  ['deals','This Week’s Offers','Предложения недели','Explore this week’s curated selection.','Посмотрите тематическую подборку недели.','catalogue'],
  ['search','Search','Поиск','Find a product, ingredient or brand.','Найдите средство, ингредиент или бренд.','catalogue'],
  ['brands','Brands','Бренды','Browse the brands in the store.','Посмотрите бренды магазина.','directory'],
  ['ingredients','Ingredients','Ингредиенты','Explore the ingredients used in the catalogue.','Изучите ингредиенты из каталога.','directory'],
  ['guides','Guides','Гайды','Read practical guides and discover related products.','Читайте гайды и переходите к связанным товарам.','directory'],
  ...brands.map(([key,en,ru,d,r])=>['brand-'+key,en,ru,d,r,'brand',key]),
  ...ingredients.map(([key,en,ru,d,r])=>['ingredient-'+key,en,ru,d,r,'ingredient',key]),
  ...guides.map(([key,en,ru,d,r])=>['guide-'+key,en,ru,d,r,'guide',key]),
  ...products.map(row=>['product-'+row[0],row[1],row[2],row[9],row[10],'product',row[0]]),
  ['wishlist','Wishlist','Избранное','Come back to products you saved.','Вернитесь к сохранённым товарам.','wishlist'],
  ['bag','Bag','Корзина','Review variants, quantities and the order total.','Проверьте варианты, количество и итог заказа.','bag'],
  ['checkout','Guest checkout','Гостевое оформление','Enter contact and delivery details and try a demo payment.','Укажите контакты и адрес и попробуйте демо-оплату.','checkout'],
  ['confirmation','Order confirmed','Подтверждение заказа','See your demo order reference and next step.','Посмотрите номер демо-заказа и следующий шаг.','confirmation'],
  ['tracking','Track order','Отслеживание','Check the status of your demo order.','Проверьте статус демо-заказа.','tracking'],
  ['delivery','Delivery','Доставка','Review the example shipping rates and lead times.','Посмотрите демонстрационные тарифы и сроки.','info'],
  ['returns','Returns','Возвраты','Review example return eligibility and the return process.','Посмотрите пример условий и порядка возврата.','info'],
];
export const actions={
 home:['Open Skin Finder','Открыть подбор'],finder:['Choose a need and see matches','Выбрать задачу и открыть результаты'],catalogue:['Filter or open a product','Отфильтровать или открыть товар'],
 directory:['Open a collection','Открыть подборку'],product:['Choose an in-stock size','Выбрать доступный объём'],brand:['Browse brand products','Посмотреть товары бренда'],
 ingredient:['Browse formulas','Посмотреть средства'],guide:['Open related products','Открыть связанные товары'],wishlist:['Open a saved product','Открыть сохранённый товар'],
 bag:['Review quantities and continue','Проверить количество и продолжить'],checkout:['Try demo payment','Попробовать демо-оплату'],confirmation:['Open tracking','Перейти к отслеживанию'],
 tracking:['Review order status','Проверить статус заказа'],info:['Review terms','Проверить условия'],
};
