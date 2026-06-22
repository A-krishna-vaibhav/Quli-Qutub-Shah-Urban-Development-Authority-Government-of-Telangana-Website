// Contact editor: address lines, repeatable phone rows, email, the map embed,
// and the department links.
import type { ContactContent, LinkItem } from '../../../content';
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
import styles from '../../admin.module.css';

const emptyLink = (): LinkItem => ({ label: '', href: '' });

const validate = (v: ContactContent): string | null => {
  if (v.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) {
    return 'Enter a valid email address (or leave it blank).';
  }
  return null;
};

export default function ContactEditor() {
  const ed = useSectionEditor('contact', { validate });
  const f = ed.form;

  return (
    <SectionEditorShell
      title="Contact"
      intro="How visitors reach the Authority — address, phone, email and the office map."
      state={ed.shell}
    >
      {f && (
        <>
          <TextField label="Eyebrow" value={f.eyebrow} onChange={(v) => ed.patch({ eyebrow: v })} max={32} />
          <EmphTitleField label="Heading" value={f.title} onChange={(v) => ed.patch({ title: v })} />
          <TextAreaField
            label="Intro"
            value={f.intro}
            onChange={(v) => ed.patch({ intro: v })}
            rows={2}
            max={240}
          />
          <TextField
            label="Email"
            value={f.email}
            onChange={(v) => ed.patch({ email: v })}
            type="email"
            hint="The public enquiries inbox. Verify it’s correct before publishing."
          />
          <StringListField
            label="Phone numbers"
            hint="One number per row. Leave empty if there is no public phone line."
            values={f.phones}
            onChange={(v) => ed.patch({ phones: v })}
            addLabel="Add phone number"
            itemNoun="number"
            placeholder="+91 …"
          />
          <StringListField
            label="Address lines"
            hint="One line per row, in postal order."
            values={f.addressLines}
            onChange={(v) => ed.patch({ addressLines: v })}
            addLabel="Add address line"
            itemNoun="line"
          />
          <TextAreaField
            label="Map embed URL"
            value={f.mapEmbedUrl}
            onChange={(v) => ed.patch({ mapEmbedUrl: v })}
            hint="The src URL for the embedded map (e.g. an OpenStreetMap export link)."
            rows={2}
          />
          <TextField
            label="Map title"
            value={f.mapTitle}
            onChange={(v) => ed.patch({ mapTitle: v })}
            hint="Accessible title for the map frame."
          />
          <TextField
            label="Map caption"
            value={f.mapNote}
            onChange={(v) => ed.patch({ mapNote: v })}
            hint="Short note shown under the map."
          />
          <RepeatableField<LinkItem>
            label="Department links"
            hint="Links to related government departments."
            items={f.departments}
            onChange={(v) => ed.patch({ departments: v })}
            makeEmpty={emptyLink}
            itemTitle={(l, i) => l.label?.trim() || `Link ${i + 1}`}
            addLabel="Add department"
            renderItem={(item, update) => (
              <div className={styles.fieldRow2}>
                <Field label="Label">
                  <input
                    className={styles.input}
                    value={item.label}
                    onChange={(e) => update({ label: e.target.value })}
                  />
                </Field>
                <Field label="URL" hint="Full address, e.g. https://…">
                  <input
                    className={styles.input}
                    type="url"
                    value={item.href}
                    onChange={(e) => update({ href: e.target.value })}
                  />
                </Field>
              </div>
            )}
          />
        </>
      )}
    </SectionEditorShell>
  );
}
