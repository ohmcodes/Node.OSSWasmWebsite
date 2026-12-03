# Editing the site (no coding needed)

1. Install Node.js 22 or newer, then in this folder run `npm install` once and copy `.env.example` to `.env`.
2. Edit files in `content/` (see below).
3. Run `npm run build` then `npm start` and open http://localhost:8080 to look at the result.
4. Run `npm test` before you commit.

## What to edit

| I want to... | File |
|---|---|
| Change the main headline, intro text or the four numbers on the home page | `content/site.json` |
| Add a feature | `content/features.json`: copy an entry, give it a unique `id`, a `title`, a `summary`, a `status` (`verified`, `built` or `planned`) and optionally `tutorial` (the guide to link) and `"highlight": true` to show it on the home page |
| Add a screenshot or video | put the file in `assets/img/` or `assets/video/`, then add an entry to `content/media.json` with the feature `id`, `type` (`image`, `video` or `embed`), `src`, `alt` and `caption` |
| Mark something released | `content/downloads.json`: set `"released": true` and put the release link first in `links` |
| Update tutorials, changelogs, versions | run `npm run sync` (see below) |
| Record what changed on the website | add a section at the top of `CHANGELOG.md` |

## After a feature is added to the project

1. Add the feature to the project's own docs and changelog.
2. `npm run sync`
3. Add or update its card in `content/features.json` and a line in `FEATURES.md`.
4. Add a screenshot or video in `content/media.json`.
5. Add a line to `CHANGELOG.md`.
6. `npm run build`, look at it, `npm test`.

## Choosing the look
Visitors choose light or dark with the sun/moon button (it follows their system until they click it) and an accent
colour from the Accent dropdown. To change the colours themselves edit the tokens at the top of `public/css/site.css`.

## Publishing
See `deploy/README.md`.
