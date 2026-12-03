export const medicalCSS = `
.bd-clinic{--bc-line:color-mix(in srgb,var(--wb-text) 22%,transparent);background:var(--wb-background);color:var(--wb-text);font-family:var(--wb-font-body),system-ui,sans-serif}
.bd-clinic *{box-sizing:border-box}
.bd-clinic h1,.bd-clinic h2,.bd-clinic p,.bd-clinic figure,.bd-clinic ul{margin:0}
.bd-clinic h1{font-family:var(--wb-font-heading),system-ui,sans-serif;font-size:clamp(2.5rem,5.3vw,5rem);line-height:1.04;letter-spacing:-.045em;margin-bottom:1rem;text-wrap:balance}
.bd-clinic a{color:inherit}
.bd-clinic :focus-visible,.bd-clinic-header :focus-visible{outline:3px solid #167bb6;outline-offset:3px}
.bd-clinic-header{background:var(--wb-background);color:var(--wb-text);border-bottom:1px solid color-mix(in srgb,var(--wb-text) 24%,transparent)}
.bd-clinic-header>div{max-width:1440px}
.bd-clinic-header-iva a:first-child{font-family:var(--wb-font-heading),Georgia,serif}
.bd-clinic-header-iva nav a:first-child{font-family:inherit}
.bd-clinic-header-meridian .wb-btn{background:var(--wb-accent);color:var(--wb-text);border-radius:0}
.bd-clinic-stage{display:grid;grid-template-columns:4fr 6fr;align-items:center;gap:2rem;max-width:1440px;margin:auto;padding:1rem clamp(1.15rem,3vw,3rem)}
.bd-clinic-copy{min-width:0;padding-block:1.15rem}
.bd-clinic-copy>p,.bd-clinic-inner>p{font-size:clamp(1rem,1.6vw,1.25rem);line-height:1.5;max-width:65ch}
.bd-clinic-art{position:relative;min-width:0;align-self:stretch;min-height:27rem}
.bd-clinic-art img{width:100%;height:100%;position:absolute;inset:0;object-fit:cover;object-position:55% center}
.bd-clinic-art figcaption{position:absolute;right:1rem;bottom:1rem;background:var(--wb-background);color:var(--wb-text);padding:.8rem 1rem;border-radius:.45rem}
.bd-clinic small{display:block;color:var(--wb-muted);margin-top:.2rem;font-size:.82rem}
.bd-clinic-book{margin-top:1.7rem;padding:1rem;background:var(--wb-surface);border-radius:.7rem;display:grid;gap:.8rem}
.bd-clinic-book label{display:grid;gap:.35rem;font-weight:650}
.bd-clinic select,.bd-clinic input,.bd-clinic-times button{width:100%;padding:.6rem .7rem;color:inherit;background:var(--wb-background);border:1px solid var(--bc-line);border-radius:.35rem;font:inherit;min-height:44px}
.bd-clinic-when{display:grid;grid-template-columns:auto 1fr;align-items:center;gap:.7rem}
.bd-clinic-times{display:flex;flex-wrap:wrap;gap:.45rem}
.bd-clinic-times button{width:auto;min-width:3.75rem;cursor:pointer}
.bd-clinic-times button[aria-pressed="true"],.bd-clinic a.bd-clinic-button,.bd-clinic button.bd-clinic-button{
  background:var(--wb-primary);color:var(--wb-on-primary);font-weight:700}
.bd-clinic .bd-clinic-button{display:inline-flex;justify-content:center;align-items:center;min-height:46px;text-decoration:none;padding:.65rem 1.1rem;border:0;border-radius:.35rem;cursor:pointer;font:inherit}
.bd-clinic .bd-clinic-button:hover,.bd-clinic-times button:hover{box-shadow:inset 0 0 0 2px currentColor}
.bd-clinic-popular,.bd-clinic-shortcuts,.bd-clinic-stats{border-top:1px solid var(--bc-line);padding:1.25rem clamp(1.15rem,3vw,3rem);max-width:1440px;margin:auto}
.bd-clinic-popular{display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap}
.bd-clinic-popular h2{font-family:var(--wb-font-heading),Georgia,serif;font-size:clamp(1.4rem,2.2vw,2rem)}
.bd-clinic-popular>div{display:flex;flex-wrap:wrap;gap:.6rem}
.bd-clinic-popular>div a{background:var(--wb-surface);padding:.7rem;text-decoration:none;border-radius:.3rem}
.bd-clinic-more{text-decoration:underline;text-underline-offset:.24em}
.bd-clinic-meridian .bd-clinic-stage{max-width:none;background:var(--wb-secondary);color:#fff;grid-template-columns:3.1fr 1fr;padding-block:0;padding-right:0}
.bd-clinic-meridian .bd-clinic-copy{padding:clamp(2rem,4vw,4rem) 0;max-width:1120px;width:100%;justify-self:end}
.bd-clinic-meridian .bd-clinic-art{min-height:28rem}
.bd-clinic-meridian .bd-clinic-art img{object-position:54% center}
.bd-clinic-meridian h1{text-wrap:initial}
.bd-clinic-meridian .bd-clinic-button,.bd-clinic-meridian input{border-radius:0}
.bd-clinic-meridian button.bd-clinic-button{background:var(--wb-accent);color:var(--wb-text)}
.bd-clinic-search{margin-top:1.5rem}
.bd-clinic-search form{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:0;color:var(--wb-text)}
.bd-clinic-search input{min-height:3.25rem;font-size:1.2rem}
.bd-clinic-suggestions{list-style:none;padding:0;background:var(--wb-background);color:var(--wb-text);margin-top:.4rem!important}
.bd-clinic-suggestions li{border-bottom:1px solid var(--bc-line)}
.bd-clinic-suggestions li:last-child{border:0}
.bd-clinic-suggestions a,.bd-clinic-suggestions li:not(:has(a)){display:block;padding:.55rem .75rem;line-height:1.45;text-decoration:none}
.bd-clinic-suggestions a:hover,.bd-clinic-suggestions a:focus-visible{background:var(--wb-surface)}
.bd-clinic-sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.bd-clinic-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1rem}
.bd-clinic-stats>div{padding-right:1rem;border-right:1px solid var(--bc-line)}
.bd-clinic-stats>div:last-child{border:0}
.bd-clinic-stats strong,.bd-clinic-stats a{font-size:clamp(1.05rem,2.4vw,2.35rem);font-weight:750;line-height:1.15}
.bd-clinic-shortcuts{display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap}
.bd-clinic-inner{max-width:1260px;margin:auto;padding:clamp(2rem,5vw,4rem) clamp(1rem,3vw,2.5rem)}
.bd-clinic-inner>.bd-clinic-more{display:inline-block;margin-top:1rem}
.bd-clinic-inner .bd-clinic-shortcuts{margin-top:2rem;padding-inline:0}
.bd-clinic-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,18rem),1fr));gap:1rem;margin-top:2rem}
.bd-clinic-list article{padding:1.1rem;border:1px solid var(--bc-line);display:grid;gap:.5rem;align-content:start}
.bd-clinic-list article.bd-clinic-active{background:var(--wb-surface);border-color:currentColor}
.bd-clinic-list img{width:100%;aspect-ratio:3/2;object-fit:cover;display:block}
@media(max-width:820px){
  .bd-clinic-stage{grid-template-columns:1fr;gap:1rem}
  .bd-clinic-copy{padding-block:.75rem}
  .bd-clinic-art{min-height:0;aspect-ratio:4/3}
  .bd-clinic-meridian .bd-clinic-stage{grid-template-columns:1fr;padding-inline:0;gap:0}
  .bd-clinic-meridian .bd-clinic-copy{padding-inline:1.15rem}
  .bd-clinic-meridian .bd-clinic-art{display:none}
  .bd-clinic-stats{grid-template-columns:1fr 1fr}
  .bd-clinic-stats>div:nth-child(2){border:0}
  .bd-clinic-shortcuts{justify-content:flex-start}
}
@media(max-width:480px){
  .bd-clinic-when{grid-template-columns:1fr;gap:.4rem}
  .bd-clinic-popular>div{display:grid;width:100%}
  .bd-clinic-art figcaption{left:.65rem;right:auto;bottom:.65rem}
}
`;
