import { useLayoutEffect, useRef } from 'react';
import type { MouseEvent } from 'react';
import { ArrowRight, Map as MapIcon } from 'lucide-react';

import Button from '../components/common/Button';
import { gsap } from '../lib/gsap';
import { scrollToId } from '../lib/lenis';
import { prefersReducedMotion } from '../lib/motion';
import heroImg from '../assets/home_image(Tombs)-hero.jpg';
import styles from './Hero.module.css';

// Scalloped arch lower edge — a row of Qutb Shahi pointed arches the hero photo
// ends in, masking into the next section (Design Plan §5.1). Built once.
const ARCHES = 8;
const ARCH_W = 1440 / ARCHES;
const SPRING_Y = 44;
const APEX_Y = 11;

function scallopEdge(): string {
  let d = '';
  for (let i = 0; i < ARCHES; i++) {
    const x0 = i * ARCH_W;
    const mid = x0 + ARCH_W / 2;
    const x1 = x0 + ARCH_W;
    d += ` Q${mid},${SPRING_Y} ${mid},${APEX_Y} Q${mid},${SPRING_Y} ${x1},${SPRING_Y}`;
  }
  return d;
}

const SCALLOP_FILL = `M0,80 L0,${SPRING_Y}${scallopEdge()} L1440,80 Z`;
const SCALLOP_LINE = `M0,${SPRING_Y}${scallopEdge()}`;

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return; // CSS leaves everything visible & static

    const ctx = gsap.context(() => {
      // Staggered, masked entrance (Design Plan §3.6 / §5.1).
      gsap
        .timeline({ defaults: { ease: 'expo.out' } })
        .from(`.${styles.lineInner}`, { yPercent: 116, duration: 1.15, stagger: 0.12 }, 0.15)
        .from('[data-fade]', { autoAlpha: 0, y: 24, duration: 0.9, stagger: 0.1 }, 0.55);

      // 2-layer parallax: photo lags, content drifts up + fades.
      const scrub = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true };
      gsap.to(`.${styles.bg}`, { yPercent: 10, ease: 'none', scrollTrigger: scrub });
      gsap.to(`.${styles.content}`, { yPercent: -8, autoAlpha: 0.5, ease: 'none', scrollTrigger: scrub });
    }, root);

    return () => ctx.revert();
  }, []);

  const go = (id: string) => (e: MouseEvent<HTMLElement>) => {
    e.preventDefault();
    scrollToId(id);
  };

  return (
    <section id="home" className={styles.hero} ref={root} aria-label="Home">
      <div className={styles.bg}>
        <img
          className={styles.bgImg}
          src={heroImg}
          alt="The Qutb Shahi tombs of Hyderabad at golden hour."
        />
      </div>
      <div className={styles.warm} aria-hidden="true" />
      <div className={styles.grade} aria-hidden="true" />
      <div className={styles.grain} aria-hidden="true" />

      <svg
        className={styles.scallop}
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path className={styles.scallopFill} d={SCALLOP_FILL} />
        <path className={styles.scallopLine} d={SCALLOP_LINE} strokeWidth="1.5" />
      </svg>

      <div className={styles.content}>
        <div className={styles.inner}>
          <span className={styles.eyebrow} data-fade>
            <span className={styles.eyebrowRule} aria-hidden="true" />
            Government of Telangana
          </span>

          <h1 className={styles.headline}>
            <span className={styles.line}>
              <span className={styles.lineInner}>Preserving</span>
            </span>
            <span className={styles.line}>
              <span className={styles.lineInner}>Hyderabad&rsquo;s</span>
            </span>
            <span className={styles.line}>
              <span className={`${styles.lineInner} ${styles.accent}`}>
                Timeless Heritage
              </span>
            </span>
          </h1>

          <p className={styles.sub} data-fade>
            Safeguarding four centuries of Deccan history while shaping a vibrant
            urban future for the city of Hyderabad.
          </p>

          <div className={styles.ctas} data-fade>
            <Button
              href="#projects"
              onClick={go('projects')}
              variant="filled"
              tone="on-dark"
              icon={<ArrowRight size={16} />}
            >
              Explore Projects
            </Button>
            <Button
              href="#heritage"
              onClick={go('heritage')}
              variant="outline"
              tone="on-dark"
              icon={<MapIcon size={16} />}
            >
              Discover the Heritage Map
            </Button>
          </div>
        </div>
      </div>

      <a
        className={styles.scrollCue}
        href="#stats"
        onClick={go('stats')}
        data-fade
        aria-label="Scroll to content"
      >
        <span className={styles.scrollLabel}>Scroll</span>
        <span className={styles.scrollTrack}>
          <span className={styles.scrollDot} />
        </span>
      </a>
    </section>
  );
}
