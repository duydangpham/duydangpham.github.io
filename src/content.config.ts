import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const publications = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/publications' }),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()),
    journal: z.string(),
    year: z.number(),
    doi: z.string().optional(),
    url: z.string().url().optional(),
    pdf: z.string().optional(),
    abstract: z.string().optional(),
    tags: z.array(z.string()).default([]),
    citationKey: z.string().optional(),
    thumbnail: z.string().optional(),
    award: z.string().optional(),
    source: z.string().optional(),
  }),
});

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.date(),
    updatedDate: z.date().optional(),
    description: z.string(),
    excerpt: z.string().optional(),
    tags: z.array(z.string()),
    cardTags: z.array(z.string()).optional(),
    routeSlug: z.string().optional(),
    draft: z.boolean().default(false),
    ogImage: z.string().optional(),
    imageAlt: z.string().optional(),
    seoTitle: z.string().optional(),
    lang: z.enum(['en', 'vi']).default('vi'),
    listed: z.boolean().default(true),
    changeManagementOrder: z.number().int().positive().optional(),
  }),
});

const ona = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/ona' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    level: z.enum(['network', 'subgroup', 'node']),
    order: z.number().int().positive(),
    published: z.date(),
    image: z.string().startsWith('/images/ona-series/'),
  }),
});

export const collections = {
  publications,
  posts,
  ona,
};
