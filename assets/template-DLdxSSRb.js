const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./runtime-DGpZ_A1K.js","./build-B4GlgMdh.js","./catalogue-variants-B3VBB6rV.js","./preload-helper-PPVm8Dsz.js","./photo-loader-C0omHsSX.js","./lead-client-C2lMs7fM.js","./photos-PnmFxDqW.js","./art-CzOX1-iN.js","./photo-CwtEYPcC.js"])))=>i.map(i=>d[i]);
import{_ as le}from"./preload-helper-PPVm8Dsz.js";import{d as We,c as ye,f as ve}from"./photo-loader-C0omHsSX.js";import{x as _}from"./build-B4GlgMdh.js";const ke="volume-studio";let oe;async function Ge(){const e=await le(()=>import("./runtime-DGpZ_A1K.js"),__vite__mapDeps([0,1,2,3,4,5]),import.meta.url);e.registerVolume(),oe=e}We(ke,Ge);const ht=25,bt={id:ke,category:"b2b",name:{en:"VOLUME STUDIO",ru:"VOLUME STUDIO"},lead:{formId:"volume-request"},description:{en:"Film stages, equipment and production services with a complete shift planner.",ru:"Павильоны, техника и услуги с конструктором съёмочной смены."},build(e){if(!oe)throw new Error("VOLUME STUDIO resources have not been loaded");return oe.buildVolume(e)}};function yt(e,c){if(c.pages.some(s=>s.sections.some(y=>y.variant===ke))){if(!oe)throw new Error("VOLUME STUDIO resources have not been loaded");oe.addVolumeToNext(e)}}const Ee={home:["From the catalogue demo, choose a café or build a lunch.","В демо из каталога выберите кафе или соберите обед."],menu:["Open Menu in the header, then search or choose a category and open a dish.","Откройте «Меню» в шапке, найдите блюдо или выберите категорию."],category:["Choose a category from Menu, then open a dish to customise it.","Выберите категорию в меню и откройте блюдо, чтобы настроить его."],dish:["Open a dish from Menu, select a variant and add it to your bag.","Откройте блюдо из меню, выберите вариант и добавьте в корзину."],locations:["Use Find a café or Locations to search and open a café.","Откройте «Найти кафе» или «Кафе», найдите заведение и откройте его карточку."],cafe:["Open a location from the café list and choose Order here.","Откройте заведение из списка кафе и нажмите «Заказать здесь»."],pickup:["Use Pickup, Delivery or the bag’s fulfilment link. Save a café and time.","Откройте «Самовывоз», «Доставка» или ссылку из корзины. Сохраните кафе и время."],lunch:["Open the lunch builder from Home or the footer. Choose a pair and add it to the bag.","Откройте сборщик с главной или из подвала. Выберите два блюда и добавьте обед в корзину."],bag:["Open Bag in the header, review substitutions and continue to checkout.","Откройте корзину в шапке, проверьте замены и перейдите к оформлению."],checkout:["From the bag, choose guest checkout, enter sample contacts and place the order.","Из корзины перейдите к гостевому оформлению, введите пробные контакты и оформите заказ."],confirmation:["After demo payment, check the order number and open tracking.","После демо-оплаты проверьте номер заказа и откройте отслеживание."],status:["Open tracking from confirmation and advance the demo status.","Откройте отслеживание с экрана подтверждения и переключите демо-статус."],catering:["Open Catering in the header, select a set and send the calculated request.","Откройте «Кейтеринг» в шапке, выберите набор и отправьте заявку с расчётом."],"catering-confirmation":["After submitting the request, review the quote and return to catering to plan another event.","После отправки заявки проверьте расчёт и вернитесь к кейтерингу, чтобы спланировать другое событие."],rewards:["Open Rewards in the header, review points and open your account.","Откройте «Бонусы» в шапке, проверьте баллы и перейдите в аккаунт."],account:["Open Account from Rewards or the footer. Manage the pass or review orders.","Откройте аккаунт из бонусов или подвала. Управляйте абонементом и просматривайте заказы."],history:["Open Order history from your account to review a past purchase.","Откройте историю в аккаунте, чтобы посмотреть прошлые заказы."],favorites:["Save a dish from its page, then open Favourites from your account.","Сохраните блюдо из карточки и откройте избранное из аккаунта."],gifts:["Open Gift cards from the footer, choose a value and create a demo card.","Откройте подарочные карты из подвала, выберите номинал и создайте демо-карту."],help:["Open FAQ from the footer or order status, then expand a question.","Откройте FAQ из подвала или статуса заказа и разверните нужный вопрос."],contact:["Open Contact in the footer, then select a café for its address and hours.","Откройте контакты из подвала и выберите кафе, чтобы увидеть адрес и часы."]};function Ve(e,c,s,y){return(k,p)=>{const C=k.props,{crumbView:r,crumbItem:a}=C,f=p.locale==="ru",t=(n,b)=>f?b:n,d=n=>p.str(n)||"",l=p.lead?p.lead("order-request"):null,B=p.lead?p.lead("catering-request"):null,w=p.lead?p.lead("gift-card-request"):null,v=!!l,L=n=>p.href("/"+n),u=(n,b,N,W)=>e("a",{href:L(n),class:N,...W},b),i=(n,...b)=>e("div",{class:n},...b),D=(n,b,N)=>e("button",{type:"button","data-cf-action":n,...N},b),q="cf-primary",T=(n,b)=>n?.src?e("img",{src:p.asset(n.src),alt:d(n.alt)||b}):null,x=(n,b="div",N)=>e(b,{"data-cf-slot":n,...N}),o=n=>String(n||"").split(",").map(b=>b.trim()).filter(Boolean),O=(n,b=0)=>d(n).split(/\r?\n/).map((N,W)=>{const[Q,de]=N.split("|");return{id:String(W),title:Q.trim(),price:Math.max(b,Number(de)||0)}}).filter(N=>N.title),S=n=>(p.site.collections.find(b=>b.id==="crumb-"+n)?.items||[]).filter(b=>!b.draft).map(b=>({...b.data,id:b.slug,title:d(b.data.title),summary:d(b.data.summary)})),g=S("categories"),m=S("dishes").map(n=>({...n,active:n.active!==!1&&n.active!=="false",allergens:d(n.allergens),cafes:o(n.cafes),variants:O(n.variants,-1e4),extras:O(n.extras)})),E=S("cafes").map(n=>({...n,delivery:n.delivery===!0||n.delivery==="true",address:d(n.address),hours:d(n.hours),services:d(n.services),slots:o(n.slots)})),z=S("sets"),j=S("rules"),A=m.find(n=>n.id===a),h=E.find(n=>n.id===a),R=n=>new Intl.NumberFormat(f?"ru-RU":"en-US",{style:"currency",currency:"USD"}).format(n),P=p.h1Used?"h2":"h1";p.h1Used=!0;const G=()=>e(P,p.field(k,"heading"),p.text(k,"heading",C.heading)),$=()=>e("p",p.field(k,"subheading"),p.text(k,"subheading",C.subheading)),I=(n,b,N={})=>e("label",null,b,e("input",{name:n,...N})),F=(n,b,N=[])=>e("label",null,b,e("select",{name:n,required:!N.some(W=>W.id==="")},N.map(W=>e("option",{value:W.id},W.title)))),J=(n,b,N,W)=>N.length?e("fieldset",{class:"cf-option-group"},e("legend",null,b),i("cf-option-list "+(W==="radio"?"cf-radio-pills":"cf-addon-checks"),N.map((Q,de)=>e("label",null,e("input",{name:n,type:W,value:Q.id,checked:W==="radio"&&de===0}),e("span",null,Q.title,Q.price?" · "+(Q.price>0?"+":"−")+R(Math.abs(Q.price)):""))))):null,V=n=>d(C.crumbCTA)||n,H=n=>e("button",{type:"submit",class:q},r==="home"?n:V(n)),K=(n,...b)=>e("form",{"data-cf-form":n,class:"cf-form"},...b),te=(n,b,...N)=>b?e("form",{"data-cf-form":n,class:"cf-form",...b.attrs},...b.hidden,...N):K(n,...N),ae=n=>e("button",{type:"submit",class:q},n),M=n=>x(n,"p",{role:"status","aria-live":"polite"}),ce=()=>[I("name",t("Name","Имя"),{required:!0,autocomplete:"name",maxlength:90}),I("email",t("Email","Электронная почта"),{type:"email",required:!0,autocomplete:"email",maxlength:120})],Ne=()=>i("cf-categories",g.map(n=>u("menu-"+n.id,[T(n.image,n.title),i("cf-cat-copy",e("h3",null,n.title),e("p",null,n.summary),e("strong",null,t("From ","От "),R(Math.min(...m.filter(b=>b.category===n.id).map(b=>Number(b.price)).concat([99])))," →"))],"cf-category"))),we=n=>i("cf-grid",n.map(b=>e("article",{class:"cf-card","data-cf-dish":b.id},u("dish-"+b.id,T(b.image,b.title),"cf-card-photo"),i("cf-card-copy",e("h2",null,u("dish-"+b.id,b.title)),e("p",null,b.summary),e("strong",{"data-cf-price":b.id},R(b.price)),e("p",{"data-cf-availability":b.id}))))),Y=(n,b)=>i("cf-detail",_(n,"cf-icon"),e("span",null,b)),Z=(n,...b)=>e("aside",{class:"cf-panel cf-aside"},e("h2",null,n),...b),ze=()=>e("ol",{class:"cf-order-steps","aria-label":t("Order steps","Этапы заказа")},[["pickup",t("Fulfilment","Получение")],["bag",t("Bag","Корзина")],["checkout",t("Checkout","Оформление")],["confirmation",t("Confirmation","Подтверждение")]].map(([n,b])=>e("li",{"aria-current":n===(r==="status"?"confirmation":r)?"step":void 0},b))),xe=n=>[Y("pin",n.address),Y("clock",n.hours),Y(n.delivery?"truck":"box",n.delivery?t("Pickup and delivery","Самовывоз и доставка"):t("Pickup when open","Самовывоз в часы работы"))],Se=()=>i("cf-grid cf-location-grid",E.map(n=>e("article",{class:"cf-card","data-cf-cafe":n.id},u("cafe-"+n.id,T(n.image,n.title),"cf-card-photo"),i("cf-card-copy",e("h2",null,u("cafe-"+n.id,n.title)),...xe(n),u("pickup",t("Choose this café","Выбрать кафе"),q,{"data-cf-select-cafe":n.id}))))),ne=(n,b,N)=>u(n,[_(N,"cf-icon"),e("strong",null,b),e("span",{"aria-hidden":"true"},"→")],"cf-navigation-card"),Ce=()=>i("cf-gift-card",_("leaf","cf-mark"),e("strong",null,"CRUMB & FIELD"),e("span",null,t("Gift card","Подарочная карта"))),qe=()=>i(r==="lunch"?"cf-lunch cf-lunch-standalone":"cf-lunch",i("cf-lunch-intro",e("p",{class:"cf-kicker"},t("BUILD YOUR LUNCH","СОБЕРИТЕ ОБЕД")),e("h2",p.field(k,"crumbLunchTitle"),d(C.crumbLunchTitle)||t("Create your perfect pair.","Соберите свой обед.")),e("p",p.field(k,"crumbLunchCopy"),d(C.crumbLunchCopy)||t("Pair a sandwich with a soup and add a side.","Дополните сэндвич супом и выберите гарнир."))),T(C.crumbLunch,t("Lunch pair","Обеденный набор")),K("pair",i("cf-pair-fields",F("sandwich",t("Half sandwich","Половина сэндвича"),m.filter(n=>n.category==="sandwiches")),F("soup",t("Cup of soup","Суп"),m.filter(n=>n.category==="soups")),F("side",t("Side","Гарнир"),S("choices").filter(n=>n.group==="side")),F("extra",t("Extra","Доплата"),[{id:"",title:t("None","Без добавки")},...S("choices").filter(n=>n.group==="extra")])),i("cf-pair-total",e("strong",null,t("Your pair","Ваш обед")),x("pair-price","output"),H(t("Add to bag","В корзину")),u("pickup",t("Change café or time","Кафе и время"),"",{"data-cf-slot":"order-context"})),M("pair-replacement"),x("pair-action"))),Oe=n=>i("cf-listing",e("nav",{class:"cf-menu-nav","aria-label":t("Menu categories","Категории меню")},u("menu",t("All dishes","Все блюда"),"",{"aria-current":r==="menu"?"page":void 0}),...g.map(b=>u("menu-"+b.id,b.title,"",{"aria-current":b.id===a?"page":void 0}))),i("cf-menu-results",i("cf-filter",I("search",t("Search dishes","Поиск блюд"),{type:"search","data-cf-search":"menu",placeholder:t("Dish or ingredient","Блюдо или ингредиент")}),u("pickup",t("Change café","Выбрать кафе"),"cf-secondary-action")),we(n),x("menu-empty","p",{class:"cf-empty",role:"status",hidden:!0}))),je={home:()=>[i("cf-hero",i("cf-hero-copy",G(),e("span",{class:"cf-underline","aria-hidden":"true"}),$(),u("pickup",[d(C.crumbCTA)||t("Order pickup","Заказать самовывоз")," →"],q,{"data-cf-method":"pickup"})),T(C.image,t("Fresh ciabatta","Свежая чиабатта"))),i("cf-quick",u("locations",[_("pin","cf-icon"),i("",e("strong",null,t("Find a café","Найти кафе")),e("small",null,t("Hours, menu and pickup times","Часы, меню и самовывоз"))),"›"]),u("pickup",[_("box","cf-icon"),i("",e("strong",null,t("Pickup","Самовывоз")),e("small",null,t("Order ahead and pick up","Закажите заранее и заберите"))),"›"],"cf-quick-pickup",{"data-cf-method":"pickup"}),u("pickup",[_("truck","cf-icon"),i("",e("strong",null,t("Delivery","Доставка")),e("small",null,t("From our café to your door","Из нашей пекарни к вам домой"))),"›"],"",{"data-cf-method":"delivery"})),qe(),Ne()],lunch:qe,menu:()=>Oe(m),category:()=>Oe(m.filter(n=>n.category===a)),dish:()=>A?i("cf-split cf-product-layout",i("cf-product-art",T(A.image,A.title),u("menu-"+A.category,t("Back to category","Назад в категорию"))),i("cf-panel cf-product-details",e("h2",null,t("Ingredients & allergens","Состав и аллергены")),e("p",null,A.summary),Y("shield",A.allergens),e("p",{"data-cf-availability":A.id,class:"cf-availability"}),K("dish",J("variant",t("Variant","Вариант"),A.variants,"radio"),J("extra",t("Extras","Добавки"),A.extras,"checkbox"),i("cf-form-action",x("dish-price","output"),H(t("Add to bag","В корзину")))),D("favorite",t("Save to favourites","В избранное"),{"aria-pressed":"false"}))):null,locations:()=>[i("cf-filter",I("search",t("Search by café or address","Поиск по кафе или адресу"),{type:"search","data-cf-search":"locations"})),Se(),x("locations-empty","p",{class:"cf-empty",role:"status",hidden:!0})],cafe:()=>h?i("cf-split cf-cafe-layout",T(h.image,h.title),Z(t("Plan a visit","Запланируйте визит"),...xe(h),e("p",null,h.services),u("pickup",V(t("Order here","Заказать здесь")),q,{"data-cf-select-cafe":h.id}),u("locations",t("All cafés","Все кафе")))):null,pickup:()=>i("cf-transaction",K("pickup",e("h2",null,t("Where and when?","Где и когда?")),i("cf-field-pair",F("method",t("Fulfilment","Получение"),[{id:"pickup",title:t("Pickup","Самовывоз")},{id:"delivery",title:t("Delivery","Доставка")}]),F("cafe",t("Café","Кафе"),E)),i("cf-address cf-field-pair",I("address",t("Street address","Адрес доставки"),{autocomplete:"street-address",maxlength:120}),I("zip",t("ZIP (10001 or 10002)","Индекс (10001 или 10002)"),{inputmode:"numeric",maxlength:5})),i("cf-field-pair",I("date",t("Date","Дата"),{type:"date",required:!0}),F("time",t("Time","Время"))),M("pickup-notice"),H(t("Save and continue to menu","Сохранить и открыть меню"))),Z(t("Receiving your order","Получение заказа"),Y("box",t("Pickup at the counter with your order number.","На стойке назовите номер заказа.")),Y("truck",j.find(n=>n.id==="delivery")?.summary),u("locations",t("Explore cafés","Посмотреть кафе")))),bag:()=>i("cf-transaction",i("cf-panel",e("h2",null,t("Items","Позиции заказа")),x("bag-items"),u("menu",t("Explore the menu","Перейти в меню"))),Z(t("Order summary","Сводка заказа"),x("order-total","output"),x("bag-context","p"),u("pickup",t("Change café or time","Изменить кафе или время")),u("checkout",V(t("Guest checkout","Гостевое оформление")),q,{"data-cf-slot":"checkout-link"}))),checkout:()=>i("cf-transaction",e("form",{"data-cf-form":"checkout",class:"cf-form",...l?l.attrs:{}},...l?l.hidden:[],e("h2",null,t("Contact details","Контактные данные")),...ce(),I("phone",t("Phone","Телефон"),{type:"tel",required:!0,autocomplete:"tel",maxlength:35}),l?null:e("label",null,e("input",{name:"fail",type:"checkbox"}),t("Simulate payment failure","Смоделировать ошибку оплаты")),M("checkout-notice"),l?e("button",{type:"submit",class:q},t("Send order","Отправить заказ")):H(t("Pay in demo","Оплатить в демо")),u("bag",t("Review your bag","Проверить корзину")),u("confirmation",t("Confirmation","Подтверждение")," ",{"data-cf-confirm":"",hidden:!0})),Z(t("Order summary","Сводка заказа"),x("order-total","output"),x("checkout-context","p"),u("pickup",t("Choose fulfilment and time","Указать получение и время")),Y("lock",l?t("No online payment · we confirm the order and the amount by email.","Оплата на сайте не принимается · заказ и сумму подтвердим по электронной почте."):t("Demo payment · no card details required.","Демо-оплата · данные карты не нужны.")))),confirmation:()=>i("cf-receipt",_("check","cf-receipt-icon"),x("receipt"),v?u("status",t("Order status","Статус заказа"),q):u("status",V(t("Track order","Следить за заказом")),q),u("help",t("Order help","Помощь с заказом"))),status:()=>v?i("cf-tracking-layout",i("cf-panel cf-tracking-panel",x("tracking-title","h2"),x("receipt"),e("p",null,t("We will confirm your order, the amount and the time by phone or email. Order status is not tracked online.","Мы подтвердим заказ, сумму и время по телефону или электронной почте. Статус заказа онлайн не отслеживается.")),i("cf-tracking-actions",u("history",t("Orders on this device","Заказы на этом устройстве"),q),u("help",t("Get help","Помощь")))),i("cf-tracking-art",T(g.find(n=>n.id==="bakery")?.image,t("Bakery pastry","Выпечка")))):i("cf-tracking-layout",i("cf-panel cf-tracking-panel",x("tracking-title","h2"),x("receipt"),x("tracking","p",{role:"status"}),x("timeline","ol",{"aria-label":t("Order progress","Ход заказа")}),i("cf-tracking-actions",D("advance",t("Advance demo status","Следующий статус в демо"),{class:q}),u("help",t("Get help","Помощь")))),i("cf-tracking-art",T(g.find(n=>n.id==="bakery")?.image,t("Bakery pastry","Выпечка")))),catering:()=>i("cf-transaction cf-catering",i("cf-set-grid",z.map((n,b)=>e("article",{class:"cf-card"+(b?" cf-set-compact":"")},T(n.image,n.title),i("cf-card-copy",e("h2",null,n.title),e("p",null,n.summary),e("strong",null,R(n.price),t(" per guest"," за гостя")),e("p",null,t("Guests from ","Гостей от "),n.minimum," · ",n.lead,t(" days’ notice"," дн. подготовки")),D("catering-set",t("Choose set","Выбрать набор"),{"data-set":n.id,"aria-pressed":"false","aria-label":t("Choose set: ","Выбрать набор: ")+n.title}))))),te("catering",B,e("h2",null,t("Plan your catering","Спланируйте кейтеринг")),i("cf-field-pair",F("set",t("Your spread","Набор"),z),I("guests",t("Guests","Гости"),{type:"number",min:1,max:250,value:8,required:!0})),i("cf-field-pair",I("date",t("Event date","Дата события"),{type:"date",required:!0}),F("method",t("Fulfilment","Получение"),[{id:"pickup",title:t("Pickup","Самовывоз")},{id:"delivery",title:t("Delivery","Доставка")}])),...ce(),e("label",null,t("Event details and special requests","Подробности и пожелания"),e("textarea",{name:"notes",maxlength:500})),x("catering-price","output"),B?ae(t("Send request","Отправить заявку")):H(t("Send demo request","Отправить демо-заявку")),M("catering-receipt"),B?e("p",null,t("The price is an estimate: we confirm the menu, availability and payment by email.","Цена предварительная: меню, возможность и оплату подтвердим по электронной почте.")):null,u("catering-confirmation",t("Catering request","Заявка на кейтеринг"),"",{"data-cf-catering-confirm":"",hidden:!0}))),"catering-confirmation":()=>i("cf-receipt",_("check","cf-receipt-icon"),M("catering-receipt"),u("catering",t("Back to catering","Назад к кейтерингу"),q)),rewards:()=>i("cf-transaction cf-rewards-layout",i("cf-navigation-grid",i("cf-member-card",_("leaf","cf-mark"),e("strong",null,"CRUMB & FIELD"),e("p",null,t("Field Rewards","Бонусы Field")),v?null:M("points")),Z(t("Earn points at our cafés","Копите баллы в наших кафе"),e("p",null,j.find(n=>n.id==="points")?.summary),v?e("p",null,t("Points are recorded at the café counter. Ask our team about your balance.","Баллы начисляются на кассе в кафе. Узнать баланс можно у наших сотрудников.")):null,v?u("locations",t("Find a café","Найти кафе"),q):u("account",V(t("Open your account","Открыть аккаунт")),q))),i("cf-navigation-grid",ne("favorites",t("Favourites","Избранное"),"heart"),ne("history",t("Order history","История заказов"),"clock"),u("gifts",Ce(),"cf-gift-link"))),account:()=>i("cf-transaction",i("cf-navigation-grid",ne("history",t("Order history","История заказов"),"clock"),ne("favorites",t("Favourites","Избранное"),"heart"),ne("rewards",t("Rewards","Бонусы"),"star")),Z(t("Bakery Pass","Абонемент Bakery Pass"),e("p",null,j.find(n=>n.id==="pass")?.summary),...v?[e("p",null,t("Ask at any of our cafés to join the pass.","Подключить абонемент можно в любом нашем кафе."))]:[M("pass"),D("pass",t("Toggle demo pass","Подключить или отменить абонемент"))])),history:()=>i("cf-panel",x("history")),favorites:()=>[we(m),x("favorites-empty","p",{class:"cf-empty",role:"status",hidden:!0})],gifts:()=>i("cf-transaction",te("gift",w,e("h2",null,t("Send a bakery treat","Подарите угощение")),I("recipient",t("Recipient email","Почта получателя"),{type:"email",required:!0,maxlength:120}),F("amount",t("Gift amount","Номинал"),[15,25,50].map(n=>({id:n,title:R(n)}))),...w?[...ce(),e("label",null,t("Message for the recipient","Сообщение получателю"),e("textarea",{name:"notes",maxlength:500})),e("p",null,t("We will email you the payment details; the card is sent to the recipient after payment.","Мы пришлём реквизиты для оплаты на вашу почту; карта уйдёт получателю после оплаты.")),ae(t("Request gift card","Заказать подарочную карту"))]:[H(t("Create demo gift card","Создать демо-карту"))],M("gift-receipt")),Ce()),help:()=>i("cf-faq",e("details",null,e("summary",null,t("What if my café changes?","Что произойдёт при смене кафе?")),e("p",null,t("The menu, price and time are checked again. Review any suggested replacements in your bag.","Меню, цена и время проверяются повторно. Посмотрите предложенные замены в корзине."))),e("details",null,e("summary",null,t("Where are allergens listed?","Где указаны аллергены?")),e("p",null,t("Open a dish page to see ingredients and allergen information.","Откройте карточку блюда, чтобы увидеть состав и сведения об аллергенах."))),e("details",null,e("summary",null,t("What if payment fails?","Что делать при ошибке оплаты?")),e("p",null,t("Your bag and contact details remain available for retry.","Корзина и контакты сохранятся для повторной попытки."))),u("contact",t("Contact the café","Связаться с кафе"))),contact:Se},Ae=r==="home"?"":r==="dish"?"dish-"+a:r==="cafe"?"cafe-"+a:r==="category"?"menu-"+a:r,Me=JSON.stringify({ru:f,view:r,key:a,site:p.site.id,cafes:E,dishes:m,sets:z,choices:S("choices"),rules:j,live:v}).replace(/</g,"\\u003c").replace(/&/g,"\\u0026"),Be=[u("menu",t("Menu","Меню")),u("locations",t("Locations","Кафе")),u("catering",t("Catering","Кейтеринг")),u("rewards",t("Rewards","Бонусы"))];return e("section",{class:"crumb-field",lang:t("en","ru"),"data-crumb-field":"","data-wb-section":p.editable?k.id:void 0},e("style",null,c(s)),e("header",{class:"cf-header"},u("",[_("leaf","cf-mark"),i("",e("strong",null,"CRUMB & FIELD"),e("small",null,"BAKERY CAFÉ"))],"cf-logo"),e("nav",{class:"cf-desktop","aria-label":t("Main menu","Главное меню")},Be),e("form",{action:L("menu"),class:"cf-header-search",role:"search","data-cf-form":"search"},e("input",{type:"search",name:"q","aria-label":t("Search menu","Поиск по меню"),placeholder:t("Search menu…","Поиск в меню…")})),u("menu",t("Search","Поиск"),"cf-mobile-search"),u("bag",[t("Bag","Корзина")," ",x("count","span")],"cf-bag"),e("a",{href:(p.site.meta.defaultLocale===(f?"en":"ru")?"":"/"+(f?"en":"ru"))+"/"+(Ae?Ae+"/":""),hreflang:t("ru","en")},t("RU","EN")),e("details",{class:"cf-mobile"},e("summary",{"aria-label":t("Open menu","Открыть меню")},"☰"),e("nav",null,Be))),e("div",{class:r==="home"?"cf-main cf-home":"cf-main cf-inner"},r==="home"?null:i("cf-heading"+(C.image?.src?" cf-heading-art":""),i("cf-heading-copy",u(r==="dish"?"menu":r==="cafe"?"locations":"",r==="dish"?t("Menu","Меню"):r==="cafe"?t("Locations","Кафе"):t("Home","Главная")),G(),$()),T(C.image,d(C.heading))),["pickup","bag","checkout","confirmation","status"].includes(r)?ze():null,je[r]?.(),M("notice")),e("footer",{class:"cf-footer"},e("nav",{"aria-label":t("Help and account","Помощь и аккаунт")},u("help","FAQ"),u("contact",t("Contact","Контакты")),u("account",v?t("My orders","Мои заказы"):t("Account","Аккаунт")),u("gifts",t("Gift cards","Подарочные карты")),u("lunch",t("Lunch builder","Сборщик обеда"))),e("p",null,l?t("Orders are confirmed by email. Prices and times are subject to confirmation.","Заказы подтверждаем по электронной почте. Цены и время уточняются при подтверждении."):t("Demo · Prices, times, stock and points are examples. Payments and notifications are simulated.","Демо · Цены, время, остатки и баллы приведены для примера. Оплата и уведомления симулируются.")),v?null:e("details",null,e("summary",null,t("About this screen","Об этом экране")),e("p",null,d(C.subheading)),e("p",null,t(...Ee[r]||Ee.home)))),e("script",{type:"application/json","data-cf-config":""},c(Me)),e("script",null,c(y)))}}const Je=`export function runCrumb() {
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
`,_e=`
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
`;let pe={hero:"UklGRgAAAABXRUJQVlA4IA==",pair:"UklGRgAAAABXRUJQVlA4IA==",soup:"UklGRgAAAABXRUJQVlA4IA==",bakery:"UklGRgAAAABXRUJQVlA4IA==",drink:"UklGRgAAAABXRUJQVlA4IA==",cafe:"UklGRgAAAABXRUJQVlA4IA==",catering:"UklGRgAAAABXRUJQVlA4IA==",pepper:"UklGRgAAAABXRUJQVlA4IA==",board:"UklGRgAAAABXRUJQVlA4IA==","market-cafe":"UklGRgAAAABXRUJQVlA4IA==","orchard-cafe":"UklGRgAAAABXRUJQVlA4IA=="};ye("src/catalogue/legacy/crumb-field/photos.js",()=>le(()=>import("./photos-PnmFxDqW.js"),__vite__mapDeps([6,4]),import.meta.url).then(e=>{pe=ve(pe,e.photos)}));const X="crumb-field",Ie=e=>"/assets/img/crumb-"+e+".webp",me=[["menu","Menu","Меню","Browse the local bakery menu.","Посмотрите меню выбранного кафе."],["locations","Cafés","Кафе","Find your neighbourhood bakery.","Найдите ближайшую пекарню."],["pickup","Pickup & delivery","Самовывоз и доставка","Choose a café, fulfilment method and time.","Выберите кафе, способ получения и время."],["lunch","Build your lunch","Соберите обед","Pair two dishes with a side.","Выберите два блюда и гарнир."],["bag","Your bag","Корзина","Review and update your order.","Проверьте состав заказа."],["checkout","Guest checkout","Гостевое оформление","Enter your contact details and send the order.","Введите контакты и отправьте заказ."],["confirmation","Order confirmation","Подтверждение заказа","Find your order number and pickup details.","Узнайте номер заказа и условия получения."],["status","Order status","Статус заказа","What happens after you send your order.","Что происходит после отправки заказа."],["catering","Catering","Кейтеринг","Plan a bakery spread for your guests.","Соберите угощение для гостей."],["catering-confirmation","Catering request","Заявка на кейтеринг","Review your selected spread and the estimated price.","Проверьте выбранный набор и предварительный расчёт."],["rewards","Field Rewards","Бонусы Field","How our rewards programme works.","Как устроена наша программа лояльности."],["account","Orders & favourites","Заказы и избранное","Your orders, favourites and the Bakery Pass.","Ваши заказы, избранное и абонемент Bakery Pass."],["history","Order history","История заказов","See orders placed on this device.","Посмотрите заказы, оформленные на этом устройстве."],["favorites","Favourites","Избранное","Return to your saved dishes.","Вернитесь к сохранённым блюдам."],["gifts","Gift cards","Подарочные карты","Order a digital gift card for someone special.","Закажите цифровую подарочную карту в подарок."],["help","Help & FAQ","Помощь и вопросы","Get help with ordering, allergens and fulfilment.","Узнайте об оформлении, аллергенах и получении заказа."],["contact","Contact","Контакты","Find café addresses and support.","Найдите адреса кафе и связь с поддержкой."]],fe=[["sandwiches","Sandwiches","Сэндвичи","Oven-baked bread and generous fillings.","Хлеб из печи и щедрые начинки.","hero"],["soups","Soups","Супы","Seasonal soups from our kitchen.","Сезонные супы из нашей кухни.","soup"],["bakery","Bakery & sweets","Выпечка и десерты","Flaky pastries baked every morning.","Слоёная выпечка каждое утро.","bakery"],["drinks","Drinks","Напитки","Espresso and milk, served hot or iced.","Эспрессо и молоко, горячие или со льдом.","drink"]],ge=[["garden-chicken","Garden Chicken Ciabatta","Чиабатта с курицей и рукколой","Roast chicken, arugula, tomatoes and lemon dressing.","Печёная курица, руккола, томаты и лимонная заправка.","sandwiches",9.5,"hero","market","Wheat, eggs","Пшеница, яйца"],["roasted-pepper","Roasted Pepper Ciabatta","Чиабатта с печёным перцем","Sweet peppers, white bean spread and arugula.","Сладкий перец, паста из белой фасоли и руккола.","sandwiches",8.75,"pepper","","Wheat","Пшеница"],["tomato-soup","Tomato & Oregano Soup","Томатный суп с орегано","Slow-roasted tomatoes, oregano and toasted bread.","Запечённые томаты, орегано и гренки.","soups",5.95,"soup","","Wheat","Пшеница"],["almond-pastry","Almond Morning Croissant","Миндальный круассан","Butter pastry filled with almond cream.","Слоёное тесто на сливочном масле с миндальным кремом.","bakery",3.95,"bakery","","Wheat, milk, eggs, almonds","Пшеница, молоко, яйца, миндаль"],["oat-latte","Maple Oat Latte","Овсяный латте с клёном","Espresso, oat drink and a hint of maple.","Эспрессо, овсяный напиток и немного кленового сиропа.","drinks",4.75,"drink","","Oats","Овёс"]],he=[["market","Market Street","Маркет-стрит","24 Market Street","Маркет-стрит, 24","08:00–18:00","08:00–18:00","11:30,12:00,12:30,13:00,14:00",!0,0],["riverside","Riverside","Риверсайд","8 Riverside Walk","Риверсайд-уок, 8","09:00–17:00","09:00–17:00","11:45,12:00,13:15,14:00",!0,.5],["orchard","Orchard Lane","Орчард-лейн","16 Orchard Lane","Орчард-лейн, 16","Closed today","Сегодня закрыто","",!1,0]],vt=1+me.length+fe.length+ge.length+he.length,U=(e,c,s,y="text",k=!1)=>({key:e,label:{en:c,ru:s},type:y,localized:k}),ee=U("title","Name","Название","text",!0),se=U("summary","Description","Описание","richtext",!0);function $e(e){const c={drink:[409,302],cafe:[1672,468],catering:[1672,469],pepper:[1536,510],board:[1536,508],"market-cafe":[1440,480],"orchard-cafe":[1440,480]},s=(r,a,f)=>{const[t,d]=c[r]||[887,443];return{src:Ie(r),alt:e(a,f),width:t,height:d}},y=(r,a,f,t,d)=>({id:"crumb-"+r,kind:"generic",label:e(a,f),fields:t,items:d.map(([l,B])=>({id:l,slug:l,draft:!1,data:B}))}),k={dish:["Add to bag","В корзину"],lunch:["Add to bag","В корзину"],cafe:["Order here","Заказать здесь"],pickup:["Save and continue to menu","Сохранить и открыть меню"],bag:["Guest checkout","Гостевое оформление"],checkout:["Pay in demo","Оплатить в демо"],confirmation:["Track order","Следить за заказом"],catering:["Send demo request","Отправить демо-заявку"],rewards:["Open your account","Открыть аккаунт"],gifts:["Create demo gift card","Создать демо-карту"]},p=(r,a,f,t,d,l=r,B)=>({slug:r,title:[a,f],description:[t,d],sections:[["hero",{variant:X,props:{crumbView:l,crumbItem:B,heading:e(a,f),subheading:e(t,d),...k[l]?{crumbCTA:e(...k[l])}:{},...["locations","catering","lunch","rewards","gifts"].includes(l)?{image:s({locations:"cafe",catering:"catering",lunch:"pair",rewards:"bakery",gifts:"drink"}[l],a,f)}:{},...l==="home"?{image:s("hero","Ciabatta on a ceramic plate","Чиабатта на керамической тарелке"),crumbLunch:s("pair","Sandwich and soup","Сэндвич и суп"),crumbCTA:e("Order pickup","Заказать самовывоз"),crumbLunchTitle:e("Create your perfect pair.","Соберите свой обед."),crumbLunchCopy:e("Choose a half sandwich, a cup of soup and a side.","Выберите половину сэндвича, суп и гарнир.")}:{}}}]]}),C=p("","Good food, close to home.","Вкусно. И рядом с домом.","Craft sandwiches, seasonal soups and fresh bakes from our bakery café.","Сэндвичи на свежем хлебе, сезонные супы и выпечка из нашей пекарни.","home");return{id:X,name:"CRUMB & FIELD",preset:"paper",noHeader:!0,forms:[],org:{email:"",phone:""},themePatch:{colors:{background:"#FAF5E8",surface:"#FFFCF4",text:"#202C17",primary:"#53692E",secondary:"#E9EAD5",accent:"#E2EF66",muted:"#4B5544"}},nav:me.slice(0,4).map(([r,a,f])=>["/"+r,a,f]),pages:[C,...me.map(r=>p(...r)),...fe.map(([r,a,f,t,d])=>p("menu-"+r,a,f,t,d,"category",r)),...ge.map(([r,a,f,t,d])=>p("dish-"+r,a,f,t,d,"dish",r)),...he.map(([r,a,f,t,d])=>p("cafe-"+r,a,f,"Bakery café at "+t+".","Кафе-пекарня по адресу "+d+".","cafe",r))],collections:[y("categories","Menu categories","Категории меню",[ee,se,U("image","Photo","Фото","image")],fe.map(([r,a,f,t,d,l])=>[r,{title:e(a,f),summary:e(t,d),image:s(l,a,f)}])),y("dishes","Dishes & drinks","Блюда и напитки",[ee,se,U("category","Category slug","Ключ категории"),U("price","Price, USD","Цена, USD","number"),U("image","Photo","Фото","image"),U("allergens","Allergens","Аллергены","text",!0),U("cafes","Café slugs, comma separated (blank = all)","Ключи кафе через запятую (пусто = все)"),U("active","Available","Доступно","boolean"),U("variants","Variants, Name | surcharge, one per line","Варианты, название | доплата, по строкам","richtext",!0),U("extras","Extras, Name | surcharge, one per line","Добавки, название | доплата, по строкам","richtext",!0)],ge.map(([r,a,f,t,d,l,B,w,v,L,u])=>[r,{title:e(a,f),summary:e(t,d),category:l,price:B,image:s(w,a,f),allergens:e(L,u),cafes:v,active:!0,variants:l==="drinks"?e(`Hot | 0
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
Дополнительный печёный перец | 0.75`):e("Herb dressing | 0.75","Соус с травами | 0.75")}])),y("cafes","Cafés & fulfilment","Кафе и получение",[ee,U("address","Address","Адрес","text",!0),U("hours","Hours","Часы","text",!0),U("slots","Times, comma separated","Интервалы через запятую"),U("delivery","Delivery enabled","Доставка доступна","boolean"),U("surcharge","Local price adjustment, USD","Местная надбавка, USD","number"),U("services","Services and pickup instructions","Услуги и правила выдачи","richtext",!0),U("image","Location photo","Фото кафе","image")],he.map(([r,a,f,t,d,l,B,w,v,L])=>[r,{title:e(a,f),address:e(t,d),hours:e(l,B),slots:w,delivery:v,surcharge:L,image:s({market:"market-cafe",orchard:"orchard-cafe"}[r]||"cafe",a,f),services:e("Counter pickup. Give the team your order number.","Самовывоз у стойки. Назовите номер заказа.")}])),y("sets","Catering sets","Наборы кейтеринга",[ee,se,U("price","Price per person","Цена за гостя","number"),U("minimum","Minimum guests","Минимум гостей","number"),U("lead","Lead time, days","Подготовка, дней","number"),U("image","Set photo","Фото набора","image")],[["field-board",{title:e("Field Lunch Board","Обеденный сет Field"),summary:e("Ciabatta halves, seasonal soup and little almond pastries.","Половинки чиабатты, сезонный суп и мини-круассаны."),price:15,minimum:8,lead:2,image:s("board","Field Lunch Board","Обеденный сет Field")}],["morning-board",{title:e("Bakery Breakfast","Завтрак из пекарни"),summary:e("Croissants, fruit and a flask of coffee.","Круассаны, фрукты и термос кофе."),price:11,minimum:6,lead:1,image:s("bakery","Bakery Breakfast","Завтрак из пекарни")}],["seasonal-board",{title:e("Seasonal Lunch","Сезонный обед"),summary:e("Roasted pepper ciabatta and the soup of the season.","Чиабатта с печёным перцем и сезонный суп."),price:13,minimum:8,lead:2,image:s("pepper","Seasonal Lunch","Сезонный обед")}]]),y("choices","Lunch options","Настройки обеда",[ee,U("group","Group: side or extra","Группа: side или extra"),U("price","Surcharge, USD","Доплата, USD","number")],[["bread",{title:e("Country bread","Деревенский хлеб"),group:"side",price:0}],["salad",{title:e("Leaf salad","Листовой салат"),group:"side",price:1.5}],["cheese",{title:e("Extra cheese","Дополнительный сыр"),group:"extra",price:1}]]),y("rules","Ordering & rewards rules","Правила заказа и бонусов",[ee,se,U("price","Amount","Сумма","number")],[["pair",{title:e("Lunch pair discount","Скидка на обед"),price:2.5}],["delivery",{title:e("Delivery fee","Тариф доставки"),summary:e("We deliver to ZIP 10001 and 10002.","Доставляем по индексам 10001 и 10002."),price:3.5}],["points",{title:e("Field Rewards","Бонусы Field"),summary:e("Earn 1 point per whole dollar on food.","Получайте 1 балл за каждый целый доллар стоимости блюд."),price:1}],["pass",{title:e("Bakery Pass","Абонемент Bakery Pass"),summary:e("Four coffees over 30 days.","Четыре кофе за 30 дней."),price:12}]])]}}const He=e=>{const c=(y,k,p,C="text",r=!1,a=160)=>({name:y,type:C,label:e(k,p),required:r,maxLength:a}),s=[e("Request sent. We will reply by email.","Заявка отправлена. Ответим по электронной почте.")];return[{id:"catering-request",submitLabel:e("Send request","Отправить заявку"),successMessage:s[0],endpoint:"",notifyEmail:"",fields:[c("set","Catering set","Набор"),c("guests","Guests","Гости","text",!0,10),c("date","Event date","Дата события","date",!0,20),c("method","Fulfilment","Получение","text",!1,40),c("name","Name","Имя","text",!0,90),c("email","Email","Электронная почта","email",!0,120),c("notes","Event details","Подробности","textarea",!1,500),c("estimate","Estimate to confirm","Предварительная сумма","text",!1,60)]},{id:"gift-card-request",submitLabel:e("Request gift card","Заказать подарочную карту"),successMessage:s[0],endpoint:"",notifyEmail:"",fields:[c("amount","Gift amount","Номинал","text",!0,20),c("recipient","Recipient email","Почта получателя","email",!0,120),c("name","Name","Имя","text",!0,90),c("email","Email","Электронная почта","email",!0,120),c("notes","Message for the recipient","Сообщение получателю","textarea",!1,500)]}]};function kt(e){const{b5:c,bx:s,S:y,bn:k,bX:p,cd:C,bL:r,bJ:a,lead:f}=e;if(c.some(v=>v.id===X))return;const t=f.withClient("(()=>{"+Je.replace(/^export /,"")+`
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",runCrumb,{once:true});else runCrumb();})();`),d=k.hero,l=Ve(p,C,_e,t);k.hero=(v,L)=>v.variant===X?l(v,L):d(v,L),y.hero.variants.push(X);for(const v of[["crumbCTA","Primary button label","Текст главной кнопки","text"],["crumbLunchTitle","Lunch headline","Заголовок сборщика","text"],["crumbLunchCopy","Lunch description","Описание сборщика","text"],["crumbLunch","Lunch photo","Фото обеда","image"]]){const[L,u,i,D]=v;y.hero.fields.push({key:L,label:{en:u,ru:i},kind:D,localized:D==="text",variants:[X]})}const B={id:X,category:"horeca",name:{en:"CRUMB & FIELD",ru:"CRUMB & FIELD"},lead:{formId:f.orderFormId},exports:["html","php"],description:{en:"Bakery café with local menus, a lunch pair builder and guest checkout.",ru:"Пекарня с локальными меню, сборщиком обеда и гостевым оформлением."},build(v){const L=v?.locales?.[0]==="ru"?"ru":"en",u=r(i=>({...$e(i),forms:[f.orderForm(i,{phone:!0}),...He(i)]}),{...v,locales:[L,L==="ru"?"en":"ru"]});u.layout.footer=null;for(const[i,D]of Object.entries(pe))u.assets.push({path:Ie(i),mime:"image/webp",data:D});return a(u)}},w=c.findIndex(v=>v.category==="horeca");c.splice(w<0?c.length:w,0,B),s!==c&&s.unshift(B)}const wt="prism-beauty",xt=[["skincare","Skincare","Уход за лицом"],["makeup","Makeup","Макияж"],["body","Hair & Body","Волосы и тело"],["brands","Brands","Бренды"],["new-in","New In","Новинки"],["deals","Deals","Предложения"]],Ke=[["water-cream","Hyaluronic Water Cream","Увлажняющий крем с гиалуроновой кислотой","veil-lab","skincare","hydration","hyaluronic-acid",18,"30|12;50|0","Lightweight gel cream for a simple daily routine.","Лёгкий гель-крем для ежедневного ухода.","Aqua, glycerin, sodium hyaluronate"],["vitamin-serum","Vitamin C Brightening Serum","Сыворотка с витамином C","day-works","skincare","radiance,texture","vitamin-c",24,"15|6;30|9","A lightweight serum for a fresh-looking finish.","Лёгкая сыворотка для ухода за тусклой кожей.","Aqua, glycerin, ascorbyl glucoside"],["barrier-cream","Ceramide Barrier Cream","Крем с церамидами","veil-lab","skincare","barrier,soothing","ceramides",20,"30|10;50|8","Rich cream with a soft finish.","Насыщенный крем с мягким финишем.","Aqua, glycerin, ceramide NP"],["daily-cleanser","Daily Soft Cleanser","Мягкое средство для умывания","veil-lab","skincare","barrier,blemish","glycerin",14,"75|7;150|12","A gentle rinse-off cleanser.","Мягкое смываемое средство для лица.","Aqua, glycerin, coco-glucoside"],["rose-mist","Rose Water Mist","Увлажняющий мист","day-works","skincare","hydration","glycerin",16,"50|6;100|0","A fine facial mist with a fresh finish.","Мелкодисперсный мист для лица.","Aqua, glycerin, rosa damascena flower water"],["body-lotion","Daily Body Lotion","Ежедневный лосьон для тела","day-works","body","hydration","ceramides",22,"100|12;200|4","A light lotion for everyday body care.","Лёгкий лосьон для ежедневного ухода за телом.","Aqua, glycerin, ceramide NP"],["soft-lip-tint","Soft Lip Tint","Тинт для губ","day-works","makeup","","",17,"6|10","A sheer wash of color for lips.","Полупрозрачный оттенок для губ.","Ricinus communis seed oil, candelilla wax, color pigments"]],St=[["hydration","Hydration","Увлажнение"],["radiance","Brightening","Сияние"],["blemish","Blemish Care","Уход за проблемной кожей"],["texture","Texture Care","Уход за текстурой кожи"],["soothing","Soothing","Успокаивающий уход"],["barrier","Barrier Care","Уход за защитным барьером"]],Ye=[["hyaluronic-acid","Hyaluronic acid","Гиалуроновая кислота","Explore products formulated with sodium hyaluronate.","Подборка средств с гиалуронатом натрия."],["vitamin-c","Vitamin C","Витамин C","Browse formulas with a vitamin C derivative.","Средства с производным витамина C."],["ceramides","Ceramides","Церамиды","Find ceramide formulas for face and body.","Средства с церамидами для лица и тела."],["glycerin","Glycerin","Глицерин","Discover everyday formulas with glycerin.","Средства с глицерином для ежедневного ухода."]],Qe=[["veil-lab","Veil Lab","Veil Lab","Simple face care with a focus on texture.","Базовый уход за лицом с акцентом на текстуры."],["day-works","Day Works","Day Works","Everyday products for face and body.","Ежедневные средства для лица и тела."]],Xe=[["build-a-routine","Build a simple routine","Соберите простой уход","Start with cleansing and a moisturizer. Compare textures and introduce one new product at a time.","Начните с очищения и увлажнения. Сравнивайте текстуры и вводите по одному новому средству."],["read-a-label","Read an ingredient label","Как читать состав","Use the ingredient directory to find formulas. Review the complete INCI list on each product.","Используйте справочник для поиска средств. Полный список INCI смотрите в карточке товара."]],Ct=[["","Find what fits your skin","Подберите уход для своей кожи","Discover skincare, makeup, hair & body essentials for your unique needs.","Найдите косметику и уход за лицом, волосами и телом под свои задачи.","home"],["finder","Skin Finder","Подбор ухода","Select a goal, ingredient and budget to see why each product matches.","Выберите задачу, ингредиент и бюджет. В выдаче видна причина подбора.","finder"],["skincare","Skincare","Уход за лицом","Compare cleansers, creams, serums and facial mists.","Сравните очищающие средства, кремы, сыворотки и мисты.","catalogue"],["body","Hair & Body","Волосы и тело","Explore everyday personal care.","Средства для ежедневного ухода.","catalogue"],["makeup","Makeup","Макияж","Browse color cosmetics and makeup essentials.","Декоративная косметика и средства для макияжа.","catalogue"],["new-in","New In","Новинки","Discover the latest additions to the demo catalogue.","Недавние поступления в демо-каталоге.","catalogue"],["deals","This Week’s Offers","Предложения недели","Explore this week’s curated selection.","Посмотрите тематическую подборку недели.","catalogue"],["search","Search","Поиск","Find a product, ingredient or brand.","Найдите средство, ингредиент или бренд.","catalogue"],["brands","Brands","Бренды","Browse the brands in the store.","Посмотрите бренды магазина.","directory"],["ingredients","Ingredients","Ингредиенты","Explore the ingredients used in the catalogue.","Изучите ингредиенты из каталога.","directory"],["guides","Guides","Гайды","Read practical guides and discover related products.","Читайте гайды и переходите к связанным товарам.","directory"],...Qe.map(([e,c,s,y,k])=>["brand-"+e,c,s,y,k,"brand",e]),...Ye.map(([e,c,s,y,k])=>["ingredient-"+e,c,s,y,k,"ingredient",e]),...Xe.map(([e,c,s,y,k])=>["guide-"+e,c,s,y,k,"guide",e]),...Ke.map(e=>["product-"+e[0],e[1],e[2],e[9],e[10],"product",e[0]]),["wishlist","Wishlist","Избранное","Come back to products you saved.","Вернитесь к сохранённым товарам.","wishlist"],["bag","Bag","Корзина","Review variants, quantities and the order total.","Проверьте варианты, количество и итог заказа.","bag"],["checkout","Guest checkout","Гостевое оформление","Enter contact and delivery details and try a demo payment.","Укажите контакты и адрес и попробуйте демо-оплату.","checkout"],["confirmation","Order confirmed","Подтверждение заказа","See your demo order reference and next step.","Посмотрите номер демо-заказа и следующий шаг.","confirmation"],["tracking","Track order","Отслеживание","Check the status of your demo order.","Проверьте статус демо-заказа.","tracking"],["delivery","Delivery","Доставка","Review the example shipping rates and lead times.","Посмотрите демонстрационные тарифы и сроки.","info"],["returns","Returns","Возвраты","Review example return eligibility and the return process.","Посмотрите пример условий и порядка возврата.","info"]],qt={home:["Open Skin Finder","Открыть подбор"],finder:["Choose a need and see matches","Выбрать задачу и открыть результаты"],catalogue:["Filter or open a product","Отфильтровать или открыть товар"],directory:["Open a collection","Открыть подборку"],product:["Choose an in-stock size","Выбрать доступный объём"],brand:["Browse brand products","Посмотреть товары бренда"],ingredient:["Browse formulas","Посмотреть средства"],guide:["Open related products","Открыть связанные товары"],wishlist:["Open a saved product","Открыть сохранённый товар"],bag:["Review quantities and continue","Проверить количество и продолжить"],checkout:["Try demo payment","Попробовать демо-оплату"],confirmation:["Open tracking","Перейти к отслеживанию"],tracking:["Review order status","Проверить статус заказа"],info:["Review terms","Проверить условия"]};let be="UklGRgAAAABXRUJQVlA4IA==";ye("src/catalogue/legacy/sprint/art.js",()=>le(()=>import("./art-CzOX1-iN.js"),__vite__mapDeps([7,4]),import.meta.url).then(e=>{be=ve(be,e.art)}));function Fe(e,c,s,y,k=p=>Object.entries(p).map(([C,r])=>C.replace(/[A-Z]/g,a=>"-"+a.toLowerCase())+":"+r).join(";")){const p={olive:[190,448,149,184],orange:[346,448,145,184],soap:[505,448,139,184],coffee:[655,448,145,184],pasta:[807,448,132,184],paper:[494,831,100,72]},C=[["Basket is empty.","Корзина пуста."],["Remove","Убрать"],["Add","Добавить"],["No products match your search.","По вашему запросу нет товаров."],["Demo order confirmed.","Демо-заказ оформлен."],["Last order loaded into the basket.","Последний заказ добавлен в корзину."]];return(r,a)=>{const f=r.props,t=String(a.locale||"").startsWith("ru"),d=(o,O)=>t?O:o,l=a.lead?a.lead("order-request"):null,B=l?C.map(([o,O])=>o==="Demo order confirmed."?["Order sent. We will confirm it by email. Delivery window:","Заказ отправлен, подтвердим его по электронной почте. Окно доставки:"]:[o,O]).concat([["The order was not sent. Your basket is still here — please try again.","Заказ не отправлен. Корзина сохранена — попробуйте ещё раз."]]):C,w=o=>new Intl.NumberFormat(t?"ru-RU":"en-US",{style:"currency",currency:"USD"}).format(o/100),v=e(a.h1Used?"h2":"h1",a.field(r,"heading"),a.text(r,"heading",f.heading));a.h1Used=!0;const L=f.image?.src?a.asset(f.image.src):"",u=(o,O,S,g,m)=>L?e("div",{class:"sprint-image",style:k({aspectRatio:`${S}/${g}`})},e("img",{src:L,alt:"",width:1536,height:1024,loading:m?"eager":"lazy",style:k({width:`${153600/S}%`,left:`${-100*o/S}%`,top:`${-100*O/g}%`})})):null,i=f.sprintPage||"",D=!["delivery","basket","buy-again"].includes(i),q=[["","Shop","Магазин"],["food","Groceries","Продукты"],["home","Household","Для дома"],["care","Care","Уход"],["delivery","Delivery","Доставка"],["basket","Basket","Корзина"],["buy-again","Buy again","Купить снова"]],T=a.site.collections.find(o=>o.id==="products")?.items||[],x=[["all","All products","Все товары"],["food","Food & groceries","Продукты"],["home","Household","Для дома"],["care","Personal care","Уход"]];return e("section",{class:"sprint","data-sprint":"","data-locale":t?"ru":"en","data-shop-id":a.site.id,"data-start-category":D&&i?i:"all","data-messages":JSON.stringify(B.map(([o,O])=>d(o,O))),"data-wb-section":a.editable?r.id:void 0},s?e("style",null,c(s)):null,e("header",{class:"sprint-bar"},e("a",{href:"#sprint-catalogue",class:"sprint-wordmark",...a.field(r,"eyebrow")},a.text(r,"eyebrow",f.eyebrow)),e("input",{type:"search","aria-label":d("Search products","Поиск товаров"),placeholder:d("Search products","Поиск товаров"),"data-search":""}),e("label",null,d("Delivery window","Окно доставки"),e("select",{"data-slot":""},...["18:00–20:00","20:00–22:00","10:00–12:00"].map((o,O)=>e("option",{value:String(O)},(O<2?d("Today","Сегодня"):d("Tomorrow","Завтра"))+" "+o))))),f.sprintRoutes?e("nav",{class:"sprint-pages","aria-label":d("Store pages","Страницы магазина")},...q.map(([o,O,S])=>e("a",{href:a.href("/"+o),"aria-current":i===o?"page":void 0},d(O,S)))):null,e("div",{class:"sprint-layout"},e("nav",{hidden:!D,"aria-label":d("Departments","Разделы")},...x.map(([o,O,S])=>e("button",{type:"button","data-category":o,"aria-pressed":String(o===(D&&i?i:"all"))},d(O,S)))),e("div",{class:"sprint-main",id:"sprint-catalogue"},e("div",{class:"sprint-banner"},v,!i||D?u(750,203,189,145,!0):null),D?e("h2",null,d("Essentials","Самое нужное")):null,e("p",a.field(r,"subheading"),a.text(r,"subheading",f.subheading)),e("div",{class:"sprint-grid",hidden:!D},...T.filter(o=>!o.draft).map(({id:o,slug:O,data:S})=>{const g=a.str(S.title),m=a.str(S.pack),E=Math.round(Number(S.price)*100),z=Math.floor(Number(S.stock)),j=Number.isSafeInteger(E)&&E>=0&&E<=1e8&&Number.isFinite(z)?Math.max(0,Math.min(99,z)):0,A=S.image?.src?e("img",{class:"sprint-product-image",src:a.asset(S.image.src),alt:a.str(S.image.alt),loading:"lazy"}):Object.hasOwn(p,O)?u(...p[O],!1):null;return e("article",{hidden:D&&!!i&&S.group!==i,"data-product":o,"data-group":S.group,"data-price":j?E:0,"data-limit":j,"data-name":g},A,e("h3",null,g),e("p",null,m),e("div",{class:"sprint-price"},e("strong",null,Number.isSafeInteger(E)&&E>=0?w(E):"—"),j?e("button",{type:"button","data-add":o,"aria-label":d("Add ","Добавить ")+g},"+"):e("span",null,d("Unavailable","Нет в наличии"))))})),e("p",{"data-no-results":"",hidden:!0},d("No products match your search.","По вашему запросу нет товаров.")),e("div",{class:"sprint-repeat",hidden:!D&&i!=="buy-again"},e("h2",null,d("Buy again","Купить снова")),e("p",{"data-repeat-description":""},l?d("Your last order from this browser will appear here.","Здесь появится ваш последний заказ из этого браузера."):d("Your latest demo order will appear here.","Здесь появится ваш последний демо-заказ.")),e("button",{type:"button","data-repeat":"",hidden:!0},d("Add last order","Добавить прошлый заказ")))),e("aside",{id:"sprint-basket","aria-labelledby":"sprint-basket-title",tabindex:"-1"},e("h2",{id:"sprint-basket-title"},d("Basket","Корзина")," (",e("span",{"data-count":""},"0"),")"),e("ul",{"data-lines":""}),e("p",{"data-empty":""},d("Basket is empty.","Корзина пуста.")),e("p",{class:"sprint-subtotal"},d("Subtotal","Подытог"),e("strong",{"data-total":""},w(0))),...l?[e("form",{class:"sprint-order","data-sprint-order":"",...l.attrs},...l.hidden,...[["name",d("Contact name","Контактное лицо"),"text",140,!0,"name"],["email",d("Email","Эл. почта"),"email",160,!0,"email"],["phone",d("Phone","Телефон"),"tel",40,!1,"tel"],["address",d("Delivery address","Адрес доставки"),"text",240,!0,"street-address"],["postcode",d("Postal code","Почтовый индекс"),"text",40,!1,"postal-code"]].map(([o,O,S,g,m,E])=>e("label",null,O,e("input",{type:S,name:o,maxlength:g,required:m,autocomplete:E}))),e("button",{type:"submit",disabled:!0,"data-checkout":""},d("Send order","Отправить заказ")),e("p",null,d("Payment is not taken online. We will confirm availability, delivery and payment by email.","Оплата на сайте не принимается. Наличие, доставку и оплату подтвердим по электронной почте.")))]:[e("button",{type:"button",disabled:!0,"data-checkout":""},d("Place demo order","Оформить демо-заказ")),e("p",null,d("Demonstration only. No payment or shipment.","Демонстрация. Без оплаты и отправки."))],e("p",{"data-status":"",role:"status",class:"sprint-status"}))),e("button",{type:"button",class:"sprint-mobile-basket","data-view-basket":""},d("View basket","Открыть корзину")," · ",e("span",{"data-mobile-total":""},w(0))),y?e("script",null,c(y)):null)}}Object.defineProperty(Fe,"toString",{value:()=>`function renderSprint(h, raw, css, script,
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
}`,configurable:!0});const Ze=`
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
`;function Pe(){for(const e of document.querySelectorAll("[data-sprint]:not([data-ready])")){let g=function(A){const h=Object.create(null);for(const[R,P]of Object.entries(A??{}))S(R)>0&&Number.isInteger(P)&&P>0&&(h[R]=Math.min(P,S(R)));return h},m=function(){if(x.slot=p.value,e.hasAttribute("data-export-state")){e.dispatchEvent(new CustomEvent("sprint-state",{detail:JSON.stringify(x)}));return}try{localStorage.setItem(O,JSON.stringify(x))}catch{}},E=function(){const A=k.value.trim().toLocaleLowerCase();let h=0;for(const P of c)P.hidden=T!=="all"&&P.dataset.group!==T||!P.dataset.name.toLocaleLowerCase().includes(A),P.hidden||h++;const R=e.querySelector("[data-no-results]");R.hidden=h>0||e.querySelector(".sprint-grid").hidden,R.textContent=w},z=function(A,h,R){const P=document.createElement("button");return P.type="button",P.dataset.change=A,P.dataset.delta=h,P.textContent=h>0?"+":"−",P.setAttribute("aria-label",R+" "+s.get(A).dataset.name),P.disabled=h>0&&x.items[A]>=S(A),P},j=function(){const A=document.activeElement,h=C.contains(A)&&A.dataset.change,R=h&&A.dataset.delta;let P=0,G=0;const $=Object.entries(x.items).map(([I,F])=>{const J=s.get(I),V=Number(J.dataset.price)*F;P+=V,G+=F;const H=document.createElement("li"),K=document.createElement("strong");K.textContent=J.dataset.name;const te=document.createElement("div"),ae=document.createElement("span");ae.textContent=F,te.append(z(I,-1,l),ae,z(I,1,B));const M=document.createElement("span");return M.textContent=q(V),H.append(K,te,M),H});C.replaceChildren(...$);for(const I of["[data-total]","[data-mobile-total]"])e.querySelector(I).textContent=q(P);e.querySelector("[data-count]").textContent=G,e.querySelector("[data-empty]").hidden=G>0,e.querySelector("[data-empty]").textContent=d,a.disabled=G===0||D,f.hidden=!Object.keys(x.last).length,e.querySelector("[data-repeat-description]").hidden=!f.hidden;for(const I of c){const F=I.querySelector("[data-add]");F&&(F.disabled=x.items[I.dataset.product]>=S(I.dataset.product))}if(h){const I=[...C.querySelectorAll("[data-change]:enabled")];(I.find(F=>F.dataset.change===h&&F.dataset.delta===R)||I.find(F=>F.dataset.change===h)||I[0]||r).focus({preventScroll:!0})}};e.dataset.ready="true";const c=[...e.querySelectorAll("[data-product]")],s=new Map(c.map(A=>[A.dataset.product,A])),y=[...e.querySelectorAll("[data-category]")],k=e.querySelector("[data-search]"),p=e.querySelector("[data-slot]"),C=e.querySelector("[data-lines]"),r=e.querySelector("aside"),a=e.querySelector("[data-checkout]"),f=e.querySelector("[data-repeat]"),t=e.querySelector("[data-status]"),[d,l,B,w,v,L,u]=JSON.parse(e.dataset.messages),i=a.form&&a.form.hasAttribute("data-lead")?a.form:null;let D=!1;const q=A=>new Intl.NumberFormat(e.dataset.locale==="ru"?"ru-RU":"en-US",{style:"currency",currency:"USD"}).format(A/100);let T=e.dataset.startCategory||"all",x={items:Object.create(null),last:{},slot:"0"};const o="sprint-shop-v1:"+location.pathname,O=e.dataset.shopId?"sprint-shop-v2:"+e.dataset.shopId:o,S=A=>Number(s.get(A)?.dataset.limit||0);try{const A=JSON.parse(e.dataset.exportState??(localStorage.getItem(O)||localStorage.getItem(o)));A&&typeof A=="object"&&(x={items:g(A.items),last:g(A.last),slot:A.slot})}catch{}[...p.options].some(A=>A.value===x.slot)&&(p.value=x.slot),e.addEventListener("click",A=>{const h=A.target.closest("button");if(!h||!e.contains(h))return;const{category:R,add:P,change:G,delta:$}=h.dataset;if(R){T=R;for(const F of y)F.setAttribute("aria-pressed",String(F===h));E();return}if(h.hasAttribute("data-view-basket")){r.focus();return}const I=P||G;if(s.has(I)){const F=Math.min(S(I),(x.items[I]||0)+(P?1:Number($)));F>0?x.items[I]=F:delete x.items[I],t.textContent=""}else if(h===a&&Object.keys(x.items).length){if(i)return;x.last={...x.items},x.items=Object.create(null),t.textContent=v+" "+p.selectedOptions[0].textContent,t.tabIndex=-1,t.focus({preventScroll:!0})}else if(h===f){for(const[F,J]of Object.entries(x.last))x.items[F]=Math.min(S(F),(x.items[F]||0)+J);t.textContent=L}else return;m(),j()}),i&&i.addEventListener("submit",A=>{if(A.preventDefault(),D||!Object.keys(x.items).length||typeof window.siteLead!="function")return;const h=I=>i.elements[I]?i.elements[I].value.trim():"",R={...x.items};let P=0;const G=Object.entries(R).map(([I,F])=>{const J=s.get(I),V=Number(J.dataset.price)*F;return P+=V,J.dataset.name+" × "+F+" · "+q(V)}),$=p.selectedOptions[0].textContent;D=!0,t.textContent="",j(),window.siteLead(i,{name:h("name"),email:h("email"),phone:h("phone"),address:h("address"),postcode:h("postcode"),order:G.concat(p.closest("label").firstChild.textContent+": "+$).join(`
`),total:q(P),_raw:JSON.stringify({items:R,slot:p.value,currency:"USD"})}).then(()=>{x.last=R,x.items=Object.create(null),t.textContent=v+" "+$,m()},()=>{t.textContent=u}).then(()=>{D=!1,j(),t.tabIndex=-1,t.focus({preventScroll:!0})})}),k.addEventListener("input",E),p.addEventListener("change",m),j()}}Object.defineProperty(Pe,"toString",{value:()=>`function runSprint() {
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
}`,configurable:!0});const et=[["olive","food","Extra Virgin Olive Oil","Оливковое масло","500 ml","500 мл",9.9],["orange","food","Blood Oranges","Красные апельсины","1 kg","1 кг",4.9],["soap","care","Hand Soap","Мыло для рук","500 ml","500 мл",6.5],["coffee","food","Coffee Beans","Кофе в зёрнах","500 g","500 г",12.9],["pasta","food","Fusilli","Паста фузилли","500 g","500 г",2.9],["paper","home","Toilet Paper","Туалетная бумага","12 rolls","12 рул.",8.5]],tt=[["","The daily shop.","Покупки на каждый день.","Food, home and personal care in one basket.","Продукты, товары для дома и уход в одной корзине."],["food","Food & groceries","Продукты","Stock up on everyday groceries.","Выберите продукты на каждый день."],["home","Household","Для дома","Browse household essentials.","Выберите повседневные товары для дома."],["care","Personal care","Уход","Browse personal care essentials.","Выберите товары для ухода."],["delivery","Delivery","Доставка","Choose an available delivery window at the top of the shop.","Выберите удобное окно доставки в верхней части магазина."],["basket","Basket","Корзина","Review quantities and send your order.","Проверьте количество товаров и отправьте заказ."],["buy-again","Buy again","Купить снова","Add the items from your most recent order.","Добавьте товары из последнего заказа."]],at="(() => {const run = ("+Pe.toString()+');if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run,{once:true});else run();})();';function Ot(e){const{b5:c,bx:s,S:y,bn:k,bX:p,cd:C,bL:r,bJ:a,lead:f}=e;if(c.some(w=>w.id==="sprint"))return;const t=k.hero,d=Fe(p,C,Ze,f.withClient(at));k.hero=(w,v)=>w.variant==="sprint"?d(w,v):t(w,v),y.hero.variants.push("sprint");const l={id:"sprint",category:"ecommerce",lead:{formId:f.orderFormId},name:{en:"SPRINT",ru:"SPRINT"},description:{en:"Daily essentials shop with quick add, a delivery window and repeat orders.",ru:"Магазин повседневных товаров с быстрым заказом, окном доставки и повтором покупок."},build(w){const v=r(L=>({...nt(L),forms:[f.orderForm(L,{address:!0,phone:!0})]}),w);return v.assets.push({path:"/assets/sprint-art.webp",mime:"image/webp",data:be}),a(v)}},B=c.findIndex(w=>w.category===l.category);c.splice(B===-1?c.length:B,0,l),s.unshift(l)}function nt(e){return{id:"sprint",name:"SPRINT",preset:"paper",adminPreset:"catalog",org:{email:"",phone:""},themePatch:{colors:{background:"#ffffff",surface:"#ffffff",text:"#11121a",primary:"#1616d8",muted:"#444752",secondary:"#f3f4f7",accent:"#e94506"},fonts:{heading:"system-sans",body:"system-sans"},container:1440},collections:[{id:"products",kind:"generic",label:e("Products","Товары"),fields:[{key:"title",label:e("Name","Название"),type:"text",localized:!0,required:!0},{key:"pack",label:e("Pack size","Фасовка"),type:"text",localized:!0},{key:"group",label:e("Category: food, home or care","Категория: food, home или care"),type:"text"},{key:"price",label:e("Price in USD","Цена в USD"),type:"number"},{key:"stock",label:e("Stock","Остаток"),type:"number"},{key:"image",label:e("Product photo","Фотография товара"),type:"image"}],items:et.map(([c,s,y,k,p,C,r])=>({id:c,slug:c,draft:!1,data:{title:e(y,k),pack:e(p,C),group:s,price:r,stock:24}}))}],nav:[],header:{variant:"default",attrs:{className:"sprint-outer-header",data:{}},props:{}},footer:{variant:"minimal",props:{text:e("SPRINT")}},pages:tt.map(([c,s,y,k,p])=>({slug:c,title:[s,y],description:[k,p],sections:[["hero",{variant:"sprint",props:{sprintPage:c,sprintRoutes:!0,heading:e(s,y),subheading:e(k,p),eyebrow:e("SPRINT","SPRINT"),image:{src:"/assets/sprint-art.webp",alt:e("SPRINT product photography","Фотографии товаров SPRINT"),width:1536,height:1024}}}]]}))}}const rt=[["phones","Phones","Смартфоны"],["cases","Cases","Чехлы"],["charging","Charging","Зарядки"],["audio","Audio","Аудио"],["new-in","New In","Новинки"]],At=[{id:"object",title:"OBJECT",summary:"Smartphones and everyday mobile essentials."}],it=[{id:"o3",title:"O3 Smartphone",category:"phones",price:949,photo:"phone",summary:"A 6.7-inch smartphone with additional storage.",detail:"OLED display; USB-C; 5G; Bluetooth 5.3.",fit:"Wall charger sold separately.",variants:"Silver|512 GB|3;Silver|1 TB|1",spec:"6.7 in|OLED|5200 mAh|512 GB / 1 TB|30 W",compat:""},{id:"o1",title:"O1 Smartphone",category:"phones",price:799,photo:"phone",summary:"A 6.7-inch smartphone in a silver finish.",detail:"OLED display; USB-C PD up to 27 W; 5G; Bluetooth 5.3.",fit:"Box includes a USB-C cable. Wall charger sold separately.",variants:"Silver|256 GB|4;Silver|512 GB|0;Graphite|256 GB|2",spec:"6.7 in|OLED|5000 mAh|256 / 512 GB|27 W",compat:""},{id:"o2",title:"O2 Smartphone",category:"phones",price:599,photo:"mini",summary:"A lightweight 6.6-inch smartphone.",detail:"OLED display; USB-C PD up to 20 W; 5G; Bluetooth 5.3.",fit:"Box includes a USB-C cable. Wall charger sold separately.",variants:"Lilac|128 GB|5;Lilac|256 GB|3",spec:"6.6 in|OLED|4600 mAh|128 / 256 GB|20 W",compat:""},{id:"clear-case",title:"Magnetic Clear Case",category:"cases",price:39,photo:"case",summary:"Transparent magnetic case for O1.",detail:"Clear TPU shell; raised camera lip; magnetic accessory ring.",fit:"Fits O1 only. Verify the exact model before buying.",variants:"Clear|-|5",compat:"o1|yes|Designed for the O1 camera and button positions.;o2|no|The camera opening does not match O2."},{id:"silicone-case",title:"Silicone Case",category:"cases",price:29,photo:"silicone",summary:"Soft-touch lilac case for O2.",detail:"Silicone exterior; microfiber lining; raised edges.",fit:"Fits O2 only.",variants:"Lilac|-|6",compat:"o2|yes|Designed for O2.;o1|no|The case dimensions do not match O1."},{id:"charger",title:"Fast Charger 30W",category:"charging",price:49,photo:"charger",summary:"A compact 30 W USB-C PD wall charger.",detail:"USB-C output; USB Power Delivery; 30 W maximum; US plug.",fit:"Cable sold separately. Phone determines the actual charging power.",variants:"White|-|8",compat:"o1|limited|O1 charges at up to 27 W.;o2|limited|O2 charges at up to 20 W."},{id:"cable",title:"USB-C Cable",category:"charging",price:19,photo:"cable",summary:"A durable 1.5 m USB-C cable.",detail:"USB-C to USB-C; 60 W maximum; USB 2.0 data.",fit:"Requires USB-C at both ends.",variants:"White|-|10",compat:"o1|yes|O1 uses USB-C.;o2|yes|O2 uses USB-C."},{id:"buds",title:"Wireless Earbuds",category:"audio",price:99,photo:"buds",summary:"Compact Bluetooth earbuds with a USB-C charging case.",detail:"Bluetooth; AAC and SBC; USB-C charging case.",fit:"Pair in the Bluetooth settings. App support varies by device.",variants:"White|-|3",compat:"o1|yes|Bluetooth audio supported.;o2|yes|Bluetooth audio supported."}].map(e=>({...e,brand:"object",details:e.detail})),ot=[{id:"seasonal",title:"The Mobile Collection",summary:"Silver finishes, clear cases and everyday mobile essentials.",products:"o1,clear-case,charger,buds"},{id:"shop-the-look",title:"Complete Your Setup",summary:"Build and price a mobile setup around your selected device.",products:"clear-case,silicone-case,charger,cable,buds"}],Bt=[["","Objects in Pockets","Shop the mobile collection.","home"],...rt.map(([e,c])=>[e,c,"Discover "+c.toLowerCase()+" for OBJECT MOBILE.","catalog"]),...it.map(e=>["product-"+e.id,e.title,e.summary,"product",e.id]),...ot.map(e=>[e.id,e.title,e.summary,e.id,e.id]),["compare","Compare smartphones","Compare up to three specifications side by side.","compare"],["compatibility","Find compatible accessories","Find protection, charging and audio for your exact phone.","compatibility"],["accessories-o1","O1 compatible accessories","Shop cases, charging and audio for O1 Smartphone.","compatibility","o1"],["accessories-o2","O2 compatible accessories","Find protection and charging for O2 Smartphone.","compatibility","o2"],["search","Search","Find smartphones and accessories by name or reference.","search"],["wishlist","Saved items","Revisit your saved smartphones and accessories.","wishlist"],["bag","Shopping bag","Review product configurations, availability and totals.","bag"],["checkout","Guest checkout","Enter your shipping details and send the order.","checkout"],["confirmation","Order confirmation","Review your order.","confirmation"],["tracking","Track your order","Check current example delivery status.","tracking"],["account","Orders & account","Orders sent from this browser.","account"],["delivery","Delivery","Read sample shipping rates and delivery estimates.","delivery"],["returns","Returns","See sample returns eligibility and instructions.","returns"],["warranty","Warranty","Review the example warranty terms for devices and accessories.","warranty"]],Le={Phones:"Смартфоны",Cases:"Чехлы",Charging:"Зарядки",Audio:"Аудио","New In":"Новинки","Discover phones for OBJECT MOBILE.":"Смартфоны OBJECT MOBILE.","Discover cases for OBJECT MOBILE.":"Чехлы OBJECT MOBILE.","Discover charging for OBJECT MOBILE.":"Зарядные устройства OBJECT MOBILE.","Discover audio for OBJECT MOBILE.":"Аудиоаксессуары OBJECT MOBILE.","Discover new in for OBJECT MOBILE.":"Новинки OBJECT MOBILE.","Smartphones and everyday mobile essentials.":"Смартфоны и мобильные аксессуары на каждый день.","O3 Smartphone":"Смартфон O3","O1 Smartphone":"Смартфон O1","O2 Smartphone":"Смартфон O2","Magnetic Clear Case":"Прозрачный магнитный чехол","Silicone Case":"Силиконовый чехол","Fast Charger 30W":"Быстрое зарядное устройство 30 Вт","USB-C Cable":"Кабель USB-C","Wireless Earbuds":"Беспроводные наушники","A 6.7-inch smartphone with additional storage.":"Смартфон с экраном 6,7 дюйма и увеличенной памятью.","A 6.7-inch smartphone in a silver finish.":"Смартфон с экраном 6,7 дюйма в серебристом корпусе.","A lightweight 6.6-inch smartphone.":"Лёгкий смартфон с экраном 6,6 дюйма.","Transparent magnetic case for O1.":"Прозрачный магнитный чехол для O1.","Soft-touch lilac case for O2.":"Сиреневый чехол с покрытием soft-touch для O2.","A compact 30 W USB-C PD wall charger.":"Компактное сетевое зарядное устройство USB-C PD на 30 Вт.","A durable 1.5 m USB-C cable.":"Прочный кабель USB-C длиной 1,5 м.","Compact Bluetooth earbuds with a USB-C charging case.":"Компактные Bluetooth-наушники с зарядным кейсом USB-C.","OLED display; USB-C; 5G; Bluetooth 5.3.":"OLED-дисплей; USB-C; 5G; Bluetooth 5.3.","OLED display; USB-C PD up to 27 W; 5G; Bluetooth 5.3.":"OLED-дисплей; USB-C PD до 27 Вт; 5G; Bluetooth 5.3.","OLED display; USB-C PD up to 20 W; 5G; Bluetooth 5.3.":"OLED-дисплей; USB-C PD до 20 Вт; 5G; Bluetooth 5.3.","Clear TPU shell; raised camera lip; magnetic accessory ring.":"Прозрачный корпус из TPU; бортик вокруг камеры; магнитное кольцо для аксессуаров.","Silicone exterior; microfiber lining; raised edges.":"Силиконовое покрытие; подкладка из микрофибры; приподнятые края.","USB-C output; USB Power Delivery; 30 W maximum; US plug.":"Выход USB-C; USB Power Delivery; максимум 30 Вт; американская вилка.","USB-C to USB-C; 60 W maximum; USB 2.0 data.":"USB-C — USB-C; максимум 60 Вт; передача данных USB 2.0.","Bluetooth; AAC and SBC; USB-C charging case.":"Bluetooth; AAC и SBC; зарядный кейс USB-C.","Wall charger sold separately.":"Сетевое зарядное устройство продаётся отдельно.","Box includes a USB-C cable. Wall charger sold separately.":"В комплекте кабель USB-C. Сетевое зарядное устройство продаётся отдельно.","Fits O1 only. Verify the exact model before buying.":"Подходит только для O1. Перед покупкой проверьте модель.","Fits O2 only.":"Подходит только для O2.","Cable sold separately. Phone determines the actual charging power.":"Кабель продаётся отдельно. Фактическую мощность зарядки определяет телефон.","Requires USB-C at both ends.":"Нужен разъём USB-C с обеих сторон.","Pair in the Bluetooth settings. App support varies by device.":"Подключите в настройках Bluetooth. Поддержка приложения зависит от устройства.","Designed for the O1 camera and button positions.":"Сделан под расположение камеры и кнопок O1.","The camera opening does not match O2.":"Вырез под камеру не подходит для O2.","Designed for O2.":"Сделан для O2.","The case dimensions do not match O1.":"Размеры чехла не подходят для O1.","O1 charges at up to 27 W.":"O1 заряжается мощностью до 27 Вт.","O2 charges at up to 20 W.":"O2 заряжается мощностью до 20 Вт.","O1 uses USB-C.":"У O1 разъём USB-C.","O2 uses USB-C.":"У O2 разъём USB-C.","Bluetooth audio supported.":"Поддерживается звук по Bluetooth.","The Mobile Collection":"Мобильная коллекция","Silver finishes, clear cases and everyday mobile essentials.":"Серебристые корпуса, прозрачные чехлы и мобильные аксессуары на каждый день.","Complete Your Setup":"Соберите комплект","Build and price a mobile setup around your selected device.":"Соберите комплект для своего устройства и узнайте его цену.","Objects in Pockets":"Вещи для кармана","Shop the mobile collection.":"Мобильная коллекция.","Compare smartphones":"Сравнение смартфонов","Compare up to three specifications side by side.":"Сравните характеристики до трёх моделей рядом.","Find compatible accessories":"Подбор совместимых аксессуаров","Find protection, charging and audio for your exact phone.":"Защита, зарядка и звук для вашей модели телефона.","O1 compatible accessories":"Аксессуары для O1","Shop cases, charging and audio for O1 Smartphone.":"Чехлы, зарядки и аудио для смартфона O1.","O2 compatible accessories":"Аксессуары для O2","Find protection and charging for O2 Smartphone.":"Защита и зарядка для смартфона O2.",Search:"Поиск","Find smartphones and accessories by name or reference.":"Ищите смартфоны и аксессуары по названию или артикулу.","Saved items":"Избранное","Revisit your saved smartphones and accessories.":"Сохранённые смартфоны и аксессуары.","Shopping bag":"Корзина","Review product configurations, availability and totals.":"Проверьте конфигурации, наличие и сумму заказа.","Guest checkout":"Оформление без регистрации","Enter your shipping details and send the order.":"Введите данные доставки и отправьте заказ.","Order confirmation":"Подтверждение заказа","Review your order.":"Детали вашего заказа.","Track your order":"Отследить заказ","Check current example delivery status.":"Текущий примерный статус доставки.","Orders & account":"Заказы и аккаунт","Orders sent from this browser.":"Заказы, отправленные из этого браузера.",Delivery:"Доставка","Read sample shipping rates and delivery estimates.":"Примерные тарифы и сроки доставки.",Returns:"Возврат","See sample returns eligibility and instructions.":"Пример правил и порядка возврата.",Warranty:"Гарантия","Review the example warranty terms for devices and accessories.":"Пример гарантийных условий для устройств и аксессуаров.","Silver O1 Smartphone":"Серебристый смартфон O1","Clear magnetic case":"Прозрачный магнитный чехол","OBJECT MOBILE products":"Товары OBJECT MOBILE","OBJECT MOBILE brands":"Бренды OBJECT MOBILE","OBJECT MOBILE collections":"Подборки OBJECT MOBILE","Product name":"Название товара","Product introduction":"Описание товара","Brand slug":"Slug бренда","Category (phones, cases, charging, audio)":"Категория (phones, cases, charging, audio)","Price in USD":"Цена в долларах","Product photo":"Фото товара","Optional gallery photo":"Дополнительное фото","Material or dimensions":"Материал или размеры","Fit and measurements":"Совместимость и комплектация","Display|Panel|Battery|Storage|Charging":"Экран|Матрица|Аккумулятор|Память|Зарядка","Model slug|yes, limited or no|Reason":"Slug модели|yes, limited или no|Причина","Colour|Memory|Stock; use - for accessories":"Цвет|Память|Остаток; «-» для аксессуаров","Release status (upcoming, live, sold-out)":"Статус релиза (upcoming, live, sold-out)","Release time in ISO-8601":"Время релиза в ISO-8601","Brand name":"Название бренда","Brand description":"Описание бренда","Collection title":"Название подборки","Collection description":"Описание подборки","Comma-separated product slugs":"Slug товаров через запятую"},Et={Silver:"Серебристый",Graphite:"Графитовый",Lilac:"Сиреневый",Clear:"Прозрачный",White:"Белый"},Lt=e=>String(e).replace(/(\d)\.(\d)/g,"$1,$2").replace(/ in\b/g," дюйма").replace(/ mAh\b/g," мА·ч").replace(/ GB\b/g," ГБ").replace(/ TB\b/g," ТБ").replace(/ W\b/g," Вт"),Dt=e=>Object.hasOwn(Le,e)?Le[e]:e,st=[["new-in","New In","Новинки"],["clothing","Clothing","Одежда"],["footwear","Footwear","Обувь"],["accessories","Accessories","Аксессуары"],["brands","Brands","Бренды"],["releases","Releases","Релизы"]],lt=[{id:"common-track",title:"Common Track",summary:"City sportswear with easy layers and practical details."},{id:"mile-studio",title:"Mile Studio",summary:"Retro running silhouettes built for everyday outfits."},{id:"carry-system",title:"Carry System",summary:"Compact sports accessories for city movement."}],De=[{id:"mesh-runner",title:"Mesh Runner 02",brand:"mile-studio",category:"footwear",price:145,photo:"runner",summary:"An off-white mesh runner for everyday wear.",details:"Mesh upper · rubber outsole · removable insole",fit:"EU 42 sample foot length 265 mm. Measure both feet.",variants:"Chalk|40|4;Chalk|41|3;Chalk|42|0;Chalk|43|2;Chalk|44|2",release:"live"},{id:"retro-runner",title:"Suede Track Runner",brand:"mile-studio",category:"footwear",price:95,photo:"retro",summary:"A burgundy suede sneaker with a low-profile sole.",details:"Suede upper · rubber outsole · low profile",fit:"EU 42 sample foot length 265 mm.",variants:"Burgundy|40|1;Burgundy|41|3;Burgundy|42|5;Burgundy|43|2",release:""},{id:"track-jacket",title:"Taped Track Jacket",brand:"common-track",category:"clothing",price:110,photo:"jacket",summary:"A forest-green track top with contrast tape.",details:"Double-knit jersey · full zip · zipped pockets",fit:"Brand size M: chest 108 cm, back length 67 cm, sleeve 64 cm.",variants:"Forest|S|2;Forest|M|4;Forest|L|1;Forest|XL|0",release:""},{id:"running-shorts",title:"Transit Running Shorts",brand:"common-track",category:"clothing",price:75,photo:"shorts",summary:"Lightweight running shorts for warmer training sessions.",details:"Quick-drying woven fabric · drawcord waist",fit:"Brand size M: waist 76–84 cm, inseam 13 cm.",variants:"Stone|S|3;Stone|M|3;Stone|L|4",release:""},{id:"sense-cap",title:"Vent Cap",brand:"carry-system",category:"accessories",price:40,photo:"cap",summary:"A pale running cap with ventilated side panels.",details:"Adjustable strap · head circumference 54–61 cm",fit:"One adjustable size.",variants:"Cloud|-|4",release:"upcoming",releaseDate:"2027-01-22T09:00:00Z"},{id:"crossbody",title:"Transit Crossbody",brand:"carry-system",category:"accessories",price:65,photo:"bag",summary:"A compact black everyday sports bag.",details:"25 × 16 × 8 cm · 3 L · adjustable shoulder strap",fit:"Fits phone, keys and a slim wallet.",variants:"Black|-|5",release:""},{id:"archive-runner",title:"Archive Track Runner",brand:"mile-studio",category:"footwear",price:115,photo:"retro",summary:"An archive edition of the suede track silhouette.",details:"Suede upper · rubber outsole",fit:"EU 42 sample foot length 265 mm.",variants:"Wine|41|0;Wine|42|0;Wine|43|0",release:"sold-out",releaseDate:"2026-11-28T09:00:00Z"}],ct=[{id:"seasonal",title:"A New Season in Motion",summary:"Retro runners, track layers and practical carry for a city in motion.",products:"retro-runner,track-jacket,crossbody"},{id:"shop-the-look",title:"Shop the Look",summary:"Build a city sportswear outfit and choose each variant separately.",products:"retro-runner,track-jacket,crossbody"}],Rt=[["","A New Season in Motion","Sport and everyday style, from retro trainers and track layers to practical carry.","home"],...st.map(([e,c],s)=>[e,c,["Browse the latest arrivals in sportswear, footwear and everyday carry.","Find track jackets, lightweight layers and running shorts by brand and size.","Shop retro trainers and athletic shoes by EU size and availability.","Discover caps, crossbody bags and everyday carry accessories.","Explore the independent sportswear, footwear and accessory labels in our catalogue.","See forthcoming, available and archived FIELD STANDARD releases."][s],s<4?"catalog":e]),...lt.map(e=>["brand-"+e.id,e.title,e.summary,"brand",e.id]),...De.map(e=>["product-"+e.id,e.title,e.summary,"product",e.id]),...De.filter(e=>e.release).map(e=>["launch-"+e.id,e.title+" release",e.summary+" See the release status and sizes.","launch",e.id]),["search","Search","Find products by name, brand or product reference.","search"],["new-and-noteworthy","New & Noteworthy","Discover this week’s new sportswear and footwear picks.","catalog"],...ct.map(e=>[e.id,e.id==="seasonal"?"Seasonal collection: "+e.title:e.title,e.summary,e.id,e.id]),["wishlist","Saved items","Keep your favourite products together.","wishlist"],["bag","Shopping bag","Review selected sizes, availability and order totals.","bag"],["checkout","Guest checkout","Check your delivery details and send the order.","checkout"],["confirmation","Order confirmation","Your order and its items.","confirmation"],["tracking","Track your order","See the status of your order.","tracking"],["account","Orders & account","Review orders placed in this browser session.","account"],["delivery","Delivery","Read the example shipping rates and fulfilment information.","delivery"],["returns","Returns","Read example returns instructions and item eligibility.","returns"],["size-guide","Size & fit","Learn how to measure footwear and apparel for this example range.","size-guide"]],re={"New In":"Новинки",Clothing:"Одежда",Footwear:"Обувь",Accessories:"Аксессуары",Brands:"Бренды",Releases:"Релизы","City sportswear with easy layers and practical details.":"Городская спортивная одежда: лёгкие слои и практичные детали.","Retro running silhouettes built for everyday outfits.":"Беговые ретро-силуэты для повседневных образов.","Compact sports accessories for city movement.":"Компактные спортивные аксессуары для жизни в городе.","Mesh Runner 02":"Кроссовки Mesh Runner 02","Suede Track Runner":"Замшевые кроссовки Track Runner","Taped Track Jacket":"Олимпийка с лампасами","Transit Running Shorts":"Беговые шорты Transit","Vent Cap":"Кепка Vent","Transit Crossbody":"Сумка через плечо Transit","Archive Track Runner":"Кроссовки Archive Track Runner","An off-white mesh runner for everyday wear.":"Беговые кроссовки из сетки цвета слоновой кости на каждый день.","A burgundy suede sneaker with a low-profile sole.":"Бордовые замшевые кеды на низкой подошве.","A forest-green track top with contrast tape.":"Олимпийка цвета хвои с контрастными лампасами.","Lightweight running shorts for warmer training sessions.":"Лёгкие беговые шорты для тренировок в тёплую погоду.","A pale running cap with ventilated side panels.":"Светлая беговая кепка с вентилируемыми боковыми вставками.","A compact black everyday sports bag.":"Компактная чёрная спортивная сумка на каждый день.","An archive edition of the suede track silhouette.":"Архивное издание замшевой модели Track.","Mesh upper · rubber outsole · removable insole":"Верх из сетки · резиновая подошва · съёмная стелька","Suede upper · rubber outsole · low profile":"Замшевый верх · резиновая подошва · низкий профиль","Double-knit jersey · full zip · zipped pockets":"Плотный двойной трикотаж · молния во всю длину · карманы на молнии","Quick-drying woven fabric · drawcord waist":"Быстросохнущая ткань · пояс на кулиске","Adjustable strap · head circumference 54–61 cm":"Регулируемый ремешок · обхват головы 54–61 см","25 × 16 × 8 cm · 3 L · adjustable shoulder strap":"25 × 16 × 8 см · 3 л · регулируемый плечевой ремень","Suede upper · rubber outsole":"Замшевый верх · резиновая подошва","EU 42 sample foot length 265 mm. Measure both feet.":"EU 42 — пример: длина стопы 265 мм. Измерьте обе стопы.","EU 42 sample foot length 265 mm.":"EU 42 — пример: длина стопы 265 мм.","Brand size M: chest 108 cm, back length 67 cm, sleeve 64 cm.":"Размер бренда M: обхват груди 108 см, длина по спинке 67 см, рукав 64 см.","Brand size M: waist 76–84 cm, inseam 13 cm.":"Размер бренда M: талия 76–84 см, длина по внутреннему шву 13 см.","One adjustable size.":"Один регулируемый размер.","Fits phone, keys and a slim wallet.":"Вмещает телефон, ключи и тонкий кошелёк.","A New Season in Motion":"Новый сезон в движении","Retro runners, track layers and practical carry for a city in motion.":"Ретро-кроссовки, спортивные слои и практичные сумки для города в движении.","Shop the Look":"Собрать образ","Build a city sportswear outfit and choose each variant separately.":"Соберите городской спортивный образ и выберите вариант каждой вещи отдельно.","Sport and everyday style, from retro trainers and track layers to practical carry.":"Спорт и повседневный стиль: ретро-кроссовки, спортивные слои и практичные сумки.","Browse the latest arrivals in sportswear, footwear and everyday carry.":"Новые поступления спортивной одежды, обуви и повседневных сумок.","Find track jackets, lightweight layers and running shorts by brand and size.":"Олимпийки, лёгкие слои и беговые шорты — с выбором по бренду и размеру.","Shop retro trainers and athletic shoes by EU size and availability.":"Ретро-кроссовки и спортивная обувь с выбором по размеру EU и наличию.","Discover caps, crossbody bags and everyday carry accessories.":"Кепки, сумки через плечо и аксессуары на каждый день.","Explore the independent sportswear, footwear and accessory labels in our catalogue.":"Независимые марки спортивной одежды, обуви и аксессуаров в нашем каталоге.","See forthcoming, available and archived FIELD STANDARD releases.":"Будущие, доступные и архивные релизы FIELD STANDARD."," release":" — релиз"," See the release status and sizes.":" Статус релиза и доступные размеры.",Search:"Поиск","Find products by name, brand or product reference.":"Ищите товары по названию, бренду или артикулу.","New & Noteworthy":"Новое и заметное","Discover this week’s new sportswear and footwear picks.":"Новинки недели: спортивная одежда и обувь.","Seasonal collection: ":"Сезонная коллекция: ","Saved items":"Избранное","Keep your favourite products together.":"Все понравившиеся товары в одном месте.","Shopping bag":"Корзина","Review selected sizes, availability and order totals.":"Проверьте размеры, наличие и сумму заказа.","Guest checkout":"Оформление без регистрации","Check your delivery details and send the order.":"Проверьте данные доставки и отправьте заказ.","Order confirmation":"Подтверждение заказа","Your order and its items.":"Ваш заказ и его состав.","Track your order":"Отследить заказ","See the status of your order.":"Статус вашего заказа.","Orders & account":"Заказы и аккаунт","Review orders placed in this browser session.":"Заказы, оформленные в этой сессии браузера.",Delivery:"Доставка","Read the example shipping rates and fulfilment information.":"Примерные тарифы и условия доставки.",Returns:"Возврат","Read example returns instructions and item eligibility.":"Пример правил возврата и требований к товарам.","Size & fit":"Размеры и посадка","Learn how to measure footwear and apparel for this example range.":"Как подобрать размер обуви и одежды из ассортимента этого примера.","Track jacket from the seasonal collection":"Олимпийка из сезонной коллекции","Off-white mesh runner":"Кроссовки из сетки цвета слоновой кости","FIELD STANDARD products":"Товары FIELD STANDARD","FIELD STANDARD brands":"Бренды FIELD STANDARD","FIELD STANDARD collections":"Подборки FIELD STANDARD","Product name":"Название товара","Product introduction":"Описание товара","Brand slug":"Slug бренда","Category (clothing, footwear, accessories)":"Категория (clothing, footwear, accessories)","Price in GBP":"Цена в фунтах","Product photo":"Фото товара","Optional gallery photo":"Дополнительное фото","Material or dimensions":"Материал или размеры","Fit and measurements":"Посадка и мерки","Colour|Size|Stock; use - for one size":"Цвет|Размер|Остаток; «-» — один размер","Release status (upcoming, live, sold-out)":"Статус релиза (upcoming, live, sold-out)","Release time in ISO-8601":"Время релиза в ISO-8601","Brand name":"Название бренда","Brand description":"Описание бренда","Collection title":"Название подборки","Collection description":"Описание подборки","Comma-separated product slugs":"Slug товаров через запятую"},It={Chalk:"Меловой",Burgundy:"Бордовый",Forest:"Хвойный",Stone:"Каменный",Cloud:"Облачный",Black:"Чёрный",Wine:"Винный"},ue=e=>{if(Object.hasOwn(re,e))return re[e];const c=/^(.*) release$/.exec(e);if(c)return ue(c[1])+re[" release"];const s=/^(.*) See the release status and sizes\.$/.exec(e);if(s)return ue(s[1])+re[" See the release status and sizes."];const y=/^Seasonal collection: (.*)$/.exec(e);return y?re["Seasonal collection: "]+ue(y[1]):e};function Te(e,c,s,y,k){return(p,C)=>{const r=p.props.forgePage||"",a=(g,m)=>String(C.locale||"").startsWith("ru")?m:g,f=C.lead?C.lead("quote-request"):null,t=(g,m,E,z)=>f?a(E,z):a(g,m),d=(g,m,...E)=>e(g,{class:m},...E),l=(g,m,E,z={})=>e("a",{href:C.href("/"+g),class:E,...z},m),B=(g,m,E={})=>e("button",{type:"button",class:"ff-btn","data-ff-action":g,...E},m),w=(g,...m)=>d("section","ff-panel",e("h2",null,g),...m),v=(...g)=>d("div","ff-grid",...g),L=(g,m,E={})=>e("label",null,m,e("input",{name:g,required:!0,...E})),u=(g,m)=>L(g,m,{type:"number",min:"0.01",step:"any"}),i=[["pallet",a("Palletizing","Палетирование"),a("Build stable pallet loads for dispatch.","Формирует устойчивые паллеты для отгрузки.")],["depallet",a("Depalletizing","Депалетирование"),a("Feed cartons from inbound pallets.","Подаёт короба с входящих паллет на линию.")],["pack",a("Case packing","Упаковка в короба"),a("Load products into shipping cases.","Укладывает продукцию в транспортные короба.")]],D=i.find(([g])=>r===g),q=(g=a("Configure","Подобрать"),m="")=>l("configure",g,"ff-btn",m?{"data-ff-family":m}:{}),T=e("svg",{viewBox:"0 0 640 310",role:"img","aria-label":t("Demonstration floor plan with conveyor, robot and pallet zone","Демонстрационная схема цеха: конвейер, робот и зона паллет","Example floor plan with conveyor, robot and pallet zone","Пример схемы цеха: конвейер, робот и зона паллет")},e("rect",{x:45,y:54,width:550,height:210,fill:"#111b2b",stroke:"#a5bad1","stroke-dasharray":"8 5"}),e("rect",{x:63,y:139,width:165,height:45,fill:"#193e9c",stroke:"#bac8df"}),e("circle",{cx:306,cy:157,r:56,fill:"#c54b00",stroke:"#ffb27a"}),e("rect",{x:417,y:114,width:136,height:86,fill:"#193e9c",stroke:"#bac8df"}),...[[65,129,a("INFEED","ПОДАЧА")],[285,163,a("ROBOT","РОБОТ")],[420,103,a("PALLET ZONE","ЗОНА ПАЛЛЕТ")],[45,293,t("DEMO · NOT TO SCALE","ДЕМО · НЕ В МАСШТАБЕ","ILLUSTRATIVE · NOT TO SCALE","ИЛЛЮСТРАЦИЯ · НЕ В МАСШТАБЕ")]].map(([g,m,E])=>e("text",{x:g,y:m,fill:"#fff","font-size":16},E))),x=e("p",{"data-ff-status":"",role:"status"}),o={"":()=>v(w(a("Systems","Системы"),e("p",null,a("Choose a family for your end-of-line operation.","Выберите тип оборудования для конца линии.")),l("systems",a("Browse systems","Смотреть системы"),"ff-btn")),w(a("Start with your line","Начните с вашей линии"),e("p",null,a("Enter the product, target rate and floor space to get a preliminary specification.","Укажите продукт, целевую производительность и площадь, чтобы получить предварительную спецификацию.")),q(a("Configure your cell","Подобрать ячейку"))),w(a("Project planning","Планирование проекта"),l("layout",a("Layout drawing","Схема размещения")),l("requirements",a("Requirements checklist","Чек-лист требований")))),systems:()=>v(...i.map(([g,m,E])=>w(m,e("img",{src:k,alt:a("Illustrative robotic handling cell","Иллюстрация роботизированной ячейки"),loading:"lazy"}),e("p",null,E),l(g,a("View system","Подробнее о системе"),"ff-btn")))),configure:()=>e("form",{"data-ff-config":"",class:"ff-panel"},v(e("label",null,a("Equipment family","Тип оборудования"),e("select",{name:"family",required:!0},e("option",{value:""},a("Select family","Выберите тип")),...i.map(([g,m])=>e("option",{value:g},m)))),u("rate",a("Throughput · cases/min","Производительность · коробов/мин")),u("length",a("Load length · mm","Длина груза · мм")),u("width",a("Load width · mm","Ширина груза · мм")),u("height",a("Load height · mm","Высота груза · мм")),u("weight",a("Load weight · kg","Масса груза · кг")),u("palletLength",a("Pallet length · mm","Длина паллеты · мм")),u("palletWidth",a("Pallet width · mm","Ширина паллеты · мм")),u("floorLength",a("Available floor length · m","Доступная длина площадки · м")),u("floorWidth",a("Available floor width · m","Доступная ширина площадки · м"))),e("div",{hidden:!0,"data-ff-conflict":"",class:"ff-alert",role:"alert"},e("h2",null,a("Configuration incompatible","Конфигурация не подходит")),e("ul",{"data-ff-reasons":""}),l("request-quote",a("Ask an engineer","Спросить инженера"),"ff-btn",{"data-ff-consult":""})),e("button",{class:"ff-btn",type:"submit"},a("Check configuration","Проверить конфигурацию")),l("specification",a("View result","Смотреть результат"),"ff-receipt-link",{"data-ff-result":"",hidden:!0})),specification:()=>w(a("Preliminary specification","Предварительная спецификация"),e("pre",{"data-ff-spec":""}),e("p",null,t("Demonstration only. Confirm layout, safety clearance and performance with an engineer.","Только для демонстрации. Размещение, зоны безопасности и производительность подтверждает инженер.","Preliminary. Layout, safety clearance and performance are confirmed by an engineer.","Предварительно. Размещение, зоны безопасности и производительность подтверждает инженер.")),l("configure",a("Edit inputs","Изменить параметры")),l("layout",a("View drawing","Смотреть схему")),l("requirements",a("Check requirements","Проверить требования")),B("spec",a("Save specification","Сохранить спецификацию")),l("request-quote",a("Request quote","Запросить предложение"),"ff-btn",{"data-ff-quote":""})),layout:()=>w(a("Illustrative cell plan","Схема ячейки (пример)"),T,e("p",null,a("The diagram shows relative equipment positions. Access and safety distances require site validation.","Схема показывает взаимное расположение оборудования. Проходы и безопасные расстояния проверяются на объекте.")),B("layout",t("Download demonstration drawing","Скачать демонстрационную схему","Download reference drawing","Скачать справочную схему")),l("specification",a("Back to specification","К спецификации"))),requirements:()=>w(a("Integration checklist","Чек-лист интеграции"),...[a("Floor and anchoring","Пол и анкерное крепление"),a("Load samples and SKU list","Образцы грузов и список SKU"),a("Power and compressed air","Электропитание и сжатый воздух"),a("Conveyor and controls handoff","Стыковка с конвейером и системой управления"),a("Operator access and guarding","Доступ оператора и ограждения"),a("Service clearance","Зоны для обслуживания")].map((g,m)=>e("label",{class:"ff-check"},e("input",{type:"checkbox","data-ff-check":String(m)}),g)),B("requirements",a("Save checklist","Сохранить чек-лист")),l("specification",a("Back to specification","К спецификации"))),resources:()=>v(w(a("Planning","Планирование"),l("layout",t("Demonstration drawing","Демонстрационная схема","Layout drawing","Схема размещения")),l("requirements",a("Integration checklist","Чек-лист интеграции"))),w(a("Application guides","Отраслевые решения"),l("food-beverage",a("Food & beverage","Пищевая промышленность и напитки")),l("high-mix-palletizing",a("High-mix palletizing","Палетирование при частой смене SKU")),l("food-plant-case",a("Food plant application case","Кейс пищевого производства")),l("distribution-case",a("Distribution center case","Кейс распределительного центра")))),service:()=>v(...[[a("Installation","Монтаж"),"Installation"],[a("Commissioning","Пусконаладка"),"Commissioning"],[a("Operator training","Обучение операторов"),"Operator training"],[a("Preventive maintenance","Плановое обслуживание"),"Preventive maintenance"]].map(([g,m])=>w(g,e("p",null,a("Include your system and site requirements in a service enquiry.","Укажите в заявке систему и требования площадки.")),l("request-quote",a("Request service","Заказать сервис"),"ff-btn",{"data-ff-service":a(m,g)})))),"food-beverage":()=>v(w(a("Food & beverage applications","Решения для пищевой промышленности и напитков"),e("p",null,a("Plan case packing and palletizing around cleaning procedures, line integration and mixed SKUs.","Планируйте упаковку и палетирование с учётом санитарной обработки, интеграции с линией и смешанного ассортимента.")),l("food-plant-case",a("View food plant case","Кейс пищевого производства")),q(a("Configure for this industry","Подобрать для отрасли"))),w(a("Site readiness","Готовность площадки"),l("requirements",a("Review integration requirements","Требования к интеграции")))),"high-mix-palletizing":()=>v(w(a("High-mix palletizing","Палетирование при частой смене SKU"),e("p",null,a("Validate carton sizes, SKU changeovers, pallet patterns and peak case rate before selecting a cell.","Перед выбором ячейки проверьте размеры коробов, переналадки между SKU, схемы укладки и пиковую производительность.")),l("pallet",a("View palletizing system","Система палетирования")),q(a("Configure palletizing","Подобрать палетайзер"),"pallet")),w(a("Layout options","Варианты размещения"),l("layout",a("View illustrative cell plan","Схема ячейки (пример)")))),"food-plant-case":()=>v(w(t("Demonstration · packaged food plant","Демонстрация · производство упакованных продуктов","Example · packaged food plant","Пример · производство упакованных продуктов"),e("p",null,a("Infeed → carton inspection → robotic stacking → outbound pallets. Check space for changeovers and cleaning.","Подача → контроль коробов → роботизированная укладка → отгрузочные паллеты. Предусмотрите место для переналадки и санитарной обработки.")),l("food-beverage",a("Food & beverage automation","Автоматизация пищевых производств")),q(a("Configure a similar line","Подобрать похожую линию"),"pallet")),w(a("Related production task","Связанная задача"),l("high-mix-palletizing",a("High-mix palletizing","Палетирование при частой смене SKU")))),"distribution-case":()=>v(w(t("Demonstration · distribution center","Демонстрация · распределительный центр","Example · distribution center","Пример · распределительный центр"),e("p",null,a("Inbound mixed cartons are separated by size before pallet building. Review product weight, changeover time and outbound pallet patterns.","Входящие короба разного формата сортируются по размеру перед формированием паллет. Проверьте массу товара, время переналадки и схемы отгрузочных паллет.")),l("high-mix-palletizing",a("High-mix palletizing","Палетирование при частой смене SKU")),q(a("Configure a distribution line","Подобрать линию для РЦ"),"pallet")),w(a("Integration planning","Планирование интеграции"),l("requirements",a("Review requirements","Проверить требования")))),"request-quote":()=>v(w(a("Attached project","Приложенный проект"),e("pre",{"data-ff-spec":""}),l("configure",a("Review or change parameters","Проверить или изменить параметры"))),w(a("Project contact","Контакт по проекту"),e("form",{"data-ff-request":"",method:"post",...f?f.attrs:{}},...f?f.hidden:[],L("company",a("Company","Компания"),{autocomplete:"organization"}),L("contact",a("Contact name","Контактное лицо"),{autocomplete:"name"}),L("email",a("Work email","Рабочий e-mail"),{type:"email",autocomplete:"email"}),e("label",null,a("Project notes","Комментарий к проекту"),e("textarea",{name:"notes",maxlength:2e3})),f?null:e("label",{class:"ff-check"},e("input",{name:"simulateFailure",type:"checkbox"}),a("Simulate a failed submission","Смоделировать ошибку отправки")),e("p",null,f?a("We reply by email. The attached parameters help our engineers prepare a preliminary offer.","Ответим по электронной почте. Приложенные параметры помогут инженерам подготовить предварительное предложение."):a("Demo submission uses a local receipt. No enquiry is sent to a supplier.","Демо-заявка сохраняется только в браузере. Поставщику ничего не отправляется.")),e("div",{"data-ff-error":"",class:"ff-alert",hidden:!0,role:"alert"},f?a("The request was not sent. Your draft and attachment are still here — please try again.","Заявка не отправлена. Черновик и вложение сохранены — попробуйте ещё раз."):a("Request could not be submitted. Your draft and attachment are still here. Clear the simulation checkbox and retry.","Не удалось отправить заявку. Черновик и вложение сохранены. Снимите отметку моделирования ошибки и повторите.")),e("button",{type:"submit",class:"ff-btn"},f?a("Send request","Отправить заявку"):a("Submit demo request","Отправить демо-заявку")),B("draft",a("Save draft","Сохранить черновик")),e("button",{type:"button",class:"ff-btn","data-ff-enquiry":""},a("Switch to engineering enquiry","Перейти к инженерному запросу"))))),confirmation:()=>w(t("Demo request status","Статус демо-заявки","Request status","Статус заявки"),e("pre",{"data-ff-receipt":""}),l("specification",a("View specification","Смотреть спецификацию")),l("request-quote",a("Back to request","Вернуться к заявке")))},O=C.h1Used?"h2":"h1";C.h1Used=!0;const S=D?v(w(a("System application","Применение системы"),e("p",null,D[2]),q(a("Configure this system","Подобрать эту систему"),D[0])),w(a("Inputs and constraints","Исходные данные и ограничения"),e("p",null,a("Check carton dimensions, load mass, rate, pallet size and floor clearance.","Проверьте размеры коробов, массу груза, производительность, размер паллеты и свободную площадь.")),l("layout",a("View layout","Смотреть схему")),l("requirements",a("View checklist","Смотреть чек-лист")))):(o[r]||o[""])();return e("section",{class:"forgefield","data-forgefield":"","data-ff-page":r,"data-ff-live":f?"":void 0,"data-wb-section":C.editable?p.id:void 0},s?e("style",null,c(s)):null,d("header","ff-header",l("","◢ FORGEFIELD","ff-brand"),e("nav",{"aria-label":a("Forgefield navigation","Навигация Forgefield")},...[["systems","Systems","Системы"],["configure","Configure","Подбор"],["resources","Resources","Материалы"],["service","Service","Сервис"]].map(([g,m,E])=>l(g,a(m,E),null,{"aria-current":g===r?"page":void 0}))),l("request-quote",a("Request quote","Запросить предложение"),"ff-btn")),d("div","ff-hero",k?e("img",{src:k,alt:t("Demonstration robotic palletizing cell in a production facility","Демонстрационная роботизированная ячейка палетирования в цеху","Robotic palletizing cell in a production facility","Роботизированная ячейка палетирования в цеху")}):null,d("div","ff-heading",d("p","ff-kicker",t("INDUSTRIAL AUTOMATION / DEMONSTRATION","ПРОМЫШЛЕННАЯ АВТОМАТИЗАЦИЯ / ДЕМОНСТРАЦИЯ","INDUSTRIAL AUTOMATION","ПРОМЫШЛЕННАЯ АВТОМАТИЗАЦИЯ")),e(O,C.field(p,"heading"),C.text(p,"heading",p.props.heading)),e("p",C.field(p,"subheading"),C.text(p,"subheading",p.props.subheading)))),d("div","ff-content",S,x,l("confirmation",t("View demo receipt","Смотреть демо-квитанцию","View request status","Смотреть статус заявки"),"ff-receipt-link",{"data-ff-confirm":"",hidden:!0})),d("footer","ff-footer",l("food-beverage",a("Industries","Отрасли")),l("high-mix-palletizing",a("Production tasks","Производственные задачи")),l("food-plant-case",a("Application case","Кейс внедрения")),l("resources",a("Resources","Материалы"))),y?e("script",null,c(y)):null)}}Object.defineProperty(Te,"toString",{value:()=>`function createForgefieldRenderer(h, raw, css, script, photo) {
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
}`,configurable:!0});function Ue(){for(const e of document.querySelectorAll("[data-forgefield]:not([data-ready])")){let a=function(){if(e.hasAttribute("data-export-state"))return e.dispatchEvent(new CustomEvent("forgefield-state",{detail:JSON.stringify(r)})),!0;try{return sessionStorage.setItem(C,JSON.stringify(r)),!0}catch{return k(s("Browser storage is unavailable. Download the current work before leaving this page.","Хранилище браузера недоступно. Скачайте текущую работу, прежде чем уйти со страницы.")),!1}},d=function(o={}){if(!Object.hasOwn(f,o.family)||Object.keys(t).some(h=>!(Number(o[h])>0&&Number.isFinite(Number(o[h])))))return null;const[O,S,g,m,E,z]=f[o.family],A=Object.entries({rate:g,weight:m,length:800,width:600,height:550}).filter(([h,R])=>Number(o[h])>R).map(([h,R])=>s(o[h]+" "+t[h]+(p?" exceeds the standard limit. Use ":" exceeds the demo limit. Use ")+R+" "+t[h]+" or less, or ask for a custom system.",o[h]+" "+t[h]+(p?" — больше стандартного лимита. Укажите не более ":" — больше демо-лимита. Укажите не более ")+R+" "+t[h]+" или запросите индивидуальную систему."));for(const[h,R]of Object.entries({floorLength:E,floorWidth:z,palletLength:800,palletWidth:600}))Number(o[h])<R&&A.push(s("Available "+o[h]+" "+t[h]+". Provide at least "+R+" "+t[h]+" or request a custom layout.","Указано "+o[h]+" "+t[h]+". Нужно не менее "+R+" "+t[h]+", или запросите индивидуальную планировку."));for(const[h,R]of Object.entries({palletLength:1300,palletWidth:1200}))Number(o[h])>R&&A.push(s("Available "+o[h]+" "+t[h]+". Select "+R+" "+t[h]+" or less.","Указано "+o[h]+" "+t[h]+". Выберите не более "+R+" "+t[h]+"."));return(Number(o.length)>Number(o.palletLength)||Number(o.width)>Number(o.palletWidth))&&A.push(s("The load overhangs the pallet. Increase pallet size within the limits or reduce the load footprint.","Груз выступает за паллету. Увеличьте паллету в допустимых пределах или уменьшите площадь груза.")),{model:O,components:S,issues:A,rate:g,weight:m,floorLength:E,floorWidth:z}};e.dataset.ready="true";const c=String(e.closest("[lang]")?.lang||"").startsWith("ru"),s=(o,O)=>c?O:o,y=o=>e.querySelector(o),k=o=>{y("[data-ff-status]").textContent=o},p=e.hasAttribute("data-ff-live"),C="forgefield-demo-v1";let r={};try{r=JSON.parse(e.dataset.exportState??sessionStorage.getItem(C))||{}}catch{}const f={pallet:["FF-P24",s("Palletizer, guarded cell and pallet conveyor","Палетайзер, ограждённая ячейка и паллетный конвейер"),24,35,4,3.5],depallet:["FF-D18",s("Depalletizer, guarded cell and discharge conveyor","Депалетайзер, ограждённая ячейка и отводящий конвейер"),18,30,4.5,3.5],pack:["FF-C32",s("Case packer, infeed and guarded discharge","Упаковщик в короба, подача и ограждённый вывод"),32,18,3.5,3]},t=c?{rate:"коробов/мин",length:"мм длина груза",width:"мм ширина груза",height:"мм высота груза",weight:"кг",palletLength:"мм длина паллеты",palletWidth:"мм ширина паллеты",floorLength:"м длина площадки",floorWidth:"м ширина площадки"}:{rate:"cases/min",length:"mm long",width:"mm wide",height:"mm high",weight:"kg",palletLength:"mm pallet length",palletWidth:"mm pallet width",floorLength:"m floor length",floorWidth:"m floor width"},l=y("[data-ff-config]"),B=y("[data-ff-request]"),w=(o,O)=>{o.addEventListener("submit",S=>{S.preventDefault(),O()}),o.querySelector("button[type=submit]").addEventListener("click",S=>{S.preventDefault(),o.reportValidity()&&O()})},v=o=>Object.fromEntries(new FormData(o)),L=(o,O)=>{for(const[S,g]of Object.entries(O||{})){const m=o.elements.namedItem(S);m&&typeof g=="string"&&(m.value=g)}},u=o=>y("a[href][data-ff-"+o+"]"),i=o=>u(o)?.click();for(const o of e.querySelectorAll("[data-ff-family],[data-ff-service],[data-ff-consult]"))o.addEventListener("click",()=>{o.dataset.ffFamily&&r.draft?.family!==o.dataset.ffFamily&&(r.draft={...r.draft,family:o.dataset.ffFamily},delete r.approved),o.dataset.ffService&&(r.service=o.dataset.ffService),o.hasAttribute("data-ff-consult")&&(r.consult=!0),a()});if(l){L(l,r.draft);const o=()=>{r.draft=v(l),delete r.approved,y("[data-ff-conflict]").hidden=!0,a()};l.addEventListener("input",o),w(l,()=>{o();const O=d(r.draft);if(!O){k(s("Enter a positive value in each field.","Введите положительное значение в каждое поле."));return}if(O.issues.length){y("[data-ff-reasons]").replaceChildren(...O.issues.map(S=>{const g=document.createElement("li");return g.textContent=S,g})),y("[data-ff-conflict]").hidden=!1;return}r.approved=r.draft,r.consult=!1,a()&&i("result")})}const D=JSON.stringify(r.approved)===JSON.stringify(r.draft)?d(r.approved):null,q=D&&!D.issues.length?D:null,T=q?[p?s("PRELIMINARY SPECIFICATION","ПРЕДВАРИТЕЛЬНАЯ СПЕЦИФИКАЦИЯ"):s("DEMO · PRELIMINARY SPECIFICATION","ДЕМО · ПРЕДВАРИТЕЛЬНАЯ СПЕЦИФИКАЦИЯ"),q.model,q.components,s("Illustrative limits: "+q.rate+" cases/min; "+q.weight+" kg; footprint from "+q.floorLength+" × "+q.floorWidth+" m.","Ориентировочные пределы: "+q.rate+" коробов/мин; "+q.weight+" кг; площадь от "+q.floorLength+" × "+q.floorWidth+" м."),s("Load limit: 800 × 600 × 550 mm. Pallet range: 800 × 600 to 1300 × 1200 mm.","Предел груза: 800 × 600 × 550 мм. Паллеты: от 800 × 600 до 1300 × 1200 мм."),s("Project inputs:","Исходные данные проекта:"),...Object.entries(t).map(([o,O])=>r.approved[o]+" "+O)].join(`
`):s("No current compatible specification. Check the configuration first.","Нет актуальной подходящей спецификации. Сначала проверьте конфигурацию.");if(y("[data-ff-spec]")&&(y("[data-ff-spec]").textContent=r.consult&&B?p?s("Engineering consultation · current inputs attached to the request.","Инженерная консультация · текущие параметры приложены к заявке."):s("Engineering consultation · current inputs attached to the demo request.","Инженерная консультация · текущие параметры приложены к демо-заявке."):T),y("[data-ff-receipt]")&&(y("[data-ff-receipt]").textContent=r.receipt?(r.receipt.sent?s("Request sent. We will reply by email.","Заявка отправлена. Ответим по электронной почте."):s("Reference ","Номер ")+r.receipt.id)+`
`+r.receipt.summary:p?s("No request sent from this browser yet.","Из этого браузера заявок пока не было."):s("No demo receipt yet. Submit a demo request first.","Демо-квитанции пока нет. Сначала отправьте демо-заявку.")),B){L(B,r.contact),r.service&&!B.elements.notes.value&&(B.elements.notes.value=s("Service: ","Сервис: ")+r.service);const o=()=>{const{simulateFailure:S,website:g,_csrf:m,_ts:E,...z}=v(B);return r.contact=z,a()};y("[data-ff-enquiry]").addEventListener("click",()=>{r.consult=!0,a()&&k(s("Engineering enquiry selected. Current inputs will be attached.","Выбран инженерный запрос. Текущие параметры будут приложены."))}),B.addEventListener("input",o);let O=!1;w(B,()=>{if(o(),O)return;if(!p&&B.elements.simulateFailure.checked){y("[data-ff-error]").hidden=!1;return}if(y("[data-ff-error]").hidden=!0,!q&&!r.consult&&!r.service){k(s("Check a compatible configuration or use Ask an engineer for a custom project.","Проверьте подходящую конфигурацию или нажмите «Спросить инженера» для индивидуального проекта."));return}const S={id:"FF-"+Date.now().toString(36).toUpperCase(),summary:q?T:s("Engineering enquiry","Инженерный запрос"),inputs:r.draft||{},contact:r.contact,checklist:r.checks||{}},g=()=>{r.receipt=S,a()&&(u("confirm").hidden=!1,i("confirm"))};if(!p||typeof window.siteLead!="function"){g();return}const m=q?r.approved:r.draft||{},E=[s("Floor and anchoring","Пол и анкерное крепление"),s("Load samples and SKU list","Образцы грузов и список SKU"),s("Power and compressed air","Электропитание и сжатый воздух"),s("Conveyor and controls handoff","Стыковка с конвейером и системой управления"),s("Operator access and guarding","Доступ оператора и ограждения"),s("Service clearance","Зоны для обслуживания")].filter((A,h)=>r.checks?.[h]).join("; "),z={pallet:s("Palletizing","Палетирование"),depallet:s("Depalletizing","Депалетирование"),pack:s("Case packing","Упаковка в короба")},j=B.querySelector("button[type=submit]");O=!0,j.disabled=!0,window.siteLead(B,{company:r.contact.company||"",name:r.contact.contact||"",email:r.contact.email||"",notes:r.contact.notes||"",request_type:q?s("Configured cell","Подобранная ячейка"):r.service?s("Service: ","Сервис: ")+r.service:s("Engineering consultation","Инженерная консультация"),family:z[m.family]||"",model:q?q.model:"",rate:m.rate||"",load_length:m.length||"",load_width:m.width||"",load_height:m.height||"",load_weight:m.weight||"",pallet_length:m.palletLength||"",pallet_width:m.palletWidth||"",floor_length:m.floorLength||"",floor_width:m.floorWidth||"",checklist:E,_raw:JSON.stringify({reference:S.id,draft:r.draft||{},approved:!!q,service:r.service||"",consult:!!r.consult,checks:r.checks||{}})}).then(()=>{S.sent=!0,g()},()=>{y("[data-ff-error]").hidden=!1}).then(()=>{O=!1,j.disabled=!1})})}for(const o of e.querySelectorAll("[data-ff-check]"))o.checked=!!r.checks?.[o.dataset.ffCheck],o.addEventListener("change",()=>{r.checks={...r.checks,[o.dataset.ffCheck]:o.checked},a()});const x=(o,O,S)=>{const g=URL.createObjectURL(new Blob([O],{type:S})),m=document.createElement("a");m.href=g,m.download=o,document.body.append(m),m.click(),m.remove(),setTimeout(()=>URL.revokeObjectURL(g),3e4)};for(const o of e.querySelectorAll("[data-ff-action]"))o.addEventListener("click",()=>{switch(o.dataset.ffAction){case"spec":q?x("forgefield-specification.txt",T,"text/plain"):k(s("Check a compatible configuration before downloading a specification.","Проверьте подходящую конфигурацию, прежде чем скачивать спецификацию."));break;case"layout":{const O=y("svg").cloneNode(!0);O.setAttribute("xmlns","http://www.w3.org/2000/svg"),x("forgefield-demo-layout.svg",O.outerHTML,"image/svg+xml");break}case"requirements":a()&&k(s("Checklist saved for this session.","Чек-лист сохранён в текущей сессии."));break;case"draft":a()&&k(s("Request draft saved for this session.","Черновик заявки сохранён в текущей сессии."));break}})}}Object.defineProperty(Ue,"toString",{value:()=>`function runForgefield() {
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
}`,configurable:!0});const dt=`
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
`;let ie="data:image/webp;base64,UklGRgAAAABXRUJQVlA4IA==";ye("src/catalogue/legacy/forgefield/photo.js",()=>le(()=>import("./photo-CwtEYPcC.js"),__vite__mapDeps([8,4]),import.meta.url).then(e=>{ie=ve(ie,e.photo)}));const ut="(() => {const run = ("+Ue.toString()+');if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run,{once:true});else run();})();',Re=[["","Build the cell your line needs","Роботизированная ячейка для вашей линии","Configure end-of-line automation around your loads, target throughput and available floor space.","Подберите автоматизацию конца линии под ваши грузы, целевую производительность и доступную площадь."],["systems","Automation systems","Системы автоматизации","Compare palletizing, depalletizing and case packing systems.","Сравните системы палетирования, депалетирования и упаковки в короба."],["pallet","Palletizing system","Палетирование","Build stable carton and product loads for dispatch.","Формируйте устойчивые паллеты из коробов и продукции для отгрузки."],["depallet","Depalletizing system","Депалетирование","Feed cartons from inbound pallets.","Подавайте короба с входящих паллет на линию."],["pack","Case packing system","Упаковка в короба","Pack products into shipping cases.","Укладывайте продукцию в транспортные короба."],["configure","Configure your automation system","Подбор оборудования","Enter product dimensions and rate, pallet size and floor clearance.","Укажите размеры продукта, производительность, размер паллеты и свободную площадь."],["specification","Configuration result","Результат подбора","Review the proposed cell and save its preliminary specification.","Проверьте предложенную ячейку и сохраните её предварительную спецификацию."],["layout","Layout drawing","Схема размещения","Review an example floor plan and download the reference drawing.","Посмотрите пример схемы цеха и скачайте справочный чертёж."],["requirements","Requirements checklist","Чек-лист требований","Check integration and site requirements before engineering review.","Проверьте требования к интеграции и площадке до инженерной экспертизы."],["resources","Resources","Материалы","Find planning documents and application guides.","Документы для планирования и отраслевые руководства."],["service","Service","Сервис","Plan installation, training and maintenance.","Спланируйте монтаж, обучение персонала и обслуживание."],["food-plant-case","End-of-line automation for food plants","Кейс пищевого производства","Explore an example carton handling and palletizing workflow.","Пример процесса обработки коробов и палетирования."],["food-beverage","Automation for food & beverage plants","Автоматизация пищевых производств","Plan hygienic end-of-line packing and palletizing in food and beverage facilities.","Спланируйте гигиеничную упаковку и палетирование на производствах продуктов питания и напитков."],["high-mix-palletizing","Palletizing for high-mix lines","Палетирование для линий с частой сменой SKU","Compare layouts and equipment for lines with multiple carton sizes and fast changeovers.","Сравните планировки и оборудование для линий с разными форматами коробов и быстрой переналадкой."],["distribution-case","High-mix handling for distribution centers","Кейс распределительного центра","Explore sample mixed-carton palletizing requirements for distribution centers.","Пример требований к палетированию смешанных коробов в распределительном центре."],["request-quote","Request a quote","Запросить предложение","Review the attachment and send an engineering enquiry.","Проверьте вложение и отправьте инженерный запрос."],["confirmation","Request confirmation","Подтверждение заявки","The status of your request.","Статус вашей заявки."]];function pt(e){const c=(s,y,k,p=40,C=!1)=>({name:s,type:"text",label:e(y,k),required:C,maxLength:p});return{id:"quote-request",submitLabel:e("Send request","Отправить заявку"),successMessage:e("Request sent. We will reply by email.","Заявка отправлена. Ответим по электронной почте."),fields:[c("company","Company","Компания",160,!0),c("name","Contact name","Контактное лицо",140,!0),{name:"email",type:"email",label:e("Work email","Рабочий e-mail"),required:!0,maxLength:160},{name:"notes",type:"textarea",label:e("Project notes","Комментарий к проекту"),required:!1,maxLength:2e3},c("request_type","Request type","Тип запроса",160),c("family","Equipment family","Тип оборудования",80),c("model","Proposed model","Предложенная модель"),c("rate","Throughput, cases/min","Производительность, коробов/мин"),c("load_length","Load length, mm","Длина груза, мм"),c("load_width","Load width, mm","Ширина груза, мм"),c("load_height","Load height, mm","Высота груза, мм"),c("load_weight","Load weight, kg","Масса груза, кг"),c("pallet_length","Pallet length, mm","Длина паллеты, мм"),c("pallet_width","Pallet width, mm","Ширина паллеты, мм"),c("floor_length","Floor length, m","Длина площадки, м"),c("floor_width","Floor width, m","Ширина площадки, м"),c("checklist","Checklist confirmed","Отмечено в чек-листе",600)]}}function Ft(e){const{b5:c,bx:s,S:y,bn:k,bX:p,cd:C,bL:r,lead:a}=e,f="forgefield";if(c.some(v=>v.id===f))return;const t={id:f,category:"b2b",lead:{formId:"quote-request"},name:{en:"FORGEFIELD",ru:"FORGEFIELD"},description:{en:"Industrial automation catalogue, equipment configurator and specification-to-quote flow.",ru:"Промышленная автоматизация, подбор оборудования, спецификация и заявка."},build(v){return r(L=>({id:f,name:"FORGEFIELD",preset:"paper",noHeader:!0,forms:[pt(L)],org:{email:"",phone:""},themePatch:{colors:{background:"#112fb6",surface:"#1b2737",text:"#f5f7ff",primary:"#ff7324",muted:"#bbc9db",secondary:"#101e61",accent:"#ff7324"}},nav:Re.filter(([u])=>["systems","configure","resources","service","request-quote"].includes(u)).map(([u,i,D])=>["/"+u,i,D]),pages:Re.map(([u,i,D,q,T])=>({slug:u,title:[i,D],description:[q,T],sections:[["hero",{variant:f,props:{forgePage:u,heading:L(i,D),subheading:L(q,T)}}]]}))}),v)}},d=k.hero;let l=null,B=null;k.hero=(v,L)=>v.variant!==f?d(v,L):(B!==ie&&(B=ie,l=Te(p,C,dt,a.withClient(ut),ie)),l(v,L)),y.hero.variants.push(f);const w=c.findIndex(v=>v.category==="b2b");c.splice(w<0?c.length:w,0,t),s!==c&&s.unshift(t)}export{it as A,At as B,ot as C,xt as D,wt as E,Ke as F,St as G,Ye as H,Qe as I,Xe as J,yt as K,Ot as L,Ft as M,kt as N,bt as O,Bt as a,Ct as b,vt as c,qt as d,Dt as e,Re as f,Fe as g,Ze as h,at as i,Te as j,ie as k,dt as l,ut as m,It as n,st as o,Rt as p,De as q,ue as r,tt as s,lt as t,ct as u,ht as v,Lt as w,Et as x,Le as y,rt as z};
