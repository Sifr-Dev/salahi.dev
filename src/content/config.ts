import { defineCollection, z } from 'astro:content';

const systems = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string().min(1),
    slugId: z.enum(['sifr-engine', 'phantom', 'argos', 'axion', 'cairn']),
    subtitle: z.string().min(1),
    category: z.string().min(1),
    order: z.number().int().positive(),
    updated: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    summary: z.string().min(1),
    readingTime: z.string().min(1),
  }),
});

const writing = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    tag: z.string().min(1),
    readingTime: z.string().min(1),
    featured: z.boolean().default(true),
  }),
});

export const collections = { systems, writing };
