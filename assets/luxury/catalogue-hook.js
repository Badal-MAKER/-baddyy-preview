import {installValmont,installValmontCovers} from '../valmont/register.js?v=light-1';
import {installChroma,installChromaCovers} from '../chroma/register.js?v=light-1';
import {installSoiree,installSoireeCovers} from '../soiree/register.js?v=light-1';
// Additive registration only: the existing Baddy entry and store are preserved.
import '../store-BrlRHSEv.js';
import {installMedical,installMedicalCovers} from '../medical/register.js?v=light-1';
import {installPrismFlow,installPrismCovers} from '../prism/register.js?v=light-1';
import {installBotanical,installBotanicalCovers} from '../botanical/register-v2.js?v=audit-1';
import {installForma,installFormaCovers} from '../forma/register-v2.js?v=light-1';
import {installNovaPulse,installNovaCovers} from '../nova/register.js?v=light-1';
import {installLuxuryTemplates} from './register.js?v=4';
import {installStaticShopPhotos} from '../static-shop-photo-install-v5.js?v=lang-1';
import {prioritizeRecentTemplates} from '../catalogue-2026/recent-templates.js';
import {T as templates} from '../library-BmaWqP7l.js';
installSoiree();
installChroma();
installValmont();
installValmontCovers();
installChromaCovers();
installSoireeCovers();
installLuxuryTemplates();
installNovaPulse();
installNovaCovers();
installStaticShopPhotos();
prioritizeRecentTemplates(templates);
installForma();
installFormaCovers();
installBotanical();
installBotanicalCovers();
installPrismFlow();
installPrismCovers();
installMedical();
installMedicalCovers();
const covers={'SOLARIS RIVIERA':'solaris-riviera','AURA SKYLINE':'aura-skyline'};
const mountCovers=()=>{
 const lang=document.documentElement.lang.toLowerCase().startsWith('ru')?'ru':'en';
 for(const card of document.querySelectorAll('.baddyy-template-card')){
  const name=card.querySelector('h3')?.textContent?.trim(),id=covers[name];
  if(!id)continue;
  let img=card.querySelector(':scope > img');
  if(!img){img=document.createElement('img');card.prepend(img);}
  const src='./assets/luxury/previews/'+id+'-'+lang+'.jpg?v=homepage-1';
  if(img.getAttribute('src')!==src)img.setAttribute('src',src);
  img.removeAttribute('srcset');
  img.dataset.baddyHomePreview=id;
  img.alt=(lang==='ru'?'Главная страница: ':'Demo homepage: ')+name;
  img.width=720;img.height=360;img.loading='lazy';img.decoding='async';
  img.sizes='(max-width: 599px) 90vw, (max-width: 999px) 45vw, 360px';
 }
};
new MutationObserver(mountCovers).observe(document.body,{childList:true,subtree:true});
new MutationObserver(mountCovers).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
mountCovers();
