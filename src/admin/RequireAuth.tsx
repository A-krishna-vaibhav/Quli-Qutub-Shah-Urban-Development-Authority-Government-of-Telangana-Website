// Route guard: only a signed-in admin reaches the protected pages. Everyone else
// is sent to the login screen. (Static site — the login is a code-level soft gate.)
import { Navigate, Outlet } from 'react-router-dom';

import { useAdminAuth } from './AdminAuthContext';
import styles from './admin.module.css';

function AdminLoading() {
  return (
    <div className={styles.shell}>
      <div className={styles.center} role="status" aria-live="polite">
        <p className={styles.muted}>Checking your access…</p>
      </div>
    </div>
  );
}

export function AdminBar({ email, onSignOut }: { email: string; onSignOut: () => void }) {
  return (
    <header className={styles.bar}>
      <span className={styles.brand}>
        <span className={styles.brandMark}>QQSUDA</span>
        <span className={styles.brandSub}>Content Admin</span>
      </span>
      <div className={styles.barActions}>
        {email && <span className={styles.who}>{email}</span>}
        {/* Plain link — leaves the admin SPA back to the public site. */}
        <a className={styles.textBtn} href="/">
          View site
        </a>
        <button type="button" className={styles.textBtn} onClick={onSignOut}>
          Sign out
        </button>
      </div>
    </header>
  );
}

export default function RequireAuth() {
  const { status, user, profile, signOut } = useAdminAuth();
  const handleSignOut = () => {
    void signOut();
  };

  if (status === 'loading') return <AdminLoading />;
  if (status === 'unauthenticated') return <Navigate to="/login" replace />;

  return (
    <div className={styles.shell}>
      <AdminBar email={profile?.email || user?.email || ''} onSignOut={handleSignOut} />
      <Outlet />
    </div>
  );
}
