export const SITE_CONTACTS: { siteUrl: string; email: string; phone: string; instagram: string; office: { ru: string; en: string }; founded: number };
export function organizationSchema(c?: typeof SITE_CONTACTS): Record<string, unknown>;
