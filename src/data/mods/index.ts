// Every file in this folder (except this one and types.ts) is one mod.
// Add a new file and it appears on the Mods page and in the footer.

import type { ImageMetadata } from 'astro';
import type { ModEntry } from './types';

const modules = import.meta.glob<{ default: ModEntry }>(
  ['./*.ts', '!./index.ts', '!./types.ts'],
  { eager: true },
);

const images = import.meta.glob<ImageMetadata>(
  '/src/assets/mods/*/{icon,preview}.{svg,png,webp,jpg}',
  { eager: true, import: 'default' },
);

const image = (slug: string, kind: 'icon' | 'preview') =>
  Object.entries(images).find(([path]) => path.startsWith(`/src/assets/mods/${slug}/${kind}.`))?.[1];

export interface Mod extends ModEntry {
  icon?: ImageMetadata;
  preview?: ImageMetadata;
}

export const mods: Mod[] = Object.values(modules)
  .map(({ default: entry }) => ({
    ...entry,
    icon: image(entry.slug, 'icon'),
    preview: image(entry.slug, 'preview'),
  }))
  .sort((a, b) => a.order - b.order);
