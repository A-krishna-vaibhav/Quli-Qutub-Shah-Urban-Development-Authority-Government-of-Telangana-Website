// The single data-layer abstraction (docs/ADMIN_PLAN.md §2). EVERY read/write of
// editable content — public site and the future admin alike — goes through this
// interface, never through Firebase/Storage/Auth directly. Swapping backends
// (Firebase ↔ self-hosted REST) means writing a new adapter, nothing else.
//
// All methods are async so the same contract fits an in-memory seed, Firestore,
// or a REST backend. The InMemoryContentRepository below is the default; a
// FirebaseContentRepository / RestContentRepository can be dropped in later.
import type {
  MediaItem,
  Project,
  Role,
  SiteContent,
  SiteSection,
  User,
} from './types';

export interface MediaUploadMeta {
  alt?: string;
  uploadedBy?: string;
}

export interface ContentRepository {
  // --- projects (direct-publish: every saved project is live) ---
  listProjects(): Promise<Project[]>;
  getProject(id: string): Promise<Project | null>;
  saveProject(project: Project): Promise<Project>;
  deleteProject(id: string): Promise<void>;
  /** Persist a new display order from a list of project ids (first = order 0). */
  reorderProjects(orderedIds: string[]): Promise<void>;

  // --- siteContent (singletons, keyed by section) ---
  getSiteContent<K extends SiteSection>(section: K): Promise<SiteContent[K]>;
  saveSiteContent<K extends SiteSection>(section: K, value: SiteContent[K]): Promise<void>;

  // --- media ---
  uploadMedia(file: File, meta?: MediaUploadMeta): Promise<MediaItem>;
  listMedia(): Promise<MediaItem[]>;

  // --- users ---
  listUsers(): Promise<User[]>;
  setUserRole(uid: string, role: Role): Promise<User>;
}
