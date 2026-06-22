// Tourist info editor: the trails (image + name + text), ticketing notes, and
// the outbound planning links.
import type { LinkItem, TrailItem } from '../../../content';
import { useSectionEditor } from '../../lib/useSectionEditor';
import SectionEditorShell from '../../components/SectionEditorShell';
import {
  EmphTitleField,
  Field,
  RepeatableField,
  TextAreaField,
  TextField,
} from '../../components/fields';
import ImageField from '../../components/ImageField';
import styles from '../../admin.module.css';

const emptyTrail = (): TrailItem => ({ src: '', name: '', text: '' });
const emptyLink = (): LinkItem => ({ label: '', href: '' });

export default function TouristEditor() {
  const ed = useSectionEditor('tourist');
  const f = ed.form;

  return (
    <SectionEditorShell
      title="Tourist Info"
      intro="Walking trails, ticketing notes and the official links visitors use to plan."
      state={ed.shell}
    >
      {f && (
        <>
          <TextField
            label="Eyebrow"
            value={f.eyebrow}
            onChange={(v) => ed.patch({ eyebrow: v })}
            max={32}
          />
          <EmphTitleField label="Heading" value={f.title} onChange={(v) => ed.patch({ title: v })} />
          <TextAreaField
            label="Intro"
            value={f.intro}
            onChange={(v) => ed.patch({ intro: v })}
            rows={2}
            max={220}
          />
          <RepeatableField<TrailItem>
            label="Trails"
            hint="Each trail has a photo, a name and a short description."
            items={f.trails}
            onChange={(v) => ed.patch({ trails: v })}
            makeEmpty={emptyTrail}
            itemTitle={(t, i) => t.name?.trim() || `Trail ${i + 1}`}
            addLabel="Add trail"
            renderItem={(item, update) => (
              <>
                <ImageField
                  label="Photo"
                  value={item.src || undefined}
                  onChange={(url) => update({ src: url ?? '' })}
                />
                <Field label="Name">
                  <input
                    className={styles.input}
                    value={item.name}
                    onChange={(e) => update({ name: e.target.value })}
                  />
                </Field>
                <Field label="Description">
                  <textarea
                    className={styles.input}
                    rows={3}
                    value={item.text}
                    onChange={(e) => update({ text: e.target.value })}
                  />
                </Field>
              </>
            )}
          />
          <TextField
            label="Ticketing heading"
            value={f.ticketingHead}
            onChange={(v) => ed.patch({ ticketingHead: v })}
            max={40}
          />
          <TextAreaField
            label="Ticketing text"
            value={f.ticketingBody}
            onChange={(v) => ed.patch({ ticketingBody: v })}
            hint="Timings and ticketing guidance. Confirm details are current before publishing."
            rows={4}
            max={420}
          />
          <TextField
            label="Links heading"
            value={f.linksHead}
            onChange={(v) => ed.patch({ linksHead: v })}
            max={40}
          />
          <RepeatableField<LinkItem>
            label="Planning links"
            hint="Outbound links to official tourism resources."
            items={f.links}
            onChange={(v) => ed.patch({ links: v })}
            makeEmpty={emptyLink}
            itemTitle={(l, i) => l.label?.trim() || `Link ${i + 1}`}
            addLabel="Add link"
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
