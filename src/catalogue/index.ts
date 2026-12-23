import './core-variants';
import { prioritizeRecentTemplates } from './recent-templates';
import './next-addons';
// Каталог шаблонов 2026: пакеты шаблонов и выпуск «catalogue-five» из опубликованной сборки,
// подключённые к движку исходников. Пакеты получают объект core с теми же полями, что и
// в сжатой сборке (b5, bx, S, bn, bX, cd, bL, bJ, bN), поэтому их файлы перенесены без изменений.
import { assertSite, BOUND_VARIANTS, buildTemplate, contactForm, h, raw, RENDERERS, SECTION_TYPES, SECTIONS, TEMPLATES, withTemplateVersion, type TemplateInfo } from '../core';
import { editionTemplates, registerPacks, registerStorePacks, type LegacyCore } from './legacy/register.js';
import { fieldstandExhibits, gridformEnergy } from './b2b-projects';
import { auraStudio } from './aura-studio';
import { novaFlow, registerNovaFlow } from './b2b2026/nova-flow';
import { forgeline, registerForgeline } from './b2b2026/forgeline';
import { botanicalAlchemy } from './botanical-alchemy';
import { aetherPeak } from './aether-peak';
import { vibeCart } from './vibe-cart';
import { neoLabs } from './neo-labs';
import { archiveObjects } from './archive-objects';
import { propertyTemplates } from './property';
import { estateTemplates } from './estates';
import { mainPortTemplates } from './main-port';
import { volumeStudio } from './volume';
import { registerVector, vectorTemplate } from './vector';
import { registerTrade, tradeDesk } from './trade';
import { learnify, registerLearnify } from './learnify';
import { clarityClinic, registerClarity } from './clarity';
import { CATALOGUE_ORDER } from './order';
import { installOwnTexts } from './own-texts';
import { afterTemplateResource } from './photo-loader';
import { LEGACY_LEAD } from './lead-script';
import { BOOKING_TEMPLATES } from './booking/template.js';
import { COLLECTION_TEMPLATES, NEXT_WAVE_TEMPLATES } from './collection/template.js';
import { DROP_TEMPLATES } from './drop/template.js';
import { EDITION_TEMPLATES } from './edition/template.js';
import { INDUSTRIAL_TEMPLATES } from './industrial/template.js';
import { MARKET_TEMPLATES } from './market/template.js';
import { STUDIO_TEMPLATES } from './studio/template.js';

/**
 * Серии, перенесённые из сжатой сборки в читаемые модули (scripts/port-bundle-series.mjs), в порядке сборки:
 * bx = hn = [...I0, ...Z0, ...Y0, ...J0, ...Q0, ...$0, ...eA, ...U0], b5 = [...U0, ...eA, ...$0, ...Q0, ...J0, ...Y0, ...Z0, ...I0]
 * (U0 — слоты catalogue-five-*, заменённые выпуском edition). Оба массива держат одни и те же объекты, как в сборке.
 */
const SERIES: TemplateInfo[][] = [DROP_TEMPLATES, INDUSTRIAL_TEMPLATES, MARKET_TEMPLATES, STUDIO_TEMPLATES, BOOKING_TEMPLATES, EDITION_TEMPLATES, COLLECTION_TEMPLATES, NEXT_WAVE_TEMPLATES];

export function buildCatalogue(): TemplateInfo[] {
  const core: LegacyCore = { b5: [], bx: [], S: SECTIONS, bn: RENDERERS, bX: h, cd: raw, bL: buildTemplate, bJ: assertSite, bN: contactForm, lead: LEGACY_LEAD };
  const base = new Map(SECTION_TYPES.map((type) => [type, new Set(SECTIONS[type].variants)]));
  const edition = editionTemplates(core);
  core.bx.push(...SERIES.flat(), ...edition);
  core.b5.push(...edition, ...[...SERIES].reverse().flat());
  registerPacks(core);
  for (const type of SECTION_TYPES) {
    const added = SECTIONS[type].variants.filter((v) => !base.get(type)!.has(v));
    if (added.length) BOUND_VARIANTS[type] = new Set([...(BOUND_VARIANTS[type] ?? []), ...added]);
  }
  const byId = new Map<string, TemplateInfo>();
  for (const t of [...core.b5, ...core.bx]) if (!byId.has(t.id)) byId.set(t.id, t);
  const rank = new Map(CATALOGUE_ORDER.map((id, i) => [id, i]));
  return [...byId.values()].sort((a, b) => (rank.get(a.id) ?? Infinity) - (rank.get(b.id) ?? Infinity));
}

let installed = false;
/** Заполняет TEMPLATES один раз; повторный вызов ничего не меняет. */
export function installCatalogue(): void {
  if (installed) return;
  installed = true;
  registerClarity();
  registerLearnify();
  registerTrade();
  registerVector();
  registerNovaFlow();
  registerForgeline();
  const list = buildCatalogue();
  const prependRelease = (template: TemplateInfo) => {
    const first = list.findIndex((item) => item.category === template.category);
    list.splice(first < 0 ? list.length : first, 0, template);
  };
  [clarityClinic, learnify, tradeDesk].forEach(prependRelease);
  // Устанавливаем старые пакеты в порядке их выхода. Новые релизы добавляем после них.
  const core: LegacyCore = { b5: list, bx: list, S: SECTIONS, bn: RENDERERS, bX: h, cd: raw, bL: buildTemplate, bJ: assertSite, bN: contactForm, lead: LEGACY_LEAD };
  const before = new Map(SECTION_TYPES.map((type) => [type, new Set(SECTIONS[type].variants)]));
  registerStorePacks(core);
  [volumeStudio, gridformEnergy, fieldstandExhibits, ...propertyTemplates, vectorTemplate, ...estateTemplates, ...mainPortTemplates].forEach(prependRelease);
  // PULSE — релиз серии «drop»: новый шаблон поднимаем выше всех в своей нише (существующий элемент списка, без дубликата).
  const pulseIdx = list.findIndex((item) => item.id === 'shop-street-pulse');
  if (pulseIdx >= 0) {
    const pulse = list[pulseIdx];
    list.splice(pulseIdx, 1);
    const first = list.findIndex((item) => item.category === pulse?.category);
    if (pulse) list.splice(first < 0 ? list.length : first, 0, pulse);
  }
  // AURA STUDIO — релиз агентства: новый шаблон первым в нише (как PULSE в ecommerce).
  {
    const existing = list.findIndex((item) => item.id === auraStudio.id);
    if (existing >= 0) list.splice(existing, 1);
    const first = list.findIndex((item) => item.category === auraStudio.category);
    list.splice(first < 0 ? list.length : first, 0, auraStudio);
  }
  // B2B 2026 — флагманские многостраничные релизы первыми в нише B2B (порядок: novaFlow, forgeline).
  for (const tpl of [forgeline, novaFlow]) {
    const existing = list.findIndex((item) => item.id === tpl.id);
    if (existing >= 0) list.splice(existing, 1);
    const first = list.findIndex((item) => item.category === tpl.category);
    list.splice(first < 0 ? list.length : first, 0, tpl);
  }
  // AETHER PEAK — статический альпийский магазин первым в ecommerce.
  {
    const existing = list.findIndex((item) => item.id === aetherPeak.id);
    if (existing >= 0) list.splice(existing, 1);
    const first = list.findIndex((item) => item.category === aetherPeak.category);
    list.splice(first < 0 ? list.length : first, 0, aetherPeak);
  }
  // VIBE CART, NEO / LABS и ARCHIVE OBJECTS — статические магазины сразу после AETHER PEAK в ecommerce
  // (последний в списке встаёт первым после якоря).
  for (const tpl of [neoLabs, vibeCart, archiveObjects]) {
    const existing = list.findIndex((item) => item.id === tpl.id);
    if (existing >= 0) list.splice(existing, 1);
    const anchor = list.findIndex((item) => item.id === aetherPeak.id);
    list.splice(anchor + 1, 0, tpl);
  }
  // BOTANICAL ALCHEMY — статический ботанический гастрономический магазин первым в ecommerce.
  // Блок последним: вставка идёт на первую позицию ниши, поэтому после блоков AETHER/VIBE/NEO.
  {
    const existing = list.findIndex((item) => item.id === botanicalAlchemy.id);
    if (existing >= 0) list.splice(existing, 1);
    const first = list.findIndex((item) => item.category === botanicalAlchemy.category);
    list.splice(first < 0 ? list.length : first, 0, botanicalAlchemy);
  }
  for (const type of SECTION_TYPES) {
    const added = SECTIONS[type].variants.filter((v) => !before.get(type)!.has(v));
    if (added.length) BOUND_VARIANTS[type] = new Set([...(BOUND_VARIANTS[type] ?? []), ...added]);
  }
  installOwnTexts();
  afterTemplateResource(installOwnTexts); // packs loaded on demand add their layouts later
  // ARCHIVE OBJECTS is held back from the published site until the owner releases it (tests and dev still include it).
  if (import.meta.env.PROD && !import.meta.env.VITE_ARCHIVE_OBJECTS) {
    const held = list.findIndex((item) => item.id === archiveObjects.id);
    if (held >= 0) list.splice(held, 1);
  }
  prioritizeRecentTemplates(list);
  // Stage 3.3: a template above version 1 stamps its version into the sites it builds
  TEMPLATES.splice(0, TEMPLATES.length, ...list.map(withTemplateVersion));
}

installCatalogue();
