// Heritage editor: the section intro and the overview text shown beside the
// interactive map. The map geometry itself stays in code.
import { useSectionEditor } from '../../lib/useSectionEditor';
import SectionEditorShell from '../../components/SectionEditorShell';
import { EmphTitleField, TextAreaField, TextField } from '../../components/fields';

export default function HeritageEditor() {
  const ed = useSectionEditor('heritage');
  const f = ed.form;

  return (
    <SectionEditorShell
      title="Heritage"
      intro="The heritage introduction and the map’s overview text. The map districts and shapes are fixed in code — only the wording is editable here."
      state={ed.shell}
    >
      {f && (
        <>
          <TextField
            label="Eyebrow"
            value={f.eyebrow}
            onChange={(v) => ed.patch({ eyebrow: v })}
            hint="Small label above the heading."
            max={32}
          />
          <EmphTitleField
            label="Heading"
            value={f.title}
            onChange={(v) => ed.patch({ title: v })}
          />
          <TextAreaField
            label="Intro"
            value={f.intro}
            onChange={(v) => ed.patch({ intro: v })}
            hint="The paragraph that opens the heritage section."
            rows={3}
            max={320}
          />
          <TextField
            label="Map eyebrow"
            value={f.mapEyebrow}
            onChange={(v) => ed.patch({ mapEyebrow: v })}
            hint="Small label above the map panel."
            max={32}
          />
          <TextField
            label="Map title"
            value={f.mapTitle}
            onChange={(v) => ed.patch({ mapTitle: v })}
            max={60}
          />
          <TextAreaField
            label="Map text"
            value={f.mapText}
            onChange={(v) => ed.patch({ mapText: v })}
            hint="The overview shown before a district is selected."
            rows={3}
            max={260}
          />
          <TextField
            label="Map prompt"
            value={f.mapPrompt}
            onChange={(v) => ed.patch({ mapPrompt: v })}
            hint="The hint inviting visitors to pick a district."
            max={80}
          />
          <TextField
            label="Browse-all label"
            value={f.browseLabel}
            onChange={(v) => ed.patch({ browseLabel: v })}
            hint="Text of the link to the full project list."
            max={40}
          />
        </>
      )}
    </SectionEditorShell>
  );
}
