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