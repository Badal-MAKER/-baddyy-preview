export const nav=[
  ['phones','Phones','Смартфоны'],['cases','Cases','Чехлы'],['charging','Charging','Зарядки'],['audio','Audio','Аудио'],['new-in','New In','Новинки'],
];
export const brands=[{id:'object',title:'OBJECT',summary:'Smartphones and everyday mobile essentials.'}];
export const products=[
  {id:'o3',title:'O3 Smartphone',category:'phones',price:949,photo:'phone',summary:'A 6.7-inch smartphone with additional storage.',detail:'OLED display; USB-C; 5G; Bluetooth 5.3.',fit:'Wall charger sold separately.',variants:'Silver|512 GB|3;Silver|1 TB|1',spec:'6.7 in|OLED|5200 mAh|512 GB / 1 TB|30 W',compat:''},
  {id:'o1',title:'O1 Smartphone',category:'phones',price:799,photo:'phone',summary:'A 6.7-inch smartphone in a silver finish.',detail:'OLED display; USB-C PD up to 27 W; 5G; Bluetooth 5.3.',fit:'Box includes a USB-C cable. Wall charger sold separately.',variants:'Silver|256 GB|4;Silver|512 GB|0;Graphite|256 GB|2',spec:'6.7 in|OLED|5000 mAh|256 / 512 GB|27 W',compat:''},
  {id:'o2',title:'O2 Smartphone',category:'phones',price:599,photo:'mini',summary:'A lightweight 6.6-inch smartphone.',detail:'OLED display; USB-C PD up to 20 W; 5G; Bluetooth 5.3.',fit:'Box includes a USB-C cable. Wall charger sold separately.',variants:'Lilac|128 GB|5;Lilac|256 GB|3',spec:'6.6 in|OLED|4600 mAh|128 / 256 GB|20 W',compat:''},
  {id:'clear-case',title:'Magnetic Clear Case',category:'cases',price:39,photo:'case',summary:'Transparent magnetic case for O1.',detail:'Clear TPU shell; raised camera lip; magnetic accessory ring.',fit:'Fits O1 only. Verify the exact model before buying.',variants:'Clear|-|5',compat:'o1|yes|Designed for the O1 camera and button positions.;o2|no|The camera opening does not match O2.'},
  {id:'silicone-case',title:'Silicone Case',category:'cases',price:29,photo:'silicone',summary:'Soft-touch lilac case for O2.',detail:'Silicone exterior; microfiber lining; raised edges.',fit:'Fits O2 only.',variants:'Lilac|-|6',compat:'o2|yes|Designed for O2.;o1|no|The case dimensions do not match O1.'},
  {id:'charger',title:'Fast Charger 30W',category:'charging',price:49,photo:'charger',summary:'A compact 30 W USB-C PD wall charger.',detail:'USB-C output; USB Power Delivery; 30 W maximum; US plug.',fit:'Cable sold separately. Phone determines the actual charging power.',variants:'White|-|8',compat:'o1|limited|O1 charges at up to 27 W.;o2|limited|O2 charges at up to 20 W.'},
  {id:'cable',title:'USB-C Cable',category:'charging',price:19,photo:'cable',summary:'A durable 1.5 m USB-C cable.',detail:'USB-C to USB-C; 60 W maximum; USB 2.0 data.',fit:'Requires USB-C at both ends.',variants:'White|-|10',compat:'o1|yes|O1 uses USB-C.;o2|yes|O2 uses USB-C.'},
  {id:'buds',title:'Wireless Earbuds',category:'audio',price:99,photo:'buds',summary:'Compact Bluetooth earbuds with a USB-C charging case.',detail:'Bluetooth; AAC and SBC; USB-C charging case.',fit:'Pair in the Bluetooth settings. App support varies by device.',variants:'White|-|3',compat:'o1|yes|Bluetooth audio supported.;o2|yes|Bluetooth audio supported.'},
].map(p=>({...p,brand:'object',details:p.detail}));
export const edits=[
  {id:'seasonal',title:'The Mobile Collection',summary:'Silver finishes, clear cases and everyday mobile essentials.',products:'o1,clear-case,charger,buds'},
  {id:'shop-the-look',title:'Complete Your Setup',summary:'Build and price a mobile setup around your selected device.',products:'clear-case,silicone-case,charger,cable,buds'},
];
export const pages=[
  ['', 'Objects in Pockets','Shop the mobile collection.','home'],
  ...nav.map(([id,title])=>[id,title,'Discover '+title.toLowerCase()+' for OBJECT MOBILE.','catalog']),
  ...products.map(p=>['product-'+p.id,p.title,p.summary,'product',p.id]),
  ...edits.map(e=>[e.id,e.title,e.summary,e.id,e.id]),
  ['compare','Compare smartphones','Compare up to three specifications side by side.','compare'],
  ['compatibility','Find compatible accessories','Find protection, charging and audio for your exact phone.','compatibility'],
  ['accessories-o1','O1 compatible accessories','Shop cases, charging and audio for O1 Smartphone.','compatibility','o1'],
  ['accessories-o2','O2 compatible accessories','Find protection and charging for O2 Smartphone.','compatibility','o2'],
  ['search','Search','Find smartphones and accessories by name or reference.','search'],
  ['wishlist','Saved items','Revisit your saved smartphones and accessories.','wishlist'],
  ['bag','Shopping bag','Review product configurations, availability and totals.','bag'],
  ['checkout','Guest checkout','Enter fictional shipping details and try demo checkout.','checkout'],
  ['confirmation','Order confirmation','Review your demonstration purchase.','confirmation'],
  ['tracking','Track your order','Check current example delivery status.','tracking'],
  ['account','Orders & account','Revisit your local demo orders.','account'],
  ['delivery','Delivery','Read sample shipping rates and delivery estimates.','delivery'],
  ['returns','Returns','See sample returns eligibility and instructions.','returns'],
  ['warranty','Warranty','Review the example warranty terms for devices and accessories.','warranty'],
];
