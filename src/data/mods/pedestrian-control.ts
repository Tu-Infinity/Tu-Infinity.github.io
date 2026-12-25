import type { ModEntry } from './types';

const mod: ModEntry = {
  slug: 'pedestrian-control',
  name: 'Pedestrian Control',
  url: 'https://www.lcpdfr.com/downloads/gta5mods/scripts/56151-pedestrian-control-stay-calm-take-cover-run-away-or-shoot-backs/',
  host: 'LCPDFR',
  game: 'GTA V Legacy',
  version: '1.0.0',
  summary:
    'You decide what people in GTA V do when shots are fired: stay calm, take cover, run away or shoot back.',
  order: 1,
  category: 'Script',
  // Wording from the mod's own menu
  modesTitle: 'When shots are fired, people',
  modes: [
    { title: 'Stay calm', body: 'They carry on as if nothing happened.' },
    { title: 'Run away', body: 'They run from whoever is shooting.' },
    { title: 'Shoot back', body: 'Some pull a gun. The others run.' },
    { title: 'Get to safety', body: 'Some run, some hide, some lie flat.' },
    { title: 'Take cover', body: 'They hide, or get down on the ground.' },
    { title: 'Mix it up', body: 'Anything goes: some run, some hide, some shoot.' },
  ],
  settings: [
    {
      title: 'Who is included',
      body: 'Switch people in cars, gang members, police, medics and fire crews, and people from callouts on or off.',
    },
    { title: 'How far', body: 'Set the distance around you that the mod covers.' },
    { title: 'Calm down after', body: 'Set how long it takes without a shot before people settle.' },
    { title: 'Nobody attacks you', body: 'Keep everyone you include from turning on you.' },
  ],
  // Colours taken from the mod's cover and menu
  theme: {
    bg: '#0d0d0d',
    bg2: '#1c1c1c',
    fg: '#fffefa',
    fgSoft: '#c2c0b8',
    accent: '#f0cf00',
    onAccent: '#0d0d0d',
    accent2: '#f0cf00',
    line: 'rgb(255 254 250 / 0.24)',
  },
};

export default mod;
