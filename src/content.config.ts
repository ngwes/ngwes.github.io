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
    /** The typewriter symbol on the key of a main project. */
    glyph: z.string().optional(),
    /** Projects with an area are mentioned on the home page, under that area. */
    area: z.enum(['dotnet', 'functional', 'agents']).optional(),
    repo: z.url(),
    repoLabel: z.string().default('Source'),
    docs: z.url().optional(),
    links: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
    /** Projects with a study are explained on the projects page; the others go in the list below them. */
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
