// Dashboard: lists the editable areas + the publishing (export/import) panel. The
// admin bar (brand / signed-in user / sign out / view site) is provided by RequireAuth.
import { Link } from 'react-router-dom';

import { ADMIN_SECTIONS } from '../sections';
import PublishPanel from '../components/PublishPanel';
import styles from '../admin.module.css';

export default function DashboardPage() {
  return (
    <main className={styles.page}>
      <h1 className={styles.h1}>Content</h1>
      <p className={styles.lede}>
        Choose an area to edit. Your changes are saved in this browser as you go — use
        <strong> Export</strong> below to publish them to everyone.
      </p>
      <ul className={styles.grid}>
        {ADMIN_SECTIONS.map((section) => (
          <li key={section.key}>
            <Link
              className={styles.card}
              to={section.key === 'projects' ? 'projects' : `sections/${section.key}`}
            >
              <span className={styles.cardLabel}>{section.label}</span>
              <span className={styles.cardDesc}>{section.description}</span>
            </Link>
          </li>
        ))}
      </ul>
      <PublishPanel />
    </main>
  );
}
