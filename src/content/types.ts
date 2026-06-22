// QQSUDA editable-content model (docs/ADMIN_PLAN.md §3).
//
// Every string/figure/asset a staff editor may change lives in one of these
// shapes. Map geometry, layout, the design system and motion deliberately stay
// in code (ADMIN_PLAN §1) — projects reference a map zone via `zoneId`, they do
// not redraw it.
//
// In the seed/in-memory layer, image fields hold resolved asset URLs (Vite
// imports). In a future Firebase/REST adapter the same fields hold Storage
// paths/URLs — the public components don't care which.

/* ----------------------------------------------------------------- projects */

export type Status = 'Completed' | 'Ongoing' | 'Proposed';
export type ProjectType = 'Monuments' | 'Markets' | 'Riverfront' | 'Landmark';

export interface Project {
  id: string;
  name: string;
  slug: string;
  neighbourhood: string;
  type: ProjectType;
  status: Status;
  /** Links to a map zone id (the SVG geometry stays in code). */
  zoneId: string;
  blurb: string; // short, 2–3 lines
  body?: string; // long-form (not surfaced on the public page yet)
  images: string[]; // resolved asset URLs (seed) / storage paths (future)
  beforeImage?: string;
  afterImage?: string;
  progress?: string;
  cost?: string;
  funder?: string;
  order: number; // display order
  // Direct-publish model (no draft/pending/published): a save is immediately live.
  updatedAt?: string;
  updatedBy?: string;
}

/* ------------------------------------------------------------ shared pieces */

/** A heading rendered as `{pre}<em>{em}</em>{post}` so inline emphasis survives
 *  the move out of JSX. */
export interface EmphTitle {
  pre: string;
  em: string;
  post: string;
}

export interface Cta {
  label: string;
  target: string; // section id (#hash without the hash)
}

export interface LinkItem {
  label: string;
  href: string;
}

/** Publish metadata stamped on each siteContent section by the editor /
 *  repository and surfaced as "last edited by/when" in the admin (ADMIN_PLAN §3).
 *  Optional so the baked-in seed and offline fallback remain valid. */
export interface SectionMeta {
  updatedAt?: string;
  updatedBy?: string;
}

/* --------------------------------------------------------- siteContent shapes */

export interface HeroContent extends SectionMeta {
  eyebrow: string;
  headlineLines: string[]; // non-accent lines, in order
  headlineAccent: string; // the gilded final line
  subhead: string;
  primaryCta: Cta;
  secondaryCta: Cta;
  imageAlt: string;
}

export interface StatItem {
  value: number | null;
  prefix?: string;
  suffix?: string;
  label: string;
  note?: string;
}
export interface StatsContent extends SectionMeta {
  eyebrow: string;
  items: StatItem[];
}

export interface ArchivePlate {
  src: string;
  alt: string;
  caption: string;
}
export interface AboutContent extends SectionMeta {
  eyebrow: string;
  mission: EmphTitle;
  support: string[]; // body paragraphs
  pullquote: { text: string; caption: string };
  archiveEyebrow: string;
  archive: ArchivePlate[];
}

export interface PartnerItem {
  name: string;
  logoPath?: string;
}
export interface PartnersContent extends SectionMeta {
  eyebrow: string;
  intro: string;
  items: PartnerItem[];
}

/** Header copy for the Projects section (the project items are the `Project[]`
 *  collection, fetched separately). */
export interface ProjectsContent extends SectionMeta {
  eyebrow: string;
  title: EmphTitle;
  intro: string;
  emptyLabel: string;
}

export interface HeritageContent extends SectionMeta {
  eyebrow: string;
  title: EmphTitle;
  intro: string;
  mapEyebrow: string;
  mapTitle: string;
  mapText: string;
  mapPrompt: string;
  browseLabel: string;
}

export interface TrailItem {
  src: string;
  name: string;
  text: string;
}
export interface TouristContent extends SectionMeta {
  eyebrow: string;
  title: EmphTitle;
  intro: string;
  trails: TrailItem[];
  ticketingHead: string;
  ticketingBody: string;
  linksHead: string;
  links: LinkItem[];
}

export interface PropertyVenue {
  id: string;
  name: string;
  text: string;
  amenities: string[];
}
export interface PropertiesContent extends SectionMeta {
  eyebrow: string;
  title: EmphTitle;
  intro: string;
  venues: PropertyVenue[];
  rulesSummary: string;
  rulesBody: string; // main paragraph
  rulesNote: string; // emphasised note paragraph
  shopsEyebrow: string;
  shopsName: string;
  shopsText: string;
  shopsImage: string;
  shopsImageAlt: string;
}

export interface ContactContent extends SectionMeta {
  eyebrow: string;
  title: EmphTitle;
  intro: string;
  email: string;
  phones: string[];
  addressLines: string[];
  mapEmbedUrl: string;
  mapTitle: string;
  mapNote: string;
  departments: LinkItem[];
}

export interface SocialContent extends SectionMeta {
  items: LinkItem[];
}

export interface FooterContent extends SectionMeta {
  tagline: string;
  officeLines: string[];
  copyrightHolder: string;
  credit: string;
}

export interface SiteContent {
  hero: HeroContent;
  stats: StatsContent;
  about: AboutContent;
  partners: PartnersContent;
  heritage: HeritageContent;
  projects: ProjectsContent;
  tourist: TouristContent;
  properties: PropertiesContent;
  contact: ContactContent;
  social: SocialContent;
  footer: FooterContent;
}

export type SiteSection = keyof SiteContent;

/* ----------------------------------------------------------------- media */

export interface MediaItem {
  id: string;
  path: string;
  url: string;
  alt: string;
  uploadedBy?: string;
  uploadedAt?: string;
}

/* ----------------------------------------------------------------- users */

export type Role = 'editor' | 'admin';
export interface User {
  uid: string;
  email: string;
  name: string;
  role: Role;
}
