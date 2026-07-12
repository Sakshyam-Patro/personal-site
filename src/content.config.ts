import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// A "content collection" is a folder of files (here, Markdown blog posts)
// that Astro treats as structured, type-checked data. The schema below is the
// contract every post's frontmatter must satisfy — if you typo `pubDate`,
// the build fails loudly instead of shipping a broken page.
const blog = defineCollection({
  // The glob loader pulls every .md file under src/content/blog.
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    // Set `draft: true` in a post's frontmatter to hide it from the live site.
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
