import { useRef } from 'react';
import { Plus } from 'lucide-react';

import SectionHeading from '../components/common/SectionHeading';
import Jali from '../components/ornament/Jali';
import Dome from '../components/ornament/Dome';
import ImagePlate from '../components/common/ImagePlate';
import { useReveal } from '../lib/useReveal';
import styles from './Properties.module.css';

import ladBazar from '../assets/lad_bazar.png';

// Showcase only — booking/payment is intentionally OUT OF SCOPE for this site
// (no backend, Design Plan §5.7). These blocks present the properties; any
// reservation happens off-site with the facility office.
const properties = [
  {
    id: 'qqs-stadium',
    name: 'Quli Qutub Shah Stadium',
    text: 'A floodlit sports ground hosting tournaments and community events, maintained as part of the Authority’s public realm.',
    amenities: ['Floodlit main ground', 'Spectator seating', 'Athletics track', 'Changing rooms'],
  },
  {
    id: 'dhoolpet-stadium',
    name: 'Dhoolpet Stadium',
    text: 'A neighbourhood sporting facility in the Old City, supporting local clubs, practice and weekend fixtures.',
    amenities: ['Practice nets', 'Community courts', 'Open practice lawns', 'Spectator stands'],
  },
  {
    id: 'deccan-park',
    name: 'Deccan Park',
    text: 'A green lung of lawns and walking trails — a place to rest between the city’s monuments.',
    amenities: ['Walking trails', 'Heritage gardens', 'Children’s play area', 'Shaded seating'],
  },
];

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
  const root = useRef<HTMLElement>(null);
  useReveal(root, { start: 'top 75%', stagger: 0.08 });

  return (
    <section id="properties" className={styles.properties} ref={root} aria-label="Properties">
      <div className={styles.inner}>
        <header className={styles.head}>
          <div data-reveal>
            <SectionHeading
              eyebrow="Properties"
              title={
                <>
                  Grounds &amp; <em>green spaces</em>.
                </>
              }
            />
          </div>
          <p className={styles.intro} data-reveal>
            Public sporting and recreation properties in the Authority’s care. Showcase
            only — there is no booking or payment on this site.
          </p>
        </header>

        <div className={styles.blocks}>
          {properties.map((p) => (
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
                    Rules &amp; info
                    <Plus size={16} className={styles.rulesIcon} />
                  </summary>
                  <div className={styles.rulesBody}>
                    <p>
                      Open daily through daylight hours; the park is free to enter. Grounds
                      are available for events by arrangement with the facility office on
                      site. Please carry a valid ID, keep the grounds litter-free, and
                      follow on-ground staff instructions.
                    </p>
                    <p className={styles.rulesNote}>
                      Timings, fees and event bookings are handled off-site by the facility
                      office — not on this website.
                    </p>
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
            src={ladBazar}
            alt="Laad Bazaar, the historic bangle market near Charminar"
            ratio="16/9"
            masked={false}
          />
          <div className={styles.shopsBody}>
            <span className={styles.shopsEyebrow}>Heritage retail</span>
            <h3 className={styles.shopsName}>The markets &amp; shops</h3>
            <p className={styles.shopsText}>
              Around Charminar, the lanes of Laad Bazaar and Mahboob Chowk still trade in
              lacquer bangles, pearls and Nizam-era crafts. As the markets are conserved,
              their shopfronts and trades are kept working — heritage you can walk into.
              Informational only; the Authority does not sell or let retail space here.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
