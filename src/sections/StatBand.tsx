import { useRef } from 'react';

import StatCounter from '../components/common/StatCounter';
import Jali from '../components/ornament/Jali';
import { useSiteContent } from '../content';
import { useReveal } from '../lib/useReveal';
import styles from './StatBand.module.css';

// Merlon battlement bottom edge — the dark band crenellates into the light About
// below (Design Plan §3.4 sanctions a top OR bottom border on dark sections; the
// hero scallop already owns the top transition). Sandstone teeth rise into the
// green so the green's bottom edge reads as a rampart. Built once.
const W = 1440;
const H = 46;
const Y_BASE = 28;
const Y_TOP = 6;
const PERIOD = 120;
const BLOCK = 64;

function merlonEdge(): string {
  let d = `M0,${H} L0,${Y_BASE}`;
  for (let i = 0; i < W / PERIOD; i++) {
    const bs = i * PERIOD + (PERIOD - BLOCK) / 2;
    const be = bs + BLOCK;
    d += ` L${bs},${Y_BASE} L${bs},${Y_TOP} L${be},${Y_TOP} L${be},${Y_BASE}`;
  }
  return `${d} L${W},${Y_BASE} L${W},${H} Z`;
}

const MERLON_PATH = merlonEdge();

/**
 * Stat band — "marketing numbers" (Design Plan §5.2). Heritage-green strip with
 * a merlon border + low-opacity lapis jali, 4 oversized count-up stats.
 */
export default function StatBand() {
  const { stats } = useSiteContent();
  const root = useRef<HTMLElement>(null);
  useReveal(root, { start: 'top 80%', stagger: 0.1 });

  return (
    <section id="stats" className={styles.band} ref={root} aria-label="By the numbers">
      <Jali className={styles.texture} opacity={0.05} />
      <div className={`u-grain ${styles.grain}`} aria-hidden="true" />

      <div className={styles.inner}>
        <span className={styles.eyebrow} data-reveal>
          <span className={styles.eyebrowRule} aria-hidden="true" />
          {stats.eyebrow}
        </span>

        <ul className={styles.grid}>
          {stats.items.map((stat) => (
            <li className={styles.item} data-reveal key={stat.label}>
              <span className={styles.tick} aria-hidden="true" />
              <span className={styles.value}>
                <StatCounter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
              </span>
              <p className={styles.label}>{stat.label}</p>
              {stat.note && <span className={styles.note}>{stat.note}</span>}
            </li>
          ))}
        </ul>
      </div>

      <svg
        className={styles.merlons}
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path className={styles.merlonsFill} d={MERLON_PATH} />
      </svg>
    </section>
  );
}
