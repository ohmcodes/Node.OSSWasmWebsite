# Deploy

| Target | How |
|---|---|
| GitHub Pages | Copy `github-pages.yml` to `.github/workflows/pages.yml`, enable Pages (source: GitHub Actions). Set `SITE_BASE` to `/<repo name>` for a project page, or empty for a custom domain. |
| Cloudflare Pages / Netlify | Build command `npm run build`, output folder `dist`. |
| Docker (Portainer, TrueNAS SCALE) | `docker compose up --build -d`. Put Nginx Proxy Manager or a Cloudflare Tunnel in front for TLS. |
| Plain nginx | Upload `dist/` and serve it as static files; set `error_page 404 /404.html;`. |

Notes:
- `SITE_URL` is only used for canonical links and `sitemap.xml`.
- The Docker image has not been built on the maintainer's Windows PC (no Docker there yet); build it once on your host and report problems.
