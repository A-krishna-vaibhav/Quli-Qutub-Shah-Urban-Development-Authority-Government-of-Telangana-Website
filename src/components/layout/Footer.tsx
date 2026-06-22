import { Fragment } from 'react';
import type { MouseEvent } from 'react';
import { KeyRound } from 'lucide-react';

import { navItems } from '../../data/nav';
import { useSiteContent } from '../../content';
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

export default function Footer() {
  const { footer, contact } = useSiteContent();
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
            <p className={styles.tagline}>{footer.tagline}</p>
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
              {footer.officeLines.map((line, i) => (
                <Fragment key={i}>
                  {i > 0 && <br />}
                  {line}
                </Fragment>
              ))}
            </address>
          </div>

          <div className={styles.col}>
            <h4 className={styles.colHead}>Departments</h4>
            <ul className={styles.list}>
              {contact.departments.map((d) => {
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
          <div className={styles.bottomLeft}>
            <span>© {new Date().getFullYear()} {footer.copyrightHolder}</span>
            {/* Discreet staff entry point → /admin (full navigation loads the
                admin SPA; a valid session lands on the dashboard, otherwise the
                login page — handled by the admin route guard). */}
            <a
              className={styles.staffLink}
              href="/admin"
              aria-label="Staff login — content administration"
            >
              <KeyRound className={styles.staffIcon} size={14} aria-hidden="true" />
              <span>Staff Login</span>
            </a>
          </div>
          <span className={styles.credit}>{footer.credit}</span>
        </div>
      </div>
    </footer>
  );
}
