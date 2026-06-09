import { useRef } from 'react';

import ImagePlate from '../components/common/ImagePlate';
import { useReveal } from '../lib/useReveal';
import styles from './About.module.css';

import quli from '../assets/Quli_qutub_shah.jpg';
import dancing from '../assets/Dancing_before_Muhammad_Quli_Qutb_Shah,_Golconda,_about_1590.jpg';
import wedding from '../assets/Wedding_procession_of_Muhammad_Quli_Qutub_Shah.jpg';
import osmania from '../assets/Image.png';

const archive = [
  {
    src: quli,
    alt: 'Portrait of Muhammad Quli Qutb Shah, founder of Hyderabad.',
    caption: 'Muhammad Quli Qutb Shah, founder of the city (r. 1580–1612).',
  },
  {
    src: dancing,
    alt: 'Mughal-era miniature of a dance before Muhammad Quli Qutb Shah at Golconda.',
    caption: 'Dance at the Golconda court, c. 1590.',
  },
  {
    src: wedding,
    alt: 'Miniature of the wedding procession of Muhammad Quli Qutb Shah.',
    caption: 'The wedding procession of Muhammad Quli Qutb Shah.',
  },
  {
    src: osmania,
    alt: 'Watercolour of Osmania General Hospital on the Musi riverfront.',
    caption: 'Osmania General Hospital on the Musi — a watercolour study.',
  },
];

// Partner institutions (Design Plan §5.3).
const partners = ['GHMC', 'HMDA', 'MA&UD', 'World Monuments Fund', 'DHT', 'NIUM', 'NTPC'];

export default function About() {
  const root = useRef<HTMLElement>(null);
  useReveal(root, { start: 'top 72%', stagger: 0.09 });

  return (
    <section id="about" className={styles.about} ref={root} aria-label="About Us">
      <div className={styles.inner}>
        {/* ---- Mission ---- */}
        <div className={styles.intro}>
          <div className={styles.lead}>
            <span className={styles.eyebrow} data-reveal>
              <span className={styles.eyebrowRule} aria-hidden="true" />
              Who We Are
            </span>
            <h2 className={styles.mission} data-reveal>
              We safeguard the <em>living heritage</em> of Hyderabad — conserving the
              monuments, markets and riverfront of the Qutb Shahi and Asaf Jahi city,
              and carrying its craft into a contemporary urban future.
            </h2>
          </div>

          <div className={styles.support}>
            <p data-reveal>
              Constituted under the Government of Telangana, the Quli Qutub Shah Urban
              Development Authority brings conservation architects, planners and partner
              institutions together around a single charge: to restore the Old City&rsquo;s
              landmarks, revive the Musi riverfront, and weave centuries of built history
              into the everyday life of a growing metropolis.
            </p>
            <p data-reveal>
              The work is deliberate and museum-grade — lime mortar and dressed stone,
              archival research and public space — so that what made Hyderabad endures for
              the city&rsquo;s next four centuries.
            </p>
            {/* Captioned pull-quote — balances the column against the mission. */}
            <figure className={styles.pullquote} data-reveal>
              <blockquote className={styles.pullquoteText}>
                Heritage kept in use, not under glass — a city conserved so it can go
                on being lived in.
              </blockquote>
              <figcaption className={styles.pullquoteCaption}>
                <span className={styles.pullquoteRule} aria-hidden="true" />
                The QQSUDA approach
              </figcaption>
            </figure>
          </div>
        </div>

        {/* ---- History strip ---- */}
        <div className={styles.history}>
          <span className={styles.eyebrow} data-reveal>
            <span className={styles.eyebrowRule} aria-hidden="true" />
            From the Archive
          </span>
          <div className={styles.archive}>
            {archive.map((plate) => (
              <ImagePlate
                key={plate.caption}
                className={styles.plate}
                src={plate.src}
                alt={plate.alt}
                caption={plate.caption}
                masked={false}
                framed
                fit="natural"
                /* Uniform square mounts → equal dimensions + aligned captions. */
                ratio="1/1"
              />
            ))}
          </div>
        </div>

        {/* ---- Partners ---- */}
        <div className={styles.partners}>
          <span className={styles.eyebrow} data-reveal>
            <span className={styles.eyebrowRule} aria-hidden="true" />
            In Partnership With
          </span>
          <p className={styles.partnersIntro} data-reveal>
            QQSUDA&rsquo;s work is delivered with government departments, metropolitan
            agencies and heritage institutions — Indian and international.
          </p>
          <ul className={styles.partnerList} data-reveal>
            {partners.map((name) => (
              <li className={styles.partner} key={name}>
                {/* Emblem logo to be dropped in later; the cell is sized for it. */}
                <span className={styles.partnerName}>{name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
