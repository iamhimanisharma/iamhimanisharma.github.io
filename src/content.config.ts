import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Every file inside src/content/projects/ becomes one page on the site.
// The fields below are what you can write at the top of each file.

// A picture in the grid
const image = z.object({
  src: z.string(),
  alt: z.string().default(''),
  // wide = full row, twothirds, half, third. Fill each row so it adds up to a full row:
  // wide | twothirds + third | half + half | third + third + third
  size: z.enum(['wide', 'twothirds', 'half', 'third']).default('wide'),
  // Only needed when a row is left incomplete on purpose: starts this picture on a new row
  newRow: z.boolean().default(false),
  // Optional: custom height for this row. Leave out to use the standard proportions.
  height: z.number().optional(),
});
// A small heading between groups of pictures
const heading = z.object({ heading: z.string() });
// A short piece of text between rows of pictures
const text = z.object({ text: z.string() });

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    // Big title at the top of the page. Use \n for a line break.
    heading: z.string().optional(),
    // Name used on cards and in "More Projects"
    title: z.string(),
    // Optional line under the page title
    subtitle: z.string().optional(),
    // Where it appears on the Work page. 'gallery' pages are reached from the Work page galleries.
    category: z.enum(['branding', 'exhibition', 'gallery']),
    // Smaller number = shows earlier
    order: z.number().default(100),
    // 'wide' = full width card, 'half' = two cards side by side
    layout: z.enum(['wide', 'half']).default('wide'),
    // Short line shown next to the title on the cards
    tagline: z.string().optional(),
    // Image shown on the Work page
    cover: z.string().optional(),
    // Upright crop used on phones in the two-up cards (optional)
    coverPhone: z.string().optional(),
    // Different image for the Home page (optional)
    homeCover: z.string().optional(),
    // Big image at the top of the project page
    hero: z.string().optional(),
    // The list on the left of the project page (Spatial Design, etc.)
    services: z.array(z.string()).default([]),
    // Which two projects to suggest at the bottom (file names without .md)
    more: z.array(z.string()).optional(),
    gallery: z.array(z.union([image, heading, text])).default([]),
  }),
});

export const collections = { projects };
