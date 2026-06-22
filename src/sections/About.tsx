import { useRef } from 'react';

import ImagePlate from '../components/common/ImagePlate';
import { useSiteContent } from '../content';
import { useReveal } from '../lib/useReveal';
import styles from './About.module.css';

export default function About() {
  const { about, partners } = useSiteContent();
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
              {about.eyebrow}
            </span>
            <h2 className={styles.mission} data-reveal>
              {about.mission.pre}
              <em>{about.mission.em}</em>
              {about.mission.post}
            </h2>
          </div>

          <div className={styles.support}>
            {about.support.map((para, i) => (
              <p data-reveal key={i}>
                {para}
              </p>
            ))}
            {/* Captioned pull-quote — balances the column against the mission. */}
            <figure className={styles.pullquote} data-reveal>
              <blockquote className={styles.pullquoteText}>{about.pullquote.text}</blockquote>
              <figcaption className={styles.pullquoteCaption}>
                <span className={styles.pullquoteRule} aria-hidden="true" />
                {about.pullquote.caption}
              </figcaption>
            </figure>
          </div>
        </div>

        {/* ---- History strip ---- */}
        <div className={styles.history}>
          <span className={styles.eyebrow} data-reveal>
            <span className={styles.eyebrowRule} aria-hidden="true" />
            {about.archiveEyebrow}
          </span>
          <div className={styles.archive}>
            {about.archive.map((plate) => (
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
            {partners.eyebrow}
          </span>
          <p className={styles.partnersIntro} data-reveal>
            {partners.intro}
          </p>
          <ul className={styles.partnerList} data-reveal>
            {partners.items.map((partner) => (
              <li className={styles.partner} key={partner.name}>
                {/* Emblem logo to be dropped in later; the cell is sized for it. */}
                <span className={styles.partnerName}>{partner.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
