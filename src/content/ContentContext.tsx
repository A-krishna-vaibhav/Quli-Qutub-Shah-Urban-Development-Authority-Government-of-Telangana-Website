// Public read access to content (docs/ADMIN_PLAN.md §0 "resilience"): the
// baked-in seed renders immediately so the page always works, then the
// repository hydrates LIVE content over it. If the backend is unreachable, empty,
// or a section is missing, the baked-in default for that piece is kept — the site
// never blanks. Public components depend only on these hooks / the
// ContentRepository interface, never on a backend.
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';

import type { ContentRepository } from './ContentRepository';
import { InMemoryContentRepository } from './InMemoryContentRepository';
import { defaultProjects, defaultSiteContent } from './seed';
import type { Project, SiteContent, SiteSection } from './types';

interface ContentValue {
  siteContent: SiteContent;
  projects: Project[];
  repository: ContentRepository;
}

const ContentContext = createContext<ContentValue | null>(null);

const SECTIONS: SiteSection[] = [
  'hero',
  'stats',
  'about',
  'partners',
  'heritage',
  'projects',
  'tourist',
  'properties',
  'contact',
  'social',
  'footer',
];

const sortByOrder = (list: Project[]): Project[] =>
  list.slice().sort((a, b) => a.order - b.order);

export function ContentProvider({
  children,
  repository,
}: {
  children: ReactNode;
  repository?: ContentRepository;
}) {
  const repo = useMemo(
    () => repository ?? new InMemoryContentRepository(),
    [repository],
  );

  // Initial paint = baked-in defaults (synchronous, no flash / no loading state).
  const [siteContent, setSiteContent] = useState<SiteContent>(defaultSiteContent);
  const [projects, setProjects] = useState<Project[]>(() => sortByOrder(defaultProjects));

  // Then render LIVE content from the repository, falling back to the baked-in
  // defaults for anything the backend can't supply. Graceful-offline (ADMIN_PLAN
  // §0): a failed read never blanks the page — the default for that piece stays —
  // and we re-hydrate when connectivity returns, so a page left open through an
  // outage heals itself.
  useEffect(() => {
    let alive = true;

    const hydrate = async () => {
      try {
        const live = await repo.listProjects();
        if (alive && live.length) setProjects(sortByOrder(live));
      } catch (err) {
        // Offline / blocked / empty — keep the baked-in defaults. Quiet in prod.
        if (import.meta.env.DEV) {
          console.warn('[content] projects load failed; keeping baked-in defaults.', err);
        }
      }

      const results = await Promise.allSettled(SECTIONS.map((s) => repo.getSiteContent(s)));
      if (!alive) return;
      const updates: Partial<SiteContent> = {};
      results.forEach((r, i) => {
        if (r.status === 'fulfilled' && r.value) {
          (updates as Record<string, unknown>)[SECTIONS[i]] = r.value;
        }
      });
      if (Object.keys(updates).length) setSiteContent((prev) => ({ ...prev, ...updates }));
    };

    void hydrate();
    const onOnline = () => void hydrate();
    window.addEventListener('online', onOnline);
    return () => {
      alive = false;
      window.removeEventListener('online', onOnline);
    };
  }, [repo]);

  const value = useMemo<ContentValue>(
    () => ({ siteContent, projects, repository: repo }),
    [siteContent, projects, repo],
  );

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

function useContent(): ContentValue {
  const value = useContext(ContentContext);
  if (!value) throw new Error('useContent must be used within <ContentProvider>');
  return value;
}

/** All editable section content (with the seed as baked-in defaults). */
export const useSiteContent = (): SiteContent => useContent().siteContent;

/** Live projects, ordered for display. */
export const useProjects = (): Project[] => useContent().projects;

/** The underlying repository — for admin writes / future adapters. */
export const useContentRepository = (): ContentRepository => useContent().repository;
