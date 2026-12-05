export const nav = [
  ['new-in','New In','Новинки'],['clothing','Clothing','Одежда'],['footwear','Footwear','Обувь'],
  ['accessories','Accessories','Аксессуары'],['brands','Brands','Бренды'],['releases','Releases','Релизы'],
];

export const brands = [
  {id:'common-track',title:'Common Track',summary:'City sportswear with easy layers and practical details.'},
  {id:'mile-studio',title:'Mile Studio',summary:'Retro running silhouettes built for everyday outfits.'},
  {id:'carry-system',title:'Carry System',summary:'Compact sports accessories for city movement.'},
];

export const products = [
  {id:'mesh-runner',title:'Mesh Runner 02',brand:'mile-studio',category:'footwear',price:145,photo:'runner',summary:'An off-white mesh runner for everyday wear.',details:'Mesh upper · rubber outsole · removable insole',fit:'EU 42 sample foot length 265 mm. Measure both feet.',variants:'Chalk|40|4;Chalk|41|3;Chalk|42|0;Chalk|43|2;Chalk|44|2',release:'live'},
  {id:'retro-runner',title:'Suede Track Runner',brand:'mile-studio',category:'footwear',price:95,photo:'retro',summary:'A burgundy suede sneaker with a low-profile sole.',details:'Suede upper · rubber outsole · low profile',fit:'EU 42 sample foot length 265 mm.',variants:'Burgundy|40|1;Burgundy|41|3;Burgundy|42|5;Burgundy|43|2',release:''},
  {id:'track-jacket',title:'Taped Track Jacket',brand:'common-track',category:'clothing',price:110,photo:'jacket',summary:'A forest-green track top with contrast tape.',details:'Double-knit jersey · full zip · zipped pockets',fit:'Brand size M: chest 108 cm, back length 67 cm, sleeve 64 cm.',variants:'Forest|S|2;Forest|M|4;Forest|L|1;Forest|XL|0',release:''},
  {id:'running-shorts',title:'Transit Running Shorts',brand:'common-track',category:'clothing',price:75,photo:'shorts',summary:'Lightweight running shorts for warmer training sessions.',details:'Quick-drying woven fabric · drawcord waist',fit:'Brand size M: waist 76–84 cm, inseam 13 cm.',variants:'Stone|S|3;Stone|M|3;Stone|L|4',release:''},
  {id:'sense-cap',title:'Vent Cap',brand:'carry-system',category:'accessories',price:40,photo:'cap',summary:'A pale running cap with ventilated side panels.',details:'Adjustable strap · head circumference 54–61 cm',fit:'One adjustable size.',variants:'Cloud|-|4',release:'upcoming',releaseDate:'2027-01-22T09:00:00Z'},
  {id:'crossbody',title:'Transit Crossbody',brand:'carry-system',category:'accessories',price:65,photo:'bag',summary:'A compact black everyday sports bag.',details:'25 × 16 × 8 cm · 3 L · adjustable shoulder strap',fit:'Fits phone, keys and a slim wallet.',variants:'Black|-|5',release:''},
  {id:'archive-runner',title:'Archive Track Runner',brand:'mile-studio',category:'footwear',price:115,photo:'retro',summary:'An archive edition of the suede track silhouette.',details:'Suede upper · rubber outsole',fit:'EU 42 sample foot length 265 mm.',variants:'Wine|41|0;Wine|42|0;Wine|43|0',release:'sold-out',releaseDate:'2026-11-28T09:00:00Z'},
];

export const edits = [
  {id:'seasonal',title:'A New Season in Motion',summary:'Retro runners, track layers and practical carry for a city in motion.',products:'retro-runner,track-jacket,crossbody'},
  {id:'shop-the-look',title:'Shop the Look',summary:'Build a city sportswear outfit and choose each variant separately.',products:'retro-runner,track-jacket,crossbody'},
];

export const pages = [
  ['', 'A New Season in Motion','Sport and everyday style, from retro trainers and track layers to practical carry.','home'],
  ...nav.map(([slug,title],index)=>[slug,title,[
    'Browse the latest arrivals in sportswear, footwear and everyday carry.',
    'Find track jackets, lightweight layers and running shorts by brand and size.',
    'Shop retro trainers and athletic shoes by EU size and availability.',
    'Discover caps, crossbody bags and everyday carry accessories.',
    'Explore the independent sportswear, footwear and accessory labels in our catalogue.',
    'See forthcoming, available and archived FIELD STANDARD releases.',
  ][index],index<4?'catalog':slug]),
  ...brands.map(brand=>['brand-'+brand.id,brand.title,brand.summary,'brand',brand.id]),
  ...products.map(product=>['product-'+product.id,product.title,product.summary,'product',product.id]),
  ...products.filter(product=>product.release).map(product=>['launch-'+product.id,product.title+' release',product.summary+' See the release status and sizes.','launch',product.id]),
  ['search','Search','Find products by name, brand or product reference.','search'],
  ['new-and-noteworthy','New & Noteworthy','Discover this week’s new sportswear and footwear picks.','catalog'],
  ...edits.map(edit=>[edit.id,edit.id==='seasonal'?'Seasonal collection: '+edit.title:edit.title,edit.summary,edit.id,edit.id]),
  ['wishlist','Saved items','Keep your favourite products together.','wishlist'],
  ['bag','Shopping bag','Review selected sizes, availability and order totals.','bag'],
  ['checkout','Guest checkout','Review delivery information and try a demonstration payment.','checkout'],
  ['confirmation','Order confirmation','View your demonstration order reference and items.','confirmation'],
  ['tracking','Track your order','See the status of your demonstration order.','tracking'],
  ['account','Orders & account','Review orders placed in this browser session.','account'],
  ['delivery','Delivery','Read the example shipping rates and fulfilment information.','delivery'],
  ['returns','Returns','Read example returns instructions and item eligibility.','returns'],
  ['size-guide','Size & fit','Learn how to measure footwear and apparel for this demonstration range.','size-guide'],
];
