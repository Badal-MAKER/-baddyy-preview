// Additive registration only: the existing Baddy entry and store are preserved.
import '../store-BrlRHSEv.js';
import {installLuxuryTemplates} from './register.js?v=4';
import {installStaticShopPhotos} from '../static-shop-photo-install-v5.js';
import {prioritizeRecentTemplates} from '../catalogue-2026/recent-templates.js';
import {T as templates} from '../library-BmaWqP7l.js';
installLuxuryTemplates();
installStaticShopPhotos();
prioritizeRecentTemplates(templates);
const covers={'SOLARIS RIVIERA':'solaris-riviera','AURA SKYLINE':'aura-skyline'};
const mountCovers=()=>{
 for(const card of document.querySelectorAll('.baddyy-template-card')){
  const id=covers[card.querySelector('h3')?.textContent?.trim()];
  if(!id||card.querySelector('img'))continue;
  const img=document.createElement('img');img.src='./'+id+'/assets/'+(id==='aura-skyline'?'aura':'solaris')+'-hero.jpg';
  img.alt=covers[card.querySelector('h3')?.textContent?.trim()];img.width=640;img.height=320;img.loading='lazy';img.decoding='async';card.prepend(img);
 }
};
new MutationObserver(mountCovers).observe(document.body,{childList:true,subtree:true});
