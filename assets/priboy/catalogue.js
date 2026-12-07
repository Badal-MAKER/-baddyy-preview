const demoUrl = new URL('./demo.html', import.meta.url);
function updateCover() {
  const button = document.getElementById('demo-priboy-restaurant');
  const card = button?.closest('.baddyy-template-card');
  if (!card || card.querySelector('img')) return;
  const cover = document.createElement('img');
  cover.src = new URL('./photos/hero.webp', import.meta.url).href;
  cover.alt = '';
  cover.width = 640;
  cover.height = 320;
  cover.style.cssText = 'width:100%;aspect-ratio:2/1;height:auto;object-fit:cover;display:block';
  card.prepend(cover);
}
new MutationObserver(updateCover).observe(document.body,{childList:true,subtree:true});
updateCover();
document.addEventListener('click',event=>{
  const button=event.target.closest?.('#demo-priboy-restaurant');
  if (button && /демо/i.test(button.getAttribute('aria-label') || '')) {
    event.preventDefault();
    event.stopImmediatePropagation();
    location.assign(demoUrl.href);
  }
},true);
