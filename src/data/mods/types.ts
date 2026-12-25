import type { AppTheme } from '../apps';

export interface ModEntry {
  /** Folder name in src/assets/mods/ */
  slug: string;
  name: string;
  /** Download page */
  url: string;
  /** Name of the site that hosts the download, shown on the button */
  host: string;
  game: string;
  version: string;
  /** One or two sentences */
  summary: string;
  /** Lower numbers come first. The first mod is also the banner at the top of the homepage. */
  order: number;
  category: string;
  /** Heading above the modes */
  modesTitle: string;
  /** The choices the mod offers */
  modes: { title: string; body: string }[];
  /** What can be adjusted */
  settings: { title: string; body: string }[];
  theme: AppTheme;
}
