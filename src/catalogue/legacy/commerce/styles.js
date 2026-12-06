export const commerceCSS = `
.sc-store{--sc-line:color-mix(in srgb,var(--wb-text) 20%,transparent);--sc-paper:var(--wb-background);--sc-surface:var(--wb-surface);--sc-ink:var(--wb-text);--sc-muted:var(--wb-muted);--sc-cta:var(--wb-primary);--sc-on:var(--wb-on-primary);--sc-accent:var(--wb-accent);--sc-header:var(--sc-paper);color:var(--sc-ink);background:var(--sc-paper);font-family:var(--wb-font-body),system-ui,sans-serif}
.sc-signal{--sc-cta:#1746ed;--sc-on:#fff}
.sc-signal .sc-stage> .sc-photo img{object-position:86% center}
.sc-signal .sc-stage-right .sc-stack{gap:.8rem}
.sc-signal .sc-stage-right [data-sc-add]{padding-inline:1.55rem}
.sc-supply{--sc-cta:#6de8cb;--sc-on:#102d32}
.sc-store *{box-sizing:border-box;min-width:0}
.sc-store h1,.sc-store h2,.sc-store h3{margin:0;font-family:var(--wb-font-heading),system-ui,sans-serif;line-height:1.05}
.sc-store h1{font-size:clamp(2.3rem,5vw,5rem);letter-spacing:-.05em}
.sc-store h2{font-size:clamp(1.35rem,2.4vw,2.15rem);letter-spacing:-.025em}
.sc-store p{margin:0}
.sc-store a{color:inherit}
.sc-store a:focus-visible,.sc-store button:focus-visible,.sc-store input:focus-visible,.sc-store select:focus-visible,.sc-store textarea:focus-visible{outline:2px solid var(--sc-ink);outline-offset:4px}
.sc-store button,.sc-store select,.sc-store input:not([type=checkbox]),.sc-store textarea{min-height:44px}
.sc-store [hidden]{display:none!important}
.sc-header{background:var(--wb-background);color:var(--wb-text)}
.sc-header>div{max-width:1500px}
.sc-header-signal{background:#10142b;color:#f3f5ff}
.sc-header-pace{background:#141313;color:#fffdf9}
.sc-header-dew{background:#6a1b44;color:#fff5f0}
.sc-header-hearth{background:#43266a;color:#fffcf8}
.sc-header-supply{background:#073b3a;color:#f8fcfb}
.sc-header-signal summary,.sc-header-pace summary,.sc-header-dew summary,.sc-header-hearth summary,.sc-header-supply summary{border:1px solid currentColor}
.sc-hero-copy{display:grid;align-content:start;gap:1rem;padding:clamp(1.2rem,3.2vw,3.25rem)}
.sc-hero-copy p{max-width:48ch;color:var(--sc-muted);line-height:1.5}
.sc-content{max-width:1440px;margin:auto;padding:0 clamp(.9rem,2.35vw,2.25rem) 2rem}
.sc-content>.sc-hero-copy{padding-inline:0}
.sc-photo img{display:block;width:100%;height:100%;object-fit:cover}
.sc-photo-note{position:absolute;right:.75rem;bottom:.75rem;padding:.3rem .55rem;background:var(--sc-paper);color:var(--sc-muted);font-size:.75rem}
.sc-photo{position:relative;min-height:230px;overflow:hidden;background:var(--sc-surface)}
.sc-stage{display:grid;grid-template-columns:minmax(0,1.46fr) minmax(0,1fr);align-items:stretch;gap:clamp(.65rem,2vw,1.75rem);max-width:1530px;margin:auto;padding:clamp(.7rem,2vw,1.6rem)}
.sc-stage> .sc-photo{min-height:clamp(375px,44vw,660px)}
.sc-stage-right,.sc-stage>.sc-work{align-self:stretch;background:var(--sc-surface);padding:clamp(1rem,2.2vw,2.3rem)}
.sc-stage-right>.sc-hero-copy,.sc-stage-left>.sc-hero-copy{padding:0 0 1.15rem}
.sc-stage-right h1{font-size:clamp(2.05rem,4.1vw,4.2rem)}
.sc-stage-right>.sc-work{padding:0}
.sc-campaign{max-width:1530px;margin:auto}
.sc-campaign>.sc-work{padding:clamp(1rem,2.4vw,2.2rem)}
.sc-banner{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.65fr);min-height:clamp(245px,37vw,570px)}
.sc-banner>.sc-hero-copy{align-content:center}
.sc-banner>.sc-photo{min-height:0}
.sc-pace .sc-banner>.sc-hero-copy{background:var(--sc-cta);color:var(--sc-on);text-transform:uppercase}
.sc-pace .sc-banner>.sc-hero-copy p{color:inherit;text-transform:none}
.sc-pace .sc-banner h1{font-family:Impact,'Arial Narrow',var(--wb-font-heading),sans-serif;font-size:clamp(3rem,8.4vw,8rem);line-height:.86;letter-spacing:-.04em}
.sc-pace .sc-banner img{object-position:72% 50%}
.sc-pace .sc-shelf li{border-top:4px solid var(--sc-cta);border-radius:0}
.sc-pace .sc-work h2{font-family:Impact,'Arial Narrow',sans-serif}
.sc-dew{font-family:system-ui,sans-serif}
.sc-dew .sc-stage{padding:0;gap:0;grid-template-columns:minmax(0,1.9fr) minmax(0,1fr)}
.sc-dew .sc-stage> .sc-photo{min-height:clamp(440px,51vw,730px)}
.sc-dew .sc-stage img{object-position:70% center}
.sc-dew h1,.sc-dew h2{font-family:Georgia,serif;font-weight:400}
.sc-dew .sc-stage-right{background:var(--sc-paper);padding-top:clamp(2rem,6vw,5rem)}
.sc-dew .sc-price{font-family:Georgia,serif}
.sc-rail-layout{display:grid;grid-template-columns:clamp(125px,15vw,215px) minmax(0,1fr);margin:auto;max-width:1530px}
.sc-rail{display:grid;align-content:start;gap:.15rem;padding:clamp(.75rem,1.6vw,1.6rem);background:var(--sc-surface)}
.sc-rail-link{min-height:44px;display:flex;align-items:center;padding:.7rem .35rem;border-bottom:1px solid currentColor;text-decoration:none}
.sc-hearth .sc-rail{background:var(--sc-cta);color:var(--sc-on)}
.sc-hearth .sc-stage{gap:0;padding:0}
.sc-hearth .sc-stage-right,.sc-hearth .sc-stage>.sc-work{padding:clamp(1rem,2.5vw,2.3rem)}
.sc-hearth .sc-stage-left h1,.sc-hearth h2{font-family:Georgia,serif;font-weight:500}
.sc-hearth .sc-stage-left>.sc-hero-copy{padding:clamp(1rem,2vw,2rem)}
.sc-hearth .sc-stage-left .sc-photo{height:clamp(380px,42vw,650px)}
.sc-room .sc-stage-left .sc-photo{height:clamp(340px,41vw,620px)}
.sc-supply .sc-banner{min-height:0;height:clamp(180px,16vw,260px);grid-template-columns:minmax(0,1.65fr) minmax(0,1fr);background:var(--sc-surface)}
.sc-supply .sc-banner h1{font-size:clamp(2.05rem,4.4vw,4rem)}
.sc-supply .sc-campaign>.sc-work{padding-top:1rem}
.sc-terrain .sc-banner{min-height:0;height:clamp(240px,26vw,425px);grid-template-columns:minmax(0,.85fr) minmax(0,1.7fr)}
.sc-terrain .sc-banner>.sc-hero-copy{background:#725732;color:#fff9ed}
.sc-terrain .sc-banner>.sc-hero-copy p{color:inherit}
.sc-terrain .sc-banner img{object-position:65% 74%}
.sc-terrain h1,.sc-terrain h2{font-family:Georgia,serif;font-weight:500}
.sc-home-services{display:flex;gap:.45rem 1.6rem;flex-wrap:wrap;border-top:1px solid var(--sc-line);max-width:1500px;margin:1rem auto 0;padding:1rem clamp(1rem,3vw,2.75rem)}
.sc-link{display:inline-flex;align-items:center;width:fit-content;text-decoration:underline;text-underline-offset:.3em;font-weight:650;padding:.25rem 0}
.sc-btn,.sc-store a.sc-btn{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:.6rem 1rem;background:var(--sc-cta);color:var(--sc-on);border:1px solid var(--sc-cta);text-decoration:none;cursor:pointer;font:inherit;font-weight:670;text-align:center;border-radius:.3rem}
.sc-btn.secondary,.sc-store a.sc-btn.secondary{background:transparent;color:inherit;border-color:var(--sc-line)}
.sc-btn:disabled{opacity:.56;cursor:not-allowed}
.sc-btn:hover:not(:disabled){filter:brightness(.88)}
.sc-box{border:1px solid var(--sc-line);padding:clamp(.8rem,2vw,1.45rem);background:var(--sc-paper)}
.sc-field{display:grid;gap:.3rem;font-weight:600}
.sc-field input:not([type=checkbox]),.sc-field textarea,.sc-field select{display:block;width:100%;padding:.55rem .65rem;color:var(--sc-ink);background:var(--sc-paper);border:1px solid var(--sc-line);border-radius:.25rem}
.sc-field input[type=checkbox]{margin-right:.45rem}
.sc-fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,145px),1fr));gap:.65rem}
.sc-stack{display:grid;gap:1rem;align-content:start}
.sc-tools{display:flex;flex-wrap:wrap;align-items:center;gap:.45rem .75rem}
.sc-actions{display:flex;flex-wrap:wrap;gap:.6rem}
.sc-options{display:flex;flex-wrap:wrap;gap:.5rem}
.sc-option{display:inline-flex;justify-content:center;align-items:center;gap:.45rem;border:1px solid var(--sc-line);background:var(--sc-paper);color:var(--sc-ink);padding:.42rem .75rem;border-radius:.25rem;cursor:pointer;font:inherit}
.sc-option[aria-pressed=true]{border-color:var(--sc-ink);box-shadow:0 0 0 1px var(--sc-ink) inset}
.sc-option:disabled{opacity:.5;cursor:not-allowed;text-decoration:line-through}
.sc-swatch{width:1.05rem;height:1.05rem;flex:none;border:1px solid var(--sc-line);border-radius:50%}
.sc-price{font-size:clamp(1.3rem,2.2vw,2rem);font-weight:620;font-variant-numeric:tabular-nums}
.sc-meta{color:var(--sc-muted);font-size:.875rem;line-height:1.5}
.sc-out{font-weight:650;text-decoration:underline;text-underline-offset:.18em}
.sc-status{position:fixed;z-index:41;right:1rem;bottom:1rem;max-width:min(30rem,calc(100vw - 2rem))}
.sc-status:not(:empty){padding:.7rem 1rem;background:var(--sc-paper);color:var(--sc-ink);border:1px solid var(--sc-ink);box-shadow:0 2px 10px #0002}
.sc-shelf{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1rem;list-style:none;margin:0;padding:0}
.sc-shelf li{display:grid;align-content:start;gap:.55rem;padding:1rem;border:1px solid var(--sc-line);background:var(--sc-paper)}
.sc-card-photo{aspect-ratio:3/2;width:100%;height:auto;object-fit:cover}
.sc-catalog-actions{display:flex;flex-wrap:wrap;gap:.55rem;margin-top:auto}
.sc-layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(15rem,.38fr);gap:1rem;align-items:start}
.sc-purchase{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(15rem,1fr);gap:1.2rem}
.sc-purchase .sc-card-photo{aspect-ratio:4/3;max-height:620px}
.sc-purchase aside{align-self:start}
.sc-table-wrap{overflow:auto}
.sc-table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums;text-align:left}
.sc-table th,.sc-table td{border-bottom:1px solid var(--sc-line);padding:.65rem;vertical-align:middle}
.sc-table thead{background:var(--sc-surface)}
.sc-table input[type=number]{width:5rem}
.sc-table small{display:block;color:var(--sc-muted)}
.sc-cart-list{list-style:none;margin:0;padding:0;display:grid;gap:.6rem}
.sc-cart-row{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:.7rem;align-items:start;padding:.8rem;border:1px solid var(--sc-line)}
.sc-cart-row input{width:5.2rem}
.sc-plan{display:grid;gap:.35rem;padding:1rem;border:1px solid var(--sc-line);background:var(--sc-paper)}
.sc-plan-unit{border:2px solid var(--sc-ink);max-width:100%;height:2rem;display:grid;place-items:center;text-align:center}
.sc-plan-space{min-height:3rem;border-inline:1px dashed var(--sc-line);text-align:center;padding:.6rem}
.sc-swatch-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:.4rem}
.sc-swatch-tile{min-height:66px;display:grid;place-items:center;border:1px solid var(--sc-line);border-radius:.4rem}
.sc-swatch-tile span{width:55%;height:34%;border-radius:55% 48% 40% 49%;transform:rotate(-12deg)}
.sc-drawing{min-height:120px;display:grid;place-items:center;padding:1rem;background:var(--sc-paper);border:1px solid var(--sc-line)}
.sc-drawing span{display:grid;place-items:center;padding:.55rem;width:min(100%,215px);min-height:58px;border:2px solid var(--sc-ink);border-radius:.25rem .25rem 1.8rem 1.8rem;text-align:center;overflow-wrap:anywhere;font-family:Georgia,serif}
.sc-drawer{position:fixed;inset:0 0 0 auto;max-height:100dvh;height:100%;width:min(100%,29rem);max-width:100%;padding:1.25rem;margin:0;background:var(--sc-paper);color:var(--sc-ink);border:1px solid var(--sc-line);overflow:auto}
.sc-drawer::backdrop{background:#1118}
.sc-order-summary textarea{width:100%}
.sc-terrain .sc-shelf li{border-top:2px solid var(--sc-cta)}
@media (max-width:1000px){.sc-rail-layout{grid-template-columns:1fr}.sc-rail{display:flex;flex-wrap:wrap;padding:.5rem .85rem;gap:0 .7rem}.sc-rail-link{border:0;padding:.45rem}.sc-stage{gap:.55rem}.sc-shelf{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (min-width:768px) and (max-width:1050px){.sc-header>div>nav,.sc-header>div>div{display:none}.sc-header details{display:block}}
@media (max-width:720px){.sc-stage,.sc-dew .sc-stage,.sc-banner,.sc-terrain .sc-banner,.sc-supply .sc-banner,.sc-layout,.sc-purchase{grid-template-columns:1fr;height:auto}
.sc-hero-copy{gap:.6rem}.sc-stage>.sc-photo,.sc-dew .sc-stage>.sc-photo,.sc-room .sc-stage-left .sc-photo,.sc-hearth .sc-stage-left .sc-photo{min-height:0;height:clamp(200px,58vw,340px)}
.sc-banner>.sc-photo,.sc-terrain .sc-banner>.sc-photo{height:clamp(185px,49vw,290px)}
.sc-supply .sc-banner>.sc-photo{height:155px}
.sc-pace .sc-banner h1{font-size:clamp(2.65rem,12vw,5rem)}.sc-dew .sc-stage-right{padding-top:1.4rem}
.sc-shelf{gap:.5rem}.sc-shelf li{padding:.65rem}.sc-catalog-actions .sc-btn{width:100%;padding:.5rem}.sc-shelf .sc-meta{font-size:.78rem}
.sc-drawer{inset:auto 0 0;width:100%;height:auto;max-height:88dvh}
.sc-cart-row{grid-template-columns:1fr}.sc-table th,.sc-table td{padding:.4rem}
}
@media(max-width:360px){.sc-shelf{grid-template-columns:1fr}}
/* Two-column product cards on phones: short Russian button labels stay on one line. */
@media(max-width:480px){.sc-shelf .sc-btn{padding-inline:.4rem;font-size:.92rem;white-space:nowrap}}
`;
