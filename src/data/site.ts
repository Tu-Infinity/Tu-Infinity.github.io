// Brand-wide facts. Edit here and every page updates.

export const site = {
  name: 'Tu Infinity',
  owner: 'Tu',
  tagline: 'Little apps and photographs',
  description:
    'Tu Infinity is the independent studio of Tu: little Android apps that bring more fun and simplicity into everyday life, and photographs made along the way.',
  email: 'contact.tuinfinity@gmail.com',
  location: 'USA',
  camera: 'Sony a6700',
  links: {
    play: 'https://play.google.com/store/apps/dev?id=5300793174573411166',
    x: 'https://x.com/Tu_Infinity_App',
  },
  /** Shown at the very top of the homepage and in the footer. Leave `summary` empty to hide it. */
  featured: {
    name: 'Weird Asian Foods',
    url: 'https://weirdasianfoods.com/',
    summary:
      'Strange, smelly, crunchy and wonderful foods from across Asia. Each one rated on the Dare Scale, with what it tastes like and where to buy it.',
  },
  nav: [
    { label: 'Apps', href: '/apps/' },
    { label: 'Photography', href: '/photography/' },
    { label: 'About', href: '/about/' },
    { label: 'Support', href: '/support/' },
  ],
} as const;
