// Shared by the canvas, static/PHP exports and the Next.js renderer.
export function makeMeridianHero(h, raw, css) {
  return (section, ctx) => {
    const {heading, image, primaryCta} = section.props;
    const tag = ctx.h1Used ? 'h2' : 'h1';
    ctx.h1Used = true;
    const picture = image?.src && /^(?:\/(?![\/\\])|https?:\/\/)/i.test(image.src)
      ? h('img', {src:ctx.asset(image.src), alt:ctx.str(image.alt), width:image.width,
        height:image.height, fetchpriority:'high', decoding:'async'})
      : null;
    const button = primaryCta?.href && ctx.str(primaryCta.label)
      ? h('a', {href:ctx.href(primaryCta.href), ...ctx.field(section,'primaryCta.label')},
        ctx.text(section,'primaryCta.label',primaryCta.label))
      : null;
    return h('section', {class:'meridian-hero', id:section.attrs.id,
      'data-wb-section':ctx.editable ? section.id : undefined},
      css && !ctx.site.layout.header?.attrs.className?.split(/\s+/).includes('meridian-masthead') ? h('style',null,raw(css)) : null,
      picture,
      h('div',{class:'meridian-hero-inner'},
        h(tag,ctx.field(section,'heading'),ctx.text(section,'heading',heading)),button));
  };
}

export const meridianCSS = `
.meridian-hero{position:relative;isolation:isolate;display:grid;align-items:end;min-height:clamp(29rem,34.5vw,40rem);background:#273946;color:#fff}
.meridian-hero img,.meridian-hero::before{position:absolute;inset:0;width:100%;height:100%}
.meridian-hero img{z-index:-2;object-fit:cover;object-position:65% center}
.meridian-hero::before{z-index:-1;content:"";background:linear-gradient(0deg,rgba(5,15,25,.8),rgba(5,15,25,.38) 45%,transparent 77%);mask-image:linear-gradient(90deg,#000 0%,#000 42%,transparent 96%)}
.meridian-hero-inner{width:100%;max-width:100rem;margin:auto auto 0;padding:2rem clamp(1.25rem,3.45vw,4rem) clamp(2rem,2.8vw,3rem)}
.meridian-hero h1,.meridian-hero h2{max-width:13em;margin:0;font:650 clamp(2.1rem,3.55vw,4rem)/1.04 system-ui,sans-serif;letter-spacing:-.045em;text-wrap:balance}
.meridian-hero a{display:inline-flex;align-items:center;min-height:48px;margin-top:1.5rem;padding:.55rem 1.25rem;border:2px solid white;color:white;text-decoration:none;font-weight:600;background:rgba(5,15,25,.22)}
.meridian-hero a:hover,.meridian-hero a:focus-visible{background:white;color:#102540}
.meridian-news>div{max-width:100rem;margin:auto;padding:1.5rem clamp(1.25rem,3.45vw,4rem);display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:start;gap:1rem}
.meridian-news>div>ul{grid-column:1/-1;grid-row:2;border:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}
.meridian-news>div>ul>li{display:block;border:0;padding:0 clamp(1rem,3vw,3.5rem)}
.meridian-news>div>ul>li:first-child{padding-left:0}
.meridian-news>div>ul>li+li{border-left:1px solid #bdc7d0}
.meridian-news>div>ul>li>div>p,.meridian-news>div>ul>li>img{display:none}
.meridian-news>div>ul>li h3{margin:.45rem 0 0;font:640 clamp(1.1rem,1.6vw,1.6rem)/1.2 system-ui,sans-serif;letter-spacing:-.03em}
.meridian-news>div>div:last-child{grid-column:2;grid-row:1;margin:0}
.meridian-news>div>div:last-child a{padding:.25rem 0;background:transparent!important;border:0;box-shadow:none;text-decoration:underline;text-underline-offset:.3em}
.meridian-masthead>div>a:first-child{white-space:pre;line-height:1.02;font-size:clamp(.75rem,1.2vw,1.02rem);letter-spacing:.12em}
.meridian-masthead>div>a:first-child::before{content:"";display:block;width:2.4rem;height:1.9rem;flex:none;background:#102540;clip-path:polygon(0 92%,45% 12%,62% 12%,17% 92%,30% 92%,69% 24%,100% 12%,100% 92%,82% 92%,82% 39%,53% 92%)}
.meridian-masthead>div{max-width:100rem;min-height:4.5rem}
.meridian-quick{padding-block:.35rem}
.meridian-quick>div{max-width:100rem;margin:auto;padding-inline:clamp(1.25rem,3.45vw,4rem)}
.meridian-quick ol{display:flex;flex-wrap:wrap;gap:0 1.2rem;border:0}
.meridian-quick li{display:block;padding:0;border:0}
.meridian-quick li>span,.meridian-quick li>h3{display:none}
.meridian-quick li+li{border-left:1px solid #aebdc8;padding-left:1.2rem}
.meridian-map ul{display:block}
.meridian-map img{height:auto;aspect-ratio:1200/520;object-fit:contain}
.meridian-masthead a:focus-visible,.meridian-news a:focus-visible{outline:2px solid #315875;outline-offset:3px}
@media (min-width:768px) and (max-width:1199px){
 .meridian-masthead>div>nav,.meridian-masthead>div>div{display:none}
 .meridian-masthead details{display:block}
}
@media (max-width:690px){
 .meridian-hero{min-height:25rem}
 .meridian-hero::before{mask-image:none}
 .meridian-hero img{object-position:68% center}
 .meridian-news>div{grid-template-columns:1fr}
 .meridian-news>div>ul{grid-template-columns:1fr;grid-row:auto}
 .meridian-news>div>ul>li{padding:.9rem 0}
 .meridian-news>div>ul>li+li{border-left:0;border-top:1px solid #bdc7d0}
 .meridian-news>div>div:last-child{grid-row:auto;grid-column:1}
}
`;
