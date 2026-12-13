import {T as templates} from './library-BmaWqP7l.js';
import {b as registerResource} from './photo-loader-CGKfTwtA.js';

// Keep the existing application/store and template identities. Replace only the
// two lazy runtime loaders and builders with the corrected photo adapters.
export function installStaticShopPhotos(){
 for(const [id,load,register,build] of [
  ['vibe-cart',()=>import('./runtime-vibe-cart-photos-v4.js?v=lang-1'),'registerVibeCart','buildVibeCart'],
  ['neo-labs',()=>import('./runtime-neo-labs-photos-v5.js?v=lang-1'),'registerNeoLabs','buildNeoLabs']
 ]){
  const template=templates.find(item=>item.id===id);
  if(!template)continue;
  let runtime;
  registerResource(id,async()=>{runtime=await load();runtime[register]();});
  template.build=options=>{
   if(!runtime)throw Error('Template resources have not loaded: '+id);
   return runtime[build](options);
  };
 }
}

