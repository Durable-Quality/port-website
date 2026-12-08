# Port website

The one-page site for Port.  
Built with Vite and React & Deployed via Vercel

```bash
bun install
bun run dev      # run locally at http://localhost:2000
bun run build    # type-check, build, prerender into dist/
bun run preview  # serve the built dist/ at http://localhost:2001
```

## Layout

```
port-website/
├── index.html              # page shell, applies the stored theme before first paint
├── public/
│   └── favicon.svg
├── scripts/
│   └── prerender.mjs       # renders the page to static HTML in dist/ after vite build
├── src/
│   ├── main.tsx            # browser entry
│   ├── entry-server.tsx    # render entry used by the prerender
│   ├── App.tsx             # puts the sections together
│   ├── content.ts          # links, version and every example row: change copy here
│   ├── hooks.ts            # sticky menu bar and popover on scroll, light/system/dark themes
│   ├── waves.ts            # swell maths from the app's popover header, used for every wave
│   ├── styles.css          # every colour, size and font, taken from the design
│   └── components/
│       ├── MenuBar.tsx
│       ├── Hero.tsx
│       ├── Popover.tsx
│       ├── Groups.tsx
│       ├── Install.tsx     # install section and footer
│       ├── Waves.tsx
│       └── Icons.tsx       # Port's mark is Lucide's anchor
├── vercel.json             # Vercel install, build and output settings
└── vite.config.ts
```
