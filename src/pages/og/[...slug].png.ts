/**
 * OG images geradas no build (1200x630), no estilo janela Win98.
 * Rotas: /og/pt.png, /og/en.png (padrão do site) e /og/<lang>/<slug>.png (posts).
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import type { APIContext } from 'astro';
import { ui } from '../../i18n/ui';
import { getAllPosts, postLang, postSlug } from '../../lib/blog';
import { LOCALES, SITE, type Lang } from '../../site.config';

interface OgProps {
  title: string;
  subtitle: string;
  lang: Lang;
}

export async function getStaticPaths() {
  const posts = await getAllPosts();
  return [
    ...LOCALES.map((lang) => ({
      params: { slug: lang },
      props: { title: `${SITE.name} ~${SITE.handle}`, subtitle: ui[lang]['site.tagline'], lang },
    })),
    ...posts.map((post) => ({
      params: { slug: `${postLang(post)}/${postSlug(post)}` },
      props: { title: post.data.title, subtitle: post.data.description, lang: postLang(post) },
    })),
  ];
}

const fontDir = path.resolve('node_modules/@fontsource/vt323/files');
let saveIconPromise: Promise<string> | undefined;
const loadSaveIcon = () =>
  (saveIconPromise ??= fs
    .readFile(path.resolve('node_modules/pixelarticons/svg/save.svg'), 'utf8')
    .then((svg) => `data:image/svg+xml;base64,${Buffer.from(svg.replace('currentColor', '#ffffff')).toString('base64')}`));
let fontsPromise: Promise<{ name: string; data: Buffer; weight: 400; style: 'normal' }[]> | undefined;
const loadFonts = () =>
  (fontsPromise ??= Promise.all(
    ['vt323-latin-400-normal.woff', 'vt323-latin-ext-400-normal.woff'].map(async (file) => ({
      name: 'VT323',
      data: await fs.readFile(path.join(fontDir, file)),
      weight: 400 as const,
      style: 'normal' as const,
    })),
  ));

type Node = { type: string; props: Record<string, unknown> & { children?: unknown } };
const h = (type: string, style: Record<string, unknown>, children?: unknown): Node => ({
  type,
  props: { style, children },
});

const bevelOut = {
  borderTop: '3px solid #ffffff',
  borderLeft: '3px solid #ffffff',
  borderRight: '3px solid #0a0a0a',
  borderBottom: '3px solid #0a0a0a',
};

function card({ title, subtitle, lang }: OgProps, saveIcon: string): Node {
  const short = subtitle.length > 140 ? `${subtitle.slice(0, 137)}…` : subtitle;
  return h(
    'div',
    {
      width: '1200px',
      height: '630px',
      display: 'flex',
      padding: '48px',
      backgroundColor: '#008080',
      fontFamily: 'VT323',
    },
    h(
      'div',
      { display: 'flex', flexDirection: 'column', flexGrow: 1, backgroundColor: '#c0c0c0', padding: '6px', ...bevelOut },
      [
        h(
          'div',
          {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '6px 14px',
            backgroundImage: 'linear-gradient(90deg, #000080, #1084d0)',
            color: '#ffffff',
            fontSize: '40px',
          },
          [
            h('div', { display: 'flex', alignItems: 'center', gap: '12px' }, [
              { type: 'img', props: { src: saveIcon, width: 36, height: 36, style: {} } },
              `${SITE.handle}.exe`,
            ]),
            h('div', { display: 'flex', gap: '6px' }, ['_', '□', '×'].map((c) =>
              h('div', {
                display: 'flex', width: '40px', height: '36px', alignItems: 'center', justifyContent: 'center',
                backgroundColor: '#c0c0c0', color: '#000', fontSize: '30px', ...bevelOut,
              }, c),
            )),
          ],
        ),
        h(
          'div',
          {
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            flexGrow: 1,
            margin: '14px',
            padding: '32px 44px',
            backgroundColor: '#ffffff',
            borderTop: '3px solid #808080',
            borderLeft: '3px solid #808080',
            borderRight: '3px solid #dfdfdf',
            borderBottom: '3px solid #dfdfdf',
            color: '#111111',
          },
          [
            h('div', { display: 'flex', fontSize: title.length > 60 ? '64px' : '84px', lineHeight: 1.05 }, title),
            h('div', { display: 'flex', marginTop: '24px', fontSize: '38px', color: '#4a4a4a', lineHeight: 1.2 }, short),
          ],
        ),
        h(
          'div',
          { display: 'flex', justifyContent: 'space-between', padding: '0 18px 8px', fontSize: '32px', color: '#111' },
          [
            h('div', { display: 'flex' }, `${SITE.name} · ${SITE.handle}`),
            h('div', { display: 'flex' }, lang === 'pt' ? 'PT-BR' : 'EN'),
          ],
        ),
      ],
    ),
  );
}

export async function GET({ props }: APIContext) {
  const svg = await satori(card(props as OgProps, await loadSaveIcon()) as any, {
    width: 1200,
    height: 630,
    fonts: await loadFonts(),
  });
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
  return new Response(new Uint8Array(png), {
    headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=31536000, immutable' },
  });
}
