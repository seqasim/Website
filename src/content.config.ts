import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const research = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/research" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    order: z.number().default(0),
    /** Adobe Stock brain-icon name (see public/images/icons/). Legacy aliases still resolve in Icon.astro. */
    icon: z
      .enum([
        "neuron",
        "cognition",
        "mental-health",
        "alzheimer",
        "neural-network",
        "neurology",
        "intellect",
        "wise",
        "learning",
        "brain",
        "focus",
        // Legacy aliases
        "electrode",
        "grid",
        "network",
        "function",
        "sticky",
        "fade",
      ])
      .optional(),
  }),
});

const publications = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/publications" }),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()),
    journal: z.string(),
    year: z.number(),
    link: z.string().url().optional(),
    featured: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
    keyFindings: z.array(z.string()).default([]),
  }),
});

const media = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/media" }),
  schema: z.object({
    title: z.string(),
    outlet: z.string(),
    link: z.string().url(),
    year: z.number().optional(),
    order: z.number().default(0),
  }),
});

const people = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/people" }),
  schema: z.object({
    name: z.string(),
    role: z.enum(["PI", "Postdoc", "PhD Student", "Master's Student", "Undergraduate", "Staff", "Alum"]),
    photo: z.string().optional(),
    photoPosition: z.string().optional(),
    bio: z.string(),
    email: z.string().email().optional(),
    order: z.number().default(0),
    alumni: z.boolean().default(false),
  }),
});

const news = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/news" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    order: z.number().default(0),
  }),
});

const positions = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/positions" }),
  schema: z.object({
    title: z.string(),
    type: z.string(),
    description: z.string(),
    open: z.boolean().default(true),
  }),
});

const resources = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/resources" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    category: z.string(),
    order: z.number().default(0),
    /** When true, the resource is excluded from the site (index, detail page, sitemap). */
    draft: z.boolean().default(false),
    icon: z
      .enum([
        "neuron",
        "cognition",
        "mental-health",
        "alzheimer",
        "neural-network",
        "neurology",
        "intellect",
        "wise",
        "learning",
        "brain",
        "focus",
      ])
      .optional(),
  }),
});

export const collections = {
  research,
  publications,
  media,
  people,
  news,
  positions,
  resources,
};
