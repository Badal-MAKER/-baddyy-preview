import type { ColorTokens, TemplateInfo } from '../../core';

export const MAIN_PORT_IDS = [
  'aura-skyline',
  'chroma-live',
  'forma-atelier',
  'lumin-dental',
  'medcore-tech',
  'nova-pulse-landing',
  'prism-flow',
  'soiree-atelier',
  'solaris-riviera',
  'solis-med',
  'valmont-palace',
] as const;

export type MainPortId = (typeof MAIN_PORT_IDS)[number];

export interface MainPortSpec {
  id: MainPortId;
  category: TemplateInfo['category'];
  name: { en: string; ru: string };
  title: { en: string; ru: string };
  description: { en: string; ru: string };
  preset: 'midnight' | 'editorial';
  colors: ColorTokens;
}

export const MAIN_PORT_SPECS: Record<MainPortId, MainPortSpec> = {
  'aura-skyline': {
    id: 'aura-skyline',
    category: 'realestate',
    name: { en: 'AURA SKYLINE', ru: 'AURA SKYLINE' },
    title: { en: 'AURA SKYLINE — Biophilic Sky Penthouses', ru: 'AURA SKYLINE — Небесные пентхаусы и террасы' },
    description: {
      en: 'Ultra-high-altitude glass penthouses and biophilic sky terraces engineered for autonomous living.',
      ru: 'Панорамные пентхаусы и зелёные небесные террасы, созданные для жизни на новой высоте.',
    },
    preset: 'midnight',
    colors: { background: '#0B1117', surface: '#131C26', text: '#F8FAFC', primary: '#10B981', accent: '#34D399', secondary: '#1E293B', muted: '#94A3B8' },
  },
  'chroma-live': {
    id: 'chroma-live',
    category: 'events',
    name: { en: 'CHROMA // LIVE', ru: 'CHROMA // LIVE' },
    title: { en: 'CHROMA // LIVE — Festival & Conference Experience', ru: 'CHROMA // LIVE — Интерактивный фестиваль и конференция' },
    description: {
      en: 'Bilingual interactive event platform with schedule builder, speaker profiles, venue map, ticketing checkout and instant QR pass.',
      ru: 'Двуязычная интерактивная платформа события: расписание, профили спикеров, карта площадки, билеты и мгновенный QR-пропуск.',
    },
    preset: 'midnight',
    colors: { background: '#0B0B0F', surface: '#15151E', text: '#F8FAFC', primary: '#FF2E93', accent: '#00E5FF', secondary: '#1F1F2E', muted: '#A1A1AA' },
  },
  'forma-atelier': {
    id: 'forma-atelier',
    category: 'ecommerce',
    name: { en: 'FORMA Atelier', ru: 'FORMA — ателье' },
    title: { en: 'FORMA Atelier — Collectible Furniture Boutique', ru: 'FORMA — ателье коллекционной мебели' },
    description: {
      en: 'Bilingual collectible furniture boutique with an interactive 3D hero, catalog, product views and checkout.',
      ru: 'Двуязычный бутик коллекционной мебели с интерактивной 3D-сценой, каталогом, карточками товаров и оформлением заказа.',
    },
    preset: 'editorial',
    colors: { background: '#F6F3EE', surface: '#ECE7DF', text: '#1A1918', primary: '#1A1918', accent: '#A67C52', secondary: '#2E2B28', muted: '#6E6962' },
  },
  'lumin-dental': {
    id: 'lumin-dental',
    category: 'medical',
    name: { en: 'LUMIN DENTAL', ru: 'LUMIN DENTAL' },
    title: { en: 'LUMIN DENTAL — Digital Aesthetic Dentistry', ru: 'LUMIN DENTAL — Цифровая эстетическая стоматология' },
    description: {
      en: 'Digital precision meets a thoughtful, personal approach. Explore the possibilities before your first conversation.',
      ru: 'Цифровая точность и внимательный персональный подход. Изучите возможности до первой консультации.',
    },
    preset: 'editorial',
    colors: { background: '#F8F9FA', surface: '#EEF1F4', text: '#111827', primary: '#0F766E', accent: '#14B8A6', secondary: '#1F2937', muted: '#6B7280' },
  },
  'medcore-tech': {
    id: 'medcore-tech',
    category: 'medical',
    name: { en: 'MEDCORE TECH', ru: 'MEDCORE TECH' },
    title: { en: 'MEDCORE TECH — Clinical Equipment & Specification', ru: 'MEDCORE TECH — Медицинское оборудование и спецификация' },
    description: {
      en: 'From a single workstation to a complete room. Compare systems, configure your scope and build a transparent specification.',
      ru: 'От одного рабочего места до целого кабинета. Сравнивайте системы, выбирайте комплектацию и формируйте прозрачную спецификацию.',
    },
    preset: 'editorial',
    colors: { background: '#F7F9FB', surface: '#EAEFF5', text: '#0F172A', primary: '#1D4ED8', accent: '#3B82F6', secondary: '#1E293B', muted: '#64748B' },
  },
  'nova-pulse-landing': {
    id: 'nova-pulse-landing',
    category: 'landing',
    name: { en: 'Nova Pulse', ru: 'Nova Pulse' },
    title: { en: 'Nova Pulse — Vibrant Launch & Growth Landing', ru: 'Nova Pulse — Яркий мульти-лендинг для запуска и роста' },
    description: {
      en: 'High-converting dopamine-design landing template with 5 SPA views, interactive ROI calculator, live palette switcher, filterable cases, and order bag.',
      ru: 'Высококонверсионный шаблон в стиле dopamine design: 5 SPA-разделов, интерактивный ROI-калькулятор, переключатель палитр, фильтруемые кейсы и корзина.',
    },
    preset: 'midnight',
    colors: { background: '#0E0B1A', surface: '#19142B', text: '#F8FAFC', primary: '#8B5CF6', accent: '#F43F5E', secondary: '#241E3E', muted: '#A5B4FC' },
  },
  'prism-flow': {
    id: 'prism-flow',
    category: 'saas',
    name: { en: 'PRISM FLOW', ru: 'PRISM FLOW' },
    title: { en: 'PRISM FLOW — Visual Workflow SaaS Platform', ru: 'PRISM FLOW — Визуальная SaaS-платформа' },
    description: {
      en: 'Visual workflow SaaS: pipeline inspector, searchable modules, workspace plans, ROI simulator and interactive workspace.',
      ru: 'Визуальная SaaS-платформа: инспектор процессов, поиск модулей, тарифы, калькулятор экономии и интерактивное рабочее пространство.',
    },
    preset: 'midnight',
    colors: { background: '#0B1020', surface: '#131A33', text: '#F8FAFC', primary: '#6366F1', accent: '#22D3EE', secondary: '#1E293B', muted: '#94A3B8' },
  },
  'soiree-atelier': {
    id: 'soiree-atelier',
    category: 'events',
    name: { en: 'SOIRÉE // ATELIER', ru: 'SOIRÉE // ATELIER' },
    title: { en: 'SOIRÉE // ATELIER — Bespoke Private Events', ru: 'SOIRÉE // ATELIER — Камерные события и приёмы' },
    description: {
      en: 'Bespoke event atelier for private galas, candlelight dinners, and brand evenings with booking and bilingual stories.',
      ru: 'Ателье авторских событий: частные гала-вечера, ужины при свечах и камерные приёмы с бронированием и двуязычной подачей.',
    },
    preset: 'editorial',
    colors: { background: '#F7F3ED', surface: '#EDE6DC', text: '#1C1917', primary: '#8C6239', accent: '#C49A6C', secondary: '#292524', muted: '#78716C' },
  },
  'solaris-riviera': {
    id: 'solaris-riviera',
    category: 'realestate',
    name: { en: 'SOLARIS RIVIERA', ru: 'SOLARIS RIVIERA' },
    title: { en: 'SOLARIS RIVIERA — Mediterranean Coastal Estates', ru: 'SOLARIS RIVIERA — Прибрежные виллы и поместья' },
    description: {
      en: 'A curated monograph of coastal estates, carved limestone villas, and cliffside retreats from Monaco to Saint-Tropez.',
      ru: 'Коллекция прибрежных поместий, известняковых вилл и резиденций на скалах — от Монако до Сен-Тропе.',
    },
    preset: 'editorial',
    colors: { background: '#F8F5F0', surface: '#EFE9E0', text: '#1A1815', primary: '#9A6B3F', accent: '#C99A6B', secondary: '#2C2824', muted: '#70685F' },
  },
  'solis-med': {
    id: 'solis-med',
    category: 'medical',
    name: { en: 'SOLIS MED', ru: 'SOLIS MED' },
    title: { en: 'SOLIS MED — Preventive Medicine & Diagnostics', ru: 'SOLIS MED — Превентивная медицина и диагностика' },
    description: {
      en: 'A considered approach to checkups, diagnostics and the conversations that matter. In a space that lets you exhale.',
      ru: 'Внимательный подход к чекапам, диагностике и важным разговорам. В пространстве, где можно выдохнуть.',
    },
    preset: 'editorial',
    colors: { background: '#F9F7F4', surface: '#EFECE6', text: '#1F2421', primary: '#2F6F5E', accent: '#D97742', secondary: '#2B3530', muted: '#6B726E' },
  },
  'valmont-palace': {
    id: 'valmont-palace',
    category: 'realestate',
    name: { en: 'VALMONT // PALACE', ru: 'VALMONT // PALACE' },
    title: { en: 'VALMONT // PALACE — Swiss Alpine Hospitality', ru: 'VALMONT // PALACE — Швейцарский альпийский дворец и спа' },
    description: {
      en: 'Luxury Swiss Alpine palace, private chalet, dining, and spa hospitality template with floating booking bar, complimentary-night calculator, filterable suites, and EN/RU localization.',
      ru: 'Швейцарский альпийский дворец, шале, гастрономия и спа: панель бронирования, калькулятор ночей, фильтруемые люксы и локализация EN/RU.',
    },
    preset: 'editorial',
    colors: { background: '#F6F4EF', surface: '#EAE5DC', text: '#1B1A17', primary: '#7C5E3C', accent: '#B68D5C', secondary: '#262420', muted: '#6E6A63' },
  },
};
