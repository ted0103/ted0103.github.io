# Just_Ted · Tan Ted Hang

An Astro portfolio with a hand-drawn interactive desktop, three case studies and a short biography.

## Local preview

```sh
npm ci
GITHUB_OFFLINE=1 npm run dev
```

Open the local address printed by Astro. Run `GITHUB_OFFLINE=1 npm run check` to type-check, build and verify the generated routes, assets, links, anchors and sitemap. Omit `GITHUB_OFFLINE` to request public language metadata at build time. If GitHub is unavailable the build uses `src/data/github-snapshot.json`.

## Editing the site

- Edit projects in `src/content/projects` and the featured repository list in `src/config/site.ts`. The home and work pages share `src/components/Projects.astro`. A project without custom cover artwork uses its case study image.
- Keep the original width and height on each screenshot. The case study viewer includes the lead image and images inside `.case-capture` figures.
- Education and university roles live in `src/content/profile.md`. The navigation and contact links use `src/config/site.ts`.
- The computer illustration lives in `src/components/Desk.astro`. Its expressions, project view switch and copy button are optional enhancements. Navigation, project pages, role details and email work without JavaScript.
- The intro and page effects live in `src/styles/desk-motion.css` and `src/styles/motion.css`. The layout switch, scroll reveals and click effects use `src/scripts/motion.ts`. All respect reduced motion. Browsers that support cross-document view transitions also carry each project cover into its case study.
- Homepage elements with `data-reveal` play their own entrance when they come into view. Set the timing and effect in `src/styles/home-motion.css`. Scrolling fully past an element lets the entrance play again on return.

## Assets

Everlife’s garden, mark and example memories come from [Everlife](https://github.com/ted0103/everlife). The sample memories are fictional. The three tarot illustrations come from [Celestial Archive](https://github.com/ted0103/celestial-archive). Font licenses are included in `public/fonts`.

The existing GitHub Pages workflow deploys from `main`. A local build does not publish the site.
