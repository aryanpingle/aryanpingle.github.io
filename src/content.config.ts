import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const frontpage = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/frontpage" }),
  schema: ({ image }) =>
    z.object({
      title: z.string().optional(),
      byline: z.string().optional(),
      image: image().optional(),
      imageAlt: z.string().optional(),
      link: z.string().optional(),
      linkText: z.string().optional(),
      carousel: z
        .array(
          z.object({
            image: image(),
            imageAlt: z.string(),
            // Evens out how dark each poster prints
            exposure: z.number(),
            text: z.string(),
          }),
        )
        .optional(),
    }),
});

const blogs = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/blogs" }),
  schema: z.object({
    title: z.string().optional(),
    date: z.coerce.string().optional(),
    description: z.string().optional(),
  }),
});

export const collections = { frontpage, blogs };
