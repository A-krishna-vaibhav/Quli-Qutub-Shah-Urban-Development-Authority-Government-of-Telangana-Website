import { useRef } from 'react';
import type { MouseEvent } from 'react';
import { ArrowRight } from 'lucide-react';

import HeritageMap from './HeritageMap';
import { useReveal } from '../lib/useReveal';
import { scrollToId } from '../lib/lenis';
import styles from './Heritage.module.css';

export default function Heritage() {
  const root = useRef<HTMLElement>(null);
  useReveal(root, { start: 'top 72%', stagger: 0.09 });

  const browse = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollToId('projects');
  };

  return (
    <section id="heritage" className={styles.heritage} ref={root} aria-label="Heritage of Hyderabad">
      <div className={styles.inner}>
        <header className={styles.head}>
          <div className={styles.lead}>
            <span className={styles.eyebrow} data-reveal>
              <span className={styles.eyebrowRule} aria-hidden="true" />
              Heritage of Hyderabad
            </span>
            <h2 className={styles.title} data-reveal>
              A city built in <em>stone &amp; water</em>.
            </h2>
          </div>
          <p className={styles.intro} data-reveal>
            Four and a half centuries of building line the Musi and climb the Golconda
            heights — gateways and palaces, mosques and markets. Explore ten of the
            landmarks the Authority is conserving, district by district.
          </p>
        </header>

        <div className={styles.mapHolder} data-reveal>
          <HeritageMap />
        </div>

        <a className={styles.browse} href="#projects" onClick={browse} data-reveal>
          Browse all structures
          <ArrowRight size={16} />
        </a>
      </div>
    </section>
  );
}
