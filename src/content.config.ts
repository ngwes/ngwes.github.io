import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/projects' }),
  schema: z.object({
    name: z.string(),
    description: z.string(),
    order: z.number(),
    kind: z.string(),
    repo: z.url(),
    docs: z.url().optional(),
    links: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
    /** Projects with a case study are the selected work; the others go in the list below it. */
    study: z
      .object({
        problem: z.string(),
        decision: z.string(),
        cost: z.string(),
        /** `mark` lists the lines (from 1) that carry the decision. */
        samples: z
          .array(z.object({ label: z.string(), lang: z.string(), code: z.string(), mark: z.array(z.number()).default([]) }))
          .default([]),
        scores: z
          .object({
            label: z.string(),
            rows: z.array(z.object({ criterion: z.string(), without: z.number(), with: z.number() })),
          })
          .optional(),
      })
      .optional(),
  }),
});

export const collections = { projects };
