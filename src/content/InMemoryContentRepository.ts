// Default ContentRepository adapter: an in-memory store seeded from the baked-in
// defaults (seed.ts). It backs the public site today and the admin's local/dev
// mode; a FirebaseContentRepository implementing the same interface swaps in for
// production without touching any component (docs/ADMIN_PLAN.md §2).
import type { ContentRepository, MediaUploadMeta } from './ContentRepository';
import type { MediaItem, Project, Role, SiteContent, SiteSection, User } from './types';
import { defaultMedia, defaultProjects, defaultSiteContent, defaultUsers } from './seed';

const clone = <T>(value: T): T =>
  typeof structuredClone === 'function'
    ? structuredClone(value)
    : (JSON.parse(JSON.stringify(value)) as T);

export interface InMemorySeed {
  projects?: Project[];
  siteContent?: SiteContent;
  media?: MediaItem[];
  users?: User[];
}

export class InMemoryContentRepository implements ContentRepository {
  private projects: Project[];
  private siteContent: SiteContent;
  private media: MediaItem[];
  private users: User[];

  constructor(seed: InMemorySeed = {}) {
    // Clone so callers mutating returned objects can't corrupt the store/seed.
    this.projects = clone(seed.projects ?? defaultProjects);
    this.siteContent = clone(seed.siteContent ?? defaultSiteContent);
    this.media = clone(seed.media ?? defaultMedia);
    this.users = clone(seed.users ?? defaultUsers);
  }

  // --- projects (direct-publish: all projects are live) ---
  async listProjects(): Promise<Project[]> {
    return clone(this.projects.slice().sort((a, b) => a.order - b.order));
  }

  async getProject(id: string): Promise<Project | null> {
    const found = this.projects.find((p) => p.id === id);
    return found ? clone(found) : null;
  }

  async saveProject(project: Project): Promise<Project> {
    // Every write stamps updatedAt (parity with the Firebase serverTimestamp).
    const next = { ...clone(project), updatedAt: new Date().toISOString() };
    const i = this.projects.findIndex((p) => p.id === next.id);
    if (i >= 0) this.projects[i] = next;
    else this.projects.push(next);
    return clone(next);
  }

  async deleteProject(id: string): Promise<void> {
    this.projects = this.projects.filter((p) => p.id !== id);
  }

  async reorderProjects(orderedIds: string[]): Promise<void> {
    const rank = new Map(orderedIds.map((id, i) => [id, i]));
    const now = new Date().toISOString();
    this.projects.forEach((p) => {
      const r = rank.get(p.id);
      if (r !== undefined) {
        p.order = r;
        p.updatedAt = now; // a reorder is a write — stamp it too
      }
    });
  }

  // --- siteContent ---
  async getSiteContent<K extends SiteSection>(section: K): Promise<SiteContent[K]> {
    return clone(this.siteContent[section]);
  }

  async saveSiteContent<K extends SiteSection>(section: K, value: SiteContent[K]): Promise<void> {
    this.siteContent[section] = { ...clone(value), updatedAt: new Date().toISOString() };
  }

  // --- media ---
  async uploadMedia(file: File, meta: MediaUploadMeta = {}): Promise<MediaItem> {
    const id = `media-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const item: MediaItem = {
      id,
      path: file.name,
      url: URL.createObjectURL(file),
      alt: meta.alt ?? '',
      uploadedBy: meta.uploadedBy,
      uploadedAt: new Date().toISOString(),
    };
    this.media.push(item);
    return clone(item);
  }

  async listMedia(): Promise<MediaItem[]> {
    return clone(this.media);
  }

  // --- users ---
  async listUsers(): Promise<User[]> {
    return clone(this.users);
  }

  async setUserRole(uid: string, role: Role): Promise<User> {
    const user = this.users.find((u) => u.uid === uid);
    if (!user) throw new Error(`No user with uid "${uid}"`);
    user.role = role;
    return clone(user);
  }
}
