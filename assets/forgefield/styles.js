export const css = `
.forgefield{--ff-blue:#112fb6;--ff-dark:#121b28;--ff-panel:#1b2737;--ff-line:#52627a;--ff-accent:#ff7324;--ff-text:#f5f7ff;background:var(--ff-blue);color:var(--ff-text);font:400 16px/1.55 system-ui,sans-serif;min-height:100vh;isolation:isolate}
.forgefield *{box-sizing:border-box}.forgefield [hidden]{display:none!important}.forgefield :focus-visible{outline:3px solid #ffd093;outline-offset:3px}
.forgefield .ff-header,.forgefield .ff-footer{padding:16px clamp(16px,4vw,70px);display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;background:#101e61}
.forgefield nav{display:flex;flex-wrap:wrap;gap:8px 22px}.forgefield a{color:#eef3ff;text-decoration:underline;text-underline-offset:4px}.forgefield .ff-header a{text-decoration:none}.forgefield .ff-header a[aria-current]{border-bottom:2px solid var(--ff-accent)}
.forgefield .ff-brand{font-size:1.4rem;font-weight:950;letter-spacing:.05em}.forgefield .ff-hero{position:relative;display:grid;align-items:center;min-height:285px;background:#101a2c;overflow:hidden}
.forgefield .ff-hero img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 52%}.forgefield .ff-hero::after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,#0d1729 3%,#101a2be8 40%,#101a2b25 100%)}
.forgefield .ff-heading{z-index:1;padding:clamp(24px,5vw,84px);max-width:760px}.forgefield h1,.forgefield h2{font-family:'Barlow Condensed','Arial Narrow',Impact,system-ui,sans-serif;font-weight:800;line-height:1.08;text-transform:uppercase;margin:0 0 .55em}
.forgefield h1{font-size:clamp(2.2rem,5vw,4.6rem);letter-spacing:.01em}.forgefield h2{font-size:clamp(1.3rem,3vw,2rem)}
.forgefield p{margin:0 0 .65rem}.forgefield .ff-kicker{color:#ffb488;font:700 .85rem/1.5 monospace;letter-spacing:.1em}
.forgefield .ff-content{padding:clamp(16px,4vw,64px);max-width:1580px;margin:auto}.forgefield .ff-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(230px,100%),1fr));gap:16px}
.forgefield .ff-panel{min-width:0;padding:clamp(16px,2.5vw,30px);background:var(--ff-panel);border:1px solid var(--ff-line);border-top:3px solid #ff7324}
.forgefield .ff-panel img,.forgefield svg{display:block;width:100%;height:auto;margin-bottom:12px}.forgefield .ff-panel img{aspect-ratio:16/9;object-fit:cover}
.forgefield .ff-panel a,.forgefield .ff-panel button{margin:8px 12px 0 0;display:inline-flex}
.forgefield .ff-btn{display:inline-flex;align-items:center;justify-content:center;background:var(--ff-accent);color:#111722;border:0;padding:10px 16px;text-decoration:none;font:800 .94rem/1.4 system-ui,sans-serif;min-height:44px;cursor:pointer}
.forgefield label{display:block;margin:0 0 10px}.forgefield input:not([type=checkbox]),.forgefield select,.forgefield textarea{display:block;width:100%;min-height:44px;margin-top:4px;padding:8px;color:var(--ff-text);background:var(--ff-dark);border:1px solid #8192ad;font:inherit}.forgefield textarea{min-height:100px}
.forgefield pre,.forgefield input[type=number]{font:400 .95rem/1.55 ui-monospace,monospace}.forgefield pre{white-space:pre-wrap;overflow-wrap:anywhere}.forgefield .ff-alert{border:1px solid #ffb29a;background:#512716;padding:14px;margin:16px 0}.forgefield .ff-check{display:flex;gap:10px;align-items:center;min-height:38px}
@media(max-width:540px){.forgefield .ff-header nav{order:3;width:100%}.forgefield .ff-header{gap:8px}.forgefield .ff-brand{font-size:1.05rem}.forgefield .ff-hero::after{background:linear-gradient(90deg,#0d1729f5,#101a2b90)}}

@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
`;
