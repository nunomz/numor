# numor

The numor.gs website and brand kit.

- `brand/`: logos, icons and favicons.
- `site/`: the website, an [Astro](https://astro.build) static site. Every push to `main` that touches `site/` builds it and deploys it to GitHub Pages (`.github/workflows/pages.yml`).

## Run the site locally

```bash
cd site
npm install
npm run dev        # http://localhost:4321, reloads on save
npm run build      # production build into site/dist/
npm run preview    # serve the production build
```

The numor.gs intro plays on the first home-page visit of a browser tab. Open a new tab to see it again.

## Where things live

| URL | Source |
| --- | --- |
| `/` | `site/src/pages/index.astro` (single-screen layout: large studio wordmark, content buttons, and a horizontal game slider at the bottom) |
| `/<game>/` | `site/src/content/games/<game>.md`: front matter for data, body for the About text |
| `/<game>/support/` | generated from the same file's `faq` (store "Support URL") |
| `/<game>/privacy/` | `site/src/content/game-privacy/<game>.md` (store "Privacy policy URL") |
| `/about/`, `/support/`, `/privacy/` | `site/src/pages/*.md` |
| Contact email, studio tagline | `site/src/site.ts` |

Pages with `draft: true` in their front matter show a "Draft" notice until it is removed.

## Layout preference (soft rule)

Aim for every page to fit in a single viewport, without scrolling the page. Prefer buttons that reveal content in the existing layout or tabs over adding sections below the fold. Content can scroll inside a tile or panel. Keep text readable and content accessible; page scrolling is an acceptable exception for small screens, enlarged text, or long documents when a single-screen layout would compromise usability.

Home, About, Help, and Privacy share the same large studio wordmark and navigation. A Home icon is the first button below the wordmark, followed by About, Get help, and Privacy; Home returns to the games. The tagline belongs to the home page content and disappears on other pages. Content pages add a `numor.gs / About` style breadcrumb using the original Numor Display typeface at the wordmark's visual size. On narrow screens, the breadcrumb wraps beneath the wordmark; Home reserves no empty title row, and the buttons move smoothly when the title appears or disappears. Astro's client router fades between the plain content below without reloading the page. Long documents scroll below the header; the wordmark and buttons slide up to reclaim the top spacing while reading and return when scrolled back to the top. The home slider stays at the bottom and supports swiping, horizontal scrolling, and arrow keys without navigation buttons. The intro reveals the page in stages after the animated logo lands in the header. There is no top-right navigation, and the footer copyright sits at the bottom right. Game pages retain their compact headers. The display webfont and its licence live in `site/public/assets/fonts/`.

Game pages keep a Home icon followed by About, Screenshots, FAQ, Get help, and Privacy policy buttons below the store badges. These smoothly replace the hero artwork with content directly in the right side of the existing tile; Home returns to the artwork. About shows the full text and facts; FAQ uses expandable questions. Long content scrolls inside the tile. Only individual screenshots use pagination.

## Add a game

1. Put its images in `site/public/assets/games/<game>/`: `hero.webp` (square, transparent), `icon.webp`, `screens/*.webp`, and its font if it has one.
2. Copy `site/src/content/games/frosted-cake-sort.md` to `<game>.md` and fill it in. The file name becomes the URL, and `order` sets its position (the lowest number appears first in the home slider).
3. Add `site/src/content/game-privacy/<game>.md`.
4. Optional: give it a custom title treatment in `site/src/components/wordmarks/` and register it in `wordmarks/index.ts`. Otherwise its name is set in its font.

The home slider and game listing in the full footer pick the new game up automatically.
