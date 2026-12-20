const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./runtime-CrMoM04Y.js","./catalogue-series-CUKWgaXR.js","./vendor-zod-BacIF-hl.js","./provenance-Cig6XG5-.js","./library-Dcd635Aa.js","./catalogue-variants-JeYX3Tb9.js","./lead-client-C2lMs7fM.js","./photos-BolfNpKE.js","./art-BZlM68pz.js","./photo-jdBk4J1b.js"])))=>i.map(i=>d[i]);
import{g as Qe,_ as me,d as qe,f as Oe}from"./catalogue-series-CUKWgaXR.js";import{o as J}from"./provenance-Cig6XG5-.js";const Ae="volume-studio";let de;async function Xe(){const e=await me(()=>import("./runtime-CrMoM04Y.js"),__vite__mapDeps([0,1,2,3,4,5,6]),import.meta.url);e.registerVolume(),de=e}Qe(Ae,Xe);const Lt=25,Dt={id:Ae,category:"b2b",name:{en:"VOLUME STUDIO",ru:"VOLUME STUDIO"},lead:{formId:"volume-request"},description:{en:"Film stages, equipment and production services with a complete shift planner.",ru:"Павильоны, техника и услуги с конструктором съёмочной смены."},build(e){if(!de)throw new Error("VOLUME STUDIO resources have not been loaded");return de.buildVolume(e)}};function Rt(e,r){if(r.pages.some(o=>o.sections.some(m=>m.variant===Ae))){if(!de)throw new Error("VOLUME STUDIO resources have not been loaded");de.addVolumeToNext(e)}}const $e={home:["From the catalogue demo, choose a café or build a lunch.","В демо из каталога выберите кафе или соберите обед."],menu:["Open Menu in the header, then search or choose a category and open a dish.","Откройте «Меню» в шапке, найдите блюдо или выберите категорию."],category:["Choose a category from Menu, then open a dish to customise it.","Выберите категорию в меню и откройте блюдо, чтобы настроить его."],dish:["Open a dish from Menu, select a variant and add it to your bag.","Откройте блюдо из меню, выберите вариант и добавьте в корзину."],locations:["Use Find a café or Locations to search and open a café.","Откройте «Найти кафе» или «Кафе», найдите заведение и откройте его карточку."],cafe:["Open a location from the café list and choose Order here.","Откройте заведение из списка кафе и нажмите «Заказать здесь»."],pickup:["Use Pickup, Delivery or the bag’s fulfilment link. Save a café and time.","Откройте «Самовывоз», «Доставка» или ссылку из корзины. Сохраните кафе и время."],lunch:["Open the lunch builder from Home or the footer. Choose a pair and add it to the bag.","Откройте сборщик с главной или из подвала. Выберите два блюда и добавьте обед в корзину."],bag:["Open Bag in the header, review substitutions and continue to checkout.","Откройте корзину в шапке, проверьте замены и перейдите к оформлению."],checkout:["From the bag, choose guest checkout, enter sample contacts and place the order.","Из корзины перейдите к гостевому оформлению, введите пробные контакты и оформите заказ."],confirmation:["After demo payment, check the order number and open tracking.","После демо-оплаты проверьте номер заказа и откройте отслеживание."],status:["Open tracking from confirmation and advance the demo status.","Откройте отслеживание с экрана подтверждения и переключите демо-статус."],catering:["Open Catering in the header, select a set and send the calculated request.","Откройте «Кейтеринг» в шапке, выберите набор и отправьте заявку с расчётом."],"catering-confirmation":["After submitting the request, review the quote and return to catering to plan another event.","После отправки заявки проверьте расчёт и вернитесь к кейтерингу, чтобы спланировать другое событие."],rewards:["Open Rewards in the header, review points and open your account.","Откройте «Бонусы» в шапке, проверьте баллы и перейдите в аккаунт."],account:["Open Account from Rewards or the footer. Manage the pass or review orders.","Откройте аккаунт из бонусов или подвала. Управляйте абонементом и просматривайте заказы."],history:["Open Order history from your account to review a past purchase.","Откройте историю в аккаунте, чтобы посмотреть прошлые заказы."],favorites:["Save a dish from its page, then open Favourites from your account.","Сохраните блюдо из карточки и откройте избранное из аккаунта."],gifts:["Open Gift cards from the footer, choose a value and create a demo card.","Откройте подарочные карты из подвала, выберите номинал и создайте демо-карту."],help:["Open FAQ from the footer or order status, then expand a question.","Откройте FAQ из подвала или статуса заказа и разверните нужный вопрос."],contact:["Open Contact in the footer, then select a café for its address and hours.","Откройте контакты из подвала и выберите кафе, чтобы увидеть адрес и часы."]};function Ze(e,r,o,m){return(b,u)=>{const x=b.props,{crumbView:t,crumbItem:n}=x,f=u.locale==="ru",a=(i,w)=>f?w:i,d=i=>u.str(i)||"",l=u.lead?u.lead("order-request"):null,E=u.lead?u.lead("catering-request"):null,v=u.lead?u.lead("gift-card-request"):null,g=!!l,B=i=>u.href("/"+i),p=(i,w,U,W)=>e("a",{href:B(i),class:U,...W},w),s=(i,...w)=>e("div",{class:i},...w),D=(i,w,U)=>e("button",{type:"button","data-cf-action":i,...U},w),q="cf-primary",$=(i,w)=>i?.src?e("img",{src:u.asset(i.src),alt:d(i.alt)||w}):null,S=(i,w="div",U)=>e(w,{"data-cf-slot":i,...U}),c=i=>String(i||"").split(",").map(w=>w.trim()).filter(Boolean),O=(i,w=0)=>d(i).split(/\r?\n/).map((U,W)=>{const[Z,he]=U.split("|");return{id:String(W),title:Z.trim(),price:Math.max(w,Number(he)||0)}}).filter(U=>U.title),C=i=>(u.site.collections.find(w=>w.id==="crumb-"+i)?.items||[]).filter(w=>!w.draft).map(w=>({...w.data,id:w.slug,title:d(w.data.title),summary:d(w.data.summary)})),y=C("categories"),h=C("dishes").map(i=>({...i,active:i.active!==!1&&i.active!=="false",allergens:d(i.allergens),cafes:c(i.cafes),variants:O(i.variants,-1e4),extras:O(i.extras)})),L=C("cafes").map(i=>({...i,delivery:i.delivery===!0||i.delivery==="true",address:d(i.address),hours:d(i.hours),services:d(i.services),slots:c(i.slots)})),N=C("sets"),z=C("rules"),A=h.find(i=>i.id===n),k=L.find(i=>i.id===n),R=i=>new Intl.NumberFormat(f?"ru-RU":"en-US",{style:"currency",currency:"USD"}).format(i),T=u.h1Used?"h2":"h1";u.h1Used=!0;const G=()=>e(T,u.field(b,"heading"),u.text(b,"heading",x.heading)),K=()=>e("p",u.field(b,"subheading"),u.text(b,"subheading",x.subheading)),I=(i,w,U={})=>e("label",null,w,e("input",{name:i,...U})),F=(i,w,U=[])=>e("label",null,w,e("select",{name:i,required:!U.some(W=>W.id==="")},U.map(W=>e("option",{value:W.id},W.title)))),_=(i,w,U,W)=>U.length?e("fieldset",{class:"cf-option-group"},e("legend",null,w),s("cf-option-list "+(W==="radio"?"cf-radio-pills":"cf-addon-checks"),U.map((Z,he)=>e("label",null,e("input",{name:i,type:W,value:Z.id,checked:W==="radio"&&he===0}),e("span",null,Z.title,Z.price?" · "+(Z.price>0?"+":"−")+R(Math.abs(Z.price)):""))))):null,V=i=>d(x.crumbCTA)||i,Y=i=>e("button",{type:"submit",class:q},t==="home"?i:V(i)),Q=(i,...w)=>e("form",{"data-cf-form":i,class:"cf-form"},...w),re=(i,w,...U)=>w?e("form",{"data-cf-form":i,class:"cf-form",...w.attrs},...w.hidden,...U):Q(i,...U),ie=i=>e("button",{type:"submit",class:q},i),M=i=>S(i,"p",{role:"status","aria-live":"polite"}),ge=()=>[I("name",a("Name","Имя"),{required:!0,autocomplete:"name",maxlength:90}),I("email",a("Email","Электронная почта"),{type:"email",required:!0,autocomplete:"email",maxlength:120})],Je=()=>s("cf-categories",y.map(i=>p("menu-"+i.id,[$(i.image,i.title),s("cf-cat-copy",e("h3",null,i.title),e("p",null,i.summary),e("strong",null,a("From ","От "),R(Math.min(...h.filter(w=>w.category===i.id).map(w=>Number(w.price)).concat([99])))," →"))],"cf-category"))),Be=i=>s("cf-grid",i.map(w=>e("article",{class:"cf-card","data-cf-dish":w.id},p("dish-"+w.id,$(w.image,w.title),"cf-card-photo"),s("cf-card-copy",e("h2",null,p("dish-"+w.id,w.title)),e("p",null,w.summary),e("strong",{"data-cf-price":w.id},R(w.price)),e("p",{"data-cf-availability":w.id}))))),X=(i,w)=>s("cf-detail",J(i,"cf-icon"),e("span",null,w)),ae=(i,...w)=>e("aside",{class:"cf-panel cf-aside"},e("h2",null,i),...w),He=()=>e("ol",{class:"cf-order-steps","aria-label":a("Order steps","Этапы заказа")},[["pickup",a("Fulfilment","Получение")],["bag",a("Bag","Корзина")],["checkout",a("Checkout","Оформление")],["confirmation",a("Confirmation","Подтверждение")]].map(([i,w])=>e("li",{"aria-current":i===(t==="status"?"confirmation":t)?"step":void 0},w))),Ee=i=>[X("pin",i.address),X("clock",i.hours),X(i.delivery?"truck":"box",i.delivery?a("Pickup and delivery","Самовывоз и доставка"):a("Pickup when open","Самовывоз в часы работы"))],Le=()=>s("cf-grid cf-location-grid",L.map(i=>e("article",{class:"cf-card","data-cf-cafe":i.id},p("cafe-"+i.id,$(i.image,i.title),"cf-card-photo"),s("cf-card-copy",e("h2",null,p("cafe-"+i.id,i.title)),...Ee(i),p("pickup",a("Choose this café","Выбрать кафе"),q,{"data-cf-select-cafe":i.id}))))),oe=(i,w,U)=>p(i,[J(U,"cf-icon"),e("strong",null,w),e("span",{"aria-hidden":"true"},"→")],"cf-navigation-card"),De=()=>s("cf-gift-card",J("leaf","cf-mark"),e("strong",null,"CRUMB & FIELD"),e("span",null,a("Gift card","Подарочная карта"))),Re=()=>s(t==="lunch"?"cf-lunch cf-lunch-standalone":"cf-lunch",s("cf-lunch-intro",e("p",{class:"cf-kicker"},a("BUILD YOUR LUNCH","СОБЕРИТЕ ОБЕД")),e("h2",u.field(b,"crumbLunchTitle"),d(x.crumbLunchTitle)||a("Create your perfect pair.","Соберите свой обед.")),e("p",u.field(b,"crumbLunchCopy"),d(x.crumbLunchCopy)||a("Pair a sandwich with a soup and add a side.","Дополните сэндвич супом и выберите гарнир."))),$(x.crumbLunch,a("Lunch pair","Обеденный набор")),Q("pair",s("cf-pair-fields",F("sandwich",a("Half sandwich","Половина сэндвича"),h.filter(i=>i.category==="sandwiches")),F("soup",a("Cup of soup","Суп"),h.filter(i=>i.category==="soups")),F("side",a("Side","Гарнир"),C("choices").filter(i=>i.group==="side")),F("extra",a("Extra","Доплата"),[{id:"",title:a("None","Без добавки")},...C("choices").filter(i=>i.group==="extra")])),s("cf-pair-total",e("strong",null,a("Your pair","Ваш обед")),S("pair-price","output"),Y(a("Add to bag","В корзину")),p("pickup",a("Change café or time","Кафе и время"),"",{"data-cf-slot":"order-context"})),M("pair-replacement"),S("pair-action"))),Ie=i=>s("cf-listing",e("nav",{class:"cf-menu-nav","aria-label":a("Menu categories","Категории меню")},p("menu",a("All dishes","Все блюда"),"",{"aria-current":t==="menu"?"page":void 0}),...y.map(w=>p("menu-"+w.id,w.title,"",{"aria-current":w.id===n?"page":void 0}))),s("cf-menu-results",s("cf-filter",I("search",a("Search dishes","Поиск блюд"),{type:"search","data-cf-search":"menu",placeholder:a("Dish or ingredient","Блюдо или ингредиент")}),p("pickup",a("Change café","Выбрать кафе"),"cf-secondary-action")),Be(i),S("menu-empty","p",{class:"cf-empty",role:"status",hidden:!0}))),Ke={home:()=>[s("cf-hero",s("cf-hero-copy",G(),e("span",{class:"cf-underline","aria-hidden":"true"}),K(),p("pickup",[d(x.crumbCTA)||a("Order pickup","Заказать самовывоз")," →"],q,{"data-cf-method":"pickup"})),$(x.image,a("Fresh ciabatta","Свежая чиабатта"))),s("cf-quick",p("locations",[J("pin","cf-icon"),s("",e("strong",null,a("Find a café","Найти кафе")),e("small",null,a("Hours, menu and pickup times","Часы, меню и самовывоз"))),"›"]),p("pickup",[J("box","cf-icon"),s("",e("strong",null,a("Pickup","Самовывоз")),e("small",null,a("Order ahead and pick up","Закажите заранее и заберите"))),"›"],"cf-quick-pickup",{"data-cf-method":"pickup"}),p("pickup",[J("truck","cf-icon"),s("",e("strong",null,a("Delivery","Доставка")),e("small",null,a("From our café to your door","Из нашей пекарни к вам домой"))),"›"],"",{"data-cf-method":"delivery"})),Re(),Je()],lunch:Re,menu:()=>Ie(h),category:()=>Ie(h.filter(i=>i.category===n)),dish:()=>A?s("cf-split cf-product-layout",s("cf-product-art",$(A.image,A.title),p("menu-"+A.category,a("Back to category","Назад в категорию"))),s("cf-panel cf-product-details",e("h2",null,a("Ingredients & allergens","Состав и аллергены")),e("p",null,A.summary),X("shield",A.allergens),e("p",{"data-cf-availability":A.id,class:"cf-availability"}),Q("dish",_("variant",a("Variant","Вариант"),A.variants,"radio"),_("extra",a("Extras","Добавки"),A.extras,"checkbox"),s("cf-form-action",S("dish-price","output"),Y(a("Add to bag","В корзину")))),D("favorite",a("Save to favourites","В избранное"),{"aria-pressed":"false"}))):null,locations:()=>[s("cf-filter",I("search",a("Search by café or address","Поиск по кафе или адресу"),{type:"search","data-cf-search":"locations"})),Le(),S("locations-empty","p",{class:"cf-empty",role:"status",hidden:!0})],cafe:()=>k?s("cf-split cf-cafe-layout",$(k.image,k.title),ae(a("Plan a visit","Запланируйте визит"),...Ee(k),e("p",null,k.services),p("pickup",V(a("Order here","Заказать здесь")),q,{"data-cf-select-cafe":k.id}),p("locations",a("All cafés","Все кафе")))):null,pickup:()=>s("cf-transaction",Q("pickup",e("h2",null,a("Where and when?","Где и когда?")),s("cf-field-pair",F("method",a("Fulfilment","Получение"),[{id:"pickup",title:a("Pickup","Самовывоз")},{id:"delivery",title:a("Delivery","Доставка")}]),F("cafe",a("Café","Кафе"),L)),s("cf-address cf-field-pair",I("address",a("Street address","Адрес доставки"),{autocomplete:"street-address",maxlength:120}),I("zip",a("ZIP (10001 or 10002)","Индекс (10001 или 10002)"),{inputmode:"numeric",maxlength:5})),s("cf-field-pair",I("date",a("Date","Дата"),{type:"date",required:!0}),F("time",a("Time","Время"))),M("pickup-notice"),Y(a("Save and continue to menu","Сохранить и открыть меню"))),ae(a("Receiving your order","Получение заказа"),X("box",a("Pickup at the counter with your order number.","На стойке назовите номер заказа.")),X("truck",z.find(i=>i.id==="delivery")?.summary),p("locations",a("Explore cafés","Посмотреть кафе")))),bag:()=>s("cf-transaction",s("cf-panel",e("h2",null,a("Items","Позиции заказа")),S("bag-items"),p("menu",a("Explore the menu","Перейти в меню"))),ae(a("Order summary","Сводка заказа"),S("order-total","output"),S("bag-context","p"),p("pickup",a("Change café or time","Изменить кафе или время")),p("checkout",V(a("Guest checkout","Гостевое оформление")),q,{"data-cf-slot":"checkout-link"}))),checkout:()=>s("cf-transaction",e("form",{"data-cf-form":"checkout",class:"cf-form",...l?l.attrs:{}},...l?l.hidden:[],e("h2",null,a("Contact details","Контактные данные")),...ge(),I("phone",a("Phone","Телефон"),{type:"tel",required:!0,autocomplete:"tel",maxlength:35}),l?null:e("label",null,e("input",{name:"fail",type:"checkbox"}),a("Simulate payment failure","Смоделировать ошибку оплаты")),M("checkout-notice"),l?e("button",{type:"submit",class:q},a("Send order","Отправить заказ")):Y(a("Pay in demo","Оплатить в демо")),p("bag",a("Review your bag","Проверить корзину")),p("confirmation",a("Confirmation","Подтверждение")," ",{"data-cf-confirm":"",hidden:!0})),ae(a("Order summary","Сводка заказа"),S("order-total","output"),S("checkout-context","p"),p("pickup",a("Choose fulfilment and time","Указать получение и время")),X("lock",l?a("No online payment · we confirm the order and the amount by email.","Оплата на сайте не принимается · заказ и сумму подтвердим по электронной почте."):a("Demo payment · no card details required.","Демо-оплата · данные карты не нужны.")))),confirmation:()=>s("cf-receipt",J("check","cf-receipt-icon"),S("receipt"),g?p("status",a("Order status","Статус заказа"),q):p("status",V(a("Track order","Следить за заказом")),q),p("help",a("Order help","Помощь с заказом"))),status:()=>g?s("cf-tracking-layout",s("cf-panel cf-tracking-panel",S("tracking-title","h2"),S("receipt"),e("p",null,a("We will confirm your order, the amount and the time by phone or email. Order status is not tracked online.","Мы подтвердим заказ, сумму и время по телефону или электронной почте. Статус заказа онлайн не отслеживается.")),s("cf-tracking-actions",p("history",a("Orders on this device","Заказы на этом устройстве"),q),p("help",a("Get help","Помощь")))),s("cf-tracking-art",$(y.find(i=>i.id==="bakery")?.image,a("Bakery pastry","Выпечка")))):s("cf-tracking-layout",s("cf-panel cf-tracking-panel",S("tracking-title","h2"),S("receipt"),S("tracking","p",{role:"status"}),S("timeline","ol",{"aria-label":a("Order progress","Ход заказа")}),s("cf-tracking-actions",D("advance",a("Advance demo status","Следующий статус в демо"),{class:q}),p("help",a("Get help","Помощь")))),s("cf-tracking-art",$(y.find(i=>i.id==="bakery")?.image,a("Bakery pastry","Выпечка")))),catering:()=>s("cf-transaction cf-catering",s("cf-set-grid",N.map((i,w)=>e("article",{class:"cf-card"+(w?" cf-set-compact":"")},$(i.image,i.title),s("cf-card-copy",e("h2",null,i.title),e("p",null,i.summary),e("strong",null,R(i.price),a(" per guest"," за гостя")),e("p",null,a("Guests from ","Гостей от "),i.minimum," · ",i.lead,a(" days’ notice"," дн. подготовки")),D("catering-set",a("Choose set","Выбрать набор"),{"data-set":i.id,"aria-pressed":"false","aria-label":a("Choose set: ","Выбрать набор: ")+i.title}))))),re("catering",E,e("h2",null,a("Plan your catering","Спланируйте кейтеринг")),s("cf-field-pair",F("set",a("Your spread","Набор"),N),I("guests",a("Guests","Гости"),{type:"number",min:1,max:250,value:8,required:!0})),s("cf-field-pair",I("date",a("Event date","Дата события"),{type:"date",required:!0}),F("method",a("Fulfilment","Получение"),[{id:"pickup",title:a("Pickup","Самовывоз")},{id:"delivery",title:a("Delivery","Доставка")}])),...ge(),e("label",null,a("Event details and special requests","Подробности и пожелания"),e("textarea",{name:"notes",maxlength:500})),S("catering-price","output"),E?ie(a("Send request","Отправить заявку")):Y(a("Send demo request","Отправить демо-заявку")),M("catering-receipt"),E?e("p",null,a("The price is an estimate: we confirm the menu, availability and payment by email.","Цена предварительная: меню, возможность и оплату подтвердим по электронной почте.")):null,p("catering-confirmation",a("Catering request","Заявка на кейтеринг"),"",{"data-cf-catering-confirm":"",hidden:!0}))),"catering-confirmation":()=>s("cf-receipt",J("check","cf-receipt-icon"),M("catering-receipt"),p("catering",a("Back to catering","Назад к кейтерингу"),q)),rewards:()=>s("cf-transaction cf-rewards-layout",s("cf-navigation-grid",s("cf-member-card",J("leaf","cf-mark"),e("strong",null,"CRUMB & FIELD"),e("p",null,a("Field Rewards","Бонусы Field")),g?null:M("points")),ae(a("Earn points at our cafés","Копите баллы в наших кафе"),e("p",null,z.find(i=>i.id==="points")?.summary),g?e("p",null,a("Points are recorded at the café counter. Ask our team about your balance.","Баллы начисляются на кассе в кафе. Узнать баланс можно у наших сотрудников.")):null,g?p("locations",a("Find a café","Найти кафе"),q):p("account",V(a("Open your account","Открыть аккаунт")),q))),s("cf-navigation-grid",oe("favorites",a("Favourites","Избранное"),"heart"),oe("history",a("Order history","История заказов"),"clock"),p("gifts",De(),"cf-gift-link"))),account:()=>s("cf-transaction",s("cf-navigation-grid",oe("history",a("Order history","История заказов"),"clock"),oe("favorites",a("Favourites","Избранное"),"heart"),oe("rewards",a("Rewards","Бонусы"),"star")),ae(a("Bakery Pass","Абонемент Bakery Pass"),e("p",null,z.find(i=>i.id==="pass")?.summary),...g?[e("p",null,a("Ask at any of our cafés to join the pass.","Подключить абонемент можно в любом нашем кафе."))]:[M("pass"),D("pass",a("Toggle demo pass","Подключить или отменить абонемент"))])),history:()=>s("cf-panel",S("history")),favorites:()=>[Be(h),S("favorites-empty","p",{class:"cf-empty",role:"status",hidden:!0})],gifts:()=>s("cf-transaction",re("gift",v,e("h2",null,a("Send a bakery treat","Подарите угощение")),I("recipient",a("Recipient email","Почта получателя"),{type:"email",required:!0,maxlength:120}),F("amount",a("Gift amount","Номинал"),[15,25,50].map(i=>({id:i,title:R(i)}))),...v?[...ge(),e("label",null,a("Message for the recipient","Сообщение получателю"),e("textarea",{name:"notes",maxlength:500})),e("p",null,a("We will email you the payment details; the card is sent to the recipient after payment.","Мы пришлём реквизиты для оплаты на вашу почту; карта уйдёт получателю после оплаты.")),ie(a("Request gift card","Заказать подарочную карту"))]:[Y(a("Create demo gift card","Создать демо-карту"))],M("gift-receipt")),De()),help:()=>s("cf-faq",e("details",null,e("summary",null,a("What if my café changes?","Что произойдёт при смене кафе?")),e("p",null,a("The menu, price and time are checked again. Review any suggested replacements in your bag.","Меню, цена и время проверяются повторно. Посмотрите предложенные замены в корзине."))),e("details",null,e("summary",null,a("Where are allergens listed?","Где указаны аллергены?")),e("p",null,a("Open a dish page to see ingredients and allergen information.","Откройте карточку блюда, чтобы увидеть состав и сведения об аллергенах."))),e("details",null,e("summary",null,a("What if payment fails?","Что делать при ошибке оплаты?")),e("p",null,a("Your bag and contact details remain available for retry.","Корзина и контакты сохранятся для повторной попытки."))),p("contact",a("Contact the café","Связаться с кафе"))),contact:Le},Fe=t==="home"?"":t==="dish"?"dish-"+n:t==="cafe"?"cafe-"+n:t==="category"?"menu-"+n:t,Ye=JSON.stringify({ru:f,view:t,key:n,site:u.site.id,cafes:L,dishes:h,sets:N,choices:C("choices"),rules:z,live:g}).replace(/</g,"\\u003c").replace(/&/g,"\\u0026"),Te=[p("menu",a("Menu","Меню")),p("locations",a("Locations","Кафе")),p("catering",a("Catering","Кейтеринг")),p("rewards",a("Rewards","Бонусы"))];return e("section",{class:"crumb-field",lang:a("en","ru"),"data-crumb-field":"","data-wb-section":u.editable?b.id:void 0},e("style",null,r(o)),e("header",{class:"cf-header"},p("",[J("leaf","cf-mark"),s("",e("strong",null,"CRUMB & FIELD"),e("small",null,"BAKERY CAFÉ"))],"cf-logo"),e("nav",{class:"cf-desktop","aria-label":a("Main menu","Главное меню")},Te),e("form",{action:B("menu"),class:"cf-header-search",role:"search","data-cf-form":"search"},e("input",{type:"search",name:"q","aria-label":a("Search menu","Поиск по меню"),placeholder:a("Search menu…","Поиск в меню…")})),p("menu",a("Search","Поиск"),"cf-mobile-search"),p("bag",[a("Bag","Корзина")," ",S("count","span")],"cf-bag"),e("a",{href:(u.site.meta.defaultLocale===(f?"en":"ru")?"":"/"+(f?"en":"ru"))+"/"+(Fe?Fe+"/":""),hreflang:a("ru","en")},a("RU","EN")),e("details",{class:"cf-mobile"},e("summary",{"aria-label":a("Open menu","Открыть меню")},"☰"),e("nav",null,Te))),e("div",{class:t==="home"?"cf-main cf-home":"cf-main cf-inner"},t==="home"?null:s("cf-heading"+(x.image?.src?" cf-heading-art":""),s("cf-heading-copy",p(t==="dish"?"menu":t==="cafe"?"locations":"",t==="dish"?a("Menu","Меню"):t==="cafe"?a("Locations","Кафе"):a("Home","Главная")),G(),K()),$(x.image,d(x.heading))),["pickup","bag","checkout","confirmation","status"].includes(t)?He():null,Ke[t]?.(),M("notice")),e("footer",{class:"cf-footer"},e("nav",{"aria-label":a("Help and account","Помощь и аккаунт")},p("help","FAQ"),p("contact",a("Contact","Контакты")),p("account",g?a("My orders","Мои заказы"):a("Account","Аккаунт")),p("gifts",a("Gift cards","Подарочные карты")),p("lunch",a("Lunch builder","Сборщик обеда"))),e("p",null,l?a("Orders are confirmed by email. Prices and times are subject to confirmation.","Заказы подтверждаем по электронной почте. Цены и время уточняются при подтверждении."):a("Demo · Prices, times, stock and points are examples. Payments and notifications are simulated.","Демо · Цены, время, остатки и баллы приведены для примера. Оплата и уведомления симулируются.")),g?null:e("details",null,e("summary",null,a("About this screen","Об этом экране")),e("p",null,d(x.subheading)),e("p",null,a(...$e[t]||$e.home)))),e("script",{type:"application/json","data-cf-config":""},r(Ye)),e("script",null,r(m)))}}const et=`export function runCrumb() {
  const root=document.querySelector('[data-crumb-field]');
  if (!root) return;
  const {ru,view,key,site,cafes,dishes,sets,choices,rules,live}=JSON.parse(root.querySelector('[data-cf-config]').textContent);
  const t=(en,translation)=>ru?translation:en;
  const $=selector=>root.querySelector(selector);
  const all=selector=>Array.from(root.querySelectorAll(selector));
  const slot=name=>$('[data-cf-slot="'+name+'"]');
  const out=(name,text)=>{const node=slot(name);if(node) node.textContent=text;};
  const form=name=>$('[data-cf-form="'+name+'"]');
  const money=n=>new Intl.NumberFormat(ru?'ru-RU':'en-US',{style:'currency',currency:'USD'}).format(n);
  const number=value=>Number(value)||0;
  const rule=id=>rules.find(x=>x.id===id);
  const choice=id=>choices.find(x=>x.id===id);
  const dish=id=>dishes.find(x=>x.id===id);
  const cafe=id=>cafes.find(x=>x.id===id);
  const storeKey='crumb-field:v1:'+site;
  let loaded;
  try {loaded=JSON.parse(root.dataset.exportState||localStorage.getItem(storeKey)||'{}');} catch {loaded={};}
  const state={
    cafe:cafes[0]?.id,method:'pickup',address:'',zip:'',date:'',time:'',confirmed:false,
    bag:[],history:[],favorites:[],pair:{},contact:{},pass:false,query:'',changes:[],...loaded,
  };
  function save(){
    const json=JSON.stringify(state);
    try {localStorage.setItem(storeKey,json);} catch { /* Sandboxed previews use the frame bridge. */ }
    root.dispatchEvent(new CustomEvent('crumb-state',{detail:json}));
  }
  const today=(offset=0)=>{
    const date=new Date();
    date.setDate(date.getDate()+offset);
    return [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
  };
  const methodName=method=>method==='delivery'?t('Delivery','Доставка'):t('Pickup','Самовывоз');
  const validZip=zip=>['10001','10002'].includes(zip);
  const visibleDish=(item,location=state.cafe)=>!!item&&item.active!==false&&(!item.cafes.length||item.cafes.includes(location));
  const charge=(item,location=state.cafe)=>Math.max(0,number(item?.price)+number(cafe(location)?.surcharge));
  const availableTimes=(location,method,date)=>{
    const slots=cafe(location)?.slots||[];
    if(date<today()||(method==='delivery'&&!cafe(location)?.delivery)) return [];
    return slots.filter((_,index)=>index!==1);
  };
  const context=()=>[cafe(state.cafe)?.title,methodName(state.method),state.date,state.time].filter(Boolean).join(' · ');
  const ready=()=>state.confirmed&&availableTimes(state.cafe,state.method,state.date).includes(state.time)&&
    (state.method!=='delivery'||(state.address&&validZip(state.zip)));
  const replacement=(id,category)=>dishes.find(x=>x.id!==id&&x.category===category&&visibleDish(x));
  const pairItems=(pair=state.pair)=>[dish(pair.sandwich),dish(pair.soup)];
  const pairPrice=pair=>Math.max(0,pairItems(pair).reduce((sum,x)=>sum+charge(x),0)-
    number(rule('pair')?.price)+number(choice(pair.side)?.price)+number(choice(pair.extra)?.price));
  const validPair=pair=>pairItems(pair).every(item=>visibleDish(item))&&!!choice(pair.side);
  const dishExtras=(line,item=dish(line.id))=>{
    const ids=line.extras||[line.extra];
    return (item?.extras||[]).filter(extra=>ids.includes(extra.id));
  };
  const dishLine=data=>({type:'dish',id:key,variant:data.get('variant'),extras:data.getAll('extra')});
  const dishPrice=line=>{
    const item=dish(line.id);
    return Math.max(0,charge(item)+number(item?.variants.find(x=>x.id===line.variant)?.price)+dishExtras(line,item).reduce((sum,extra)=>sum+extra.price,0));
  };
  const linePrice=line=>line.type==='pair'?pairPrice(line.pair):dishPrice(line);
  const validLine=line=>line.type==='pair'?validPair(line.pair):visibleDish(dish(line.id));
  const subtotal=()=>state.bag.filter(validLine).reduce((sum,line)=>sum+linePrice(line),0);
  const total=()=>subtotal()+(state.bag.length&&state.method==='delivery'?number(rule('delivery')?.price):0);
  const orderName=line=>line.type==='pair'
    ?[...pairItems(line.pair),choice(line.pair.side),choice(line.pair.extra)].filter(Boolean).map(x=>x.title).join(' + ')
    :[dish(line.id)?.title,dish(line.id)?.variants.find(x=>x.id===line.variant)?.title,...dishExtras(line).map(extra=>extra.title)].filter(Boolean).join(' · ');
  const node=(tag,text,cls)=>{
    const element=document.createElement(tag);
    if(text) element.textContent=text;
    if(cls) element.className=cls;
    return element;
  };
  const button=(label,handler)=>{
    const element=node('button',label);
    element.type='button';
    element.addEventListener('click',handler);
    return element;
  };
  function follow(selector){
    const target=$(selector);
    if(target) target.click();
  }
  function changes(previous,location){
    if(previous===location) return;
    state.changes=[];
    if(number(cafe(previous)?.surcharge)!==number(cafe(location)?.surcharge))
      state.changes.push('price');
    if(state.bag.some(line=>!validLine(line))||!validPair(state.pair))
      state.changes.push('items');
  }
  function add(line){
    if(state.bag.length>=20){
      out('notice',t('The demo bag holds up to 20 entries.','В демо-корзину можно добавить до 20 позиций.'));
      return;
    }
    state.bag.push(line);
    save();
    out('count',state.bag.length);
    const bag=$('.cf-bag');
    const notice=slot('notice');
    if(notice){
      const link=bag.cloneNode(false);
      link.textContent=t('Open bag','Открыть корзину');
      notice.replaceChildren(document.createTextNode(t('Added to your bag. ','Добавлено в корзину. ')),link);
    }
  }
  function renderPair(){
    const pair=form('pair');
    if(!pair) return;
    const fields=pair.elements;
    for(const name of ['sandwich','soup','side','extra']){
      if(state.pair[name]===undefined || !Array.from(fields[name].options).some(option=>option.value===state.pair[name]))
        state.pair[name]=fields[name].options[0]?.value||'';
      fields[name].value=state.pair[name];
    }
    out('pair-price',money(pairPrice(state.pair)));
    out('order-context',context()||t('Choose café or time','Выберите кафе или время'));
    const invalid=['sandwich','soup'].filter(name=>!visibleDish(dish(state.pair[name])));
    pair.querySelector('[type=submit]').disabled=!validPair(state.pair);
    const actions=slot('pair-action');
    actions.replaceChildren();
    out('pair-replacement',invalid.map(name=>(dish(state.pair[name])?.title||'')+' '+t('is unavailable here.','недоступен в этом кафе.')).join(' '));
    for(const name of invalid){
      const candidate=replacement(state.pair[name],name==='sandwich'?'sandwiches':'soups');
      if(candidate) actions.append(button(t('Replace with ','Заменить на ')+candidate.title,()=>{
        state.pair[name]=candidate.id;
        save();
        renderPair();
        fields[name].focus();
      }));
    }
  }
  function renderDish(){
    const dishForm=form('dish');
    const item=dish(key);
    if(!dishForm||!item) return;
    out('dish-price',money(dishPrice(dishLine(new FormData(dishForm)))));
    dishForm.querySelector('[type=submit]').disabled=!visibleDish(item);
    const favorite=$('[data-cf-action=favorite]');
    favorite.setAttribute('aria-pressed',String(state.favorites.includes(key)));
    favorite.textContent=state.favorites.includes(key)?t('Remove from favourites','Убрать из избранного'):t('Save to favourites','В избранное');
  }
  function renderBag(){
    const bag=slot('bag-items');
    if(!bag) return;
    bag.replaceChildren();
    if(!state.bag.length) bag.append(node('p',t('Your bag is empty.','Корзина пока пуста.')));
    state.bag.forEach((line,index)=>{
      const valid=validLine(line);
      const row=node('article','','cf-row');
      row.append(node('strong',orderName(line)),node('span',valid?money(linePrice(line)):t('Unavailable here','Недоступно в этом кафе')),
        button(t('Remove','Удалить'),()=>{state.bag.splice(index,1);save();refreshBag();}));
      const candidates=line.type==='pair'
        ?['sandwich','soup'].filter(name=>!visibleDish(dish(line.pair[name]))).map(name=>[name,replacement(line.pair[name],name==='sandwich'?'sandwiches':'soups')])
        :valid?[]:[['id',replacement(line.id,dish(line.id)?.category)]];
      for(const [name,candidate] of candidates){
        if(!candidate) continue;
        row.append(button(t('Replace with ','Заменить на ')+candidate.title,()=>{
          if(line.type==='pair') line.pair[name]=candidate.id;
          else {line.id=candidate.id;line.variant=candidate.variants[0]?.id||'';line.extras=[];delete line.extra;}
          save();
          refreshBag();
        }));
      }
      bag.append(row);
    });
  }
  function refreshBag(){
    renderBag();
    out('count',state.bag.length);
    out('order-total',t('Total ','Итого ')+money(total()));
    out('bag-context',context());
    const checkout=slot('checkout-link');
    if(checkout) checkout.hidden=!state.bag.length||!state.bag.every(validLine);
    if(view==='bag'&&state.changes.includes('price'))
      out('notice',t('Prices were recalculated for your selected café.','Цены пересчитаны для выбранного кафе.'));
  }
  function updatePickup(){
    const pickup=form('pickup');
    if(!pickup) return;
    const fields=pickup.elements;
    const delivery=fields.method.value==='delivery';
    $('.cf-address').hidden=!delivery;
    fields.address.required=delivery;
    fields.zip.required=delivery;
    const current=fields.time.value||state.time;
    const location=cafe(fields.cafe.value);
    const choices=availableTimes(fields.cafe.value,fields.method.value,fields.date.value);
    fields.time.replaceChildren(new Option(t('Choose a time','Выберите время'),''));
    for(const time of location?.slots||[]){
      const option=new Option(time+(choices.includes(time)?'':t(' · Unavailable',' · Недоступно')),time);
      option.disabled=!choices.includes(time);
      fields.time.add(option);
    }
    fields.time.value=choices.includes(current)?current:'';
    out('pickup-notice',!location?.slots.length?t('This café is closed. Choose another café.','Это кафе закрыто. Выберите другое кафе.'):
      delivery&&!location.delivery?t('Delivery is unavailable from this café.','Из этого кафе доставка недоступна.'):
      current&&!choices.includes(current)?t('That time is unavailable. Choose an open slot.','Это время недоступно. Выберите свободный интервал.'):'');
  }
  function cateringCost(){
    const setup=form('catering');
    if(!setup) return null;
    const set=sets.find(x=>x.id===setup.elements.set.value);
    if(!set) return null;
    const guests=number(setup.elements.guests.value);
    const minimum=number(set.minimum)||1;
    setup.elements.date.min=today(number(set.lead));
    const label=money(set.price)+t(' per guest · ',' за гостя · ')+money(set.price*guests)+
      t(' total · Minimum ',' всего · Минимум ')+minimum+t(' guests · Lead time ',' гостей · Подготовка ')+set.lead+t(' days',' дн.');
    out('catering-price',label);
    for(const control of all('[data-cf-action=catering-set]')) control.setAttribute('aria-pressed',String(control.dataset.set===set.id));
    return {set,guests,minimum,label};
  }
  function renderOrder(){
    const order=state.history[0];
    const receipt=slot('receipt');
    if(receipt) receipt.textContent=order
      ?[order.id,order.cafe,methodName(order.method),order.date,order.time,money(order.total)].filter(Boolean).join(' · ')
      :t('No order yet. Start from the menu.','Пока нет заказа. Начните с меню.');
    const statuses=order?.method==='delivery'
      ?[t('Accepted','Принят'),t('In the kitchen','На кухне'),t('Out for delivery','В пути'),t('Delivered','Доставлен')]
      :[t('Accepted','Принят'),t('In the kitchen','На кухне'),t('Ready for pickup','Готов к выдаче'),t('Collected','Получен')];
    out('tracking',order?t('Demo update · ','Демо-уведомление · ')+statuses[order.stage]:'');
    const timeline=slot('timeline');
    if(timeline){
      timeline.replaceChildren(...(order?statuses.map((label,index)=>{
        const step=node('li',label,index<order.stage?'cf-step-complete':'');
        if(index===order.stage) step.setAttribute('aria-current','step');
        return step;
      }):[]));
      timeline.hidden=!order;
    }
    const pickupReady=order?.method==='pickup'&&order.stage===2;
    out('tracking-title',live?(order?t('Order received','Заказ получен'):t('No order yet','Заказа пока нет')):pickupReady?t('Ready for pickup','Заказ готов'):(statuses[order?.stage]||''));
    const advance=$('[data-cf-action=advance]');
    if(advance){
      advance.disabled=!order||order.stage>=statuses.length-1;
      advance.textContent=pickupReady?t('Collect order','Забрать заказ'):t('Advance demo status','Следующий статус в демо');
    }
    const history=slot('history');
    if(history){
      history.replaceChildren(...state.history.map(row=>node('p',[row.id,row.date,row.cafe,money(row.total)].join(' · '))));
      if(!state.history.length) history.append(node('p',live?t('No orders on this device yet.','На этом устройстве пока нет заказов.'):t('You have no demo orders yet.','У вас пока нет демо-заказов.')));
    }
  }
  const goCheckout=()=>{
    const checkout=form('checkout');
    if(!checkout) return;
    for(const name of ['name','email','phone']) checkout.elements[name].value=state.contact[name]||'';
    out('checkout-context',ready()?context():t('Choose fulfilment and an available time before paying.','Перед оплатой выберите получение и свободное время.'));
    checkout.querySelector('[type=submit]').disabled=!state.bag.length||!state.bag.every(validLine)||!ready();
    if(!state.bag.length) out('checkout-notice',t('The bag is empty.','Корзина пуста.'));
  };
  function renderAccount(){
    const points=state.history.reduce((sum,order)=>sum+Math.floor(order.subtotal*number(rule('points')?.price)),0);
    out('points',points+t(' demo points',' демо-баллов'));
    out('pass',state.pass?t('Demo pass active','Демо-абонемент активен'):t('Activate for ','Подключить за ')+money(number(rule('pass')?.price)));
    const control=$('[data-cf-action=pass]');
    if(control) control.textContent=state.pass?t('Cancel demo pass','Отменить демо-абонемент'):t('Activate demo pass','Подключить демо-абонемент');
  }
  function filter(kind,query){
    const search=query.trim().toLowerCase();
    const records=kind==='menu'?dishes:cafes;
    const cards=all(kind==='menu'?'[data-cf-dish]':'[data-cf-cafe]');
    let count=0;
    for(const card of cards){
      const id=kind==='menu'?card.dataset.cfDish:card.dataset.cfCafe;
      const item=records.find(x=>x.id===id);
      card.hidden=![item.title,item.summary,item.address].filter(Boolean).join(' ').toLowerCase().includes(search);
      if(!card.hidden) count++;
    }
    const empty=slot(kind+'-empty');
    if(empty){
      empty.hidden=count>0;
      empty.textContent=t('No results. Try another search.','Ничего не найдено. Измените запрос.');
    }
  }
  root.addEventListener('click',event=>{
    const link=event.target.closest('a');
    if(link?.dataset.cfSelectCafe) {state.pendingCafe=link.dataset.cfSelectCafe;save();}
    if(link?.dataset.cfMethod) {state.pendingMethod=link.dataset.cfMethod;save();}
    const control=event.target.closest('[data-cf-action]');
    const action=control?.dataset.cfAction;
    if(action==='favorite'){
      state.favorites=state.favorites.includes(key)?state.favorites.filter(id=>id!==key):[...state.favorites,key];
      save();
      renderDish();
    }
    if(action==='catering-set'){
      const setup=form('catering');
      setup.elements.set.value=control.dataset.set;
      cateringCost();
      if(setup.elements.date.value<setup.elements.date.min) setup.elements.date.value=setup.elements.date.min;
      setup.elements.set.focus();
    }
    if(action==='pass'){state.pass=!state.pass;save();renderAccount();}
    if(action==='advance'&&state.history[0]){state.history[0].stage++;save();renderOrder();}
  });
  root.addEventListener('keydown',event=>{
    if(event.key==='Escape'){
      const menu=$('.cf-mobile[open]');
      if(menu){menu.open=false;menu.querySelector('summary').focus();}
    }
  });
  root.addEventListener('input',event=>{
    const target=event.target;
    if(target.dataset.cfSearch) filter(target.dataset.cfSearch,target.value);
    if(target.form?.dataset.cfForm==='catering') cateringCost();
    if(target.form?.dataset.cfForm==='checkout'&&['name','email','phone'].includes(target.name)){
      state.contact[target.name]=target.value.slice(0,120);
      save();
    }
  });
  root.addEventListener('change',event=>{
    const target=event.target;
    if(target.form?.dataset.cfForm==='pair'){
      state.pair[target.name]=target.value;
      save();
      renderPair();
    }
    if(target.form?.dataset.cfForm==='dish') renderDish();
    if(target.form?.dataset.cfForm==='pickup'&&['method','cafe','date','time'].includes(target.name)) updatePickup();
  });
  root.addEventListener('submit',event=>{
    const current=event.target;
    const kind=current.dataset.cfForm;
    if(!kind) return;
    event.preventDefault();
    const data=new FormData(current);
    const fields=Object.fromEntries(data);
    if(kind==='search'){
      state.query=fields.q;
      save();
      follow('nav a[href*="menu"]');
    }
    if(kind==='pair'&&validPair(state.pair)) add({type:'pair',pair:{...state.pair}});
    if(kind==='dish'&&visibleDish(dish(key))) add(dishLine(data));
    if(kind==='pickup'){
      if(!availableTimes(fields.cafe,fields.method,fields.date).includes(fields.time)){
        out('pickup-notice',t('Choose an available time.','Выберите доступное время.'));
        return;
      }
      if(fields.method==='delivery'&&(!fields.address.trim()||!validZip(fields.zip))){
        out('pickup-notice',t('We deliver only to ZIP 10001 or 10002.','Доставляем только по индексам 10001 и 10002.'));
        return;
      }
      const previous=state.cafe;
      Object.assign(state,{...fields,confirmed:true,pendingCafe:undefined,pendingMethod:undefined});
      changes(previous,state.cafe);
      save();
      if(state.changes.includes('items')&&state.bag.some(line=>!validLine(line))) follow('.cf-bag');
      else follow('nav a[href*="menu"]');
    }
    if(kind==='checkout'){
      if(!state.bag.length||!state.bag.every(validLine)||!ready()){
        out('checkout-notice',t('Review your bag and choose an available fulfilment time.','Проверьте корзину и выберите доступное время получения.'));
        return;
      }
      // Lead contract v1: on the exported site the order goes to /admin (no online payment).
      if(current.dataset.lead&&typeof window.siteLead==='function'){
        const button=current.querySelector('[type=submit]');
        if(button?.disabled) return;
        const lines=state.bag.filter(validLine).map(line=>orderName(line)+' · '+money(linePrice(line)));
        const where=[context(),state.method==='delivery'?[state.address,state.zip].filter(Boolean).join(', '):''].filter(Boolean).join('\\n');
        if(button) button.disabled=true;
        out('checkout-notice',t('Sending your order…','Отправляем заказ…'));
        window.siteLead(current,{name:fields.name||'',email:fields.email||'',phone:fields.phone||'',order:lines.concat(where).join('\\n'),total:money(total()),
          _raw:JSON.stringify({bag:state.bag,cafe:state.cafe,method:state.method,date:state.date,time:state.time})}).then(()=>{
          if(button) button.disabled=false;
          state.history.unshift({id:'CF-'+Date.now().toString(36).toUpperCase(),cafe:cafe(state.cafe)?.title,method:state.method,
            date:state.date,time:state.time,total:total(),subtotal:subtotal(),stage:0,sent:true});
          state.history=state.history.slice(0,20);state.bag=[];state.changes=[];state.contact={};save();
          follow('[data-cf-confirm]');
        },()=>{
          if(button) button.disabled=false;
          out('checkout-notice',t('The order was not sent. Your bag and details are still here — please try again.','Заказ не отправлен. Корзина и данные сохранены — попробуйте ещё раз.'));
        });
        return;
      }
      if(fields.fail){out('checkout-notice',t('Demo payment failed. Clear the simulation checkbox and retry. Your bag and contact details are saved.','Ошибка демо-оплаты. Снимите флажок симуляции и повторите попытку. Корзина и контакты сохранены.'));return;}
      state.history.unshift({id:'CF-'+Date.now().toString(36).toUpperCase(),cafe:cafe(state.cafe)?.title,method:state.method,
        date:state.date,time:state.time,total:total(),subtotal:subtotal(),stage:0});
      state.history=state.history.slice(0,20);
      state.bag=[];
      state.changes=[];
      state.contact={};
      save();
      follow('[data-cf-confirm]');
    }
    if(kind==='catering'){
      const quote=cateringCost();
      if(!quote||quote.guests<quote.minimum){
        out('catering-receipt',t('Increase the guest count to the set minimum.','Увеличьте число гостей до минимума для набора.'));
        return;
      }
      const request={set:quote.set.id,guests:quote.guests,date:fields.date,method:fields.method,total:quote.set.price*quote.guests};
      // Lead contract v1: on the exported site the catering request goes to /admin.
      if(current.dataset.lead&&typeof window.siteLead==='function'){
        const button=current.querySelector('[type=submit]');
        if(button?.disabled) return;
        if(button) button.disabled=true;
        out('catering-receipt',t('Sending your request…','Отправляем заявку…'));
        window.siteLead(current,{set:quote.set.title,guests:String(quote.guests),date:fields.date||'',method:methodName(fields.method),
          name:fields.name||'',email:fields.email||'',notes:fields.notes||'',estimate:money(request.total),
          _raw:JSON.stringify(request)}).then(()=>{
          if(button) button.disabled=false;
          state.catering={...request,sent:true};save();
          follow('[data-cf-catering-confirm]');
        },()=>{
          if(button) button.disabled=false;
          out('catering-receipt',t('The request was not sent. Your details are still here — please try again.','Заявка не отправлена. Данные сохранены — попробуйте ещё раз.'));
        });
        return;
      }
      state.catering=request;
      save();
      follow('[data-cf-catering-confirm]');
    }
    if(kind==='gift'){
      if(current.dataset.lead&&typeof window.siteLead==='function'){
        const button=current.querySelector('[type=submit]');
        if(button?.disabled) return;
        if(button) button.disabled=true;
        out('gift-receipt',t('Sending your request…','Отправляем заявку…'));
        window.siteLead(current,{amount:money(number(fields.amount)),recipient:fields.recipient||'',name:fields.name||'',email:fields.email||'',notes:fields.notes||''}).then(()=>{
          if(button) button.disabled=false;
          current.reset();
          out('gift-receipt',t('Request sent. We will email you the payment details.','Заявка отправлена. Реквизиты для оплаты пришлём на вашу почту.'));
        },()=>{
          if(button) button.disabled=false;
          out('gift-receipt',t('The request was not sent. Please try again.','Заявка не отправлена. Попробуйте ещё раз.'));
        });
        return;
      }
      out('gift-receipt',t('Demo card created · ','Демо-карта создана · ')+money(number(fields.amount))+t(' · No email was sent.',' · Письмо не отправлено.'));
    }
  });
  for(const item of dishes){
    for(const element of all('[data-cf-availability]')) if(element.dataset.cfAvailability===item.id)
      element.textContent=visibleDish(item)?t('Available at this café','Доступно в этом кафе'):t('Unavailable at this café','Недоступно в этом кафе');
    for(const element of all('[data-cf-price]')) if(element.dataset.cfPrice===item.id) element.textContent=money(charge(item));
  }
  if(form('pickup')){
    const fields=form('pickup').elements;
    fields.cafe.value=state.pendingCafe||state.cafe;
    fields.method.value=state.pendingMethod||state.method;
    fields.date.min=today();
    fields.date.value=state.date>=today()?state.date:today();
    fields.address.value=state.address;
    fields.zip.value=state.zip;
    updatePickup();
  }
  if(form('catering')){
    cateringCost();
    form('catering').elements.date.value=form('catering').elements.date.min;
  }
  const search=$('[data-cf-search=menu]');
  if(search&&state.query){search.value=state.query;filter('menu',state.query);state.query='';save();}
  if(view==='favorites'){
    for(const card of all('[data-cf-dish]')) card.hidden=!state.favorites.includes(card.dataset.cfDish);
    const empty=slot('favorites-empty');
    empty.hidden=all('[data-cf-dish]').some(card=>!card.hidden);
    empty.textContent=t('No favourites saved yet.','Пока нет избранных блюд.');
  }
  if(view==='catering-confirmation'){
    const quote=state.catering;
    const set=sets.find(item=>item.id===quote?.set);
    out('catering-receipt',quote
      ?[quote.sent?t('Request sent','Заявка отправлена'):t('Demo request received','Демо-заявка принята'),set?.title,quote.date,methodName(quote.method),
        quote.guests+t(' guests',' гостей'),money(quote.total),quote.sent?t('Estimate · we confirm the menu and price by email','Предварительно · меню и цену подтвердим по почте'):null].filter(Boolean).join(' · ')
      :t('Plan your event to receive a quote.','Заполните заявку, чтобы получить расчёт.'));
  }
  renderPair();
  renderDish();
  refreshBag();
  renderOrder();
  renderAccount();
  goCheckout();
}
`,tt=`
.crumb-field{--cf-ink:var(--wb-text,#202c17);--cf-cream:var(--wb-background,#faf5e8);--cf-green:var(--wb-primary,#53692e);--cf-lime:var(--wb-accent,#e2ef66);--cf-light:var(--wb-surface,#fffcf4);--cf-soft:var(--wb-secondary,#e9ead5);background:var(--cf-cream);color:var(--cf-ink);font:16px/1.45 system-ui,sans-serif;min-height:100vh}
.crumb-field *{box-sizing:border-box}.crumb-field [hidden]{display:none!important}
.crumb-field h1,.crumb-field h2,.crumb-field h3{font-family:Georgia,serif;line-height:1.04;letter-spacing:-.035em;font-weight:700;margin:0 0 .45em;color:inherit}
.crumb-field p{margin:.35em 0 .8em}.crumb-field a{color:inherit;text-decoration:none}.crumb-field a:hover{text-decoration:underline}.crumb-field :focus-visible{outline:3px solid #915222;outline-offset:3px}
.crumb-field img{width:100%;height:auto;display:block;object-fit:cover}
.cf-header{background:var(--cf-green);color:var(--wb-on-primary,#fff);display:flex;align-items:center;gap:clamp(.6rem,2vw,2rem);padding:.8rem clamp(.8rem,3vw,3rem);position:relative;z-index:2}
.cf-logo{display:flex;align-items:center;gap:.65rem;line-height:1;white-space:nowrap}.cf-logo strong{font:700 clamp(1rem,2.4vw,2rem)/1 Georgia,serif}.cf-logo small{display:block;text-align:center;letter-spacing:.29em;margin-top:.35em;font-size:.61rem}.cf-mark{color:var(--cf-lime);width:1.9rem;height:1.9rem;flex:none}
.cf-desktop,.cf-footer nav{display:flex;gap:clamp(.6rem,2vw,1.75rem);align-items:center;flex-wrap:wrap}.cf-header-search{flex:1;margin-left:auto;max-width:16rem}.cf-header-search input{color:#fff;background:transparent;border:1px solid #fff;border-radius:2rem;padding:.5rem .85rem;width:100%;min-width:0}.cf-header-search input::placeholder{color:#fff}
.cf-bag{white-space:nowrap}.cf-bag span{display:inline-grid;place-items:center;background:var(--cf-lime);color:#202c17;border-radius:50%;min-width:1.35rem;height:1.35rem;font-size:.8rem}.cf-mobile,.cf-mobile-search{display:none}
.cf-main{width:min(100% - 2.4rem,76rem);margin:auto;padding:1.5rem 0 3rem;display:grid;gap:1rem}.cf-home{width:100%;padding-top:0;gap:1.4rem}.cf-home> :not(.cf-hero){width:min(100% - 2.4rem,92rem);margin-inline:auto}
.cf-hero{display:grid;grid-template-columns:44% 56%;align-items:stretch;background:var(--cf-cream);overflow:hidden;min-height:clamp(22rem,37vw,36rem)}.cf-hero-copy{padding:clamp(2rem,5vw,6rem) 0 3rem clamp(1.4rem,5vw,6rem);position:relative;z-index:1}.cf-hero h1{font-size:clamp(3rem,6.5vw,7.25rem);line-height:.95;letter-spacing:-.06em;margin:0 -.5em .22em 0;max-width:10ch}.cf-hero p{max-width:28rem;font-size:clamp(1rem,1.55vw,1.35rem);margin:.6rem 0 1.3rem}.cf-underline{display:block;background:#a4b234;width:7rem;height:4px;border-radius:100%;transform:rotate(-3deg)}.cf-hero img{height:100%;min-height:0;mask-image:linear-gradient(to right,transparent,#000 14%)}
.cf-primary,.crumb-field button{font:inherit;font-weight:650;cursor:pointer;border:1px solid #9caa85;border-radius:1.5rem;color:var(--cf-ink);padding:.55rem .95rem;background:var(--cf-light);display:inline-flex;align-items:center;justify-content:center;min-height:2.65rem}.crumb-field .cf-primary{background:var(--cf-lime);color:#202c17;border-color:transparent;padding-inline:1.1rem}.crumb-field button:disabled{opacity:.55;cursor:default}
.cf-quick{display:grid;grid-template-columns:repeat(3,1fr);border-radius:1.25rem;padding:.4rem;gap:.45rem;background:var(--cf-light);box-shadow:0 3px 8px #202c1728;position:relative;margin-top:-2.1rem}.cf-quick a{display:flex;align-items:center;gap:.85rem;border-radius:1rem;padding:.65rem clamp(.5rem,2vw,1.5rem)}.cf-icon{width:1.75rem;height:1.75rem;flex:none}.cf-quick a>div{flex:1}.cf-quick small,.cf-quick strong{display:block}.cf-quick-pickup{background:var(--cf-lime);color:#202c17!important}
.cf-lunch{display:grid;grid-template-columns:1fr 1fr minmax(19rem,1.55fr);align-items:center;gap:1rem;border-radius:1.2rem;padding:1rem;background:var(--cf-soft)}.cf-lunch-intro{padding:.4rem .4rem .4rem .65rem}.cf-lunch h2{font-size:clamp(1.8rem,3.3vw,3.8rem)}.cf-kicker{font-weight:750;letter-spacing:.18em;font-size:.75rem}.cf-lunch>img{border-radius:.85rem;aspect-ratio:1.45}
.cf-form,.cf-panel{padding:1rem;border:1px solid #53692e30;border-radius:1rem;background:var(--cf-light)}.cf-form{display:grid;gap:.75rem;align-content:start}.cf-form[data-cf-form=pair]{grid-template-columns:1.3fr 1fr;gap:.55rem}.cf-pair-fields,.cf-pair-total,.cf-address{display:grid;align-content:start;gap:.45rem}.cf-pair-total{padding-left:.65rem;border-left:1px solid #53692e40}.cf-pair-total a{font-size:.85rem;text-decoration:underline}.cf-form[data-cf-form=pair]>p,.cf-form[data-cf-form=pair]>[data-cf-slot=pair-action]{grid-column:1/-1;margin:0}.cf-form output,[data-cf-slot=order-total]{font-weight:750;font-size:1.4rem}.crumb-field label{display:grid;gap:.18rem;font-size:.85rem;font-weight:600}.crumb-field label:has(input[type=checkbox]){display:flex;align-items:center;gap:.5rem}.crumb-field input:not([type=checkbox]),.crumb-field textarea,.crumb-field select{font:inherit;border:1px solid #8e987e;border-radius:.55rem;min-height:2.4rem;padding:.32rem .5rem;min-width:0}.cf-form :is(input,select,textarea):not([type=checkbox]){width:100%;color:#202c17;background:#fff}
.cf-categories,.cf-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.8rem}.cf-category,.cf-card{background:var(--cf-light);border:1px solid #53692e30;border-radius:1rem;overflow:hidden}.cf-category{display:grid;grid-template-columns:46% 54%}.cf-category img{height:100%;min-height:7rem}.cf-cat-copy,.cf-card-copy{padding:.8rem}.cf-cat-copy h3{font-size:clamp(1.14rem,2vw,1.7rem)}.cf-cat-copy p{font-size:.85rem}.cf-card img{aspect-ratio:1.6}.cf-card-photo{display:block}
.cf-heading h1{font-size:clamp(2.3rem,5vw,4rem);margin:.23em 0}.cf-heading>a{font-size:.9rem;text-decoration:underline}.cf-split{display:grid;grid-template-columns:1fr 1fr;gap:1rem}.cf-split>img{border-radius:1rem}.cf-chips{display:flex;flex-wrap:wrap;gap:.6rem}.cf-chips a{padding:.35rem .7rem;border-radius:1rem;background:var(--cf-soft)}
.cf-footer{background:var(--cf-green);color:var(--wb-on-primary,#fff);padding:1.5rem clamp(1rem,4vw,4rem);font-size:.9rem}.cf-footer p{max-width:72ch}.cf-footer summary{cursor:pointer}.cf-row{display:grid;grid-template-columns:1fr auto;gap:.5rem;padding:.75rem;border-bottom:1px solid #53692e45}.cf-row p{grid-column:1/-1;margin:0}.cf-header :focus-visible,.cf-footer :focus-visible{outline-color:var(--wb-on-primary,#fff)}.cf-row button{justify-self:start}
@media(max-width:900px){.cf-desktop,.cf-header-search{display:none}.cf-mobile,.cf-mobile-search{display:block}.cf-mobile-search{margin-left:auto}.cf-mobile summary{cursor:pointer;list-style:none}.cf-mobile nav{position:absolute;right:.75rem;top:100%;display:grid;gap:.65rem;background:var(--cf-green);padding:1rem;border-radius:0 0 .8rem .8rem}.cf-lunch{grid-template-columns:1fr 1fr}.cf-lunch>.cf-form{grid-column:1/-1}.cf-category{display:block}.cf-category img{height:auto;aspect-ratio:1.55}}
@media(max-width:580px){.cf-header{padding:.65rem;gap:.55rem;font-size:.77rem}.cf-logo{gap:.25rem}.cf-logo strong{font-size:.85rem}.cf-logo small{font-size:.48rem}.cf-mark{width:1.15rem;height:1.15rem}.cf-main{width:calc(100% - 1.3rem);padding-top:1rem}.cf-home{width:100%;padding-top:0;gap:.9rem}.cf-home> :not(.cf-hero){width:calc(100% - 1.3rem)}.cf-hero,.cf-split{grid-template-columns:1fr;min-height:0}.cf-hero-copy{padding:1.15rem 1.25rem .65rem}.cf-hero h1{font-size:clamp(2.5rem,11vw,3.5rem);margin-right:0;max-width:13ch}.cf-hero img{height:auto;aspect-ratio:1.65;mask-image:linear-gradient(to bottom,transparent,#000 12%)}.cf-quick{grid-template-columns:1fr;margin-top:-1.35rem;gap:0}.cf-quick a{padding:.32rem .65rem}.cf-quick small{font-size:.74rem}.cf-icon{width:1.25rem;height:1.25rem}.cf-lunch{grid-template-columns:1fr;gap:.45rem;padding:.7rem}.cf-lunch>img{aspect-ratio:2.5}.cf-lunch>.cf-form{grid-column:auto}.cf-form[data-cf-form=pair]{grid-template-columns:1fr}.cf-pair-total{border:0;padding:0}.cf-form button[type=submit],.cf-main>a.cf-primary{width:100%}.cf-grid,.cf-categories{grid-template-columns:repeat(2,minmax(0,1fr))}.cf-cat-copy,.cf-card-copy{padding:.55rem}.cf-row{grid-template-columns:1fr}.cf-row p{grid-column:auto}}

.cf-lunch-standalone{grid-template-columns:1fr 1.4fr}.cf-inner{gap:1.2rem;padding-top:1.6rem}.cf-heading{border-bottom:1px solid #53692e36;padding:1rem 0 1.3rem}.cf-heading-copy>a,.cf-product-art>a{display:inline-block;font-size:.85rem;text-decoration:underline;text-underline-offset:.2em}.cf-heading-copy p{max-width:60ch;margin:0}.cf-heading-art{display:grid;grid-template-columns:5fr 7fr;align-items:stretch;background:var(--cf-soft);border:0;border-radius:1.1rem;padding:0;overflow:hidden}.cf-heading-art .cf-heading-copy{padding:clamp(1.1rem,3vw,2.4rem)}.cf-heading-art img{height:100%;min-height:12rem}
.cf-listing{display:grid;grid-template-columns:12rem minmax(0,1fr);gap:1rem}.cf-menu-nav,.cf-menu-results{display:grid;gap:.6rem;align-content:start}.cf-menu-nav a,.cf-secondary-action{display:block;border:1px solid #53692e42;background:var(--cf-light);padding:.65rem .8rem;border-radius:.65rem}.cf-menu-nav a[aria-current]{background:var(--cf-lime);color:#202c17;font-weight:750}.cf-filter{display:flex;gap:.7rem;align-items:end}.cf-filter label{flex:1}.cf-filter input{background:var(--cf-light);width:100%;color:var(--cf-ink)}.cf-empty{border:1px dashed #53692e66;border-radius:.85rem;background:var(--cf-light);padding:1.4rem;text-align:center}
.cf-detail{display:flex;align-items:center;gap:.55rem;font-size:.92rem}.cf-detail svg{width:1.2rem;height:1.2rem}.cf-location-grid .cf-card-copy{display:grid;gap:.55rem}.cf-card-copy>.cf-primary{justify-self:start;margin-top:.35rem}.cf-card h2{font-size:clamp(1.2rem,2.2vw,1.85rem)}.cf-product-art img,.cf-cafe-layout>img{border-radius:.95rem;aspect-ratio:1.35}.cf-product-art>a{margin-top:.7rem}.cf-product-details{display:grid;gap:.55rem;align-content:start}.cf-product-details .cf-form{background:var(--cf-soft)}.cf-availability{font-weight:650}
.cf-order-steps{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));margin:0;padding:0;list-style:none;border-bottom:1px solid #53692e55}.cf-order-steps li{padding:.45rem .3rem;text-align:center;overflow-wrap:anywhere}.cf-order-steps [aria-current]{border-bottom:3px solid var(--cf-green);font-weight:750}.cf-transaction{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(14rem,1fr);gap:1rem;align-items:start}.cf-transaction>.cf-panel,.cf-transaction>.cf-form{padding:clamp(.9rem,2vw,1.5rem)}.cf-aside{display:grid;gap:.7rem}.cf-aside h2,.cf-form h2{margin:0}.cf-aside>a:not(.cf-primary),.cf-transaction>.cf-panel>a{width:fit-content;text-decoration:underline;text-underline-offset:.2em}.cf-field-pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.6rem}.cf-form-action{display:flex;align-items:center;justify-content:space-between;gap:.65rem}.cf-form-action output{white-space:nowrap}.cf-receipt{max-width:45rem;width:100%;margin:auto;display:grid;gap:.8rem;justify-items:center;text-align:center;background:var(--cf-light);border:1px solid #53692e42;border-radius:1rem;padding:clamp(1rem,4vw,2.4rem)}.cf-receipt-icon{background:var(--cf-lime);color:#202c17;border-radius:50%;width:3.5rem;height:3.5rem;padding:.8rem}
.cf-catering{grid-template-columns:minmax(0,1.1fr) minmax(0,1fr)}.cf-set-grid,.cf-navigation-grid,.cf-faq{display:grid;gap:.8rem}.cf-set-grid img{aspect-ratio:2.5}.cf-catering output{display:block;background:var(--cf-soft);padding:.65rem;border-radius:.55rem;font-size:1rem!important}.cf-navigation-card,.cf-faq details{background:var(--cf-light);border:1px solid #53692e42;border-radius:.8rem;padding:.85rem}.cf-navigation-card{display:flex;align-items:center;gap:.65rem}.cf-navigation-card strong{flex:1}.cf-faq summary{cursor:pointer;font-weight:700}.cf-faq details p{margin:.65rem 0 0}.cf-gift-card{display:grid;align-content:center;gap:.6rem;min-height:12rem;border-radius:1rem;padding:1.5rem;background:var(--cf-green);color:var(--wb-on-primary,#fff);font-family:Georgia,serif}.cf-gift-card strong{font-size:clamp(1.4rem,3vw,2.55rem)}
@media(max-width:760px){.cf-lunch-standalone{grid-template-columns:1fr}.cf-listing{grid-template-columns:1fr}.cf-menu-nav{display:flex;flex-wrap:wrap;gap:.4rem}.cf-menu-nav a{padding:.4rem .6rem;font-size:.85rem}.cf-transaction,.cf-heading-art{grid-template-columns:1fr}.cf-heading-art img{aspect-ratio:2.3;min-height:0}.cf-location-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:580px){.cf-inner{gap:.75rem}.cf-order-steps{font-size:.72rem}.cf-filter{align-items:stretch;flex-direction:column}.cf-location-grid .cf-primary{padding:.5rem;font-size:.8rem}.cf-form-action{align-items:stretch;flex-direction:column}.cf-field-pair{gap:.45rem}.cf-transaction .cf-primary,.cf-receipt .cf-primary{width:100%}.cf-header .cf-logo{min-width:0}}

.cf-option-group{margin:0;padding:0;border:0;min-width:0}.cf-option-group legend{font-weight:700;margin-bottom:.4rem}.cf-option-list{display:flex;flex-wrap:wrap;gap:.45rem}.cf-addon-checks{display:grid}.crumb-field .cf-radio-pills label{display:inline-flex;position:relative;cursor:pointer}.cf-radio-pills input{position:absolute;opacity:0;pointer-events:none}.cf-radio-pills span{background:var(--cf-light);border:1px solid #53692e60;border-radius:2rem;padding:.45rem .8rem}.cf-radio-pills input:checked+span{background:var(--cf-lime);color:var(--wb-on-accent,#202c17);font-weight:750}.cf-radio-pills input:focus-visible+span{outline:3px solid #915222;outline-offset:2px}.cf-addon-checks input{accent-color:var(--cf-green)}
.cf-tracking-layout{display:grid;grid-template-columns:1fr 1fr;gap:1rem;align-items:stretch}.cf-tracking-panel{display:grid;align-content:start;gap:.85rem;padding:clamp(1rem,3vw,2rem)}.cf-tracking-actions{display:grid;gap:.65rem}.cf-tracking-panel h2:empty{display:none}.cf-tracking-panel h2{font-size:clamp(1.7rem,3vw,2.65rem);margin:0}.cf-tracking-art img{height:100%;max-height:30rem;min-height:12rem;border-radius:1rem}.cf-tracking-panel ol{list-style:none;padding:0;margin:0;display:grid;gap:.85rem;border-left:2px solid var(--cf-green);margin-left:.55rem}.cf-tracking-panel li{position:relative;padding-left:1.35rem}.cf-tracking-panel li::before{position:absolute;top:.24rem;left:-.54rem;content:'';width:.95rem;height:.95rem;border:2px solid var(--cf-green);border-radius:100%;background:var(--cf-light)}.cf-tracking-panel .cf-step-complete::before{content:'✓';background:var(--cf-green);color:var(--wb-on-primary,#fff);display:grid;place-items:center;font-size:.6rem;line-height:1}.cf-tracking-panel [aria-current]{font-weight:800}.cf-tracking-panel [aria-current]::before{box-shadow:0 0 0 3px var(--cf-lime)}
.cf-member-card{position:relative;overflow:hidden;display:grid;justify-items:center;align-content:center;gap:.45rem;min-height:15rem;border-radius:1.1rem;padding:1.5rem;background:linear-gradient(145deg,var(--cf-green),#344719);color:#fff;text-align:center}.cf-member-card>strong{font:700 clamp(1.6rem,3.6vw,3rem)/1 Georgia,serif}.cf-member-card p{margin:0}.cf-member-card [data-cf-slot=points]{font-weight:700}.cf-gift-link .cf-gift-card,.cf-transaction>.cf-gift-card{position:relative;overflow:hidden}.cf-gift-card::after{position:absolute;content:'';width:42%;height:.85rem;right:-7%;top:18%;transform:rotate(38deg);background:var(--cf-lime);opacity:.8}.cf-gift-link .cf-gift-card{background:var(--cf-soft);color:var(--cf-ink)}.cf-gift-link .cf-mark{color:var(--cf-green)}
.cf-set-compact{display:grid;grid-template-columns:minmax(6rem,1fr) minmax(0,2.2fr)}.cf-set-compact img{height:100%;min-height:8rem}.cf-set-compact h2{font-size:1.25rem}.cf-set-grid button[aria-pressed=true]{background:var(--cf-lime);color:var(--wb-on-accent,#202c17);border-color:transparent}
@media(max-width:760px){.cf-tracking-layout{grid-template-columns:1fr;background:var(--cf-light);padding:1rem;border-radius:1rem}.cf-tracking-panel{display:contents}.cf-tracking-art{order:1}.cf-tracking-actions{order:2}.cf-tracking-art img{height:auto;aspect-ratio:2.2}.cf-member-card{min-height:12rem}}
`;let ve={hero:"UklGRgAAAABXRUJQVlA4IA==",pair:"UklGRgAAAABXRUJQVlA4IA==",soup:"UklGRgAAAABXRUJQVlA4IA==",bakery:"UklGRgAAAABXRUJQVlA4IA==",drink:"UklGRgAAAABXRUJQVlA4IA==",cafe:"UklGRgAAAABXRUJQVlA4IA==",catering:"UklGRgAAAABXRUJQVlA4IA==",pepper:"UklGRgAAAABXRUJQVlA4IA==",board:"UklGRgAAAABXRUJQVlA4IA==","market-cafe":"UklGRgAAAABXRUJQVlA4IA==","orchard-cafe":"UklGRgAAAABXRUJQVlA4IA=="};qe("src/catalogue/legacy/crumb-field/photos.js",()=>me(()=>import("./photos-BolfNpKE.js"),__vite__mapDeps([7,1,2]),import.meta.url).then(e=>{ve=Oe(ve,e.photos)}));const te="crumb-field",je=e=>"/assets/img/crumb-"+e+".webp",ke=[["menu","Menu","Меню","Browse the local bakery menu.","Посмотрите меню выбранного кафе."],["locations","Cafés","Кафе","Find your neighbourhood bakery.","Найдите ближайшую пекарню."],["pickup","Pickup & delivery","Самовывоз и доставка","Choose a café, fulfilment method and time.","Выберите кафе, способ получения и время."],["lunch","Build your lunch","Соберите обед","Pair two dishes with a side.","Выберите два блюда и гарнир."],["bag","Your bag","Корзина","Review and update your order.","Проверьте состав заказа."],["checkout","Guest checkout","Гостевое оформление","Enter your contact details and send the order.","Введите контакты и отправьте заказ."],["confirmation","Order confirmation","Подтверждение заказа","Find your order number and pickup details.","Узнайте номер заказа и условия получения."],["status","Order status","Статус заказа","What happens after you send your order.","Что происходит после отправки заказа."],["catering","Catering","Кейтеринг","Plan a bakery spread for your guests.","Соберите угощение для гостей."],["catering-confirmation","Catering request","Заявка на кейтеринг","Review your selected spread and the estimated price.","Проверьте выбранный набор и предварительный расчёт."],["rewards","Field Rewards","Бонусы Field","How our rewards programme works.","Как устроена наша программа лояльности."],["account","Orders & favourites","Заказы и избранное","Your orders, favourites and the Bakery Pass.","Ваши заказы, избранное и абонемент Bakery Pass."],["history","Order history","История заказов","See orders placed on this device.","Посмотрите заказы, оформленные на этом устройстве."],["favorites","Favourites","Избранное","Return to your saved dishes.","Вернитесь к сохранённым блюдам."],["gifts","Gift cards","Подарочные карты","Order a digital gift card for someone special.","Закажите цифровую подарочную карту в подарок."],["help","Help & FAQ","Помощь и вопросы","Get help with ordering, allergens and fulfilment.","Узнайте об оформлении, аллергенах и получении заказа."],["contact","Contact","Контакты","Find café addresses and support.","Найдите адреса кафе и связь с поддержкой."]],we=[["sandwiches","Sandwiches","Сэндвичи","Oven-baked bread and generous fillings.","Хлеб из печи и щедрые начинки.","hero"],["soups","Soups","Супы","Seasonal soups from our kitchen.","Сезонные супы из нашей кухни.","soup"],["bakery","Bakery & sweets","Выпечка и десерты","Flaky pastries baked every morning.","Слоёная выпечка каждое утро.","bakery"],["drinks","Drinks","Напитки","Espresso and milk, served hot or iced.","Эспрессо и молоко, горячие или со льдом.","drink"]],xe=[["garden-chicken","Garden Chicken Ciabatta","Чиабатта с курицей и рукколой","Roast chicken, arugula, tomatoes and lemon dressing.","Печёная курица, руккола, томаты и лимонная заправка.","sandwiches",9.5,"hero","market","Wheat, eggs","Пшеница, яйца"],["roasted-pepper","Roasted Pepper Ciabatta","Чиабатта с печёным перцем","Sweet peppers, white bean spread and arugula.","Сладкий перец, паста из белой фасоли и руккола.","sandwiches",8.75,"pepper","","Wheat","Пшеница"],["tomato-soup","Tomato & Oregano Soup","Томатный суп с орегано","Slow-roasted tomatoes, oregano and toasted bread.","Запечённые томаты, орегано и гренки.","soups",5.95,"soup","","Wheat","Пшеница"],["almond-pastry","Almond Morning Croissant","Миндальный круассан","Butter pastry filled with almond cream.","Слоёное тесто на сливочном масле с миндальным кремом.","bakery",3.95,"bakery","","Wheat, milk, eggs, almonds","Пшеница, молоко, яйца, миндаль"],["oat-latte","Maple Oat Latte","Овсяный латте с клёном","Espresso, oat drink and a hint of maple.","Эспрессо, овсяный напиток и немного кленового сиропа.","drinks",4.75,"drink","","Oats","Овёс"]],Se=[["market","Market Street","Маркет-стрит","24 Market Street","Маркет-стрит, 24","08:00–18:00","08:00–18:00","11:30,12:00,12:30,13:00,14:00",!0,0],["riverside","Riverside","Риверсайд","8 Riverside Walk","Риверсайд-уок, 8","09:00–17:00","09:00–17:00","11:45,12:00,13:15,14:00",!0,.5],["orchard","Orchard Lane","Орчард-лейн","16 Orchard Lane","Орчард-лейн, 16","Closed today","Сегодня закрыто","",!1,0]],It=1+ke.length+we.length+xe.length+Se.length,P=(e,r,o,m="text",b=!1)=>({key:e,label:{en:r,ru:o},type:m,localized:b}),ne=P("title","Name","Название","text",!0),ue=P("summary","Description","Описание","richtext",!0);function at(e){const r={drink:[409,302],cafe:[1672,468],catering:[1672,469],pepper:[1536,510],board:[1536,508],"market-cafe":[1440,480],"orchard-cafe":[1440,480]},o=(t,n,f)=>{const[a,d]=r[t]||[887,443];return{src:je(t),alt:e(n,f),width:a,height:d}},m=(t,n,f,a,d)=>({id:"crumb-"+t,kind:"generic",label:e(n,f),fields:a,items:d.map(([l,E])=>({id:l,slug:l,draft:!1,data:E}))}),b={dish:["Add to bag","В корзину"],lunch:["Add to bag","В корзину"],cafe:["Order here","Заказать здесь"],pickup:["Save and continue to menu","Сохранить и открыть меню"],bag:["Guest checkout","Гостевое оформление"],checkout:["Pay in demo","Оплатить в демо"],confirmation:["Track order","Следить за заказом"],catering:["Send demo request","Отправить демо-заявку"],rewards:["Open your account","Открыть аккаунт"],gifts:["Create demo gift card","Создать демо-карту"]},u=(t,n,f,a,d,l=t,E)=>({slug:t,title:[n,f],description:[a,d],sections:[["hero",{variant:te,props:{crumbView:l,crumbItem:E,heading:e(n,f),subheading:e(a,d),...b[l]?{crumbCTA:e(...b[l])}:{},...["locations","catering","lunch","rewards","gifts"].includes(l)?{image:o({locations:"cafe",catering:"catering",lunch:"pair",rewards:"bakery",gifts:"drink"}[l],n,f)}:{},...l==="home"?{image:o("hero","Ciabatta on a ceramic plate","Чиабатта на керамической тарелке"),crumbLunch:o("pair","Sandwich and soup","Сэндвич и суп"),crumbCTA:e("Order pickup","Заказать самовывоз"),crumbLunchTitle:e("Create your perfect pair.","Соберите свой обед."),crumbLunchCopy:e("Choose a half sandwich, a cup of soup and a side.","Выберите половину сэндвича, суп и гарнир.")}:{}}}]]}),x=u("","Good food, close to home.","Вкусно. И рядом с домом.","Craft sandwiches, seasonal soups and fresh bakes from our bakery café.","Сэндвичи на свежем хлебе, сезонные супы и выпечка из нашей пекарни.","home");return{id:te,name:"CRUMB & FIELD",preset:"paper",noHeader:!0,forms:[],org:{email:"",phone:""},themePatch:{colors:{background:"#FAF5E8",surface:"#FFFCF4",text:"#202C17",primary:"#53692E",secondary:"#E9EAD5",accent:"#E2EF66",muted:"#4B5544"}},nav:ke.slice(0,4).map(([t,n,f])=>["/"+t,n,f]),pages:[x,...ke.map(t=>u(...t)),...we.map(([t,n,f,a,d])=>u("menu-"+t,n,f,a,d,"category",t)),...xe.map(([t,n,f,a,d])=>u("dish-"+t,n,f,a,d,"dish",t)),...Se.map(([t,n,f,a,d])=>u("cafe-"+t,n,f,"Bakery café at "+a+".","Кафе-пекарня по адресу "+d+".","cafe",t))],collections:[m("categories","Menu categories","Категории меню",[ne,ue,P("image","Photo","Фото","image")],we.map(([t,n,f,a,d,l])=>[t,{title:e(n,f),summary:e(a,d),image:o(l,n,f)}])),m("dishes","Dishes & drinks","Блюда и напитки",[ne,ue,P("category","Category slug","Ключ категории"),P("price","Price, USD","Цена, USD","number"),P("image","Photo","Фото","image"),P("allergens","Allergens","Аллергены","text",!0),P("cafes","Café slugs, comma separated (blank = all)","Ключи кафе через запятую (пусто = все)"),P("active","Available","Доступно","boolean"),P("variants","Variants, Name | surcharge, one per line","Варианты, название | доплата, по строкам","richtext",!0),P("extras","Extras, Name | surcharge, one per line","Добавки, название | доплата, по строкам","richtext",!0)],xe.map(([t,n,f,a,d,l,E,v,g,B,p])=>[t,{title:e(n,f),summary:e(a,d),category:l,price:E,image:o(v,n,f),allergens:e(B,p),cafes:g,active:!0,variants:l==="drinks"?e(`Hot | 0
Iced | 0.5`,`Горячий | 0
Со льдом | 0.5`):l==="sandwiches"?e(`Whole | 0
Half | -2`,`Целая | 0
Половина | -2`):e(`Classic | 0
Large | 2`,`Обычная | 0
Большая | 2`),extras:l==="drinks"?e("Extra espresso | 1","Дополнительный эспрессо | 1"):l==="sandwiches"?e(`Herb dressing | 0.75
Cheese | 1
Avocado | 1.5
Extra roasted pepper | 0.75`,`Соус с травами | 0.75
Сыр | 1
Авокадо | 1.5
Дополнительный печёный перец | 0.75`):e("Herb dressing | 0.75","Соус с травами | 0.75")}])),m("cafes","Cafés & fulfilment","Кафе и получение",[ne,P("address","Address","Адрес","text",!0),P("hours","Hours","Часы","text",!0),P("slots","Times, comma separated","Интервалы через запятую"),P("delivery","Delivery enabled","Доставка доступна","boolean"),P("surcharge","Local price adjustment, USD","Местная надбавка, USD","number"),P("services","Services and pickup instructions","Услуги и правила выдачи","richtext",!0),P("image","Location photo","Фото кафе","image")],Se.map(([t,n,f,a,d,l,E,v,g,B])=>[t,{title:e(n,f),address:e(a,d),hours:e(l,E),slots:v,delivery:g,surcharge:B,image:o({market:"market-cafe",orchard:"orchard-cafe"}[t]||"cafe",n,f),services:e("Counter pickup. Give the team your order number.","Самовывоз у стойки. Назовите номер заказа.")}])),m("sets","Catering sets","Наборы кейтеринга",[ne,ue,P("price","Price per person","Цена за гостя","number"),P("minimum","Minimum guests","Минимум гостей","number"),P("lead","Lead time, days","Подготовка, дней","number"),P("image","Set photo","Фото набора","image")],[["field-board",{title:e("Field Lunch Board","Обеденный сет Field"),summary:e("Ciabatta halves, seasonal soup and little almond pastries.","Половинки чиабатты, сезонный суп и мини-круассаны."),price:15,minimum:8,lead:2,image:o("board","Field Lunch Board","Обеденный сет Field")}],["morning-board",{title:e("Bakery Breakfast","Завтрак из пекарни"),summary:e("Croissants, fruit and a flask of coffee.","Круассаны, фрукты и термос кофе."),price:11,minimum:6,lead:1,image:o("bakery","Bakery Breakfast","Завтрак из пекарни")}],["seasonal-board",{title:e("Seasonal Lunch","Сезонный обед"),summary:e("Roasted pepper ciabatta and the soup of the season.","Чиабатта с печёным перцем и сезонный суп."),price:13,minimum:8,lead:2,image:o("pepper","Seasonal Lunch","Сезонный обед")}]]),m("choices","Lunch options","Настройки обеда",[ne,P("group","Group: side or extra","Группа: side или extra"),P("price","Surcharge, USD","Доплата, USD","number")],[["bread",{title:e("Country bread","Деревенский хлеб"),group:"side",price:0}],["salad",{title:e("Leaf salad","Листовой салат"),group:"side",price:1.5}],["cheese",{title:e("Extra cheese","Дополнительный сыр"),group:"extra",price:1}]]),m("rules","Ordering & rewards rules","Правила заказа и бонусов",[ne,ue,P("price","Amount","Сумма","number")],[["pair",{title:e("Lunch pair discount","Скидка на обед"),price:2.5}],["delivery",{title:e("Delivery fee","Тариф доставки"),summary:e("We deliver to ZIP 10001 and 10002.","Доставляем по индексам 10001 и 10002."),price:3.5}],["points",{title:e("Field Rewards","Бонусы Field"),summary:e("Earn 1 point per whole dollar on food.","Получайте 1 балл за каждый целый доллар стоимости блюд."),price:1}],["pass",{title:e("Bakery Pass","Абонемент Bakery Pass"),summary:e("Four coffees over 30 days.","Четыре кофе за 30 дней."),price:12}]])]}}const nt=e=>{const r=(m,b,u,x="text",t=!1,n=160)=>({name:m,type:x,label:e(b,u),required:t,maxLength:n}),o=[e("Request sent. We will reply by email.","Заявка отправлена. Ответим по электронной почте.")];return[{id:"catering-request",submitLabel:e("Send request","Отправить заявку"),successMessage:o[0],endpoint:"",notifyEmail:"",fields:[r("set","Catering set","Набор"),r("guests","Guests","Гости","text",!0,10),r("date","Event date","Дата события","date",!0,20),r("method","Fulfilment","Получение","text",!1,40),r("name","Name","Имя","text",!0,90),r("email","Email","Электронная почта","email",!0,120),r("notes","Event details","Подробности","textarea",!1,500),r("estimate","Estimate to confirm","Предварительная сумма","text",!1,60)]},{id:"gift-card-request",submitLabel:e("Request gift card","Заказать подарочную карту"),successMessage:o[0],endpoint:"",notifyEmail:"",fields:[r("amount","Gift amount","Номинал","text",!0,20),r("recipient","Recipient email","Почта получателя","email",!0,120),r("name","Name","Имя","text",!0,90),r("email","Email","Электронная почта","email",!0,120),r("notes","Message for the recipient","Сообщение получателю","textarea",!1,500)]}]};function Ft(e){const{b5:r,bx:o,S:m,bn:b,bX:u,cd:x,bL:t,bJ:n,lead:f}=e;if(r.some(g=>g.id===te))return;const a=f.withClient("(()=>{"+et.replace(/^export /,"")+`
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",runCrumb,{once:true});else runCrumb();})();`),d=b.hero,l=Ze(u,x,tt,a);b.hero=(g,B)=>g.variant===te?l(g,B):d(g,B),m.hero.variants.push(te);for(const g of[["crumbCTA","Primary button label","Текст главной кнопки","text"],["crumbLunchTitle","Lunch headline","Заголовок сборщика","text"],["crumbLunchCopy","Lunch description","Описание сборщика","text"],["crumbLunch","Lunch photo","Фото обеда","image"]]){const[B,p,s,D]=g;m.hero.fields.push({key:B,label:{en:p,ru:s},kind:D,localized:D==="text",variants:[te]})}const E={id:te,category:"horeca",name:{en:"CRUMB & FIELD",ru:"CRUMB & FIELD"},lead:{formId:f.orderFormId},description:{en:"Bakery café with local menus, a lunch pair builder and guest checkout.",ru:"Пекарня с локальными меню, сборщиком обеда и гостевым оформлением."},build(g){const B=g?.locales?.[0]==="ru"?"ru":"en",p=t(s=>({...at(s),forms:[f.orderForm(s,{phone:!0}),...nt(s)]}),{...g,locales:[B,B==="ru"?"en":"ru"]});p.layout.footer=null;for(const[s,D]of Object.entries(ve))p.assets.push({path:je(s),mime:"image/webp",data:D});return n(p)}},v=r.findIndex(g=>g.category==="horeca");r.splice(v<0?r.length:v,0,E),o!==r&&o.unshift(E)}const Tt="prism-beauty",$t=[["skincare","Skincare","Уход за лицом"],["makeup","Makeup","Макияж"],["body","Hair & Body","Волосы и тело"],["brands","Brands","Бренды"],["new-in","New In","Новинки"],["deals","Deals","Предложения"]],rt=[["water-cream","Hyaluronic Water Cream","Увлажняющий крем с гиалуроновой кислотой","veil-lab","skincare","hydration","hyaluronic-acid",18,"30|12;50|0","Lightweight gel cream for a simple daily routine.","Лёгкий гель-крем для ежедневного ухода.","Aqua, glycerin, sodium hyaluronate"],["vitamin-serum","Vitamin C Brightening Serum","Сыворотка с витамином C","day-works","skincare","radiance,texture","vitamin-c",24,"15|6;30|9","A lightweight serum for a fresh-looking finish.","Лёгкая сыворотка для ухода за тусклой кожей.","Aqua, glycerin, ascorbyl glucoside"],["barrier-cream","Ceramide Barrier Cream","Крем с церамидами","veil-lab","skincare","barrier,soothing","ceramides",20,"30|10;50|8","Rich cream with a soft finish.","Насыщенный крем с мягким финишем.","Aqua, glycerin, ceramide NP"],["daily-cleanser","Daily Soft Cleanser","Мягкое средство для умывания","veil-lab","skincare","barrier,blemish","glycerin",14,"75|7;150|12","A gentle rinse-off cleanser.","Мягкое смываемое средство для лица.","Aqua, glycerin, coco-glucoside"],["rose-mist","Rose Water Mist","Увлажняющий мист","day-works","skincare","hydration","glycerin",16,"50|6;100|0","A fine facial mist with a fresh finish.","Мелкодисперсный мист для лица.","Aqua, glycerin, rosa damascena flower water"],["body-lotion","Daily Body Lotion","Ежедневный лосьон для тела","day-works","body","hydration","ceramides",22,"100|12;200|4","A light lotion for everyday body care.","Лёгкий лосьон для ежедневного ухода за телом.","Aqua, glycerin, ceramide NP"],["soft-lip-tint","Soft Lip Tint","Тинт для губ","day-works","makeup","","",17,"6|10","A sheer wash of color for lips.","Полупрозрачный оттенок для губ.","Ricinus communis seed oil, candelilla wax, color pigments"]],Pt=[["hydration","Hydration","Увлажнение"],["radiance","Brightening","Сияние"],["blemish","Blemish Care","Уход за проблемной кожей"],["texture","Texture Care","Уход за текстурой кожи"],["soothing","Soothing","Успокаивающий уход"],["barrier","Barrier Care","Уход за защитным барьером"]],it=[["hyaluronic-acid","Hyaluronic acid","Гиалуроновая кислота","Explore products formulated with sodium hyaluronate.","Подборка средств с гиалуронатом натрия."],["vitamin-c","Vitamin C","Витамин C","Browse formulas with a vitamin C derivative.","Средства с производным витамина C."],["ceramides","Ceramides","Церамиды","Find ceramide formulas for face and body.","Средства с церамидами для лица и тела."],["glycerin","Glycerin","Глицерин","Discover everyday formulas with glycerin.","Средства с глицерином для ежедневного ухода."]],ot=[["veil-lab","Veil Lab","Veil Lab","Simple face care with a focus on texture.","Базовый уход за лицом с акцентом на текстуры."],["day-works","Day Works","Day Works","Everyday products for face and body.","Ежедневные средства для лица и тела."]],st=[["build-a-routine","Build a simple routine","Соберите простой уход","Start with cleansing and a moisturizer. Compare textures and introduce one new product at a time.","Начните с очищения и увлажнения. Сравнивайте текстуры и вводите по одному новому средству."],["read-a-label","Read an ingredient label","Как читать состав","Use the ingredient directory to find formulas. Review the complete INCI list on each product.","Используйте справочник для поиска средств. Полный список INCI смотрите в карточке товара."]],Ut=[["","Find what fits your skin","Подберите уход для своей кожи","Discover skincare, makeup, hair & body essentials for your unique needs.","Найдите косметику и уход за лицом, волосами и телом под свои задачи.","home"],["finder","Skin Finder","Подбор ухода","Select a goal, ingredient and budget to see why each product matches.","Выберите задачу, ингредиент и бюджет. В выдаче видна причина подбора.","finder"],["skincare","Skincare","Уход за лицом","Compare cleansers, creams, serums and facial mists.","Сравните очищающие средства, кремы, сыворотки и мисты.","catalogue"],["body","Hair & Body","Волосы и тело","Explore everyday personal care.","Средства для ежедневного ухода.","catalogue"],["makeup","Makeup","Макияж","Browse color cosmetics and makeup essentials.","Декоративная косметика и средства для макияжа.","catalogue"],["new-in","New In","Новинки","Discover the latest additions to the demo catalogue.","Недавние поступления в демо-каталоге.","catalogue"],["deals","This Week’s Offers","Предложения недели","Explore this week’s curated selection.","Посмотрите тематическую подборку недели.","catalogue"],["search","Search","Поиск","Find a product, ingredient or brand.","Найдите средство, ингредиент или бренд.","catalogue"],["brands","Brands","Бренды","Browse the brands in the store.","Посмотрите бренды магазина.","directory"],["ingredients","Ingredients","Ингредиенты","Explore the ingredients used in the catalogue.","Изучите ингредиенты из каталога.","directory"],["guides","Guides","Гайды","Read practical guides and discover related products.","Читайте гайды и переходите к связанным товарам.","directory"],...ot.map(([e,r,o,m,b])=>["brand-"+e,r,o,m,b,"brand",e]),...it.map(([e,r,o,m,b])=>["ingredient-"+e,r,o,m,b,"ingredient",e]),...st.map(([e,r,o,m,b])=>["guide-"+e,r,o,m,b,"guide",e]),...rt.map(e=>["product-"+e[0],e[1],e[2],e[9],e[10],"product",e[0]]),["wishlist","Wishlist","Избранное","Come back to products you saved.","Вернитесь к сохранённым товарам.","wishlist"],["bag","Bag","Корзина","Review variants, quantities and the order total.","Проверьте варианты, количество и итог заказа.","bag"],["checkout","Guest checkout","Гостевое оформление","Enter contact and delivery details and try a demo payment.","Укажите контакты и адрес и попробуйте демо-оплату.","checkout"],["confirmation","Order confirmed","Подтверждение заказа","See your demo order reference and next step.","Посмотрите номер демо-заказа и следующий шаг.","confirmation"],["tracking","Track order","Отслеживание","Check the status of your demo order.","Проверьте статус демо-заказа.","tracking"],["delivery","Delivery","Доставка","Review the example shipping rates and lead times.","Посмотрите демонстрационные тарифы и сроки.","info"],["returns","Returns","Возвраты","Review example return eligibility and the return process.","Посмотрите пример условий и порядка возврата.","info"]],Nt={home:["Open Skin Finder","Открыть подбор"],finder:["Choose a need and see matches","Выбрать задачу и открыть результаты"],catalogue:["Filter or open a product","Отфильтровать или открыть товар"],directory:["Open a collection","Открыть подборку"],product:["Choose an in-stock size","Выбрать доступный объём"],brand:["Browse brand products","Посмотреть товары бренда"],ingredient:["Browse formulas","Посмотреть средства"],guide:["Open related products","Открыть связанные товары"],wishlist:["Open a saved product","Открыть сохранённый товар"],bag:["Review quantities and continue","Проверить количество и продолжить"],checkout:["Try demo payment","Попробовать демо-оплату"],confirmation:["Open tracking","Перейти к отслеживанию"],tracking:["Review order status","Проверить статус заказа"],info:["Review terms","Проверить условия"]};let Ce="UklGRgAAAABXRUJQVlA4IA==";qe("src/catalogue/legacy/sprint/art.js",()=>me(()=>import("./art-BZlM68pz.js"),__vite__mapDeps([8,1,2]),import.meta.url).then(e=>{Ce=Oe(Ce,e.art)}));function Me(e,r,o,m,b=u=>Object.entries(u).map(([x,t])=>x.replace(/[A-Z]/g,n=>"-"+n.toLowerCase())+":"+t).join(";")){const u={olive:[190,448,149,184],orange:[346,448,145,184],soap:[505,448,139,184],coffee:[655,448,145,184],pasta:[807,448,132,184],paper:[494,831,100,72]},x=[["Basket is empty.","Корзина пуста."],["Remove","Убрать"],["Add","Добавить"],["No products match your search.","По вашему запросу нет товаров."],["Demo order confirmed.","Демо-заказ оформлен."],["Last order loaded into the basket.","Последний заказ добавлен в корзину."]];return(t,n)=>{const f=t.props,a=String(n.locale||"").startsWith("ru"),d=(c,O)=>a?O:c,l=n.lead?n.lead("order-request"):null,E=l?x.map(([c,O])=>c==="Demo order confirmed."?["Order sent. We will confirm it by email. Delivery window:","Заказ отправлен, подтвердим его по электронной почте. Окно доставки:"]:[c,O]).concat([["The order was not sent. Your basket is still here — please try again.","Заказ не отправлен. Корзина сохранена — попробуйте ещё раз."]]):x,v=c=>new Intl.NumberFormat(a?"ru-RU":"en-US",{style:"currency",currency:"USD"}).format(c/100),g=e(n.h1Used?"h2":"h1",n.field(t,"heading"),n.text(t,"heading",f.heading));n.h1Used=!0;const B=f.image?.src?n.asset(f.image.src):"",p=(c,O,C,y,h)=>B?e("div",{class:"sprint-image",style:b({aspectRatio:`${C}/${y}`})},e("img",{src:B,alt:"",width:1536,height:1024,loading:h?"eager":"lazy",style:b({width:`${153600/C}%`,left:`${-100*c/C}%`,top:`${-100*O/y}%`})})):null,s=f.sprintPage||"",D=!["delivery","basket","buy-again"].includes(s),q=[["","Shop","Магазин"],["food","Groceries","Продукты"],["home","Household","Для дома"],["care","Care","Уход"],["delivery","Delivery","Доставка"],["basket","Basket","Корзина"],["buy-again","Buy again","Купить снова"]],$=n.site.collections.find(c=>c.id==="products")?.items||[],S=[["all","All products","Все товары"],["food","Food & groceries","Продукты"],["home","Household","Для дома"],["care","Personal care","Уход"]];return e("section",{class:"sprint","data-sprint":"","data-locale":a?"ru":"en","data-shop-id":n.site.id,"data-start-category":D&&s?s:"all","data-messages":JSON.stringify(E.map(([c,O])=>d(c,O))),"data-wb-section":n.editable?t.id:void 0},o?e("style",null,r(o)):null,e("header",{class:"sprint-bar"},e("a",{href:"#sprint-catalogue",class:"sprint-wordmark",...n.field(t,"eyebrow")},n.text(t,"eyebrow",f.eyebrow)),e("input",{type:"search","aria-label":d("Search products","Поиск товаров"),placeholder:d("Search products","Поиск товаров"),"data-search":""}),e("label",null,d("Delivery window","Окно доставки"),e("select",{"data-slot":""},...["18:00–20:00","20:00–22:00","10:00–12:00"].map((c,O)=>e("option",{value:String(O)},(O<2?d("Today","Сегодня"):d("Tomorrow","Завтра"))+" "+c))))),f.sprintRoutes?e("nav",{class:"sprint-pages","aria-label":d("Store pages","Страницы магазина")},...q.map(([c,O,C])=>e("a",{href:n.href("/"+c),"aria-current":s===c?"page":void 0},d(O,C)))):null,e("div",{class:"sprint-layout"},e("nav",{hidden:!D,"aria-label":d("Departments","Разделы")},...S.map(([c,O,C])=>e("button",{type:"button","data-category":c,"aria-pressed":String(c===(D&&s?s:"all"))},d(O,C)))),e("div",{class:"sprint-main",id:"sprint-catalogue"},e("div",{class:"sprint-banner"},g,!s||D?p(750,203,189,145,!0):null),D?e("h2",null,d("Essentials","Самое нужное")):null,e("p",n.field(t,"subheading"),n.text(t,"subheading",f.subheading)),e("div",{class:"sprint-grid",hidden:!D},...$.filter(c=>!c.draft).map(({id:c,slug:O,data:C})=>{const y=n.str(C.title),h=n.str(C.pack),L=Math.round(Number(C.price)*100),N=Math.floor(Number(C.stock)),z=Number.isSafeInteger(L)&&L>=0&&L<=1e8&&Number.isFinite(N)?Math.max(0,Math.min(99,N)):0,A=C.image?.src?e("img",{class:"sprint-product-image",src:n.asset(C.image.src),alt:n.str(C.image.alt),loading:"lazy"}):Object.hasOwn(u,O)?p(...u[O],!1):null;return e("article",{hidden:D&&!!s&&C.group!==s,"data-product":c,"data-group":C.group,"data-price":z?L:0,"data-limit":z,"data-name":y},A,e("h3",null,y),e("p",null,h),e("div",{class:"sprint-price"},e("strong",null,Number.isSafeInteger(L)&&L>=0?v(L):"—"),z?e("button",{type:"button","data-add":c,"aria-label":d("Add ","Добавить ")+y},"+"):e("span",null,d("Unavailable","Нет в наличии"))))})),e("p",{"data-no-results":"",hidden:!0},d("No products match your search.","По вашему запросу нет товаров.")),e("div",{class:"sprint-repeat",hidden:!D&&s!=="buy-again"},e("h2",null,d("Buy again","Купить снова")),e("p",{"data-repeat-description":""},l?d("Your last order from this browser will appear here.","Здесь появится ваш последний заказ из этого браузера."):d("Your latest demo order will appear here.","Здесь появится ваш последний демо-заказ.")),e("button",{type:"button","data-repeat":"",hidden:!0},d("Add last order","Добавить прошлый заказ")))),e("aside",{id:"sprint-basket","aria-labelledby":"sprint-basket-title",tabindex:"-1"},e("h2",{id:"sprint-basket-title"},d("Basket","Корзина")," (",e("span",{"data-count":""},"0"),")"),e("ul",{"data-lines":""}),e("p",{"data-empty":""},d("Basket is empty.","Корзина пуста.")),e("p",{class:"sprint-subtotal"},d("Subtotal","Подытог"),e("strong",{"data-total":""},v(0))),...l?[e("form",{class:"sprint-order","data-sprint-order":"",...l.attrs},...l.hidden,...[["name",d("Contact name","Контактное лицо"),"text",140,!0,"name"],["email",d("Email","Эл. почта"),"email",160,!0,"email"],["phone",d("Phone","Телефон"),"tel",40,!1,"tel"],["address",d("Delivery address","Адрес доставки"),"text",240,!0,"street-address"],["postcode",d("Postal code","Почтовый индекс"),"text",40,!1,"postal-code"]].map(([c,O,C,y,h,L])=>e("label",null,O,e("input",{type:C,name:c,maxlength:y,required:h,autocomplete:L}))),e("button",{type:"submit",disabled:!0,"data-checkout":""},d("Send order","Отправить заказ")),e("p",null,d("Payment is not taken online. We will confirm availability, delivery and payment by email.","Оплата на сайте не принимается. Наличие, доставку и оплату подтвердим по электронной почте.")))]:[e("button",{type:"button",disabled:!0,"data-checkout":""},d("Place demo order","Оформить демо-заказ")),e("p",null,d("Demonstration only. No payment or shipment.","Демонстрация. Без оплаты и отправки."))],e("p",{"data-status":"",role:"status",class:"sprint-status"}))),e("button",{type:"button",class:"sprint-mobile-basket","data-view-basket":""},d("View basket","Открыть корзину")," · ",e("span",{"data-mobile-total":""},v(0))),m?e("script",null,r(m)):null)}}Object.defineProperty(Me,"toString",{value:()=>`function renderSprint(h, raw, css, script,
  style = values => Object.entries(values).map(([key,value]) =>
    key.replace(/[A-Z]/g, letter => '-'+letter.toLowerCase()) + ':' + value).join(';')) {
  const crops = {
    olive:[190,448,149,184], orange:[346,448,145,184],
    soap:[505,448,139,184], coffee:[655,448,145,184],
    pasta:[807,448,132,184], paper:[494,831,100,72]
  };
  const messages = [
    ['Basket is empty.','Корзина пуста.'], ['Remove','Убрать'], ['Add','Добавить'],
    ['No products match your search.','По вашему запросу нет товаров.'],
    ['Demo order confirmed.','Демо-заказ оформлен.'],
    ['Last order loaded into the basket.','Последний заказ добавлен в корзину.']
  ];
  return (section, ctx) => {
    const p = section.props;
    const ru = String(ctx.locale || '').startsWith('ru');
    const t = (en, russian) => ru ? russian : en;
    // Lead contract v1: on an exported site the basket sends the order to /admin (no online payment).
    const lead = ctx.lead ? ctx.lead('order-request') : null;
    const said = lead ? messages.map(([en,russian]) => en === 'Demo order confirmed.' ?
      ['Order sent. We will confirm it by email. Delivery window:','Заказ отправлен, подтвердим его по электронной почте. Окно доставки:'] : [en,russian])
      .concat([['The order was not sent. Your basket is still here — please try again.','Заказ не отправлен. Корзина сохранена — попробуйте ещё раз.']]) : messages;
    const money = cents => new Intl.NumberFormat(ru ? 'ru-RU' : 'en-US',{style:'currency',currency:'USD'}).format(cents/100);
    const heading = h(ctx.h1Used ? 'h2' : 'h1',ctx.field(section,'heading'),ctx.text(section,'heading',p.heading));
    ctx.h1Used = true;
    const art = p.image?.src ? ctx.asset(p.image.src) : '';
    const photo = (x,y,w,height,priority) => art ? h('div',{class:'sprint-image',style:style({aspectRatio:\`\${w}/\${height}\`})},
      h('img',{src:art,alt:'',width:1536,height:1024,loading:priority?'eager':'lazy',
        style:style({width:\`\${153600/w}%\`,left:\`\${-100*x/w}%\`,top:\`\${-100*y/height}%\`})})) : null;
    const page=p.sprintPage||'';
    const catalogue=!['delivery','basket','buy-again'].includes(page);
    const links=[['','Shop','Магазин'],['food','Groceries','Продукты'],['home','Household','Для дома'],
      ['care','Care','Уход'],['delivery','Delivery','Доставка'],['basket','Basket','Корзина'],['buy-again','Buy again','Купить снова']];
    const products = ctx.site.collections.find(group => group.id === 'products')?.items || [];
    const groups = [['all','All products','Все товары'],['food','Food & groceries','Продукты'],['home','Household','Для дома'],['care','Personal care','Уход']];
    return h('section',{class:'sprint','data-sprint':'','data-locale':ru?'ru':'en',
      'data-shop-id':ctx.site.id,'data-start-category':catalogue&&page?page:'all','data-messages':JSON.stringify(said.map(([en,russian])=>t(en,russian))),
      'data-wb-section':ctx.editable?section.id:undefined},
      css ? h('style',null,raw(css)) : null,
      h('header',{class:'sprint-bar'},
        h('a',{href:'#sprint-catalogue',class:'sprint-wordmark',...ctx.field(section,'eyebrow')},ctx.text(section,'eyebrow',p.eyebrow)),
        h('input',{type:'search','aria-label':t('Search products','Поиск товаров'),placeholder:t('Search products','Поиск товаров'),'data-search':''}),
        h('label',null,t('Delivery window','Окно доставки'),
          h('select',{'data-slot':''},...['18:00–20:00','20:00–22:00','10:00–12:00'].map((time,i)=>
            h('option',{value:String(i)},(i<2?t('Today','Сегодня'):t('Tomorrow','Завтра'))+' '+time))))),
      p.sprintRoutes?h('nav',{class:'sprint-pages','aria-label':t('Store pages','Страницы магазина')},
        ...links.map(([slug,en,ru])=>h('a',{href:ctx.href('/'+slug),'aria-current':page===slug?'page':undefined},t(en,ru)))):null,
      h('div',{class:'sprint-layout'},
        h('nav',{hidden:!catalogue,'aria-label':t('Departments','Разделы')},...groups.map(([id,en,russian])=>
          h('button',{type:'button','data-category':id,'aria-pressed':String(id===(catalogue&&page?page:'all'))},t(en,russian)))),
        h('div',{class:'sprint-main',id:'sprint-catalogue'},
          h('div',{class:'sprint-banner'},heading,(!page||catalogue)?photo(750,203,189,145,true):null),
          catalogue?h('h2',null,t('Essentials','Самое нужное')):null,
          h('p',ctx.field(section,'subheading'),ctx.text(section,'subheading',p.subheading)),
          h('div',{class:'sprint-grid',hidden:!catalogue},...products.filter(item => !item.draft).map(({id,slug,data}) => {
            const name = ctx.str(data.title);
            const pack = ctx.str(data.pack);
            const price = Math.round(Number(data.price) * 100);
            const stock = Math.floor(Number(data.stock));
            const limit = Number.isSafeInteger(price) && price >= 0 && price <= 100000000 &&
              Number.isFinite(stock) ? Math.max(0,Math.min(99,stock)) : 0;
            const image = data.image?.src ? h('img',{
              class:'sprint-product-image',src:ctx.asset(data.image.src),alt:ctx.str(data.image.alt),loading:'lazy'
            }) : Object.hasOwn(crops,slug) ? photo(...crops[slug],false) : null;
            return h('article',{hidden:catalogue&&Boolean(page)&&data.group!==page,'data-product':id,'data-group':data.group,'data-price':limit?price:0,
              'data-limit':limit,'data-name':name},
              image,h('h3',null,name),h('p',null,pack),
              h('div',{class:'sprint-price'},h('strong',null,Number.isSafeInteger(price)&&price>=0?money(price):'—'),
                limit ? h('button',{type:'button','data-add':id,'aria-label':t('Add ','Добавить ')+name},'+') :
                  h('span',null,t('Unavailable','Нет в наличии'))));
          })),
          h('p',{'data-no-results':'',hidden:true},t('No products match your search.','По вашему запросу нет товаров.')),
          h('div',{class:'sprint-repeat',hidden:!catalogue&&page!=='buy-again'},h('h2',null,t('Buy again','Купить снова')),
            h('p',{'data-repeat-description':''},lead?t('Your last order from this browser will appear here.','Здесь появится ваш последний заказ из этого браузера.'):t('Your latest demo order will appear here.','Здесь появится ваш последний демо-заказ.')),
            h('button',{type:'button','data-repeat':'',hidden:true},t('Add last order','Добавить прошлый заказ')))),
        h('aside',{id:'sprint-basket','aria-labelledby':'sprint-basket-title',tabindex:'-1'},
          h('h2',{id:'sprint-basket-title'},t('Basket','Корзина'),' (',h('span',{'data-count':''},'0'),')'),
          h('ul',{'data-lines':''}),h('p',{'data-empty':''},t('Basket is empty.','Корзина пуста.')),
          h('p',{class:'sprint-subtotal'},t('Subtotal','Подытог'),h('strong',{'data-total':''},money(0))),
          ...(lead ? [h('form',{class:'sprint-order','data-sprint-order':'',...lead.attrs},...lead.hidden,
            ...[['name',t('Contact name','Контактное лицо'),'text',140,true,'name'],['email',t('Email','Эл. почта'),'email',160,true,'email'],
              ['phone',t('Phone','Телефон'),'tel',40,false,'tel'],['address',t('Delivery address','Адрес доставки'),'text',240,true,'street-address'],
              ['postcode',t('Postal code','Почтовый индекс'),'text',40,false,'postal-code']].map(([name,label,type,max,required,auto]) =>
              h('label',null,label,h('input',{type,name,maxlength:max,required,autocomplete:auto}))),
            h('button',{type:'submit',disabled:true,'data-checkout':''},t('Send order','Отправить заказ')),
            h('p',null,t('Payment is not taken online. We will confirm availability, delivery and payment by email.','Оплата на сайте не принимается. Наличие, доставку и оплату подтвердим по электронной почте.')))] : [
          h('button',{type:'button',disabled:true,'data-checkout':''},t('Place demo order','Оформить демо-заказ')),
          h('p',null,t('Demonstration only. No payment or shipment.', 'Демонстрация. Без оплаты и отправки.'))]),
          h('p',{'data-status':'',role:'status',class:'sprint-status'}))),
      h('button',{type:'button',class:'sprint-mobile-basket','data-view-basket':''},t('View basket','Открыть корзину'),' · ',h('span',{'data-mobile-total':''},money(0))),
      script ? h('script',null,raw(script)) : null);
  };
}`,configurable:!0});const ct=`
.sprint-outer-header{display:none!important}
.sprint{--blue:#1616d8;--line:#d4d6df;color:#11121a;background:#fff;padding:clamp(12px,2.4vw,32px);font-family:system-ui,sans-serif}
.sprint *{box-sizing:border-box}
.sprint [hidden]{display:none!important}
.sprint :is(input,select,button){font:inherit;max-width:100%}
.sprint button{cursor:pointer;border:1px solid var(--line);background:#fff;color:#11121a;min-height:44px;padding:7px 12px}
.sprint button:disabled{opacity:.55;cursor:default}
.sprint :focus-visible{outline:3px solid #4f4fff;outline-offset:2px}
.sprint-bar,.sprint-layout{display:grid;gap:clamp(12px,2vw,24px)}
.sprint-bar{grid-template-columns:auto minmax(0,1fr) auto;align-items:center;border-bottom:1px solid var(--line);padding-bottom:12px}
.sprint-pages{display:flex;flex-wrap:wrap;gap:6px 14px;padding:9px 0;font-size:.88rem}
.sprint-pages a{color:#1616b8;text-underline-offset:3px;padding:4px 0}
.sprint-pages a[aria-current=page]{font-weight:750}
.sprint-wordmark{font-size:clamp(26px,4vw,42px);font-weight:950;letter-spacing:-.07em;color:var(--blue);text-decoration:none}
.sprint-bar input,.sprint-bar select{border:1px solid #858796;background:#fff;color:#11121a;border-radius:0;padding:8px;min-height:44px}
.sprint-bar label{display:grid;font-size:.8rem}
.sprint-layout{grid-template-columns:minmax(115px,1fr) minmax(0,5fr) minmax(180px,1.45fr);padding-top:16px}
.sprint-layout nav{display:grid;align-content:start;gap:3px}
.sprint-layout nav button{text-align:left}
.sprint-layout nav button[aria-pressed=true],.sprint [data-checkout],.sprint .sprint-mobile-basket{background:var(--blue);color:#fff;border-color:var(--blue)}
.sprint-banner{display:grid;grid-template-columns:minmax(0,2fr) minmax(85px,1fr);align-items:center;overflow:hidden;background:var(--blue);color:#fff}
.sprint-banner :is(h1,h2){margin:0;padding:16px;color:#fff;font-size:clamp(25px,4vw,56px);line-height:1.05}
.sprint-image{position:relative;overflow:hidden;background:#f5f5f6}
.sprint-image img{position:absolute;display:block;max-width:none!important;height:auto!important;margin:0;border:0;border-radius:0}
.sprint h2{margin:12px 0 5px;font-size:clamp(20px,2vw,28px)}
.sprint p{margin:4px 0 10px}
.sprint-grid{display:grid;gap:8px;grid-template-columns:repeat(auto-fit,minmax(min(120px,100%),1fr))}
.sprint-grid article{display:flex;flex-direction:column;min-width:0;border:1px solid var(--line);padding:8px}
.sprint-product-image{width:100%;aspect-ratio:4/5;object-fit:contain;background:#f5f5f6}
.sprint-grid h3{font-size:.95rem;line-height:1.25;margin:7px 0 2px;overflow-wrap:anywhere}
.sprint-grid article p{font-size:.82rem;color:#444752}
.sprint-price,.sprint-subtotal{display:flex;align-items:center;justify-content:space-between;gap:4px}
.sprint-price{margin-top:auto;flex-wrap:wrap}
.sprint-price button{min-width:44px;background:#b83405;border-color:#b83405;color:#fff;font-weight:800}
.sprint aside{border:1px solid var(--line);padding:12px;align-self:start}
.sprint aside ul{padding:0;list-style:none;margin:0}
.sprint aside li{border-bottom:1px solid var(--line);padding:8px 0}
.sprint aside li div{display:flex;align-items:center;gap:8px}
.sprint aside li button{min-width:44px}
.sprint [data-checkout]{width:100%}
.sprint-order{display:grid;gap:8px;margin:8px 0}
.sprint-order label{display:grid;gap:4px;min-width:0}
.sprint-order input{border:1px solid #858796;background:#fff;color:#11121a;border-radius:0;padding:8px;min-height:44px;min-width:0;width:100%;box-sizing:border-box}
.sprint-repeat{border-top:1px solid var(--line);margin-top:16px;padding-top:4px}
.sprint .sprint-mobile-basket{display:none}
.sprint [data-status]:empty{margin:0}
@media(max-width:950px){
 .sprint-layout{grid-template-columns:minmax(0,1fr) minmax(180px,1fr)}
 .sprint-layout nav{grid-column:1/-1;display:flex;overflow:auto}
 .sprint-layout nav button{flex:none}
}
@media(max-width:640px){
 .sprint{padding-bottom:12px}
 .sprint-layout{grid-template-columns:minmax(0,1fr)}
 .sprint-bar{grid-template-columns:minmax(0,1fr) auto}
 .sprint-bar input{grid-area:2/1/3/-1;width:100%}
 .sprint-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
 .sprint .sprint-mobile-basket{display:block;position:sticky;bottom:max(8px,env(safe-area-inset-bottom));width:100%;margin-top:12px;z-index:1}
}
`;function We(){for(const e of document.querySelectorAll("[data-sprint]:not([data-ready])")){let y=function(A){const k=Object.create(null);for(const[R,T]of Object.entries(A??{}))C(R)>0&&Number.isInteger(T)&&T>0&&(k[R]=Math.min(T,C(R)));return k},h=function(){if(S.slot=u.value,e.hasAttribute("data-export-state")){e.dispatchEvent(new CustomEvent("sprint-state",{detail:JSON.stringify(S)}));return}try{localStorage.setItem(O,JSON.stringify(S))}catch{}},L=function(){const A=b.value.trim().toLocaleLowerCase();let k=0;for(const T of r)T.hidden=$!=="all"&&T.dataset.group!==$||!T.dataset.name.toLocaleLowerCase().includes(A),T.hidden||k++;const R=e.querySelector("[data-no-results]");R.hidden=k>0||e.querySelector(".sprint-grid").hidden,R.textContent=v},N=function(A,k,R){const T=document.createElement("button");return T.type="button",T.dataset.change=A,T.dataset.delta=k,T.textContent=k>0?"+":"−",T.setAttribute("aria-label",R+" "+o.get(A).dataset.name),T.disabled=k>0&&S.items[A]>=C(A),T},z=function(){const A=document.activeElement,k=x.contains(A)&&A.dataset.change,R=k&&A.dataset.delta;let T=0,G=0;const K=Object.entries(S.items).map(([I,F])=>{const _=o.get(I),V=Number(_.dataset.price)*F;T+=V,G+=F;const Y=document.createElement("li"),Q=document.createElement("strong");Q.textContent=_.dataset.name;const re=document.createElement("div"),ie=document.createElement("span");ie.textContent=F,re.append(N(I,-1,l),ie,N(I,1,E));const M=document.createElement("span");return M.textContent=q(V),Y.append(Q,re,M),Y});x.replaceChildren(...K);for(const I of["[data-total]","[data-mobile-total]"])e.querySelector(I).textContent=q(T);e.querySelector("[data-count]").textContent=G,e.querySelector("[data-empty]").hidden=G>0,e.querySelector("[data-empty]").textContent=d,n.disabled=G===0||D,f.hidden=!Object.keys(S.last).length,e.querySelector("[data-repeat-description]").hidden=!f.hidden;for(const I of r){const F=I.querySelector("[data-add]");F&&(F.disabled=S.items[I.dataset.product]>=C(I.dataset.product))}if(k){const I=[...x.querySelectorAll("[data-change]:enabled")];(I.find(F=>F.dataset.change===k&&F.dataset.delta===R)||I.find(F=>F.dataset.change===k)||I[0]||t).focus({preventScroll:!0})}};e.dataset.ready="true";const r=[...e.querySelectorAll("[data-product]")],o=new Map(r.map(A=>[A.dataset.product,A])),m=[...e.querySelectorAll("[data-category]")],b=e.querySelector("[data-search]"),u=e.querySelector("[data-slot]"),x=e.querySelector("[data-lines]"),t=e.querySelector("aside"),n=e.querySelector("[data-checkout]"),f=e.querySelector("[data-repeat]"),a=e.querySelector("[data-status]"),[d,l,E,v,g,B,p]=JSON.parse(e.dataset.messages),s=n.form&&n.form.hasAttribute("data-lead")?n.form:null;let D=!1;const q=A=>new Intl.NumberFormat(e.dataset.locale==="ru"?"ru-RU":"en-US",{style:"currency",currency:"USD"}).format(A/100);let $=e.dataset.startCategory||"all",S={items:Object.create(null),last:{},slot:"0"};const c="sprint-shop-v1:"+location.pathname,O=e.dataset.shopId?"sprint-shop-v2:"+e.dataset.shopId:c,C=A=>Number(o.get(A)?.dataset.limit||0);try{const A=JSON.parse(e.dataset.exportState??(localStorage.getItem(O)||localStorage.getItem(c)));A&&typeof A=="object"&&(S={items:y(A.items),last:y(A.last),slot:A.slot})}catch{}[...u.options].some(A=>A.value===S.slot)&&(u.value=S.slot),e.addEventListener("click",A=>{const k=A.target.closest("button");if(!k||!e.contains(k))return;const{category:R,add:T,change:G,delta:K}=k.dataset;if(R){$=R;for(const F of m)F.setAttribute("aria-pressed",String(F===k));L();return}if(k.hasAttribute("data-view-basket")){t.focus();return}const I=T||G;if(o.has(I)){const F=Math.min(C(I),(S.items[I]||0)+(T?1:Number(K)));F>0?S.items[I]=F:delete S.items[I],a.textContent=""}else if(k===n&&Object.keys(S.items).length){if(s)return;S.last={...S.items},S.items=Object.create(null),a.textContent=g+" "+u.selectedOptions[0].textContent,a.tabIndex=-1,a.focus({preventScroll:!0})}else if(k===f){for(const[F,_]of Object.entries(S.last))S.items[F]=Math.min(C(F),(S.items[F]||0)+_);a.textContent=B}else return;h(),z()}),s&&s.addEventListener("submit",A=>{if(A.preventDefault(),D||!Object.keys(S.items).length||typeof window.siteLead!="function")return;const k=I=>s.elements[I]?s.elements[I].value.trim():"",R={...S.items};let T=0;const G=Object.entries(R).map(([I,F])=>{const _=o.get(I),V=Number(_.dataset.price)*F;return T+=V,_.dataset.name+" × "+F+" · "+q(V)}),K=u.selectedOptions[0].textContent;D=!0,a.textContent="",z(),window.siteLead(s,{name:k("name"),email:k("email"),phone:k("phone"),address:k("address"),postcode:k("postcode"),order:G.concat(u.closest("label").firstChild.textContent+": "+K).join(`
`),total:q(T),_raw:JSON.stringify({items:R,slot:u.value,currency:"USD"})}).then(()=>{S.last=R,S.items=Object.create(null),a.textContent=g+" "+K,h()},()=>{a.textContent=p}).then(()=>{D=!1,z(),a.tabIndex=-1,a.focus({preventScroll:!0})})}),b.addEventListener("input",L),u.addEventListener("change",h),z()}}Object.defineProperty(We,"toString",{value:()=>`function runSprint() {
  for (const root of document.querySelectorAll('[data-sprint]:not([data-ready])')) {
    root.dataset.ready = 'true';
    const products = [...root.querySelectorAll('[data-product]')];
    const byId = new Map(products.map(product => [product.dataset.product, product]));
    const categories = [...root.querySelectorAll('[data-category]')];
    const search = root.querySelector('[data-search]');
    const slot = root.querySelector('[data-slot]');
    const basket = root.querySelector('[data-lines]');
    const basketSection = root.querySelector('aside');
    const checkout = root.querySelector('[data-checkout]');
    const repeat = root.querySelector('[data-repeat]');
    const status = root.querySelector('[data-status]');
    const [empty, remove, add, noResults, confirmed, repeated, failed] = JSON.parse(root.dataset.messages);
    // Exported site: the basket form sends the order (lead contract v1); the preview keeps the demo order.
    const orderForm = checkout.form && checkout.form.hasAttribute('data-lead') ? checkout.form : null;
    let sending = false;
    const money = cents => new Intl.NumberFormat(root.dataset.locale === 'ru' ? 'ru-RU' : 'en-US',{
      style:'currency',currency:'USD'
    }).format(cents/100);
    let category = root.dataset.startCategory || 'all';
    let order = {items:Object.create(null),last:{},slot:'0'};
    const legacyKey = 'sprint-shop-v1:' + location.pathname;
    const key = root.dataset.shopId ? 'sprint-shop-v2:' + root.dataset.shopId : legacyKey;
    const limit = id => Number(byId.get(id)?.dataset.limit || 0);
    function sanitize(items) {
      const result = Object.create(null);
      for (const [id,quantity] of Object.entries(items ?? {})) {
        if (limit(id) > 0 && Number.isInteger(quantity) && quantity > 0) {
          result[id] = Math.min(quantity,limit(id));
        }
      }
      return result;
    }
    try {
      const saved = JSON.parse(root.dataset.exportState ?? (localStorage.getItem(key) || localStorage.getItem(legacyKey)));
      if (saved && typeof saved === 'object') {
        order = {items:sanitize(saved.items),last:sanitize(saved.last),slot:saved.slot};
      }
    } catch {
      // The preview can have an opaque origin. Shopping still works in this document.
    }
    if ([...slot.options].some(option => option.value === order.slot)) slot.value = order.slot;

    function save() {
      order.slot = slot.value;
      if (root.hasAttribute('data-export-state')) {
        root.dispatchEvent(new CustomEvent('sprint-state',{detail:JSON.stringify(order)}));
        return;
      }
      try {
        localStorage.setItem(key, JSON.stringify(order));
      } catch {
        // The live basket remains available when browser storage is restricted.
      }
    }

    function filter() {
      const term = search.value.trim().toLocaleLowerCase();
      let matches = 0;
      for (const product of products) {
        product.hidden = (category !== 'all' && product.dataset.group !== category) ||
          !product.dataset.name.toLocaleLowerCase().includes(term);
        if (!product.hidden) matches++;
      }
      const message = root.querySelector('[data-no-results]');
      message.hidden = matches > 0 || root.querySelector('.sprint-grid').hidden;
      message.textContent = noResults;
    }

    function control(id, delta, label) {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.change = id;
      button.dataset.delta = delta;
      button.textContent = delta > 0 ? '+' : '−';
      button.setAttribute('aria-label', label + ' ' + byId.get(id).dataset.name);
      button.disabled = delta > 0 && order.items[id] >= limit(id);
      return button;
    }

    function renderBasket() {
      const active = document.activeElement;
      const focusItem = basket.contains(active) && active.dataset.change;
      const focusDelta = focusItem && active.dataset.delta;
      let total = 0;
      let count = 0;
      const rows = Object.entries(order.items).map(([id,quantity]) => {
        const product = byId.get(id);
        const price = Number(product.dataset.price) * quantity;
        total += price;
        count += quantity;
        const row = document.createElement('li');
        const name = document.createElement('strong');
        name.textContent = product.dataset.name;
        const controls = document.createElement('div');
        const qty = document.createElement('span');
        qty.textContent = quantity;
        controls.append(control(id,-1,remove),qty,control(id,1,add));
        const lineTotal = document.createElement('span');
        lineTotal.textContent = money(price);
        row.append(name,controls,lineTotal);
        return row;
      });
      basket.replaceChildren(...rows);
      for (const selector of ['[data-total]','[data-mobile-total]']) root.querySelector(selector).textContent = money(total);
      root.querySelector('[data-count]').textContent = count;
      root.querySelector('[data-empty]').hidden = count > 0;
      root.querySelector('[data-empty]').textContent = empty;
      checkout.disabled = count === 0 || sending;
      repeat.hidden = !Object.keys(order.last).length;
      root.querySelector('[data-repeat-description]').hidden = !repeat.hidden;
      for (const product of products) {
        const addButton = product.querySelector('[data-add]');
        if (addButton) addButton.disabled = order.items[product.dataset.product] >= limit(product.dataset.product);
      }
      if (focusItem) {
        const controls = [...basket.querySelectorAll('[data-change]:enabled')];
        (controls.find(button => button.dataset.change === focusItem && button.dataset.delta === focusDelta) ||
          controls.find(button => button.dataset.change === focusItem) ||
          controls[0] || basketSection).focus({preventScroll:true});
      }
    }

    root.addEventListener('click',event => {
      const button = event.target.closest('button');
      if (!button || !root.contains(button)) return;
      const {category:nextCategory, add:addId, change, delta} = button.dataset;
      if (nextCategory) {
        category = nextCategory;
        for (const option of categories) option.setAttribute('aria-pressed',String(option === button));
        filter();
        return;
      }
      if (button.hasAttribute('data-view-basket')) {
        basketSection.focus();
        return;
      }
      const id = addId || change;
      if (byId.has(id)) {
        const quantity = Math.min(limit(id),(order.items[id] || 0) + (addId ? 1 : Number(delta)));
        if (quantity > 0) order.items[id] = quantity;
        else delete order.items[id];
        status.textContent = '';
      } else if (button === checkout && Object.keys(order.items).length) {
        if (orderForm) return;
        order.last = {...order.items};
        order.items = Object.create(null);
        status.textContent = confirmed + ' ' + slot.selectedOptions[0].textContent;
        status.tabIndex = -1;
        status.focus({preventScroll:true});
      } else if (button === repeat) {
        for (const [item,quantity] of Object.entries(order.last)) {
          order.items[item] = Math.min(limit(item),(order.items[item] || 0) + quantity);
        }
        status.textContent = repeated;
      } else return;
      save();
      renderBasket();
    });
    if (orderForm) orderForm.addEventListener('submit',event => {
      event.preventDefault();
      if (sending || !Object.keys(order.items).length || typeof window.siteLead !== 'function') return;
      const value = name => orderForm.elements[name] ? orderForm.elements[name].value.trim() : '';
      const items = {...order.items};
      let total = 0;
      const lines = Object.entries(items).map(([id,quantity]) => {
        const product = byId.get(id);
        const price = Number(product.dataset.price) * quantity;
        total += price;
        return product.dataset.name + ' × ' + quantity + ' · ' + money(price);
      });
      const when = slot.selectedOptions[0].textContent;
      sending = true;
      status.textContent = '';
      renderBasket();
      window.siteLead(orderForm,{name:value('name'),email:value('email'),phone:value('phone'),address:value('address'),postcode:value('postcode'),
        order:lines.concat(slot.closest('label').firstChild.textContent + ': ' + when).join('\\n'),total:money(total),
        _raw:JSON.stringify({items,slot:slot.value,currency:'USD'})}).then(() => {
        order.last = items;
        order.items = Object.create(null);
        status.textContent = confirmed + ' ' + when;
        save();
      },() => {
        status.textContent = failed;
      }).then(() => {
        sending = false;
        renderBasket();
        status.tabIndex = -1;
        status.focus({preventScroll:true});
      });
    });
    search.addEventListener('input',filter);
    slot.addEventListener('change',save);
    renderBasket();
  }
}`,configurable:!0});const lt=[["olive","food","Extra Virgin Olive Oil","Оливковое масло","500 ml","500 мл",9.9],["orange","food","Blood Oranges","Красные апельсины","1 kg","1 кг",4.9],["soap","care","Hand Soap","Мыло для рук","500 ml","500 мл",6.5],["coffee","food","Coffee Beans","Кофе в зёрнах","500 g","500 г",12.9],["pasta","food","Fusilli","Паста фузилли","500 g","500 г",2.9],["paper","home","Toilet Paper","Туалетная бумага","12 rolls","12 рул.",8.5]],dt=[["","The daily shop.","Покупки на каждый день.","Food, home and personal care in one basket.","Продукты, товары для дома и уход в одной корзине."],["food","Food & groceries","Продукты","Stock up on everyday groceries.","Выберите продукты на каждый день."],["home","Household","Для дома","Browse household essentials.","Выберите повседневные товары для дома."],["care","Personal care","Уход","Browse personal care essentials.","Выберите товары для ухода."],["delivery","Delivery","Доставка","Choose an available delivery window at the top of the shop.","Выберите удобное окно доставки в верхней части магазина."],["basket","Basket","Корзина","Review quantities and send your order.","Проверьте количество товаров и отправьте заказ."],["buy-again","Buy again","Купить снова","Add the items from your most recent order.","Добавьте товары из последнего заказа."]],ut="(() => {const run = ("+We.toString()+');if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run,{once:true});else run();})();';function zt(e){const{b5:r,bx:o,S:m,bn:b,bX:u,cd:x,bL:t,bJ:n,lead:f}=e;if(r.some(v=>v.id==="sprint"))return;const a=b.hero,d=Me(u,x,ct,f.withClient(ut));b.hero=(v,g)=>v.variant==="sprint"?d(v,g):a(v,g),m.hero.variants.push("sprint");const l={id:"sprint",category:"ecommerce",lead:{formId:f.orderFormId},name:{en:"SPRINT",ru:"SPRINT"},description:{en:"Daily essentials shop with quick add, a delivery window and repeat orders.",ru:"Магазин повседневных товаров с быстрым заказом, окном доставки и повтором покупок."},build(v){const g=t(B=>({...pt(B),forms:[f.orderForm(B,{address:!0,phone:!0})]}),v);return g.assets.push({path:"/assets/sprint-art.webp",mime:"image/webp",data:Ce}),n(g)}},E=r.findIndex(v=>v.category===l.category);r.splice(E===-1?r.length:E,0,l),o.unshift(l)}function pt(e){return{id:"sprint",name:"SPRINT",preset:"paper",adminPreset:"catalog",org:{email:"",phone:""},themePatch:{colors:{background:"#ffffff",surface:"#ffffff",text:"#11121a",primary:"#1616d8",muted:"#444752",secondary:"#f3f4f7",accent:"#e94506"},fonts:{heading:"system-sans",body:"system-sans"},container:1440},collections:[{id:"products",kind:"generic",label:e("Products","Товары"),fields:[{key:"title",label:e("Name","Название"),type:"text",localized:!0,required:!0},{key:"pack",label:e("Pack size","Фасовка"),type:"text",localized:!0},{key:"group",label:e("Category: food, home or care","Категория: food, home или care"),type:"text"},{key:"price",label:e("Price in USD","Цена в USD"),type:"number"},{key:"stock",label:e("Stock","Остаток"),type:"number"},{key:"image",label:e("Product photo","Фотография товара"),type:"image"}],items:lt.map(([r,o,m,b,u,x,t])=>({id:r,slug:r,draft:!1,data:{title:e(m,b),pack:e(u,x),group:o,price:t,stock:24}}))}],nav:[],header:{variant:"default",attrs:{className:"sprint-outer-header",data:{}},props:{}},footer:{variant:"minimal",props:{text:e("SPRINT")}},pages:dt.map(([r,o,m,b,u])=>({slug:r,title:[o,m],description:[b,u],sections:[["hero",{variant:"sprint",props:{sprintPage:r,sprintRoutes:!0,heading:e(o,m),subheading:e(b,u),eyebrow:e("SPRINT","SPRINT"),image:{src:"/assets/sprint-art.webp",alt:e("SPRINT product photography","Фотографии товаров SPRINT"),width:1536,height:1024}}}]]}))}}const ft=[["phones","Phones","Смартфоны"],["cases","Cases","Чехлы"],["charging","Charging","Зарядки"],["audio","Audio","Аудио"],["new-in","New In","Новинки"]],jt=[{id:"object",title:"OBJECT",summary:"Smartphones and everyday mobile essentials."}],mt=[{id:"o3",title:"O3 Smartphone",category:"phones",price:949,photo:"phone",summary:"A 6.7-inch smartphone with additional storage.",detail:"OLED display; USB-C; 5G; Bluetooth 5.3.",fit:"Wall charger sold separately.",variants:"Silver|512 GB|3;Silver|1 TB|1",spec:"6.7 in|OLED|5200 mAh|512 GB / 1 TB|30 W",compat:""},{id:"o1",title:"O1 Smartphone",category:"phones",price:799,photo:"phone",summary:"A 6.7-inch smartphone in a silver finish.",detail:"OLED display; USB-C PD up to 27 W; 5G; Bluetooth 5.3.",fit:"Box includes a USB-C cable. Wall charger sold separately.",variants:"Silver|256 GB|4;Silver|512 GB|0;Graphite|256 GB|2",spec:"6.7 in|OLED|5000 mAh|256 / 512 GB|27 W",compat:""},{id:"o2",title:"O2 Smartphone",category:"phones",price:599,photo:"mini",summary:"A lightweight 6.6-inch smartphone.",detail:"OLED display; USB-C PD up to 20 W; 5G; Bluetooth 5.3.",fit:"Box includes a USB-C cable. Wall charger sold separately.",variants:"Lilac|128 GB|5;Lilac|256 GB|3",spec:"6.6 in|OLED|4600 mAh|128 / 256 GB|20 W",compat:""},{id:"clear-case",title:"Magnetic Clear Case",category:"cases",price:39,photo:"case",summary:"Transparent magnetic case for O1.",detail:"Clear TPU shell; raised camera lip; magnetic accessory ring.",fit:"Fits O1 only. Verify the exact model before buying.",variants:"Clear|-|5",compat:"o1|yes|Designed for the O1 camera and button positions.;o2|no|The camera opening does not match O2."},{id:"silicone-case",title:"Silicone Case",category:"cases",price:29,photo:"silicone",summary:"Soft-touch lilac case for O2.",detail:"Silicone exterior; microfiber lining; raised edges.",fit:"Fits O2 only.",variants:"Lilac|-|6",compat:"o2|yes|Designed for O2.;o1|no|The case dimensions do not match O1."},{id:"charger",title:"Fast Charger 30W",category:"charging",price:49,photo:"charger",summary:"A compact 30 W USB-C PD wall charger.",detail:"USB-C output; USB Power Delivery; 30 W maximum; US plug.",fit:"Cable sold separately. Phone determines the actual charging power.",variants:"White|-|8",compat:"o1|limited|O1 charges at up to 27 W.;o2|limited|O2 charges at up to 20 W."},{id:"cable",title:"USB-C Cable",category:"charging",price:19,photo:"cable",summary:"A durable 1.5 m USB-C cable.",detail:"USB-C to USB-C; 60 W maximum; USB 2.0 data.",fit:"Requires USB-C at both ends.",variants:"White|-|10",compat:"o1|yes|O1 uses USB-C.;o2|yes|O2 uses USB-C."},{id:"buds",title:"Wireless Earbuds",category:"audio",price:99,photo:"buds",summary:"Compact Bluetooth earbuds with a USB-C charging case.",detail:"Bluetooth; AAC and SBC; USB-C charging case.",fit:"Pair in the Bluetooth settings. App support varies by device.",variants:"White|-|3",compat:"o1|yes|Bluetooth audio supported.;o2|yes|Bluetooth audio supported."}].map(e=>({...e,brand:"object",details:e.detail})),gt=[{id:"seasonal",title:"The Mobile Collection",summary:"Silver finishes, clear cases and everyday mobile essentials.",products:"o1,clear-case,charger,buds"},{id:"shop-the-look",title:"Complete Your Setup",summary:"Build and price a mobile setup around your selected device.",products:"clear-case,silicone-case,charger,cable,buds"}],Mt=[["","Objects in Pockets","Shop the mobile collection.","home"],...ft.map(([e,r])=>[e,r,"Discover "+r.toLowerCase()+" for OBJECT MOBILE.","catalog"]),...mt.map(e=>["product-"+e.id,e.title,e.summary,"product",e.id]),...gt.map(e=>[e.id,e.title,e.summary,e.id,e.id]),["compare","Compare smartphones","Compare up to three specifications side by side.","compare"],["compatibility","Find compatible accessories","Find protection, charging and audio for your exact phone.","compatibility"],["accessories-o1","O1 compatible accessories","Shop cases, charging and audio for O1 Smartphone.","compatibility","o1"],["accessories-o2","O2 compatible accessories","Find protection and charging for O2 Smartphone.","compatibility","o2"],["search","Search","Find smartphones and accessories by name or reference.","search"],["wishlist","Saved items","Revisit your saved smartphones and accessories.","wishlist"],["bag","Shopping bag","Review product configurations, availability and totals.","bag"],["checkout","Guest checkout","Enter your shipping details and send the order.","checkout"],["confirmation","Order confirmation","Review your order.","confirmation"],["tracking","Track your order","Check current example delivery status.","tracking"],["account","Orders & account","Orders sent from this browser.","account"],["delivery","Delivery","Read sample shipping rates and delivery estimates.","delivery"],["returns","Returns","See sample returns eligibility and instructions.","returns"],["warranty","Warranty","Review the example warranty terms for devices and accessories.","warranty"]],Pe={Phones:"Смартфоны",Cases:"Чехлы",Charging:"Зарядки",Audio:"Аудио","New In":"Новинки","Discover phones for OBJECT MOBILE.":"Смартфоны OBJECT MOBILE.","Discover cases for OBJECT MOBILE.":"Чехлы OBJECT MOBILE.","Discover charging for OBJECT MOBILE.":"Зарядные устройства OBJECT MOBILE.","Discover audio for OBJECT MOBILE.":"Аудиоаксессуары OBJECT MOBILE.","Discover new in for OBJECT MOBILE.":"Новинки OBJECT MOBILE.","Smartphones and everyday mobile essentials.":"Смартфоны и мобильные аксессуары на каждый день.","O3 Smartphone":"Смартфон O3","O1 Smartphone":"Смартфон O1","O2 Smartphone":"Смартфон O2","Magnetic Clear Case":"Прозрачный магнитный чехол","Silicone Case":"Силиконовый чехол","Fast Charger 30W":"Быстрое зарядное устройство 30 Вт","USB-C Cable":"Кабель USB-C","Wireless Earbuds":"Беспроводные наушники","A 6.7-inch smartphone with additional storage.":"Смартфон с экраном 6,7 дюйма и увеличенной памятью.","A 6.7-inch smartphone in a silver finish.":"Смартфон с экраном 6,7 дюйма в серебристом корпусе.","A lightweight 6.6-inch smartphone.":"Лёгкий смартфон с экраном 6,6 дюйма.","Transparent magnetic case for O1.":"Прозрачный магнитный чехол для O1.","Soft-touch lilac case for O2.":"Сиреневый чехол с покрытием soft-touch для O2.","A compact 30 W USB-C PD wall charger.":"Компактное сетевое зарядное устройство USB-C PD на 30 Вт.","A durable 1.5 m USB-C cable.":"Прочный кабель USB-C длиной 1,5 м.","Compact Bluetooth earbuds with a USB-C charging case.":"Компактные Bluetooth-наушники с зарядным кейсом USB-C.","OLED display; USB-C; 5G; Bluetooth 5.3.":"OLED-дисплей; USB-C; 5G; Bluetooth 5.3.","OLED display; USB-C PD up to 27 W; 5G; Bluetooth 5.3.":"OLED-дисплей; USB-C PD до 27 Вт; 5G; Bluetooth 5.3.","OLED display; USB-C PD up to 20 W; 5G; Bluetooth 5.3.":"OLED-дисплей; USB-C PD до 20 Вт; 5G; Bluetooth 5.3.","Clear TPU shell; raised camera lip; magnetic accessory ring.":"Прозрачный корпус из TPU; бортик вокруг камеры; магнитное кольцо для аксессуаров.","Silicone exterior; microfiber lining; raised edges.":"Силиконовое покрытие; подкладка из микрофибры; приподнятые края.","USB-C output; USB Power Delivery; 30 W maximum; US plug.":"Выход USB-C; USB Power Delivery; максимум 30 Вт; американская вилка.","USB-C to USB-C; 60 W maximum; USB 2.0 data.":"USB-C — USB-C; максимум 60 Вт; передача данных USB 2.0.","Bluetooth; AAC and SBC; USB-C charging case.":"Bluetooth; AAC и SBC; зарядный кейс USB-C.","Wall charger sold separately.":"Сетевое зарядное устройство продаётся отдельно.","Box includes a USB-C cable. Wall charger sold separately.":"В комплекте кабель USB-C. Сетевое зарядное устройство продаётся отдельно.","Fits O1 only. Verify the exact model before buying.":"Подходит только для O1. Перед покупкой проверьте модель.","Fits O2 only.":"Подходит только для O2.","Cable sold separately. Phone determines the actual charging power.":"Кабель продаётся отдельно. Фактическую мощность зарядки определяет телефон.","Requires USB-C at both ends.":"Нужен разъём USB-C с обеих сторон.","Pair in the Bluetooth settings. App support varies by device.":"Подключите в настройках Bluetooth. Поддержка приложения зависит от устройства.","Designed for the O1 camera and button positions.":"Сделан под расположение камеры и кнопок O1.","The camera opening does not match O2.":"Вырез под камеру не подходит для O2.","Designed for O2.":"Сделан для O2.","The case dimensions do not match O1.":"Размеры чехла не подходят для O1.","O1 charges at up to 27 W.":"O1 заряжается мощностью до 27 Вт.","O2 charges at up to 20 W.":"O2 заряжается мощностью до 20 Вт.","O1 uses USB-C.":"У O1 разъём USB-C.","O2 uses USB-C.":"У O2 разъём USB-C.","Bluetooth audio supported.":"Поддерживается звук по Bluetooth.","The Mobile Collection":"Мобильная коллекция","Silver finishes, clear cases and everyday mobile essentials.":"Серебристые корпуса, прозрачные чехлы и мобильные аксессуары на каждый день.","Complete Your Setup":"Соберите комплект","Build and price a mobile setup around your selected device.":"Соберите комплект для своего устройства и узнайте его цену.","Objects in Pockets":"Вещи для кармана","Shop the mobile collection.":"Мобильная коллекция.","Compare smartphones":"Сравнение смартфонов","Compare up to three specifications side by side.":"Сравните характеристики до трёх моделей рядом.","Find compatible accessories":"Подбор совместимых аксессуаров","Find protection, charging and audio for your exact phone.":"Защита, зарядка и звук для вашей модели телефона.","O1 compatible accessories":"Аксессуары для O1","Shop cases, charging and audio for O1 Smartphone.":"Чехлы, зарядки и аудио для смартфона O1.","O2 compatible accessories":"Аксессуары для O2","Find protection and charging for O2 Smartphone.":"Защита и зарядка для смартфона O2.",Search:"Поиск","Find smartphones and accessories by name or reference.":"Ищите смартфоны и аксессуары по названию или артикулу.","Saved items":"Избранное","Revisit your saved smartphones and accessories.":"Сохранённые смартфоны и аксессуары.","Shopping bag":"Корзина","Review product configurations, availability and totals.":"Проверьте конфигурации, наличие и сумму заказа.","Guest checkout":"Оформление без регистрации","Enter your shipping details and send the order.":"Введите данные доставки и отправьте заказ.","Order confirmation":"Подтверждение заказа","Review your order.":"Детали вашего заказа.","Track your order":"Отследить заказ","Check current example delivery status.":"Текущий примерный статус доставки.","Orders & account":"Заказы и аккаунт","Orders sent from this browser.":"Заказы, отправленные из этого браузера.",Delivery:"Доставка","Read sample shipping rates and delivery estimates.":"Примерные тарифы и сроки доставки.",Returns:"Возврат","See sample returns eligibility and instructions.":"Пример правил и порядка возврата.",Warranty:"Гарантия","Review the example warranty terms for devices and accessories.":"Пример гарантийных условий для устройств и аксессуаров.","Silver O1 Smartphone":"Серебристый смартфон O1","Clear magnetic case":"Прозрачный магнитный чехол","OBJECT MOBILE products":"Товары OBJECT MOBILE","OBJECT MOBILE brands":"Бренды OBJECT MOBILE","OBJECT MOBILE collections":"Подборки OBJECT MOBILE","Product name":"Название товара","Product introduction":"Описание товара","Brand slug":"Slug бренда","Category (phones, cases, charging, audio)":"Категория (phones, cases, charging, audio)","Price in USD":"Цена в долларах","Product photo":"Фото товара","Optional gallery photo":"Дополнительное фото","Material or dimensions":"Материал или размеры","Fit and measurements":"Совместимость и комплектация","Display|Panel|Battery|Storage|Charging":"Экран|Матрица|Аккумулятор|Память|Зарядка","Model slug|yes, limited or no|Reason":"Slug модели|yes, limited или no|Причина","Colour|Memory|Stock; use - for accessories":"Цвет|Память|Остаток; «-» для аксессуаров","Release status (upcoming, live, sold-out)":"Статус релиза (upcoming, live, sold-out)","Release time in ISO-8601":"Время релиза в ISO-8601","Brand name":"Название бренда","Brand description":"Описание бренда","Collection title":"Название подборки","Collection description":"Описание подборки","Comma-separated product slugs":"Slug товаров через запятую"},Wt={Silver:"Серебристый",Graphite:"Графитовый",Lilac:"Сиреневый",Clear:"Прозрачный",White:"Белый"},Gt=e=>String(e).replace(/(\d)\.(\d)/g,"$1,$2").replace(/ in\b/g," дюйма").replace(/ mAh\b/g," мА·ч").replace(/ GB\b/g," ГБ").replace(/ TB\b/g," ТБ").replace(/ W\b/g," Вт"),Vt=e=>Object.hasOwn(Pe,e)?Pe[e]:e,ht=[["new-in","New In","Новинки"],["clothing","Clothing","Одежда"],["footwear","Footwear","Обувь"],["accessories","Accessories","Аксессуары"],["brands","Brands","Бренды"],["releases","Releases","Релизы"]],bt=[{id:"common-track",title:"Common Track",summary:"City sportswear with easy layers and practical details."},{id:"mile-studio",title:"Mile Studio",summary:"Retro running silhouettes built for everyday outfits."},{id:"carry-system",title:"Carry System",summary:"Compact sports accessories for city movement."}],Ue=[{id:"mesh-runner",title:"Mesh Runner 02",brand:"mile-studio",category:"footwear",price:145,photo:"runner",summary:"An off-white mesh runner for everyday wear.",details:"Mesh upper · rubber outsole · removable insole",fit:"EU 42 sample foot length 265 mm. Measure both feet.",variants:"Chalk|40|4;Chalk|41|3;Chalk|42|0;Chalk|43|2;Chalk|44|2",release:"live"},{id:"retro-runner",title:"Suede Track Runner",brand:"mile-studio",category:"footwear",price:95,photo:"retro",summary:"A burgundy suede sneaker with a low-profile sole.",details:"Suede upper · rubber outsole · low profile",fit:"EU 42 sample foot length 265 mm.",variants:"Burgundy|40|1;Burgundy|41|3;Burgundy|42|5;Burgundy|43|2",release:""},{id:"track-jacket",title:"Taped Track Jacket",brand:"common-track",category:"clothing",price:110,photo:"jacket",summary:"A forest-green track top with contrast tape.",details:"Double-knit jersey · full zip · zipped pockets",fit:"Brand size M: chest 108 cm, back length 67 cm, sleeve 64 cm.",variants:"Forest|S|2;Forest|M|4;Forest|L|1;Forest|XL|0",release:""},{id:"running-shorts",title:"Transit Running Shorts",brand:"common-track",category:"clothing",price:75,photo:"shorts",summary:"Lightweight running shorts for warmer training sessions.",details:"Quick-drying woven fabric · drawcord waist",fit:"Brand size M: waist 76–84 cm, inseam 13 cm.",variants:"Stone|S|3;Stone|M|3;Stone|L|4",release:""},{id:"sense-cap",title:"Vent Cap",brand:"carry-system",category:"accessories",price:40,photo:"cap",summary:"A pale running cap with ventilated side panels.",details:"Adjustable strap · head circumference 54–61 cm",fit:"One adjustable size.",variants:"Cloud|-|4",release:"upcoming",releaseDate:"2027-01-22T09:00:00Z"},{id:"crossbody",title:"Transit Crossbody",brand:"carry-system",category:"accessories",price:65,photo:"bag",summary:"A compact black everyday sports bag.",details:"25 × 16 × 8 cm · 3 L · adjustable shoulder strap",fit:"Fits phone, keys and a slim wallet.",variants:"Black|-|5",release:""},{id:"archive-runner",title:"Archive Track Runner",brand:"mile-studio",category:"footwear",price:115,photo:"retro",summary:"An archive edition of the suede track silhouette.",details:"Suede upper · rubber outsole",fit:"EU 42 sample foot length 265 mm.",variants:"Wine|41|0;Wine|42|0;Wine|43|0",release:"sold-out",releaseDate:"2026-11-28T09:00:00Z"}],yt=[{id:"seasonal",title:"A New Season in Motion",summary:"Retro runners, track layers and practical carry for a city in motion.",products:"retro-runner,track-jacket,crossbody"},{id:"shop-the-look",title:"Shop the Look",summary:"Build a city sportswear outfit and choose each variant separately.",products:"retro-runner,track-jacket,crossbody"}],_t=[["","A New Season in Motion","Sport and everyday style, from retro trainers and track layers to practical carry.","home"],...ht.map(([e,r],o)=>[e,r,["Browse the latest arrivals in sportswear, footwear and everyday carry.","Find track jackets, lightweight layers and running shorts by brand and size.","Shop retro trainers and athletic shoes by EU size and availability.","Discover caps, crossbody bags and everyday carry accessories.","Explore the independent sportswear, footwear and accessory labels in our catalogue.","See forthcoming, available and archived FIELD STANDARD releases."][o],o<4?"catalog":e]),...bt.map(e=>["brand-"+e.id,e.title,e.summary,"brand",e.id]),...Ue.map(e=>["product-"+e.id,e.title,e.summary,"product",e.id]),...Ue.filter(e=>e.release).map(e=>["launch-"+e.id,e.title+" release",e.summary+" See the release status and sizes.","launch",e.id]),["search","Search","Find products by name, brand or product reference.","search"],["new-and-noteworthy","New & Noteworthy","Discover this week’s new sportswear and footwear picks.","catalog"],...yt.map(e=>[e.id,e.id==="seasonal"?"Seasonal collection: "+e.title:e.title,e.summary,e.id,e.id]),["wishlist","Saved items","Keep your favourite products together.","wishlist"],["bag","Shopping bag","Review selected sizes, availability and order totals.","bag"],["checkout","Guest checkout","Check your delivery details and send the order.","checkout"],["confirmation","Order confirmation","Your order and its items.","confirmation"],["tracking","Track your order","See the status of your order.","tracking"],["account","Orders & account","Review orders placed in this browser session.","account"],["delivery","Delivery","Read the example shipping rates and fulfilment information.","delivery"],["returns","Returns","Read example returns instructions and item eligibility.","returns"],["size-guide","Size & fit","Learn how to measure footwear and apparel for this example range.","size-guide"]],se={"New In":"Новинки",Clothing:"Одежда",Footwear:"Обувь",Accessories:"Аксессуары",Brands:"Бренды",Releases:"Релизы","City sportswear with easy layers and practical details.":"Городская спортивная одежда: лёгкие слои и практичные детали.","Retro running silhouettes built for everyday outfits.":"Беговые ретро-силуэты для повседневных образов.","Compact sports accessories for city movement.":"Компактные спортивные аксессуары для жизни в городе.","Mesh Runner 02":"Кроссовки Mesh Runner 02","Suede Track Runner":"Замшевые кроссовки Track Runner","Taped Track Jacket":"Олимпийка с лампасами","Transit Running Shorts":"Беговые шорты Transit","Vent Cap":"Кепка Vent","Transit Crossbody":"Сумка через плечо Transit","Archive Track Runner":"Кроссовки Archive Track Runner","An off-white mesh runner for everyday wear.":"Беговые кроссовки из сетки цвета слоновой кости на каждый день.","A burgundy suede sneaker with a low-profile sole.":"Бордовые замшевые кеды на низкой подошве.","A forest-green track top with contrast tape.":"Олимпийка цвета хвои с контрастными лампасами.","Lightweight running shorts for warmer training sessions.":"Лёгкие беговые шорты для тренировок в тёплую погоду.","A pale running cap with ventilated side panels.":"Светлая беговая кепка с вентилируемыми боковыми вставками.","A compact black everyday sports bag.":"Компактная чёрная спортивная сумка на каждый день.","An archive edition of the suede track silhouette.":"Архивное издание замшевой модели Track.","Mesh upper · rubber outsole · removable insole":"Верх из сетки · резиновая подошва · съёмная стелька","Suede upper · rubber outsole · low profile":"Замшевый верх · резиновая подошва · низкий профиль","Double-knit jersey · full zip · zipped pockets":"Плотный двойной трикотаж · молния во всю длину · карманы на молнии","Quick-drying woven fabric · drawcord waist":"Быстросохнущая ткань · пояс на кулиске","Adjustable strap · head circumference 54–61 cm":"Регулируемый ремешок · обхват головы 54–61 см","25 × 16 × 8 cm · 3 L · adjustable shoulder strap":"25 × 16 × 8 см · 3 л · регулируемый плечевой ремень","Suede upper · rubber outsole":"Замшевый верх · резиновая подошва","EU 42 sample foot length 265 mm. Measure both feet.":"EU 42 — пример: длина стопы 265 мм. Измерьте обе стопы.","EU 42 sample foot length 265 mm.":"EU 42 — пример: длина стопы 265 мм.","Brand size M: chest 108 cm, back length 67 cm, sleeve 64 cm.":"Размер бренда M: обхват груди 108 см, длина по спинке 67 см, рукав 64 см.","Brand size M: waist 76–84 cm, inseam 13 cm.":"Размер бренда M: талия 76–84 см, длина по внутреннему шву 13 см.","One adjustable size.":"Один регулируемый размер.","Fits phone, keys and a slim wallet.":"Вмещает телефон, ключи и тонкий кошелёк.","A New Season in Motion":"Новый сезон в движении","Retro runners, track layers and practical carry for a city in motion.":"Ретро-кроссовки, спортивные слои и практичные сумки для города в движении.","Shop the Look":"Собрать образ","Build a city sportswear outfit and choose each variant separately.":"Соберите городской спортивный образ и выберите вариант каждой вещи отдельно.","Sport and everyday style, from retro trainers and track layers to practical carry.":"Спорт и повседневный стиль: ретро-кроссовки, спортивные слои и практичные сумки.","Browse the latest arrivals in sportswear, footwear and everyday carry.":"Новые поступления спортивной одежды, обуви и повседневных сумок.","Find track jackets, lightweight layers and running shorts by brand and size.":"Олимпийки, лёгкие слои и беговые шорты — с выбором по бренду и размеру.","Shop retro trainers and athletic shoes by EU size and availability.":"Ретро-кроссовки и спортивная обувь с выбором по размеру EU и наличию.","Discover caps, crossbody bags and everyday carry accessories.":"Кепки, сумки через плечо и аксессуары на каждый день.","Explore the independent sportswear, footwear and accessory labels in our catalogue.":"Независимые марки спортивной одежды, обуви и аксессуаров в нашем каталоге.","See forthcoming, available and archived FIELD STANDARD releases.":"Будущие, доступные и архивные релизы FIELD STANDARD."," release":" — релиз"," See the release status and sizes.":" Статус релиза и доступные размеры.",Search:"Поиск","Find products by name, brand or product reference.":"Ищите товары по названию, бренду или артикулу.","New & Noteworthy":"Новое и заметное","Discover this week’s new sportswear and footwear picks.":"Новинки недели: спортивная одежда и обувь.","Seasonal collection: ":"Сезонная коллекция: ","Saved items":"Избранное","Keep your favourite products together.":"Все понравившиеся товары в одном месте.","Shopping bag":"Корзина","Review selected sizes, availability and order totals.":"Проверьте размеры, наличие и сумму заказа.","Guest checkout":"Оформление без регистрации","Check your delivery details and send the order.":"Проверьте данные доставки и отправьте заказ.","Order confirmation":"Подтверждение заказа","Your order and its items.":"Ваш заказ и его состав.","Track your order":"Отследить заказ","See the status of your order.":"Статус вашего заказа.","Orders & account":"Заказы и аккаунт","Review orders placed in this browser session.":"Заказы, оформленные в этой сессии браузера.",Delivery:"Доставка","Read the example shipping rates and fulfilment information.":"Примерные тарифы и условия доставки.",Returns:"Возврат","Read example returns instructions and item eligibility.":"Пример правил возврата и требований к товарам.","Size & fit":"Размеры и посадка","Learn how to measure footwear and apparel for this example range.":"Как подобрать размер обуви и одежды из ассортимента этого примера.","Track jacket from the seasonal collection":"Олимпийка из сезонной коллекции","Off-white mesh runner":"Кроссовки из сетки цвета слоновой кости","FIELD STANDARD products":"Товары FIELD STANDARD","FIELD STANDARD brands":"Бренды FIELD STANDARD","FIELD STANDARD collections":"Подборки FIELD STANDARD","Product name":"Название товара","Product introduction":"Описание товара","Brand slug":"Slug бренда","Category (clothing, footwear, accessories)":"Категория (clothing, footwear, accessories)","Price in GBP":"Цена в фунтах","Product photo":"Фото товара","Optional gallery photo":"Дополнительное фото","Material or dimensions":"Материал или размеры","Fit and measurements":"Посадка и мерки","Colour|Size|Stock; use - for one size":"Цвет|Размер|Остаток; «-» — один размер","Release status (upcoming, live, sold-out)":"Статус релиза (upcoming, live, sold-out)","Release time in ISO-8601":"Время релиза в ISO-8601","Brand name":"Название бренда","Brand description":"Описание бренда","Collection title":"Название подборки","Collection description":"Описание подборки","Comma-separated product slugs":"Slug товаров через запятую"},Jt={Chalk:"Меловой",Burgundy:"Бордовый",Forest:"Хвойный",Stone:"Каменный",Cloud:"Облачный",Black:"Чёрный",Wine:"Винный"},be=e=>{if(Object.hasOwn(se,e))return se[e];const r=/^(.*) release$/.exec(e);if(r)return be(r[1])+se[" release"];const o=/^(.*) See the release status and sizes\.$/.exec(e);if(o)return be(o[1])+se[" See the release status and sizes."];const m=/^Seasonal collection: (.*)$/.exec(e);return m?se["Seasonal collection: "]+be(m[1]):e};function Ge(e,r,o,m,b){return(u,x)=>{const t=u.props.forgePage||"",n=(y,h)=>String(x.locale||"").startsWith("ru")?h:y,f=x.lead?x.lead("quote-request"):null,a=(y,h,L,N)=>f?n(L,N):n(y,h),d=(y,h,...L)=>e(y,{class:h},...L),l=(y,h,L,N={})=>e("a",{href:x.href("/"+y),class:L,...N},h),E=(y,h,L={})=>e("button",{type:"button",class:"ff-btn","data-ff-action":y,...L},h),v=(y,...h)=>d("section","ff-panel",e("h2",null,y),...h),g=(...y)=>d("div","ff-grid",...y),B=(y,h,L={})=>e("label",null,h,e("input",{name:y,required:!0,...L})),p=(y,h)=>B(y,h,{type:"number",min:"0.01",step:"any"}),s=[["pallet",n("Palletizing","Палетирование"),n("Build stable pallet loads for dispatch.","Формирует устойчивые паллеты для отгрузки.")],["depallet",n("Depalletizing","Депалетирование"),n("Feed cartons from inbound pallets.","Подаёт короба с входящих паллет на линию.")],["pack",n("Case packing","Упаковка в короба"),n("Load products into shipping cases.","Укладывает продукцию в транспортные короба.")]],D=s.find(([y])=>t===y),q=(y=n("Configure","Подобрать"),h="")=>l("configure",y,"ff-btn",h?{"data-ff-family":h}:{}),$=e("svg",{viewBox:"0 0 640 310",role:"img","aria-label":a("Demonstration floor plan with conveyor, robot and pallet zone","Демонстрационная схема цеха: конвейер, робот и зона паллет","Example floor plan with conveyor, robot and pallet zone","Пример схемы цеха: конвейер, робот и зона паллет")},e("rect",{x:45,y:54,width:550,height:210,fill:"#111b2b",stroke:"#a5bad1","stroke-dasharray":"8 5"}),e("rect",{x:63,y:139,width:165,height:45,fill:"#193e9c",stroke:"#bac8df"}),e("circle",{cx:306,cy:157,r:56,fill:"#c54b00",stroke:"#ffb27a"}),e("rect",{x:417,y:114,width:136,height:86,fill:"#193e9c",stroke:"#bac8df"}),...[[65,129,n("INFEED","ПОДАЧА")],[285,163,n("ROBOT","РОБОТ")],[420,103,n("PALLET ZONE","ЗОНА ПАЛЛЕТ")],[45,293,a("DEMO · NOT TO SCALE","ДЕМО · НЕ В МАСШТАБЕ","ILLUSTRATIVE · NOT TO SCALE","ИЛЛЮСТРАЦИЯ · НЕ В МАСШТАБЕ")]].map(([y,h,L])=>e("text",{x:y,y:h,fill:"#fff","font-size":16},L))),S=e("p",{"data-ff-status":"",role:"status"}),c={"":()=>g(v(n("Systems","Системы"),e("p",null,n("Choose a family for your end-of-line operation.","Выберите тип оборудования для конца линии.")),l("systems",n("Browse systems","Смотреть системы"),"ff-btn")),v(n("Start with your line","Начните с вашей линии"),e("p",null,n("Enter the product, target rate and floor space to get a preliminary specification.","Укажите продукт, целевую производительность и площадь, чтобы получить предварительную спецификацию.")),q(n("Configure your cell","Подобрать ячейку"))),v(n("Project planning","Планирование проекта"),l("layout",n("Layout drawing","Схема размещения")),l("requirements",n("Requirements checklist","Чек-лист требований")))),systems:()=>g(...s.map(([y,h,L])=>v(h,e("img",{src:b,alt:n("Illustrative robotic handling cell","Иллюстрация роботизированной ячейки"),loading:"lazy"}),e("p",null,L),l(y,n("View system","Подробнее о системе"),"ff-btn")))),configure:()=>e("form",{"data-ff-config":"",class:"ff-panel"},g(e("label",null,n("Equipment family","Тип оборудования"),e("select",{name:"family",required:!0},e("option",{value:""},n("Select family","Выберите тип")),...s.map(([y,h])=>e("option",{value:y},h)))),p("rate",n("Throughput · cases/min","Производительность · коробов/мин")),p("length",n("Load length · mm","Длина груза · мм")),p("width",n("Load width · mm","Ширина груза · мм")),p("height",n("Load height · mm","Высота груза · мм")),p("weight",n("Load weight · kg","Масса груза · кг")),p("palletLength",n("Pallet length · mm","Длина паллеты · мм")),p("palletWidth",n("Pallet width · mm","Ширина паллеты · мм")),p("floorLength",n("Available floor length · m","Доступная длина площадки · м")),p("floorWidth",n("Available floor width · m","Доступная ширина площадки · м"))),e("div",{hidden:!0,"data-ff-conflict":"",class:"ff-alert",role:"alert"},e("h2",null,n("Configuration incompatible","Конфигурация не подходит")),e("ul",{"data-ff-reasons":""}),l("request-quote",n("Ask an engineer","Спросить инженера"),"ff-btn",{"data-ff-consult":""})),e("button",{class:"ff-btn",type:"submit"},n("Check configuration","Проверить конфигурацию")),l("specification",n("View result","Смотреть результат"),"ff-receipt-link",{"data-ff-result":"",hidden:!0})),specification:()=>v(n("Preliminary specification","Предварительная спецификация"),e("pre",{"data-ff-spec":""}),e("p",null,a("Demonstration only. Confirm layout, safety clearance and performance with an engineer.","Только для демонстрации. Размещение, зоны безопасности и производительность подтверждает инженер.","Preliminary. Layout, safety clearance and performance are confirmed by an engineer.","Предварительно. Размещение, зоны безопасности и производительность подтверждает инженер.")),l("configure",n("Edit inputs","Изменить параметры")),l("layout",n("View drawing","Смотреть схему")),l("requirements",n("Check requirements","Проверить требования")),E("spec",n("Save specification","Сохранить спецификацию")),l("request-quote",n("Request quote","Запросить предложение"),"ff-btn",{"data-ff-quote":""})),layout:()=>v(n("Illustrative cell plan","Схема ячейки (пример)"),$,e("p",null,n("The diagram shows relative equipment positions. Access and safety distances require site validation.","Схема показывает взаимное расположение оборудования. Проходы и безопасные расстояния проверяются на объекте.")),E("layout",a("Download demonstration drawing","Скачать демонстрационную схему","Download reference drawing","Скачать справочную схему")),l("specification",n("Back to specification","К спецификации"))),requirements:()=>v(n("Integration checklist","Чек-лист интеграции"),...[n("Floor and anchoring","Пол и анкерное крепление"),n("Load samples and SKU list","Образцы грузов и список SKU"),n("Power and compressed air","Электропитание и сжатый воздух"),n("Conveyor and controls handoff","Стыковка с конвейером и системой управления"),n("Operator access and guarding","Доступ оператора и ограждения"),n("Service clearance","Зоны для обслуживания")].map((y,h)=>e("label",{class:"ff-check"},e("input",{type:"checkbox","data-ff-check":String(h)}),y)),E("requirements",n("Save checklist","Сохранить чек-лист")),l("specification",n("Back to specification","К спецификации"))),resources:()=>g(v(n("Planning","Планирование"),l("layout",a("Demonstration drawing","Демонстрационная схема","Layout drawing","Схема размещения")),l("requirements",n("Integration checklist","Чек-лист интеграции"))),v(n("Application guides","Отраслевые решения"),l("food-beverage",n("Food & beverage","Пищевая промышленность и напитки")),l("high-mix-palletizing",n("High-mix palletizing","Палетирование при частой смене SKU")),l("food-plant-case",n("Food plant application case","Кейс пищевого производства")),l("distribution-case",n("Distribution center case","Кейс распределительного центра")))),service:()=>g(...[[n("Installation","Монтаж"),"Installation"],[n("Commissioning","Пусконаладка"),"Commissioning"],[n("Operator training","Обучение операторов"),"Operator training"],[n("Preventive maintenance","Плановое обслуживание"),"Preventive maintenance"]].map(([y,h])=>v(y,e("p",null,n("Include your system and site requirements in a service enquiry.","Укажите в заявке систему и требования площадки.")),l("request-quote",n("Request service","Заказать сервис"),"ff-btn",{"data-ff-service":n(h,y)})))),"food-beverage":()=>g(v(n("Food & beverage applications","Решения для пищевой промышленности и напитков"),e("p",null,n("Plan case packing and palletizing around cleaning procedures, line integration and mixed SKUs.","Планируйте упаковку и палетирование с учётом санитарной обработки, интеграции с линией и смешанного ассортимента.")),l("food-plant-case",n("View food plant case","Кейс пищевого производства")),q(n("Configure for this industry","Подобрать для отрасли"))),v(n("Site readiness","Готовность площадки"),l("requirements",n("Review integration requirements","Требования к интеграции")))),"high-mix-palletizing":()=>g(v(n("High-mix palletizing","Палетирование при частой смене SKU"),e("p",null,n("Validate carton sizes, SKU changeovers, pallet patterns and peak case rate before selecting a cell.","Перед выбором ячейки проверьте размеры коробов, переналадки между SKU, схемы укладки и пиковую производительность.")),l("pallet",n("View palletizing system","Система палетирования")),q(n("Configure palletizing","Подобрать палетайзер"),"pallet")),v(n("Layout options","Варианты размещения"),l("layout",n("View illustrative cell plan","Схема ячейки (пример)")))),"food-plant-case":()=>g(v(a("Demonstration · packaged food plant","Демонстрация · производство упакованных продуктов","Example · packaged food plant","Пример · производство упакованных продуктов"),e("p",null,n("Infeed → carton inspection → robotic stacking → outbound pallets. Check space for changeovers and cleaning.","Подача → контроль коробов → роботизированная укладка → отгрузочные паллеты. Предусмотрите место для переналадки и санитарной обработки.")),l("food-beverage",n("Food & beverage automation","Автоматизация пищевых производств")),q(n("Configure a similar line","Подобрать похожую линию"),"pallet")),v(n("Related production task","Связанная задача"),l("high-mix-palletizing",n("High-mix palletizing","Палетирование при частой смене SKU")))),"distribution-case":()=>g(v(a("Demonstration · distribution center","Демонстрация · распределительный центр","Example · distribution center","Пример · распределительный центр"),e("p",null,n("Inbound mixed cartons are separated by size before pallet building. Review product weight, changeover time and outbound pallet patterns.","Входящие короба разного формата сортируются по размеру перед формированием паллет. Проверьте массу товара, время переналадки и схемы отгрузочных паллет.")),l("high-mix-palletizing",n("High-mix palletizing","Палетирование при частой смене SKU")),q(n("Configure a distribution line","Подобрать линию для РЦ"),"pallet")),v(n("Integration planning","Планирование интеграции"),l("requirements",n("Review requirements","Проверить требования")))),"request-quote":()=>g(v(n("Attached project","Приложенный проект"),e("pre",{"data-ff-spec":""}),l("configure",n("Review or change parameters","Проверить или изменить параметры"))),v(n("Project contact","Контакт по проекту"),e("form",{"data-ff-request":"",method:"post",...f?f.attrs:{}},...f?f.hidden:[],B("company",n("Company","Компания"),{autocomplete:"organization"}),B("contact",n("Contact name","Контактное лицо"),{autocomplete:"name"}),B("email",n("Work email","Рабочий e-mail"),{type:"email",autocomplete:"email"}),e("label",null,n("Project notes","Комментарий к проекту"),e("textarea",{name:"notes",maxlength:2e3})),f?null:e("label",{class:"ff-check"},e("input",{name:"simulateFailure",type:"checkbox"}),n("Simulate a failed submission","Смоделировать ошибку отправки")),e("p",null,f?n("We reply by email. The attached parameters help our engineers prepare a preliminary offer.","Ответим по электронной почте. Приложенные параметры помогут инженерам подготовить предварительное предложение."):n("Demo submission uses a local receipt. No enquiry is sent to a supplier.","Демо-заявка сохраняется только в браузере. Поставщику ничего не отправляется.")),e("div",{"data-ff-error":"",class:"ff-alert",hidden:!0,role:"alert"},f?n("The request was not sent. Your draft and attachment are still here — please try again.","Заявка не отправлена. Черновик и вложение сохранены — попробуйте ещё раз."):n("Request could not be submitted. Your draft and attachment are still here. Clear the simulation checkbox and retry.","Не удалось отправить заявку. Черновик и вложение сохранены. Снимите отметку моделирования ошибки и повторите.")),e("button",{type:"submit",class:"ff-btn"},f?n("Send request","Отправить заявку"):n("Submit demo request","Отправить демо-заявку")),E("draft",n("Save draft","Сохранить черновик")),e("button",{type:"button",class:"ff-btn","data-ff-enquiry":""},n("Switch to engineering enquiry","Перейти к инженерному запросу"))))),confirmation:()=>v(a("Demo request status","Статус демо-заявки","Request status","Статус заявки"),e("pre",{"data-ff-receipt":""}),l("specification",n("View specification","Смотреть спецификацию")),l("request-quote",n("Back to request","Вернуться к заявке")))},O=x.h1Used?"h2":"h1";x.h1Used=!0;const C=D?g(v(n("System application","Применение системы"),e("p",null,D[2]),q(n("Configure this system","Подобрать эту систему"),D[0])),v(n("Inputs and constraints","Исходные данные и ограничения"),e("p",null,n("Check carton dimensions, load mass, rate, pallet size and floor clearance.","Проверьте размеры коробов, массу груза, производительность, размер паллеты и свободную площадь.")),l("layout",n("View layout","Смотреть схему")),l("requirements",n("View checklist","Смотреть чек-лист")))):(c[t]||c[""])();return e("section",{class:"forgefield","data-forgefield":"","data-ff-page":t,"data-ff-live":f?"":void 0,"data-wb-section":x.editable?u.id:void 0},o?e("style",null,r(o)):null,d("header","ff-header",l("","◢ FORGEFIELD","ff-brand"),e("nav",{"aria-label":n("Forgefield navigation","Навигация Forgefield")},...[["systems","Systems","Системы"],["configure","Configure","Подбор"],["resources","Resources","Материалы"],["service","Service","Сервис"]].map(([y,h,L])=>l(y,n(h,L),null,{"aria-current":y===t?"page":void 0}))),l("request-quote",n("Request quote","Запросить предложение"),"ff-btn")),d("div","ff-hero",b?e("img",{src:b,alt:a("Demonstration robotic palletizing cell in a production facility","Демонстрационная роботизированная ячейка палетирования в цеху","Robotic palletizing cell in a production facility","Роботизированная ячейка палетирования в цеху")}):null,d("div","ff-heading",d("p","ff-kicker",a("INDUSTRIAL AUTOMATION / DEMONSTRATION","ПРОМЫШЛЕННАЯ АВТОМАТИЗАЦИЯ / ДЕМОНСТРАЦИЯ","INDUSTRIAL AUTOMATION","ПРОМЫШЛЕННАЯ АВТОМАТИЗАЦИЯ")),e(O,x.field(u,"heading"),x.text(u,"heading",u.props.heading)),e("p",x.field(u,"subheading"),x.text(u,"subheading",u.props.subheading)))),d("div","ff-content",C,S,l("confirmation",a("View demo receipt","Смотреть демо-квитанцию","View request status","Смотреть статус заявки"),"ff-receipt-link",{"data-ff-confirm":"",hidden:!0})),d("footer","ff-footer",l("food-beverage",n("Industries","Отрасли")),l("high-mix-palletizing",n("Production tasks","Производственные задачи")),l("food-plant-case",n("Application case","Кейс внедрения")),l("resources",n("Resources","Материалы"))),m?e("script",null,r(m)):null)}}Object.defineProperty(Ge,"toString",{value:()=>`function createForgefieldRenderer(h, raw, css, script, photo) {
  return (section, ctx) => {
    const slug = section.props.forgePage || '';
    const t = (en, ru) => String(ctx.locale || '').startsWith('ru') ? ru : en;
    // Lead contract v1: on an exported site the quote request goes to /admin; demo wording gives way to neutral text.
    const lead = ctx.lead ? ctx.lead('quote-request') : null;
    const T = (en, ru, enLive, ruLive) => lead ? t(enLive, ruLive) : t(en, ru);
    const el = (tag, cls, ...children) => h(tag, {class:cls}, ...children);
    const link = (path, label, cls, attrs={}) => h('a', {href:ctx.href('/'+path),class:cls,...attrs}, label);
    const button = (action, label, attrs={}) => h('button', {type:'button',class:'ff-btn','data-ff-action':action,...attrs}, label);
    const panel = (title, ...body) => el('section','ff-panel',h('h2',null,title),...body);
    const row = (...items) => el('div','ff-grid',...items);
    const input = (name,label,extra={}) => h('label',null,label,h('input',{name,required:true,...extra}));
    const number = (name,label) => input(name,label,{type:'number',min:'0.01',step:'any'});
    const families=[['pallet',t('Palletizing','Палетирование'),t('Build stable pallet loads for dispatch.','Формирует устойчивые паллеты для отгрузки.')],['depallet',t('Depalletizing','Депалетирование'),t('Feed cartons from inbound pallets.','Подаёт короба с входящих паллет на линию.')],['pack',t('Case packing','Упаковка в короба'),t('Load products into shipping cases.','Укладывает продукцию в транспортные короба.')]];
    const detail = families.find(([key])=>slug===key);
    const configure = (label=t('Configure','Подобрать'),family='') => link('configure',label,'ff-btn',family ? {'data-ff-family':family} : {});
    const diagram = h('svg',{viewBox:'0 0 640 310',role:'img','aria-label':T('Demonstration floor plan with conveyor, robot and pallet zone','Демонстрационная схема цеха: конвейер, робот и зона паллет','Example floor plan with conveyor, robot and pallet zone','Пример схемы цеха: конвейер, робот и зона паллет')},
      h('rect',{x:45,y:54,width:550,height:210,fill:'#111b2b',stroke:'#a5bad1','stroke-dasharray':'8 5'}),
      h('rect',{x:63,y:139,width:165,height:45,fill:'#193e9c',stroke:'#bac8df'}),
      h('circle',{cx:306,cy:157,r:56,fill:'#c54b00',stroke:'#ffb27a'}),
      h('rect',{x:417,y:114,width:136,height:86,fill:'#193e9c',stroke:'#bac8df'}),
      ...[[65,129,t('INFEED','ПОДАЧА')],[285,163,t('ROBOT','РОБОТ')],[420,103,t('PALLET ZONE','ЗОНА ПАЛЛЕТ')],[45,293,T('DEMO · NOT TO SCALE','ДЕМО · НЕ В МАСШТАБЕ','ILLUSTRATIVE · NOT TO SCALE','ИЛЛЮСТРАЦИЯ · НЕ В МАСШТАБЕ')]].map(([x,y,label])=>h('text',{x,y,fill:'#fff','font-size':16},label)));
    const status = h('p',{'data-ff-status':'',role:'status'});
    const body = {
      '': () => row(panel(t('Systems','Системы'),h('p',null,t('Choose a family for your end-of-line operation.','Выберите тип оборудования для конца линии.')),link('systems',t('Browse systems','Смотреть системы'),'ff-btn')),panel(t('Start with your line','Начните с вашей линии'),h('p',null,t('Enter the product, target rate and floor space to get a preliminary specification.','Укажите продукт, целевую производительность и площадь, чтобы получить предварительную спецификацию.')),configure(t('Configure your cell','Подобрать ячейку'))),panel(t('Project planning','Планирование проекта'),link('layout',t('Layout drawing','Схема размещения')),link('requirements',t('Requirements checklist','Чек-лист требований')))),
      systems: () => row(...families.map(([key,title,description])=>panel(title,h('img',{src:photo,alt:t('Illustrative robotic handling cell','Иллюстрация роботизированной ячейки'),loading:'lazy'}),h('p',null,description),link(key,t('View system','Подробнее о системе'),'ff-btn')))),
      configure: () => h('form',{'data-ff-config':'',class:'ff-panel'},row(
        h('label',null,t('Equipment family','Тип оборудования'),h('select',{name:'family',required:true},h('option',{value:''},t('Select family','Выберите тип')),...families.map(([key,label])=>h('option',{value:key},label)))),
        number('rate',t('Throughput · cases/min','Производительность · коробов/мин')),number('length',t('Load length · mm','Длина груза · мм')),number('width',t('Load width · mm','Ширина груза · мм')),number('height',t('Load height · mm','Высота груза · мм')),number('weight',t('Load weight · kg','Масса груза · кг')),number('palletLength',t('Pallet length · mm','Длина паллеты · мм')),number('palletWidth',t('Pallet width · mm','Ширина паллеты · мм')),number('floorLength',t('Available floor length · m','Доступная длина площадки · м')),number('floorWidth',t('Available floor width · m','Доступная ширина площадки · м'))),
        h('div',{hidden:true,'data-ff-conflict':'',class:'ff-alert',role:'alert'},h('h2',null,t('Configuration incompatible','Конфигурация не подходит')),h('ul',{'data-ff-reasons':''}),link('request-quote',t('Ask an engineer','Спросить инженера'),'ff-btn',{'data-ff-consult':''})),
        h('button',{class:'ff-btn',type:'submit'},t('Check configuration','Проверить конфигурацию')),link('specification',t('View result','Смотреть результат'),'ff-receipt-link',{'data-ff-result':'',hidden:true})),
      specification: () => panel(t('Preliminary specification','Предварительная спецификация'),h('pre',{'data-ff-spec':''}),h('p',null,T('Demonstration only. Confirm layout, safety clearance and performance with an engineer.','Только для демонстрации. Размещение, зоны безопасности и производительность подтверждает инженер.','Preliminary. Layout, safety clearance and performance are confirmed by an engineer.','Предварительно. Размещение, зоны безопасности и производительность подтверждает инженер.')),link('configure',t('Edit inputs','Изменить параметры')),link('layout',t('View drawing','Смотреть схему')),link('requirements',t('Check requirements','Проверить требования')),button('spec',t('Save specification','Сохранить спецификацию')),link('request-quote',t('Request quote','Запросить предложение'),'ff-btn',{'data-ff-quote':''})),
      layout: () => panel(t('Illustrative cell plan','Схема ячейки (пример)'),diagram,h('p',null,t('The diagram shows relative equipment positions. Access and safety distances require site validation.','Схема показывает взаимное расположение оборудования. Проходы и безопасные расстояния проверяются на объекте.')),button('layout',T('Download demonstration drawing','Скачать демонстрационную схему','Download reference drawing','Скачать справочную схему')),link('specification',t('Back to specification','К спецификации'))),
      requirements: () => panel(t('Integration checklist','Чек-лист интеграции'),...[t('Floor and anchoring','Пол и анкерное крепление'),t('Load samples and SKU list','Образцы грузов и список SKU'),t('Power and compressed air','Электропитание и сжатый воздух'),t('Conveyor and controls handoff','Стыковка с конвейером и системой управления'),t('Operator access and guarding','Доступ оператора и ограждения'),t('Service clearance','Зоны для обслуживания')].map((label,index)=>h('label',{class:'ff-check'},h('input',{type:'checkbox','data-ff-check':String(index)}),label)),button('requirements',t('Save checklist','Сохранить чек-лист')),link('specification',t('Back to specification','К спецификации'))),
      resources: () => row(panel(t('Planning','Планирование'),link('layout',T('Demonstration drawing','Демонстрационная схема','Layout drawing','Схема размещения')),link('requirements',t('Integration checklist','Чек-лист интеграции'))),panel(t('Application guides','Отраслевые решения'),link('food-beverage',t('Food & beverage','Пищевая промышленность и напитки')),link('high-mix-palletizing',t('High-mix palletizing','Палетирование при частой смене SKU')),link('food-plant-case',t('Food plant application case','Кейс пищевого производства')),link('distribution-case',t('Distribution center case','Кейс распределительного центра')))),
      service: () => row(...[[t('Installation','Монтаж'),'Installation'],[t('Commissioning','Пусконаладка'),'Commissioning'],[t('Operator training','Обучение операторов'),'Operator training'],[t('Preventive maintenance','Плановое обслуживание'),'Preventive maintenance']].map(([label,service])=>panel(label,h('p',null,t('Include your system and site requirements in a service enquiry.','Укажите в заявке систему и требования площадки.')),link('request-quote',t('Request service','Заказать сервис'),'ff-btn',{'data-ff-service':t(service,label)})))),
      'food-beverage':()=>row(panel(t('Food & beverage applications','Решения для пищевой промышленности и напитков'),h('p',null,t('Plan case packing and palletizing around cleaning procedures, line integration and mixed SKUs.','Планируйте упаковку и палетирование с учётом санитарной обработки, интеграции с линией и смешанного ассортимента.')),link('food-plant-case',t('View food plant case','Кейс пищевого производства')),configure(t('Configure for this industry','Подобрать для отрасли'))),panel(t('Site readiness','Готовность площадки'),link('requirements',t('Review integration requirements','Требования к интеграции')))),
      'high-mix-palletizing':()=>row(panel(t('High-mix palletizing','Палетирование при частой смене SKU'),h('p',null,t('Validate carton sizes, SKU changeovers, pallet patterns and peak case rate before selecting a cell.','Перед выбором ячейки проверьте размеры коробов, переналадки между SKU, схемы укладки и пиковую производительность.')),link('pallet',t('View palletizing system','Система палетирования')),configure(t('Configure palletizing','Подобрать палетайзер'),'pallet')),panel(t('Layout options','Варианты размещения'),link('layout',t('View illustrative cell plan','Схема ячейки (пример)')))),
      'food-plant-case':()=>row(panel(T('Demonstration · packaged food plant','Демонстрация · производство упакованных продуктов','Example · packaged food plant','Пример · производство упакованных продуктов'),h('p',null,t('Infeed → carton inspection → robotic stacking → outbound pallets. Check space for changeovers and cleaning.','Подача → контроль коробов → роботизированная укладка → отгрузочные паллеты. Предусмотрите место для переналадки и санитарной обработки.')),link('food-beverage',t('Food & beverage automation','Автоматизация пищевых производств')),configure(t('Configure a similar line','Подобрать похожую линию'),'pallet')),panel(t('Related production task','Связанная задача'),link('high-mix-palletizing',t('High-mix palletizing','Палетирование при частой смене SKU')))),
      'distribution-case':()=>row(panel(T('Demonstration · distribution center','Демонстрация · распределительный центр','Example · distribution center','Пример · распределительный центр'),h('p',null,t('Inbound mixed cartons are separated by size before pallet building. Review product weight, changeover time and outbound pallet patterns.','Входящие короба разного формата сортируются по размеру перед формированием паллет. Проверьте массу товара, время переналадки и схемы отгрузочных паллет.')),link('high-mix-palletizing',t('High-mix palletizing','Палетирование при частой смене SKU')),configure(t('Configure a distribution line','Подобрать линию для РЦ'),'pallet')),panel(t('Integration planning','Планирование интеграции'),link('requirements',t('Review requirements','Проверить требования')))),
      'request-quote':()=>row(panel(t('Attached project','Приложенный проект'),h('pre',{'data-ff-spec':''}),link('configure',t('Review or change parameters','Проверить или изменить параметры'))),panel(t('Project contact','Контакт по проекту'),h('form',{'data-ff-request':'',method:'post',...(lead?lead.attrs:{})},...(lead?lead.hidden:[]),
        input('company',t('Company','Компания'),{autocomplete:'organization'}),input('contact',t('Contact name','Контактное лицо'),{autocomplete:'name'}),input('email',t('Work email','Рабочий e-mail'),{type:'email',autocomplete:'email'}),h('label',null,t('Project notes','Комментарий к проекту'),h('textarea',{name:'notes',maxlength:2000})),
        lead?null:h('label',{class:'ff-check'},h('input',{name:'simulateFailure',type:'checkbox'}),t('Simulate a failed submission','Смоделировать ошибку отправки')),
        h('p',null,lead?t('We reply by email. The attached parameters help our engineers prepare a preliminary offer.','Ответим по электронной почте. Приложенные параметры помогут инженерам подготовить предварительное предложение.'):t('Demo submission uses a local receipt. No enquiry is sent to a supplier.','Демо-заявка сохраняется только в браузере. Поставщику ничего не отправляется.')),h('div',{'data-ff-error':'',class:'ff-alert',hidden:true,role:'alert'},lead?t('The request was not sent. Your draft and attachment are still here — please try again.','Заявка не отправлена. Черновик и вложение сохранены — попробуйте ещё раз.'):t('Request could not be submitted. Your draft and attachment are still here. Clear the simulation checkbox and retry.','Не удалось отправить заявку. Черновик и вложение сохранены. Снимите отметку моделирования ошибки и повторите.')),h('button',{type:'submit',class:'ff-btn'},lead?t('Send request','Отправить заявку'):t('Submit demo request','Отправить демо-заявку')),button('draft',t('Save draft','Сохранить черновик')),h('button',{type:'button',class:'ff-btn','data-ff-enquiry':''},t('Switch to engineering enquiry','Перейти к инженерному запросу'))))),
      confirmation:()=>panel(T('Demo request status','Статус демо-заявки','Request status','Статус заявки'),h('pre',{'data-ff-receipt':''}),link('specification',t('View specification','Смотреть спецификацию')),link('request-quote',t('Back to request','Вернуться к заявке'))),
    };
    const title = ctx.h1Used ? 'h2':'h1';
    ctx.h1Used=true;
    const content = detail ? row(panel(t('System application','Применение системы'),h('p',null,detail[2]),configure(t('Configure this system','Подобрать эту систему'),detail[0])),panel(t('Inputs and constraints','Исходные данные и ограничения'),h('p',null,t('Check carton dimensions, load mass, rate, pallet size and floor clearance.','Проверьте размеры коробов, массу груза, производительность, размер паллеты и свободную площадь.')),link('layout',t('View layout','Смотреть схему')),link('requirements',t('View checklist','Смотреть чек-лист')))) : (body[slug]||body[''])();
    return h('section',{class:'forgefield','data-forgefield':'','data-ff-page':slug,'data-ff-live':lead?'':undefined,'data-wb-section':ctx.editable?section.id:undefined},
      css?h('style',null,raw(css)):null,
      el('header','ff-header',link('','◢ FORGEFIELD','ff-brand'),h('nav',{'aria-label':t('Forgefield navigation','Навигация Forgefield')},...[['systems','Systems','Системы'],['configure','Configure','Подбор'],['resources','Resources','Материалы'],['service','Service','Сервис']].map(([key,en,ru])=>link(key,t(en,ru),null,{'aria-current':key===slug?'page':undefined}))),link('request-quote',t('Request quote','Запросить предложение'),'ff-btn')),
      el('div','ff-hero',photo?h('img',{src:photo,alt:T('Demonstration robotic palletizing cell in a production facility','Демонстрационная роботизированная ячейка палетирования в цеху','Robotic palletizing cell in a production facility','Роботизированная ячейка палетирования в цеху')}):null,
        el('div','ff-heading',el('p','ff-kicker',T('INDUSTRIAL AUTOMATION / DEMONSTRATION','ПРОМЫШЛЕННАЯ АВТОМАТИЗАЦИЯ / ДЕМОНСТРАЦИЯ','INDUSTRIAL AUTOMATION','ПРОМЫШЛЕННАЯ АВТОМАТИЗАЦИЯ')),h(title,ctx.field(section,'heading'),ctx.text(section,'heading',section.props.heading)),h('p',ctx.field(section,'subheading'),ctx.text(section,'subheading',section.props.subheading)))),
      el('div','ff-content',content,status,link('confirmation',T('View demo receipt','Смотреть демо-квитанцию','View request status','Смотреть статус заявки'),'ff-receipt-link',{'data-ff-confirm':'',hidden:true})),
      el('footer','ff-footer',link('food-beverage',t('Industries','Отрасли')),link('high-mix-palletizing',t('Production tasks','Производственные задачи')),link('food-plant-case',t('Application case','Кейс внедрения')),link('resources',t('Resources','Материалы'))),
      script?h('script',null,raw(script)):null);
  };
}`,configurable:!0});function Ve(){for(const e of document.querySelectorAll("[data-forgefield]:not([data-ready])")){let n=function(){if(e.hasAttribute("data-export-state"))return e.dispatchEvent(new CustomEvent("forgefield-state",{detail:JSON.stringify(t)})),!0;try{return sessionStorage.setItem(x,JSON.stringify(t)),!0}catch{return b(o("Browser storage is unavailable. Download the current work before leaving this page.","Хранилище браузера недоступно. Скачайте текущую работу, прежде чем уйти со страницы.")),!1}},d=function(c={}){if(!Object.hasOwn(f,c.family)||Object.keys(a).some(k=>!(Number(c[k])>0&&Number.isFinite(Number(c[k])))))return null;const[O,C,y,h,L,N]=f[c.family],A=Object.entries({rate:y,weight:h,length:800,width:600,height:550}).filter(([k,R])=>Number(c[k])>R).map(([k,R])=>o(c[k]+" "+a[k]+(u?" exceeds the standard limit. Use ":" exceeds the demo limit. Use ")+R+" "+a[k]+" or less, or ask for a custom system.",c[k]+" "+a[k]+(u?" — больше стандартного лимита. Укажите не более ":" — больше демо-лимита. Укажите не более ")+R+" "+a[k]+" или запросите индивидуальную систему."));for(const[k,R]of Object.entries({floorLength:L,floorWidth:N,palletLength:800,palletWidth:600}))Number(c[k])<R&&A.push(o("Available "+c[k]+" "+a[k]+". Provide at least "+R+" "+a[k]+" or request a custom layout.","Указано "+c[k]+" "+a[k]+". Нужно не менее "+R+" "+a[k]+", или запросите индивидуальную планировку."));for(const[k,R]of Object.entries({palletLength:1300,palletWidth:1200}))Number(c[k])>R&&A.push(o("Available "+c[k]+" "+a[k]+". Select "+R+" "+a[k]+" or less.","Указано "+c[k]+" "+a[k]+". Выберите не более "+R+" "+a[k]+"."));return(Number(c.length)>Number(c.palletLength)||Number(c.width)>Number(c.palletWidth))&&A.push(o("The load overhangs the pallet. Increase pallet size within the limits or reduce the load footprint.","Груз выступает за паллету. Увеличьте паллету в допустимых пределах или уменьшите площадь груза.")),{model:O,components:C,issues:A,rate:y,weight:h,floorLength:L,floorWidth:N}};e.dataset.ready="true";const r=String(e.closest("[lang]")?.lang||"").startsWith("ru"),o=(c,O)=>r?O:c,m=c=>e.querySelector(c),b=c=>{m("[data-ff-status]").textContent=c},u=e.hasAttribute("data-ff-live"),x="forgefield-demo-v1";let t={};try{t=JSON.parse(e.dataset.exportState??sessionStorage.getItem(x))||{}}catch{}const f={pallet:["FF-P24",o("Palletizer, guarded cell and pallet conveyor","Палетайзер, ограждённая ячейка и паллетный конвейер"),24,35,4,3.5],depallet:["FF-D18",o("Depalletizer, guarded cell and discharge conveyor","Депалетайзер, ограждённая ячейка и отводящий конвейер"),18,30,4.5,3.5],pack:["FF-C32",o("Case packer, infeed and guarded discharge","Упаковщик в короба, подача и ограждённый вывод"),32,18,3.5,3]},a=r?{rate:"коробов/мин",length:"мм длина груза",width:"мм ширина груза",height:"мм высота груза",weight:"кг",palletLength:"мм длина паллеты",palletWidth:"мм ширина паллеты",floorLength:"м длина площадки",floorWidth:"м ширина площадки"}:{rate:"cases/min",length:"mm long",width:"mm wide",height:"mm high",weight:"kg",palletLength:"mm pallet length",palletWidth:"mm pallet width",floorLength:"m floor length",floorWidth:"m floor width"},l=m("[data-ff-config]"),E=m("[data-ff-request]"),v=(c,O)=>{c.addEventListener("submit",C=>{C.preventDefault(),O()}),c.querySelector("button[type=submit]").addEventListener("click",C=>{C.preventDefault(),c.reportValidity()&&O()})},g=c=>Object.fromEntries(new FormData(c)),B=(c,O)=>{for(const[C,y]of Object.entries(O||{})){const h=c.elements.namedItem(C);h&&typeof y=="string"&&(h.value=y)}},p=c=>m("a[href][data-ff-"+c+"]"),s=c=>p(c)?.click();for(const c of e.querySelectorAll("[data-ff-family],[data-ff-service],[data-ff-consult]"))c.addEventListener("click",()=>{c.dataset.ffFamily&&t.draft?.family!==c.dataset.ffFamily&&(t.draft={...t.draft,family:c.dataset.ffFamily},delete t.approved),c.dataset.ffService&&(t.service=c.dataset.ffService),c.hasAttribute("data-ff-consult")&&(t.consult=!0),n()});if(l){B(l,t.draft);const c=()=>{t.draft=g(l),delete t.approved,m("[data-ff-conflict]").hidden=!0,n()};l.addEventListener("input",c),v(l,()=>{c();const O=d(t.draft);if(!O){b(o("Enter a positive value in each field.","Введите положительное значение в каждое поле."));return}if(O.issues.length){m("[data-ff-reasons]").replaceChildren(...O.issues.map(C=>{const y=document.createElement("li");return y.textContent=C,y})),m("[data-ff-conflict]").hidden=!1;return}t.approved=t.draft,t.consult=!1,n()&&s("result")})}const D=JSON.stringify(t.approved)===JSON.stringify(t.draft)?d(t.approved):null,q=D&&!D.issues.length?D:null,$=q?[u?o("PRELIMINARY SPECIFICATION","ПРЕДВАРИТЕЛЬНАЯ СПЕЦИФИКАЦИЯ"):o("DEMO · PRELIMINARY SPECIFICATION","ДЕМО · ПРЕДВАРИТЕЛЬНАЯ СПЕЦИФИКАЦИЯ"),q.model,q.components,o("Illustrative limits: "+q.rate+" cases/min; "+q.weight+" kg; footprint from "+q.floorLength+" × "+q.floorWidth+" m.","Ориентировочные пределы: "+q.rate+" коробов/мин; "+q.weight+" кг; площадь от "+q.floorLength+" × "+q.floorWidth+" м."),o("Load limit: 800 × 600 × 550 mm. Pallet range: 800 × 600 to 1300 × 1200 mm.","Предел груза: 800 × 600 × 550 мм. Паллеты: от 800 × 600 до 1300 × 1200 мм."),o("Project inputs:","Исходные данные проекта:"),...Object.entries(a).map(([c,O])=>t.approved[c]+" "+O)].join(`
`):o("No current compatible specification. Check the configuration first.","Нет актуальной подходящей спецификации. Сначала проверьте конфигурацию.");if(m("[data-ff-spec]")&&(m("[data-ff-spec]").textContent=t.consult&&E?u?o("Engineering consultation · current inputs attached to the request.","Инженерная консультация · текущие параметры приложены к заявке."):o("Engineering consultation · current inputs attached to the demo request.","Инженерная консультация · текущие параметры приложены к демо-заявке."):$),m("[data-ff-receipt]")&&(m("[data-ff-receipt]").textContent=t.receipt?(t.receipt.sent?o("Request sent. We will reply by email.","Заявка отправлена. Ответим по электронной почте."):o("Reference ","Номер ")+t.receipt.id)+`
`+t.receipt.summary:u?o("No request sent from this browser yet.","Из этого браузера заявок пока не было."):o("No demo receipt yet. Submit a demo request first.","Демо-квитанции пока нет. Сначала отправьте демо-заявку.")),E){B(E,t.contact),t.service&&!E.elements.notes.value&&(E.elements.notes.value=o("Service: ","Сервис: ")+t.service);const c=()=>{const{simulateFailure:C,website:y,_csrf:h,_ts:L,...N}=g(E);return t.contact=N,n()};m("[data-ff-enquiry]").addEventListener("click",()=>{t.consult=!0,n()&&b(o("Engineering enquiry selected. Current inputs will be attached.","Выбран инженерный запрос. Текущие параметры будут приложены."))}),E.addEventListener("input",c);let O=!1;v(E,()=>{if(c(),O)return;if(!u&&E.elements.simulateFailure.checked){m("[data-ff-error]").hidden=!1;return}if(m("[data-ff-error]").hidden=!0,!q&&!t.consult&&!t.service){b(o("Check a compatible configuration or use Ask an engineer for a custom project.","Проверьте подходящую конфигурацию или нажмите «Спросить инженера» для индивидуального проекта."));return}const C={id:"FF-"+Date.now().toString(36).toUpperCase(),summary:q?$:o("Engineering enquiry","Инженерный запрос"),inputs:t.draft||{},contact:t.contact,checklist:t.checks||{}},y=()=>{t.receipt=C,n()&&(p("confirm").hidden=!1,s("confirm"))};if(!u||typeof window.siteLead!="function"){y();return}const h=q?t.approved:t.draft||{},L=[o("Floor and anchoring","Пол и анкерное крепление"),o("Load samples and SKU list","Образцы грузов и список SKU"),o("Power and compressed air","Электропитание и сжатый воздух"),o("Conveyor and controls handoff","Стыковка с конвейером и системой управления"),o("Operator access and guarding","Доступ оператора и ограждения"),o("Service clearance","Зоны для обслуживания")].filter((A,k)=>t.checks?.[k]).join("; "),N={pallet:o("Palletizing","Палетирование"),depallet:o("Depalletizing","Депалетирование"),pack:o("Case packing","Упаковка в короба")},z=E.querySelector("button[type=submit]");O=!0,z.disabled=!0,window.siteLead(E,{company:t.contact.company||"",name:t.contact.contact||"",email:t.contact.email||"",notes:t.contact.notes||"",request_type:q?o("Configured cell","Подобранная ячейка"):t.service?o("Service: ","Сервис: ")+t.service:o("Engineering consultation","Инженерная консультация"),family:N[h.family]||"",model:q?q.model:"",rate:h.rate||"",load_length:h.length||"",load_width:h.width||"",load_height:h.height||"",load_weight:h.weight||"",pallet_length:h.palletLength||"",pallet_width:h.palletWidth||"",floor_length:h.floorLength||"",floor_width:h.floorWidth||"",checklist:L,_raw:JSON.stringify({reference:C.id,draft:t.draft||{},approved:!!q,service:t.service||"",consult:!!t.consult,checks:t.checks||{}})}).then(()=>{C.sent=!0,y()},()=>{m("[data-ff-error]").hidden=!1}).then(()=>{O=!1,z.disabled=!1})})}for(const c of e.querySelectorAll("[data-ff-check]"))c.checked=!!t.checks?.[c.dataset.ffCheck],c.addEventListener("change",()=>{t.checks={...t.checks,[c.dataset.ffCheck]:c.checked},n()});const S=(c,O,C)=>{const y=URL.createObjectURL(new Blob([O],{type:C})),h=document.createElement("a");h.href=y,h.download=c,document.body.append(h),h.click(),h.remove(),setTimeout(()=>URL.revokeObjectURL(y),3e4)};for(const c of e.querySelectorAll("[data-ff-action]"))c.addEventListener("click",()=>{switch(c.dataset.ffAction){case"spec":q?S("forgefield-specification.txt",$,"text/plain"):b(o("Check a compatible configuration before downloading a specification.","Проверьте подходящую конфигурацию, прежде чем скачивать спецификацию."));break;case"layout":{const O=m("svg").cloneNode(!0);O.setAttribute("xmlns","http://www.w3.org/2000/svg"),S("forgefield-demo-layout.svg",O.outerHTML,"image/svg+xml");break}case"requirements":n()&&b(o("Checklist saved for this session.","Чек-лист сохранён в текущей сессии."));break;case"draft":n()&&b(o("Request draft saved for this session.","Черновик заявки сохранён в текущей сессии."));break}})}}Object.defineProperty(Ve,"toString",{value:()=>`function runForgefield() {
  for (const root of document.querySelectorAll('[data-forgefield]:not([data-ready])')) {
    root.dataset.ready = 'true';
    // Язык сайта: <html lang> страницы (экспорт и демо-страницы задают его для каждой локали).
    const ru = String(root.closest('[lang]')?.lang || '').startsWith('ru');
    const t = (en, rus) => ru ? rus : en;
    const find = selector => root.querySelector(selector);
    const status = message => { find('[data-ff-status]').textContent = message; };
    // Exported site (lead contract v1): the request goes to /admin; the preview keeps the demo receipt.
    const live = root.hasAttribute('data-ff-live');
    const key = 'forgefield-demo-v1';
    let state = {};
    try { state = JSON.parse(root.dataset.exportState ?? sessionStorage.getItem(key)) || {}; } catch {}
    function save() {
      if (root.hasAttribute('data-export-state')) {
        root.dispatchEvent(new CustomEvent('forgefield-state',{detail:JSON.stringify(state)}));
        return true;
      }
      try { sessionStorage.setItem(key,JSON.stringify(state)); return true; }
      catch { status(t('Browser storage is unavailable. Download the current work before leaving this page.','Хранилище браузера недоступно. Скачайте текущую работу, прежде чем уйти со страницы.')); return false; }
    }
    const families = {
      pallet: ['FF-P24',t('Palletizer, guarded cell and pallet conveyor','Палетайзер, ограждённая ячейка и паллетный конвейер'),24,35,4,3.5],
      depallet: ['FF-D18',t('Depalletizer, guarded cell and discharge conveyor','Депалетайзер, ограждённая ячейка и отводящий конвейер'),18,30,4.5,3.5],
      pack: ['FF-C32',t('Case packer, infeed and guarded discharge','Упаковщик в короба, подача и ограждённый вывод'),32,18,3.5,3],
    };
    const units = ru
      ? {rate:'коробов/мин',length:'мм длина груза',width:'мм ширина груза',height:'мм высота груза',weight:'кг',palletLength:'мм длина паллеты',palletWidth:'мм ширина паллеты',floorLength:'м длина площадки',floorWidth:'м ширина площадки'}
      : {rate:'cases/min',length:'mm long',width:'mm wide',height:'mm high',weight:'kg',palletLength:'mm pallet length',palletWidth:'mm pallet width',floorLength:'m floor length',floorWidth:'m floor width'};
    function evaluate(draft = {}) {
      if (!Object.hasOwn(families,draft.family) || Object.keys(units).some(name=>!(Number(draft[name])>0 && Number.isFinite(Number(draft[name]))))) return null;
      const [model,components,rate,weight,floorLength,floorWidth] = families[draft.family];
      const limits = {rate,weight,length:800,width:600,height:550};
      const issues = Object.entries(limits).filter(([k,max])=>Number(draft[k])>max)
        .map(([k,max])=>t(draft[k]+' '+units[k]+(live?' exceeds the standard limit. Use ':' exceeds the demo limit. Use ')+max+' '+units[k]+' or less, or ask for a custom system.',
          draft[k]+' '+units[k]+(live?' — больше стандартного лимита. Укажите не более ':' — больше демо-лимита. Укажите не более ')+max+' '+units[k]+' или запросите индивидуальную систему.'));
      for(const [field,min] of Object.entries({floorLength,floorWidth,palletLength:800,palletWidth:600})) {
        if(Number(draft[field])<min) issues.push(t('Available '+draft[field]+' '+units[field]+'. Provide at least '+min+' '+units[field]+' or request a custom layout.',
          'Указано '+draft[field]+' '+units[field]+'. Нужно не менее '+min+' '+units[field]+', или запросите индивидуальную планировку.'));
      }
      for(const [field,max] of Object.entries({palletLength:1300,palletWidth:1200})) {
        if(Number(draft[field])>max) issues.push(t('Available '+draft[field]+' '+units[field]+'. Select '+max+' '+units[field]+' or less.',
          'Указано '+draft[field]+' '+units[field]+'. Выберите не более '+max+' '+units[field]+'.'));
      }
      if(Number(draft.length)>Number(draft.palletLength)||Number(draft.width)>Number(draft.palletWidth)) issues.push(t('The load overhangs the pallet. Increase pallet size within the limits or reduce the load footprint.','Груз выступает за паллету. Увеличьте паллету в допустимых пределах или уменьшите площадь груза.'));
      return {model,components,issues,rate,weight,floorLength,floorWidth};
    }
    const config = find('[data-ff-config]');
    const request = find('[data-ff-request]');
    const onSubmit = (form,handler) => {
      form.addEventListener('submit',event=>{
        event.preventDefault();
        handler();
      });
      // The single-file export sandboxes native form submission.
      form.querySelector('button[type=submit]').addEventListener('click',event=>{
        event.preventDefault();
        if(form.reportValidity()) handler();
      });
    };
    const readForm = form => Object.fromEntries(new FormData(form));
    const fill = (form,values) => {
      for(const [name,value] of Object.entries(values||{})) {
        const field = form.elements.namedItem(name);
        if(field && typeof value==='string') field.value=value;
      }
    };
    const pageLink = target => find('a[href][data-ff-'+target+']');
    const go = target => pageLink(target)?.click();
    for (const anchor of root.querySelectorAll('[data-ff-family],[data-ff-service],[data-ff-consult]')) {
      anchor.addEventListener('click',()=>{
        if(anchor.dataset.ffFamily && state.draft?.family!==anchor.dataset.ffFamily) {
          state.draft={...state.draft,family:anchor.dataset.ffFamily};
          delete state.approved;
        }
        if(anchor.dataset.ffService) state.service=anchor.dataset.ffService;
        if(anchor.hasAttribute('data-ff-consult')) state.consult=true;
        save();
      });
    }
    if(config) {
      fill(config,state.draft);
      const changed = () => {
        state.draft=readForm(config);
        delete state.approved;
        find('[data-ff-conflict]').hidden=true;
        save();
      };
      config.addEventListener('input',changed);
      onSubmit(config,()=>{
        changed();
        const result=evaluate(state.draft);
        if(!result) {status(t('Enter a positive value in each field.','Введите положительное значение в каждое поле.'));return;}
        if(result.issues.length) {
          find('[data-ff-reasons]').replaceChildren(...result.issues.map(message=>{
            const item=document.createElement('li');
            item.textContent=message;
            return item;
          }));
          find('[data-ff-conflict]').hidden=false;
          return;
        }
        state.approved=state.draft;
        state.consult=false;
        if(save()) go('result');
      });
    }
    const current = JSON.stringify(state.approved)===JSON.stringify(state.draft) ? evaluate(state.approved) : null;
    const approved = current && !current.issues.length ? current : null;
    const specText = approved ? [(live?t('PRELIMINARY SPECIFICATION','ПРЕДВАРИТЕЛЬНАЯ СПЕЦИФИКАЦИЯ'):t('DEMO · PRELIMINARY SPECIFICATION','ДЕМО · ПРЕДВАРИТЕЛЬНАЯ СПЕЦИФИКАЦИЯ')),approved.model,approved.components,
      t('Illustrative limits: '+approved.rate+' cases/min; '+approved.weight+' kg; footprint from '+approved.floorLength+' × '+approved.floorWidth+' m.',
        'Ориентировочные пределы: '+approved.rate+' коробов/мин; '+approved.weight+' кг; площадь от '+approved.floorLength+' × '+approved.floorWidth+' м.'),
      t('Load limit: 800 × 600 × 550 mm. Pallet range: 800 × 600 to 1300 × 1200 mm.','Предел груза: 800 × 600 × 550 мм. Паллеты: от 800 × 600 до 1300 × 1200 мм.'),
      t('Project inputs:','Исходные данные проекта:'),...Object.entries(units).map(([name,unit])=>state.approved[name]+' '+unit)].join('\\n') : t('No current compatible specification. Check the configuration first.','Нет актуальной подходящей спецификации. Сначала проверьте конфигурацию.');
    if(find('[data-ff-spec]')) find('[data-ff-spec]').textContent=state.consult && request ? (live?t('Engineering consultation · current inputs attached to the request.','Инженерная консультация · текущие параметры приложены к заявке.'):t('Engineering consultation · current inputs attached to the demo request.','Инженерная консультация · текущие параметры приложены к демо-заявке.')) : specText;
    if(find('[data-ff-receipt]')) find('[data-ff-receipt]').textContent=state.receipt ? (state.receipt.sent?t('Request sent. We will reply by email.','Заявка отправлена. Ответим по электронной почте.'):t('Reference ','Номер ')+state.receipt.id)+'\\n'+state.receipt.summary : (live?t('No request sent from this browser yet.','Из этого браузера заявок пока не было.'):t('No demo receipt yet. Submit a demo request first.','Демо-квитанции пока нет. Сначала отправьте демо-заявку.'));
    if(request) {
      fill(request,state.contact);
      if(state.service && !request.elements.notes.value) request.elements.notes.value=t('Service: ','Сервис: ')+state.service;
      const remember = () => {
        // Service fields of the lead contract (_csrf, _ts, website) are never stored or refilled.
        const {simulateFailure,website,_csrf,_ts,...contact}=readForm(request);
        state.contact=contact;
        return save();
      };
      find('[data-ff-enquiry]').addEventListener('click',()=>{
        state.consult=true;
        if(save()) status(t('Engineering enquiry selected. Current inputs will be attached.','Выбран инженерный запрос. Текущие параметры будут приложены.'));
      });
      request.addEventListener('input',remember);
      let sending=false;
      onSubmit(request,()=>{
        remember();
        if(sending) return;
        if(!live && request.elements.simulateFailure.checked) {
          find('[data-ff-error]').hidden=false;
          return;
        }
        find('[data-ff-error]').hidden=true;
        if(!approved && !state.consult && !state.service) {
          status(t('Check a compatible configuration or use Ask an engineer for a custom project.','Проверьте подходящую конфигурацию или нажмите «Спросить инженера» для индивидуального проекта.'));
          return;
        }
        const receipt={id:'FF-'+Date.now().toString(36).toUpperCase(),summary:approved ? specText : t('Engineering enquiry','Инженерный запрос'),inputs:state.draft||{},contact:state.contact,checklist:state.checks||{}};
        const finish=()=>{
          state.receipt=receipt;
          if(save()) {
            pageLink('confirm').hidden=false;
            go('confirm');
          }
        };
        if(!live || typeof window.siteLead!=='function') { finish(); return; }
        // Flat labelled fields for /admin, CSV and notifications; the raw state goes to _raw.
        const draft=approved ? state.approved : (state.draft||{});
        const checklist=[t('Floor and anchoring','Пол и анкерное крепление'),t('Load samples and SKU list','Образцы грузов и список SKU'),t('Power and compressed air','Электропитание и сжатый воздух'),t('Conveyor and controls handoff','Стыковка с конвейером и системой управления'),t('Operator access and guarding','Доступ оператора и ограждения'),t('Service clearance','Зоны для обслуживания')]
          .filter((label,index)=>state.checks?.[index]).join('; ');
        const familyName={pallet:t('Palletizing','Палетирование'),depallet:t('Depalletizing','Депалетирование'),pack:t('Case packing','Упаковка в короба')};
        const button=request.querySelector('button[type=submit]');
        sending=true;button.disabled=true;
        window.siteLead(request,{company:state.contact.company||'',name:state.contact.contact||'',email:state.contact.email||'',notes:state.contact.notes||'',
          request_type:approved ? t('Configured cell','Подобранная ячейка') : state.service ? t('Service: ','Сервис: ')+state.service : t('Engineering consultation','Инженерная консультация'),
          family:familyName[draft.family]||'',model:approved ? approved.model : '',rate:draft.rate||'',load_length:draft.length||'',load_width:draft.width||'',load_height:draft.height||'',
          load_weight:draft.weight||'',pallet_length:draft.palletLength||'',pallet_width:draft.palletWidth||'',floor_length:draft.floorLength||'',floor_width:draft.floorWidth||'',checklist,
          _raw:JSON.stringify({reference:receipt.id,draft:state.draft||{},approved:Boolean(approved),service:state.service||'',consult:Boolean(state.consult),checks:state.checks||{}})})
          .then(()=>{receipt.sent=true;finish();},()=>{find('[data-ff-error]').hidden=false;})
          .then(()=>{sending=false;button.disabled=false;});
      });
    }
    for(const check of root.querySelectorAll('[data-ff-check]')) {
      check.checked=Boolean(state.checks?.[check.dataset.ffCheck]);
      check.addEventListener('change',()=>{
        state.checks={...state.checks,[check.dataset.ffCheck]:check.checked};
        save();
      });
    }
    const download = (name,data,type) => {
      const url=URL.createObjectURL(new Blob([data],{type}));
      const anchor=document.createElement('a');
      anchor.href=url;
      anchor.download=name;
      document.body.append(anchor);
      anchor.click();
      anchor.remove();
      setTimeout(()=>URL.revokeObjectURL(url),30000);
    };
    for(const button of root.querySelectorAll('[data-ff-action]')) button.addEventListener('click',()=>{
      switch(button.dataset.ffAction) {
        case 'spec':
          if(approved) download('forgefield-specification.txt',specText,'text/plain');
          else status(t('Check a compatible configuration before downloading a specification.','Проверьте подходящую конфигурацию, прежде чем скачивать спецификацию.'));
          break;
        case 'layout': {
          const drawing=find('svg').cloneNode(true);
          drawing.setAttribute('xmlns','http://www.w3.org/2000/svg');
          download('forgefield-demo-layout.svg',drawing.outerHTML,'image/svg+xml');
          break;
        }
        case 'requirements':
          if(save()) status(t('Checklist saved for this session.','Чек-лист сохранён в текущей сессии.'));
          break;
        case 'draft':
          if(save()) status(t('Request draft saved for this session.','Черновик заявки сохранён в текущей сессии.'));
          break;
      }
    });
  }
}`,configurable:!0});const vt=`
.forgefield{--ff-blue:#112fb6;--ff-dark:#121b28;--ff-panel:#1b2737;--ff-line:#52627a;--ff-accent:#ff7324;--ff-text:#f5f7ff;background:var(--ff-blue);color:var(--ff-text);font:400 16px/1.55 system-ui,sans-serif;min-height:100vh;isolation:isolate}
.forgefield *{box-sizing:border-box}.forgefield [hidden]{display:none!important}.forgefield :focus-visible{outline:3px solid #ffd093;outline-offset:3px}
.forgefield .ff-header,.forgefield .ff-footer{padding:16px clamp(16px,4vw,70px);display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;background:#101e61}
.forgefield nav{display:flex;flex-wrap:wrap;gap:8px 22px}.forgefield a{color:#eef3ff;text-decoration:underline;text-underline-offset:4px}.forgefield .ff-header a{text-decoration:none}.forgefield .ff-header a[aria-current]{border-bottom:2px solid var(--ff-accent)}
.forgefield .ff-brand{font-size:1.4rem;font-weight:950;letter-spacing:.05em}.forgefield .ff-hero{position:relative;display:grid;align-items:center;min-height:285px;background:#101a2c;overflow:hidden}
.forgefield .ff-hero img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 52%}.forgefield .ff-hero::after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,#0d1729 3%,#101a2be8 40%,#101a2b25 100%)}
.forgefield .ff-heading{z-index:1;padding:clamp(24px,5vw,84px);max-width:760px}.forgefield h1,.forgefield h2{font-family:'Barlow Condensed','Arial Narrow',Impact,system-ui,sans-serif;font-weight:800;line-height:1.08;text-transform:uppercase;margin:0 0 .55em}
.forgefield h1{font-size:clamp(2.2rem,5vw,4.6rem);letter-spacing:.01em}.forgefield h2{font-size:clamp(1.3rem,3vw,2rem)}
.forgefield p{margin:0 0 .65rem}.forgefield .ff-kicker{color:#ffb488;font:700 .85rem/1.5 monospace;letter-spacing:.1em}
.forgefield .ff-content{padding:clamp(16px,4vw,64px);max-width:1580px;margin:auto}.forgefield .ff-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(230px,100%),1fr));gap:16px}
.forgefield .ff-panel{min-width:0;padding:clamp(16px,2.5vw,30px);background:var(--ff-panel);border:1px solid var(--ff-line);border-top:3px solid #ff7324}
.forgefield .ff-panel img,.forgefield svg{display:block;width:100%;height:auto;margin-bottom:12px}.forgefield .ff-panel img{aspect-ratio:16/9;object-fit:cover}
.forgefield .ff-panel a,.forgefield .ff-panel button{margin:8px 12px 0 0;display:inline-flex}
.forgefield .ff-btn{display:inline-flex;align-items:center;justify-content:center;background:var(--ff-accent);color:#111722;border:0;padding:10px 16px;text-decoration:none;font:800 .94rem/1.4 system-ui,sans-serif;min-height:44px;cursor:pointer}
.forgefield label{display:block;margin:0 0 10px}.forgefield input:not([type=checkbox]),.forgefield select,.forgefield textarea{display:block;width:100%;min-height:44px;margin-top:4px;padding:8px;color:var(--ff-text);background:var(--ff-dark);border:1px solid #8192ad;font:inherit}.forgefield textarea{min-height:100px}
.forgefield pre,.forgefield input[type=number]{font:400 .95rem/1.55 ui-monospace,monospace}.forgefield pre{white-space:pre-wrap;overflow-wrap:anywhere}.forgefield .ff-alert{border:1px solid #ffb29a;background:#512716;padding:14px;margin:16px 0}.forgefield .ff-check{display:flex;gap:10px;align-items:center;min-height:38px}
@media(max-width:540px){.forgefield .ff-header nav{order:3;width:100%}.forgefield .ff-header{gap:8px}.forgefield .ff-brand{font-size:1.05rem}.forgefield .ff-hero::after{background:linear-gradient(90deg,#0d1729f5,#101a2b90)}}
`;let ce="data:image/webp;base64,UklGRgAAAABXRUJQVlA4IA==";qe("src/catalogue/legacy/forgefield/photo.js",()=>me(()=>import("./photo-jdBk4J1b.js"),__vite__mapDeps([9,1,2]),import.meta.url).then(e=>{ce=Oe(ce,e.photo)}));const pe={"system-sans":"ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif","system-serif":"ui-serif, Georgia, Cambria, 'Times New Roman', Times, serif",humanist:"Seravek, 'Gill Sans Nova', Ubuntu, Calibri, 'DejaVu Sans', source-sans-pro, sans-serif",geometric:"Avenir, Montserrat, Corbel, 'URW Gothic', source-sans-pro, sans-serif",mono:"ui-monospace, 'Cascadia Code', 'Source Code Pro', Menlo, Consolas, 'DejaVu Sans Mono', monospace"},ee={heading:"system-serif",body:"system-sans"},ye={primary:"#1c1a17",secondary:"#7a3324",accent:"#9a4422",background:"#faf7f0",surface:"#f0eadf",text:"#1c1a17",muted:"#5a5348"},kt={"field-standard":{colors:{background:"#ffffff",surface:"#f2f1ef",text:"#111214",primary:"#1742f5",muted:"#545961",secondary:"#edf1ff",accent:"#1742f5"},fonts:ee},forgefield:{colors:{background:"#112fb6",surface:"#1b2737",text:"#f5f7ff",primary:"#ff7324",muted:"#bbc9db",secondary:"#101e61",accent:"#ff7324"},fonts:ee},"object-mobile":{colors:{background:"#ffffff",surface:"#f2f1ef",text:"#111214",primary:"#783de8",muted:"#545961",secondary:"#edf1ff",accent:"#783de8"},fonts:ee},"prism-beauty":{colors:{background:"#ffffff",surface:"#faf7ff",text:"#14151d",primary:"#02cfcd",muted:"#484756",secondary:"#e2c5fd",accent:"#02cfcd"},fonts:ee},"pop-arcade-studio":{colors:ye,fonts:ee},"orbit-pulse-explorer":{colors:ye,fonts:ee},"vortex-labs":{colors:ye,fonts:ee}},wt=/^#[0-9a-f]{6}$/i,j=(e,r)=>typeof e=="string"&&wt.test(e)?e.toLowerCase():r.toLowerCase();function _e(e){const r=parseInt(e.slice(1),16);return[r>>16&255,r>>8&255,r&255]}function xt(e,r,o){const m=b=>Math.max(0,Math.min(255,Math.round(b))).toString(16).padStart(2,"0");return`#${m(e)}${m(r)}${m(o)}`}function le(e){const[r,o,m]=_e(e).map(b=>{const u=b/255;return u<=.03928?u/12.92:((u+.055)/1.055)**2.4});return .2126*r+.7152*o+.0722*m}function Ne(e,r){const[o,m]=[le(e),le(r)].sort((b,u)=>u-b);return(o+.05)/(m+.05)}function H(e){return Ne("#ffffff",e)>=Ne("#111111",e)?"#ffffff":"#111111"}function fe(e,r){const[o,m,b]=_e(e),u=r<0?0:255,x=Math.abs(r);return xt(o+(u-o)*x,m+(u-m)*x,b+(u-b)*x)}function St(e,r){return j(e.background,r.background)!==r.background.toLowerCase()||j(e.surface,r.surface)!==r.surface.toLowerCase()||j(e.text,r.text)!==r.text.toLowerCase()||j(e.primary,r.primary)!==r.primary.toLowerCase()||j(e.muted,r.muted)!==r.muted.toLowerCase()||j(e.secondary,r.secondary)!==r.secondary.toLowerCase()||j(e.accent,r.accent)!==r.accent.toLowerCase()}function Ct(e,r){const o=kt[e];if(!o||!r?.colors)return"";const m=St(r.colors,o.colors),b=r.fonts?.heading??o.fonts.heading,u=r.fonts?.body??o.fonts.body,x=b!==o.fonts.heading||u!==o.fonts.body;if(!m&&!x)return"";const t={background:j(r.colors.background,o.colors.background),surface:j(r.colors.surface,o.colors.surface),text:j(r.colors.text,o.colors.text),primary:j(r.colors.primary,o.colors.primary),muted:j(r.colors.muted,o.colors.muted),secondary:j(r.colors.secondary,o.colors.secondary),accent:j(r.colors.accent,o.colors.accent)},n=H(t.primary),f=H(t.secondary),a=H(t.accent),d=H(t.surface),l=H(t.background),E=H(t.text),v=[];if(m){if(e==="field-standard")v.push(`.field-standard{--fs-ink:${t.text};--fs-blue:${t.primary};--fs-tile:${t.surface};--fs-line:color-mix(in srgb,${t.text} 16%,${t.background});background:${t.background};color:${t.text}}`,`.field-standard :focus-visible{outline-color:${t.primary}}`,`.field-standard .fs-home-copy{background:${t.primary};color:${n}}`,`.field-standard .fs-home-cta{color:${n};border-bottom-color:${n}}`,`.field-standard .fs-primary{background:${t.primary};border-color:${t.primary};color:${n}}`,`.field-standard .fs-quiet,.field-standard .fs-option{background:${t.background};color:${t.text}}`,`.field-standard .fs-quiet[aria-pressed=true],.field-standard .fs-option[aria-pressed=true]{background:${t.secondary};color:${f};border-color:${t.primary}}`,`.field-standard .fs-filter-drawer{background:${t.surface};color:${d}}`,`.field-standard .fs-release{color:${t.accent}}`);else if(e==="object-mobile")v.push(`.object-mobile{--fs-ink:${t.text};--fs-blue:${t.primary};--fs-tile:${t.surface};--fs-line:color-mix(in srgb,${t.text} 16%,${t.background});background:${t.background};color:${t.text}}`,`.object-mobile :focus-visible{outline-color:${t.primary}}`,`.object-mobile .fs-home-copy{background:${t.background};color:${t.text}}`,`.object-mobile .fs-home-copy:after{background:${t.primary}}`,`.object-mobile .fs-home-cta,.object-mobile .fs-primary{background:${t.primary};border-color:${t.primary};color:${n}}`,`.object-mobile .fs-quiet,.object-mobile .fs-option{background:${t.background};color:${t.text}}`,`.object-mobile .fs-quiet[aria-pressed=true],.object-mobile .fs-option[aria-pressed=true]{background:${t.secondary};color:${f};border-color:${t.primary}}`,`.object-mobile .om-hero-caption,.object-mobile .fs-filter-drawer{background:${t.surface};color:${d}}`,`.object-mobile .fs-release{color:${t.accent}}`);else if(e==="forgefield"){const g=fe(t.surface,-.25);v.push(`.forgefield{--ff-blue:${t.background};--ff-dark:${g};--ff-panel:${t.surface};--ff-accent:${t.primary};--ff-text:${t.text};--ff-line:color-mix(in srgb,${t.text} 28%,${t.surface});background:${t.background};color:${t.text}}`,`.forgefield .ff-header,.forgefield .ff-footer{background:${t.secondary};color:${f}}`,`.forgefield .ff-header a,.forgefield .ff-footer a{color:${f}}`,`.forgefield a{color:${t.text}}`,`.forgefield .ff-kicker{color:${t.accent}}`,`.forgefield .ff-panel{background:${t.surface};color:${d};border-top-color:${t.primary}}`,`.forgefield .ff-btn{background:${t.primary};color:${n}}`,`.forgefield input:not([type=checkbox]),.forgefield select,.forgefield textarea{background:${g};color:${H(g)}}`)}else if(e==="prism-beauty")v.push(`.prism-beauty{--pb-ink:${t.text};--pb-paper:${t.background};--pb-action:${t.primary};--pb-soft-action:${t.secondary};--pb-lilac:${t.secondary};--pb-purple:${t.accent};--pb-border:color-mix(in srgb,${t.text} 14%,${t.background});--pb-gradient:linear-gradient(105deg,${t.primary} 0%,${t.accent} 55%,${t.secondary} 100%);background:${t.background};color:${t.text}}`,`.prism-beauty .pb-primary{background:${t.primary};color:${n}}`,`.prism-beauty .pb-card-actions .pb-primary{background:${t.secondary};color:${f}}`,`.prism-beauty .pb-card,.prism-beauty .pb-filters,.prism-beauty .pb-directory article{background:${t.surface};color:${d}}`,`.prism-beauty .pb-chips a{background:${t.background};color:${t.text}}`,`.prism-beauty .pb-chips a:first-child{background:${t.secondary};border-color:${t.secondary};color:${f}}`,`.prism-beauty .pb-hero-copy p,.prism-beauty .pb-title p,.prism-beauty .pb-card-copy small{color:${t.muted}}`,`.prism-beauty .pb-tag{color:${f}}`);else if(e==="pop-arcade-studio"){const g=fe(t.text,le(t.text)<.2?.08:-.75);v.push(`.pop-arcade{--pop-yellow:${t.primary};--pop-cyan:${t.accent};--pop-pink:${t.secondary};--pop-ink:${t.text};--pop-paper:${t.background};background:radial-gradient(color-mix(in srgb,${t.background} 20%,transparent) 1px,transparent 2px) 0 0/15px 15px,${t.text};color:${t.text}}`,`.pop-arcade .bar,.pop-arcade .panel,.pop-arcade .hud,.pop-arcade .release,.pop-arcade .bubble,.pop-arcade dialog{background:${t.surface};color:${d}}`,`.pop-arcade button,.pop-arcade a.jump,.pop-arcade .strip,.pop-arcade .mast,.pop-arcade .halftone{background:${t.primary};color:${n}}`,`.pop-arcade button[aria-pressed=true],.pop-arcade .cyan,.pop-arcade .comic button{background:${t.accent};color:${a}}`,`.pop-arcade .comic button:nth-child(even){background:${t.primary};color:${n}}`,`.pop-arcade .pink{background:${t.secondary};color:${f}}`,`.pop-arcade .deck,.pop-arcade .stage{background:${t.text};color:${E}}`,`.pop-arcade .console,.pop-arcade .screen{background:${g};color:${H(g)}}`,`.pop-arcade .deck input,.pop-arcade .deck textarea{background:${t.background};color:${l}}`)}else if(e==="orbit-pulse-explorer"){const g=`color-mix(in srgb,${t.text} 22%,${t.surface})`,B=fe(t.surface,le(t.surface)<.35?.08:-.06);v.push(`.orbit-pulse{--bg-deep:${t.background};--surface:${t.surface};--emerald:${t.primary};--cobalt:${t.secondary};--amber:${t.accent};--text-main:${t.text};--muted:${t.muted};--line:${g};background:${t.background};color:${t.text}}`,`.orbit-pulse .viewport{background:radial-gradient(ellipse at 52% 45%,${t.surface} 0,${t.background} 76%)}`,`.orbit-pulse .controls,.orbit-pulse .control,.orbit-pulse .node{background:${B};color:${H(B)};border-color:${g}}`,`.orbit-pulse .beacon{background:${t.primary};color:${n}}`,`.orbit-pulse .head h1 span{color:${t.secondary}}`,`.orbit-pulse .selected{background:${t.surface};border-color:${t.accent};color:${d}}`,`.orbit-pulse .selected strong{color:${t.accent}}`,`.orbit-pulse .rail,.orbit-pulse .dialog{background:${t.surface};color:${d}}`)}else if(e==="vortex-labs"){const g=`color-mix(in srgb,${t.text} 22%,${t.surface})`,B=fe(t.surface,le(t.surface)<.35?.08:-.06);v.push(`.vortex-store{--bg:${t.background};--panel:${t.surface};--ink:${t.text};--muted:${t.muted};--accent:${t.primary};--light:${t.accent};background:${t.background};color:${t.text}}`,`.vortex-store header,.vortex-store .config,.vortex-store .tabs,.vortex-store .tile,.vortex-store .panel,.vortex-store dialog{background:${t.surface};color:${d};border-color:${g}}`,`.vortex-store button{background:${B};color:${H(B)};border-color:${g}}`,`.vortex-store .cta{background:${t.primary};color:${n};border-color:transparent}`,`.vortex-store input,.vortex-store select,.vortex-store textarea{background:${t.background};color:${l};border-color:${g}}`)}}if(x){const g=pe[u]??pe["system-sans"],B=pe[b]??pe["system-serif"],p=e==="pop-arcade-studio"?".pop-arcade":e==="orbit-pulse-explorer"?".orbit-pulse":e==="vortex-labs"?".vortex-store":`.${e}`,s=e==="forgefield"?`${p} .ff-brand`:e==="prism-beauty"?`${p} .pb-logo`:e==="pop-arcade-studio"||e==="orbit-pulse-explorer"||e==="vortex-labs"?`${p} .brand`:`${p} .fs-logo`;v.push(`${p}{font-family:${g}}`,`${p} h1,${p} h2,${p} h3,${s}{font-family:${B}}`)}return v.join(`
`)}function qt(e,r,o,m,b){const u=Ct(m,b);return u?e&&typeof e=="object"&&!Array.isArray(e)&&"t"in e&&Array.isArray(e.c)?{...e,c:[...e.c,r("style",{"data-wb-theme-bridge":m},o(u))]}:[e,r("style",{"data-wb-theme-bridge":m},o(u))]:e}const Ot="(() => {const run = ("+Ve.toString()+');if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run,{once:true});else run();})();',ze=[["","Build the cell your line needs","Роботизированная ячейка для вашей линии","Configure end-of-line automation around your loads, target throughput and available floor space.","Подберите автоматизацию конца линии под ваши грузы, целевую производительность и доступную площадь."],["systems","Automation systems","Системы автоматизации","Compare palletizing, depalletizing and case packing systems.","Сравните системы палетирования, депалетирования и упаковки в короба."],["pallet","Palletizing system","Палетирование","Build stable carton and product loads for dispatch.","Формируйте устойчивые паллеты из коробов и продукции для отгрузки."],["depallet","Depalletizing system","Депалетирование","Feed cartons from inbound pallets.","Подавайте короба с входящих паллет на линию."],["pack","Case packing system","Упаковка в короба","Pack products into shipping cases.","Укладывайте продукцию в транспортные короба."],["configure","Configure your automation system","Подбор оборудования","Enter product dimensions and rate, pallet size and floor clearance.","Укажите размеры продукта, производительность, размер паллеты и свободную площадь."],["specification","Configuration result","Результат подбора","Review the proposed cell and save its preliminary specification.","Проверьте предложенную ячейку и сохраните её предварительную спецификацию."],["layout","Layout drawing","Схема размещения","Review an example floor plan and download the reference drawing.","Посмотрите пример схемы цеха и скачайте справочный чертёж."],["requirements","Requirements checklist","Чек-лист требований","Check integration and site requirements before engineering review.","Проверьте требования к интеграции и площадке до инженерной экспертизы."],["resources","Resources","Материалы","Find planning documents and application guides.","Документы для планирования и отраслевые руководства."],["service","Service","Сервис","Plan installation, training and maintenance.","Спланируйте монтаж, обучение персонала и обслуживание."],["food-plant-case","End-of-line automation for food plants","Кейс пищевого производства","Explore an example carton handling and palletizing workflow.","Пример процесса обработки коробов и палетирования."],["food-beverage","Automation for food & beverage plants","Автоматизация пищевых производств","Plan hygienic end-of-line packing and palletizing in food and beverage facilities.","Спланируйте гигиеничную упаковку и палетирование на производствах продуктов питания и напитков."],["high-mix-palletizing","Palletizing for high-mix lines","Палетирование для линий с частой сменой SKU","Compare layouts and equipment for lines with multiple carton sizes and fast changeovers.","Сравните планировки и оборудование для линий с разными форматами коробов и быстрой переналадкой."],["distribution-case","High-mix handling for distribution centers","Кейс распределительного центра","Explore sample mixed-carton palletizing requirements for distribution centers.","Пример требований к палетированию смешанных коробов в распределительном центре."],["request-quote","Request a quote","Запросить предложение","Review the attachment and send an engineering enquiry.","Проверьте вложение и отправьте инженерный запрос."],["confirmation","Request confirmation","Подтверждение заявки","The status of your request.","Статус вашей заявки."]];function At(e){const r=(o,m,b,u=40,x=!1)=>({name:o,type:"text",label:e(m,b),required:x,maxLength:u});return{id:"quote-request",submitLabel:e("Send request","Отправить заявку"),successMessage:e("Request sent. We will reply by email.","Заявка отправлена. Ответим по электронной почте."),fields:[r("company","Company","Компания",160,!0),r("name","Contact name","Контактное лицо",140,!0),{name:"email",type:"email",label:e("Work email","Рабочий e-mail"),required:!0,maxLength:160},{name:"notes",type:"textarea",label:e("Project notes","Комментарий к проекту"),required:!1,maxLength:2e3},r("request_type","Request type","Тип запроса",160),r("family","Equipment family","Тип оборудования",80),r("model","Proposed model","Предложенная модель"),r("rate","Throughput, cases/min","Производительность, коробов/мин"),r("load_length","Load length, mm","Длина груза, мм"),r("load_width","Load width, mm","Ширина груза, мм"),r("load_height","Load height, mm","Высота груза, мм"),r("load_weight","Load weight, kg","Масса груза, кг"),r("pallet_length","Pallet length, mm","Длина паллеты, мм"),r("pallet_width","Pallet width, mm","Ширина паллеты, мм"),r("floor_length","Floor length, m","Длина площадки, м"),r("floor_width","Floor width, m","Ширина площадки, м"),r("checklist","Checklist confirmed","Отмечено в чек-листе",600)]}}function Ht(e){const{b5:r,bx:o,S:m,bn:b,bX:u,cd:x,bL:t,lead:n}=e,f="forgefield";if(r.some(g=>g.id===f))return;const a={id:f,category:"b2b",lead:{formId:"quote-request"},name:{en:"FORGEFIELD",ru:"FORGEFIELD"},description:{en:"Industrial automation catalogue, equipment configurator and specification-to-quote flow.",ru:"Промышленная автоматизация, подбор оборудования, спецификация и заявка."},build(g){return t(B=>({id:f,name:"FORGEFIELD",preset:"paper",noHeader:!0,forms:[At(B)],org:{email:"",phone:""},themePatch:{colors:{background:"#112fb6",surface:"#1b2737",text:"#f5f7ff",primary:"#ff7324",muted:"#bbc9db",secondary:"#101e61",accent:"#ff7324"}},nav:ze.filter(([p])=>["systems","configure","resources","service","request-quote"].includes(p)).map(([p,s,D])=>["/"+p,s,D]),pages:ze.map(([p,s,D,q,$])=>({slug:p,title:[s,D],description:[q,$],sections:[["hero",{variant:f,props:{forgePage:p,heading:B(s,D),subheading:B(q,$)}}]]}))}),g)}},d=b.hero;let l=null,E=null;b.hero=(g,B)=>g.variant!==f?d(g,B):(E!==ce&&(E=ce,l=Ge(u,x,vt,n.withClient(Ot),ce)),qt(l(g,B),u,x,f,B?.site?.theme)),m.hero.variants.push(f);const v=r.findIndex(g=>g.category==="b2b");r.splice(v<0?r.length:v,0,a),o!==r&&o.unshift(a)}export{Pe as A,ft as B,mt as C,jt as D,gt as E,$t as F,Tt as G,rt as H,Pt as I,it as J,ot as K,st as L,Rt as M,zt as N,Ht as O,Ft as P,Dt as Q,Mt as a,Ut as b,It as c,Nt as d,Vt as e,ze as f,Me as g,ct as h,ut as i,Ge as j,ce as k,Ct as l,vt as m,Ot as n,Jt as o,_t as p,ht as q,be as r,dt as s,Ue as t,bt as u,Lt as v,qt as w,yt as x,Gt as y,Wt as z};
