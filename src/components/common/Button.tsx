import type { MouseEvent, ReactNode } from 'react';
import clsx from 'clsx';
import styles from './Button.module.css';

type Variant = 'filled' | 'outline';
type Tone = 'default' | 'on-dark';

interface ButtonProps {
  children: ReactNode;
  variant?: Variant;
  tone?: Tone;
  /** If set, renders an <a> (used for smooth-scroll CTAs). */
  href?: string;
  onClick?: (e: MouseEvent<HTMLElement>) => void;
  /** Trailing glyph (nudges on hover). */
  icon?: ReactNode;
  type?: 'button' | 'submit';
  className?: string;
}

/**
 * The workhorse CTA (Design Plan §5.1) — burnt-clay filled or outline.
 * Renders as a link when `href` is given, otherwise a button.
 */
export default function Button({
  children,
  variant = 'filled',
  tone = 'default',
  href,
  onClick,
  icon,
  type = 'button',
  className,
}: ButtonProps) {
  const cls = clsx(
    styles.btn,
    styles[variant],
    tone === 'on-dark' && styles.onDark,
    className,
  );

  const inner = (
    <>
      <span className={styles.label}>{children}</span>
      {icon && <span className={styles.icon}>{icon}</span>}
    </>
  );

  if (href) {
    return (
      <a href={href} onClick={onClick} className={cls}>
        {inner}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={cls}>
      {inner}
    </button>
  );
}
