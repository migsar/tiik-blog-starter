import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const postLoader = glob({ pattern: "**/[!_]*.md", base: "./src/data/blog" });
const conversationLoader = glob({ pattern: "**/[!_]*.md", base: "./src/data/conversations" });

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

const conversationSchema = z.object({
  title: z.string(),
  author: z.string().default('AI Assistant'),
  created: z.union([z.string(), z.date()]).default(() => new Date().toISOString()),
  description: z.string().optional(),
  tags: z.array(z.string()).optional(),
});

const posts = defineCollection({ loader: postLoader, schema: postSchema });
const conversations = defineCollection({ loader: conversationLoader, schema: conversationSchema });

export const collections = { posts, conversations };
