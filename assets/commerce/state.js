export function makeCommerceState(rawProducts) {
  const slug = /^[a-z0-9][a-z0-9-]{0,70}$/;
  const int = (value, max = 10000) => {
    const number = Number(value);
    return Number.isSafeInteger(number) && number >= 0 && number <= max ? number : 0;
  };
  const money = value => {
    const amount = Number(value);
    return Number.isFinite(amount) && amount >= 0 && amount <= 1000000 ? Math.round(amount * 100) : 0;
  };
  const variantList = value => {
    const seen = new Set();
    return String(value || '').split(/\r?\n/).slice(0,30).flatMap(line => {
      const [id,label,offset,colour,stock] = line.split('|').map(part=>part.trim());
      if (!slug.test(id) || !label || seen.has(id)) return [];
      seen.add(id);
      return [{id,label:label.slice(0,65),offset:money(offset),
        colour:/^#[0-9a-f]{6}$/i.test(colour) ? colour : '',
        stock:stock === '' || stock == null ? null : int(stock,100000)}];
    });
  };
  const byId = new Map();
  for (const row of rawProducts) {
    if (!row || !slug.test(row.slug) || typeof row.title !== 'string' || !row.title || byId.has(row.slug)) continue;
    byId.set(row.slug,{
      id:row.slug, name:row.title, description:String(row.summary || ''), sku:String(row.sku || row.slug),
      group:String(row.group || ''), tag:String(row.tag || ''), kind:String(row.classification || ''),
      image:row.image || null,daylight:row.daylight || null,studio:row.studio || null, price:money(row.price), stock:int(row.stock,100000),
      variants:variantList(row.variants), colours:variantList(row.colourways),
      width:int(row.width), height:int(row.height), depth:int(row.depth), days:int(row.days,365),
      pack:Math.max(1,int(row.pack)), fit:Math.min(24,Math.max(-24,Number(row.fit) || 0)),
    });
  }
  const products=[...byId.values()];
  const count = (line, cart) => cart.filter(existing=>existing.id===line.id)
    .reduce((sum, existing)=>sum+existing.qty,0);
  const parseLine = (line, clamp = false) => {
    if (!line || typeof line !== 'object') return null;
    const product = byId.get(line.id);
    if (!product) return null;
    const variant = product.variants.find(option => option.id === line.variant);
    const colour = product.colours.find(option => option.id === line.colour);
    if ((product.variants.length && !variant) || (product.colours.length && !colour)) return null;
    const stock = Math.min(product.stock,variant?.stock ?? Infinity,colour?.stock ?? Infinity,99);
    const requested = int(line.qty,99);
    const qty = clamp ? Math.min(requested,stock) : requested;
    if (!qty || qty > stock) return null;
    const custom = Array.from(typeof line.custom === 'string' ? line.custom.trim().replace(/\s+/g,' ') : '').slice(0,32).join('');
    return {id:product.id,variant:variant?.id || '',colour:colour?.id || '',custom,gift:line.gift === true,qty};
  };
  const key = line => JSON.stringify([line.id,line.variant,line.colour,line.custom,line.gift]);
  const addLine = (cart, candidate, clamp = false) => {
    const line = parseLine(candidate,clamp);
    if (!line) return null;
    const product = byId.get(line.id);
    const variants = product.variants.find(option=>option.id===line.variant);
    const colours = product.colours.find(option=>option.id===line.colour);
    const variantQty=cart.filter(x=>x.id===line.id&&x.variant===line.variant).reduce((n,x)=>n+x.qty,0);
    const colourQty=cart.filter(x=>x.id===line.id&&x.colour===line.colour).reduce((n,x)=>n+x.qty,0);
    const available = Math.min(product.stock-count(line,cart),(variants?.stock ?? Infinity)-variantQty,(colours?.stock ?? Infinity)-colourQty);
    const match = cart.find(existing=>key(existing)===key(line));
    const room = Math.min(available,99-(match?.qty || 0));
    if (room<1 || (!clamp && line.qty>room)) return null;
    const qty = Math.min(line.qty,room);
    return match ? cart.map(existing=>existing===match?{...line,qty:qty+match.qty}:existing) : [...cart,{...line,qty}];
  };
  const readCart = value => {
    if (!Array.isArray(value)) return [];
    return value.slice(0,35).reduce((valid,line)=>addLine(valid,line,true) || valid,[]);
  };
  const details = line => {
    const product=byId.get(line.id);
    if (!product) return null;
    const variant=product.variants.find(option=>option.id===line.variant);
    const colour=product.colours.find(option=>option.id===line.colour);
    const unit=product.price+(variant?.offset || 0)+(colour?.offset || 0)+(line.gift ? 600 : 0)+(line.custom ? 500 : 0);
    return {product,variant,colour,unit,total:unit*line.qty};
  };
  return {products,byId,key,parseLine,addLine,readCart,details,money};
}
