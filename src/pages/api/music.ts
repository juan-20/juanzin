/**
 * Música mais ouvida do Juan no Spotify nas últimas ~4 semanas.
 *
 *   GET /api/music -> { track: { name, artist, url, image } | null }
 *
 * Usa o "top" do próprio Spotify (time_range=short_term), o período mais curto
 * que a API oferece. Ele muda devagar, então o cache na borda é de 1h.
 */
import type { APIRoute } from 'astro';
import { json } from '../../lib/http';
import { spotifyConfigured, spotifyGet } from '../../lib/spotify';

export const prerender = false;

const MAX_AGE = 3600;

interface SpotifyTrack {
  name: string;
  external_urls: { spotify: string };
  artists: { name: string }[];
  album: { images: { url: string; width: number | null }[] };
}

function toTrack(t: SpotifyTrack) {
  // As capas vêm da maior para a menor; o widget mostra 64px, então 300px basta para telas 2x.
  const images = t.album.images;
  const image = images.find((i) => (i.width ?? 0) <= 300 && (i.width ?? 0) >= 64)?.url ?? images[0]?.url ?? null;
  return {
    name: t.name,
    artist: t.artists.map((a) => a.name).join(', '),
    url: t.external_urls.spotify,
    image,
  };
}

export const GET: APIRoute = async ({ request }) => {
  if (!spotifyConfigured()) return json({ error: 'not configured' }, { status: 503 });

  const cache = (caches as unknown as { default: Cache }).default;
  const cacheKey = new Request(new URL('/api/music?range=short_term', request.url));
  const cached = await cache.match(cacheKey);
  if (cached) return cached;

  try {
    const top = await spotifyGet<{ items: SpotifyTrack[] }>('/me/top/tracks?time_range=short_term&limit=1');
    const first = top?.items[0];
    const response = json({ track: first ? toTrack(first) : null }, { maxAge: MAX_AGE });
    await cache.put(cacheKey, response.clone());
    return response;
  } catch (err) {
    console.error('music', err);
    return json({ error: 'unavailable' }, { status: 502 });
  }
};
