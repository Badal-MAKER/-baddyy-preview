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
