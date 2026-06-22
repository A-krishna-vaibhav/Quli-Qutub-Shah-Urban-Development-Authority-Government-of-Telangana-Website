// Baked-in default content for the browser (the "live" content of the static site).
// Composes the pure data (seedData.ts) — overridden by published.json when an editor
// has exported changes and a developer has committed them — with the browser asset
// resolver so image filenames become bundled URLs. Same exports the rest of the app
// consumes, so nothing downstream changes.
import { resolveAsset } from './assets';
import { resolveProject, resolveSiteContent } from './resolve';
import { seedMedia, seedProjects, seedSiteContent, seedUsers } from './seedData';
import publishedJson from './published.json';
import type { MediaItem, Project, SiteContent, User } from './types';

// published.json (committed; empty by default) holds content exported from the admin.
// When populated it replaces the seed — same raw shape (image fields = filenames).
const published = publishedJson as { projects?: Project[]; siteContent?: SiteContent };

export const defaultProjects: Project[] = (published.projects ?? seedProjects).map(resolveProject);

export const defaultSiteContent: SiteContent = resolveSiteContent(published.siteContent ?? seedSiteContent);

export const defaultMedia: MediaItem[] = seedMedia.map((m) => ({
  id: m.id,
  path: m.path,
  url: resolveAsset(m.path),
  alt: m.alt,
}));

export const defaultUsers: User[] = seedUsers;
