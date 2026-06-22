import { useRef } from 'react';
import { Plus } from 'lucide-react';

import SectionHeading from '../components/common/SectionHeading';
import Jali from '../components/ornament/Jali';
import Dome from '../components/ornament/Dome';
import ImagePlate from '../components/common/ImagePlate';
import { useSiteContent } from '../content';
import { useReveal } from '../lib/useReveal';
import styles from './Properties.module.css';

// Showcase only — booking/payment is intentionally OUT OF SCOPE for this site
// (no backend, Design Plan §5.7). These blocks present the properties; any
// reservation happens off-site with the facility office.

function VenuePlate({ name }: { name: string }) {
  return (
    <div className={styles.plate}>
      <Jali className={styles.plateTexture} opacity={0.1} scale={48} />
      <Dome size={34} color="var(--olive)" />
      <span className={styles.plateNote}>Photograph to come</span>
      <span className={styles.plateName}>{name}</span>
    </div>
  );
}

export default function Properties() {
  const { properties } = useSiteContent();
  const root = useRef<HTMLElement>(null);
  useReveal(root, { start: 'top 75%', stagger: 0.08 });

  return (
    <section id="properties" className={styles.properties} ref={root} aria-label="Properties">
      <div className={styles.inner}>
        <header className={styles.head}>
          <div data-reveal>
            <SectionHeading
              eyebrow={properties.eyebrow}
              title={
                <>
                  {properties.title.pre}
                  <em>{properties.title.em}</em>
                  {properties.title.post}
                </>
              }
            />
          </div>
          <p className={styles.intro} data-reveal>
            {properties.intro}
          </p>
        </header>

        <div className={styles.blocks}>
          {properties.venues.map((p) => (
            <article className={styles.block} data-reveal key={p.id}>
              <VenuePlate name={p.name} />
              <div className={styles.blockBody}>
                <h3 className={styles.blockName}>{p.name}</h3>
                <p className={styles.blockText}>{p.text}</p>
                <ul className={styles.amenities}>
                  {p.amenities.map((a) => (
                    <li key={a}>
                      <Dome size={11} color="var(--burnt-clay)" />
                      {a}
                    </li>
                  ))}
                </ul>
                <details className={styles.rules}>
                  <summary className={styles.rulesSummary}>
                    {properties.rulesSummary}
                    <Plus size={16} className={styles.rulesIcon} />
                  </summary>
                  <div className={styles.rulesBody}>
                    <p>{properties.rulesBody}</p>
                    <p className={styles.rulesNote}>{properties.rulesNote}</p>
                  </div>
                </details>
              </div>
            </article>
          ))}
        </div>

        {/* ---- Shops strip (informational) ---- */}
        <div className={styles.shops} data-reveal>
          <ImagePlate
            className={styles.shopsImg}
            src={properties.shopsImage}
            alt={properties.shopsImageAlt}
            ratio="16/9"
            masked={false}
          />
          <div className={styles.shopsBody}>
            <span className={styles.shopsEyebrow}>{properties.shopsEyebrow}</span>
            <h3 className={styles.shopsName}>{properties.shopsName}</h3>
            <p className={styles.shopsText}>{properties.shopsText}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
