import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Case studies: one Markdown file per project, rendered at /work/<file-name>/ */
const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    company: z.string(),
    role: z.string(),
    period: z.string(),
    sector: z.string(),
    sectorKind: z.enum(['private', 'public', 'finance', 'media']),
    stack: z.array(z.string()),
    /** Optional public product page, shown next to the company on the case study */
    product: z.object({ name: z.string(), url: z.string().url() }).optional(),
    /** One plain sentence for the commit log on the home page. Keep unverifiable numbers out of it. */
    logline: z.string(),
    /** Optional shorter name for the bullet in the career log (defaults to `title`) */
    logTitle: z.string().optional(),
    /** Branch id from src/data/site.ts → branches */
    branch: z.string(),
    /** 1 = done after a promotion; drawn on the inner line of the company's lane */
    level: z.number().optional(),
    /** Extra commits on this job's lane in the career log, newest first */
    commits: z.array(z.object({ title: z.string(), text: z.string(), level: z.number().optional() })).optional(),
    order: z.number(),
    featured: z.boolean().default(true),
  }),
});

/** Jobs, newest first by `order` */
const experience = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/experience' }),
  schema: z.object({
    company: z.string(),
    note: z.string().optional(),
    location: z.string(),
    period: z.string(),
    /** Branch id in src/data/site.ts → branches; promotions show on this lane */
    branch: z.string().optional(),
    /** Newest first. `note` on a later role becomes a promotion commit in the career log. */
    roles: z.array(z.object({ title: z.string(), period: z.coerce.string(), note: z.string().optional() })),
    highlights: z.array(z.string()),
    order: z.number(),
  }),
});

/** Open-source projects, grouped by `org` (see src/data/site.ts → orgs) */
const oss = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/oss' }),
  schema: z.object({
    name: z.string(),
    org: z.string(),
    url: z.string().url(),
    description: z.string(),
    tags: z.array(z.string()).default([]),
    badge: z.string().optional(),
    /** owner/repo: shows live GitHub star count */
    githubRepo: z.string().optional(),
    /** shown until the live count loads */
    stars: z.number().optional(),
    /** pub.dev package name: shows live like count */
    pubPackage: z.string().optional(),
    likes: z.number().optional(),
    featured: z.boolean().default(false),
    /** Set a start year to show this project in the career log on the home page */
    since: z.number().optional(),
    /** Date label in the career log, e.g. '2014 – 2021' */
    when: z.coerce.string().optional(),
    order: z.number(),
  }),
});

export const collections = { work, experience, oss };
