import type { ImageMetadata } from 'astro';

/**
 * Every image is the original, full-quality file from the Framer site (see ASSETS.md),
 * stored under src/assets/images/ and optimised at build time by astro:assets.
 * Content refers to images by their path relative to that folder, e.g. "works/claio.ai/hero.png".
 */
const images = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/images/**/*.{png,jpg,jpeg,webp}',
  { eager: true },
);

export function image(path: string): ImageMetadata {
  const mod = images[`/src/assets/images/${path}`];
  if (!mod) throw new Error(`Image not found in src/assets/images: ${path}`);
  return mod.default;
}

/** Videos are served as-is from public/assets/videos (delivery copies; originals in assets-source/videos). */
export const video = (name: string) => `/assets/videos/${name}`;
