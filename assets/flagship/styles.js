export const flagshipCSS = `
.fl-hero{--fl-base:#edeae3;--fl-surface:#fcf9f2;--fl-ink:#242924;--fl-muted:#4e564f;--fl-accent:#344c3e;--fl-secondary:#4c574c;--fl-detail:#687b71;--fl-on:#fff;--fl-radius:8px;--fl-title:system-ui,sans-serif;background:var(--fl-base);color:var(--fl-ink);isolation:isolate}
.fl-hero.fl-dark{--fl-on:#181223}
.fl-hero *{box-sizing:border-box}
.fl-hero [hidden]{display:none!important}
.fl-hero :is(button,input,select,a):focus-visible{outline:2px solid var(--fl-accent);outline-offset:3px}
.fl-hero button{cursor:pointer}
.fl-hero :is(h1,h2,p,figure,ul){margin:0}
.fl-shell{max-width:1440px;margin-inline:auto;padding:clamp(30px,5.3vw,82px) clamp(20px,5vw,76px) 16px}
.fl-stage{display:grid;grid-template-columns:1.07fr .93fr;gap:clamp(20px,4.5vw,80px);align-items:center;position:relative}
.fl-story{min-width:0;position:relative}
.fl-brand{font:750 11px/1.4 ui-monospace,monospace;letter-spacing:.135em;color:var(--fl-muted);margin-bottom:15px!important}
.fl-title{font:760 clamp(42px,6.5vw,100px)/.95 var(--fl-title);letter-spacing:-.072em;text-wrap:balance;overflow-wrap:break-word}
.fl-intro{color:var(--fl-muted);font-size:clamp(15px,1.35vw,19px);line-height:1.5;max-width:49ch;margin-top:19px!important}
.fl-photo{position:relative;overflow:hidden;border-radius:var(--fl-radius);height:clamp(150px,23vw,348px);margin-top:25px!important;background:var(--fl-surface)}
.fl-photo img{width:100%;height:100%;object-fit:cover;display:block}
.fl-widget{min-width:0;background:var(--fl-surface);color:var(--fl-ink);border:1px solid color-mix(in srgb,var(--fl-ink) 22%,transparent);border-radius:var(--fl-radius);padding:clamp(13px,2.1vw,25px);position:relative}
.fl-widget-head{display:flex;align-items:start;justify-content:space-between;gap:8px;margin-bottom:12px}
.fl-widget h2{font:760 clamp(19px,2.4vw,38px)/1.06 var(--fl-title);letter-spacing:-.06em}
.fl-tag{background:var(--fl-base);color:var(--fl-muted);border:1px solid color-mix(in srgb,var(--fl-ink) 22%,transparent);font-weight:750;font-size:9px;line-height:1.3;padding:4px 7px;white-space:nowrap;border-radius:3px}
.fl-chips,.fl-actions{display:flex;flex-wrap:wrap;gap:6px}
.fl-chips{margin:8px 0}
.fl-widget :is(button,input,select){font:inherit}
.fl-widget :is(.fl-chips button,.fl-pick,.fl-plain){background:none;border:1px solid color-mix(in srgb,var(--fl-ink) 26%,transparent);border-radius:calc(var(--fl-radius)/1.4);font-size:12px;font-weight:750;line-height:1.25;color:inherit;padding:6px 8px;min-height:31px}
.fl-widget :is(.fl-chips button,.fl-pick)[aria-pressed=true]{background:var(--fl-accent);color:var(--fl-on);border-color:var(--fl-accent)}
.fl-list{list-style:none;padding:0}
.fl-row{display:flex;align-items:center;justify-content:space-between;gap:10px;border-top:1px solid color-mix(in srgb,var(--fl-ink) 20%,transparent);padding-block:9px}
.fl-row:nth-last-child(1){border-bottom:1px solid color-mix(in srgb,var(--fl-ink) 20%,transparent)}
.fl-row-text{display:grid;min-width:0;gap:3px;color:var(--fl-ink)}
.fl-row-text small,.fl-row-text span,.fl-message,.fl-booking label,.fl-search{font-size:12px;color:var(--fl-muted);line-height:1.3}
.fl-row .fl-item-title{font-weight:800;color:inherit;text-decoration:none;line-height:1.2}
.fl-item-title:hover{text-decoration:underline}
.fl-search{display:grid;gap:4px;margin:10px 0}
.fl-widget :is(input,select){min-width:0;width:100%;padding:6px 9px;background:var(--fl-base);color:var(--fl-ink);border:1px solid color-mix(in srgb,var(--fl-ink) 26%,transparent);border-radius:calc(var(--fl-radius)/1.4);min-height:33px}
.fl-booking{display:grid;grid-template-columns:1fr 1fr;align-items:end;gap:8px;margin:8px 0}
.fl-booking label{display:grid;gap:5px}
.fl-actions{margin-top:13px;align-items:center}
.fl-cta{background:var(--fl-accent);color:var(--fl-on)!important;text-decoration:none;border:1px solid var(--fl-accent);border-radius:var(--fl-radius);font-size:13px;font-weight:810;padding:7px 11px;min-height:33px;display:inline-flex;align-items:center}
.fl-cta:hover,.fl-plain:hover{text-decoration:underline;text-underline-offset:3px}
.fl-summary,.fl-empty{margin-top:9px!important;padding:8px;background:var(--fl-base);border-radius:var(--fl-radius);font-size:12px}
.fl-summary strong{display:block}.fl-summary p{margin-top:4px}
.fl-summary table{width:100%;font-size:12px;text-align:left}.fl-summary th,.fl-summary td{padding:4px}
.fl-summary-line{display:flex;justify-content:space-between;align-items:center;gap:8px;margin:5px 0}
.fl-warning{border-left:2px solid var(--fl-accent);padding-left:6px}
.fl-share,.fl-message:not(:empty){display:block;margin-top:7px}
.fl-evidence{border-block:1px solid color-mix(in srgb,var(--fl-ink) 25%,transparent);color:var(--fl-muted);font-size:12px;font-weight:700;padding:10px 0;margin-top:23px}
.fl-architecture,.fl-studio,.fl-editorial,.fl-gallery,.fl-cover,.fl-product{--fl-title:Georgia,serif;--fl-radius:0}
.fl-architecture .fl-stage{grid-template-columns:1.18fr .82fr}
.fl-architecture .fl-title,.fl-editorial .fl-title,.fl-gallery .fl-title{font-weight:480}
.fl-product .fl-story{display:flex;flex-direction:column}
.fl-product .fl-photo{order:-1;margin-top:0!important;margin-bottom:20px!important;height:clamp(170px,26vw,370px)}
.fl-product .fl-brand{color:var(--fl-accent)}
.fl-studio .fl-stage{grid-template-columns:1fr 1fr;align-items:end}
.fl-studio .fl-title{font-weight:840;--fl-title:system-ui,sans-serif}
.fl-studio .fl-widget{border-top:4px solid var(--fl-accent)}
.fl-console .fl-photo{height:145px}
.fl-console .fl-widget{box-shadow:0 20px 65px #0004}
.fl-console .fl-row-text small,.fl-editorial .fl-row-text small{font-family:ui-monospace,monospace;text-transform:uppercase}
.fl-cover,.fl-poster,.fl-launch{position:relative}
.fl-cover .fl-stage,.fl-poster .fl-stage,.fl-launch .fl-stage{isolation:isolate;min-height:515px;align-items:end;gap:30px}
.fl-cover .fl-story,.fl-poster .fl-story,.fl-launch .fl-story{position:static;padding:26px 0 23px 18px}
.fl-cover .fl-story .fl-photo,.fl-poster .fl-story .fl-photo,.fl-launch .fl-story .fl-photo{position:absolute;inset:0;z-index:-1;margin:0!important;height:100%;width:100%}
.fl-cover .fl-story .fl-photo:after,.fl-poster .fl-story .fl-photo:after,.fl-launch .fl-story .fl-photo:after{content:'';position:absolute;inset:0;background:linear-gradient(85deg,#1a1616eb,#1a161677 70%,#1a161645)}
.fl-cover .fl-widget,.fl-poster .fl-widget,.fl-launch .fl-widget{margin:0 18px 21px 0}
.fl-cover .fl-photo img{object-position:center 58%}.fl-poster .fl-photo img{object-position:center 40%}
.fl-cover .fl-title{font-weight:500}.fl-poster .fl-title{text-transform:uppercase;font-size:clamp(44px,6.8vw,102px)}
.fl-launch .fl-title{font-size:clamp(47px,7.5vw,112px)}
.fl-gallery .fl-stage{grid-template-columns:1fr 1fr}
.fl-gallery .fl-photo img{filter:grayscale(1);object-position:center 44%}
.fl-profile{--fl-title:Georgia,serif;--fl-radius:17px}
.fl-profile .fl-stage{display:grid;grid-template-columns:.8fr 1.2fr;max-width:930px;margin:auto}
.fl-profile .fl-story{text-align:center;display:flex;align-items:center;flex-direction:column}
.fl-profile .fl-photo{width:140px;height:140px;border-radius:50%;order:-1;margin:0 0 16px!important}
.fl-profile .fl-title{font-size:clamp(39px,4.3vw,72px);font-weight:500}
.fl-profile .fl-list .fl-row:first-child{padding-inline:8px;background:var(--fl-base)}
.fl-clinic .fl-widget,.fl-syllabus .fl-widget{--fl-radius:16px}
.fl-clinic .fl-photo{height:285px}.fl-clinic .fl-photo img{object-position:center 32%}
.fl-syllabus .fl-stage{grid-template-columns:.95fr 1.05fr}
.fl-syllabus .fl-widget{border-top:4px solid var(--fl-accent)}
@media(max-width:700px){
 .fl-shell{padding-top:24px}
 .fl-hero .fl-stage{display:grid;grid-template-columns:1fr;min-height:0;gap:14px}
 .fl-hero .fl-title{font-size:clamp(35px,10.5vw,55px)}
 .fl-brand{margin-bottom:7px!important}.fl-intro{font-size:14px;margin-top:10px!important}
 .fl-hero .fl-photo{height:185px;margin-top:13px!important}
 .fl-hero.fl-profile .fl-photo{height:105px;width:105px;margin-bottom:12px!important}
 .fl-cover .fl-story,.fl-poster .fl-story,.fl-launch .fl-story{padding:0;position:relative}
 .fl-cover .fl-story .fl-photo,.fl-poster .fl-story .fl-photo,.fl-launch .fl-story .fl-photo{position:relative;height:160px;margin-top:12px!important}
 .fl-cover .fl-story .fl-photo:after,.fl-poster .fl-story .fl-photo:after,.fl-launch .fl-story .fl-photo:after{display:none}
 .fl-cover .fl-widget,.fl-poster .fl-widget,.fl-launch .fl-widget{margin:0}
 .fl-evidence{margin-top:12px}
}

.fl-foundry{--fl-radius:0}
.fl-foundry .fl-stage{grid-template-columns:1fr .82fr;align-items:end}
.fl-foundry .fl-brand{color:var(--fl-accent)}
.fl-foundry .fl-photo{height:clamp(200px,27vw,390px)}
.fl-foundry .fl-widget{border-left:5px solid var(--fl-accent)}
.fl-blueprint .fl-stage{grid-template-columns:1fr 1fr;align-items:stretch}
.fl-blueprint .fl-widget{align-self:center}
.fl-blueprint .fl-story{padding-left:17px;border-left:2px solid var(--fl-detail)}
.fl-blueprint .fl-photo{height:clamp(155px,16vw,245px);border-radius:2px}
.fl-ledger .fl-stage{grid-template-columns:.86fr 1.14fr;align-items:center}
.fl-ledger .fl-story .fl-photo{height:155px}
.fl-ledger .fl-widget{border-top:4px solid var(--fl-accent)}
.fl-ledger .fl-summary :is(strong,p){font-variant-numeric:tabular-nums}
.fl-retreat{--fl-title:Georgia,serif}
.fl-retreat .fl-stage{grid-template-columns:1.18fr .82fr;gap:clamp(18px,3vw,48px)}
.fl-retreat .fl-story{display:flex;flex-direction:column}
.fl-retreat .fl-photo{order:-1;height:clamp(190px,23vw,360px);margin:0 0 20px!important}
.fl-retreat .fl-title{font-weight:500}
.fl-zine .fl-stage{grid-template-columns:.78fr 1.22fr}
.fl-zine .fl-story{border:1px solid var(--fl-detail);padding:20px;transform:rotate(-1deg)}
.fl-zine .fl-photo{height:140px;margin-top:13px!important}
.fl-zine .fl-title{font-family:Georgia,serif;font-size:clamp(35px,5vw,78px);font-weight:500}
@media(max-width:700px){
 .fl-hero:is(.fl-foundry,.fl-blueprint,.fl-ledger,.fl-retreat,.fl-zine) .fl-stage{grid-template-columns:1fr}
 .fl-zine .fl-story{transform:none;padding:12px}
 .fl-blueprint .fl-story{padding-left:10px}
}
`;
