import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Local blog posts: Markdown files in src/content/blog/.
// They are shown alongside Medium posts, and on their own if the Medium feed can't be fetched.
const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    // Drafts are only built in `npm run dev`, never on the live site.
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
