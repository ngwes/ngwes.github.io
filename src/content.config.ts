import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { groupIds } from './groups';

const projects = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/projects' }),
  schema: z.object({
    name: z.string(),
    description: z.string(),
    group: z.enum(groupIds),
    order: z.number(),
    language: z.string().optional(),
    repo: z.url(),
    docs: z.url().optional(),
    /** Projects with an install command are the featured ones. */
    install: z.string().optional(),
    links: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
  }),
});

export const collections = { projects };
