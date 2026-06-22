// Project editor (docs/ADMIN_PLAN.md §5): all fields, status/type/zone dropdowns,
// image upload + before/after, short blurb + long body, Save draft (local) vs
// Publish (live via the repository), autosave, and an inline preview of the
// public card. All writes go through ContentRepository.
import { useEffect, useId, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ImagePlus, X } from 'lucide-react';

import { ALL_STATUSES, ALL_TYPES } from '../../content';
import type { Project, ProjectType, Status } from '../../content';
import { zones } from '../../sections/mapData';
import ArchMask from '../../components/ornament/ArchMask';
import { useAdminRepo } from '../AdminRepoContext';
import { useToast } from '../ToastContext';
import ProjectPreviewCard from '../components/ProjectPreviewCard';
import ImageField from '../components/ImageField';
import AssetPicker from '../components/AssetPicker';
import { clearDraft, loadDraft, saveDraft } from '../lib/drafts';
import { emptyProject, hasErrors, slugify, validateProject } from '../lib/projectForm';
import type { FieldErrors } from '../lib/projectForm';
import styles from '../admin.module.css';

function Field({
  label,
  htmlFor,
  required,
  hint,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={htmlFor}>
        {label}
        {required && <abbr title="required"> *</abbr>}
      </label>
      {children}
      {hint && <span className={styles.help}>{hint}</span>}
      {error && (
        <span className={styles.fieldError} role="alert">
          {error}
        </span>
      )}
    </div>
  );
}

export default function ProjectEditorPage() {
  const { id } = useParams();
  const editing = Boolean(id);
  const draftKey = editing ? id! : 'new';

  const { repo } = useAdminRepo();
  const { toast } = useToast();
  const navigate = useNavigate();
  const fid = useId();

  const [form, setForm] = useState<Project | null>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [publishing, setPublishing] = useState(false);
  const [ready, setReady] = useState(false);
  const [savedAt, setSavedAt] = useState<Date | null>(null);
  const [restored, setRestored] = useState<string | null>(null);
  const [pickingImage, setPickingImage] = useState(false);
  const slugEdited = useRef(false);

  // Load (existing project / blank) and restore any local draft.
  useEffect(() => {
    let alive = true;
    (async () => {
      let base: Project;
      if (editing) {
        const existing = await repo.getProject(id!).catch(() => null);
        if (!existing) {
          toast('Project not found.', 'error');
          navigate('/projects');
          return;
        }
        base = existing;
        slugEdited.current = true; // keep the existing slug unless changed
      } else {
        const list = await repo.listProjects().catch(() => []);
        base = emptyProject(list.length);
      }
      if (!alive) return;
      const draft = loadDraft(draftKey);
      setForm(draft?.project ?? base);
      if (draft) setRestored(draft.savedAt);
      setReady(true);
    })();
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editing, id]);

  // Autosave the draft locally (debounced).
  useEffect(() => {
    if (!ready || !form) return;
    const t = window.setTimeout(() => {
      saveDraft(draftKey, form);
      setSavedAt(new Date());
    }, 700);
    return () => window.clearTimeout(t);
  }, [form, ready, draftKey]);

  if (!form) {
    return (
      <main className={styles.page}>
        <p className={styles.muted} role="status">
          Loading…
        </p>
      </main>
    );
  }

  const set = (patch: Partial<Project>) => setForm((f) => (f ? { ...f, ...patch } : f));

  const onName = (name: string) =>
    setForm((f) => (f ? { ...f, name, slug: slugEdited.current ? f.slug : slugify(name) } : f));

  const saveDraftNow = () => {
    saveDraft(draftKey, form);
    setSavedAt(new Date());
    toast('Draft saved on this device.', 'success');
  };

  const discardDraft = async () => {
    clearDraft(draftKey);
    setRestored(null);
    if (editing) {
      const existing = await repo.getProject(id!).catch(() => null);
      if (existing) setForm(existing);
    } else {
      const list = await repo.listProjects().catch(() => []);
      setForm(emptyProject(list.length));
    }
    toast('Draft discarded.', 'info');
  };

  const publish = async () => {
    const errs = validateProject(form);
    setErrors(errs);
    if (hasErrors(errs)) {
      toast('Please fix the highlighted fields.', 'error');
      return;
    }
    setPublishing(true);
    const slug = form.slug || slugify(form.name);
    const finalId = editing ? form.id : form.id || slug || `project-${Date.now()}`;
    const toSave: Project = { ...form, id: finalId, slug };
    try {
      await repo.saveProject(toSave);
      clearDraft(draftKey);
      toast('Published — live on the site.', 'success');
      navigate('/projects');
    } catch {
      toast('Could not publish. Please try again.', 'error');
    } finally {
      setPublishing(false);
    }
  };

  return (
    <main className={styles.page}>
      <ArchMask />
      <Link className={styles.backLink} to="/projects">
        ← Projects
      </Link>
      <h1 className={styles.h1}>{editing ? 'Edit project' : 'New project'}</h1>

      {restored && (
        <div className={styles.notice} role="status">
          Restored your unsaved draft.{' '}
          <button type="button" className={styles.textBtn} onClick={() => void discardDraft()}>
            Discard draft
          </button>
        </div>
      )}

      <div className={styles.editorLayout}>
        {/* ---- Form ---- */}
        <form className={styles.editorForm} onSubmit={(e) => e.preventDefault()}>
          <Field label="Name" htmlFor={`${fid}-name`} required error={errors.name}>
            <input
              id={`${fid}-name`}
              className={styles.input}
              type="text"
              value={form.name}
              onChange={(e) => onName(e.target.value)}
              aria-invalid={Boolean(errors.name)}
            />
          </Field>

          <Field
            label="Slug"
            htmlFor={`${fid}-slug`}
            hint="Used in links and as the record id. Auto-filled from the name."
          >
            <input
              id={`${fid}-slug`}
              className={styles.input}
              type="text"
              value={form.slug}
              onChange={(e) => {
                slugEdited.current = true;
                set({ slug: slugify(e.target.value) });
              }}
            />
          </Field>

          <Field
            label="Neighbourhood / district"
            htmlFor={`${fid}-nbhd`}
            required
            error={errors.neighbourhood}
          >
            <input
              id={`${fid}-nbhd`}
              className={styles.input}
              type="text"
              value={form.neighbourhood}
              onChange={(e) => set({ neighbourhood: e.target.value })}
              aria-invalid={Boolean(errors.neighbourhood)}
            />
          </Field>

          <div className={styles.fieldRow2}>
            <Field label="Status" htmlFor={`${fid}-status`}>
              <select
                id={`${fid}-status`}
                className={styles.input}
                value={form.status}
                onChange={(e) => set({ status: e.target.value as Status })}
              >
                {ALL_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Type" htmlFor={`${fid}-type`}>
              <select
                id={`${fid}-type`}
                className={styles.input}
                value={form.type}
                onChange={(e) => set({ type: e.target.value as ProjectType })}
              >
                {ALL_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </Field>
          </div>

          <Field
            label="Map zone"
            htmlFor={`${fid}-zone`}
            required
            error={errors.zoneId}
            hint="Which district on the heritage map this project sits in."
          >
            <select
              id={`${fid}-zone`}
              className={styles.input}
              value={form.zoneId}
              onChange={(e) => set({ zoneId: e.target.value })}
              aria-invalid={Boolean(errors.zoneId)}
            >
              <option value="">— Choose a zone —</option>
              {zones.map((z) => (
                <option key={z.id} value={z.id}>
                  {z.label} ({z.id})
                </option>
              ))}
            </select>
          </Field>

          <Field label="Funder / partner" htmlFor={`${fid}-funder`} hint="Optional.">
            <input
              id={`${fid}-funder`}
              className={styles.input}
              type="text"
              value={form.funder ?? ''}
              onChange={(e) => set({ funder: e.target.value || undefined })}
            />
          </Field>

          <Field
            label="Short blurb"
            htmlFor={`${fid}-blurb`}
            required
            error={errors.blurb}
            hint="2–3 lines shown on the card and map panel."
          >
            <textarea
              id={`${fid}-blurb`}
              className={styles.input}
              rows={3}
              value={form.blurb}
              onChange={(e) => set({ blurb: e.target.value })}
              aria-invalid={Boolean(errors.blurb)}
            />
          </Field>

          <Field label="Long description" htmlFor={`${fid}-body`} hint="Optional, for future detail views.">
            <textarea
              id={`${fid}-body`}
              className={styles.input}
              rows={5}
              value={form.body ?? ''}
              onChange={(e) => set({ body: e.target.value || undefined })}
            />
          </Field>

          {/* ---- Images ---- */}
          <fieldset className={styles.fieldset}>
            <legend className={styles.legend}>Images</legend>
            {form.images.length > 0 && (
              <ul className={styles.thumbs}>
                {form.images.map((url, i) => (
                  <li key={url} className={styles.thumb}>
                    <img src={url} alt="" />
                    {i === 0 && <span className={styles.thumbBadge}>Card</span>}
                    <button
                      type="button"
                      className={styles.thumbRemove}
                      aria-label="Remove image"
                      onClick={() => set({ images: form.images.filter((_, j) => j !== i) })}
                    >
                      <X size={14} />
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <button
              type="button"
              className={styles.secondaryBtn}
              onClick={() => setPickingImage(true)}
            >
              <ImagePlus size={16} aria-hidden="true" /> Add image
            </button>
            {pickingImage && (
              <AssetPicker
                onChange={(url) => set({ images: [...form.images, url] })}
                onClose={() => setPickingImage(false)}
              />
            )}
          </fieldset>

          {/* ---- Before / after ---- */}
          <fieldset className={styles.fieldset}>
            <legend className={styles.legend}>Before / after (optional)</legend>
            <div className={styles.fieldRow2}>
              <ImageField
                label="Before"
                value={form.beforeImage}
                onChange={(url) => set({ beforeImage: url })}
              />
              <ImageField
                label="After"
                value={form.afterImage}
                onChange={(url) => set({ afterImage: url })}
              />
            </div>
            {errors.beforeAfter && (
              <span className={styles.fieldError} role="alert">
                {errors.beforeAfter}
              </span>
            )}
          </fieldset>

          {/* ---- Actions ---- */}
          <div className={styles.editorActions}>
            <span className={styles.autosave} aria-live="polite">
              {savedAt ? `Draft autosaved ${savedAt.toLocaleTimeString()}` : 'Drafts autosave locally'}
            </span>
            <div className={styles.editorButtons}>
              <button type="button" className={styles.secondaryBtn} onClick={saveDraftNow}>
                Save draft
              </button>
              <button
                type="button"
                className={styles.primaryBtn}
                onClick={() => void publish()}
                disabled={publishing}
              >
                {publishing ? 'Publishing…' : 'Publish'}
              </button>
            </div>
          </div>
        </form>

        {/* ---- Live preview ---- */}
        <aside className={styles.previewPane} aria-label="Card preview">
          <span className={styles.previewLabel}>Public card preview</span>
          <ProjectPreviewCard project={form} />
        </aside>
      </div>
    </main>
  );
}
