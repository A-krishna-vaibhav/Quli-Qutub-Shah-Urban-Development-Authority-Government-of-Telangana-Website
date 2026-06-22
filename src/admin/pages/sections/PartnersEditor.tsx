// Partners editor: the partner institutions, each with a name and an optional
// logo upload.
import type { PartnerItem } from '../../../content';
import { useSectionEditor } from '../../lib/useSectionEditor';
import SectionEditorShell from '../../components/SectionEditorShell';
import { Field, RepeatableField, TextAreaField, TextField } from '../../components/fields';
import ImageField from '../../components/ImageField';
import styles from '../../admin.module.css';

const emptyPartner = (): PartnerItem => ({ name: '' });

export default function PartnersEditor() {
  const ed = useSectionEditor('partners');
  const f = ed.form;

  return (
    <SectionEditorShell
      title="Partners"
      intro="The institutions QQSUDA works with. A logo is optional — without one, the name is shown as text."
      state={ed.shell}
    >
      {f && (
        <>
          <TextField label="Eyebrow" value={f.eyebrow} onChange={(v) => ed.patch({ eyebrow: v })} max={32} />
          <TextAreaField
            label="Intro"
            value={f.intro}
            onChange={(v) => ed.patch({ intro: v })}
            rows={2}
            max={240}
          />
          <RepeatableField<PartnerItem>
            label="Partners"
            items={f.items}
            onChange={(v) => ed.patch({ items: v })}
            makeEmpty={emptyPartner}
            itemTitle={(p, i) => p.name?.trim() || `Partner ${i + 1}`}
            addLabel="Add partner"
            renderItem={(item, update) => (
              <>
                <Field label="Name">
                  <input
                    className={styles.input}
                    value={item.name}
                    onChange={(e) => update({ name: e.target.value })}
                  />
                </Field>
                <ImageField
                  label="Logo (optional)"
                  value={item.logoPath}
                  onChange={(url) => update({ logoPath: url })}
                  variant="logo"
                />
              </>
            )}
          />
        </>
      )}
    </SectionEditorShell>
  );
}
