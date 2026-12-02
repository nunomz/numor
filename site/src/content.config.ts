import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * One Markdown file per game in src/content/games/<slug>.md.
 * The file name is the URL: numor.gs/<slug>/. Front matter holds the data,
 * the body is the game's "About" text.
 */
const games = defineCollection({
  loader: glob({ base: './src/content/games', pattern: '*.md' }),
  schema: z.object({
    name: z.string(),
    tagline: z.string(),
    description: z.string(),             // meta description / share text
    order: z.number(),                   // lower = listed first
    status: z.enum(['coming-soon', 'out-now']),
    draft: z.boolean().default(false),   // shows a "draft" notice on the game's pages
    theme: z.object({
      gradient: z.array(z.string()).min(2),  // hero tile background, top to bottom
      ink: z.string(),                       // text colour on the tile
      accent: z.string(),                    // buttons and links
      surface: z.string(),                   // background of the About/FAQ tiles
      font: z.object({ family: z.string(), src: z.string() }).optional(),
    }),
    hero: z.object({ image: z.string(), alt: z.string(), bob: z.boolean().default(true) }),
    icon: z.string(),
    stores: z.object({
      appStore: z.url().nullable(),
      googlePlay: z.url().nullable(),
    }),
    facts: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
    screenshots: z.array(z.object({ src: z.string(), alt: z.string() })).default([]),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  }),
});

/** Privacy policy per game: src/content/game-privacy/<slug>.md → numor.gs/<slug>/privacy/ */
const gamePrivacy = defineCollection({
  loader: glob({ base: './src/content/game-privacy', pattern: '*.md' }),
  schema: z.object({
    updated: z.string(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { games, 'game-privacy': gamePrivacy };
