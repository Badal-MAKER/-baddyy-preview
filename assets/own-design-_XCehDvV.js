import{j as t,r as c}from"./vendor-react-nNtIGXDB.js";import{N}from"./index-BpCeFic2.js";import{b as w,d as k,l as P,F as S,p as y,o as A,g as d,s as v,e as T}from"./store-1cvegYLw.js";import{a as E,b as I}from"./client-BAOsnAys.js";const l=(...e)=>e.filter(Boolean).join(" ");function j({variant:e="primary",size:s="md",className:a,...n}){return t.jsx("button",{type:"button",...n,className:l("inline-flex items-center justify-center gap-2 rounded-lg font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 disabled:cursor-not-allowed disabled:opacity-50",s==="sm"?"min-h-8 px-2.5 text-xs":"min-h-10 px-4 text-sm",e==="primary"&&"bg-indigo-600 text-white hover:bg-indigo-500",e==="secondary"&&"bg-slate-800 text-slate-100 ring-1 ring-slate-700 hover:bg-slate-700",e==="ghost"&&"text-slate-300 hover:bg-slate-800",e==="danger"&&"bg-rose-700 text-white hover:bg-rose-600",a)})}function H({label:e,hint:s,children:a,count:n,path:r,warn:i}){const u=c.useId(),h=n&&(n.n>n.max||n.min!==void 0&&n.n>0&&n.n<n.min);return t.jsxs("div",{className:"mb-3 rounded-lg","data-wb-path":r,"data-wb-label":r?e:void 0,children:[t.jsxs("div",{className:"mb-1 flex items-baseline justify-between gap-2",children:[t.jsx("label",{htmlFor:u,className:"text-xs font-semibold text-slate-300",children:e}),n?t.jsxs("span",{className:l("text-[11px] tabular-nums",h?"text-amber-400":"text-slate-500"),children:[n.n,"/",n.max]}):null]}),a(u),i?t.jsxs("p",{className:"mt-1 text-[11px] leading-snug text-amber-300",role:"status",children:["⚠ ",i]}):null,s?t.jsx("p",{className:"mt-1 text-[11px] leading-snug text-slate-500",children:s}):null]})}const b="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30",z=e=>t.jsx("input",{...e,className:l(b,e.className)}),K=e=>t.jsx("textarea",{rows:3,...e,className:l(b,"min-h-20",e.className)}),U=e=>t.jsx("select",{...e,className:l(b,e.className)});function q({title:e,children:s,actions:a}){return t.jsxs("section",{className:"border-b border-slate-800 px-4 py-4",children:[t.jsxs("div",{className:"mb-3 flex items-center justify-between gap-2",children:[t.jsx("h3",{className:"text-xs font-bold uppercase tracking-wider text-slate-400",children:e}),a]}),s]})}function V({feature:e,children:s}){const a=w(i=>i.ent.can(e)),n=w(i=>i.lang);if(a)return t.jsx(t.Fragment,{children:s});const r=k(e);return t.jsxs("div",{className:"rounded-xl border border-dashed border-indigo-500/40 bg-indigo-500/5 p-4 text-sm",children:[t.jsxs("p",{className:"font-semibold text-indigo-200",children:["🔒 ",P(n,S[e])]}),t.jsxs("p",{className:"mt-1 text-slate-400",children:[y(n,"Доступно в тарифе","Available on")," ",t.jsx("strong",{className:"text-slate-200",children:r==="pro"?"Pro":"Studio"}),"."]}),t.jsx(j,{size:"sm",className:"mt-3",onClick:()=>A(e),children:y(n,"Открыть тарифы","See plans")})]})}function $({children:e,tone:s="slate"}){const a={slate:"bg-slate-800 text-slate-300",green:"bg-emerald-500/15 text-emerald-300",amber:"bg-amber-500/15 text-amber-300",red:"bg-rose-500/15 text-rose-300",indigo:"bg-indigo-500/15 text-indigo-200"}[s];return t.jsx("span",{className:l("inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold",a),children:e})}function L({title:e,onClose:s,children:a,wide:n}){const r=c.useRef(null),i=c.useRef(s);return c.useEffect(()=>{i.current=s},[s]),c.useEffect(()=>{const u=document.activeElement,h=r.current,m=()=>Array.from(h?.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])')??[]).filter(o=>o.offsetParent!==null);(m().find(o=>o.tagName!=="BUTTON"||!o.getAttribute("aria-label"))??m()[0])?.focus();const f=o=>{if(o.key==="Escape"){o.stopPropagation(),i.current();return}if(o.key!=="Tab")return;const p=m();if(!p.length)return;const x=p[0],g=p[p.length-1];o.shiftKey&&document.activeElement===x?(o.preventDefault(),g.focus()):!o.shiftKey&&document.activeElement===g&&(o.preventDefault(),x.focus())};return document.addEventListener("keydown",f),()=>{document.removeEventListener("keydown",f),u?.focus?.()}},[]),t.jsx("div",{className:"fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 sm:items-center sm:p-6",role:"dialog","aria-modal":"true","aria-label":e,children:t.jsxs("div",{ref:r,className:l("max-h-[92vh] w-full overflow-y-auto rounded-t-2xl bg-slate-900 shadow-2xl ring-1 ring-slate-700 sm:rounded-2xl",n?"max-w-5xl":"max-w-lg"),children:[t.jsxs("div",{className:"sticky top-0 z-10 flex items-center justify-between border-b border-slate-800 bg-slate-900/95 px-5 py-3 backdrop-blur",children:[t.jsx("h2",{className:"text-base font-semibold text-white",children:e}),t.jsx(j,{variant:"ghost",size:"sm",onClick:s,"aria-label":"Close",children:"✕"})]}),t.jsx("div",{className:"p-5",children:a})]})})}async function Z(e){try{await navigator.clipboard.writeText(e)}catch{}}const C=`# Privacy Policy — webstudio Baddyy

_Last updated: 29 November 2026_

webstudio Baddyy ("the app", package \`com.webstudiobaddyy.app\`) is an offline website studio.

## What we collect
The app has no account, no analytics, no advertising and no trackers. We operate no servers that receive your projects.

**Purchases only:** when you subscribe or buy Lifetime on iOS/Android, the purchase is processed by Apple or Google and its status (purchase history, an anonymous app user ID) by our billing provider RevenueCat, solely to unlock the paid features you bought. It is not linked to your identity, not used for tracking and not sold. Windows licence keys are verified offline on your computer.

## Where your data lives
- Projects (\`site.json\`), backups and settings are stored **only on your device** (app storage / documents folder you choose).
- Exports (ZIP archives) are saved where you choose or shared through the system share sheet.

## Network connections the app makes — only at your request
- **Local AI**: to the address you enter (e.g. \`http://localhost:11434\` or a computer in your local network running Ollama or LM Studio). Prompts and site texts are sent only to that server.
- **Billing** (iOS/Android): App Store / Google Play and RevenueCat (\`api.revenuecat.com\`) to check your subscription status.
- **Domain wizard**: DNS-over-HTTPS lookups (Cloudflare \`cloudflare-dns.com\`) and an HTTPS reachability check of the domain you enter.

## Permissions
- Network / local network — for the two features above.
- Photos (iOS) — only when you pick an image for your website.

## Retention and deletion
- Projects, backups and settings stay on your device until you delete them in the app (Projects → Delete) or uninstall the app; we cannot access or delete them remotely because we never receive them.
- Purchase records are kept by Apple / Google under their policies. RevenueCat keeps the anonymous purchase status for as long as needed to provide the subscription and to meet legal obligations; to request deletion of that record write to the contact address below.

## Your choices and consent
- The AI assistant, the domain wizard and purchases run only when you start them. You can stop using them at any time; nothing runs in the background.
- If you point the AI assistant to a server that is not on your own computer or network, your site texts are sent to that server under its own terms — the app warns you next to the address and asks for your explicit permission before the first texts are sent to that server.
- You can withdraw consent to purchase processing by cancelling the subscription in your store account settings.

## Children
The app is not directed to children and collects no data from anyone.

## Contact
privacy@webstudiobaddyy.app
`,O=`# Terms of Use — webstudio Baddyy

_Last updated: 29 November 2026._

## 1. The app
webstudio Baddyy ("the app", \`com.webstudiobaddyy.app\`) lets you create, check and export websites on your device. Projects and exported files belong to you.

## 2. Plans
- **Free** — no payment, no time limit; features listed on the Plans screen.
- **Pro monthly / Pro yearly** and **Studio monthly / Studio yearly** — auto-renewing subscriptions.
- **Lifetime** — one-time purchase, no renewal; Studio features for one user, including all 1.x updates.
The exact features of each plan are shown on the Plans screen before purchase and are unlocked immediately after a successful purchase or restore.

## 3. Subscriptions (App Store / Google Play)
- Payment is charged to your store account when you confirm the purchase.
- A subscription renews automatically unless cancelled at least 24 hours before the end of the current period; the renewal is charged within 24 hours before the period ends.
- Manage or cancel in your App Store / Google Play account settings. Access continues until the end of the paid period.
- Refunds are handled by Apple or Google under their policies.

## 4. Windows licence keys
Keys bought on our website activate the Windows app offline. A key is personal and may be used by one person on their own devices. Subscription keys expire at the date encoded in the key.

## 5. Offline AI
The AI assistant only talks to an AI server **you** run or choose (for example Ollama or LM Studio). We do not provide, host or see the model or its output. You are responsible for reviewing generated texts before publishing them.

## 6. Your content
You are responsible for the websites you create and publish, including texts, images, legal pages and compliance with the laws that apply to your site (privacy, cookies, consumer law).

## 7. No warranty
The app is provided "as is". To the extent permitted by law we are not liable for indirect damages or lost data; keep backups of important projects (the app creates automatic snapshots).

## 8. Contact
support@webstudiobaddyy.app
`,R="the support address shown in the app’s store listing",_=e=>e.replace(/(privacy|support)@webstudiobaddyy\.app/g,R);function B({text:e}){return t.jsx("div",{className:"space-y-3 text-sm leading-relaxed text-slate-300",children:e.split(/\n{2,}/).map((s,a)=>s.startsWith("# ")?t.jsx("h2",{className:"text-lg font-bold text-white",children:s.slice(2)},a):s.startsWith("## ")?t.jsx("h3",{className:"pt-2 font-semibold text-white",children:s.slice(3)},a):/^- /m.test(s)?t.jsx("ul",{className:"list-disc space-y-1 pl-5",children:s.split(`
`).map((n,r)=>t.jsx("li",{children:n.replace(/^- /,"").replace(/\*\*/g,"")},r))},a):t.jsx("p",{children:s.replace(/\*\*/g,"").replace(/_/g,"")},a))})}function J({doc:e,onClose:s}){return t.jsx(L,{title:e==="terms"?"Terms of Use":e==="privacy"?"Privacy Policy":"Open-source licences",onClose:s,children:e==="notices"?t.jsx("pre",{className:"whitespace-pre-wrap text-[11px] leading-snug text-slate-300",children:N}):t.jsx(B,{text:_(e==="terms"?O:C)})})}async function W(){const{ai:e,lang:s}=d(),a=I(e);return a?await T(y(s,`Тексты вашего сайта будут отправлены на сторонний сервер ${a} и обработаны по его условиям. Отправить?`,`Your site texts will be sent to the third-party server ${a} and processed under its terms. Send them?`))?(await v({ai:{...d().ai,consentedHost:a}}),!0):!1:!0}async function Q(){return await W()?new E(d().ai,d().platform.http):null}async function X(){const{apiKey:e,keyHost:s,consentedHost:a,...n}=d().ai;await v({ai:n})}const D=new Set,ee=new Set([...D]);export{j as B,H as F,V as G,z as I,J as L,L as M,ee as O,D as P,q as S,K as T,$ as a,U as b,l as c,Z as d,X as f,Q as o};
