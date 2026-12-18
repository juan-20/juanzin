/**
 * Acesso à API do Spotify a partir do Worker, com a conta do próprio Juan.
 *
 * A autorização é feita uma vez com `npm run spotify:auth`, que gera o refresh
 * token. A partir dele o Worker pega access tokens (válidos por 1h) e guarda no
 * D1 para não renovar a cada requisição. Se o Spotify devolver um refresh token
 * novo, ele também vai para o D1 e passa a valer no lugar do segredo.
 */
import { env } from 'cloudflare:workers';

const TOKEN_URL = 'https://accounts.spotify.com/api/token';
const API = 'https://api.spotify.com/v1';
const K_ACCESS = 'spotify:access_token';
const K_REFRESH = 'spotify:refresh_token';
const K_SOURCE = 'spotify:source';

export function spotifyConfigured() {
  return Boolean(env.SPOTIFY_CLIENT_ID && env.SPOTIFY_CLIENT_SECRET && env.SPOTIFY_REFRESH_TOKEN);
}

const now = () => Math.floor(Date.now() / 1000);

async function kvGet(key: string) {
  const row = await env.DB.prepare('SELECT value, expires_at FROM kv WHERE key = ?')
    .bind(key)
    .first<{ value: string; expires_at: number | null }>();
  if (!row || (row.expires_at !== null && row.expires_at <= now())) return null;
  return row.value;
}

async function kvSet(key: string, value: string, expiresAt: number | null = null) {
  await env.DB.prepare(
    'INSERT INTO kv (key, value, expires_at) VALUES (?, ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, expires_at = excluded.expires_at',
  )
    .bind(key, value, expiresAt)
    .run();
}

async function kvDelete(key: string) {
  await env.DB.prepare('DELETE FROM kv WHERE key = ?').bind(key).run();
}

class TokenError extends Error {
  constructor(
    message: string,
    readonly invalidGrant: boolean,
  ) {
    super(message);
  }
}

async function refresh(refreshToken: string) {
  const res = await fetch(TOKEN_URL, {
    method: 'POST',
    headers: {
      'content-type': 'application/x-www-form-urlencoded',
      authorization: `Basic ${btoa(`${env.SPOTIFY_CLIENT_ID}:${env.SPOTIFY_CLIENT_SECRET}`)}`,
    },
    body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: refreshToken }),
  });
  const data = (await res.json().catch(() => ({}))) as {
    access_token?: string;
    expires_in?: number;
    refresh_token?: string;
    error?: string;
  };
  if (!res.ok || !data.access_token) {
    throw new TokenError(`Spotify token: HTTP ${res.status} ${data.error ?? ''}`.trim(), data.error === 'invalid_grant');
  }
  return data as { access_token: string; expires_in: number; refresh_token?: string };
}

/** Impressão digital do segredo atual, para saber se ele foi trocado. */
async function secretFingerprint() {
  const bytes = new TextEncoder().encode(env.SPOTIFY_REFRESH_TOKEN!);
  const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
  return [...hash.slice(0, 8)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function accessToken() {
  // Nova autorização (ex.: permissões novas): descarta os tokens guardados da anterior.
  const source = await secretFingerprint();
  if ((await kvGet(K_SOURCE)) !== source) {
    await kvDelete(K_ACCESS);
    await kvDelete(K_REFRESH);
    await kvSet(K_SOURCE, source);
  }

  const cached = await kvGet(K_ACCESS);
  if (cached) return cached;

  // O refresh token do D1 (se o Spotify trocou) tem prioridade sobre o segredo.
  const stored = await kvGet(K_REFRESH);
  let data;
  try {
    data = await refresh(stored ?? env.SPOTIFY_REFRESH_TOKEN!);
  } catch (err) {
    // Se o do D1 foi revogado (ex.: nova autorização), tenta o segredo atual.
    if (!(stored && err instanceof TokenError && err.invalidGrant)) throw err;
    await kvDelete(K_REFRESH);
    data = await refresh(env.SPOTIFY_REFRESH_TOKEN!);
  }

  if (data.refresh_token) await kvSet(K_REFRESH, data.refresh_token);
  // Margem de 60s para não usar um token prestes a expirar.
  await kvSet(K_ACCESS, data.access_token, now() + data.expires_in - 60);
  return data.access_token;
}

/** GET autenticado. Devolve null para 204 (nada tocando / sem conteúdo). */
export async function spotifyGet<T>(path: string): Promise<T | null> {
  const token = await accessToken();
  const res = await fetch(`${API}${path}`, { headers: { authorization: `Bearer ${token}` } });
  if (res.status === 204) return null;
  if (res.status === 401) await kvDelete(K_ACCESS); // token caiu antes da hora: renova na próxima
  if (!res.ok) throw new Error(`Spotify ${path}: HTTP ${res.status}`);
  return res.json() as Promise<T>;
}
