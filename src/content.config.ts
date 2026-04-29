import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const postLoader = glob({ pattern: "**/[!_]*.md", base: "./src/data/blog" });

const postSchema = ({ image }) => (z.object({
    title: z.string(),
    author: z.string(),
    created: z.union([z.string(), z.date()]),
    slug: z.string().optional(),
    coverImage: image().optional(),
    coverAlt: z.string().optional(),
    coverCaption: z.string().optional(),
    'featured_image': z.string().optional(),
    tags: z.array(z.string()).optional(),
    description: z.string().optional(),
  }));

const posts = defineCollection({ loader: postLoader, schema: postSchema });

export type Post = z.infer<typeof postSchema>;
export const collections = { posts };
