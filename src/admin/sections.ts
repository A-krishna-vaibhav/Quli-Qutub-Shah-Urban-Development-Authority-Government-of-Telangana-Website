// The editable areas listed on the admin dashboard (docs/ADMIN_PLAN.md §5).
// `key` matches a future editor route (/admin/sections/:key) and the content
// model (a Project collection + siteContent singletons).
export interface AdminSection {
  key: string;
  label: string;
  description: string;
}

export const ADMIN_SECTIONS: AdminSection[] = [
  { key: 'projects', label: 'Projects', description: 'Monuments & projects — add, edit, reorder, photos, before/after.' },
  { key: 'stats', label: 'Stats', description: 'The four headline figures and their labels.' },
  { key: 'hero', label: 'Hero', description: 'Headline, sub-text and the two call-to-action buttons.' },
  { key: 'about', label: 'About', description: 'Mission, supporting text, pull-quote and the archive plates.' },
  { key: 'heritage', label: 'Heritage', description: 'Heritage intro and the map’s overview text.' },
  { key: 'tourist', label: 'Tourist Info', description: 'Trails, ticketing notes and outbound links.' },
  { key: 'properties', label: 'Properties', description: 'Venue blocks, amenities, rules and the shops strip.' },
  { key: 'contact', label: 'Contact', description: 'Address, email, map and department links.' },
  { key: 'social', label: 'Social', description: 'Social media links.' },
  { key: 'partners', label: 'Partners', description: 'Partner institutions.' },
  { key: 'footer', label: 'Footer', description: 'Tagline, office address and credits.' },
];

export const sectionLabel = (key: string): string =>
  ADMIN_SECTIONS.find((s) => s.key === key)?.label ?? key;
