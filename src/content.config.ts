import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One markdown file in src/content/projects/ = one project on the home page + one case study page.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      category: z.string(),
      summary: z.string(),
      tech: z.array(z.string()),
      order: z.number(), // lower shows first
      status: z.enum(['live', 'in-progress', 'planned']).default('live'), // only live projects get a case study page
      repo: z.url().optional(),
      demo: z.url().optional(),
      cover: image().optional(), // path relative to the markdown file, e.g. ../../assets/pivision.png
    }),
});

export const collections = { projects };
