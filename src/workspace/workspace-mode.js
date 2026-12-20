import { aD as setNativePreferences } from './core-api';
import { PREVIEW_ONLY_TEMPLATES } from '../app/own-design';
import { pick } from '../app/i18n';

const orbit = 'orbit-pulse-explorer';
const interactive = /^(?:pop-arcade|vortex|flagship-|commerce-|agency-|property-|medical-|currents-|vesper-|phase-|lime-|b2b-aether)/;

/** Оба режима редактирования бесплатны на всех тарифах; тарифы ограничивают только экспорт, ИИ, число проектов и т. п. */
export async function applyWorkspaceMode(mode) {
  await setNativePreferences({mode: mode === 'pro' ? 'pro' : 'beginner'});
  return true;
}

export function WorkspaceMode({ runtime, jsx, template, lang, onClose, onChoose, busy, projects = [], carry = { from: '', palette: false }, onCarry, projectLimit = Infinity }) {
  const { jsx: h, jsxs: hs } = jsx;
  const ref = runtime.useRef(null);
  const t = (ru, en) => pick(lang, ru, en);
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
  const card = pro => hs('article', {className:'baddyy-workspace-mode-card', children:[
    h('p',{className:'baddyy-workspace-eyebrow',children:pro
      ? t('Структура, стили и блоки · бесплатно','Structure, styles and sections · free')
      : t('Содержимое без риска сломать вёрстку','Content, with the layout kept safe')}),
    h('h3',{children:pro?t('Гибкая настройка','Flexible editing'):t('Простой старт','Simple start')}),
    h('ul',{children:(pro?advanced:simple).map(line=>h('li',{children:line},line))}),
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
      PREVIEW_ONLY_TEMPLATES.has(template.id) && h('p',{role:'note',className:'baddyy-workspace-preview-note',children:t(
        'Этот шаблон пока доступен в режиме интерактивного демо (просмотр и экспорт). Визуальное редактирование текстов, фото и цветов для него скоро появится — для полной настройки сейчас выберите любой шаблон без метки «только просмотр».',
        'This template is currently an interactive preview showcase (view & export only). Visual editing for texts, photos and colours is coming soon — for full visual editing right now, pick any template without the “preview only” label.'
      )}),
      // Stage 4 — Universal Business Data: take the company core of an existing project (the source is not changed).
      projects.length > 0 && onCarry && hs('fieldset',{className:'baddyy-workspace-carry',children:[
        h('legend',{children:t('Данные компании','Company data')}),
        hs('label',{className:'baddyy-workspace-carry-row',children:[
          h('span',{children:t('Взять из проекта','Take from project')}),
          hs('select',{value:carry.from,disabled:busy,onChange:event=>onCarry({from:event.target.value,palette:event.target.value?carry.palette:false}),children:[
            h('option',{value:'',children:t('Не переносить — демо-данные шаблона','Do not carry — the template’s demo data')},''),
            ...projects.map(project=>h('option',{value:project.id,children:project.name},project.id))
          ]})
        ]}),
        hs('label',{className:'baddyy-workspace-carry-check',children:[
          h('input',{type:'checkbox',checked:!!carry.palette,disabled:busy||!carry.from,onChange:event=>onCarry({...carry,palette:event.target.checked})}),
          h('span',{children:t('Перенести и палитру (контраст проверяется автоматически)','Also carry the palette (contrast is checked automatically)')})
        ]}),
        projects.length >= projectLimit && h('p',{role:'note',className:'baddyy-workspace-carry-limit',children:t(`Перенос создаёт новый проект, а на вашем тарифе их ${projectLimit}: сначала освободите место или смените тариф. Исходный проект при этом не меняется.`,`The transfer creates a new project and your plan allows ${projectLimit}: free a slot or upgrade first. The source project is not changed.`)}),
        h('p',{children:t('Переносятся название, контакты, логотип, соцсети, настройки заявок, аналитика, домен и /admin. Тексты, фото и страницы — от нового шаблона. Исходный проект не меняется: создаётся новый.','Carries the name, contacts, logo, social profiles, request settings, analytics, domain and /admin. Texts, photos and pages come from the new template. The source project is not changed: a new one is created.')})
      ]}),
      hs('div',{className:'baddyy-workspace-mode-grid',children:[card(false),card(true)]}),
      h('p',{className:'baddyy-workspace-note',children:t('Режим можно сменить в любой момент переключателем «Простой старт / Гибкая настройка» в верхней панели редактора. Проект при этом не меняется.','You can switch at any time with the Simple start / Flexible editing switch at the top of the editor. Your project stays the same.')})
    ]});
}
