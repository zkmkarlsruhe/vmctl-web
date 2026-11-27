import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const labNotes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/lab-notes' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).optional(),
    summary: z.string(),
  }),
});

export const collections = { 'lab-notes': labNotes };
