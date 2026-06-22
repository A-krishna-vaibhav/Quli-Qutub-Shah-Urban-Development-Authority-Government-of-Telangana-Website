// Small pure derivations over a project list, shared by the public sections
// (kept out of components so the filter ordering stays in one place).
import type { Project, ProjectType, Status } from './types';

/** All status / type options in canonical order (for admin dropdowns). */
export const ALL_STATUSES: Status[] = ['Completed', 'Ongoing', 'Proposed'];
export const ALL_TYPES: ProjectType[] = ['Monuments', 'Markets', 'Riverfront', 'Landmark'];

/** Valid status chips, in canonical order, limited to those actually present. */
export const projectStatuses = (projects: Project[]): Status[] =>
  ALL_STATUSES.filter((s) => projects.some((p) => p.status === s));

/** Valid type chips, in canonical order, limited to those actually present. */
export const projectTypes = (projects: Project[]): ProjectType[] =>
  ALL_TYPES.filter((t) => projects.some((p) => p.type === t));

/** Index projects by the map zone they belong to (for the Heritage map). */
export const projectsByZone = (projects: Project[]): Map<string, Project> =>
  new Map(projects.map((p) => [p.zoneId, p]));
