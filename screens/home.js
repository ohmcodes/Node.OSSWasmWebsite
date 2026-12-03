import { esc } from '../libs/html.js';
import { layout } from '../libs/layout.js';
import { featureCard } from './features.js';

const diagram = `
<svg class="diagram" viewBox="0 0 760 250" role="img" aria-label="Browser and PC clients connect through the relay and backend to dedicated servers">
  <defs><marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>
  <g class="d-box"><rect x="10" y="20" width="170" height="70" rx="12"/><text x="95" y="52">Browser client</text><text x="95" y="72" class="d-sub">Wasm / WebGPU</text></g>
  <g class="d-box"><rect x="10" y="160" width="170" height="70" rx="12"/><text x="95" y="192">PC client</text><text x="95" y="212" class="d-sub">Win64</text></g>
  <g class="d-box d-accent"><rect x="300" y="20" width="170" height="70" rx="12"/><text x="385" y="52">Backend API</text><text x="385" y="72" class="d-sub">servers, login, scores</text></g>
  <g class="d-box d-accent"><rect x="300" y="160" width="170" height="70" rx="12"/><text x="385" y="192">Relay</text><text x="385" y="212" class="d-sub">WebSocket to UDP</text></g>
  <g class="d-box"><rect x="580" y="90" width="170" height="70" rx="12"/><text x="665" y="122">Dedicated server</text><text x="665" y="142" class="d-sub">normal UE netcode</text></g>
  <g class="d-line" marker-end="url(#arr)"><path d="M180 55H298"/><path d="M180 195H298" /><path d="M470 195 C 530 195 530 140 578 130"/><path d="M95 160 V 95" class="d-dash"/><path d="M580 110 C 520 80 520 60 472 55" class="d-dash"/></g>
</svg>`;

export function home(ctx) {
  const { content, base } = ctx;
  const { site, features, downloads } = content;
  const highlights = features.filter((f) => f.highlight).slice(0, 6);
  const body = `
<section class="hero">
  <div class="wrap">
    <p class="eyebrow">${esc(site.eyebrow)}</p>
    <h1>${esc(site.heroTitle)}</h1>
    <p class="lead">${esc(site.description)}</p>
    <div class="cta">
      <a class="btn btn-primary" href="${base}/downloads/">Get started</a>
      <a class="btn" href="${base}/tutorials/">Read the tutorials</a>
      <a class="btn btn-ghost" href="${esc(site.githubOrg)}" rel="noopener">View on GitHub</a>
    </div>
    <ul class="stats" aria-label="Highlights">
      ${site.stats.map((s) => `<li><strong>${esc(s.value)}</strong><span>${esc(s.label)}</span></li>`).join('')}
    </ul>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <h2>Four parts, one workflow</h2>
    <div class="grid grid-3">
      ${downloads
        .filter((d) => d.group === 'core')
        .map(
          (d) => `<a class="card card-link" href="${base}/downloads/#${esc(d.id)}"><h3>${esc(d.name)}</h3><p>${esc(d.summary)}</p><span class="more">Details</span></a>`,
        )
        .join('')}
    </div>
  </div>
</section>

<section class="section alt">
  <div class="wrap">
    <h2>What you get</h2>
    <p class="muted section-lead">Everything runs on your own server and domain. No third-party service in the middle.</p>
    <div class="grid grid-3">${highlights.map((f) => featureCard(f, ctx, { compact: true })).join('')}</div>
    <p class="center"><a class="btn" href="${base}/features/">All features</a></p>
  </div>
</section>

<section class="section">
  <div class="wrap two">
    <div>
      <h2>Browser and PC play together</h2>
      <p>Web builds cannot open UDP sockets, so the browser talks to a small relay over WebSocket. The relay forwards the
      datagrams to an ordinary Unreal dedicated server. The backend keeps the server list, logins, tickets, leaderboards
      and saves. The built-in relay ships inside the backend, so one container does it all.</p>
      <p><a href="${base}/tutorials/architecture-and-crossplay/">Read how it fits together</a></p>
    </div>
    <div>${diagram}</div>
  </div>
</section>

<section class="section cta-band">
  <div class="wrap center">
    <h2>Ready to try it on localhost?</h2>
    <p class="muted">Backend, plugin, dedicated server and a web client, all free and open source.</p>
    <p><a class="btn btn-primary" href="${base}/downloads/">Go to downloads</a></p>
  </div>
</section>`;
  return layout({ ctx, page: 'home', title: 'Home', body });
}
