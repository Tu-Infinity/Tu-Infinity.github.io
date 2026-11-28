import type { AppEntry } from './types';

const app: AppEntry = {
  slug: 'count-up',
  name: 'Count Up',
  tagline: 'Score what matters.',
  summary:
    'A fast, customizable score keeper and tally counter for board games, card nights, sports and anything else worth counting. One to six players on a single screen.',
  order: 2,
  category: 'Tools',
  platform: 'Android',
  price: 'Free · ads · in-app purchases',
  updated: '2026-10-24',
  packageId: 'com.tubui.countup',
  playUrl: 'https://play.google.com/store/apps/details?id=com.tubui.countup',
  theme: {
    bg: '#090d13',
    bg2: '#111922',
    fg: '#eef4f8',
    fgSoft: '#93a4b3',
    accent: '#2cc4f2',
    onAccent: '#06131a',
    accent2: '#ff5757',
    line: 'rgb(44 196 242 / 0.3)',
  },
  headline: 'Keep score, not scrap paper.',
  description: [
    'Count Up is a digital score keeper, tally counter and game night companion. It is built for board games, card games, tabletop RPGs, sports and daily habit tracking.',
    'Whether you are hosting a board game night, tracking life points in a card duel, or keeping score for a casual match, it gives you fast, accurate and customizable score tracking for one to six players on a single screen.',
    'It works completely offline and needs no account, so it is ready for conventions, camping trips and game rooms with no signal.',
  ],
  features: [
    {
      title: 'One to six players',
      body: 'Track up to six players or teams on one clean layout, in portrait or landscape, on phones and tablets.',
    },
    {
      title: 'Turn tracker',
      body: 'Highlights the active player around the table. Advance turns automatically or with a tap.',
    },
    {
      title: 'Quick-adjust buttons',
      body: 'Long-press any quick button to set your own increments. Tap a counter to jump straight to a value.',
    },
    {
      title: 'Match history',
      body: 'Every point added or subtracted is saved with a timestamp, ready to settle a disagreement.',
    },
    {
      title: 'Undo and redo',
      body: 'Step back and forward through mistakes so the match stays fair and accurate.',
    },
    {
      title: 'Seat swapping',
      body: 'Touch, hold and drag player badges so the screen matches the seating at your real table.',
    },
    {
      title: 'Targets and victories',
      body: 'Set a winning threshold and get a victory badge when a player reaches it.',
    },
    {
      title: 'Offline, no account',
      body: 'No internet connection or sign-up required, with haptic feedback on every tap.',
    },
  ],
  extras: {
    title: 'Dozens of themes',
    intro: 'Match the scoreboard to the mood of the game.',
    groups: [
      {
        label: 'Classic',
        items: ['Dark Mode', 'Paper Light', 'OLED Deep Black', 'Slate Gray', 'Sepia Warmth', 'Emerald Forest', 'Midnight Gold'],
      },
      {
        label: 'Retro',
        items: ['Retro LCD', 'Gameboy Green', 'Synthwave 80s', 'Cassette Tape', 'Terminal Green', 'Arcade Amber', 'Vaporwave 90s'],
      },
      {
        label: 'Neon',
        items: ['Neon Arcade', 'Cyberpunk', 'Laser Pink', 'Toxic Lime', 'Electric Violet', 'Solar Flare', 'Plasma Blue'],
      },
      {
        label: 'Minimal',
        items: ['Soft Sage', 'Nordic Frost', 'Warm Sand', 'Minimal Pastel', 'Muted Charcoal'],
      },
    ],
  },
  demo: 'scoreboard',
  faq: [
    {
      q: 'Does Count Up need the internet or an account?',
      a: 'No. It works completely offline and there is nothing to sign up for.',
    },
    {
      q: 'How many players can it track?',
      a: 'One to six players or teams on a single screen. You can switch the layout to match your table.',
    },
    {
      q: 'How do I change the plus and minus amounts?',
      a: 'Long-press any quick button to set its increment or decrement. Tapping a counter lets you enter a specific value.',
    },
    {
      q: 'I tapped the wrong button. Now what?',
      a: 'Use undo and redo to step through recent changes. The match history shows every change with its time.',
    },
  ],
};

export default app;
