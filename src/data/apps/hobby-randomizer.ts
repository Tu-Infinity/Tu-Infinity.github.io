import type { AppEntry } from './types';

const app: AppEntry = {
  slug: 'hobby-randomizer',
  name: 'Hobby Randomizer',
  tagline: 'It picks for you.',
  summary:
    'An AI activity generator that turns the hobbies you already have into fresh things to do, sized to your time, energy and mood.',
  order: 1,
  flagship: true,
  category: 'Productivity',
  platform: 'Android',
  price: 'Free · ads · in-app purchases',
  updated: '2026-11-27',
  packageId: 'com.tubui.hobbyrandomizer',
  playUrl: 'https://play.google.com/store/apps/details?id=com.tubui.hobbyrandomizer',
  iconCutout: true,
  theme: {
    bg: '#0b0a1e',
    bg2: '#15133a',
    fg: '#f4f1ff',
    fgSoft: '#b6aedd',
    accent: '#ffd23f',
    onAccent: '#15102e',
    accent2: '#7c5cff',
    line: 'rgb(124 92 255 / 0.38)',
  },
  headline: 'Bored? Let the wheel pick.',
  description: [
    'Instead of repeating the same routines, Hobby Randomizer creates new activity ideas from the hobbies you already care about. Gaming, photography, drawing, cooking, reading, fitness, music, crafts: any of them can become a source of constantly changing things to do.',
    'Every idea comes with time, energy and challenge details, so it is easy to find something that fits the mood and the schedule. Suggestions range from simple, relaxing activities to creative challenges and more involved experiences.',
    'The goal is simple: make it easier to enjoy hobbies in new ways, without needing a new hobby, a complicated plan, or endless searching for ideas.',
  ],
  features: [
    {
      title: 'Ideas from your own hobbies',
      body: 'Choose the hobbies you already have or add custom ones, even the weird ones. The AI builds activities around them.',
    },
    {
      title: 'Sized to your day',
      body: 'Each activity shows its time, energy and challenge level, from fifteen quiet minutes to a proper push.',
    },
    {
      title: 'Favorites that teach it',
      body: 'Star what you like. Favorites help shape future suggestions while keeping them varied.',
    },
    {
      title: 'A wishlist for later',
      body: 'Save an idea for when the timing is right, then start it when you are ready.',
    },
    {
      title: 'A journal that remembers',
      body: 'Track activities in progress and completed, with goals and streaks to keep you going.',
    },
    {
      title: 'Hobby-chan',
      body: 'A sassy companion who notices when you are slacking off and nudges you back to it.',
    },
  ],
  mascot: {
    name: 'Hobby-chan',
    heading: 'Meet Hobby-chan.',
    body: 'Your sassy hobby companion. She deals the ideas, notices when you are slacking off, and is not shy about saying so.',
    quote: 'You have earned the privilege of receiving personal messages from me. You are welcome.',
    feature: 'main',
    moods: ['painter', 'camera', 'dice', 'sleep'],
    cta: 'dice',
    standing: 'front',
  },
  trailer: '6uv1SFYVe4U',
  demo: 'wheel',
  faq: [
    {
      q: 'Is Hobby Randomizer free?',
      a: 'Yes. It is free to download. It shows ads and offers optional in-app purchases.',
    },
    {
      q: 'Can I add my own hobbies?',
      a: 'Yes. Custom hobbies sit alongside the built-in ones, each with its own name and icon.',
    },
    {
      q: 'How does it learn what I like?',
      a: 'Starring an activity adds it to Favorites, which influence future suggestions. Recent versions also draw on your Journal and keep an anti-repetition memory so ideas stay varied.',
    },
    {
      q: 'How do I ask for my data to be deleted?',
      a: 'Email the address on this page and say which app the request is about. The privacy policy explains what is collected and how long it is kept.',
    },
  ],
};

export default app;
