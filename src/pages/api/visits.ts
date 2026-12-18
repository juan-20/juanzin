/**
 * Contador de visitas (só visual) guardado no D1.
 *   GET  /api/visits  -> { count }
 *   POST /api/visits  -> soma 1 e devolve { count }
 * O navegador só faz POST uma vez por sessão (veja VisitCounter.astro).
 */
import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { isSameOrigin, json } from '../../lib/http';

export const prerender = false;

export const GET: APIRoute = async () => {
  try {
    const row = await env.DB.prepare("SELECT value FROM counters WHERE name = 'site'").first<{ value: number }>();
    return json({ count: row?.value ?? 0 });
  } catch (err) {
    console.error('visits GET', err);
    return json({ error: 'unavailable' }, { status: 503 });
  }
};

export const POST: APIRoute = async ({ request }) => {
  if (!isSameOrigin(request)) return json({ error: 'forbidden' }, { status: 403 });
  try {
    const row = await env.DB.prepare(
      "INSERT INTO counters (name, value) VALUES ('site', 1) ON CONFLICT(name) DO UPDATE SET value = value + 1 RETURNING value",
    ).first<{ value: number }>();
    return json({ count: row?.value ?? 0 });
  } catch (err) {
    console.error('visits POST', err);
    return json({ error: 'unavailable' }, { status: 503 });
  }
};
