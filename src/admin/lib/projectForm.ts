// Project form helpers: a blank project, slug derivation, and Publish validation.
import type { Project } from '../../content';

export const slugify = (value: string): string =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);

export function emptyProject(order: number): Project {
  return {
    id: '',
    name: '',
    slug: '',
    neighbourhood: '',
    type: 'Monuments',
    status: 'Proposed',
    zoneId: '',
    blurb: '',
    body: '',
    images: [],
    order,
  };
}

export type FieldErrors = Partial<Record<string, string>>;

/** Required-field checks for Publish (a name + blurb + a placed zone, etc.). */
export function validateProject(p: Project): FieldErrors {
  const errors: FieldErrors = {};
  if (!p.name.trim()) errors.name = 'Name is required.';
  if (!p.neighbourhood.trim()) errors.neighbourhood = 'Neighbourhood is required.';
  if (!p.zoneId) errors.zoneId = 'Choose the map zone this project sits in.';
  if (!p.blurb.trim()) errors.blurb = 'A short blurb is required.';
  const hasBefore = Boolean(p.beforeImage);
  const hasAfter = Boolean(p.afterImage);
  if (hasBefore !== hasAfter) {
    errors.beforeAfter = 'Set both the before and after images, or neither.';
  }
  return errors;
}

export const hasErrors = (e: FieldErrors): boolean => Object.keys(e).length > 0;
