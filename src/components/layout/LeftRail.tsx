import { useEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import clsx from 'clsx';
import { Menu, Search, X } from 'lucide-react';

import { navItems } from '../../data/nav';
import { useScrollSpy } from '../../lib/useScrollSpy';
import { scrollToId } from '../../lib/lenis';
import Jali from '../ornament/Jali';
import Merlons from '../ornament/Merlons';
import logo from '../../assets/logo-256.png';
import styles from './LeftRail.module.css';

// Stable id list for the scroll-spy observer.
const NAV_IDS = navItems.map((item) => item.id);

/**
 * Fixed left-rail nav with scroll-spy (Design Plan §4): a monograph "contents"
 * column — logo, indexed nav with a burnt-clay active marker, faint jali
 * texture. Collapses to a hamburger drawer below 1024px.
 */
export default function LeftRail() {
  const active = useScrollSpy(NAV_IDS);
  const [open, setOpen] = useState(false);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  // Drawer focus management: focus the close button on open, return focus to the
  // hamburger on close, and allow Escape to dismiss.
  useEffect(() => {
    if (open) closeRef.current?.focus();
    else if (wasOpen.current) burgerRef.current?.focus();
    wasOpen.current = open;
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const go = (e: MouseEvent<HTMLElement>, id: string) => {
    e.preventDefault();
    scrollToId(id);
    setOpen(false);
  };

  return (
    <>
      <button
        ref={burgerRef}
        type="button"
        className={styles.burger}
        aria-label="Open navigation"
        aria-expanded={open}
        aria-controls="primary-nav"
        onClick={() => setOpen(true)}
      >
        <Menu size={20} />
      </button>

      <div
        className={clsx(styles.backdrop, open && styles.backdropOpen)}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />

      <nav
        id="primary-nav"
        className={clsx(styles.rail, open && styles.railOpen)}
        aria-label="Primary"
      >
        <Jali className={styles.texture} opacity={0.06} />

        <button
          ref={closeRef}
          type="button"
          className={styles.close}
          aria-label="Close navigation"
          onClick={() => setOpen(false)}
        >
          <X size={20} />
        </button>

        <a className={styles.brand} href="#home" onClick={(e) => go(e, 'home')}>
          <img className={styles.logo} src={logo} alt="" />
          <span className={styles.wordmark}>QQSUDA</span>
          <span className={styles.wordmarkSub}>Urban Development Authority</span>
        </a>

        <ul className={styles.navList}>
          {navItems.map((item, i) => {
            const isActive = active === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => go(e, item.id)}
                  className={clsx(styles.link, isActive && styles.linkActive)}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span className={styles.index}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className={styles.label}>{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className={styles.foot}>
          <Merlons className={styles.footRule} color="var(--line)" height={10} />
          <button type="button" className={styles.search} aria-label="Search projects">
            <Search size={15} />
            <span>Search</span>
          </button>
        </div>
      </nav>
    </>
  );
}
