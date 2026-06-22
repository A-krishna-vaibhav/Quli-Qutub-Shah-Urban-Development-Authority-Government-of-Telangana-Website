// Static, code-level admin login — no backend, no database.
//
// SOFT GATE: the credentials live in the shipped JavaScript, so this keeps casual
// visitors out of the editor but is NOT real security — anyone can read the
// (hashed) credential in the bundle, and there is no server to enforce anything.
// The password is stored only as a SHA-256 hash, never in plaintext. The signed-in
// session persists in localStorage (this browser only).
//
// To change the login: set a new email below and replace PASSWORD_SHA256 with the
// hash of the new password — e.g.  printf '%s' 'newpass' | shasum -a 256
export interface StaffProfile {
  email: string;
  name: string;
  role?: string;
}
export type SessionUser = { uid: string; email: string | null };

const STAFF_EMAIL = 'qqsuda@admin';
const PASSWORD_SHA256 = '9202f3fba6e455b92e54bc44ca7f0056190bb92ef8d3fa81e3c94c85af77c88d';
const SESSION_KEY = 'qqsuda:admin:session';

async function sha256(text: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function readSession(): SessionUser | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as SessionUser) : null;
  } catch {
    return null;
  }
}

const listeners = new Set<(u: SessionUser | null) => void>();
const notify = () => {
  const u = readSession();
  listeners.forEach((l) => l(u));
};

export const signIn = async (email: string, password: string): Promise<void> => {
  const emailOk = email.trim().toLowerCase() === STAFF_EMAIL;
  const passOk = (await sha256(password)) === PASSWORD_SHA256;
  if (!emailOk || !passOk) {
    const err = new Error('Email or password is incorrect.') as Error & { code?: string };
    err.code = 'auth/invalid-credential';
    throw err;
  }
  const user: SessionUser = { uid: 'admin', email: STAFF_EMAIL };
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  } catch {
    /* storage unavailable — session won't persist a refresh, but login still works */
  }
  notify();
};

export const signOutUser = async (): Promise<void> => {
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch {
    /* ignore */
  }
  notify();
};

export const watchAuth = (cb: (u: SessionUser | null) => void): (() => void) => {
  listeners.add(cb);
  cb(readSession());
  return () => {
    listeners.delete(cb);
  };
};

export const getStaffProfile = async (uid: string): Promise<StaffProfile | null> => {
  const u = readSession();
  if (!u || u.uid !== uid) return null;
  return { email: u.email ?? STAFF_EMAIL, name: 'Administrator', role: 'admin' };
};
