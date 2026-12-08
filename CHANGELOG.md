# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this project
adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.2.0] - 2026-12-09

### Changed
- The popover in the hero stays open while the page scrolls instead of tucking back into the menu bar.
- Port's menu bar item is now as tall as the theme switch, and is hidden on phones.
- The install section leads with the Homebrew command and offers the download below it as the fallback.
- The groups intro now reads "Port recognizes 70 frameworks, 35 services and six container engines."

### Removed
- How it works, Install and Releases links from the menu bar.
- The `brew upgrade` line and the signing and system requirements note from the install section.
- Releases, GitHub and Made by links from the footer, which now links only to the latest release.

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
