// Newest releases first within each category. Unknown IDs are ignored: this
// neither publishes an unfinished template nor changes the catalogue inventory.
export const recentTemplateIds=[
 'aura-skyline','solaris-riviera','archive-objects',
 'botanical-alchemy','neo-labs','vibe-cart','aether-peak'
];
export function prioritizeRecentTemplates(templates){
 const rank=new Map(recentTemplateIds.map((id,index)=>[id,index]));
 const groups=new Map();
 for(const template of templates){
  if(!groups.has(template.category))groups.set(template.category,[]);
  groups.get(template.category).push(template);
 }
 for(const group of groups.values())group.sort((a,b)=>(rank.get(a.id)??Infinity)-(rank.get(b.id)??Infinity));
 const offsets=new Map();
 const ordered=templates.map(template=>{
  const offset=offsets.get(template.category)||0;
  offsets.set(template.category,offset+1);
  return groups.get(template.category)[offset];
 });
 templates.splice(0,templates.length,...ordered);
 return templates;
}
