# QQSUDA Heritage Website

Single-page, scroll-driven website for the **Quli Qutub Shah Urban Development
Authority** (QQSUDA), Government of Telangana. It is the Authority's first web
presence — a museum-grade, editorial introduction to who QQSUDA is and the
conservation work it leads across the Qutb Shahi and Asaf Jahi city.

It is a **static, front-end-only** site: no backend, no database, no booking, no
CMS. All content lives in typed data files under [`src/data/`](src/data/).

> **Design intent and content rules are normative.** Read [CLAUDE.md](CLAUDE.md)
> (craft bar, tokens, motifs, motion) and [Design_Plan.md](Design_Plan.md)
> (full section-by-section spec) before making visual or content changes.

---

## Stack

| Concern | Choice |
| --- | --- |
| Build tool | [Vite](https://vite.dev) `6.4.x` + `@vitejs/plugin-react` |
| UI | React **18** (TypeScript, strict) — *not* React 19 |
| Smooth scroll | [lenis](https://github.com/darkroomengineering/lenis) |
| Animation | [GSAP](https://gsap.com) + ScrollTrigger |
| Icons | lucide-react |
| Styling | **CSS Modules** per component + CSS custom-property design tokens |
| Fonts | Fraunces (display) + Archivo (body), via Google Fonts `<link>` |

There is intentionally **no UI framework, no CSS-in-JS, no state library, and no
test runner** — the site is small, presentational, and static.

## Requirements

- **Node 20+ LTS** (developed/built on Node 22 and 25; any modern release works).
- npm (a `package-lock.json` is committed).

## Getting started

```bash
npm install
npm run dev      # Vite dev server → http://localhost:5173
```

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Vite dev server with HMR. |
| `npm run build` | Type-check (`tsc -b`) then build to `dist/`. |
| `npm run preview` | Serve the production `dist/` build locally. |
| `npm run test:repo` | Run the `ContentRepository` interface contract test. |

> ⚠️ **Build gotcha — stop the dev server first.** `vite build` will *hang* at
> "transforming" (0% CPU) if `npm run dev` is running at the same time — two Vite
> processes deadlock on the esbuild service / `.vite` cache. Kill the dev server
> (`pkill -f vite`) before `npm run build`. A clean build finishes in ~1s.

## Content layer (static — no backend)

All content goes through one interface,
[`ContentRepository`](src/content/ContentRepository.ts), backed by
[`LocalContentRepository`](src/content/LocalContentRepository.ts): the baked-in code
defaults plus any edits saved in the browser (localStorage). There is **no backend
and no database**.

- **Defaults in code**: [`src/content/seedData.ts`](src/content/seedData.ts) holds every
  editable string/figure/image-reference as pure data;
  [`published.json`](src/content/published.json) (empty by default) overrides it with
  content exported from `/admin`; [`seed.ts`](src/content/seed.ts) resolves image
  filenames to bundled URLs. Photos are files in [`src/assets/`](src/assets/).
- **Editing → publishing**: `/admin` edits save in *your* browser; **Export** downloads
  `published.json`, which you commit and redeploy to publish for everyone — see
  **[docs/EDITING.md](docs/EDITING.md)**.
- **Not editable / stays in code**: the map geometry (`src/sections/mapData*`), layout,
  design system, motion. Projects reference a zone via `zoneId`.

### Admin area (`/admin`)

A separate SPA at **`/admin`** ([`src/admin/`](src/admin/)) — lazily loaded, so
react-router stays out of the public bundle. It edits content **in the browser**
(localStorage); publishing is via Export + redeploy (see [docs/EDITING.md](docs/EDITING.md)).

- **Login**: a **code-level soft gate** ([`staticAuth.ts`](src/admin/staticAuth.ts)) —
  `qqsuda@admin` / `qqsuad1234` (password stored as a SHA-256 hash, never plaintext).
  Not server-enforced; it keeps casual visitors out of the editor. Signed-out users are
  sent to the login screen.
- **Dashboard**: lists the editable areas + a **Publishing** panel (Export / Import /
  Revert). Sign out + "View site" in the bar.
- **Projects manager** (`/admin/projects`): searchable list, drag- or keyboard-reorder,
  add/edit/delete with confirm. The editor has status/type/zone dropdowns, an image
  picker (from `src/assets`), before/after, blurb + body, a live preview, autosave drafts.
- **Section editors** (`/admin/sections/:key`): labelled forms for every section — Hero,
  Stats, About, Heritage, Tourist, Properties, Contact, Social, Partners, Footer — with
  helper text, character guidance, and repeatable rows. Shared toolkit:
  [`useSectionEditor`](src/admin/lib/useSectionEditor.ts) +
  [`fields.tsx`](src/admin/components/fields.tsx) +
  [`SectionEditorShell`](src/admin/components/SectionEditorShell.tsx).
- Reaching `/admin` needs the server's **SPA fallback** (unknown routes → `index.html`);
  `vite dev`/`preview` already do this.

### Deployment & security

- **[docs/EDITING.md](docs/EDITING.md)** — how to log in, edit text/photos, and publish
  (Export → commit `published.json` → redeploy).
- **[docs/DEPLOY.md](docs/DEPLOY.md)** — static hosting: HTTPS, SPA-fallback configs
  (nginx / Apache / Netlify / Vercel), the **CSP** (baked into `index.html` + recommended
  as a header), and a go-live checklist.
- **[docs/SECURITY_QA.md](docs/SECURITY_QA.md)** — security model (no backend / no data
  store; the login is a soft gate), a11y, and the data-layer contract (`npm run test:repo`).

## Project structure

```
src/
├── main.tsx                 # Entry — imports fonts.css, tokens.css, global.css, mounts <App/>
├── App.tsx                  # Lenis⇄GSAP ticker wiring; renders TopBar, LeftRail, sections, Footer
├── sections/                # One file (+ .module.css) per page section, in scroll order
│   ├── Hero, StatBand, About, Heritage (+ HeritageMap), Projects (+ ProjectDetail),
│   │   Tourist, Properties, Contact
│   ├── mapData.hyderabad.ts # Real GHMC boundary geometry (SILHOUETTE, MUSI, VIEWBOX, ZONE_GEO)
│   └── mapData.ts           # Thin adapter over mapData.hyderabad.ts → the `zones` the map renders
├── components/
│   ├── layout/              # TopBar, LeftRail (scroll-spy nav / mobile drawer), Footer
│   ├── common/              # Reusable primitives: Button, SectionHeading, ImagePlate,
│   │                        #   StatCounter, Tag
│   └── ornament/            # Custom SVG motifs: ArchMask, Dome, Jali, Merlons
├── content/                 # Content layer (the ContentRepository interface)
│   ├── ContentRepository.ts # The single data-layer interface
│   ├── LocalContentRepository.ts  # localStorage + code defaults (the static backend)
│   ├── seedData.ts          # Pure default content (image refs = filenames)
│   ├── published.json       # Exported live-content override (empty by default)
│   ├── seed.ts / assets.ts / resolve.ts  # Resolve filenames ⇄ bundled URLs
│   ├── ContentContext.tsx   # Provider + useSiteContent / useProjects hooks
│   └── types.ts, helpers.ts
├── data/                    # nav.ts (structural left-rail nav — not editable content)
├── lib/                     # gsap, lenis, motion (reduced-motion), useReveal, useScrollSpy, useTilt
├── styles/                  # fonts.css, tokens.css (design tokens), global.css
└── assets/                  # Images — imported by EXACT on-disk filename

scripts/repo-contract.ts     # ContentRepository interface contract test (npm run test:repo)
public/logo.png              # Favicon (served from web root)
index.html                   # Single HTML shell; Google Fonts preconnect + stylesheet
```

## Conventions

### Styling & design tokens
- **CSS Modules only.** Each component owns a sibling `*.module.css`; class names
  are referenced via `styles.foo`. No global class soup.
- All colour, type-scale, spacing and rhythm values come from **CSS variables**
  defined in [`src/styles/tokens.css`](src/styles/tokens.css) (e.g. `--terracotta`,
  `--burnt-clay`, `--sandstone`, `--heritage-green`, `--space-*`, `--fs-*`,
  `--section-rhythm`, `--rail-width`). **Use the tokens; don't hard-code hexes or
  magic numbers.** The palette is dominant warm earth tones + one sharp accent
  (`--burnt-clay`); `--lapis` is a rare jewel accent only.
- Fonts are **Fraunces** (display) and **Archivo** (body). Never introduce
  Inter / Roboto / Arial / system fonts.
- Ornament is **custom SVG** in `components/ornament/` (arch, jali, merlon, dome) —
  not clip-art. The arch clip-path is mounted once via `<ArchMask/>` and applied
  with the global `.arch-clip` class.

### Layout
- A fixed **left rail** (`LeftRail`) provides scroll-spy nav on desktop and
  collapses to a drawer on mobile. `.app-main` is offset by `var(--rail-width)` at
  ≥1024px; **any sibling of `<main>` (e.g. the Footer) must apply the same offset**
  or it will render under the rail.

### Motion & accessibility
- Smooth scrolling is a **lenis singleton** ([`src/lib/lenis.ts`](src/lib/lenis.ts));
  use `scrollToId(id)` to navigate. Its rAF loop is driven from `gsap.ticker` in
  `App.tsx` so lenis and ScrollTrigger share one clock — don't start a second loop.
- Reveal-on-scroll uses the [`useReveal`](src/lib/useReveal.ts) hook (rise + fade,
  staggered) on elements marked `data-reveal`.
- **Always honour `prefers-reduced-motion`.** Use
  [`prefersReducedMotion()`](src/lib/motion.ts); animations must degrade to their
  final state (counters jump to value, tilt is a no-op, etc.).
- Maintain **WCAG AA** contrast. Token variants `--olive-deep`, `--clay-deep`,
  `--clay-on-dark` exist specifically to pass AA on their backgrounds.

### Data & content (read this before editing copy)
- All visible text and figures live in [`src/data/`](src/data/) as typed modules.
  `monuments.ts` is the seed for both the interactive map and Projects;
  `projects.ts` derives from it (adds type/funder/before-after) and generates the
  filter chips from the data.
- **Truthfulness is mandatory** — this is an official government site. Every
  stat/figure must be TRUE and verified before publishing; **never fabricate
  numbers**. Paraphrase source content, never copy verbatim. Placeholders that
  still need sign-off are marked `// VERIFY` in the data.

### Assets
- Images are imported **by their exact on-disk filename** (filenames are not
  normalised — some use spaces, parens, mixed case, or hyphens). Run
  `ls src/assets` and import the literal name; do not rename to a "manifest" form.
  Empty `images: []` in the data renders a dignified "coming soon" placeholder.

## Deployment

`npm run build` emits a fully static bundle to `dist/`. Deploy it to any static
host (Netlify, GitHub Pages, S3/CloudFront, nginx). No server-side runtime, env
vars, or API keys are required.

## Pre-publish checklist

- [ ] Replace `// VERIFY` placeholders in `src/data/` (e.g. the contact email).
- [ ] Confirm every figure in `stats.ts` against a verifiable source.
- [ ] Point the guarded `'#'` links (departments, social) at real URLs.
- [ ] Supply any remaining images (see open items in the build notes).
- [ ] Re-check AA contrast and `prefers-reduced-motion` after visual changes.
