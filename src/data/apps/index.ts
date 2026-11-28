// Every file in this folder (except this one and types.ts) is one app.
// Add a new file and it appears across the whole site.

import type { ImageMetadata } from 'astro';
import type { AppEntry, AppTheme } from './types';

const modules = import.meta.glob<{ default: AppEntry }>(['./*.ts', '!./index.ts', '!./types.ts'], {
  eager: true,
});

const icons = import.meta.glob<ImageMetadata>('/src/assets/apps/*/icon.{svg,png,webp,jpg}', {
  eager: true,
  import: 'default',
});

const shots = import.meta.glob<ImageMetadata>(
  '/src/assets/apps/*/screenshots/*.{png,webp,jpg,jpeg,avif}',
  { eager: true, import: 'default' },
);

export interface App extends AppEntry {
  icon?: ImageMetadata;
  screenshots: ImageMetadata[];
}

const folder = (path: string) => path.split('/src/assets/apps/')[1].split('/')[0];

export const apps: App[] = Object.values(modules)
  .map(({ default: entry }) => ({
    ...entry,
    icon: Object.entries(icons).find(([path]) => folder(path) === entry.slug)?.[1],
    screenshots: Object.entries(shots)
      .filter(([path]) => folder(path) === entry.slug)
      .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
      .map(([, image]) => image),
  }))
  .sort((a, b) => a.order - b.order);

export const getApp = (slug: string) => apps.find((app) => app.slug === slug);

/** Turns an app theme into CSS custom properties for a wrapper element. */
export const themeStyle = (theme: AppTheme) =>
  [
    `--bg:${theme.bg}`,
    `--bg-2:${theme.bg2}`,
    `--fg:${theme.fg}`,
    `--fg-soft:${theme.fgSoft}`,
    `--brand:${theme.accent}`,
    `--on-brand:${theme.onAccent}`,
    `--accent:${theme.accent2}`,
    `--line:${theme.line}`,
  ].join(';');

export type { AppEntry, AppTheme };
