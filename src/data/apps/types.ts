export interface AppTheme {
  /** Page background */
  bg: string;
  /** Raised surfaces (panels, tiles) */
  bg2: string;
  /** Main text */
  fg: string;
  /** Secondary text */
  fgSoft: string;
  /** Primary accent: buttons, links, highlights */
  accent: string;
  /** Text placed on top of the primary accent */
  onAccent: string;
  /** Secondary accent: decoration, focus rings */
  accent2: string;
  /** Hairlines and borders */
  line: string;
}

export interface AppEntry {
  /** URL segment: /apps/<slug>/ — also the folder name in src/assets/apps/ */
  slug: string;
  name: string;
  /** One line, shown under the name everywhere */
  tagline: string;
  /** Two or three sentences for cards and search engines */
  summary: string;
  /** Lower numbers come first; the flagship should be 1 */
  order: number;
  flagship?: boolean;
  category: string;
  platform: string;
  price: string;
  /** ISO date of the latest store update */
  updated: string;
  packageId: string;
  playUrl: string;
  /** Set when the icon is a free-standing shape on a transparent background */
  iconCutout?: boolean;
  theme: AppTheme;
  /** Big line on the app's own page */
  headline: string;
  /** Longer copy for the "about this app" block */
  description: string[];
  features: { title: string; body: string }[];
  /** Optional grouped lists, e.g. theme names */
  extras?: { title: string; intro?: string; groups: { label: string; items: string[] }[] };
  /** YouTube video id for the trailer */
  trailer?: string;
  /** A mascot. Pose names match files in src/assets/apps/<slug>/mascot/ */
  mascot?: {
    name: string;
    heading: string;
    body: string;
    /** Something she says, shown in a speech bubble */
    quote?: string;
    /** Large pose for her own section */
    feature: string;
    /** Small poses shown as a row of moods */
    moods?: string[];
    /** Pose beside the final download button */
    cta?: string;
    /** Small full-body pose that stands on the app's row in the apps index */
    standing?: string;
  };
  /** Interactive demo shown on the page */
  demo?: 'wheel' | 'scoreboard';
  faq: { q: string; a: string }[];
}
