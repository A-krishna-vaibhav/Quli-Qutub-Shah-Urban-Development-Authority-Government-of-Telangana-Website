import Lenis from 'lenis';

/**
 * Lenis smooth scrolling for the whole page (Design Plan §3.6).
 *
 * We keep a module singleton so nav links / hero CTAs anywhere in the tree can
 * smooth-scroll to a section without prop-drilling the instance. The rAF loop is
 * NOT owned here — App drives `lenis.raf` from `gsap.ticker` so Lenis and GSAP
 * ScrollTrigger share one clock (avoids jitter between smooth scroll & scrub).
 *
 * Honours `prefers-reduced-motion`: smoothing is disabled and programmatic
 * scrolls jump instantly.
 */
let instance: Lenis | null = null;

function reduced(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function initLenis(): Lenis {
  const prefersReduced = reduced();
  const lenis = new Lenis({
    lerp: prefersReduced ? 1 : 0.09, // Design Plan: lerp ~0.08–0.1
    smoothWheel: !prefersReduced,
  });
  instance = lenis;
  return lenis;
}

export function getLenis(): Lenis | null {
  return instance;
}

/** Measured height of the sticky utility strip, so sections land below it. */
function topbarOffset(): number {
  const bar = document.querySelector<HTMLElement>('[data-topbar]');
  return bar ? bar.offsetHeight : 38;
}

/** Smooth-scroll to a section by id (used by the rail nav and hero CTAs). */
export function scrollToId(id: string): void {
  const target = document.getElementById(id);
  if (!target) return;

  if (instance) {
    instance.scrollTo(target, {
      offset: -topbarOffset(),
      immediate: reduced(),
    });
  } else {
    target.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth' });
  }
}
