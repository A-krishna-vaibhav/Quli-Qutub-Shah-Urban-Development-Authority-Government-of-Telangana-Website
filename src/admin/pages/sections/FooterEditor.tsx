// Footer editor: the tagline, the office address lines, and the credits.
import { useSectionEditor } from '../../lib/useSectionEditor';
import SectionEditorShell from '../../components/SectionEditorShell';
import { StringListField, TextAreaField, TextField } from '../../components/fields';

export default function FooterEditor() {
  const ed = useSectionEditor('footer');
  const f = ed.form;

  return (
    <SectionEditorShell
      title="Footer"
      intro="The closing band — tagline, office address and credits."
      state={ed.shell}
    >
      {f && (
        <>
          <TextAreaField
            label="Tagline"
            value={f.tagline}
            onChange={(v) => ed.patch({ tagline: v })}
            hint="The line that closes the page."
            rows={2}
            max={160}
          />
          <StringListField
            label="Office address"
            hint="One line per row, in postal order."
            values={f.officeLines}
            onChange={(v) => ed.patch({ officeLines: v })}
            addLabel="Add address line"
            itemNoun="line"
          />
          <TextField
            label="Copyright holder"
            value={f.copyrightHolder}
            onChange={(v) => ed.patch({ copyrightHolder: v })}
            hint="Shown next to the © year."
          />
          <TextField
            label="Credit"
            value={f.credit}
            onChange={(v) => ed.patch({ credit: v })}
            hint="A small closing credit line."
          />
        </>
      )}
    </SectionEditorShell>
  );
}
