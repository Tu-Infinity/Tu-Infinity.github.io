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
  nav: [
    { label: 'Apps', href: '/apps/' },
    { label: 'Websites', href: '/websites/' },
    { label: 'Mods', href: '/mods/' },
    { label: 'Photography', href: '/photography/' },
    { label: 'About', href: '/about/' },
    { label: 'Support', href: '/support/' },
  ],
} as const;
