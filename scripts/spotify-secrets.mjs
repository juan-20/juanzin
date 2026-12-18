#!/usr/bin/env node
/**
 * Envia os segredos do Spotify do .dev.vars para o Worker na Cloudflare
 * (wrangler secret put, lendo o valor pela entrada padrão; nada é impresso).
 * Precisa de Node >= 22.19 (o wrangler exige) e de `wrangler login`.
 */
import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const NAMES = ['SPOTIFY_CLIENT_ID', 'SPOTIFY_CLIENT_SECRET', 'SPOTIFY_REFRESH_TOKEN'];
const vars = Object.fromEntries(
  readFileSync(new URL('../.dev.vars', import.meta.url), 'utf8')
    .split(/\r?\n/)
    .filter((l) => l.includes('='))
    .map((l) => [l.slice(0, l.indexOf('=')).trim(), l.slice(l.indexOf('=') + 1).trim()]),
);

const missing = NAMES.filter((n) => !vars[n]);
if (missing.length) {
  console.error(`Faltam no .dev.vars: ${missing.join(', ')}. Rode npm run spotify:auth antes.`);
  process.exit(1);
}

const wrangler = fileURLToPath(new URL('../node_modules/wrangler/bin/wrangler.js', import.meta.url));
for (const name of NAMES) {
  const r = spawnSync(process.execPath, [wrangler, 'secret', 'put', name], {
    input: vars[name],
    stdio: ['pipe', 'inherit', 'inherit'],
  });
  if (r.status !== 0) process.exit(r.status ?? 1);
}
console.log('\nSegredos do Spotify enviados.');
