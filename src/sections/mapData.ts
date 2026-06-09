// Map geometry — backed by the REAL Hyderabad (GHMC) boundary.
//
// The silhouette, river and the 10 Voronoi-clipped zone cells live in
// ./mapData.hyderabad (ZONE_GEO keyed by the monument ids in data/monuments.ts).
// HeritageMap consumes only this module; this file just shapes ZONE_GEO into the
// `zones` array the component already expects and re-exports the raw geometry.
import { MUSI, SILHOUETTE, VIEWBOX, ZONE_GEO } from './mapData.hyderabad';

export { MUSI, SILHOUETTE, VIEWBOX };

export interface Zone {
  id: string;
  label: string;
  d: string;
  x: number; // marker anchor (cx)
  y: number; // marker anchor (cy)
  lx: number; // label x
  ly: number; // label y
}

// Per-zone label nudges off the dome marker (tuned for the GHMC geometry).
const LABEL_OFFSET: Record<string, [number, number]> = {
  golconda: [0, 26],
  osmania: [0, 24],
  khursheed: [0, 26],
  taramati: [-2, 26],
  highcourt: [0, 26],
  mahboob: [0, 26],
  puranapul: [0, 26],
  charminar: [0, 24],
  sardar: [0, 24],
  mecca: [0, 24],
};

// Iteration order = tab / arrow-key order (west → centre → Old City cluster).
export const zones: Zone[] = Object.entries(ZONE_GEO).map(([id, g]) => {
  const [dx, dy] = LABEL_OFFSET[id] ?? [0, 24];
  return { id, label: g.label, d: g.d, x: g.cx, y: g.cy, lx: g.cx + dx, ly: g.cy + dy };
});
