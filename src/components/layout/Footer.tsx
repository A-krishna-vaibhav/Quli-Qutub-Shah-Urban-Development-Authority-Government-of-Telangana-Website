import type { MouseEvent } from 'react';

import { navItems } from '../../data/nav';
import { scrollToId } from '../../lib/lenis';
import Jali from '../ornament/Jali';
import logo from '../../assets/logo-256.png';
import styles from './Footer.module.css';

// Merlon battlement top edge — the green footer crenellates up into the light
// Contact section above (Design Plan §5.9). Sandstone teeth point down so the
// green reads as a rampart. Built once.
const W = 1000;
const H = 42;
const Y_BASE = 16;
const Y_DEEP = 38;
const PERIOD = 120;
const BLOCK = 64;

function merlonTop(): string {
  let d = `M0,0 L${W},0 L${W},${Y_BASE}`;
  for (let i = Math.floor(W / PERIOD) - 1; i >= 0; i--) {
    const bs = i * PERIOD + (PERIOD - BLOCK) / 2;
    const be = bs + BLOCK;
    d += ` L${be},${Y_BASE} L${be},${Y_DEEP} L${bs},${Y_DEEP} L${bs},${Y_BASE}`;
  }
  return `${d} L0,${Y_BASE} Z`;
}
const MERLON_PATH = merlonTop();

const departments = [
  { label: 'GHMC', href: 'https://www.ghmc.gov.in' },
  { label: 'HMDA', href: 'https://www.hmda.gov.in' },
  { label: 'MA&UD', href: '#' },
];

export default function Footer() {
  const go = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    scrollToId(id);
  };

  return (
    <footer id="footer" className={styles.footer}>
      <svg
        className={styles.merlons}
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path className={styles.merlonsFill} d={MERLON_PATH} />
      </svg>
      <Jali className={styles.texture} opacity={0.06} />
      <div className={`u-grain ${styles.grain}`} aria-hidden="true" />

      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <img className={styles.logo} src={logo} alt="" loading="lazy" decoding="async" />
            <span className={styles.wordmark}>QQSUDA</span>
            <p className={styles.tagline}>
              Quli Qutub Shah Urban Development Authority — preserving Hyderabad’s
              timeless heritage.
            </p>
          </div>

          <nav className={styles.col} aria-label="Site map">
            <h4 className={styles.colHead}>Explore</h4>
            <ul className={styles.list}>
              {navItems.map((item) => (
                <li key={item.id}>
                  <a className={styles.link} href={`#${item.id}`} onClick={(e) => go(e, item.id)}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.col}>
            <h4 className={styles.colHead}>Office</h4>
            <address className={styles.address}>
              Heritage &amp; Urban Renewal Team, NIUM
              <br />
              MA&amp;UD Campus, AC Guards, Masab Tank
              <br />
              Hyderabad – 500004
            </address>
          </div>

          <div className={styles.col}>
            <h4 className={styles.colHead}>Departments</h4>
            <ul className={styles.list}>
              {departments.map((d) => {
                const ext = d.href !== '#';
                return (
                  <li key={d.label}>
                    <a
                      className={styles.link}
                      href={d.href}
                      target={ext ? '_blank' : undefined}
                      rel={ext ? 'noreferrer noopener' : undefined}
                      onClick={ext ? undefined : (e) => e.preventDefault()}
                      title={ext ? undefined : 'Link coming soon'}
                    >
                      {d.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <span>© {new Date().getFullYear()} Government of Telangana — QQSUDA</span>
          <span className={styles.credit}>A first web presence for the Authority.</span>
        </div>
      </div>
    </footer>
  );
}
