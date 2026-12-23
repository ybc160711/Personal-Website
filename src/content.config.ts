import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { projectCategories, achievementCategories } from './data/categories';

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
  schema: ({ image: contentImage }) => z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    category: z.enum(projectCategories),
    cover: contentImage().optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    github: z.url().optional(),
    featured: z.boolean().default(false),
    example: z.boolean().default(false),
    order: z.number().int().default(0),
  }).refine((entry) => (!entry.image && !entry.cover) || Boolean(entry.imageAlt?.trim()), {
    message: 'Provide imageAlt when an image is supplied.',
  }),
});

const achievements = defineCollection({
  loader: glob({ base: './src/content/achievements', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string().min(1),
    date: z.coerce.date().optional(),
    datePrecision: z.enum(['day', 'year']).default('day'),
    description: z.string().min(1),
    category: z.enum(achievementCategories),
    link: z.url().optional(),
    example: z.boolean().default(false),
    featured: z.boolean().default(false),
  }).refine((entry) => entry.example || entry.date !== undefined, {
    message: 'A date is required for a real achievement.',
  }),
});

export const collections = { projects, achievements };
