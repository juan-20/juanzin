import { getCollection, type CollectionEntry } from 'astro:content';
import { otherLang } from '../i18n/ui';
import type { Lang } from '../site.config';

export type Post = CollectionEntry<'blog'>;

export interface ListedPost {
  post: Post;
  lang: Lang;
  slug: string;
  url: string;
  /** true quando o post só existe na outra língua */
  foreign: boolean;
}

export const postLang = (post: Post) => post.id.split('/')[0] as Lang;
export const postSlug = (post: Post) => post.id.split('/').slice(1).join('/');
export const postUrl = (post: Post) => `/${postLang(post)}/blog/${postSlug(post)}/`;

const byDateDesc = (a: Post, b: Post) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf();

/** Todos os posts publicados (rascunhos aparecem só no `astro dev`). */
export async function getAllPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort(byDateDesc);
}

export async function getPostsIn(lang: Lang): Promise<Post[]> {
  return (await getAllPosts()).filter((p) => postLang(p) === lang);
}

/**
 * Listagem de uma língua: os posts dela + os posts da outra língua que
 * não têm tradução (marcados como `foreign`).
 */
export async function getListing(lang: Lang): Promise<ListedPost[]> {
  const all = await getAllPosts();
  const own = all.filter((p) => postLang(p) === lang);
  const ownKeys = new Set(own.map((p) => p.data.translationKey));
  const foreign = all.filter(
    (p) => postLang(p) === otherLang(lang) && !ownKeys.has(p.data.translationKey),
  );
  return [...own, ...foreign].sort(byDateDesc).map((post) => ({
    post,
    lang: postLang(post),
    slug: postSlug(post),
    url: postUrl(post),
    foreign: postLang(post) !== lang,
  }));
}

export async function findTranslation(post: Post): Promise<Post | undefined> {
  const target = otherLang(postLang(post));
  return (await getAllPosts()).find(
    (p) => postLang(p) === target && p.data.translationKey === post.data.translationKey,
  );
}

export function readingTime(body = '') {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export function tagSlug(tag: string) {
  return tag
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/** Tags com contagem, a partir da listagem da língua. */
export function countTags(listing: ListedPost[]) {
  const counts = new Map<string, number>();
  for (const { post } of listing) {
    for (const tag of post.data.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

/** Arquivo por ano → mês, estilo Blogger. */
export function archive(listing: ListedPost[]) {
  const years = new Map<number, Map<number, ListedPost[]>>();
  for (const item of listing) {
    const d = item.post.data.pubDate;
    const y = d.getUTCFullYear();
    const m = d.getUTCMonth();
    if (!years.has(y)) years.set(y, new Map());
    const months = years.get(y)!;
    if (!months.has(m)) months.set(m, []);
    months.get(m)!.push(item);
  }
  return years;
}
