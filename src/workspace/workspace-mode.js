import { aD as setNativePreferences, g as getState, av as openPaywall } from './core';

const orbit = 'orbit-pulse-explorer';
const interactive = /^(?:pop-arcade|vortex|flagship-|commerce-|agency-|property-|medical-|currents-|vesper-|phase-|lime-|b2b-aether)/;

/** «Гибкая настройка» входит в тарифы Pro и Studio (функция mode.pro): без неё открываем тарифы и режим не меняем. */
export const canUseFlexible = () => getState().ent.can('mode.pro');

export async function applyWorkspaceMode(mode) {
  if (mode === 'pro' && !canUseFlexible()) {
    openPaywall('mode.pro');
    return false;
  }
  await setNativePreferences({mode: mode === 'pro' ? 'pro' : 'beginner'});
  return true;
}

export function WorkspaceMode({ runtime, jsx, template, lang, onClose, onChoose, busy }) {
  const { jsx: h, jsxs: hs } = jsx;
  const ref = runtime.useRef(null);
  const t = (ru, en) => lang === 'ru' ? ru : en;
  runtime.useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
    return () => { if (dialog?.open) dialog.close(); };
  }, []);
  const fields = template.id === orbit ? [
    t('Название бренда и палитра.', 'Brand name and palette.'),
    t('Узлы, координаты lat и lon, описание и HTTPS-аудио.', 'Nodes, lat and lon coordinates, descriptions and HTTPS audio.'),
    t('Кнопка и заметка паспорта узла.', 'Node passport button and note.')
  ] : template.id === 'pop-arcade-studio' ? [
    t('Персонажи, реплики, палитра и тексты студии.', 'Characters, dialogue, colors and studio content.'),
    t('Параметры мини-игры, кейсы и текст брифа.', 'Game settings, case studies and brief copy.')
  ] : [
    t('Тексты, фото, ссылки, кнопки и контакты.', 'Text, photos, links, buttons and contacts.'),
    ...(interactive.test(template.id) ? [t('Доступные настройки интерактивной сцены.', 'Available interactive scene settings.')] : [])
  ];
  const simple = [
    ...fields,
    t('Готовые темы оформления, шрифты и форма кнопок.', 'Ready-made design themes, fonts and button shape.'),
    t('Порядок секций и скрытие ненужных.', 'Section order and hiding sections you do not need.')
  ];
  const advanced = [
    t('Всё из «Простого старта».', 'Everything in Simple start.'),
    t('Добавление, копирование и удаление страниц и секций, адреса страниц.', 'Add, duplicate and remove pages and sections; page URLs.'),
    t('Варианты раскладки, колонки, отступы, выравнивание и уровни заголовков.', 'Layout variants, columns, spacing, alignment and heading levels.'),
    t('Цвета сайта, скругления и ширина контейнера.', 'Site colors, corner radius and container width.'),
    t('Скрытие секций на телефоне, атрибуты и JSON.', 'Hide sections on phones, attributes and JSON.')
  ];
  const locked = !canUseFlexible();
  const card = pro => hs('article', {className:'baddyy-workspace-mode-card', children:[
    h('p',{className:'baddyy-workspace-eyebrow',children:pro
      ? (locked ? t('Тарифы Pro и Studio · структура и стили','Pro and Studio plans · structure and styles') : t('Структура, стили и блоки','Structure, styles and sections'))
      : t('Содержимое без риска сломать вёрстку','Content, with the layout kept safe')}),
    h('h3',{children:pro?t('Гибкая настройка','Flexible editing'):t('Простой старт','Simple start')}),
    h('ul',{children:(pro?advanced:simple).map(line=>h('li',{children:line},line))}),
    h('button',{type:'button',className:'baddyy-workspace-choice',disabled:busy,onClick:()=>onChoose(pro?'pro':'simple'),
      children:pro?(locked?t('Посмотреть тарифы Pro','See Pro plans'):t('Выбрать Гибкую настройку','Choose Flexible editing')):t('Выбрать Простой старт','Choose Simple start')})
  ]});
  return hs('dialog',{ref,className:'baddyy-workspace-dialog','aria-labelledby':'baddyy-workspace-title',
    onCancel:event=>{event.preventDefault();if(!busy)onClose();},
    children:[
      hs('header',{children:[
        hs('div',{children:[h('h2',{id:'baddyy-workspace-title',children:t('Выбор режима работы','Choose an editing mode')}),
          h('p',{children:template.name[lang]??template.name.ru??template.id})]}),
        h('button',{type:'button',className:'baddyy-workspace-close','aria-label':t('Закрыть','Close'),disabled:busy,onClick:onClose,children:'×'})
      ]}),
      hs('div',{className:'baddyy-workspace-mode-grid',children:[card(false),card(true)]}),
      h('p',{className:'baddyy-workspace-note',children:t('Режим можно сменить в любой момент переключателем «Простой старт / Гибкая настройка» в верхней панели редактора. Проект при этом не меняется.','You can switch at any time with the Simple start / Flexible editing switch at the top of the editor. Your project stays the same.')})
    ]});
}
