# Hand-off: OSS WASM website

Plan, context and status so a person or another assistant can continue without the original conversation.
Last updated: 2026-12-03.

## Purpose
Public landing page and docs hub for the OSS WASM project (self-hostable online services for UE 5.9 web games):
what it is, features with screenshots and videos, tutorials, changelog, a downloads page for the four parts
(relay/backend, plugin, sample dedicated server, sample client) and CONTRIBUTING.md. It must stay in sync with the
project whenever features or changelogs change.

## The wider project (not in this repo)
Workspace `D:\UE5 Projects\WASM_OSS` holds three separate git repos:
`Node.OSSWASMBackend` (Fastify + SQLite + WebSocket/UDP relay), `UE59.Plugin.OSS.WASM` (UE plugin `OnlineSubsystemWASM`,
guides 02-08) and `UE59.OSSWASM_SampleBuildClientServer` (Third Person sample, Wasm client + WindowsServer).
Its status file is `docs/PROGRESS.md` there. Engine: UE 5.9 Preview 2 source build. Local test ports: backend 3000,
server UDP 7777, web page 8080, relay 8889.

## Decisions made with the maintainer
- Stack: Node build script generates static HTML into `dist/`; an optional dependency-free Node server and a Docker
  image serve it ("can be both").
- Design: futuristic, elegant, simple; light/dark mode; accent colour dropdown (cyan, violet, green, amber, rose).
- All text in `content/`; guides, changelogs and versions come from the project repos via `npm run sync`.
- Neutral names for the instruction files: `AGENTS.md` and this file are committed. No tool or vendor traces anywhere in
  the public repo (enforced by `test/no-traces.test.js`); tool-specific files are excluded locally in `.git/info/exclude`.
- The maintainer does the final review and testing. Do not add review or "final check" steps with a stronger model.
- Commits: author `ohmcodes <ohmcodes@gmail.com>`, trailer `Co-authored-by: Mark-Oasan <markoasan@gmail.com>`. Nothing has been committed or pushed yet.

## Status
Done (built and checked with `npm test`, `npm run build`, and a local preview):
- [x] Build pipeline, pages (home, features, downloads, tutorials x8, changelog, contribute, 404), theme system, lightbox
- [x] Sync script (ran once against the sibling repos; 8 guides imported; changelogs generated from git history because the repos have no CHANGELOG.md)
- [x] Docs: README, CONTRIBUTING, CHANGELOG, FEATURES, DEV_GUIDE, USER_GUIDE, deploy notes, Dockerfile, compose, Pages workflow
- [x] Tests: build, theme controls, downloads, links, trace rules

Not done / not verified:
- [ ] Real screenshots and videos (two clearly marked placeholders in `content/media.json`)
- [ ] Docker image build (no Docker on the maintainer's Windows PC) and the GitHub Pages workflow were never run
- [ ] Download buttons link to the GitHub repos; no releases exist yet (cards say "Source only for now"). Add release asset URLs and flip `released`
- [ ] Domain and hosting target not chosen
- [ ] Guide images using relative paths are not copied to the site
- [ ] Final review and visual check on real devices by the maintainer

## Next steps (suggested order)
1. Maintainer reviews the site locally (`npm run build && npm start`), tries both themes and all accents.
2. Decide hosting (GitHub Pages, Cloudflare Pages or Docker on Portainer/TrueNAS) and domain; set `SITE_URL`/`SITE_BASE`.
3. Capture screenshots/videos of: server browser, main menu, leaderboard, achievements toast, a PC + browser cross-play session.
4. Cut first releases of the backend, plugin and samples; update `downloads.json`.
5. Optional: add a `CHANGELOG.md` to each project repo (the sync script prefers it over git history).
6. Later ideas: a GitHub Action in each repo that opens a PR here on release; site search; copy relative guide images.

## Commands
`npm install` · `npm run sync` · `npm run build` · `npm run links` · `npm start` · `npm test` (see README).

## File map
`content/` data and text · `screens/` page templates · `libs/` helpers (html, layout, media, content loader, projects list) ·
`functions/` build, sync, link check · `routes/pages.js` page list · `public/` css/js/favicon · `assets/` media ·
`src/server.js` static server · `deploy/` hosting notes · `test/` tests · `docs/` guides.

## Keeping in sync (the standing rule)
Feature or changelog change in any project repo -> `npm run sync` -> review diff -> update `content/features.json`,
`FEATURES.md`, media, `CHANGELOG.md` -> `npm run build` -> `npm test`.
