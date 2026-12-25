// Every file in this folder (except this one and types.ts) is one website.
// Add a new file and it appears on the Websites page and in the footer.

import type { ImageMetadata } from 'astro';
import type { WebsiteEntry } from './types';

const modules = import.meta.glob<{ default: WebsiteEntry }>(
  ['./*.ts', '!./index.ts', '!./types.ts'],
  { eager: true },
);

const images = import.meta.glob<ImageMetadata>(
  '/src/assets/websites/*/{icon,preview}.{svg,png,webp,jpg}',
  { eager: true, import: 'default' },
);

const image = (slug: string, kind: 'icon' | 'preview') =>
  Object.entries(images).find(([path]) =>
    path.startsWith(`/src/assets/websites/${slug}/${kind}.`),
  )?.[1];

export interface Website extends WebsiteEntry {
  icon?: ImageMetadata;
  preview?: ImageMetadata;
}

export const websites: Website[] = Object.values(modules)
  .map(({ default: entry }) => ({
    ...entry,
    icon: image(entry.slug, 'icon'),
    preview: image(entry.slug, 'preview'),
  }))
  .sort((a, b) => a.order - b.order);
