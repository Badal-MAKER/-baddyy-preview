export const propertyCSS=`
.bd-property-header{background:var(--wb-background);color:var(--wb-text)}
.bd-property-header-varenne{border-color:#3b3833}
.bd-property-header-varenne>div>a{font-family:var(--wb-font-heading),Georgia,serif;letter-spacing:.08em}
.bd-re{--re-line:color-mix(in srgb,var(--wb-text) 22%,transparent);background:var(--wb-background);color:var(--wb-text);font-family:var(--wb-font-body),system-ui,sans-serif}
.bd-re *{box-sizing:border-box}
.bd-re :focus-visible{outline:3px solid var(--wb-primary);outline-offset:3px}
.bd-re h1,.bd-re h2,.bd-re h3,.bd-re h4,.bd-re p{margin:0}
.bd-re h1,.bd-re h2{font-family:var(--wb-font-heading),system-ui,sans-serif;letter-spacing:-.035em;line-height:1.05}
.bd-re h1{font-size:clamp(2.25rem,5.2vw,5.25rem);text-wrap:balance}
.bd-re h2{font-size:clamp(1.6rem,3vw,2.75rem)}
.bd-re h3{font-size:1.2rem}
.bd-re p{line-height:1.55}
.bd-re small{color:var(--wb-muted);font-size:.78rem}
.bd-re a:not(.bd-re-cta){color:inherit;text-decoration:underline;text-underline-offset:.24em}
.bd-re .bd-re-card-art{display:block;text-decoration:none!important;padding:0;overflow:hidden}
.bd-re-image{display:block;width:100%;object-fit:cover;max-height:42rem}
.bd-re-stage,.bd-re-content,.bd-re-home-tool{margin:auto;max-width:1440px;padding:clamp(1rem,3vw,2.8rem)}
.bd-re-content{display:grid;gap:1rem}
.bd-re-content>p,.bd-re-copy>p{max-width:62ch}
.bd-re-copy{display:grid;align-content:center;gap:1rem;min-width:0}
.bd-re-copy nav,.bd-re-actions{display:flex;gap:.85rem;flex-wrap:wrap;align-items:center}
.bd-re-view-home.bd-re-varenne .bd-re-stage{max-width:none;isolation:isolate;position:relative;display:grid;align-items:end;min-height:min(66vh,660px);padding:clamp(1.5rem,5vw,5rem)}
.bd-re-view-home.bd-re-varenne .bd-re-stage::after{content:"";z-index:-1;position:absolute;inset:0;background:linear-gradient(90deg,rgba(13,15,18,.94),rgba(13,15,18,.23) 72%);pointer-events:none}
.bd-re-view-home.bd-re-varenne .bd-re-image{position:absolute;inset:0;height:100%;max-height:none;z-index:-2}
.bd-re-varenne .bd-re-copy{max-width:52rem}
.bd-re-luxury-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
.bd-re-luxury-bar span{display:grid;gap:.3rem;border-left:1px solid var(--re-line);padding-left:.85rem}
.bd-re-luxury-bar strong{font-weight:550;font-size:1.14rem}
.bd-re-metrica .bd-re-stage{padding-bottom:0}
.bd-re-metrica h1,.bd-re-terrain h1{font-weight:720}
.bd-re-metrica .bd-re-home-tool{padding-top:1rem}
.bd-re-view-home.bd-re-terrain .bd-re-stage{position:relative;display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:1.7rem}
.bd-re-view-home.bd-re-terrain .bd-re-image{grid-column:1;grid-row:1;height:100%;min-height:24rem;max-height:none}
.bd-re-view-home.bd-re-terrain .bd-re-stage>.bd-re-map{grid-column:1;grid-row:1;z-index:1;margin:0;background:transparent;pointer-events:none;min-height:0;align-self:stretch}
.bd-re-view-home.bd-re-terrain .bd-re-stage>.bd-re-map .bd-re-pin{pointer-events:auto}
.bd-re-view-home.bd-re-terrain .bd-re-copy{grid-column:2;grid-row:1}
.bd-re-terrain h1{font-size:clamp(2.2rem,4vw,4rem)}
.bd-re-development{display:grid;gap:.7rem}
.bd-re button,.bd-re .bd-re-cta{min-height:44px;border:1px solid var(--re-line);background:var(--wb-surface);color:var(--wb-text);padding:.5rem .75rem;border-radius:var(--wb-radius);font:inherit;font-weight:640;cursor:pointer}
.bd-re .bd-re-cta,.bd-re button[aria-pressed="true"]{background:var(--wb-primary);color:var(--wb-on-primary);border-color:transparent;text-decoration:none}
.bd-re a.bd-re-cta{display:inline-flex;align-items:center;justify-content:center}
.bd-re-switch{display:flex;align-items:center;gap:.25rem;flex-wrap:wrap}
.bd-re-filters,.bd-re-results-bar,.bd-re-calculator,.bd-re-records article,.bd-re-object-bar{display:flex;align-items:end;gap:.75rem;flex-wrap:wrap}
.bd-re-filters,.bd-re-calculator{border:1px solid var(--re-line);background:var(--wb-surface);padding:.8rem;margin-block:.65rem;border-radius:var(--wb-radius)}
.bd-re label{display:grid;gap:.25rem;min-width:0;font-size:.9rem;flex:1 1 8.5rem}
.bd-re input,.bd-re select{border:1px solid var(--re-line);background:var(--wb-background);color:var(--wb-text);border-radius:var(--wb-radius);width:100%;min-height:44px;padding:.55rem;font:inherit}
.bd-re-results-bar{align-items:center;justify-content:space-between;margin-bottom:.65rem}
.bd-re-results-bar label{max-width:13rem}
.bd-re-results.bd-re-two{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:1rem}
.bd-re-results.bd-re-map-first .bd-re-map{order:-1}
.bd-re-card-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,16rem),1fr));gap:.85rem}
.bd-re-results.bd-re-two .bd-re-card-grid{grid-template-columns:1fr}
.bd-re-card{border:1px solid var(--re-line);background:var(--wb-surface);border-radius:var(--wb-radius);overflow:hidden;min-width:0}
.bd-re-metrica .bd-re-results.bd-re-two .bd-re-card{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,3fr)}
.bd-re-card img{width:100%;height:100%;aspect-ratio:4/3;object-fit:cover}
.bd-re-card-body{padding:.75rem;display:grid;gap:.45rem}
.bd-re-card-price{display:flex;gap:.55rem;align-items:center;flex-wrap:wrap}
.bd-re-badges{display:flex;gap:.35rem;flex-wrap:wrap}
.bd-re-badges span,.bd-re-badges abbr{font-size:.72rem;background:#e9f3e9;color:#14532d;border-radius:4px;padding:.15rem .3rem}
.bd-re-map{position:relative;min-height:23rem;align-self:start;border:1px solid var(--re-line);border-radius:var(--wb-radius);overflow:hidden;color:#18181b;
  background:linear-gradient(125deg,transparent 61%,#a6cfe8 61%,#8fc1db 69%,transparent 69%),
  repeating-linear-gradient(25deg,transparent 0 48px,#fff 49px 54px,transparent 55px 81px),
  repeating-linear-gradient(113deg,#cfdcd2 0 40px,#f9f7f2 41px 45px,#dae3dd 46px 73px)}
.bd-re-map-caption{position:absolute;left:.6rem;bottom:.6rem;background:#fff;border-radius:4px;padding:.35rem .55rem;font-size:.78rem}
.bd-re .bd-re-pin{position:absolute;left:var(--x);top:var(--y);transform:translate(-50%,-50%);background:var(--wb-primary);color:var(--wb-on-primary);font-size:.8rem}
.bd-re-calculator output{flex:1 0 100%;background:var(--wb-secondary);padding:.65rem;font-weight:750;color:var(--wb-text)}
.bd-re-calculator small{flex:1 0 100%}
.bd-re-object,.bd-re-records{display:grid;gap:1rem;margin-block:1rem}
.bd-re-object>img{width:100%;max-height:30rem;object-fit:contain;object-position:left center}
.bd-re-gallery,.bd-re-proof{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,15rem),1fr));gap:.8rem}
.bd-re-gallery img{width:100%;aspect-ratio:4/3;object-fit:cover}
.bd-re-proof>div,.bd-re-proof>a{padding:.65rem;border-left:1px solid var(--re-line)}
.bd-re-proof small{display:block}
.bd-re-records article{border-bottom:1px solid var(--re-line);padding:.65rem 0;align-items:center}
.bd-re-records article img{width:96px;height:96px;object-fit:cover}
.bd-re-records article p{flex:1 0 100%}
.bd-re-comparison{margin-top:1rem;overflow:auto}
.bd-re-comparison td,.bd-re-comparison th{padding:.55rem;border:1px solid var(--re-line);text-align:left}
.bd-re-line-list{padding-left:1.2rem}
.bd-re-empty{padding:1rem;background:var(--wb-surface)}
@media(max-width:820px){
 .bd-re-view-home.bd-re-terrain .bd-re-stage{grid-template-columns:1fr}
 .bd-re-view-home.bd-re-terrain .bd-re-image{height:auto;min-height:0}
 .bd-re-view-home.bd-re-terrain .bd-re-copy{grid-column:1;grid-row:2}
 .bd-re-results.bd-re-two{grid-template-columns:1fr}
 .bd-re-results.bd-re-two:not(.bd-re-map-first) .bd-re-map{display:none}
 .bd-re-results.bd-re-map-first .bd-re-map{min-height:18rem}
}
@media(max-width:480px){
 .bd-re-view-home.bd-re-varenne .bd-re-stage{min-height:26rem}
 .bd-re-metrica .bd-re-results.bd-re-two .bd-re-card{grid-template-columns:1fr}
 .bd-re-luxury-bar span{flex:1 1 40%}
}
`;
