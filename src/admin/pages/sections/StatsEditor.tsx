// Stats editor: the headline eyebrow and the figure cards. Each card is a number
// (with optional prefix/suffix) plus a label and an optional note.
import type { StatItem } from '../../../content';
import { useSectionEditor } from '../../lib/useSectionEditor';
import SectionEditorShell from '../../components/SectionEditorShell';
import { Field, RepeatableField, TextField } from '../../components/fields';
import styles from '../../admin.module.css';

const emptyStat = (): StatItem => ({ value: null, label: '' });

export default function StatsEditor() {
  const ed = useSectionEditor('stats');
  const f = ed.form;

  return (
    <SectionEditorShell
      title="Stats"
      intro="The headline figures. Each counts up once as it scrolls into view. Every number must be true and verifiable."
      state={ed.shell}
    >
      {f && (
        <>
          <TextField
            label="Eyebrow"
            value={f.eyebrow}
            onChange={(v) => ed.patch({ eyebrow: v })}
            hint="Small label above the figures."
            max={32}
          />
          <RepeatableField<StatItem>
            label="Figures"
            hint="Four figures is the intended layout. The number counts up; prefix/suffix sit either side of it."
            items={f.items}
            onChange={(v) => ed.patch({ items: v })}
            makeEmpty={emptyStat}
            itemTitle={(s, i) => s.label?.trim() || `Figure ${i + 1}`}
            addLabel="Add figure"
            renderItem={(item, update) => (
              <>
                <div className={styles.fieldRow2}>
                  <Field label="Prefix" hint="Optional, e.g. “Since ”.">
                    <input
                      className={styles.input}
                      value={item.prefix ?? ''}
                      onChange={(e) => update({ prefix: e.target.value || undefined })}
                    />
                  </Field>
                  <Field label="Suffix" hint="Optional, e.g. “+”.">
                    <input
                      className={styles.input}
                      value={item.suffix ?? ''}
                      onChange={(e) => update({ suffix: e.target.value || undefined })}
                    />
                  </Field>
                </div>
                <Field label="Number" hint="Leave blank for a text-only figure.">
                  <input
                    className={styles.input}
                    type="number"
                    inputMode="numeric"
                    value={item.value ?? ''}
                    onChange={(e) =>
                      update({ value: e.target.value === '' ? null : Number(e.target.value) })
                    }
                  />
                </Field>
                <Field label="Label" hint="What the figure measures.">
                  <textarea
                    className={styles.input}
                    rows={2}
                    value={item.label}
                    onChange={(e) => update({ label: e.target.value })}
                  />
                </Field>
                <Field label="Note" hint="Optional small print under the label.">
                  <input
                    className={styles.input}
                    value={item.note ?? ''}
                    onChange={(e) => update({ note: e.target.value || undefined })}
                  />
                </Field>
              </>
            )}
          />
        </>
      )}
    </SectionEditorShell>
  );
}
