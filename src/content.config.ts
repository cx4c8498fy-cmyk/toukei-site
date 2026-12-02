import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { examSubjects, levels, sections, topics, type Section } from './lib/site';

const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const base = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  publishedDate: z.iso.date(),
  updatedDate: z.iso.date().optional(),
  featured: z.boolean().default(false),
  draft: z.boolean().default(false),
  tags: z.array(z.string().trim().min(1)).default([]).transform((tags) => [...new Set(tags)]),
  pdf: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*\.pdf$/).optional(),
  related: z.array(z.object({ section: z.enum(sections), id: slug })).default([]),
});

function articleCollection<T extends z.ZodType>(section: Section, schema: T) {
  return defineCollection({
    loader: glob({
      base: `./src/content/${section}`,
      pattern: '*.{md,mdx}',
      generateId: ({ entry }) => slug.parse(entry.replace(/\.(md|mdx)$/, '')),
    }),
    schema,
  });
}

export const collections = {
  quiz: defineCollection({
    loader: glob({ base: './src/content/quiz', pattern: '*.md' }),
    schema: z.object({
      title: z.string().min(1),
      description: z.string().min(1),
      order: z.number().int().positive(),
    }),
  }),
  theory: articleCollection('theory', base.extend({ topic: z.enum(topics) })),
  exercises: articleCollection('exercises', base.extend({ topic: z.enum(topics), level: z.enum(levels) })),
  'past-exams': articleCollection('past-exams', base.extend({
    year: z.number().int().min(2011).max(9999),
    subject: z.enum(examSubjects),
    level: z.enum(levels),
    question: z.number().int().positive().optional(),
    topic: z.enum(topics).optional(),
  })),
};
