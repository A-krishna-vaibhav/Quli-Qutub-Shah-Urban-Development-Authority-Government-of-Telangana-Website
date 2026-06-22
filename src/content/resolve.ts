// Convert content between its STORED form (image fields = filenames, stable across
// builds and committable) and its RUNTIME form (image fields = bundled URLs the
// components can render). The LocalContentRepository uses these at the localStorage
// / export boundary; seed.ts uses the resolve direction for the baked-in defaults.
import { assetFilename, resolveAsset } from './assets';
import type { Project, SiteContent } from './types';

const mapProject = (p: Project, fn: (s: string) => string): Project => ({
  ...p,
  images: p.images.map(fn),
  beforeImage: p.beforeImage ? fn(p.beforeImage) : p.beforeImage,
  afterImage: p.afterImage ? fn(p.afterImage) : p.afterImage,
});

const mapSiteContent = (c: SiteContent, fn: (s: string) => string): SiteContent => ({
  ...c,
  about: { ...c.about, archive: c.about.archive.map((a) => ({ ...a, src: fn(a.src) })) },
  tourist: { ...c.tourist, trails: c.tourist.trails.map((t) => ({ ...t, src: fn(t.src) })) },
  properties: { ...c.properties, shopsImage: fn(c.properties.shopsImage) },
  partners: {
    ...c.partners,
    items: c.partners.items.map((i) => ({ ...i, logoPath: i.logoPath ? fn(i.logoPath) : i.logoPath })),
  },
});

export const resolveProject = (p: Project): Project => mapProject(p, resolveAsset);
export const unresolveProject = (p: Project): Project => mapProject(p, assetFilename);
export const resolveSiteContent = (c: SiteContent): SiteContent => mapSiteContent(c, resolveAsset);
export const unresolveSiteContent = (c: SiteContent): SiteContent => mapSiteContent(c, assetFilename);
