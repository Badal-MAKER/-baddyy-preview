export const approvedCSS = `
.bd-approved{box-sizing:border-box;max-width:1280px;margin:0 auto;color:#07132e;font:400 1rem/1.45 system-ui,sans-serif}
.bd-approved *, .bd-approved *::before,.bd-approved *::after{box-sizing:border-box}
.bd-approved [hidden]{display:none!important}
.bd-approved h1,.bd-approved h2,.bd-approved p{margin:0}
.bd-approved h2{font-size:clamp(1.25rem,2.7vw,2.2rem);line-height:1.1}
.bd-approved a,.bd-approved button{font:inherit}
.bd-approved button{cursor:pointer}
.bd-approved button:focus-visible,.bd-approved a:focus-visible{outline:3px solid #22a7c4;outline-offset:3px}
.bd-approved .bd-approved-action{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:.55rem 1.15rem;border:1px solid transparent;border-radius:5px;background:#07132e;color:white;font-weight:650;text-decoration:none}
.bd-approved .bd-approved-switch,.bd-approved-tools{display:flex;align-items:center;flex-wrap:wrap;gap:.55rem}
.bd-approved .bd-approved-switch button{min-height:44px;border:1px solid currentColor;padding:.35rem .85rem;border-radius:5px;background:transparent;color:inherit}
.bd-approved-switch button[aria-pressed=true]{background:#07132e;color:white}
.bd-current{background:#f7fbfe}
.bd-current-hero{display:grid;grid-template-columns:minmax(7rem,14%) minmax(0,1fr);align-items:start;position:relative;isolation:isolate;overflow:hidden;min-height:clamp(21rem,42vw,38rem);padding:clamp(1.25rem,4vw,4rem);gap:clamp(1rem,2vw,2.5rem)}
.bd-current-title,.bd-current-venue{position:relative;z-index:1}
.bd-current-venue{border-inline-start:1px solid #94a5b6;padding-inline-start:.75rem;padding-top:.25rem}
.bd-current-title h1,.bd-current-title h2{font-weight:850;max-width:10ch;font-size:clamp(2.8rem,7.2vw,7.4rem);line-height:.89;letter-spacing:-.07em;overflow-wrap:anywhere}
.bd-current-title p{max-width:24ch;margin-top:1.2rem;font-size:clamp(1rem,1.9vw,1.4rem)}
.bd-current-art{position:absolute;z-index:-1;inset:0 0 0 34%;pointer-events:none}
.bd-current-art img{position:absolute;right:0;bottom:0;width:100%;height:100%;object-fit:cover;object-position:78% 50%;mask-image:linear-gradient(127deg,transparent 28%,#000 64%)}
.bd-current-art i,.bd-current-art b{position:absolute;inset:0;clip-path:polygon(91% 1%,100% 0,100% 52%,28% 93%);background:linear-gradient(145deg,transparent 35%,#b5f5fa88 65%,#42daf08f 78%,#0651bcbd 97%)}
.bd-current-art b{clip-path:polygon(100% 52%,100% 100%,69% 77%,38% 100%);background:linear-gradient(145deg,#fff0 15%,#24cce6aa 64%,#073e9c 88%)}
.bd-current-agenda,.bd-current-speakers,.bd-vesper-bag{padding:1.15rem clamp(1rem,4vw,3.5rem) 1.5rem;border-top:1px solid #d9e3eb}
.bd-current-agenda [data-agenda-panel],.bd-current-speakers p{margin:.7rem 0}
.bd-current-agenda [data-agenda-panel] p{padding:.5rem 0;border-bottom:1px solid #d9e3eb}
.bd-vesper{background:#f7f1ee;color:#382138}
.bd-vesper-hero{display:grid;grid-template-columns:minmax(0,1.12fr) minmax(0,1fr)}
.bd-vesper-art{background:#2a182c;min-height:350px}
.bd-vesper-art img{display:block;width:100%;height:100%;aspect-ratio:1/1;object-fit:cover}
.bd-vesper-panel{padding:clamp(1.2rem,4vw,3.8rem);display:grid;align-content:center;gap:1rem}
.bd-vesper-panel h1,.bd-vesper-panel>h2{font:400 clamp(2.6rem,6vw,6.5rem)/.92 Georgia,serif;letter-spacing:-.06em;max-width:10ch}
.bd-vesper-panel h2{font-size:clamp(1.05rem,2.1vw,1.5rem)}
.bd-vesper .bd-approved-switch button{border-radius:999px}
.bd-vesper .bd-approved-switch button[aria-pressed=true],.bd-vesper .bd-approved-action{background:#472643;color:white}
.bd-vesper-panel [data-add-item]{margin-top:1rem}
.bd-vesper [data-bag-message]{margin-top:.35rem;min-height:1.45em}
.bd-vesper-morning .bd-vesper-panel{background:#f5e5d8}
.bd-vesper-morning .bd-vesper-art img{filter:brightness(1.14) saturate(.79)}
.bd-vesper-bag>*+*{margin-top:.7rem}
.bd-vesper-bag ul{padding:0;list-style:none}
.bd-vesper-bag li{display:flex;align-items:center;justify-content:space-between;gap:.55rem;padding:.25rem 0}
.bd-vesper-bag li button{min-height:44px;background:#fff8;border:1px solid #876b81;border-radius:4px}
@media(max-width:680px){
  .bd-current-hero{grid-template-columns:1fr;min-height:0;padding:1rem}
  .bd-current-title{grid-row:1}
  .bd-current-venue{grid-row:2;margin-top:clamp(5.25rem,32vw,11rem);background:#f7fbfeea}
  .bd-current-art{inset:26% 0 3rem 8%}
  .bd-current-art img{mask-image:linear-gradient(155deg,transparent 8%,#000 57%)}
  .bd-vesper-hero{grid-template-columns:1fr}
  .bd-vesper-art{min-height:0}
  .bd-vesper-art img{aspect-ratio:5/4}
}
`;
