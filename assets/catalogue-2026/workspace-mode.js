import { aD as setNativePreferences, g as getState } from '../index-BIh05mbW.js';

const orbit = 'orbit-pulse-explorer';
const interactive = /^(?:pop-arcade|vortex|flagship-|commerce-|agency-|property-|medical-|currents-|vesper-|phase-|lime-|b2b-aether)/;

const preferenceKey = () => 'baddyy-workspace-mode-v2:' + (getState().site?.id || 'default');

export function applyWorkspaceMode(mode) {
  const next = mode === 'pro' ? 'pro' : 'simple';
  try { localStorage.setItem(preferenceKey(), next); } catch {}
  return setNativePreferences({mode: next === 'pro' ? 'pro' : 'beginner'});
}

export function restoreWorkspaceMode() {
  try {
    const mode = localStorage.getItem(preferenceKey());
    if (mode === 'pro' || mode === 'simple') applyWorkspaceMode(mode);
  } catch {}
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
    t('Заголовки, тексты, изображения, карточки и списки.', 'Headings, text, images, cards and lists.'),
    t('Цвета, контакты и кнопки действия.', 'Colors, contacts and calls to action.'),
    ...(interactive.test(template.id) ? [t('Доступные настройки интерактивной сцены.', 'Available interactive scene settings.')] : [])
  ];
  const advanced = [
    t('Порядок и видимость секций.', 'Section order and visibility.'),
    t('Скрытие блоков на телефоне.', 'Hide sections on phones.'),
    t('Шрифтовые пары и базовые отступы.', 'Font pairing and basic spacing.')
  ];
  const card = pro => hs('article', {className:'baddyy-workspace-mode-card', children:[
    h('p',{className:'baddyy-workspace-eyebrow',children:pro ? t('Структура, стили и блоки','Structure, styles and sections') : t('Только данные и настройки','Content and settings')}),
    h('h3',{children:pro?t('Гибкая настройка','Flexible editing'):t('Простой старт','Simple start')}),
    h('ul',{children:[...fields,...(pro?advanced:[])].map(line=>h('li',{children:line},line))}),
    h('button',{type:'button',className:'baddyy-workspace-choice',disabled:busy,onClick:()=>onChoose(pro?'pro':'simple'),
      children:pro?t('Выбрать Гибкую настройку','Choose Flexible editing'):t('Выбрать Простой старт','Choose Simple start')})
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
      h('p',{className:'baddyy-workspace-note',children:t('Позже режим можно изменить','You can switch modes later')})
    ]});
}
