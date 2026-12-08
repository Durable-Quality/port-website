# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this project
adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.2] - 2026-12-08

### Changed
- Browser tab title and link-preview title now read just "Port".

## [0.1.1] - 2026-12-08

### Changed
- README layout section is now a file tree with a note beside each file.
- README intro is shorter and names Vite, React and Vercel.

## [0.1.0] - 2026-12-08

### Added
- One-page site for Port with a menu bar, hero, popover preview, example groups, install section and footer.
- Animated waves drawn with the same swell maths as the app's popover header.
- Light, system and dark themes, remembered between visits and applied before the first paint.
- Static HTML prerendered at build time, so the page shows before any JavaScript runs.
- Bun scripts to run the site locally on port 2000 and preview the production build on port 2001.
- Vercel configuration that builds with Bun and publishes `dist/`.
