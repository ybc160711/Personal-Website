import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { projectCategories, projectFormats, achievementCategories, projectStatuses, blogCategories } from './data/categories';

const datedUpdate = z.object({
  date: z.coerce.date(),
  title: z.string().min(1),
  summary: z.string().min(1),
});

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
  schema: ({ image: contentImage }) => z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    category: z.enum(projectCategories),
    format: z.enum(projectFormats),
    subjects: z.array(z.string()).default([]),
    status: z.enum(projectStatuses).optional(),
    period: z.string().optional(),
    updated: z.coerce.date().optional(),
    objective: z.string().optional(),
    tools: z.array(z.string()).default([]),
    nextSteps: z.array(z.string()).default([]),
    updates: z.array(datedUpdate).default([]),
    team: z.object({
      objective: z.string().optional(),
      sharedWork: z.string().optional(),
      contributions: z.array(z.string()).default([]),
      outcome: z.string().optional(),
    }).optional(),
    repository: z.object({ name: z.string().min(1), language: z.string().optional(), description: z.string().optional(), url: z.url() }).optional(),
    materials: z.array(z.object({ title: z.string().min(1), href: z.string().min(1) })).default([]),
    draft: z.boolean().default(false),
    cover: contentImage().optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    github: z.url().optional(),
    featured: z.boolean().default(false),
    order: z.number().int().default(0),
  }).refine((entry) => (!entry.image && !entry.cover) || Boolean(entry.imageAlt?.trim()), {
    message: 'Provide imageAlt when an image is supplied.',
  }),
});

const achievements = defineCollection({
  loader: glob({ base: './src/content/achievements', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string().min(1),
    period: z.string().min(1),
    description: z.string().min(1),
    category: z.enum(achievementCategories),
    link: z.url().optional(),
    featured: z.boolean().default(false),
    order: z.number().int().default(0),
  }),
});

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string().min(1), description: z.string().min(1),
    category: z.enum(blogCategories), published: z.coerce.date(),
    updated: z.coerce.date().optional(), draft: z.boolean().default(true),
    featured: z.boolean().default(false),
  }),
});

const notes = defineCollection({
  loader: glob({ base: './src/content/notes', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string().min(1), date: z.coerce.date(),
    description: z.string().min(1), draft: z.boolean().default(true),
  }),
});

export const collections = { projects, achievements, blog, notes };
