export const sprintCSS = `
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
`;
