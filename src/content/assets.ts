// Browser-side asset resolution. Content data (seedData.ts / the persisted +
// exported content) references images by FILENAME so it stays stable across builds
// (Vite hashes the actual output names). Here those filenames are mapped to the
// bundled URLs — and back — via a glob over src/assets, so adding a new image to
// the folder makes it available with no code change.
const modules = import.meta.glob('../assets/*.{jpg,jpeg,png,avif,webp,gif,svg}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

const byFilename = new Map<string, string>();
const byUrl = new Map<string, string>();
for (const [path, url] of Object.entries(modules)) {
  const filename = path.split('/').pop() ?? path;
  byFilename.set(filename, url);
  byUrl.set(url, filename);
}

/** Resolve a stored image filename to its bundled URL (falls back to the input). */
export const resolveAsset = (filename: string): string => byFilename.get(filename) ?? filename;

/** Reverse: map a bundled URL back to its source filename (falls back to the input
 *  — e.g. an external/data URL is kept as-is). */
export const assetFilename = (url: string): string => byUrl.get(url) ?? url;

/** Every image in src/assets, for an image picker. */
export const assetLibrary = (): { filename: string; url: string }[] =>
  [...byFilename.entries()]
    .map(([filename, url]) => ({ filename, url }))
    .sort((a, b) => a.filename.localeCompare(b.filename));
