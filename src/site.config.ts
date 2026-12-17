// Dados pessoais e links do site. Campos `null` ficam escondidos até serem preenchidos.
export const SITE = {
  handle: 'juanzin',
  name: 'Juan Andrade',
  githubUser: 'juan-20',
  lastfmUser: 'juancho-20',
  links: {
    github: 'https://github.com/juan-20',
    linkedin: 'https://www.linkedin.com/in/juan-andrade200/',
    lastfm: 'https://www.last.fm/user/juancho-20',
    email: null as string | null, // TODO: e-mail público de contato
  },
  // TODO: colocar os PDFs em public/ e trocar para true
  cvAvailable: false,
  avatar: '/avatar.svg', // TODO: foto real ou avatar pixelado
} as const;

export const LOCALES = ['pt', 'en'] as const;
export type Lang = (typeof LOCALES)[number];
export const DEFAULT_LANG: Lang = 'pt';

export const HTML_LANG: Record<Lang, string> = { pt: 'pt-BR', en: 'en' };
export const OG_LOCALE: Record<Lang, string> = { pt: 'pt_BR', en: 'en_US' };

/** JSON-LD da pessoa, usado na home e no "sobre". */
export function personLd(site: URL) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': new URL('/#person', site).href,
    name: SITE.name,
    alternateName: SITE.handle,
    url: new URL('/pt/', site).href,
    image: new URL(SITE.avatar, site).href,
    sameAs: [SITE.links.github, SITE.links.linkedin, SITE.links.lastfm],
  };
}
