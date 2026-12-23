import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { projectCategories, projectFormats, achievementCategories } from './data/categories';

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
  schema: ({ image: contentImage }) => z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    category: z.enum(projectCategories),
    format: z.enum(projectFormats),
    subjects: z.array(z.string()).default([]),
    status: z.enum(['Ongoing', 'Completed']).optional(),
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

export const collections = { projects, achievements };
