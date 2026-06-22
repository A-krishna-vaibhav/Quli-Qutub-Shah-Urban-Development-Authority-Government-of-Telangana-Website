// StubContentRepository — a deliberately independent, self-contained adapter that
// implements the SAME ContentRepository interface as the Firebase and in-memory
// adapters. It exists to prove the data layer is genuinely swappable (ADMIN_PLAN
// §2): the admin and public site depend only on the interface, so dropping in a
// new backend is the only change required to re-point them.
//
// It imports NO seed/asset module (the caller supplies the seed), so it is safe to
// run in Node — which lets a contract test exercise it without a browser. Every
// write stamps updatedAt, matching the production adapter. A `calls` log makes it
// observable that this backend is the one actually serving the app.
import type { ContentRepository, MediaUploadMeta } from './ContentRepository';
import type { MediaItem, Project, Role, SiteContent, SiteSection, User } from './types';

const clone = <T>(value: T): T =>
  typeof structuredClone === 'function'
    ? structuredClone(value)
    : (JSON.parse(JSON.stringify(value)) as T);

export interface StubSeed {
  projects: Project[];
  siteContent: SiteContent;
  media?: MediaItem[];
  users?: User[];
}

export class StubContentRepository implements ContentRepository {
  /** Observable log of every call — proof this backend is in use. */
  readonly calls: string[] = [];
  private projects: Project[];
  private siteContent: SiteContent;
  private media: MediaItem[];
  private users: User[];
  private mediaSeq = 0;

  constructor(seed: StubSeed) {
    this.projects = clone(seed.projects);
    this.siteContent = clone(seed.siteContent);
    this.media = clone(seed.media ?? []);
    this.users = clone(seed.users ?? []);
  }

  private log(op: string) {
    this.calls.push(op);
  }

  // --- projects ---
  async listProjects(): Promise<Project[]> {
    this.log('listProjects');
    return clone(this.projects.slice().sort((a, b) => a.order - b.order));
  }

  async getProject(id: string): Promise<Project | null> {
    this.log(`getProject:${id}`);
    const found = this.projects.find((p) => p.id === id);
    return found ? clone(found) : null;
  }

  async saveProject(project: Project): Promise<Project> {
    this.log(`saveProject:${project.id}`);
    const next = { ...clone(project), updatedAt: new Date().toISOString() };
    const i = this.projects.findIndex((p) => p.id === next.id);
    if (i >= 0) this.projects[i] = next;
    else this.projects.push(next);
    return clone(next);
  }

  async deleteProject(id: string): Promise<void> {
    this.log(`deleteProject:${id}`);
    this.projects = this.projects.filter((p) => p.id !== id);
  }

  async reorderProjects(orderedIds: string[]): Promise<void> {
    this.log('reorderProjects');
    const rank = new Map(orderedIds.map((id, i) => [id, i]));
    const now = new Date().toISOString();
    this.projects.forEach((p) => {
      const r = rank.get(p.id);
      if (r !== undefined) {
        p.order = r;
        p.updatedAt = now;
      }
    });
  }

  // --- siteContent ---
  async getSiteContent<K extends SiteSection>(section: K): Promise<SiteContent[K]> {
    this.log(`getSiteContent:${section}`);
    return clone(this.siteContent[section]);
  }

  async saveSiteContent<K extends SiteSection>(section: K, value: SiteContent[K]): Promise<void> {
    this.log(`saveSiteContent:${section}`);
    this.siteContent[section] = { ...clone(value), updatedAt: new Date().toISOString() };
  }

  // --- media ---
  async uploadMedia(file: File, meta: MediaUploadMeta = {}): Promise<MediaItem> {
    this.log(`uploadMedia:${file.name}`);
    const id = `stub-media-${++this.mediaSeq}`;
    const item: MediaItem = {
      id,
      path: file.name,
      url: typeof URL !== 'undefined' && URL.createObjectURL ? URL.createObjectURL(file) : `stub://${file.name}`,
      alt: meta.alt ?? '',
      uploadedBy: meta.uploadedBy,
      uploadedAt: new Date().toISOString(),
    };
    this.media.push(item);
    return clone(item);
  }

  async listMedia(): Promise<MediaItem[]> {
    this.log('listMedia');
    return clone(this.media);
  }

  // --- users ---
  async listUsers(): Promise<User[]> {
    this.log('listUsers');
    return clone(this.users);
  }

  async setUserRole(uid: string, role: Role): Promise<User> {
    this.log(`setUserRole:${uid}`);
    const user = this.users.find((u) => u.uid === uid);
    if (!user) throw new Error(`No user with uid "${uid}"`);
    user.role = role;
    return clone(user);
  }
}
