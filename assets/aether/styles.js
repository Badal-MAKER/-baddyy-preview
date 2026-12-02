export const aetherCSS = `
.aether{--ae-bg:#090d16;--ae-card:#101824;--ae-outline:#253345;--ae-ink:#f3f7fb;--ae-sub:#a8b9c9;--ae-accent:#10b981;--ae-light:#5ee9b8;margin:0;color:var(--ae-ink);font-family:Inter,Arial,sans-serif;background:var(--ae-bg);line-height:1.35}
.aether *{box-sizing:border-box}.aether h1,.aether h2,.aether p{margin:0}.aether a{text-decoration:none;color:inherit}.aether button{cursor:pointer;font:inherit;color:inherit}.aether [hidden]{display:none!important}
.aether :is(a,button,input,select):focus-visible{outline:2px solid var(--ae-light);outline-offset:3px}
.ae-shell{width:min(100% - 112px,1304px);margin-inline:auto}
.ae-header{background:#0d1723;border-bottom:1px solid #273647}
.ae-top{display:flex;gap:29px;align-items:center;height:69px}
.ae-brand{display:flex;gap:9px;align-items:center;line-height:1.08;white-space:nowrap}
.ae-brand strong{font-size:21px;letter-spacing:.14em;font-weight:850}
.ae-brand small{display:block;font-size:7px;letter-spacing:.16em;color:var(--ae-sub);margin-top:3px;font-weight:700}
.ae-icon{display:grid;place-items:center;width:22px;height:22px;color:var(--ae-light);background:#15352f;border:1px solid #224a42;border-radius:5px;font-size:13px;font-weight:700;line-height:1;flex-shrink:0}
.ae-brand .ae-icon{width:29px;height:29px;color:var(--ae-light);background:#124336;border-color:#2c8d71;font-size:22px;font-weight:900}
.ae-top nav{display:flex;gap:20px;align-items:stretch;align-self:stretch}
.ae-nav-link{position:relative;display:flex;align-items:center;color:var(--ae-sub)!important;font-size:12px;font-weight:700;white-space:nowrap}
.ae-nav-link[aria-current=page],.ae-nav-link:hover{color:var(--ae-light)!important}
.ae-nav-link[aria-current=page]:after{content:'';position:absolute;left:0;right:0;bottom:-1px;height:2px;background:var(--ae-accent)}
.ae-search{margin-left:auto;max-width:220px;flex:1;text-align:left;border:1px solid #344458;background:#14202c;border-radius:7px;padding:8px 10px;font-size:11px!important;color:var(--ae-sub)!important;white-space:nowrap}
.ae-profile{display:flex;align-items:center;gap:8px;text-align:left;background:none;border:0;padding:0;white-space:nowrap}
.ae-profile b{display:block;font-size:11px}.ae-profile small{display:block;font-size:10px;color:var(--ae-sub)}
.ae-avatar{border-radius:50%;background:#1d3b35;color:#a5f0da;border:1px solid #42a68b;width:32px;height:32px;display:grid;place-items:center;font-size:10px;font-weight:800}
.ae-hero{background:radial-gradient(ellipse at 88% -47%,#163b3a,#090d16 65%)}
.ae-intro{padding:27px 0 21px}
.ae-heading{display:flex;align-items:center;justify-content:space-between;gap:17px}
.ae-eyebrow{font:700 10px/1.35 ui-monospace,monospace;letter-spacing:.15em;color:var(--ae-light)}
.ae-headline{font-size:clamp(40px,5.6vw,81px);line-height:1.01;letter-spacing:-.068em;font-weight:760;margin:9px 0!important;text-wrap:balance}
.ae-headline em{color:var(--ae-light);font-style:normal}
.ae-lede{font-size:15px;color:var(--ae-sub);line-height:1.45}
.ae-health{border:1px solid #315248;display:flex;align-items:center;gap:11px;background:#11292457;padding:10px 12px;border-radius:8px;white-space:nowrap}
.ae-health strong{font-size:11px}.ae-health small{display:block;font-size:10px;color:var(--ae-sub);margin-top:3px}
.ae-dot{display:inline-block;width:6px;height:6px;background:var(--ae-light);border-radius:50%;box-shadow:0 0 0 3px #28b88927;flex:0 0 6px}
.ae-rolebar{display:flex;align-items:center;gap:11px;margin-top:16px;color:var(--ae-sub);font-weight:700;font-size:11px}
.ae-roles{display:flex;flex-wrap:wrap;gap:5px}
.ae-roles button{background:#111b27;border:1px solid var(--ae-outline);color:var(--ae-sub);padding:6px 11px;border-radius:6px;font-size:11px;font-weight:700;white-space:nowrap}
.ae-roles button[aria-pressed=true]{background:#12352d;color:var(--ae-light);border-color:#278f74}
.ae-grid{display:grid;grid-template-columns:1.06fr 1.36fr .80fr;gap:13px;padding-bottom:15px}
.ae-card{min-width:0;background:linear-gradient(148deg,#121c2a,#0f1723 75%);border:1px solid var(--ae-outline);border-radius:11px;padding:14px 15px}
.ae-card-head,.ae-card-label{display:flex;gap:7px;align-items:center;min-height:24px}
.ae-card-head{justify-content:space-between;margin-bottom:8px}
.ae-card-head h2{font-size:14px;font-weight:760;letter-spacing:-.02em}
.ae-link{background:none;border:0;padding:3px 0;font-size:11px;color:var(--ae-sub)!important;font-weight:700;white-space:nowrap}
.ae-link:hover,.ae-action:hover,.ae-primary:hover{text-decoration:underline;text-underline-offset:3px}
.ae-network,.ae-calculator{display:flex;flex-direction:column}
.ae-map{height:154px;margin-inline:-7px;overflow:hidden}
.ae-map img{display:block;width:100%;height:100%;object-fit:contain}
.ae-mapstats,.ae-fleet-inner{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.ae-mapstats{margin-top:auto;border-top:1px solid var(--ae-outline);padding-top:9px}
.ae-mapstats div+div{border-left:1px solid var(--ae-outline);padding-left:10px}
.ae-mapstats strong,.ae-fleet-inner strong,.ae-calc-end strong{display:block;font-size:26px;font-weight:800;line-height:1;letter-spacing:-.05em;font-variant-numeric:tabular-nums}
.ae-mapstats span,.ae-fleet-inner span,.ae-calc-end span{color:var(--ae-sub);font-size:10px;display:block;margin-top:4px}
.ae-green{color:var(--ae-light)}.ae-amber{color:#f9ba75}
.ae-calculator{border-color:#2c6c5c;background:radial-gradient(ellipse at 100% -70%,#17443a,#101b28 65%)}
.ae-chip{font-size:9px;color:var(--ae-light);background:#12362d;border:1px solid #24584b;border-radius:4px;padding:4px 7px;white-space:nowrap}
.ae-chip .ae-dot,.ae-live .ae-dot{margin-right:4px;width:4px;height:4px;box-shadow:none;vertical-align:2px}
.ae-route{display:grid;grid-template-columns:1fr auto 1fr;gap:9px;align-items:end;margin-bottom:10px}
.ae-route label{display:grid;gap:4px;font-size:10px;color:var(--ae-sub);font-weight:700;min-width:0}.ae-route>span{padding-bottom:5px;color:var(--ae-sub)}
.ae-route select{border:1px solid #2c4050;background:#0f1a27;color:var(--ae-ink);border-radius:5px;padding:6px;font:700 11px Arial,sans-serif;min-width:0}
.ae-range>span{display:flex;justify-content:space-between;color:var(--ae-sub);line-height:1.25;font-size:10px;font-weight:700}
.ae-range output{color:var(--ae-ink);font-variant-numeric:tabular-nums}
.ae-range input{width:100%;margin:6px 0 10px;height:5px;appearance:none;border-radius:6px;background:linear-gradient(to right,var(--ae-accent) var(--ae-fill,50%),#283b4b var(--ae-fill,50%));cursor:pointer}
.ae-range input::-webkit-slider-thumb{appearance:none;background:var(--ae-light);border:2px solid #143d34;box-shadow:0 0 0 1px var(--ae-accent);width:13px;height:13px;border-radius:50%}
.ae-range input::-moz-range-thumb{background:var(--ae-light);border:2px solid #143d34;width:12px;height:12px;border-radius:50%}
.ae-calc-end{display:grid;grid-template-columns:1fr .72fr auto;align-items:end;gap:8px;margin-top:auto;padding-top:7px;border-top:1px solid #2a4350}
.ae-calc-end strong{margin-top:3px;white-space:nowrap}.ae-calc-end>div:nth-child(2) strong{font-size:22px}
.ae-primary{display:inline-flex;justify-content:center;align-items:center;background:var(--ae-accent);border:1px solid var(--ae-accent);color:#031a12!important;padding:8px 10px;border-radius:6px;font-size:11px;font-weight:820;white-space:nowrap}
.ae-capacity{display:flex;justify-content:space-between;align-items:center;margin:4px 0 9px}
.ae-capacity strong{display:block;font-size:42px;font-weight:800;letter-spacing:-.065em;line-height:1}
.ae-capacity em{font-style:normal;color:var(--ae-light);font-size:23px}
.ae-capacity small{color:var(--ae-sub);font-size:10px}
.ae-ring{width:63px;height:63px;border-radius:50%;background:conic-gradient(var(--ae-accent) 92%,#2d4153 92%);display:grid;place-items:center;box-shadow:0 0 22px #10b98122}
.ae-ring:after{content:'';width:48px;height:48px;border-radius:50%;background:#131e2c}
.ae-depots>div{display:grid;grid-template-columns:1fr .95fr 29px;align-items:center;gap:6px;padding:6px 0;border-top:1px solid var(--ae-outline);font-size:10px;color:var(--ae-sub)}
.ae-depots b{font-size:10px;color:var(--ae-ink);text-align:right}
.ae-depots meter{height:6px;width:100%;background:#263c4a;border:0;border-radius:4px;appearance:none}
.ae-depots meter::-webkit-meter-bar{height:5px;background:#263c4a;border:0;border-radius:4px}
.ae-depots meter::-webkit-meter-optimum-value{background:#22a987;border-radius:4px}
.ae-fleet-inner{grid-template-columns:1fr .68fr .95fr;align-items:end}.ae-bars{display:flex;align-items:end;gap:3px;height:33px}
.ae-bars i{display:block;flex:1;border-radius:2px 2px 0 0;background:#228970}.ae-bars i:nth-child(2n){background:#2c5858}.ae-bars i:last-child{background:#41caa6}
.ae-bars i:nth-child(1){height:52%}.ae-bars i:nth-child(2){height:74%}.ae-bars i:nth-child(3){height:65%}.ae-bars i:nth-child(4){height:87%}.ae-bars i:nth-child(5){height:78%}.ae-bars i:nth-child(6){height:97%}.ae-bars i:nth-child(7){height:87%}
.ae-live{font:700 8px ui-monospace,monospace;white-space:nowrap;color:var(--ae-sub)}
.ae-events>div{display:grid;grid-template-columns:auto 1fr auto auto;align-items:center;gap:6px;border-top:1px solid var(--ae-outline);padding:3px 0}
.ae-events .ae-icon{width:16px;height:16px;font-size:9px}
.ae-events b{font-size:10px}.ae-events span:not(.ae-icon),.ae-events time{font:650 8px ui-monospace,monospace;color:var(--ae-sub);white-space:nowrap}
.ae-actions{display:grid;grid-template-columns:1fr 1fr;gap:5px}
.ae-action{background:#192638;color:var(--ae-ink);font-size:10px;font-weight:700;border:1px solid #2e4054;border-radius:5px;padding:5px 6px;white-space:nowrap}.ae-featured{background:#15392f;color:#86f5cf!important;border-color:#2b826a}
.ae-footer{border-block:1px solid #243345;background:#0d1623}
.ae-trust{min-height:81px;display:grid;align-items:center;grid-template-columns:153px 1fr auto;gap:15px}
.ae-proof-title strong{font-size:13px;line-height:1.1;display:block;max-width:151px}
.ae-proof-title small{display:block;font-size:9px;margin-top:4px;color:var(--ae-sub)}
.ae-wordmarks{display:flex;align-items:center;justify-content:space-around;gap:9px;color:#acbac7;font-size:13px;font-weight:850;white-space:nowrap;letter-spacing:.035em}
.ae-cargill{font:italic 750 18px Georgia,serif;letter-spacing:-.035em}.ae-glencore{font:600 15px Georgia,serif;letter-spacing:0}
.ae-badges{display:flex;gap:5px;flex-wrap:wrap}
.ae-badges span{font-size:9px;color:#c8e6dd;border:1px solid #315c55;padding:6px;border-radius:5px;white-space:nowrap;font-weight:720}
.ae-badges i{font-style:normal;color:var(--ae-light)}
.ae-dialog{width:min(510px,100% - 30px);margin:auto;background:#111c29;color:var(--ae-ink);border:1px solid #3e665d;border-radius:11px;padding:20px}
.ae-dialog::backdrop{background:#020708c7}.ae-dialog-top{display:flex;justify-content:space-between;gap:14px;margin-bottom:14px}
.ae-dialog input{width:100%;padding:10px;border:1px solid var(--ae-outline);background:var(--ae-bg);color:var(--ae-ink);border-radius:4px}
.ae-dialog ul{padding:0;margin-top:12px;list-style:none}.ae-dialog li{margin-block:7px;color:var(--ae-light)}
@media(max-width:1100px){.ae-shell{width:calc(100% - 42px)}.ae-top{gap:14px}.ae-top nav{gap:11px}.ae-card{padding-inline:11px}}
@media(max-width:950px){.ae-top{flex-wrap:wrap;height:auto;padding-top:11px;gap:12px}.ae-top nav{order:6;flex-basis:100%;overflow:auto}.ae-nav-link{padding:9px 0}.ae-health{display:none}.ae-grid{grid-template-columns:1fr 1fr}.ae-calculator{grid-column:2;grid-row:1}.ae-warehouse{grid-column:1;grid-row:2}.ae-trust{grid-template-columns:auto 1fr}.ae-badges{grid-column:2;padding-bottom:11px}.ae-proof-title{grid-row:span 2}}
@media(max-width:630px){.ae-shell{width:calc(100% - 24px)}.ae-top{gap:8px}.ae-search{font-size:10px!important;padding:5px 6px}.ae-profile small,.ae-profile b{display:none}.ae-lede{font-size:12px}.ae-rolebar{align-items:start}.ae-rolebar>span{padding-top:5px;white-space:nowrap}.ae-grid{grid-template-columns:1fr}.ae-grid .ae-card{grid-column:auto;grid-row:auto}.ae-calculator{order:-1}.ae-map{height:165px}.ae-trust{display:flex;align-items:start;flex-direction:column;padding:11px 0;gap:9px}.ae-wordmarks{width:100%;justify-content:start;flex-wrap:wrap}.ae-badges{padding-bottom:0}}
.ae-compare-tools{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;margin-top:6px}
.ae-compare-output{font-size:11px;line-height:1.4;color:var(--ae-sub);margin-top:5px!important}
.ae-calculator [data-ae-share-url]{width:100%;margin-top:6px;padding:5px;color:var(--ae-ink);background:#0f1a27;border:1px solid var(--ae-outline);border-radius:4px;font-size:11px}
`;
