import styles from './TopBar.module.css';

/**
 * Slim government utility strip (Design Plan §4) — sticky, heritage-green.
 * `data-topbar` lets the scroll helper measure its height for anchor offsets.
 */
export default function TopBar() {
  return (
    <div className={styles.topbar} data-topbar>
      <div className={styles.inner}>
        <span className={styles.gov}>Government of Telangana</span>
        <span className={styles.sep} aria-hidden="true" />
        <span className={styles.auth}>
          Quli Qutub Shah Urban Development Authority
        </span>
      </div>
    </div>
  );
}
