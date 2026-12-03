export const venues = {
  atelier:{
    name:'ATELIER TABLE',
    heading:['Dinner in step with the season','Ужин в ритме сезона'],
    description:['A seasonal tasting restaurant with table requests and a chef-led menu.','Ресторан сезонной кухни с дегустационным меню и выбором времени визита.'],
    colors:{background:'#101412',surface:'#20271F',text:'#F5EFE6',muted:'#C6BAA7',primary:'#D48C46',secondary:'#2A241D',accent:'#D48C46'},
    menu:[
      ['season','Seasonal tasting · 7 courses','Сезонный сет · 7 подач','A seven-course example menu with a changing seasonal ingredient list.','Пример меню из семи подач. Список ингредиентов меняется по сезону.','sets',7200,'','',''],
      ['vegetable','Garden tasting · 5 courses','Овощной сет · 5 подач','A five-course vegetable-led example menu. Ask the venue to confirm dietary options.','Пример овощного меню из пяти подач. Возможность адаптации уточняет ресторан.','sets',5900,'','',''],
    ],
    locations:[['atelier','The Atelier dining room','Зал Atelier','Wed–Sun, 18:00–23:00','Ср–Вс, 18:00–23:00','18:00 19:00 20:30']],
  },
  express:{
    name:'EXPRESS ORDER',
    heading:['Your order starts here','Ваш заказ начинается здесь'],
    description:['Quick ordering, pickup, a delivery estimate and a live cart.','Быстрый заказ, самовывоз, расчёт доставки и корзина.'],
    colors:{background:'#F6F9F7',surface:'#FFFFFF',text:'#141C18',muted:'#46564D',primary:'#166534',secondary:'#E6F2E9',accent:'#84CC16'},
    menu:[
      ['chicken-bowl','Chicken and quinoa bowl','Боул с курицей и киноа','Chicken, quinoa, vegetables and greens.','Курица, киноа, овощи и зелень.','bowls',499,'420 g','420 г',''],
      ['avocado-toast','Avocado and vegetable toast','Тост с овощами и авокадо','Wholegrain bread, avocado, vegetables and sauce.','Цельнозерновой хлеб, авокадо, овощи и соус.','sandwiches',399,'280 g','280 г',''],
      ['berry-lemonade','Berry lemonade','Ягодный лимонад','Berry mix, lemon and mint.','Микс ягод, лимон и мята.','drinks',299,'350 ml','350 мл',''],
    ],
    locations:[
      ['central','Central pickup','Самовывоз в центре','Daily, 10:00–22:00','Ежедневно, 10:00–22:00',''],
      ['garden','Garden pickup','Самовывоз на Садовой','Daily, 11:00–21:00','Ежедневно, 11:00–21:00',''],
    ],
  },
  morning:{
    name:'MORNING RITUAL',
    heading:['Morning on your schedule','Утро по вашему времени'],
    description:['A coffee shop and bakery with timed pickup, quick pairings and pass information.','Кофейня и пекарня с предзаказом ко времени, быстрыми сетами и абонементом.'],
    colors:{background:'#151018',surface:'#F8F5FA',text:'#F8F5FA',muted:'#CFC1D1',primary:'#E05A47',secondary:'#2C1F30',accent:'#E05A47'},
    menu:[
      ['cappuccino','Cappuccino','Капучино','Espresso and milk.','Эспрессо и молоко.','coffee',250,'250 ml','250 мл',''],
      ['croissant','Butter croissant','Сливочный круассан','Laminated pastry with butter.','Слоёная выпечка на сливочном масле.','bakery',210,'80 g','80 г',''],
      ['morning-pair','Cappuccino + croissant','Капучино + круассан','A drink and a pastry in one set.','Напиток и выпечка в одном сете.','sets',390,'250 ml + 80 g','250 мл + 80 г','garden'],
    ],
    locations:[
      ['garden','Bakery on Garden Street','Пекарня на Садовой','Daily, 07:30–21:00','Ежедневно, 07:30–21:00','08:30 08:45 09:00'],
      ['station','Station coffee bar','Кофейня у вокзала','Daily, 08:00–20:00','Ежедневно, 08:00–20:00','09:15 09:30 09:45'],
    ],
  },
};
