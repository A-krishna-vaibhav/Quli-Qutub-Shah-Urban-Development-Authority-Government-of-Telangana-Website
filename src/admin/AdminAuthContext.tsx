// Admin auth state for the static site. The credentials live in the code
// (staticAuth.ts) — a soft gate, not server-enforced. A signed-in session persists
// in localStorage. There is no sign-up and no password reset.
import { createContext, useContext, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';

import { getStaffProfile, signIn as doSignIn, signOutUser, watchAuth } from './staticAuth';
import type { SessionUser, StaffProfile } from './staticAuth';

type Status = 'loading' | 'unauthenticated' | 'authorized';

interface AdminAuthValue {
  status: Status;
  user: SessionUser | null;
  profile: StaffProfile | null;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AdminAuthContext = createContext<AdminAuthValue | null>(null);

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<Status>('loading');
  const [user, setUser] = useState<SessionUser | null>(null);
  const [profile, setProfile] = useState<StaffProfile | null>(null);
  const checkId = useRef(0);

  useEffect(() => {
    return watchAuth(async (u) => {
      const token = ++checkId.current;
      setUser(u);
      if (!u) {
        setProfile(null);
        setStatus('unauthenticated');
        return;
      }
      const p = await getStaffProfile(u.uid);
      if (token !== checkId.current) return; // a newer auth event superseded this
      setProfile(p);
      setStatus(p ? 'authorized' : 'unauthenticated');
    });
  }, []);

  const value: AdminAuthValue = {
    status,
    user,
    profile,
    signIn: async (email, password) => {
      await doSignIn(email, password);
    },
    signOut: async () => {
      await signOutUser();
    },
  };

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>;
}

export function useAdminAuth(): AdminAuthValue {
  const value = useContext(AdminAuthContext);
  if (!value) throw new Error('useAdminAuth must be used within <AdminAuthProvider>');
  return value;
}
