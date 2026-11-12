# Md Borhan Uddin — Portfolio ("Midnight Field")

A premium, interactive personal portfolio: Computer Engineering student & AI/Software developer today, with a separate **Future Vision & Innovation Lab** for the Digital Agriculture / Smart Farming direction.

**Stack:** Vite 5 · React 18 · TypeScript (strict) · Motion (`motion/react`) · Lenis smooth scroll · plain CSS design tokens · self-hosted variable fonts (Bricolage Grotesque, Inter, JetBrains Mono). No backend, no auth, no API keys.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build -> dist/
npm run preview    # serve dist/ locally
npm run build:single   # one self-contained HTML in dist-single/ (private review copy)
```

## Edit content
All text, projects, timeline, certificates and Lab items live in **`src/content/data.ts`**. Nothing is hard-coded in components.
Rules baked into the content: no invented stats or skill percentages; Korea Unlocked is a team project (frontend contribution) with "implemented" vs "planned" kept apart; Lab ideas are labelled Exploring / Planned / Research Interest; sensor values are labelled illustrative.

## Environment
`SITE_URL` (optional) fills the canonical/OG URLs in `index.html` at build time:
```bash
SITE_URL=https://your-domain.example npm run build
```
Never commit `.env` files (they are git-ignored). No secrets are used in the front end.

## Features
Loader · split-text hero reveals · mouse-parallax portrait · scroll-linked About · skills constellation · filterable projects + detail modal · scroll-filled timeline · certificate lightbox · live GitHub activity (public REST API, 1h cache, graceful rate-limit/offline states) · Lab with particle field, simulated sensor panel, roadmap tabs · dark/light theme · magnetic buttons & custom cursor (fine pointers only) · full `prefers-reduced-motion` support · keyboard/ARIA friendly dialogs and tabs.

## Honest limits
- GitHub's REST API has no contribution graph or pinned repos; the heatmap is built from public events (~last 90 days) and may show the rate-limit state (60 requests/hour per visitor IP).
- The contact form opens the visitor's email app (`mailto:`). It does not claim to "send". A real form needs an approved email service.
- Project art is original SVG, not screenshots (none supplied yet).

## Publish to GitHub and deploy
Step-by-step Windows PowerShell commands, with approval gates, are in [`docs/deployment.md`](docs/deployment.md). `SITE_URL` is optional until the final Vercel URL exists (see `.env.example`).

See `docs/dashboard-concept.md` for the separate, future personal-dashboard phase.
