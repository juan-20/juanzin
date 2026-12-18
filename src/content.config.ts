import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const localized = z.object({ pt: z.string(), en: z.string() });

/** Posts: src/content/blog/{pt,en}/<slug>.md → id "pt/<slug>" */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    translationKey: z.string(),
    draft: z.boolean().default(false),
    formato: z.enum(['blog-longo', 'linkedin-longo']).default('blog-longo'),
    linkedinUrl: z.url().optional(),
  }),
});

/** Páginas em Markdown: src/content/pages/<pagina>/{pt,en}.md → id "now/pt" */
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    updatedDate: z.coerce.date().optional(),
    /** Só na /now: linhas "rótulo: texto" com ícone */
    items: z
      .array(z.object({ icon: z.string(), label: z.string(), text: z.string(), url: z.string().optional() }))
      .default([]),
  }),
});

const projects = defineCollection({
  loader: file('src/data/projects.yaml'),
  schema: z.object({
    repo: z.string(),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    title: localized,
    description: localized,
    tags: z.array(z.string()).default([]),
    demo: z.url().optional(),
    /** Screenshot em public/, ex.: /projects/rpg-financial.png (proporção 2:1) */
    image: z.string().optional(),
  }),
});

const links = defineCollection({
  loader: file('src/data/links.yaml'),
  schema: z.object({
    name: z.string(),
    url: z.url(),
    image: z.string(),
    kind: z.enum(['amigo', 'site', 'webring']).default('site'),
  }),
});

export const collections = { blog, pages, projects, links };
