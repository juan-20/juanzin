// @ts-check
import { defineConfig, sessionDrivers } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import cloudflare from '@astrojs/cloudflare';

// Trocar pelo domínio definitivo quando for comprado (ou definir SITE_URL no deploy).
// `||` e não `??`: no GitHub Actions uma variável não definida chega como string vazia.
const SITE = process.env.SITE_URL || 'https://juanzin.dev';

export default defineConfig({
  site: SITE,
  trailingSlash: 'ignore',
  // Tudo é pré-renderizado no build; só as rotas de src/pages/api/ rodam no Worker
  // (elas declaram `export const prerender = false`).
  output: 'static',
  adapter: cloudflare({
    // O build das páginas roda no Node: as imagens OG usam resvg (addon nativo) e fs.
    prerenderEnvironment: 'node',
    imageService: 'passthrough',
  }),
  // O site não usa sessões. Sem isso o adapter provisionaria um KV só para elas.
  session: { driver: sessionDrivers.lruCache() },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'pt',
        locales: { pt: 'pt-BR', en: 'en-US' },
      },
      filter: (page) => !page.includes('/og/') && !page.includes('/api/'),
    }),
  ],
  markdown: {
    shikiConfig: { theme: 'github-dark-dimmed' },
  },
});
