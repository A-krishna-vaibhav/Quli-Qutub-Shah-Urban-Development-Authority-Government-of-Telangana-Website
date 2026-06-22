import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { ArrowRight, X } from 'lucide-react';

import type { Project } from '../content';
import Tag from '../components/common/Tag';
import { getLenis, scrollToId } from '../lib/lenis';
import styles from './ProjectDetail.module.css';

/** Before/after restoration slider (Design Plan §5.5). Keyboard-operable via the range. */
function BeforeAfter({ before, after, name }: { before: string; after: string; name: string }) {
  const [pos, setPos] = useState(50);
  return (
    <div className={styles.ba}>
      <img className={styles.baImg} src={after} alt={`${name}, after conservation`} />
      <img
        className={styles.baImg}
        src={before}
        alt={`${name}, before conservation`}
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      />
      <span className={styles.baLine} style={{ left: `${pos}%` }} aria-hidden="true" />
      <span className={`${styles.baTag} ${styles.baBefore}`}>Before</span>
      <span className={`${styles.baTag} ${styles.baAfter}`}>After</span>
      <input
        className={styles.baRange}
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={`Reveal ${name} before and after conservation`}
      />
    </div>
  );
}

export default function ProjectDetail({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Lock page scroll while open; restore on close.
  useEffect(() => {
    const lenis = getLenis();
    lenis?.stop();
    closeRef.current?.focus();
    return () => {
      lenis?.start();
    };
  }, []);

  // Esc to close + a basic focus trap.
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape') {
      onClose();
      return;
    }
    if (e.key !== 'Tab') return;
    const focusables = dialogRef.current?.querySelectorAll<HTMLElement>(
      'button, a[href], input, [tabindex]:not([tabindex="-1"])',
    );
    if (!focusables || focusables.length === 0) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const hasBeforeAfter = Boolean(project.beforeImage && project.afterImage);
  const titleId = `pd-${project.id}`;

  return (
    <div className={styles.overlay} onKeyDown={onKeyDown}>
      <div className={styles.backdrop} onClick={onClose} aria-hidden="true" />
      <div
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        ref={dialogRef}
      >
        <button ref={closeRef} type="button" className={styles.close} aria-label="Close" onClick={onClose}>
          <X size={20} />
        </button>

        <div className={styles.media}>
          {hasBeforeAfter ? (
            <BeforeAfter before={project.beforeImage!} after={project.afterImage!} name={project.name} />
          ) : project.images.length > 0 ? (
            <div className={styles.gallery} data-count={Math.min(project.images.length, 3)}>
              {project.images.slice(0, 3).map((src, i) => (
                <img key={src} className={styles.shot} src={src} alt={`${project.name} — view ${i + 1}`} />
              ))}
            </div>
          ) : (
            <div className={styles.placeholder}>Imagery coming soon</div>
          )}
        </div>

        <div className={styles.body}>
          <span className={styles.place}>{project.neighbourhood}</span>
          <h3 id={titleId} className={styles.name}>
            {project.name}
          </h3>
          <div className={styles.tags}>
            <Tag status={project.status} />
            <span className={styles.type}>{project.type}</span>
          </div>
          <p className={styles.blurb}>{project.blurb}</p>

          <dl className={styles.facts}>
            <div>
              <dt>Status</dt>
              <dd>{project.status}</dd>
            </div>
            <div>
              <dt>District</dt>
              <dd>{project.neighbourhood}</dd>
            </div>
            {project.funder && (
              <div>
                <dt>In partnership with</dt>
                <dd>{project.funder}</dd>
              </div>
            )}
          </dl>

          <p className={styles.note}>
            Project scope, costs and timelines are indicative and subject to confirmation
            by QQSUDA.
          </p>

          <a
            className={styles.cta}
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onClose();
              // After the overlay unmounts and Lenis restarts.
              requestAnimationFrame(() => scrollToId('contact'));
            }}
          >
            Enquire about this project
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </div>
  );
}
