import type { AppTheme } from '../apps';

export interface WebsiteEntry {
  /** Folder name in src/assets/websites/ */
  slug: string;
  name: string;
  url: string;
  /** One line, shown under the name */
  tagline: string;
  /** One or two sentences */
  summary: string;
  /** Lower numbers come first. The first website is also the banner on the homepage. */
  order: number;
  category: string;
  /** Short highlights shown as pills */
  points: string[];
  theme: AppTheme;
}
