// Common chrome for every section editor: back link, title, last-edited line,
// draft-restore notice, the form, and a sticky Save draft / Publish bar. The
// editor passes its fields as children and the shell state from useSectionEditor.
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

import type { SectionShellState } from '../lib/useSectionEditor';
import styles from '../admin.module.css';

function formatWhen(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString(undefined, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function SectionEditorShell({
  title,
  intro,
  state,
  children,
}: {
  title: string;
  intro?: string;
  state: SectionShellState;
  children: ReactNode;
}) {
  const { demo, ready, savedAt, restored, lastEdited, publishing } = state;

  return (
    <main className={styles.page}>
      <Link className={styles.backLink} to="/">
        ← Dashboard
      </Link>
      <h1 className={styles.h1}>{title}</h1>
      {demo && <span className={styles.demoBadge}>Demo mode — changes stay in this tab</span>}
      {intro && <p className={styles.lede}>{intro}</p>}

      {lastEdited.at ? (
        <p className={styles.metaLine}>
          Last published {formatWhen(lastEdited.at)}
          {lastEdited.by ? ` by ${lastEdited.by}` : ''}.
        </p>
      ) : (
        <p className={styles.metaLine}>Not published from the admin yet — showing the built-in text.</p>
      )}

      {restored && (
        <div className={styles.notice} role="status">
          Restored your unsaved draft.{' '}
          <button type="button" className={styles.textBtn} onClick={state.onDiscardDraft}>
            Discard draft
          </button>
        </div>
      )}

      {!ready ? (
        <p className={styles.muted} role="status">
          Loading…
        </p>
      ) : (
        <form className={styles.sectionForm} onSubmit={(e) => e.preventDefault()}>
          {children}

          <div className={styles.editorActions}>
            <span className={styles.autosave} aria-live="polite">
              {savedAt
                ? `Draft autosaved ${savedAt.toLocaleTimeString()}`
                : 'Drafts autosave locally'}
            </span>
            <div className={styles.editorButtons}>
              <button type="button" className={styles.secondaryBtn} onClick={state.onSaveDraft}>
                Save draft
              </button>
              <button
                type="button"
                className={styles.primaryBtn}
                onClick={state.onPublish}
                disabled={publishing}
              >
                {publishing ? 'Publishing…' : 'Publish'}
              </button>
            </div>
          </div>
        </form>
      )}
    </main>
  );
}
