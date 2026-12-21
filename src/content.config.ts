import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const actividades = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/actividades",
  }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    date: z.coerce.date().optional(),
    updated: z.coerce.date().optional(),
    summary: z.string(),
    session: z.union([z.string(), z.number()]).optional(),
    type: z.string().default("Actividad de laboratorio"),
    tags: z.array(z.string()).default([]),
    cover: z.string().optional(),
    draft: z.boolean().default(false),
    objective: z.string(),
    reflection: z.object({
      learned: z.string(),
      challenge: z.string(),
      contribution: z.string(),
    }),
    tools: z.array(z.string()).default([]),
    sources: z
      .array(
        z.object({
          title: z.string(),
          url: z.string().url().optional(),
        }),
      )
      .default([]),
    evidence: z
      .array(
        z.object({
          label: z.string(),
          description: z.string().optional(),
          url: z.string().optional(),
        }),
      )
      .default([]),
    download: z
      .object({
        label: z.string(),
        url: z.string(),
      })
      .optional(),
  }),
});

export const collections = { actividades };
