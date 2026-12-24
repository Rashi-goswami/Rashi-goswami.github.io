import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const entrySchema = z.object({
  title: z.string(),
  description: z.string(),
  published: z.coerce.date(),
  updated: z.coerce.date().optional(),
  category: z.string().optional(),
  tags: z.array(z.string()).default([]),
  featured: z.boolean().default(false)
});

const writeups = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./content/writeups" }),
  schema: entrySchema
});
const notes = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./content/notes" }),
  schema: entrySchema
});
const sidequests = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./content/sidequests" }),
  schema: entrySchema
});
const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./content/projects" }),
  schema: entrySchema.extend({
    repo: z.string().url().optional(),
    demo: z.string().url().optional(),
    status: z.string().default("In progress"),
    stack: z.array(z.string()).default([])
  })
});

export const collections = { writeups, notes, sidequests, projects };
