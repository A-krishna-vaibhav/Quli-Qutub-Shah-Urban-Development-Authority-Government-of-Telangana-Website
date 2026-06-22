// The ContentRepository the admin reads/writes through. Static build: it's always
// the localStorage-backed LocalContentRepository (no backend). Edits persist on this
// browser; use Export (dashboard) to publish them to everyone via a commit + deploy.
import { createContext, useContext, useMemo } from 'react';
import type { ReactNode } from 'react';

import type { ContentRepository } from '../content';
import { createLocalContentRepository } from '../content/LocalContentRepository';

interface AdminRepoValue {
  repo: ContentRepository;
  /** Kept for the editor components; always false in the static build. */
  demo: boolean;
}

const AdminRepoContext = createContext<AdminRepoValue | null>(null);

export function AdminRepoProvider({ children }: { children: ReactNode }) {
  const value = useMemo<AdminRepoValue>(
    () => ({ repo: createLocalContentRepository(), demo: false }),
    [],
  );
  // Dev affordance: inspect the live repository from the console.
  if (import.meta.env.DEV && typeof window !== 'undefined') {
    (window as unknown as { __adminRepo?: ContentRepository }).__adminRepo = value.repo;
  }
  return <AdminRepoContext.Provider value={value}>{children}</AdminRepoContext.Provider>;
}

export function useAdminRepo(): AdminRepoValue {
  const value = useContext(AdminRepoContext);
  if (!value) throw new Error('useAdminRepo must be used within <AdminRepoProvider>');
  return value;
}
