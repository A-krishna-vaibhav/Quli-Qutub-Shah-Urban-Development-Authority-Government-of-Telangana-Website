// Social editor: the list of social-media links shown in the footer.
import type { LinkItem } from '../../../content';
import { useSectionEditor } from '../../lib/useSectionEditor';
import SectionEditorShell from '../../components/SectionEditorShell';
import { Field, RepeatableField } from '../../components/fields';
import styles from '../../admin.module.css';

const emptyLink = (): LinkItem => ({ label: '', href: '' });

export default function SocialEditor() {
  const ed = useSectionEditor('social');
  const f = ed.form;

  return (
    <SectionEditorShell
      title="Social"
      intro="Links to the Authority’s social-media profiles. Use a full URL, or “#” as a placeholder until a profile exists."
      state={ed.shell}
    >
      {f && (
        <RepeatableField<LinkItem>
          label="Social links"
          items={f.items}
          onChange={(v) => ed.patch({ items: v })}
          makeEmpty={emptyLink}
          itemTitle={(l, i) => l.label?.trim() || `Link ${i + 1}`}
          addLabel="Add social link"
          renderItem={(item, update) => (
            <div className={styles.fieldRow2}>
              <Field label="Platform" hint="e.g. Instagram">
                <input
                  className={styles.input}
                  value={item.label}
                  onChange={(e) => update({ label: e.target.value })}
                />
              </Field>
              <Field label="URL" hint="Full address, or “#” if not live yet.">
                <input
                  className={styles.input}
                  value={item.href}
                  onChange={(e) => update({ href: e.target.value })}
                />
              </Field>
            </div>
          )}
        />
      )}
    </SectionEditorShell>
  );
}
