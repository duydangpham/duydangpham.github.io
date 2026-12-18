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

const postSchema = z.object({
    title: z.string(),
    date: z.date(),
    updatedDate: z.date().optional(),
    description: z.string(),
    excerpt: z.string().optional(),
    tags: z.array(z.string()),
    routeSlug: z.string().optional(),
    draft: z.boolean().default(false),
    ogImage: z.string().optional(),
    imageAlt: z.string().optional(),
    seoTitle: z.string().optional(),
    lang: z.enum(['en', 'vi']).default('vi'),
    listed: z.boolean().default(true),
    changeManagementOrder: z.number().int().positive().optional(),
  });

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: postSchema,
});

// Bản tiếng Anh của bài Góc nhìn (đường dẫn /en/insights/...).
const postsEn = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/en/posts' }),
  schema: postSchema,
});

const onaSchema = z.object({
    title: z.string(),
    description: z.string(),
    level: z.enum(['network', 'subgroup', 'node']),
    order: z.number().int().positive(),
    published: z.date(),
    image: z.string().regex(/^\/images\/(en\/)?ona-series\//),
  });

const ona = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/ona' }),
  schema: onaSchema,
});

// Bản tiếng Anh của series khái niệm ONA (đường dẫn /en/concepts/ona/...).
const onaEn = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/en/ona' }),
  schema: onaSchema,
});

export const collections = {
  publications,
  posts,
  postsEn,
  ona,
  onaEn,
};
