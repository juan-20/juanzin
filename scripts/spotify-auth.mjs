#!/usr/bin/env node
/**
 * Autorização única do Spotify para o widget de música.
 *
 * 1. Lê SPOTIFY_CLIENT_ID e SPOTIFY_CLIENT_SECRET do .dev.vars.
 * 2. Abre o navegador na tela de autorização do Spotify.
 * 3. Recebe o retorno em http://127.0.0.1:8888/callback, troca o código pelo
 *    refresh token e grava SPOTIFY_REFRESH_TOKEN no .dev.vars.
 *
 * O token nunca é impresso no terminal. Depois: npm run spotify:secrets
 */
import { createServer } from 'node:http';
import { randomBytes } from 'node:crypto';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { spawn } from 'node:child_process';

const DEV_VARS = new URL('../.dev.vars', import.meta.url);
const PORT = 8888;
const REDIRECT_URI = `http://127.0.0.1:${PORT}/callback`;
const SCOPES = 'user-top-read';

function readVars() {
  if (!existsSync(DEV_VARS)) return {};
  return Object.fromEntries(
    readFileSync(DEV_VARS, 'utf8')
      .split(/\r?\n/)
      .filter((l) => l.includes('=') && !l.trimStart().startsWith('#'))
      .map((l) => [l.slice(0, l.indexOf('=')).trim(), l.slice(l.indexOf('=') + 1).trim()]),
  );
}

function writeVar(name, value) {
  const text = existsSync(DEV_VARS) ? readFileSync(DEV_VARS, 'utf8') : '';
  const line = `${name}=${value}`;
  const re = new RegExp(`^${name}=.*$`, 'm');
  const next = re.test(text) ? text.replace(re, line) : `${text.replace(/\n?$/, '\n')}${line}\n`;
  writeFileSync(DEV_VARS, next.replace(/^\n/, ''));
}

const vars = readVars();
const clientId = process.env.SPOTIFY_CLIENT_ID || vars.SPOTIFY_CLIENT_ID;
const clientSecret = process.env.SPOTIFY_CLIENT_SECRET || vars.SPOTIFY_CLIENT_SECRET;
if (!clientId || !clientSecret) {
  console.error('Faltam SPOTIFY_CLIENT_ID e SPOTIFY_CLIENT_SECRET no .dev.vars (veja .dev.vars.example).');
  process.exit(1);
}

const state = randomBytes(16).toString('hex');
const authorizeUrl =
  'https://accounts.spotify.com/authorize?' +
  new URLSearchParams({ response_type: 'code', client_id: clientId, scope: SCOPES, redirect_uri: REDIRECT_URI, state });

const server = createServer(async (req, res) => {
  const url = new URL(req.url, REDIRECT_URI);
  if (url.pathname !== '/callback') return res.writeHead(404).end();

  const finish = (status, message) => {
    res.writeHead(status, { 'content-type': 'text/plain; charset=utf-8' }).end(message);
    server.close();
  };

  if (url.searchParams.get('state') !== state) return finish(400, 'state inválido, rode o script de novo.');
  const error = url.searchParams.get('error');
  if (error) {
    console.error(`O Spotify recusou: ${error}`);
    return finish(400, `Autorização recusada (${error}).`);
  }

  try {
    const tokenRes = await fetch('https://accounts.spotify.com/api/token', {
      method: 'POST',
      headers: {
        'content-type': 'application/x-www-form-urlencoded',
        authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString('base64')}`,
      },
      body: new URLSearchParams({ grant_type: 'authorization_code', code: url.searchParams.get('code'), redirect_uri: REDIRECT_URI }),
    });
    const token = await tokenRes.json();
    if (!tokenRes.ok || !token.refresh_token) throw new Error(`troca do código falhou: HTTP ${tokenRes.status} ${token.error ?? ''}`);

    writeVar('SPOTIFY_REFRESH_TOKEN', token.refresh_token);

    const me = await fetch('https://api.spotify.com/v1/me', {
      headers: { authorization: `Bearer ${token.access_token}` },
    }).then((r) => (r.ok ? r.json() : null));

    console.log('\nPronto: SPOTIFY_REFRESH_TOKEN gravado no .dev.vars.');
    if (me?.id) console.log(`Conta: ${me.display_name ?? me.id}  (https://open.spotify.com/user/${me.id})`);
    console.log('Próximo passo: npm run spotify:secrets (envia os 3 segredos para a Cloudflare).\n');
    finish(200, 'Autorizado! Pode fechar esta aba e voltar ao terminal.');
  } catch (err) {
    console.error(err.message);
    finish(500, 'Algo deu errado, veja o terminal.');
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`\nAbrindo o Spotify para autorizar (leitura das suas músicas mais ouvidas).`);
  console.log(`Se o navegador não abrir, acesse:\n${authorizeUrl}\n`);
  const opener =
    process.platform === 'win32'
      ? ['rundll32', ['url.dll,FileProtocolHandler', authorizeUrl]]
      : process.platform === 'darwin'
        ? ['open', [authorizeUrl]]
        : ['xdg-open', [authorizeUrl]];
  spawn(opener[0], opener[1], { stdio: 'ignore', detached: true }).on('error', () => {}).unref();
});
