// The catalogue covers and the desktop demo share the same browser viewport.
export const storePreviewWidth = 1280;
export const storePreviewHeight = 640;
const revision = 'demo-cover-2';
export const storeCoverRoutes = {
  'fieldstand-exhibits': 'fieldstand-exhibits',
  'fieldstand-exhibits-ru': 'fieldstand-exhibits/ru',
  'gridform-energy': 'gridform-energy',
  'gridform-energy-ru': 'gridform-energy/ru',
  'volume-studio': 'volume-studio',
  'volume-studio-ru': 'volume-studio/ru',
  'crumb-field': 'crumb-field',
  'crumb-field-ru': 'crumb-field/ru',
  'prism-beauty': 'prism-beauty',
  'object-mobile': 'object-mobile',
  'field-standard': 'field-standard',
  sprint: 'sprint',
  'sprint-ru': 'sprint/ru',
};

export function storeCover(template, lang) {
  const key = lang === 'ru' && (template === 'sprint' || template === 'crumb-field' || template === 'volume-studio' || template === 'fieldstand-exhibits' || template === 'gridform-energy') ? template + '-ru' : template;
  if (!Object.hasOwn(storeCoverRoutes, key)) return null;
  const path = './assets/catalogue-2026/thumbnails/' + key;
  return {
    src: path + '.webp?v=' + revision,
    srcSet: path + '.webp?v=' + revision + ' 640w, ' +
      path + '-1280.webp?v=' + revision + ' 1280w, ' +
      path + '-2560.webp?v=' + revision + ' 2560w',
    sizes: '(max-width: 599px) 90vw, (max-width: 999px) 45vw, 360px',
    width: 640,
    height: 320,
  };
}
