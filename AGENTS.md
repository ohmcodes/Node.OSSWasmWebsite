# Project instructions (for any developer or assistant)

Website for **OSS WASM**: landing page, downloads, tutorials, features and changelog for the self-hostable online
services project (backend, UE 5.9 plugin, sample client/server). Repo: `ohmcodes/Node.OSSWasmWebsite`.
Plan, context and status: `docs/HANDOFF.md`. Design reasoning: `docs/DEV_GUIDE.md`.

## Commands
| Command | Purpose |
|---|---|
| `npm install` | install (only dependency: `marked`) |
| `npm run sync` | pull guides/changelogs/versions from the project repos (`PROJECTS_ROOT` in `.env`) |
| `npm run build` | `content/` -> `dist/` |
| `npm run links` | check internal links in `dist/` |
| `npm start` / `npm run dev` | serve `dist/` on :8080 (dev builds first) |
| `npm test` | build smoke, links, content and trace rules |

## Layout
`content/` (all text and data) · `assets/` (images, video) · `public/` (css, js, favicon, copied as is) ·
`screens/` (page templates) · `libs/` (helpers) · `functions/` (build, sync, link check) · `routes/` (page list) ·
`src/server.js` (optional static server) · `deploy/` · `docs/` · `test/`.

## Rules
- **Node app preferences:** modular folders (no giant server file), `.env.example`, `Dockerfile`, `docker-compose.yaml`.
  Keep `README.md`, `CHANGELOG.md`, `FEATURES.md`, `CONTRIBUTING.md` and `docs/` current with every change.
- **Stay in sync with the project:** when a feature/update/changelog entry lands in any project repo, run
  `npm run sync`, update `content/features.json`, `FEATURES.md`, `CHANGELOG.md`, add screenshots/video, rebuild.
- **Honest status:** feature status is `verified` only when it was run end to end; otherwise `built` or `planned`.
- **Design:** futuristic, elegant, simple. Colours only through the CSS tokens at the top of `public/css/site.css`
  (dark default, light mode, 5 accents). No external fonts, scripts, trackers or CDNs. Check light and dark and two accents.
- **Keep it dependency-light.** Ask before adding a package.
- **No tool or vendor traces.** No assistant/vendor names, no generated-by notes and no co-author trailers for tools in
  files, comments, docs, commits or generated HTML. `test/no-traces.test.js` enforces it. Do not add local tool
  folders or config files to git (they are in `.gitignore`).
- **Final checks belong to the maintainer.** Do not run an extra review pass, an end-of-task "final check" or
  exploratory testing with a stronger model unless the maintainer asks for it that time. Run `npm test` and
  `npm run build` after changes and report results plainly, including what was not verified.
- Do not touch the other project repos (UE plugin, sample, backend) from here; only read them for `sync`.

## Git
- Author `ohmcodes <ohmcodes@gmail.com>`; trailer `Co-authored-by: Mark-Oasan <markoasan@gmail.com>`; no other co-authors.
- Commit or push only when the maintainer asks. GitHub auth: set `GCM_INTERACTIVE=never` in unattended runs so a push fails fast instead of waiting on a dialog.

## Work split (when delegating)
Cheapest model: scanning/searching files, copying files, git, merge conflicts, docs research. Mid model: writing code
and running tests. Strongest model: only for a hard bug that the mid model could not fix in 3 tries, or when the
maintainer asks for a review.
