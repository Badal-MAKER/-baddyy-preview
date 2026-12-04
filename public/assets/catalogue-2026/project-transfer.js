(function (global) {
  'use strict';

  const format = 'webstudio-baddyy/project';
  const version = 1;
  const kinds = ['main', 'legacy', 'offline'];
  const maxBytes = 24 * 1024 * 1024;
  const record = value => value !== null && typeof value === 'object' && !Array.isArray(value);
  const text = (value, limit) => typeof value === 'string' ? value.slice(0, limit) : '';
  const color = value => typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value) ? value : '#1A5CFF';
  const language = value => value === 'en' ? 'en' : 'ru';

  function normalizeContent(data) {
    if (!record(data) || !Array.isArray(data.blocks) || data.blocks.length > 200) throw new Error('Invalid portable content');
    return {
      name: text(data.name, 160).trim() || 'Baddyy',
      color: color(data.color),
      language: language(data.language),
      blocks: data.blocks.map(block => {
        if (!record(block)) throw new Error('Invalid portable block');
        return {title:text(block.title,500), body:text(block.body,5000), kind:text(block.kind,16)};
      })
    };
  }

  function validSnapshot(kind, value) {
    if (!record(value)) return false;
    if (kind === 'main') return typeof value.meta?.templateId === 'string' && Array.isArray(value.pages);
    if (kind === 'legacy') return typeof value.name === 'string' && Array.isArray(value.secs);
    return typeof value.templateId === 'string' && ['simple','pro'].includes(value.mode) &&
      record(value.contentData) && record(value.layoutOverrides);
  }

  function parse(raw) {
    if (!record(raw) || raw.format !== format) throw new Error('This file is not a Baddyy transfer');
    if (raw.version !== version) throw new Error('Unsupported Baddyy transfer version: ' + raw.version);
    if (!kinds.includes(raw.source) || !record(raw.snapshots)) throw new Error('Invalid transfer source');
    const snapshots = {};
    for (const kind of kinds) {
      if (!Object.hasOwn(raw.snapshots, kind)) continue;
      const entry = raw.snapshots[kind];
      if (!record(entry) || !validSnapshot(kind, entry.data)) throw new Error('Invalid ' + kind + ' snapshot');
      snapshots[kind] = {data:entry.data, revision:text(entry.revision,128),
        projection:entry.projection ? normalizeContent(entry.projection) : null};
    }
    if (!snapshots[raw.source]) throw new Error('Missing source snapshot');
    const originals = {};
    for (const kind of kinds) {
      const previous = raw.originals?.[kind];
      if (previous !== undefined) {
        if (!validSnapshot(kind, previous)) throw new Error('Invalid original ' + kind + ' snapshot');
        originals[kind] = previous;
      }
    }
    return {format,version,source:raw.source,content:normalizeContent(raw.content),snapshots,originals};
  }

  function pack(source, data, content, inherited, revision) {
    const snapshot = {data,revision,projection:content};
    const originals = {...inherited?.originals};
    const previous = inherited?.snapshots?.[source];
    if (previous && inherited.source !== source && !Object.hasOwn(originals,source)) originals[source] = previous.data;
    return parse({format,version,source,content,snapshots:{...inherited?.snapshots,[source]:snapshot},originals});
  }

  function sameContent(left, right) {
    return Boolean(left && right) && JSON.stringify(normalizeContent(left)) === JSON.stringify(normalizeContent(right));
  }

  function fromLegacy(data) {
    return normalizeContent({name:data.name,color:data.col,language:data.language,
      blocks:data.secs.map(({t,s,k}) => ({title:t,body:s,kind:k}))});
  }

  function toLegacy(transfer) {
    const native = transfer.snapshots.legacy;
    if (native && sameContent(native.projection,transfer.content)) return native.data;
    const {name,color:col,language,blocks} = transfer.content;
    return {version:1,name,col,language,stack:native?.data.stack || 'html',
      secs:blocks.map(({title,body,kind}) => ({
        k:['hero','feat','cat','rev','price','cta','cont','foot'].includes(kind) ? kind : 'feat',
        t:title,s:body,bg:'acc',al:'left'
      }))};
  }

  function fromSite(site, inherited) {
    const locale = site.meta.defaultLocale;
    const localText = value => typeof value === 'string' ? value : value?.[locale] ?? value?.[site.meta.locales?.[0]] ?? '';
    const blocks = (site.pages.find(page => !page.slug)?.sections ?? []).map(section => ({
      title:localText(section.props?.heading ?? section.props?.title),
      body:localText(section.props?.subheading ?? section.props?.body ?? section.props?.text),
      kind:inherited?.content?.blocks?.[/^portable-(\d+)$/.exec(section.id)?.[1]]?.kind ??
        (section.type === 'hero' ? 'hero' : 'feat')
    })).filter(block => block.title || block.body).slice(0,200);
    return normalizeContent({name:site.meta.name,color:site.theme?.colors?.primary,language:locale,blocks});
  }

  async function load(file) {
    if (!file || file.size > maxBytes) throw new Error('Baddyy transfer exceeds 24 MiB');
    return JSON.parse(await file.text());
  }

  async function download(transfer, verify) {
    const checked = parse(transfer);
    const json = JSON.stringify(checked);
    parse(JSON.parse(json));
    const blob = new Blob([json], {type:'application/json'});
    if (blob.size > maxBytes) throw new Error('Baddyy transfer exceeds 24 MiB');
    if (verify) await verify();
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = (checked.content.name.replace(/[^\p{L}\p{N}-]+/gu,'-') || 'baddyy') + '.baddyy.json';
    document.body.append(link);
    try { link.click(); }
    finally {
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url),30000);
    }
  }

  global.BaddyyTransfer = Object.freeze({format,version,parse,pack,load,download,fromLegacy,toLegacy,fromSite,sameContent});
})(globalThis);
