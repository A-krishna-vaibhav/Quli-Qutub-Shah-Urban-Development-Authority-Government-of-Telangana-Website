// Local (on-device) drafts. Per the direct-publish model the live store only ever
// holds published content; "Save draft" / autosave keep work-in-progress in
// localStorage so nothing is lost before an editor hits Publish.
import type { Project } from '../../content';

const key = (id: string) => `qqsuda:admin:projectDraft:${id || 'new'}`;

export interface DraftRecord {
  project: Project;
  savedAt: string;
}

export function saveDraft(id: string, project: Project): void {
  try {
    localStorage.setItem(key(id), JSON.stringify({ project, savedAt: new Date().toISOString() }));
  } catch {
    /* storage unavailable / full — drafts are best-effort */
  }
}

export function loadDraft(id: string): DraftRecord | null {
  try {
    const raw = localStorage.getItem(key(id));
    return raw ? (JSON.parse(raw) as DraftRecord) : null;
  } catch {
    return null;
  }
}

export function clearDraft(id: string): void {
  try {
    localStorage.removeItem(key(id));
  } catch {
    /* ignore */
  }
}

/* ----------------------------------------------------- siteContent section drafts */
// Same on-device draft model, generalised for the section editors (hero, stats,
// contact, …). Each section gets its own slot so an unfinished edit survives a
// reload until the editor hits Publish.

const sectionKey = (section: string) => `qqsuda:admin:sectionDraft:${section}`;

export interface SectionDraftRecord<T> {
  value: T;
  savedAt: string;
}

export function saveSectionDraft<T>(section: string, value: T): void {
  try {
    localStorage.setItem(
      sectionKey(section),
      JSON.stringify({ value, savedAt: new Date().toISOString() }),
    );
  } catch {
    /* storage unavailable / full — drafts are best-effort */
  }
}

export function loadSectionDraft<T>(section: string): SectionDraftRecord<T> | null {
  try {
    const raw = localStorage.getItem(sectionKey(section));
    return raw ? (JSON.parse(raw) as SectionDraftRecord<T>) : null;
  } catch {
    return null;
  }
}

export function clearSectionDraft(section: string): void {
  try {
    localStorage.removeItem(sectionKey(section));
  } catch {
    /* ignore */
  }
}
