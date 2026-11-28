// Sample ideas for the spinnable wheel on the site.
// These are hand-written examples in the spirit of the app, not app output.

export const wheelSegments = [
  { id: 'art', label: 'Art', color: '#ffc531' },
  { id: 'fitness', label: 'Fitness', color: '#ff5a4f' },
  { id: 'gardening', label: 'Garden', color: '#3ccb6c' },
  { id: 'reading', label: 'Reading', color: '#2f9bff' },
  { id: 'music', label: 'Music', color: '#8a5cff' },
  { id: 'photography', label: 'Photo', color: '#f0509b' },
] as const;

export interface Idea {
  title: string;
  body: string;
  meta: string;
}

export const ideas: Record<(typeof wheelSegments)[number]['id'], Idea[]> = {
  art: [
    {
      title: 'Three-Marker Portrait',
      body: 'Pick three markers without looking. Draw whatever is across from you using only those colours.',
      meta: '15 min · Low energy · Relaxing',
    },
    {
      title: 'Wrong-Hand Warm-up',
      body: 'Fill a page with your other hand. Keep the best accident and build a finished sketch around it.',
      meta: '30 min · Normal energy · Push me',
    },
  ],
  fitness: [
    {
      title: 'Kettle Circuit',
      body: 'Put the kettle on. Until it clicks, rotate squats, wall push-ups and calf raises. Then drink the tea.',
      meta: '15 min · Normal energy · Normal',
    },
    {
      title: 'One-Song Walk',
      body: 'Play your fastest song and walk away from your front door until it ends. Stroll home to something slow.',
      meta: '15 min · Low energy · Relaxing',
    },
  ],
  gardening: [
    {
      title: 'Cutting Swap',
      body: 'Take one cutting from your healthiest plant, root it in a glass of water, and decide who gets it.',
      meta: '15 min · Very low energy · Relaxing',
    },
    {
      title: 'Windowsill Census',
      body: 'Give every plant a name tag and one line on how it is doing. Water whoever sounds the saddest.',
      meta: '30 min · Low energy · Relaxing',
    },
  ],
  reading: [
    {
      title: 'First Pages Only',
      body: 'Read the first page of five unread books. Carry on with the only one you did not want to put down.',
      meta: '30 min · Low energy · Relaxing',
    },
    {
      title: 'Pencil Re-read',
      body: 'Re-read a chapter you loved with a pencil in hand. Underline one line worth stealing and note why.',
      meta: '30 min · Normal energy · Normal',
    },
  ],
  music: [
    {
      title: 'One-Note Solo',
      body: 'Loop a backing track and improvise with a single note. Only rhythm and volume are allowed to change.',
      meta: '15 min · Normal energy · Push me',
    },
    {
      title: 'Album, Start to Finish',
      body: 'Play one album in order with your phone in another room. No skipping, even track seven.',
      meta: '1 hr · Very low energy · Relaxing',
    },
  ],
  photography: [
    {
      title: 'One-Colour Walk',
      body: 'Choose a colour before you leave. Photograph only that colour and keep your best five frames.',
      meta: '30 min · Normal energy · Normal',
    },
    {
      title: 'Twelve Frames',
      body: 'Treat it like a short roll of film: twelve shots, no deleting, no checking the screen until you are home.',
      meta: '1 hr · Normal energy · Push me',
    },
  ],
};
