import { getCollection, type CollectionEntry } from 'astro:content';

export type Game = CollectionEntry<'games'>;

/** All games, in display order. */
export async function getGames(): Promise<Game[]> {
  const games = await getCollection('games');
  return games.sort((a, b) => a.data.order - b.data.order);
}

export const gameUrl = (game: Game) => `/${game.id}/`;

/** CSS custom properties that paint any element in the game's colours. */
export function themeStyle(game: Game): string {
  const t = game.data.theme;
  const font = t.font ? `"${t.font.family}", system-ui, sans-serif` : 'var(--sans)';
  return [
    `--game-gradient: linear-gradient(180deg, ${t.gradient.join(', ')})`,
    `--game-ink: ${t.ink}`,
    `--game-link: ${t.ink}`,
    `--game-accent: ${t.accent}`,
    `--game-surface: ${t.surface}`,
    `--game-font: ${font}`,
  ].join('; ');
}

/** @font-face rules for every game that brings its own font (only downloaded when used). */
export function fontFaces(games: Game[]): string {
  return games
    .filter((g) => g.data.theme.font)
    .map((g) => {
      const f = g.data.theme.font!;
      return `@font-face { font-family: "${f.family}"; src: url("${f.src}"); font-display: swap; }`;
    })
    .join('\n');
}

export const statusLabel = { 'coming-soon': 'Coming soon', 'out-now': 'Out now' } as const;
