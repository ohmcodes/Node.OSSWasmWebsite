All notable changes to this website. Format: newest first. The backend, plugin and sample changelogs are pulled in by `npm run sync`.

## 0.1.1 - 2026-12-03

- Donate links (Buy Me a Coffee, PayPal, Patreon) as icon buttons in the header and the footer. Edit them in `content/site.json` (`donate`).

## 0.1.0 - 2026-12-03

- First version of the site: home, features, downloads, tutorials, changelog and contribute pages.
- Light and dark mode with a header toggle, plus an accent colour dropdown (cyan, violet, green, amber, rose). Choices are remembered.
- Static build (`npm run build`) into `dist/`, with an optional dependency-free server (`npm start`) and a Docker image.
- `npm run sync` copies guides, changelogs and versions from the project repos.
- CONTRIBUTING.md, developer and editing guides, hand-off notes.
- Tests for the build, internal links and content rules.
