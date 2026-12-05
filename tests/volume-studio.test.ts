// @ts-expect-error The repository provides jsdom without its optional type package.
import { JSDOM } from 'jsdom';
import { describe, expect, it } from 'vitest';
import { renderDocument, TEMPLATES } from '../src/core';
import { exportHtml } from '../src/export/html';
import '../src/catalogue';

const template = TEMPLATES.find(entry => entry.id === 'volume-studio')!;

describe('VOLUME STUDIO', () => {
  it.each(['en','ru'])('renders and exports editable %s pages with bilingual metadata', locale => {
    const other = locale === 'en' ? 'ru' : 'en';
    const site = template.build({ locales: [locale,other] });
    site.meta.baseUrl = 'https://volume.example';
    expect(template.category).toBe('b2b');
    expect(site.assets).toHaveLength(4);
    expect(site.pages).toHaveLength(25);
    site.collections.find(c => c.id === 'volume-studios')!.items[0]!.data.title = { en:'Edited stage',ru:'Изменённый павильон' };
    const stage = site.pages.find(page => page.slug === 'stage-studio-a')!;
    const html = renderDocument(site,stage,{locale,target:'preview'});
    expect(html).toContain(locale === 'en' ? 'Edited stage' : 'Изменённый павильон');
    expect(html).toContain('hreflang="' + other + '"');
    const files = exportHtml(site,{badge:false,admin:false});
    expect(files.get('stage-studio-a/index.html')).toContain('https://volume.example/stage-studio-a/');
    expect(files.get(other+'/gear-light/index.html')).toContain('hreflang="'+locale+'"');
    expect(files.get('request/index.html')).toContain('noindex');
  });

  it('preserves the shift while resolving a time conflict and replacing unavailable equipment', () => {
    const site = template.build();
    const page = site.pages.find(p=>p.slug==='booking')!;
    const html = renderDocument(site,page,{locale:'en',target:'preview'});
    const doc = new JSDOM(html,{url:'https://volume.example/booking/?studio=studio-c',runScripts:'outside-only'});
    const window=doc.window as Window & typeof globalThis;
    const root=window.document.querySelector<HTMLElement>('[data-volume-studio]')!;
    const script=root.querySelector('script')!.textContent!;
    window.eval(script);
    window.document.dispatchEvent(new window.Event('DOMContentLoaded'));
    const set=(name:string,value:string)=>{
      const input=root.querySelector<HTMLInputElement>('[name="'+name+'"]')!;
      input.value=value;
      input.dispatchEvent(new window.Event('input',{bubbles:true}));
    };
    set('shoot','4');
    set('gear-light','3');
    root.querySelector('form')!.dispatchEvent(new window.Event('submit',{bubbles:true,cancelable:true}));
    expect(root.querySelector('[data-vs-message]')!.textContent).toContain('overlaps a booking');
    expect(root.querySelector('[data-vs-message]')!.textContent).toContain('unavailable for this selection');
    for (const prefix of ['Use available start','Use High-output lighting']) {
      [...root.querySelectorAll('button')].find(b=>b.textContent?.startsWith(prefix))!.click();
    }
    expect(root.querySelector<HTMLInputElement>('[name="shoot"]')!.value).toBe('4');
    expect(root.querySelector<HTMLInputElement>('[name="gear-light-pro"]')!.value).toBe('3');
    expect(root.querySelector('[data-vs-message]')!.textContent).toBe('');
    expect(root.querySelector('[data-vs-total]')!.textContent).toContain('$1,405.00');
    window.close();
  });
});
