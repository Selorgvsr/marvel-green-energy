// Every image under src/assets/images, as bundled (hashed) URLs keyed by path.
const IMAGES = import.meta.glob<string>('/src/assets/images/**/*.webp', { eager: true, query: '?url', import: 'default' });

/** Resolves a data path such as "images/drawings/logistics-park-2.webp" to its bundled URL. */
export function imageUrl(path: string): string {
  const url = IMAGES[`/src/assets/${path}`];
  if (!url && import.meta.env.DEV) console.warn(`[imageUrl] missing image: ${path}`);
  return url ?? '';
}
