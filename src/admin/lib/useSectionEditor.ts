// Shared state machine behind every siteContent section editor (hero, stats,
// contact, …). It loads the live value from the ContentRepository (falling back
// to the baked-in default if the backend is unreachable), autosaves an on-device
// draft, and publishes via repo.saveSiteContent — stamping last-edited metadata.
// All reads/writes go through the repository, never Firebase directly.
import { useEffect, useRef, useState } from 'react';

import { defaultSiteContent } from '../../content';
import type { SiteContent, SiteSection } from '../../content';
import { useAdminAuth } from '../AdminAuthContext';
import { useAdminRepo } from '../AdminRepoContext';
import { useToast } from '../ToastContext';
import { clearSectionDraft, loadSectionDraft, saveSectionDraft } from './drafts';

export interface LastEdited {
  at?: string;
  by?: string;
}

/** Props the SectionEditorShell needs — returned ready to spread. */
export interface SectionShellState {
  demo: boolean;
  ready: boolean;
  savedAt: Date | null;
  restored: string | null;
  lastEdited: LastEdited;
  publishing: boolean;
  onSaveDraft: () => void;
  onDiscardDraft: () => void;
  onPublish: () => void;
}

export interface SectionEditor<K extends SiteSection> {
  form: SiteContent[K] | null;
  /** Shallow-merge a patch into the section value. */
  patch: (p: Partial<SiteContent[K]>) => void;
  setForm: (value: SiteContent[K]) => void;
  shell: SectionShellState;
}

export function useSectionEditor<K extends SiteSection>(
  section: K,
  opts: { validate?: (value: SiteContent[K]) => string | null } = {},
): SectionEditor<K> {
  const { repo, demo } = useAdminRepo();
  const { profile } = useAdminAuth();
  const { toast } = useToast();

  const [form, setFormState] = useState<SiteContent[K] | null>(null);
  const [ready, setReady] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [savedAt, setSavedAt] = useState<Date | null>(null);
  const [restored, setRestored] = useState<string | null>(null);
  // Only a real edit should create/refresh a draft — merely opening an editor
  // must not write a phantom draft (which would then claim to be "restored").
  const dirty = useRef(false);

  // Load live content (or the offline default), then restore any local draft.
  useEffect(() => {
    let alive = true;
    (async () => {
      let base: SiteContent[K];
      try {
        base = await repo.getSiteContent(section);
      } catch {
        base = defaultSiteContent[section];
      }
      if (!alive) return;
      const draft = loadSectionDraft<SiteContent[K]>(section);
      setFormState(draft?.value ?? base);
      if (draft) setRestored(draft.savedAt);
      setReady(true);
    })();
    return () => {
      alive = false;
    };
  }, [repo, section]);

  // Autosave the draft locally (debounced) — but only once the user has edited.
  useEffect(() => {
    if (!ready || !form || !dirty.current) return;
    const t = window.setTimeout(() => {
      saveSectionDraft(section, form);
      setSavedAt(new Date());
    }, 700);
    return () => window.clearTimeout(t);
  }, [form, ready, section]);

  const patch = (p: Partial<SiteContent[K]>) => {
    dirty.current = true;
    setFormState((f) => (f ? { ...f, ...p } : f));
  };

  const setForm = (value: SiteContent[K]) => {
    dirty.current = true;
    setFormState(value);
  };

  const saveDraftNow = () => {
    if (!form) return;
    saveSectionDraft(section, form);
    setSavedAt(new Date());
    toast('Draft saved on this device.', 'success');
  };

  const discardDraft = async () => {
    clearSectionDraft(section);
    setRestored(null);
    dirty.current = false;
    try {
      setFormState(await repo.getSiteContent(section));
    } catch {
      setFormState(defaultSiteContent[section]);
    }
    toast('Draft discarded.', 'info');
  };

  const publish = async () => {
    if (!form) return;
    const err = opts.validate?.(form);
    if (err) {
      toast(err, 'error');
      return;
    }
    setPublishing(true);
    const stamped = {
      ...form,
      updatedAt: new Date().toISOString(),
      updatedBy: profile?.email || profile?.name || 'admin',
    } as SiteContent[K];
    try {
      await repo.saveSiteContent(section, stamped);
      clearSectionDraft(section);
      dirty.current = false;
      setFormState(stamped);
      setRestored(null);
      toast('Published — live on the site.', 'success');
    } catch {
      toast('Could not publish. Please try again.', 'error');
    } finally {
      setPublishing(false);
    }
  };

  const lastEdited: LastEdited = {
    at: form?.updatedAt,
    by: form?.updatedBy,
  };

  return {
    form,
    patch,
    setForm,
    shell: {
      demo,
      ready,
      savedAt,
      restored,
      lastEdited,
      publishing,
      onSaveDraft: saveDraftNow,
      onDiscardDraft: () => void discardDraft(),
      onPublish: () => void publish(),
    },
  };
}
