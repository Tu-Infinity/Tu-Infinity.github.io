import type { WebsiteEntry } from './types';

const website: WebsiteEntry = {
  slug: 'weird-asian-foods',
  name: 'Weird Asian Foods',
  url: 'https://weirdasianfoods.com/',
  tagline: 'Strange snacks you can actually eat',
  summary:
    'Strange, smelly, crunchy and wonderful foods from across Asia. Each one rated on the Dare Scale, with what it tastes like and where to buy it.',
  order: 1,
  category: 'Food',
  points: ['Dare Scale', 'Browse by country', 'Reviews', 'Rare finds'],
  // Colours taken from the website itself
  theme: {
    bg: '#1f1830',
    bg2: '#2b2241',
    fg: '#f4effb',
    fgSoft: '#c3b8d6',
    accent: '#3ccf7a',
    onAccent: '#1d1530',
    accent2: '#ff8fb3',
    line: 'rgb(206 140 250 / 0.35)',
  },
};

export default website;
