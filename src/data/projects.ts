// Projects gallery data — Design Plan §5.5, §8.3.
// Derived from the 10 monuments (reusing their deck-paraphrased blurbs, images
// and statuses) plus project-specific fields: type, funder, before/after.
// Truthfulness: no invented cost/progress figures — only what the deck supports.
import { monuments } from './monuments';
import type { Monument, Status } from './monuments';

import khursheedOrig from '../assets/Khursheed_Jah_Devdi-orginal.png';
import khursheedNow from '../assets/Khursheed_Jah_Devdi-now.png';

export type { Status };
// "Landmark" is a TYPE (an existing heritage landmark), not a status — so the
// status filter stays Completed / Ongoing / Proposed.
export type ProjectType = 'Monuments' | 'Markets' | 'Riverfront' | 'Landmark';

export interface Project extends Monument {
  type: ProjectType;
  funder?: string;
  before?: string;
  after?: string;
}

interface Extra {
  type: ProjectType;
  funder?: string;
  before?: string;
  after?: string;
}

const extra: Record<string, Extra> = {
  charminar: { type: 'Monuments' },
  mecca: { type: 'Landmark' },
  golconda: { type: 'Monuments' },
  taramati: { type: 'Monuments' },
  khursheed: { type: 'Monuments', before: khursheedOrig, after: khursheedNow },
  sardar: { type: 'Monuments' },
  mahboob: { type: 'Markets' },
  puranapul: { type: 'Riverfront' },
  osmania: { type: 'Riverfront', funder: 'World Monuments Fund' },
  highcourt: { type: 'Riverfront', funder: 'World Monuments Fund' },
};

const allProjects: Project[] = monuments.map((m) => ({ ...m, ...extra[m.id] }));

// Lead the gallery with image-bearing cards; keep the dignified placeholder
// (Taramati, until Taramati_Baradari.png is supplied) out of the first slot.
// Stable partition, so it stays out of first place in filtered views too.
export const projects: Project[] = [
  ...allProjects.filter((p) => p.images.length > 0),
  ...allProjects.filter((p) => p.images.length === 0),
];

// Generate filter chips from the data — valid statuses only (no "Landmark"),
// and only options actually present (so chips never render empty).
const STATUS_ORDER: Status[] = ['Completed', 'Ongoing', 'Proposed'];
const TYPE_ORDER: ProjectType[] = ['Monuments', 'Markets', 'Riverfront', 'Landmark'];

export const PROJECT_STATUSES: Status[] = STATUS_ORDER.filter((s) =>
  projects.some((p) => p.status === s),
);
export const PROJECT_TYPES: ProjectType[] = TYPE_ORDER.filter((t) =>
  projects.some((p) => p.type === t),
);
