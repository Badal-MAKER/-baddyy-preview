export const horecaCSS=`
.bd-food-header{background:var(--wb-background);color:var(--wb-text)}
.bd-food-header-atelier{border-bottom-color:#424232}
.bd-food-header-atelier>div>a{font-family:var(--wb-font-heading),Georgia,serif;letter-spacing:.13em}
.bd-food-header-morning .wb-btn{border-radius:999px}
.bd-food{--fd-line:color-mix(in srgb,var(--wb-text) 22%,transparent);background:var(--wb-background);color:var(--wb-text);font-family:var(--wb-font-body),system-ui,sans-serif}
.bd-food *{box-sizing:border-box}
.bd-food [hidden]{display:none!important}
.bd-food :focus-visible{outline:3px solid var(--wb-accent);outline-offset:3px}
.bd-food h1,.bd-food h2,.bd-food h3,.bd-food h4,.bd-food p,.bd-food ul{margin:0}
.bd-food h1,.bd-food h2{font-family:var(--wb-font-heading),system-ui,sans-serif;line-height:1.04;letter-spacing:-.035em}
.bd-food h1{font-size:clamp(2.4rem,5.6vw,5.45rem);text-wrap:balance}
.bd-food h2{font-size:clamp(1.7rem,3vw,2.65rem)}
.bd-food p{line-height:1.5}
.bd-food small{display:block;color:var(--wb-muted);font-size:.8rem}
.bd-food a:not(.bd-food-cta){color:inherit;text-decoration:underline;text-underline-offset:.22em}
.bd-food-stage,.bd-food-inner,.bd-food-home-tool{max-width:1440px;margin:auto;padding:clamp(1rem,3vw,2.6rem)}
.bd-food-title,.bd-food-inner{display:grid;gap:1rem;align-content:center}
.bd-food-title p,.bd-food-inner>p{max-width:62ch}
.bd-food-express h1,.bd-food-morning h1{font-weight:790;letter-spacing:-.045em}
.bd-food-atelier .bd-food-stage{max-width:none;position:relative;isolation:isolate;min-height:min(60vh,580px);display:grid;align-items:center;padding-inline:clamp(1.2rem,5vw,5rem)}
.bd-food-atelier .bd-food-stage::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,#101412 2%,#101412b0 30%,transparent 75%)}
.bd-food-art{display:block;width:100%;height:100%;object-fit:cover}
.bd-food-atelier .bd-food-art{position:absolute;inset:0;z-index:-2}
.bd-food-atelier .bd-food-title{max-width:44rem}
.bd-food-atelier .bd-food-title p{font-family:var(--wb-font-heading),Georgia,serif;font-size:1.32rem}
.bd-food-atelier .bd-food-home-tool{padding-block:.6rem}
.bd-food-booking{display:flex;align-items:end;gap:.75rem;flex-wrap:wrap;padding:1rem;border:1px solid var(--fd-line);background:var(--wb-surface)}
.bd-food-booking-info{flex:1 0 100%;display:flex;align-items:center;justify-content:space-between;gap:.75rem;flex-wrap:wrap}
.bd-food-trust{display:flex;gap:.8rem;flex-wrap:wrap}
.bd-food-trust a{padding:.5rem .75rem;border:1px solid var(--fd-line)}
.bd-food .bd-food-cta,.bd-food button{min-height:44px;border-radius:var(--wb-radius);padding:.55rem .85rem;display:inline-flex;align-items:center;justify-content:center;border:1px solid var(--fd-line);
  color:var(--wb-text);background:var(--wb-surface);font:inherit;font-weight:700;cursor:pointer}
.bd-food .bd-food-cta,.bd-food button[aria-pressed=true]{background:var(--wb-primary);color:var(--wb-on-primary);border-color:transparent;text-decoration:none}
.bd-food-express .bd-food-card-actions button{background:var(--wb-accent);color:#141C18;border-color:transparent}
.bd-food label{display:grid;grid-template-columns:minmax(0,1fr);gap:.35rem;min-width:0;flex:1 1 9rem}
.bd-food input,.bd-food select{background:var(--wb-background);color:var(--wb-text);font:inherit;border:1px solid var(--fd-line);border-radius:var(--wb-radius);min-height:44px;min-width:0;max-width:100%;padding:.45rem .6rem;width:100%}
.bd-food-booking label{overflow:hidden}.bd-food-booking label :focus-visible{outline-offset:-3px}
.bd-food input[type="date"]::-webkit-date-and-time-value{min-width:0;text-align:start}
.bd-food-service-note{font-size:.9rem;color:var(--wb-muted)}
.bd-food-switch,.bd-food-fulfil,.bd-food-times,.bd-food-price,.bd-food-card-actions{display:flex;align-items:center;gap:.55rem;flex-wrap:wrap}
.bd-food-express .bd-food-stage{padding-bottom:0}
.bd-food-fulfil{padding:.8rem;border:1px solid var(--fd-line);background:var(--wb-secondary);border-radius:12px;margin-bottom:.85rem}
.bd-food-fulfil label{max-width:20rem}
.bd-food-shop{display:grid;gap:1rem;grid-template-columns:minmax(0,8fr) minmax(15rem,4fr);align-items:start}
.bd-food-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,12.5rem),1fr));gap:.8rem;margin-block:.75rem}
.bd-food-card{border:1px solid var(--fd-line);background:var(--wb-surface);border-radius:var(--wb-radius);overflow:hidden;min-width:0}
.bd-food-card-copy,.bd-food-card-actions{padding:.8rem}
.bd-food-card-copy{display:grid;gap:.35rem}
.bd-food-card-copy h3{font-size:1.12rem;font-weight:750}
.bd-food-card-picture{position:relative;aspect-ratio:4/3;overflow:hidden}
.bd-food-card-picture img{width:100%;height:100%;object-fit:cover}
.bd-food-card-picture[data-food-panel] img{position:absolute;inset:0 auto 0 0;width:300%;max-width:none;height:100%;object-fit:fill}
.bd-food-card-picture[data-food-panel="2"] img{left:-100%}
.bd-food-card-picture[data-food-panel="3"] img{left:-200%}
.bd-food-card>a{margin:0 .8rem .8rem}
.bd-food-bag{display:grid;gap:.65rem;padding:1rem;background:var(--wb-secondary);border:1px solid var(--fd-line);border-radius:12px;position:sticky;top:5rem}
.bd-food-bag ul{list-style:none;padding:0}
.bd-food-bag li{display:grid;grid-template-columns:minmax(0,1fr) auto auto;align-items:center;gap:.4rem;padding:.5rem 0;border-bottom:1px solid var(--fd-line)}
.bd-food-quantity{display:flex;align-items:center;gap:.3rem}
.bd-food-quantity button{min-width:44px;padding-inline:.25rem}
.bd-food-bonus{display:grid;gap:.35rem;border-top:1px solid var(--fd-line);border-bottom:1px solid var(--fd-line);padding-block:.6rem}
.bd-food-bonus progress{width:100%;accent-color:#166534}
.bd-food-morning .bd-food-stage{position:relative;isolation:isolate;display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);align-items:center;gap:1.15rem;min-height:28rem;overflow:hidden}
.bd-food-morning .bd-food-art{position:absolute;inset:0;z-index:-2}
.bd-food-morning .bd-food-stage::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,#151018ee,#15101820)}
.bd-food-morning h1{max-width:10ch;line-height:.99}
.bd-food-ticket{background:#E05A47;color:#151018;border-radius:12px;padding:1.1rem;display:grid;gap:.75rem}
.bd-food-ticket .bd-food-ticket-controls{display:grid;gap:.7rem}
.bd-food-ticket label{min-width:0}
.bd-food-ticket input,.bd-food-ticket select,.bd-food-ticket button{background:#F8F5FA;color:#151018}
.bd-food-ticket button[aria-pressed=true]{background:#151018;color:#F8F5FA}
.bd-food-ticket button.bd-food-cta{background:#151018;color:#F8F5FA}
.bd-food-ticket :focus-visible{outline-color:#151018}
.bd-food-ticket .bd-food-service-note{color:#151018}
.bd-food-ticket-controls{display:grid;gap:.65rem;padding-bottom:.75rem}
.bd-food-times strong{flex-basis:100%}
.bd-food-records{display:grid;gap:.65rem;margin-top:.8rem}
.bd-food-record{background:var(--wb-surface);border:1px solid var(--fd-line);border-radius:var(--wb-radius);padding:.85rem;display:grid;gap:.4rem}
.bd-food-record .bd-food-cta{width:fit-content}
@media(max-width:800px){
 .bd-food-shop{grid-template-columns:1fr}
 .bd-food-bag{position:static}
 .bd-food-morning .bd-food-stage{grid-template-columns:1fr;min-height:0}
 .bd-food-morning .bd-food-title{min-height:12rem}
 .bd-food-atelier .bd-food-stage{min-height:23rem}
}
@media(max-width:480px){
 .bd-food-grid{grid-template-columns:1fr}
 .bd-food-bag li{grid-template-columns:minmax(0,1fr) auto}
 .bd-food-bag li>strong{grid-column:2;justify-self:end}
 .bd-food-fulfil label{max-width:none}
}
`;
