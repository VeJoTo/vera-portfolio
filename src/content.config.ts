import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const work = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      role: z.string(),
      year: z.number(),
      summary: z.string(),
      tags: z.array(z.string()).default([]),
      cover: image(),
      featured: z.boolean().default(false),
      order: z.number().default(0),
      liveEmbed: z.string().url().optional(),
    }),
});

export const collections = { work };
