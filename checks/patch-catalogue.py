"""Apply the catalogue integration to the checked-in Baddyy runtime."""
from pathlib import Path

path = Path("assets/index-BIh05mbW.js")
source = path.read_text()
if any(line.startswith("import { BaddyyCatalogue, useCatalogueRoute }") for line in source.splitlines()[:5]):
    raise SystemExit(0)

def replace(old, new):
    global source
    if source.count(old) != 1:
        raise ValueError(f"Expected one match for {old[:90]}")
    source = source.replace(old, new, 1)

replace('function NE(){const e=', 'function NE(){const catalogueRoute=useCatalogueRoute(Me,M8);const e=')
replace('children:[D.jsxs("section",{className:"mb-10 rounded-2xl bg-gradient-to-br', 'children:[!catalogueRoute.catalogue&&D.jsxs("section",{className:"mb-10 rounded-2xl bg-gradient-to-br')
replace('onClick:()=>{const m=document.getElementById("templates");m?.scrollIntoView({behavior:"smooth",block:"start"}),m?.focus({preventScroll:!0})}', 'onClick:()=>catalogueRoute.openCatalogue()')
replace('p("По описанию (ИИ)","From a description (AI)")]})]})]}),e.length?', 'p("По описанию (ИИ)","From a description (AI)")]})]}),D.jsx("a",{className:"baddyy-zip-example",href:"./example-html.html",children:p("Посмотреть пример ZIP","See an example ZIP")})]}),!catalogueRoute.catalogue&&e.length?')
start = source.index('D.jsxs("section",{id:"templates"')
end = source.index(']}),l?D.jsx(FE', start)
source = source[:start] + '''D.jsx(BaddyyCatalogue,{runtime:Me,jsx:D,route:catalogueRoute,templates:M8,niches:mw,lang:a,projects:e,openProject:Gm,createProject:oA,Demo:zE})''' + source[end:]
start = source.index('function jE(')
end = source.index('const mw=', start)
source = source[:start] + source[end:]
start = source.index('function qE(')
end = source.index('function FE(', start)
source = source[:start] + source[end:]
start = source.index('function TE(')
end = source.index('const EE=', start)
source = source[:start] + source[end:]
replace('function zE({tpl:e,onClose:a})','function zE({tpl:e,onClose:a,onUse:useTemplate,tip:demoTip})')
replace('children:[D.jsx("p",{className:"text-sm text-slate-300",children:e.description[i]}),D.jsxs("p",{className:"mt-1 text-xs text-slate-400",children:[o("Страницы","Pages"),": ",l.pages.map(re=>Wa(re.title,l.meta.defaultLocale).split(" — ")[0]).join(" · ")]}),','children:[D.jsx("p",{className:"text-sm text-slate-300",children:e.description[i]}),demoTip&&D.jsx("p",{className:"mt-2 text-sm",children:demoTip}),D.jsx("p",{className:"mt-1 text-xs text-slate-400",children:o("Демо использует пример данных. Формы не отправляются.","Demo data is for illustration. Forms are not submitted.")}),')
replace('onClick:()=>{a(),oA(e.id)},children:o("Использовать шаблон","Use template")','onClick:useTemplate,children:o("Использовать шаблон","Use template")')
replace('children:["/",re.slug]},re.id))','children:re.slug?Wa(re.title,l.meta.defaultLocale).split(" — ")[0]:o("Главная","Home")},re.id))')
source = 'import { BaddyyCatalogue, useCatalogueRoute } from "./catalogue-2026/catalogue-view.js";\n' + source
path.write_text(source)
