import {expect,it} from 'vitest';
import {TEMPLATES,renderDocument,assertSite} from '../src/core';
import '../src/catalogue';
it('round trips all editable Priboy sections and menu rows',()=>{
 const template=TEMPLATES.find(t=>t.id==='priboy-restaurant')!;
 const s=template.build({locales:['ru','en']});
 expect(s.pages).toHaveLength(1);
 const sections=s.pages[0]!.sections;
 expect(sections).toHaveLength(15);
 const menu=sections.find(x=>x.variant==='priboy-menu')!;
 const rows=menu.props.raw as {name:{ru:string}}[];
 rows[0]!.name.ru='Тест сохранения';
 const saved=assertSite(JSON.parse(JSON.stringify(s)));
 for(const locale of ['ru','en']){
 const html=renderDocument(saved,saved.pages[0]!,{target:'preview',locale,editable:true});
 expect(html).toContain(locale==='ru'?'Тест сохранения':'Gillardeau oysters');
 expect(html).toContain('data-priboy-menu'); expect(html).toContain('id="booking"');
 expect((html.match(/data-wb-section=/g)||[]).length).toBe(15);
 expect(html).not.toContain('failed to render');
 }
});
