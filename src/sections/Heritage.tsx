import { useRef } from 'react';
import type { MouseEvent } from 'react';
import { ArrowRight } from 'lucide-react';

import HeritageMap from './HeritageMap';
import { useSiteContent } from '../content';
import { useReveal } from '../lib/useReveal';
import { scrollToId } from '../lib/lenis';
import styles from './Heritage.module.css';

export default function Heritage() {
  const { heritage } = useSiteContent();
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
              {heritage.eyebrow}
            </span>
            <h2 className={styles.title} data-reveal>
              {heritage.title.pre}
              <em>{heritage.title.em}</em>
              {heritage.title.post}
            </h2>
          </div>
          <p className={styles.intro} data-reveal>
            {heritage.intro}
          </p>
        </header>

        <div className={styles.mapHolder} data-reveal>
          <HeritageMap />
        </div>

        <a className={styles.browse} href="#projects" onClick={browse} data-reveal>
          {heritage.browseLabel}
          <ArrowRight size={16} />
        </a>
      </div>
    </section>
  );
}
