import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';

import ImagePlate from '../components/common/ImagePlate';
import SectionHeading from '../components/common/SectionHeading';
import { useReveal } from '../lib/useReveal';
import styles from './Tourist.module.css';

import charminar from '../assets/charminar.jpg';
import highCourt from '../assets/High_court.png';
import khazana from '../assets/khazana_samsheer_kota.png';

const trails = [
  {
    src: charminar,
    name: 'The Old City Charminar Walk',
    text: 'A morning on foot through the Charminar precinct — Mecca Masjid, the bangle lanes of Laad Bazaar and the Char Kaman.',
  },
  {
    src: highCourt,
    name: 'The Musi Riverfront Circuit',
    text: 'A heritage circuit along the river — the High Court, Osmania General Hospital and the Puranapul gateway.',
  },
  {
    src: khazana,
    name: 'Golconda & the Qutb Shahi Belt',
    text: 'West of the city, the fort’s treasury and armoury and the pavilions of Ibrahim Bagh.',
  },
];

// Outbound partners (Design Plan §5.6). Replace '#' placeholders with verified URLs.
const links = [
  { label: 'Telangana Tourism (TGTDC)', href: 'https://www.telanganatourism.gov.in' },
  { label: 'Uniquely Telangana', href: 'https://www.telanganatourism.gov.in' },
  { label: 'NIUM', href: '#' },
];

export default function Tourist() {
  const root = useRef<HTMLElement>(null);
  useReveal(root, { start: 'top 75%', stagger: 0.08 });

  return (
    <section id="tourist" className={styles.tourist} ref={root} aria-label="Tourist Information">
      <div className={styles.inner}>
        <header className={styles.head}>
          <div data-reveal>
            <SectionHeading
              eyebrow="Tourist Information"
              title={
                <>
                  Walk the <em>living city</em>.
                </>
              }
            />
          </div>
          <p className={styles.intro} data-reveal>
            Trails, timings and tickets for exploring Hyderabad’s heritage — on the
            ground, at your own pace.
          </p>
        </header>

        <ul className={styles.trails}>
          {trails.map((t) => (
            <li className={styles.trail} data-reveal key={t.name}>
              <ImagePlate className={styles.plate} src={t.src} alt={t.name} ratio="3/2" masked />
              <h3 className={styles.trailName}>{t.name}</h3>
              <p className={styles.trailText}>{t.text}</p>
            </li>
          ))}
        </ul>

        <div className={styles.foot}>
          <div className={styles.ticketing} data-reveal>
            <h3 className={styles.footHead}>Tickets &amp; timings</h3>
            <p className={styles.footText}>
              Entry to Charminar, Golconda Fort and the Qutb Shahi Tombs is ticketed on
              site and through Telangana Tourism counters. Most monuments open through
              the day; the riverfront landmarks are best seen in the cooler hours.
              Confirm current timings and rates before you set out.
            </p>
          </div>

          <div className={styles.links} data-reveal>
            <h3 className={styles.footHead}>Plan with</h3>
            <ul className={styles.linkList}>
              {links.map((l) => {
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
