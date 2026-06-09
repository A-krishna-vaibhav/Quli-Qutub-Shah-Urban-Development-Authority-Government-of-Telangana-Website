import type { ReactNode } from 'react';
import clsx from 'clsx';
import styles from './SectionHeading.module.css';

interface SectionHeadingProps {
  eyebrow?: string;
  /** Title may contain an <em>/<span> for the burnt-clay emphasis word. */
  title: ReactNode;
  as?: 'h1' | 'h2' | 'h3';
  align?: 'left' | 'center';
  className?: string;
  id?: string;
}

/**
 * Eyebrow (Archivo, uppercase, tracked, burnt-clay) + Fraunces title
 * (Design Plan §3.2). The shared section title treatment.
 */
export default function SectionHeading({
  eyebrow,
  title,
  as: Tag = 'h2',
  align = 'left',
  className,
  id,
}: SectionHeadingProps) {
  return (
    <div className={clsx(styles.wrap, align === 'center' && styles.center, className)}>
      {eyebrow && (
        <span className={styles.eyebrow}>
          <span className={styles.eyebrowRule} aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      <Tag id={id} className={styles.title}>
        {title}
      </Tag>
    </div>
  );
}
