/**
 * Public company contacts shown in the site footer and on the info pages (about, contact, privacy…).
 * Owner fills these in; an empty value is shown as "coming soon" and never as a made-up address.
 * After a change run `npm run build:info` so the static pages pick it up too.
 */
export const SITE_CONTACTS = {
  /** Public address of the website, used for canonical links and the sitemap. */
  siteUrl: 'https://badal-maker.github.io/-baddyy-preview/',
  /** General e-mail, e.g. hello@… (empty until the owner sets it). */
  email: '',
  /** Phone in international format, e.g. +62 21 … (empty until the owner sets it). */
  phone: '',
  /** Full Instagram profile address, e.g. https://www.instagram.com/… (empty until the owner sets it). */
  instagram: '',
  /** Head office. */
  office: { ru: 'Джакарта, Индонезия', en: 'Jakarta, Indonesia' },
  /** Year the company started; the footer shows "© founded–current year". */
  founded: 2025,
};

/** schema.org Organization for the site (shared by the home page head and the static info pages). */
export function organizationSchema(c = SITE_CONTACTS) {
  const site = c.siteUrl.replace(/\/?$/, '/');
  return {
    '@type': 'Organization', '@id': site + '#organization', name: 'webstudio Baddyy', url: site,
    logo: site + 'baddyy-mark-512.png', foundingDate: String(c.founded),
    address: { '@type': 'PostalAddress', addressLocality: 'Jakarta', addressCountry: 'ID' },
    ...(c.email || c.phone ? { contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', ...(c.email ? { email: c.email } : {}), ...(c.phone ? { telephone: c.phone } : {}), availableLanguage: ['English', 'Russian'] } } : {}),
    ...(c.instagram ? { sameAs: [c.instagram] } : {}),
  };
}
