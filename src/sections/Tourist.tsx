import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';

import ImagePlate from '../components/common/ImagePlate';
import SectionHeading from '../components/common/SectionHeading';
import { useSiteContent } from '../content';
import { useReveal } from '../lib/useReveal';
import styles from './Tourist.module.css';

export default function Tourist() {
  const { tourist } = useSiteContent();
  const root = useRef<HTMLElement>(null);
  useReveal(root, { start: 'top 75%', stagger: 0.08 });

  return (
    <section id="tourist" className={styles.tourist} ref={root} aria-label="Tourist Information">
      <div className={styles.inner}>
        <header className={styles.head}>
          <div data-reveal>
            <SectionHeading
              eyebrow={tourist.eyebrow}
              title={
                <>
                  {tourist.title.pre}
                  <em>{tourist.title.em}</em>
                  {tourist.title.post}
                </>
              }
            />
          </div>
          <p className={styles.intro} data-reveal>
            {tourist.intro}
          </p>
        </header>

        <ul className={styles.trails}>
          {tourist.trails.map((t) => (
            <li className={styles.trail} data-reveal key={t.name}>
              <ImagePlate className={styles.plate} src={t.src} alt={t.name} ratio="3/2" masked />
              <h3 className={styles.trailName}>{t.name}</h3>
              <p className={styles.trailText}>{t.text}</p>
            </li>
          ))}
        </ul>

        <div className={styles.foot}>
          <div className={styles.ticketing} data-reveal>
            <h3 className={styles.footHead}>{tourist.ticketingHead}</h3>
            <p className={styles.footText}>{tourist.ticketingBody}</p>
          </div>

          <div className={styles.links} data-reveal>
            <h3 className={styles.footHead}>{tourist.linksHead}</h3>
            <ul className={styles.linkList}>
              {tourist.links.map((l) => {
                const ext = l.href !== '#';
                return (
                  <li key={l.label}>
                    <a
                      className={styles.link}
                      href={l.href}
                      target={ext ? '_blank' : undefined}
                      rel={ext ? 'noreferrer noopener' : undefined}
                      onClick={ext ? undefined : (e) => e.preventDefault()}
                      title={ext ? undefined : 'Link coming soon'}
                    >
                      {l.label}
                      <ArrowUpRight size={15} />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
