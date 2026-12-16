# Mihir Panchal: Portfolio

A hand-coded, zero-dependency portfolio: `index.html`, `styles.css`, `main.js`, `img/`, plus four live demos in `demos/`.

## What's in it
- A boot-sequence intro, an interactive particle-constellation hero and a scrambling headline (call / book / buy / come back / say wow)
- Custom cursor, magnetic buttons, 3D tilt cards with a spotlight hover, scroll progress bar and scroll reveals
- **Work**: a pinned horizontal gallery on desktop (swipe on mobile) with **genre filters**: Local business (10), E-commerce, Portfolio, SaaS, Event
- A before/after drag slider (Gloria's Restaurant)
- "Live build": code types itself on the left while the preview on the right restyles itself
- Process, experience timeline (Laurentian University), data projects from GitHub, and contact with copy-to-clipboard confetti
- **Ctrl/⌘ + K** (or `/`) opens a command palette. Try "party". The Konami code works too.
- Respects reduced-motion settings. 0 px horizontal overflow from 320 to 1366 px. 0 JavaScript errors.

## Live demos (fictional brands)
| Genre | Demo | Highlights |
|---|---|---|
| E-commerce | `demos/kettle-and-ember/` | Product filters, slide-out cart saved in localStorage, free-shipping meter, roast-finder quiz |
| Portfolio | `demos/noor-haddad/` | Swiss-editorial type, cursor-following project previews, live Toronto clock |
| SaaS | `demos/shiftly/` | Self-filling schedule mock-up, monthly/yearly pricing toggle |
| Event | `demos/northern-lights-run/` | Aurora animation, live countdown, interactive elevation profile |

## Hosting it (free)
Recommended: GitHub Pages on your existing GitHub account (PEPE0211).
1. Create a repo named `PEPE0211.github.io` and push the contents of this folder (skip `_shots/` and `_tools/`).
2. In Settings → Pages, deploy from the `main` branch. It goes live at https://pepe0211.github.io
3. Optional: buy a domain (for example mihirpanchal.ca) and point it at Pages.

Netlify or Cloudflare Pages also work: drag and drop the folder.

Once it's live, replace `[portfolio link]` in the outreach emails (`/home/mihir/sudbury-web-audit/*/outreach-email.md`), or ask Claude to do it.
