// Properties editor: the venue blocks (with amenities), the rules text, and the
// heritage-retail strip.
import type { PropertyVenue } from '../../../content';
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

const emptyVenue = (): PropertyVenue => ({ id: '', name: '', text: '', amenities: [] });

export default function PropertiesEditor() {
  const ed = useSectionEditor('properties');
  const f = ed.form;

  return (
    <SectionEditorShell
      title="Properties"
      intro="Public grounds and green spaces in the Authority’s care. Showcase only — no booking or payment is offered on the site."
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
          <RepeatableField<PropertyVenue>
            label="Venues"
            hint="Each venue has a name, a description and a list of amenities."
            items={f.venues}
            onChange={(v) => ed.patch({ venues: v })}
            makeEmpty={emptyVenue}
            itemTitle={(v, i) => v.name?.trim() || `Venue ${i + 1}`}
            addLabel="Add venue"
            renderItem={(item, update) => (
              <>
                <div className={styles.fieldRow2}>
                  <Field label="Name">
                    <input
                      className={styles.input}
                      value={item.name}
                      onChange={(e) => update({ name: e.target.value })}
                    />
                  </Field>
                  <Field label="Id" hint="A short slug used internally. Lower-case, no spaces.">
                    <input
                      className={styles.input}
                      value={item.id}
                      onChange={(e) => update({ id: e.target.value })}
                    />
                  </Field>
                </div>
                <Field label="Description">
                  <textarea
                    className={styles.input}
                    rows={3}
                    value={item.text}
                    onChange={(e) => update({ text: e.target.value })}
                  />
                </Field>
                <StringListField
                  label="Amenities"
                  values={item.amenities}
                  onChange={(a) => update({ amenities: a })}
                  addLabel="Add amenity"
                  itemNoun="amenity"
                />
              </>
            )}
          />
          <TextField
            label="Rules summary"
            value={f.rulesSummary}
            onChange={(v) => ed.patch({ rulesSummary: v })}
            hint="Short heading for the rules block."
            max={40}
          />
          <TextAreaField
            label="Rules text"
            value={f.rulesBody}
            onChange={(v) => ed.patch({ rulesBody: v })}
            rows={4}
            max={420}
          />
          <TextAreaField
            label="Rules note"
            value={f.rulesNote}
            onChange={(v) => ed.patch({ rulesNote: v })}
            hint="The emphasised caveat under the rules."
            rows={2}
            max={220}
          />
          <TextField
            label="Shops eyebrow"
            value={f.shopsEyebrow}
            onChange={(v) => ed.patch({ shopsEyebrow: v })}
            max={32}
          />
          <TextField
            label="Shops heading"
            value={f.shopsName}
            onChange={(v) => ed.patch({ shopsName: v })}
            max={60}
          />
          <TextAreaField
            label="Shops text"
            value={f.shopsText}
            onChange={(v) => ed.patch({ shopsText: v })}
            rows={4}
            max={420}
          />
          <ImageField
            label="Shops image"
            value={f.shopsImage || undefined}
            onChange={(url) => ed.patch({ shopsImage: url ?? '' })}
          />
          <TextField
            label="Shops image — alt text"
            value={f.shopsImageAlt}
            onChange={(v) => ed.patch({ shopsImageAlt: v })}
            hint="Describes the shops photo for screen readers."
          />
        </>
      )}
    </SectionEditorShell>
  );
}
