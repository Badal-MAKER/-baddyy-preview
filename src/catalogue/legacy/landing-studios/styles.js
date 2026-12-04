export const landingCSS=`
.bd-land{--back:#e8eef1;--ink:#102a39;--accent:#ffc75a;--button:#102a39;--on:#fff;background:var(--back);color:var(--ink);padding:clamp(20px,5vw,64px) clamp(14px,5vw,68px);font:16px/1.5 system-ui,sans-serif}
.bd-land *{min-width:0;box-sizing:border-box}
.bd-land h1{font-size:clamp(2.04rem,5.8vw,5rem);line-height:1;letter-spacing:-.07em;margin:.18em 0;overflow-wrap:anywhere}
.bd-land h2{font-size:clamp(1.12rem,2.5vw,1.68rem);line-height:1.12;margin:0 0 .5rem}
.bd-land p{max-width:65ch;margin:0 0 .7em}
.bd-land .bd-land-kicker{font-size:.74rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase}
.bd-land-photo{display:block;max-width:100%;width:100%;height:auto;aspect-ratio:16/9;object-fit:cover}
.bd-land-hero,.bd-land-reading,.bd-land-readiness{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(12px,3vw,36px);align-items:start}
.bd-land-cover .bd-land-photo{margin-top:18px}
.bd-land [data-landing-tool]{padding:clamp(12px,3vw,28px);background:#fff;color:#182629}
.bd-land label{display:flex;flex-direction:column;gap:4px;font-weight:650;font-size:.9rem;margin-bottom:8px}
.bd-land label:has([type=checkbox]){flex-direction:row;align-items:center;min-height:44px;gap:8px}
.bd-land input,.bd-land select,.bd-land button{color:inherit;font:inherit;max-width:100%;accent-color:#536b54}
.bd-land select,.bd-land input[type=number]{display:block;width:100%;padding:.5rem;min-height:44px;border:1px solid #8ea4a4;background:#fff;color:#182629}
.bd-land input[type=range]{width:100%;min-height:38px}
.bd-land input[type=checkbox]{width:18px;height:18px}
.bd-land button,.bd-land-cta{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:.45rem .78rem;border:1px solid transparent;background:var(--button);color:var(--on);font-weight:750;text-align:center;text-decoration:none;cursor:pointer}
.bd-land :focus-visible{outline:3px solid #5375b2;outline-offset:2px}
.bd-land [hidden]{display:none!important}
.bd-land-progress,.bd-land-small{font-size:.79rem}
.bd-land output{font-size:1.2rem;font-weight:850;display:block;margin:.3em 0}
.bd-land-controls{display:flex;flex-wrap:wrap;gap:6px;margin-top:.65rem}
.bd-land .bd-land-cta{margin-top:.65rem}
.bd-land-sum{background:var(--accent);padding:8px 11px;margin-bottom:14px}.bd-land-sum p{margin:2px 0 0}
.bd-land-archive{--back:#f2ede0;--ink:#282e20;--button:#3c492e}
.bd-land-archive h1,.bd-land-archive h2,.bd-land-archive article blockquote{font-family:Georgia,serif;letter-spacing:-.04em}
.bd-land-archive article>div+div{margin-top:1.6rem}
.bd-land-archive .bd-land-reading{grid-template-columns:minmax(0,3fr) minmax(0,1fr);border-top:1px solid #c4bdad;padding-top:14px}
.bd-land-archive aside{border-top:3px solid #667653;font-size:.86rem}.bd-land-archive blockquote{border-left:3px solid #798469;background:#dedfc4;padding:.7rem 1rem;margin:1rem 0;font-size:1.24rem}
.bd-land-archive [data-landing-tool]{border-radius:6px;background:#fbf8f0}.bd-land-readiness{background:#dce2c8;padding:12px;grid-template-columns:minmax(0,1fr) minmax(0,2fr)}
.bd-land-matrix{--back:#eef7ef;--ink:#142e24;--button:#264b35}.bd-land-flat{padding-bottom:12px}.bd-land-matrix [data-landing-tool]{border:1px solid #bdd1c3;border-radius:10px}
.bd-land-filters{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px 10px}
.bd-land table{width:100%;table-layout:fixed;border-collapse:collapse;text-align:center;font-size:clamp(.68rem,1.9vw,.95rem)}.bd-land th,.bd-land td{padding:.51em .2em;border-bottom:1px solid #c6d8cb;overflow-wrap:anywhere}.bd-land th:first-child{width:30%;text-align:left}.bd-land thead{background:#e3eee5}.bd-land .is-selected{background:#cff0da;font-weight:850}
.bd-land-footnote{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.35fr);align-items:center;gap:14px;margin-top:18px}.bd-land-footnote img{max-height:130px}
.bd-land-contrast{--back:#151917;--ink:#f8f9ec;--button:#dafa8b;--on:#22311b}.bd-land-contrast [data-landing-tool]{padding:6px 0;background:transparent;color:inherit}.bd-land-contrast select{max-width:260px}
.bd-land-pair{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:12px 0}.bd-land-pair>div{border-radius:16px;padding:clamp(9px,3vw,26px);min-height:135px}
.bd-land-before{background:#303230;color:#fff1e9;border:1px solid #a87265}.bd-land-after{background:#dafa8b;color:#21301b}.bd-land-pair strong{font-size:1.14rem}.bd-land-pair p{margin:.25rem 0}
.bd-land-booking{--back:#271728;--ink:#ffefd7;--button:#432a40;--on:#fff3dd}.bd-land-booking .bd-land-intro{padding-bottom:9px}.bd-land-booking h1{font-family:Georgia,serif}
.bd-land-booking [data-landing-tool]{background:#fbefd4;border-radius:20px}.bd-land-booking .bd-land-cta,.bd-land-booking select{border-radius:999px}.bd-land-booking .bd-land-photo{border-radius:20px}
@media(max-width:820px){.bd-land-hero,.bd-land-reading,.bd-land-archive .bd-land-reading,.bd-land-readiness{grid-template-columns:minmax(0,1fr)}.bd-land-photo{max-height:255px}.bd-land-move .bd-land-photo{display:none}.bd-land-booking .bd-land-photo{max-height:165px;margin-top:0}.bd-land-filters{grid-template-columns:repeat(2,minmax(0,1fr))}.bd-land-contrast .bd-land-pair{font-size:.81rem}.bd-land-footnote img{max-height:95px}}
`;
