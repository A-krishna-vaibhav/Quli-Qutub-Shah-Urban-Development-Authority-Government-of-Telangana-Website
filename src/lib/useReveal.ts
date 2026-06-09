import { useLayoutEffect } from 'react';
import type { RefObject } from 'react';
import { gsap } from './gsap';
import { prefersReducedMotion } from './motion';

interface RevealOptions {
  /** Rise distance in px. */
  y?: number;
  /** Per-element stagger in seconds. */
  stagger?: number;
  /** ScrollTrigger start. */
  start?: string;
}

/**
 * The shared section entrance (Design Plan §3.6): every `[data-reveal]` child of
 * `scope` rises + fades in, staggered, once, when the section scrolls in. One
 * orchestrated entrance per section. Honours prefers-reduced-motion (renders
 * everything visible, no motion).
 */
export function useReveal(
  scope: RefObject<HTMLElement | null>,
  { y = 28, stagger = 0.08, start = 'top 75%' }: RevealOptions = {},
) {
  useLayoutEffect(() => {
    const el = scope.current;
    if (!el) return;

    const targets = el.querySelectorAll('[data-reveal]');
    if (!targets.length) return;

    if (prefersReducedMotion()) {
      gsap.set(targets, { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from(targets, {
        opacity: 0,
        y,
        duration: 0.9,
        ease: 'expo.out',
        stagger,
        scrollTrigger: { trigger: el, start, once: true },
      });
    }, scope);

    return () => ctx.revert();
  }, [scope, y, stagger, start]);
}
