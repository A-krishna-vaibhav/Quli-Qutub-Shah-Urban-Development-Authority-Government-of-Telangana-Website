// Publishing panel (static site): edits live in this browser; Export downloads the
// committable content file, Import loads one back, Revert discards local edits.
import { useRef } from 'react';
import { Download, RotateCcw, Upload } from 'lucide-react';

import { clearLocalContent, exportContentJson, hasLocalEdits, importContentJson } from '../../content';
import { useToast } from '../ToastContext';
import styles from '../admin.module.css';

export default function PublishPanel() {
  const { toast } = useToast();
  const fileRef = useRef<HTMLInputElement>(null);

  const download = () => {
    const blob = new Blob([exportContentJson()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'published.json';
    a.click();
    URL.revokeObjectURL(url);
    toast('Downloaded published.json — commit it to publish.', 'success');
  };

  const onImport = async (file: File | null) => {
    if (!file) return;
    try {
      importContentJson(await file.text());
      toast('Imported. Reloading…', 'success');
      window.setTimeout(() => window.location.reload(), 700);
    } catch (e) {
      toast(e instanceof Error ? e.message : 'Could not import that file.', 'error');
    }
  };

  const revert = () => {
    clearLocalContent();
    toast('Reverted to the published content. Reloading…', 'info');
    window.setTimeout(() => window.location.reload(), 700);
  };

  return (
    <section className={styles.publish} aria-labelledby="publish-heading">
      <h2 id="publish-heading" className={styles.publishTitle}>
        Publishing
      </h2>
      <p className={styles.publishText}>
        Your edits are saved in <strong>this browser</strong>. To make them live for everyone:
        <strong> Export</strong> the content file, replace{' '}
        <code>src/content/published.json</code> in the project, then rebuild &amp; redeploy.
        {hasLocalEdits() ? ' You have local edits not yet exported.' : ''}
      </p>
      <div className={styles.publishActions}>
        <button type="button" className={styles.primaryBtn} onClick={download}>
          <Download size={16} aria-hidden="true" /> Export content
        </button>
        <button
          type="button"
          className={styles.secondaryBtn}
          onClick={() => fileRef.current?.click()}
        >
          <Upload size={16} aria-hidden="true" /> Import file
        </button>
        <button type="button" className={styles.secondaryBtn} onClick={revert}>
          <RotateCcw size={16} aria-hidden="true" /> Revert local edits
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          hidden
          onChange={(e) => void onImport(e.target.files?.[0] ?? null)}
        />
      </div>
    </section>
  );
}
