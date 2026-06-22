// LocalContentRepository — the only adapter for the static (no-backend) build.
//
// Reads start from the baked-in defaults (seed.ts, i.e. the code/published.json).
// Edits are saved to localStorage so they persist on THIS browser — both the admin
// and the public site (in this browser) reflect them. They do NOT reach other
// visitors until exported and committed (see exportContentJson / docs).
//
// localStorage stores the content in its STORED form (image fields = filenames),
// so it survives a rebuild (where the actual asset URLs change) and matches the
// committable published.json exactly.
import type { ContentRepository, MediaUploadMeta } from './ContentRepository';
import type { MediaItem, Project, Role, SiteContent, SiteSection, User } from './types';
import { defaultMedia, defaultProjects, defaultSiteContent, defaultUsers } from './seed';
import {
  resolveProject,
  resolveSiteContent,
  unresolveProject,
  unresolveSiteContent,
} from './resolve';

const STORAGE_KEY = 'qqsuda:content';

const clone = <T>(value: T): T =>
  typeof structuredClone === 'function'
    ? structuredClone(value)
    : (JSON.parse(JSON.stringify(value)) as T);

/** Raw (filename) content shape persisted to localStorage / exported. */
interface StoredContent {
  projects: Project[];
  siteContent: SiteContent;
}

function readStoredRaw(): StoredContent | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StoredContent) : null;
  } catch {
    return null;
  }
}

function writeStoredRaw(content: StoredContent): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
  } catch {
    /* storage full/unavailable — this session's edits still work, just won't persist */
  }
}

export class LocalContentRepository implements ContentRepository {
  private projects: Project[];
  private siteContent: SiteContent;
  private media: MediaItem[];
  private users: User[];

  constructor() {
    const stored = readStoredRaw();
    // In memory the app works in RESOLVED form (image fields = URLs).
    this.projects = stored ? stored.projects.map(resolveProject) : clone(defaultProjects);
    this.siteContent = stored ? resolveSiteContent(stored.siteContent) : clone(defaultSiteContent);
    this.media = clone(defaultMedia);
    this.users = clone(defaultUsers);
  }

  private persist(): void {
    writeStoredRaw({
      projects: this.projects.map(unresolveProject),
      siteContent: unresolveSiteContent(this.siteContent),
    });
  }

  // --- projects ---
  async listProjects(): Promise<Project[]> {
    return clone(this.projects.slice().sort((a, b) => a.order - b.order));
  }

  async getProject(id: string): Promise<Project | null> {
    const found = this.projects.find((p) => p.id === id);
    return found ? clone(found) : null;
  }

  async saveProject(project: Project): Promise<Project> {
    const next = { ...clone(project), updatedAt: new Date().toISOString() };
    const i = this.projects.findIndex((p) => p.id === next.id);
    if (i >= 0) this.projects[i] = next;
    else this.projects.push(next);
    this.persist();
    return clone(next);
  }

  async deleteProject(id: string): Promise<void> {
    this.projects = this.projects.filter((p) => p.id !== id);
    this.persist();
  }

  async reorderProjects(orderedIds: string[]): Promise<void> {
    const rank = new Map(orderedIds.map((id, i) => [id, i]));
    const now = new Date().toISOString();
    this.projects.forEach((p) => {
      const r = rank.get(p.id);
      if (r !== undefined) {
        p.order = r;
        p.updatedAt = now;
      }
    });
    this.persist();
  }

  // --- siteContent ---
  async getSiteContent<K extends SiteSection>(section: K): Promise<SiteContent[K]> {
    return clone(this.siteContent[section]);
  }

  async saveSiteContent<K extends SiteSection>(section: K, value: SiteContent[K]): Promise<void> {
    this.siteContent[section] = { ...clone(value), updatedAt: new Date().toISOString() };
    this.persist();
  }

  // --- media: no server storage. Images are managed as files in src/assets; this
  // returns a local object URL only (not persisted/committable). ---
  async uploadMedia(file: File, meta: MediaUploadMeta = {}): Promise<MediaItem> {
    const item: MediaItem = {
      id: `local-${Date.now()}`,
      path: file.name,
      url: URL.createObjectURL(file),
      alt: meta.alt ?? '',
      uploadedAt: new Date().toISOString(),
    };
    this.media.push(item);
    return clone(item);
  }

  async listMedia(): Promise<MediaItem[]> {
    return clone(this.media);
  }

  // --- users: static admin has a single code-level login; no user management ---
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

export const createLocalContentRepository = (): ContentRepository => new LocalContentRepository();

/* ----------------------------------------------- export / import ("publish") */

/** The current content as a pretty JSON string (image fields = filenames) — ready
 *  to drop into src/content/published.json, commit and redeploy to publish for all.
 *  Falls back to the baked-in defaults when nothing has been edited yet. */
export function exportContentJson(): string {
  const raw =
    readStoredRaw() ?? {
      projects: defaultProjects.map(unresolveProject),
      siteContent: unresolveSiteContent(defaultSiteContent),
    };
  return JSON.stringify(raw, null, 2);
}

/** Load a previously-exported content JSON back into this browser's edits. */
export function importContentJson(text: string): void {
  const parsed = JSON.parse(text) as StoredContent;
  if (!parsed || typeof parsed !== 'object' || !parsed.projects || !parsed.siteContent) {
    throw new Error('That file doesn’t look like exported QQSUDA content.');
  }
  writeStoredRaw(parsed);
}

/** Discard local edits and revert to the committed (code) content. */
export function clearLocalContent(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
}

/** True when this browser has unsaved local edits (vs the committed content). */
export function hasLocalEdits(): boolean {
  return readStoredRaw() !== null;
}
