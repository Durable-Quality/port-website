# Port website

The one-page site for Port. Vite and React, prerendered to static HTML at build time, so the page
shows before any JavaScript runs.

```bash
bun install
bun run dev      # run locally at http://localhost:2000
bun run build    # type-check, build, prerender into dist/
bun run preview  # serve the built dist/ at http://localhost:2001
```

Uses [Bun](https://bun.sh). Vercel builds it with `vercel.json`: `bun install` and `bun run build` run
at the repository root and `dist/` is published.

## Layout

- `src/content.ts`: the links, version and every example row. Change copy and examples here.
- `src/components/`: the menu bar, hero, popover, groups, install section and footer, the waves,
  and the icons (Port's mark is Lucide's anchor).
- `src/waves.ts`: the swell maths from the app's popover header, used for every wave on the page.
- `src/hooks.ts`: the sticky menu bar and popover on scroll, and the light, system and dark themes.
- `src/styles.css`: every colour, size and font, taken from the design.

The theme is stored in `localStorage` as `port-theme` and applied to `<html data-theme>` by a small
script in `index.html` before the first paint.
