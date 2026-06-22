// Staff sign-in for the static admin. Credentials are checked in the browser
// against the code-level login (staticAuth.ts) — a soft gate. No sign-up, no reset.
import { useState } from 'react';
import type { FormEvent } from 'react';
import { Navigate } from 'react-router-dom';

import { useAdminAuth } from '../AdminAuthContext';
import styles from '../admin.module.css';

function friendlyAuthError(err: unknown): string {
  const code = (err as { code?: string })?.code ?? '';
  switch (code) {
    case 'auth/invalid-credential':
      return 'Email or password is incorrect.';
    default:
      return 'Sorry, something went wrong. Please try again.';
  }
}

export default function LoginPage() {
  const { status, signIn } = useAdminAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (status === 'authorized') return <Navigate to="/" replace />;
  if (status === 'loading') {
    return (
      <div className={styles.shell}>
        <div className={styles.center} role="status" aria-live="polite">
          <p className={styles.muted}>Loading…</p>
        </div>
      </div>
    );
  }

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      await signIn(email.trim(), password);
      // On success the auth state flips to `authorized` and redirects to the dashboard.
    } catch (err) {
      setError(friendlyAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className={styles.shell}>
      <main className={styles.authWrap}>
        <div className={styles.authCard}>
          <h1 className={styles.authTitle}>QQSUDA Admin</h1>
          <p className={styles.authIntro}>Sign in to manage the site’s content.</p>

          <form className={styles.form} onSubmit={submit} noValidate>
            <label className={styles.field}>
              <span className={styles.label}>Email</span>
              <input
                className={styles.input}
                type="email"
                name="email"
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>
            <label className={styles.field}>
              <span className={styles.label}>Password</span>
              <input
                className={styles.input}
                type="password"
                name="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </label>
            {error && (
              <div className={styles.error} role="alert">
                {error}
              </div>
            )}
            <div className={styles.rowBetween}>
              <a className={styles.textBtn} href="/">
                ← Back to site
              </a>
              <button type="submit" className={styles.primaryBtn} disabled={busy}>
                {busy ? 'Signing in…' : 'Sign in'}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
