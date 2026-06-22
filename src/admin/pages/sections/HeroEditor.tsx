// Hero editor: eyebrow, the headline lines + gilded accent line, subhead, and
// the two call-to-action buttons.
import { useSectionEditor } from '../../lib/useSectionEditor';
import SectionEditorShell from '../../components/SectionEditorShell';
import { CtaField, StringListField, TextAreaField, TextField } from '../../components/fields';

export default function HeroEditor() {
  const ed = useSectionEditor('hero');
  const f = ed.form;

  return (
    <SectionEditorShell
      title="Hero"
      intro="The opening banner — the first thing visitors read. Keep it short and confident."
      state={ed.shell}
    >
      {f && (
        <>
          <TextField
            label="Eyebrow"
            value={f.eyebrow}
            onChange={(v) => ed.patch({ eyebrow: v })}
            hint="Small label above the headline."
            max={32}
          />
          <StringListField
            label="Headline lines"
            hint="Each line stacks above the gilded accent line. One or two short lines work best."
            values={f.headlineLines}
            onChange={(v) => ed.patch({ headlineLines: v })}
            addLabel="Add line"
            itemNoun="line"
            min={1}
          />
          <TextField
            label="Accent line"
            value={f.headlineAccent}
            onChange={(v) => ed.patch({ headlineAccent: v })}
            hint="The final, gilded line of the headline."
            max={28}
            required
          />
          <TextAreaField
            label="Sub-headline"
            value={f.subhead}
            onChange={(v) => ed.patch({ subhead: v })}
            hint="One or two sentences under the headline."
            rows={3}
            max={180}
          />
          <CtaField
            label="Primary button"
            value={f.primaryCta}
            onChange={(v) => ed.patch({ primaryCta: v })}
          />
          <CtaField
            label="Secondary button"
            value={f.secondaryCta}
            onChange={(v) => ed.patch({ secondaryCta: v })}
          />
          <TextField
            label="Background image — alt text"
            value={f.imageAlt}
            onChange={(v) => ed.patch({ imageAlt: v })}
            hint="Describes the hero photo for screen readers."
          />
        </>
      )}
    </SectionEditorShell>
  );
}
