export const fieldCSS=`
.field-standard{--fs-ink:#111214;--fs-blue:#1742f5;--fs-line:#d9dce2;--fs-tile:#f2f1ef;background:#fff;color:var(--fs-ink);min-height:100vh;font:400 16px/1.5 system-ui,sans-serif;isolation:isolate}
.field-standard *{box-sizing:border-box}.field-standard [hidden]{display:none!important}.field-standard :focus-visible{outline:3px solid #1742f5;outline-offset:3px}
.field-standard a{color:inherit;text-underline-offset:4px}.field-standard button{font:inherit;cursor:pointer}.field-standard button:disabled{cursor:default;opacity:.55}
.field-standard h1,.field-standard h2,.field-standard p{margin:0 0 .65em}.field-standard h1,.field-standard h2{line-height:1.07;letter-spacing:-.045em;font-weight:780}
.field-standard img{display:block;width:100%;object-fit:cover}
.fs-header{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:24px;padding:14px clamp(14px,2.4vw,38px);border-bottom:1px solid var(--fs-line);min-height:68px}
.field-standard .fs-logo{text-decoration:none;font-size:clamp(1.04rem,2.1vw,2rem);font-weight:850;letter-spacing:.12em;white-space:nowrap}
.fs-header nav,.fs-tools,.fs-footer,.fs-links,.fs-heading-row{display:flex;align-items:center;gap:clamp(9px,2vw,26px);flex-wrap:wrap}
.fs-header nav{justify-content:center}.fs-header nav a,.fs-tools a{text-decoration:none;white-space:nowrap}.fs-header nav a[aria-current=page]{color:var(--fs-blue);text-decoration:underline}
.fs-mobile{display:none}.fs-main{padding:clamp(16px,3vw,48px);max-width:1550px;margin:auto;min-height:55vh}.fs-home-main{max-width:none;padding:0 0 24px}
.fs-home{display:grid;grid-template-columns:21.2fr 37.8fr 40.2fr;gap:7px;padding-top:7px}
.fs-home-copy{display:flex;flex-direction:column;justify-content:center;align-items:flex-start;background:var(--fs-hero,#1742f5);color:white;padding:clamp(16px,2.6vw,40px)}
.fs-home-copy h1{font-size:clamp(1.75rem,4.15vw,4.5rem);letter-spacing:-.055em;margin:0 0 .55em}.field-standard .fs-home-cta{font-size:clamp(.95rem,1.4vw,1.3rem);text-decoration:none;border-bottom:1px solid white;padding:0 0 3px}
.fs-home-cta::after{content:' →';margin-left:.5em}.fs-hero-image{display:block;background:var(--fs-tile);height:clamp(320px,31vw,630px)}.fs-hero-image img{height:100%;width:100%;object-position:center}
.fs-heading-row{justify-content:space-between;margin:24px 18px 12px}.fs-heading-row h2{color:var(--fs-blue);font-size:clamp(1.55rem,2.6vw,2.5rem);margin:0}
.fs-page-title{max-width:760px;margin:0 0 24px}.fs-page-title h1{font-size:clamp(2.1rem,5vw,4.4rem);margin:10px 0}
.fs-grid,.fs-look{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px}.fs-look{grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.fs-home-main>.fs-grid{padding:0 18px}.fs-home-main>.fs-primary,.fs-home-main>.fs-quiet{margin:18px 0 0 18px}
.fs-card{min-width:0}.fs-card-img{display:block;background:var(--fs-tile);aspect-ratio:1.12}.fs-card-img img{height:100%}
.fs-card-copy{display:grid;gap:0;padding:8px 0 15px}.fs-card-copy a{text-decoration:none}.fs-card-copy a:hover{text-decoration:underline}.fs-card-copy button{justify-self:start}
.fs-panel{padding:clamp(14px,2vw,26px);border:1px solid var(--fs-line);min-width:0;margin-bottom:12px}
.fs-product{display:grid;grid-template-columns:minmax(0,3fr) minmax(280px,2fr);gap:20px;margin-bottom:28px}.fs-gallery img{aspect-ratio:1.27;background:var(--fs-tile)}.fs-gallery>a,.fs-gallery>button{margin:8px 12px 0 0}.fs-look img{aspect-ratio:1.2;margin-bottom:12px}
.fs-price{font-size:1.25rem;font-weight:740}.fs-footer{margin-top:24px;padding:18px 24px;border-top:1px solid var(--fs-line);font-size:.86rem}.fs-footer p{margin:0}
.field-standard .fs-primary{display:inline-flex;align-items:center;justify-content:center;background:var(--fs-blue);color:white;border:1px solid var(--fs-blue);text-decoration:none;padding:10px 16px;min-height:44px;font-weight:680}
.field-standard .fs-quiet,.fs-option{border:1px solid var(--fs-line);background:white;color:var(--fs-ink);padding:6px 10px;min-height:36px;text-decoration:none}.fs-quiet[aria-pressed=true],.fs-option[aria-pressed=true]{background:#eef1ff;color:#102d9a;border-color:var(--fs-blue)}
.fs-option[data-unavailable]{text-decoration:line-through;color:#696b72}.fs-colour{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:8px 0}.fs-colour span{min-width:75px}
.fs-choices{margin:14px 0}.fs-choices button{margin:3px 5px 3px 0}.fs-filter-drawer{margin-bottom:14px;background:#f6f7fa}.fs-filter-drawer summary{cursor:pointer;padding:10px 14px;font-weight:650}
.fs-filters{display:grid;grid-template-columns:2fr repeat(5,minmax(0,1fr)) auto;gap:10px;align-items:end;padding:0 14px 14px}
.field-standard label{display:block;font-size:.94rem}.field-standard input:not([type=checkbox]),.field-standard select{display:block;width:100%;min-height:42px;background:#fff;border:1px solid #a5a8b0;color:#111;padding:7px 9px;font:inherit;margin:3px 0}
.field-standard input[type=checkbox]{margin:0 8px 0 0}.field-standard .fs-check{display:flex;align-items:center;min-height:36px}
.fs-bag-line{display:grid;grid-template-columns:minmax(70px,115px) 1fr;gap:16px;border-top:1px solid var(--fs-line);padding:10px 0}.fs-bag-line button{margin-right:7px}.fs-error,[data-fs-payment-error]{color:#9b1424}.fs-release{color:#1034cb}.fs-status{margin-top:14px!important}
@media(max-width:1050px){.fs-header{gap:12px}.fs-grid{grid-template-columns:repeat(4,minmax(0,1fr))}.fs-filters{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(max-width:779px){
 .fs-header{grid-template-columns:auto 1fr auto;gap:8px;position:relative}.fs-header>.fs-desktop{display:none}.fs-mobile{display:block;order:2}.fs-tools{order:3;justify-content:flex-end;font-size:.82rem}.fs-tools>a:nth-child(2){display:none}
 .fs-mobile summary{cursor:pointer}.fs-mobile nav{position:absolute;z-index:4;top:100%;left:0;right:0;justify-content:flex-start;padding:14px;border-bottom:1px solid var(--fs-line);background:#fff}
 .fs-home{grid-template-columns:1fr 1fr}.fs-home-copy{grid-column:1/-1;min-height:215px}.fs-home-copy h1{max-width:9ch;font-size:2.7rem}.fs-hero-image{height:clamp(142px,50vw,290px)}
 .fs-grid,.fs-look{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.fs-product{grid-template-columns:1fr}.fs-home-main>.fs-grid{padding:0 12px}.fs-heading-row{margin:16px 12px 10px}
 .fs-filter-drawer[open]{position:fixed;inset:0 0 0 auto;width:min(90vw,420px);z-index:5;box-shadow:0 0 0 100vmax #14192a77;overflow:auto;background:#fff}
 .fs-filter-drawer[open] summary::after{content:' · Close'}.fs-filters{grid-template-columns:1fr;padding:10px 14px}
}
@media(max-width:390px){.fs-tools{gap:6px}.field-standard .fs-logo{font-size:.88rem}.fs-header{gap:6px}}

@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
`;
