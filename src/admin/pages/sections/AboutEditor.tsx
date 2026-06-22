// About editor: mission statement, supporting paragraphs, the pull-quote, and
// the archive plates (image + alt + caption).
import type { ArchivePlate } from '../../../content';
import { useSectionEditor } from '../../lib/useSectionEditor';
import SectionEditorShell from '../../components/SectionEditorShell';
import {
  EmphTitleField,
  Field,
  RepeatableField,
  StringListField,
  TextAreaField,
  TextField,
} from '../../components/fields';
import ImageField from '../../components/ImageField';
import styles from '../../admin.module.css';

const emptyPlate = (): ArchivePlate => ({ src: '', alt: '', caption: '' });

export default function AboutEditor() {
  const ed = useSectionEditor('about');
  const f = ed.form;

  return (
    <SectionEditorShell
      title="About"
      intro="Who the Authority is — the mission, the supporting text, and the archive imagery."
      state={ed.shell}
    >
      {f && (
        <>
          <TextField
            label="Eyebrow"
            value={f.eyebrow}
            onChange={(v) => ed.patch({ eyebrow: v })}
            hint="Small label above the mission."
            max={32}
          />
          <EmphTitleField
            label="Mission statement"
            value={f.mission}
            onChange={(v) => ed.patch({ mission: v })}
            hint="One sentence; the middle phrase is emphasised."
          />
          <StringListField
            label="Supporting paragraphs"
            hint="The body text under the mission. One block per paragraph."
            values={f.support}
            onChange={(v) => ed.patch({ support: v })}
            multiline
            addLabel="Add paragraph"
            itemNoun="paragraph"
            min={1}
          />
          <fieldset className={styles.fieldset}>
            <legend className={styles.legend}>Pull-quote</legend>
            <div className={styles.repeatItemBody}>
              <TextAreaField
                label="Quote"
                value={f.pullquote.text}
                onChange={(v) => ed.patch({ pullquote: { ...f.pullquote, text: v } })}
                rows={2}
                max={160}
              />
              <TextField
                label="Caption"
                value={f.pullquote.caption}
                onChange={(v) => ed.patch({ pullquote: { ...f.pullquote, caption: v } })}
                hint="Who or what the quote is attributed to."
              />
            </div>
          </fieldset>
          <TextField
            label="Archive eyebrow"
            value={f.archiveEyebrow}
            onChange={(v) => ed.patch({ archiveEyebrow: v })}
            hint="Small label above the archive plates."
            max={32}
          />
          <RepeatableField<ArchivePlate>
            label="Archive plates"
            hint="Historic images shown beside the text. Each needs alt text and a caption."
            items={f.archive}
            onChange={(v) => ed.patch({ archive: v })}
            makeEmpty={emptyPlate}
            itemTitle={(a, i) => a.caption?.trim() || `Plate ${i + 1}`}
            addLabel="Add plate"
            renderItem={(item, update) => (
              <>
                <ImageField
                  label="Image"
                  value={item.src || undefined}
                  onChange={(url) => update({ src: url ?? '' })}
                />
                <Field label="Alt text" hint="Describe the image for screen readers.">
                  <input
                    className={styles.input}
                    value={item.alt}
                    onChange={(e) => update({ alt: e.target.value })}
                  />
                </Field>
                <Field label="Caption" hint="Shown under the image.">
                  <input
                    className={styles.input}
                    value={item.caption}
                    onChange={(e) => update({ caption: e.target.value })}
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
