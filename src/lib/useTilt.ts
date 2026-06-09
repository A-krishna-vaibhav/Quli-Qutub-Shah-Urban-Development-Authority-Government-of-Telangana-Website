import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from './motion';

/**
 * Subtle pointer-driven 3D tilt for cards (Design Plan §3.6, ≤4°). Returns a ref
 * to attach to the tilting element. No-op under prefers-reduced-motion.
 */
export function useTilt<T extends HTMLElement = HTMLElement>(max = 4) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    let frame = 0;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.transform = `perspective(900px) rotateY(${px * max}deg) rotateX(${-py * max}deg)`;
      });
    };
    const reset = () => {
      cancelAnimationFrame(frame);
      el.style.transform = '';
    };

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', reset);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', reset);
      cancelAnimationFrame(frame);
    };
  }, [max]);

  return ref;
}
