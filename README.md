# OSS WASM website

Landing page, downloads, tutorials and changelog for **OSS WASM**: self-hostable online services (server list, login,
leaderboards, saves, achievements, relay) for Unreal Engine 5.9 games packaged for the web.

Part of the project:
[Node.OSSWASMBackend](https://github.com/ohmcodes/Node.OSSWASMBackend) ·
[UE59.Plugin.OSS.WASM](https://github.com/ohmcodes/UE59.Plugin.OSS.WASM) ·
[UE59.OSSWASM_SampleBuildClientServer](https://github.com/ohmcodes/UE59.OSSWASM_SampleBuildClientServer)

## Quick start

Requires Node.js 22 or newer.

```powershell
npm install
npm run build     # content/ -> dist/ (static HTML)
npm start         # http://localhost:8080
```

| Command | What it does |
|---|---|
| `npm run sync` | Copy guides, changelogs and versions from the project repos (set `PROJECTS_ROOT` in `.env`) |
| `npm run build` | Build the site into `dist/` |
| `npm run links` | Check every internal link in `dist/` |
| `npm start` | Serve `dist/` (optional; any static host works) |
| `npm run dev` | Build, then serve |
| `npm test` | Build smoke test, link check, content rules |

## Hosting

- **Any static host** (GitHub Pages, Cloudflare Pages, nginx): upload `dist/`. For a project page on GitHub Pages set
  `SITE_BASE=/Node.OSSWasmWebsite` before building. A workflow is in `deploy/github-pages.yml`.
- **Docker**: `docker compose up --build` serves on port 8080. Works on Portainer and TrueNAS SCALE.

## Editing

All text is in `content/`. See [docs/USER_GUIDE.md](docs/USER_GUIDE.md) to edit and [CONTRIBUTING.md](CONTRIBUTING.md) to
contribute. Design and decisions are in [docs/DEV_GUIDE.md](docs/DEV_GUIDE.md). Copy `.env.example` to `.env` first.

## License

MIT
