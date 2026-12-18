/** Resposta JSON com cache de borda opcional. */
export function json(data: unknown, init: { status?: number; maxAge?: number } = {}) {
  const { status = 200, maxAge = 0 } = init;
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': maxAge > 0 ? `public, max-age=${maxAge}, s-maxage=${maxAge}` : 'no-store',
    },
  });
}

/** Só aceita escrita vinda do próprio site (evita incremento por outros domínios). */
export function isSameOrigin(request: Request) {
  const origin = request.headers.get('origin');
  return origin !== null && origin === new URL(request.url).origin;
}
