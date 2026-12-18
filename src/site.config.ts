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
    // O widget "ouvindo" usa a API do Spotify com esta conta.
    spotify: 'https://open.spotify.com/user/ofdpfcizlw9xpmv8157u4jije' as string | null,
    email: null as string | null, // TODO: e-mail público de contato
  },
  // TODO: colocar os PDFs em public/ e trocar para true
  cvAvailable: false,
  avatar: '/avatar.webp', // ilustração do Juan (800x800)
} as const;

/**
 * Comentários via giscus (GitHub Discussions). Ficam escondidos enquanto os ids
 * forem null. Pegue os valores em https://giscus.app depois de:
 * repo público, Discussions ligado e o app giscus instalado no repo.
 */
export const GISCUS = {
  repo: 'juan-20/juanzin',
  repoId: null as string | null,
  category: 'Comentários',
  categoryId: null as string | null,
};

/**
 * PostHog: só carrega se PUBLIC_POSTHOG_KEY estiver definida no build E a pessoa
 * aceitar os cookies no banner. Sem a chave, nem o banner aparece.
 */
export const POSTHOG = {
  key: (import.meta.env.PUBLIC_POSTHOG_KEY as string | undefined) || null,
  host: (import.meta.env.PUBLIC_POSTHOG_HOST as string | undefined) || 'https://us.i.posthog.com',
};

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
