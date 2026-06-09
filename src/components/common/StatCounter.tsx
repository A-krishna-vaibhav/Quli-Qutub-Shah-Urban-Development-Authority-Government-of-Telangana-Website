import { useLayoutEffect, useRef } from 'react';
import clsx from 'clsx';
import { gsap, ScrollTrigger } from '../../lib/gsap';
import { prefersReducedMotion } from '../../lib/motion';
import styles from './StatCounter.module.css';

interface StatCounterProps {
  /** null → an unverified placeholder (renders `placeholder`, no count-up). */
  value: number | null;
  prefix?: string;
  suffix?: string;
  placeholder?: string;
  className?: string;
}

/**
 * Oversized number that counts up once when it scrolls into view
 * (Design Plan §3.6 / §5.2). Affixes (₹, +, "Since", "Cr") sit beside the
 * number in the burnt-clay accent. Reduced motion → final value, no count.
 */
export default function StatCounter({
  value,
  prefix,
  suffix,
  placeholder = '—',
  className,
}: StatCounterProps) {
  const numRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const el = numRef.current;
    if (!el) return;

    if (value === null) {
      el.textContent = placeholder;
      return;
    }
    if (prefersReducedMotion()) {
      el.textContent = String(value);
      return;
    }

    el.textContent = '0';
    const obj = { n: 0 };
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 88%',
      once: true,
      onEnter: () =>
        gsap.to(obj, {
          n: value,
          duration: 1.7,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = Math.round(obj.n).toString();
          },
        }),
    });
    return () => st.kill();
  }, [value, placeholder]);

  return (
    <span className={clsx(styles.counter, className)}>
      {prefix && <span className={styles.affix}>{prefix}</span>}
      <span ref={numRef} className={styles.num}>
        {value === null ? placeholder : '0'}
      </span>
      {suffix && <span className={styles.affix}>{suffix}</span>}
    </span>
  );
}
