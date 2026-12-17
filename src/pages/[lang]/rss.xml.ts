import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { useT } from '../../i18n/ui';
import { getPostsIn, postUrl } from '../../lib/blog';
import { LOCALES, SITE, type Lang } from '../../site.config';

export function getStaticPaths() {
  return LOCALES.map((lang) => ({ params: { lang } }));
}

export async function GET(context: APIContext) {
  const lang = context.params.lang as Lang;
  const t = useT(lang);
  const posts = await getPostsIn(lang);

  return rss({
    title: `${SITE.handle} :: ${SITE.name}`,
    description: t('site.description'),
    site: context.site!,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: postUrl(post),
      categories: post.data.tags,
    })),
    customData: `<language>${lang === 'pt' ? 'pt-br' : 'en-us'}</language>`,
  });
}
