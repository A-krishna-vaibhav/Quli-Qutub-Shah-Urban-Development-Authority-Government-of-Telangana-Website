# QQSUDA Website — Design Plan & Claude Code Build Brief

A single-page, scroll-driven React site for the **Quli Qutub Shah Urban Development Authority** — the authority's first web presence. The job: present *who QQSUDA is and what it does*, with a museum-grade, heritage aesthetic. No backend, no booking, English only.

---

## 0. How to use this document

This brief has two parts:

- **Part A — The Design Plan** (Sections 1–10): the single source of truth for look, structure, content, and behaviour.
- **Part B — Claude Code prompts** (Section 11): copy-paste prompts, staged to match the build order. Run them in sequence, review each stage, then move on.

**Workflow:** Paste the **CLAUDE.md content** (§11.0) into a `CLAUDE.md` at the repo root first — it keeps the design system in Claude Code's context for every task. Then run the stage prompts one at a time. After each stage, screenshot the result back to *this* chat so we can refine before the next stage.

**Non-negotiable craft bar (tell Claude Code this, repeatedly):** This must read as *intentionally designed*, not AI-generated. That means: distinctive typography (never Inter/Roboto/Arial/system fonts), one committed aesthetic, dominant earth tones with one sharp accent, real atmosphere and texture (not flat color fills), and a few high-impact motion moments rather than scattered fidgets. Restraint and precision over gimmicks.

---

# PART A — THE DESIGN PLAN

## 1. Concept & aesthetic direction

**Aesthetic:** *Refined editorial / heritage-museum.* Think a printed monograph on Deccan architecture brought to life — generous negative space, oversized literary headlines, full-bleed archival photography, slow and deliberate motion. The reference points are **Nordiska museet** (immersive single-page scroll, big editorial type, cinematic hero with a scroll cue, image cards with evocative captions) and **japan.travel** (rich full-bleed photography, the interactive regions map, refined card grids).

**The one unforgettable thing:** the **interactive map of Hyderabad** — the city silhouette carved into 10 organic heritage zones; hover a zone and a detail panel reveals that monument. This is the centrepiece (full spec in §6).

**Conceptual through-line — "the materials of conservation":** The palette *is* the material palette of the restoration work itself — sandstone, lime-plaster, terracotta tile, burnt clay, aged olive. The whole surface reads as aged stone and earth. Against that warm ground, the **lapis/indigo** of the official seal and the indigo *jali* motif are the single cool "jewel" accent — like inlay in sandstone. One disciplined accent thread, never color soup.

---

## 2. Tech stack

- **Build:** Vite + React 18 (TypeScript preferred; JS fine if faster for you).
- **Smooth scroll:** [`lenis`](https://github.com/darkroomengineering/lenis) (`@studio-freight/lenis` or current `lenis` package).
- **Scroll animation:** `gsap` + `ScrollTrigger` (reveals, parallax, pinned moments, the stat counters).
- **Optional 3D moment:** `three` + `@react-three/fiber` + `@react-three/drei` — for *one* tasteful hero/section accent only (a slowly rotating dome/arch, or depth parallax). Do **not** scatter WebGL everywhere.
- **Map geometry:** `d3-geo` + `d3-delaunay` available if a Voronoi subdivision is used; otherwise a hand-authored stylized SVG (see §6).
- **Icons:** prefer **custom SVG motifs** (§3.4); `lucide-react` only for utility glyphs (search, arrows, social).
- **Data:** plain TS/JS modules in `/src/data` — no backend.
- **Contact form:** no backend → use a `mailto:` action or a free endpoint (Formspree) if a real submission is wanted. Mark clearly.
- **Deploy:** static build to Vercel or Netlify.

---

## 3. Design system

### 3.1 Color tokens

Official palette (the five given) plus derived working tokens. Define as CSS variables.

```css
:root {
  /* --- Official palette --- */
  --sandstone:      #DDCBB7;  /* primary light ground / "paper" */
  --terracotta:     #7B4B36;  /* headings, strong accents, frames */
  --heritage-green: #264025;  /* DEEP anchor only — dark sections, footer (sparingly) */
  --olive:          #82896E;  /* muted UI, borders, secondary text, the resting map */
  --burnt-clay:     #AD6B4B;  /* PRIMARY accent — CTAs, active states, the highlighted map zone */

  /* --- Derived working tokens --- */
  --paper:          #F4ECE0;  /* lifted warm paper for surfaces/cards above sandstone */
  --paper-2:        #EFE4D5;
  --ink:            #2E2017;  /* body text on light (warm espresso — for AA contrast) */
  --ink-soft:       #5A4636;  /* secondary text on light */
  --lapis:          #21406B;  /* JEWEL accent (from the seal + jali) — rare, deliberate */
  --on-dark:        #EDE3D4;  /* text on heritage-green sections */
  --on-dark-soft:   #B9B29C;

  /* --- Functional --- */
  --line:           rgba(123,75,54,0.18);  /* hairlines */
  --shadow:         24px 40px 80px -32px rgba(46,32,23,0.35);
}
```

**Usage rules**
- Light sections: `--sandstone`/`--paper` ground, `--ink` body, `--terracotta` headings.
- Dark sections (use 2–3 across the whole page, max): `--heritage-green` ground, `--on-dark` text. The green is a *deep anchor*, not a theme color — think footer, one immersive heritage interlude, the map backdrop.
- **Accent discipline:** `--burnt-clay` is the workhorse accent (buttons, hovers, the active map zone). `--lapis` is the rare jewel — reserve it for the jali ornament, fine hover detail lines, and small flourishes. Never let lapis become a second primary.
- Check AA contrast on every text/ground pair; darken `--ink` further locally if a photo wash reduces legibility.

### 3.2 Typography

Two-family system. **Do not substitute Inter/Roboto/Arial.**

- **Display — `Fraunces`** (Google Fonts, variable). Literary old-style serif with optical sizing; use high optical size, weights 300–600, occasional italic for emphasis words. This carries hero headlines and section titles ("Preserving Hyderabad's Timeless Heritage").
  - *Alternative if you want more aristocratic:* `Cormorant Garamond`.
- **Body / UI — `Archivo`** (Google Fonts, variable). A grotesque with character; weights 400/500/600. Paragraphs, labels, nav, captions.
- **Eyebrows / labels:** Archivo, uppercase, 600, letter-spacing `0.18em`, small (12–13px), often in `--burnt-clay` or `--olive`.

**Type scale** (fluid, `clamp()`), desktop targets:
```
Hero display   clamp(3.5rem, 7vw, 7rem)   Fraunces 400, line-height 0.98, tight tracking
H2 section     clamp(2.25rem, 4vw, 3.75rem) Fraunces 400
H3             clamp(1.5rem, 2vw, 2rem)    Fraunces 500
Lead / intro   1.25–1.5rem                  Archivo 400, line-height 1.5
Body           1.0625rem                    Archivo 400, line-height 1.7, max-width 62ch
Caption/meta   0.875rem                     Archivo 500
Eyebrow        0.8125rem uppercase tracked  Archivo 600
```

### 3.3 Spacing, grid, radii

- 8px base scale: `4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192`.
- Section vertical rhythm: `clamp(6rem, 12vh, 12rem)` top/bottom.
- Content max-width `1280px`; full-bleed images break out edge-to-edge.
- Left rail occupies a fixed `clamp(180px, 16vw, 240px)`; main content offset by it on desktop.
- Use **asymmetry and overlap** — captions overlapping image edges, headlines breaking the grid, generous left margins. Avoid centred-everything symmetry.
- Radii: keep mostly **square/architectural** (0–4px). Use the **ogee/pointed-arch** SVG mask (§3.4) for "rounded" moments instead of border-radius — that's the heritage signature.

### 3.4 Motifs & ornament (custom SVG library)

Build these as small reusable React components in `/src/components/ornament/`. They are the anti-generic signature — derive shapes from the assets, not from clip-art.

1. **Ogee arch / cusped (multifoil) arch** — Qutb Shahi pointed-arch outline. Use as: image masks (photos topped with an arch), card frames, the hero's lower edge.
2. **Jali lattice** — a tileable geometric lattice + the floral medallion (from `example_2.jpeg`) redrawn as clean vector. Use as: faint section-background texture (very low opacity over grounds), divider bands, the search/overlay backdrop. Render in `--lapis` at 6–10% opacity for the "jewel inlay" feel.
3. **Merlon / crenellation strip** — the rampart silhouette from the seal. Use as a thin top/bottom border on dark sections.
4. **Dome silhouette** — a small repeating dome/finial used for the map markers and list bullets.

### 3.5 Imagery treatment

The source photos are mixed (archival, watercolour, modern). Unify them:
- Apply a subtle warm grade: slight desaturation + a `--terracotta`/`--sandstone` duotone or multiply wash at ~8–14% to harmonize. Period miniatures and watercolours stay untouched but get an "archival plate" frame (thin `--terracotta` rule + caption).
- Consistent aspect ratios: hero full-bleed; feature images 3:2; map collage 1:1 squares (2×2); portrait cards 4:5.
- Every photo gets a one-line caption in Archivo 500, `--ink-soft`.
- Optional grain overlay (very subtle film grain PNG/CSS) on hero + dark sections for atmosphere.

### 3.6 Motion language

- **Smooth scroll** via Lenis (lerp ~0.08–0.1) across the whole page.
- **Reveal pattern:** elements rise 24–40px + fade in on enter (GSAP ScrollTrigger), **staggered** within a section (0.06–0.1s). One orchestrated entrance per section beats many tiny effects.
- **Parallax depth (the "3D scroll"):** hero has 2–3 layers moving at different speeds (sky/monument/foreground + headline). Section feature images parallax gently within their frame. Cards get a subtle pointer-driven `perspective` tilt (`rotateX/rotateY` ≤4°).
- **Pinned moments:** at most 1–2 — e.g. the History timeline or the stat band pins briefly while content advances.
- **Counters:** stat numbers count up once on enter.
- **Easing:** custom `cubic-bezier(0.22, 1, 0.36, 1)` ("expo-out" feel); durations 0.6–1.0s for reveals, 0.3s for hovers.
- **`prefers-reduced-motion`:** disable parallax/pinning/counters; keep simple fades. Required.

---

## 4. Information architecture

Single page, vertical scroll. Persistent UI:

- **Top utility bar** (slim, `--heritage-green` or terracotta): "Government of Telangana | Quli Qutub Shah Urban Development Authority".
- **Left rail nav** (fixed, scroll-spy): logo top; items **Home · About · Heritage · Projects · Tourist Info · Properties · Contact**; the active section highlights (burnt-clay marker, the look in the original mockup). A small search glyph (optional; can filter the Projects gallery). On **mobile/tablet** the rail collapses to a slim drawer/hamburger.
- **Footer** at the end.

**Scroll section order:**
1. Hero (Home)
2. Stat band (marketing numbers)
3. About Us
4. Heritage of Hyderabad **+ interactive map** (the centrepiece)
5. Projects (filterable gallery)
6. Tourist Information
7. Properties
8. Contact
9. Footer

---

## 5. Section specifications

### 5.1 Hero
- Full-viewport, full-bleed `home_image(Tombs).jpeg` (golden-hour Qutb Shahi tombs). Warm grade + slight darken at the lower-left for text legibility; arch/scalloped lower edge mask into the next section.
- Eyebrow "GOVERNMENT OF TELANGANA"; display headline **"Preserving Hyderabad's Timeless Heritage"** (Fraunces; "Timeless Heritage" in `--burnt-clay`); one-line subhead paraphrasing the authority's purpose (safeguarding centuries of history while shaping a vibrant urban future).
- Two CTAs: **Explore Projects** (filled burnt-clay) + **Discover the Heritage Map** (outline) — both smooth-scroll to their sections.
- Bottom: a "SCROLL" cue (nod to Nordiska).
- Motion: layered parallax on entry; headline words stagger-reveal.

### 5.2 Stat band ("marketing numbers")
Dark `--heritage-green` strip, merlon top border, jali texture at low opacity. 4 oversized count-up stats in Fraunces with Archivo labels. **Use real, verified figures — see §8.** Suggested headline set:
- **Since 1591** — four centuries of heritage safeguarded
- **40+** heritage structures under conservation & development
- **5** Musi riverfront landmarks with the World Monuments Fund
- **₹__ Cr** invested in active conservation *(confirm exact figure with QQSUDA before publishing)*

### 5.3 About Us
Editorial two-column: a lead mission statement (left, large Fraunces) + supporting paragraph (vision, role in Hyderabad's urban renewal). Below, a quiet **History** strip using the period assets (`Quli_qutub_shah.jpg` portrait, the two 1590 miniatures, the Osmania watercolour `Image.png`) as archival plates with captions. Then **Partners** (text/logos row: GHMC, HMDA, MA&UD, World Monuments Fund, DHT, NIUM, NTPC). Optional **Committee/Team** placeholder block.

### 5.4 Heritage of Hyderabad + interactive map
Short overview paragraph on Hyderabad's built heritage, then the **interactive map centrepiece** (full spec §6). Below the map, an optional "browse all structures" link into Projects.

### 5.5 Projects
- Intro + **filter chips**: by status (Completed / Ongoing / Proposed) and/or type (Monuments / Markets / Riverfront / Infrastructure / Stadiums).
- **Masonry/editorial card grid**: image (arch-masked), name, neighbourhood, status tag, one-line description; cards reveal on scroll with stagger and have the pointer-tilt micro-interaction.
- Click → an in-page **detail overlay/expander** (no routing): larger images (before/after where available), significance, project components, status/progress, departments, funding. Seed from the deck (§8) — paraphrase, never copy verbatim.

### 5.6 Tourist Information
Cards for **Tours & Trails** (e.g. the Musi riverfront circuit, the Old City Charminar walk), **Ticketing** info for major sites, and outbound links to **TGTDC**, **Uniquely Telangana**, and **NIUM**. Image-led, same card system.

### 5.7 Properties (showcase only — no booking)
Three feature blocks — **Quli Qutub Shah Stadium**, **Dhoolpet Stadium**, **Deccan Park** — each: image, description, amenities list, and a "rules & info" expandable. A **Shops** strip describing the heritage market retail (informational). Make explicit in code comments: booking/payment intentionally out of scope.

### 5.8 Contact
- Inquiry **form** (name, email, subject, message) — `mailto:` or Formspree; clearly non-backed.
- **Office:** Heritage and Urban Renewal Team, NIUM, 3rd Floor, ENC (PH) Building, MA&UD Campus, Opp. PTI Building, AC Guards, Masab Tank, Hyderabad – 500004. Embed a static map (image or an OSM/Google iframe).
- **Associated departments** links (GHMC, HMDA, MA&UD) + **social** placeholders.

### 5.9 Footer
`--heritage-green`, merlon border, jali texture. Logo + wordmark, condensed nav (anchor links = the "site map"), office line, associated departments, social, "© Government of Telangana — QQSUDA". A thin credit line is fine.

---

## 6. The interactive Hyderabad map — feature spec

**Goal:** Hyderabad's silhouette divided into **10 organic zones**, one per showcase monument. Hover (desktop) / tap (mobile) a zone → it highlights and a detail panel reveals that monument.

**Layout**
- Desktop: split — **detail panel left (~38%)**, **map right (~62%)**. (Mirrors japan.travel.)
- Mobile: stacked — map on top, panel below; tapping a zone scrolls/expands the panel. (Or panel as a bottom sheet.)

**Map artwork — chosen approach: stylized, geographically *loose*.**
The 10 monuments cluster heavily in the Old City, so a literal geographic map would be lopsided (many tiny SE slivers, a few huge zones). The user's direction is explicit: *"natural boundaries, no need to be specific."* So:
- Render a **recognizable Hyderabad city silhouette** (loose, illustrative — not survey-accurate) as one SVG landmass.
- Subdivide it into **10 organic, interlocking puzzle-piece zones** arranged for visual balance while loosely honouring real direction: **South-East cluster = Old City** (Charminar, Mecca Masjid, Mahboob Chowk & Laad Bazaar, Sardar Mahal, Khursheed Jah Devdi, Puranapul); **West = Golconda belt** (Golconda & Khazana, Taramati Baradari); **Central spine along the Musi** (Osmania Hospital, High Court).
- Each zone is a `<path>` with `data-id`, hover/focus states, a centroid **dome marker** + label.
- *Production note:* if Claude Code's first SVG pass looks generic/blobby, **Krishna: ask me (in the design chat) to generate a starter `MapHyderabad.svg` with 10 balanced organic zones** — the map is the craft-critical piece and worth me authoring a reference. Alternatively (geographic fidelity route, not recommended here): fetch a real GHMC boundary GeoJSON and clip a `d3-delaunay` Voronoi of the 10 monument coordinates to it.

**States**
- *Resting:* zones filled `--olive`/`--sandstone`, thin `--terracotta` strokes; panel shows a heritage overview + "Hover a district to explore its monuments."
- *Hover/focus:* active zone fills `--burnt-clay` (with a `--lapis` outline accent), lifts/scales subtly; neighbours dim slightly; panel cross-fades to that monument.
- *Panel content (per §3 confirmed):* 2–4 image collage, monument name, neighbourhood, **status tag** (Completed / Ongoing / Proposed), 2–3 line blurb, **"View project →"** that scrolls to the monument's card in Projects.

**Accessibility:** zones are `<button>`/focusable `<path>` with `aria-label`; arrow/tab navigation; visible focus ring; hover effects mirrored on focus. Honour reduced-motion (cross-fade only).

**Data model** (`/src/data/monuments.ts`):
```ts
export type Status = 'Completed' | 'Ongoing' | 'Proposed';
export interface Monument {
  id: string;
  name: string;
  neighbourhood: string;
  status: Status;
  blurb: string;          // 2–3 lines, paraphrased from the deck
  images: string[];       // exact directory filenames (§7)
  zonePathId: string;     // matches the SVG <path> id
}
```
Seed the 10 from §8.

---

## 7. Asset manifest (use these EXACT filenames)

> Filenames I could not verify from uploads are marked **(verify)** — Claude Code should `ls` the assets folder and correct any mismatch. Place all images in `/src/assets/` (or `/public/assets/`) under these names.

| Use | File(s) |
|---|---|
| Hero plate | `home_image(Tombs).jpeg` **(verify)** |
| Brand mark | `logo.png` |
| 1 · Charminar | `charminar.jpg`, `image_1.jpeg` (night) |
| 2 · Mecca Masjid | `mecca.avif` **(verify)** |
| 3 · Golconda & Khazana/Shamsheer Kota | `khazana_samsheer_kota.png` |
| 4 · Taramati Baradari | `Taramati_Baradari.png` |
| 5 · Khursheed Jah Devdi | `Khursheed_Jah_Devdi-orginal.png`, `Khursheed_Jah_Devdi-now.png` **(verify "now")** |
| 6 · Sardar Mahal | `Sadar_MAhal.png` |
| 7 · Mahboob Chowk & Laad Bazaar | `Mahaboob_Chowk.png`, `lad_bazar.png` |
| 8 · Puranapul Darwaza | `puranapool_darwaz.png` |
| 9 · Osmania General Hospital | `Osmania_hospital.png`, `Image.png` (watercolour) |
| 10 · High Court | `High_court.png` **(verify)** |
| History / archival plates | `Quli_qutub_shah.jpg`, `Dancing_before_Muhammad_Quli_Qutb_Shah__Golconda__about_1590.jpg`, `Wedding_procession_of_Muhammad_Quli_Qutub_Shah.jpg` |
| Motifs / texture source | `example_2.jpeg` (jali medallion), `background_example.jpeg` **(verify)** |
| Spare / Projects gallery | `Rumi_Darwaz.jpg`, `Gulzar_hoz` **(verify ext)**, `city_collage.png`, `Mir Alam Mandi.jpeg` **(verify)** |

> Note: `.avif` is fine for modern browsers via Vite. Redraw the jali from `example_2.jpeg` as clean vector for ornament (do not ship the watermarked stock raster).

---

## 8. Content & data

### 8.1 The 10 monuments (seed for the map + Projects — paraphrase, do not copy the deck verbatim)

| # | Name | Neighbourhood | Status | Blurb (rewrite in own words) |
|---|---|---|---|---|
| 1 | Charminar | Old City | Completed | The 1591 heart of Hyderabad; the surrounding precinct has been pedestrianised with granite-and-cobblestone paving and heritage street works. |
| 2 | Mecca Masjid | Old City | Heritage Landmark | One of the city's oldest and grandest mosques, anchoring the Charminar precinct. |
| 3 | Golconda — Khazana & Shamsheer Kota | Golconda | Proposed | The 1580 Qutb Shahi treasury and the ruined armoury beside it, proposed for adaptive reuse as tourist amenities and a heritage circuit. |
| 4 | Taramati Baradari | Ibrahim Bagh | Proposed | An 1880s hill-top pavilion proposed for sensitive revival as event and hospitality spaces with restored sightlines to the Musi. |
| 5 | Khursheed Jah Devdi | Hussaini Alam | Ongoing | A grand Asaf Jahi noble mansion under active conservation (lime work, structural stitching, flooring) on a long-term lease-develop-operate model. |
| 6 | Sardar Mahal | Near Charminar | Ongoing | A 1900 palace blending European and Mughal styles, being conserved and adapted into a cultural and hospitality hub. |
| 7 | Mahboob Chowk & Laad Bazaar | Old City markets | Ongoing | Historic Nizam-era markets being rebuilt and uplifted — a G+1 market block plus pedestrian and façade improvements. |
| 8 | Puranapul Darwaza | Puranapul | Ongoing | A 1600s city gateway being conserved as a Musi-river viewing gallery with interpretation of the old city walls and floods. |
| 9 | Osmania General Hospital | Musi riverfront | Proposed | Vincent Esch's 1925 riverfront landmark, proposed as a cultural centre with restored gardens and galleries (with the World Monuments Fund). |
| 10 | High Court | Musi riverfront | Proposed | The 1919 dressed-granite-and-sandstone riverfront landmark, in early proposal stage with the World Monuments Fund. |

### 8.2 Marketing stats — **truthfulness is mandatory**
This is an official Government of Telangana site. Present numbers boldly, but **every figure must be true and verified with QQSUDA before publishing.** Do not invent a rupee total. Defensible headline candidates from the deck: *Since 1591*; *40+ heritage structures*; *5 Musi riverfront landmarks (WMF)*; *12 monuments (Deccan Heritage)*; *9+ partner institutions*. Leave the investment figure as a placeholder for QQSUDA to confirm.

### 8.3 Projects gallery data
Build a `projects.ts` array (same shape as `Monument`, plus `type`, `progress?`, `cost?`, `funder?`, `before?`/`after?` images). Populate from the deck's completed/ongoing/proposed lists — paraphrased. Status colours: Completed = olive, Ongoing = burnt-clay, Proposed = lapis outline.

---

## 9. Accessibility, performance, responsive

- **A11y:** semantic landmarks, keyboard-operable rail + map, focus-visible rings, alt text on every image, AA contrast, `prefers-reduced-motion`. Aim toward GIGW/WCAG expectations for a government site.
- **Performance:** lazy-load offscreen images; serve sized/compressed assets (Vite + `vite-imagetools` optional); keep GSAP/Lenis bundle lean; the optional R3F scene must be lazy and degrade gracefully.
- **Responsive:** desktop ≥1024 (rail + split map); tablet (rail → drawer, map split or stacked); mobile <640 (single column, map stacked, larger tap targets). Test the map interaction on touch.

---

## 10. File / folder structure

```
src/
  assets/                 # all images, exact filenames from §7
  components/
    layout/ (TopBar, LeftRail, Footer)
    ornament/ (ArchMask, Jali, Merlons, Dome)
    common/ (Button, StatCounter, ImagePlate, SectionHeading, Tag)
  sections/
    Hero.tsx  StatBand.tsx  About.tsx  Heritage.tsx
    HeritageMap.tsx  Projects.tsx  ProjectDetail.tsx
    Tourist.tsx  Properties.tsx  Contact.tsx
  data/
    monuments.ts  projects.ts  nav.ts  stats.ts
  lib/ (useScrollSpy, useReveal, lenis setup)
  styles/ (tokens.css, fonts.css, global.css)
  App.tsx  main.tsx
public/ (favicon = logo, og image)
CLAUDE.md
```

---

# PART B — CLAUDE CODE PROMPTS

Run in order. Review each stage before the next.

## 11.0 — `CLAUDE.md` (paste into repo root first)

```md
# QQSUDA Heritage Website — Project Context

Single-page, scroll-driven React site for the Quli Qutub Shah Urban Development
Authority (Government of Telangana). First web presence. NO backend, NO booking,
English only. It presents who QQSUDA is and what it does, museum-grade.

## Craft bar (read every task)
- Must look INTENTIONALLY DESIGNED, never AI-generated. No Inter/Roboto/Arial/system fonts.
- One committed aesthetic: refined editorial / heritage-museum (refs: nordiskamuseet.se, japan.travel).
- Dominant warm earth tones + ONE sharp accent. Atmosphere & texture over flat fills.
- A few high-impact motion moments, not scattered micro-fidgets. Restraint and precision.

## Stack
Vite + React 18 (TS). lenis (smooth scroll), gsap + ScrollTrigger (animation),
optional @react-three/fiber+three (ONE tasteful 3D accent only). Custom SVG motifs for ornament.
Data in /src/data. Static deploy.

## Color tokens (CSS vars)
--sandstone #DDCBB7 (light ground) | --terracotta #7B4B36 (headings/frames)
--heritage-green #264025 (DEEP anchor: dark sections/footer, sparingly)
--olive #82896E (muted UI/borders/resting map) | --burnt-clay #AD6B4B (PRIMARY accent/CTA/active map zone)
--paper #F4ECE0 | --ink #2E2017 (body) | --ink-soft #5A4636 | --lapis #21406B (RARE jewel accent: jali + fine detail) | --on-dark #EDE3D4

## Type
Display: Fraunces (variable serif). Body/UI: Archivo (variable grotesque).
Eyebrows: Archivo uppercase, 0.18em tracking, in burnt-clay/olive. Fluid clamp() scale.

## Motifs (custom SVG, /components/ornament)
Ogee/cusped arch (image masks, card frames), jali lattice + floral medallion
(low-opacity lapis texture, dividers), merlon/crenellation strip (dark-section borders),
dome silhouette (map markers, bullets). Derive from project assets, not clip-art.

## Motion
Lenis everywhere. Reveal = rise+fade, staggered, on scroll. Hero = 2–3 parallax layers.
Subtle pointer tilt on cards (<=4deg). <=2 pinned moments. Stat counters count up once.
Easing cubic-bezier(0.22,1,0.36,1). Always honour prefers-reduced-motion.

## Structure (single page, left-rail scroll-spy)
TopBar(util) → Hero → StatBand → About → Heritage(+interactive map) → Projects
→ Tourist → Properties → Contact → Footer. Rail collapses to drawer on mobile.

## Assets
Use EXACT filenames from the asset manifest (do not rename). `ls src/assets` to verify.

## Truthfulness
Official government site. Every stat/figure must be TRUE and verified before publishing.
Never fabricate numbers. Paraphrase source content; never copy verbatim.
```

## 11.1 — Stage 0: scaffold

```
Scaffold a Vite + React + TypeScript project in this directory. Install: lenis, gsap,
clsx, lucide-react. (Hold three/@react-three/fiber for later.) Create the folder
structure from the design plan (components/layout, ornament, common; sections; data;
lib; styles). Set up styles/tokens.css with the CSS variables from CLAUDE.md, fonts.css
loading Fraunces + Archivo from Google Fonts, and global.css (reset, base type, smooth
scroll container). Wire Lenis in a lib/lenis.ts and initialise it in App. Render a bare
App with the section components as empty stubs in the correct order. Get the dev server
running clean. Do not style sections yet.
```

## 11.2 — Stage 1: design-system shell, left rail, hero

```
Read CLAUDE.md. Build: (1) the common primitives — Button (filled/outline burnt-clay),
SectionHeading (eyebrow + Fraunces title), Tag (status pill), ImagePlate (arch-masked
image + caption); (2) the ornament SVGs — ArchMask, Jali, Merlons, Dome; (3) the TopBar
utility strip ("Government of Telangana | Quli Qutub Shah Urban Development Authority");
(4) the fixed LeftRail with logo.png, nav items (Home, About, Heritage, Projects, Tourist
Info, Properties, Contact), scroll-spy active highlighting (burnt-clay marker like the
reference mockup), and a mobile drawer; (5) the HERO per §5.1 — full-bleed
home_image(Tombs).jpeg with warm grade, eyebrow, Fraunces headline "Preserving
Hyderabad's Timeless Heritage" ("Timeless Heritage" in burnt-clay), subhead, two CTAs
(Explore Projects / Discover the Heritage Map → smooth-scroll), arch-masked lower edge,
SCROLL cue, and 2–3 layer parallax + staggered headline reveal via GSAP. Honour
prefers-reduced-motion. Make it look like a printed monograph cover, not a template.
```

## 11.3 — Stage 2: stat band + About

```
Read CLAUDE.md. Build the StatBand (§5.2): heritage-green section, merlon top border,
low-opacity lapis jali texture, 4 oversized Fraunces count-up stats (GSAP on enter) with
Archivo labels — use the placeholder stats from §8.2 and add a // VERIFY comment on the
rupee figure. Then About (§5.3): editorial two-column mission + supporting text, a History
strip presenting Quli_qutub_shah.jpg and the two 1590 miniatures and the Osmania
watercolour (Image.png) as captioned archival plates, and a Partners row (GHMC, HMDA,
MA&UD, World Monuments Fund, DHT, NIUM, NTPC). Staggered reveals. Asymmetric, generous
negative space.
```

## 11.4 — Stage 3: Heritage + interactive map (centrepiece)

```
Read CLAUDE.md and the map spec (§6). Build the Heritage section: short overview, then the
INTERACTIVE HYDERABAD MAP. Create data/monuments.ts (the 10 from §8.1, exact image
filenames from §7). Build HeritageMap.tsx as a split layout — detail panel left (~38%),
SVG map right (~62%); stacked on mobile. The map is a stylized, geographically-LOOSE
Hyderabad silhouette divided into 10 organic interlocking zones (Old City cluster SE,
Golconda belt W, Musi spine central), each a focusable <path> with a dome marker + label.
Resting zones olive with terracotta strokes; hover/focus fills burnt-clay with a lapis
outline, lifts subtly, dims neighbours, and cross-fades the panel to that monument
(2–4 image collage, name, neighbourhood, status Tag, blurb, "View project →" that
scrolls to its Projects card). Full keyboard a11y + reduced-motion. If your first SVG map
looks generic, stop and flag it — a hand-authored reference SVG can be supplied.
```

## 11.5 — Stage 4: Projects, Tourist, Properties, Contact, Footer

```
Read CLAUDE.md. Build: (1) data/projects.ts from the deck (paraphrased; fields per §8.3).
(2) Projects (§5.5): filter chips (status + type), arch-masked editorial card grid with
staggered reveal + pointer tilt, and an in-page detail overlay (no routing) with
before/after where available (e.g. Khursheed Jah original vs now). (3) Tourist (§5.6):
Tours & Trails, ticketing info, outbound links (TGTDC, Uniquely Telangana, NIUM).
(4) Properties (§5.7): Quli Qutub Shah Stadium, Dhoolpet Stadium, Deccan Park (image +
amenities + rules expander) and an informational Shops strip — NO booking (comment why).
(5) Contact (§5.8): inquiry form (mailto/Formspree, clearly non-backed), the NIUM office
address + static map, associated departments, social placeholders. (6) Footer (§5.9):
heritage-green, merlon border, jali texture, logo, anchor-link sitemap, office line, ©.
```

## 11.6 — Stage 5: motion, depth, polish, responsive, a11y

```
Read CLAUDE.md. Polish pass: (1) refine all scroll reveals/stagger/parallax for cohesion;
add at most 1–2 pinned moments (e.g. History or StatBand). (2) OPTIONAL single 3D accent
with @react-three/fiber — a slowly rotating dome/finial or hero depth — lazy-loaded,
graceful fallback; remove if it doesn't elevate the page. (3) Image optimisation +
lazy-loading. (4) Full responsive sweep (rail→drawer, map stacking, tap targets).
(5) A11y audit: landmarks, focus order, alt text, AA contrast, full reduced-motion
support. (6) Add subtle grain/texture to hero + dark sections. Keep it dignified — this
is a government heritage authority, not a tech demo.
```

---

### Open items for Krishna
1. **Confirm/fix filenames** marked *(verify)* in §7 (Claude Code can `ls` to check).
2. **Verify every figure** in §8.2 with QQSUDA before publishing — especially the rupee total.
3. **The map SVG** is the craft-critical piece: if Claude Code's first pass looks blobby/generic, ping me and I'll author a reference `MapHyderabad.svg` with 10 balanced organic zones for you to drop in.
4. Send `home_image(Tombs).jpeg`, `mecca.avif`, `High_court.png` if you want me to sanity-check them for the hero/zones.