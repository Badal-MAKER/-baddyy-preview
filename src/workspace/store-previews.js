// The catalogue covers and the desktop demo share the same browser viewport.
export const storePreviewWidth = 1280;
export const storePreviewHeight = 640;
const revision = 'demo-cover-2';
export const storeCoverRoutes = {
  'common-hours': 'common-hours',
  'common-hours-ru': 'common-hours/ru',
  dockline: 'dockline',
  'dockline-ru': 'dockline/ru',
  'fieldstand-exhibits': 'fieldstand-exhibits',
  'fieldstand-exhibits-ru': 'fieldstand-exhibits/ru',
  'gridform-energy': 'gridform-energy',
  'gridform-energy-ru': 'gridform-energy/ru',
  'volume-studio': 'volume-studio',
  'volume-studio-ru': 'volume-studio/ru',
  'crumb-field': 'crumb-field',
  'crumb-field-ru': 'crumb-field/ru',
  'prism-beauty': 'prism-beauty',
  'prism-beauty-ru': 'prism-beauty/ru',
  'object-mobile': 'object-mobile',
  'object-mobile-ru': 'object-mobile/ru',
  'field-standard': 'field-standard',
  'field-standard-ru': 'field-standard/ru',
  forgefield: 'forgefield',
  'forgefield-ru': 'forgefield/ru',
  sprint: 'sprint',
  'sprint-ru': 'sprint/ru',
};

export function storeCover(template, lang) {
  const russian = template + '-ru';
  const key = lang === 'ru' && Object.hasOwn(storeCoverRoutes, russian) ? russian : template;
  if (!Object.hasOwn(storeCoverRoutes, key)) return null;
  const path = './assets/catalogue-2026/thumbnails/' + key;
  const version = template === 'forgefield' ? 'demo-cover-3' : revision;
  return {
    src: path + '.webp?v=' + version,
    srcSet: path + '.webp?v=' + version + ' 640w, ' +
      path + '-1280.webp?v=' + version + ' 1280w, ' +
      path + '-2560.webp?v=' + version + ' 2560w',
    sizes: '(max-width: 599px) 90vw, (max-width: 999px) 45vw, 360px',
    width: 640,
    height: 320,
  };
}
