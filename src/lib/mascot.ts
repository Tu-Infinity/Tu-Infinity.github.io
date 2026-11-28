// App mascots. Drop transparent PNGs into src/assets/apps/<slug>/mascot/<pose>.png
// and they become available to <Mascot app="<slug>" pose="<pose>" />.

import type { ImageMetadata } from 'astro';

const files = import.meta.glob<ImageMetadata>('/src/assets/apps/*/mascot/*.{png,webp}', {
  eager: true,
  import: 'default',
});

const library: Record<string, Record<string, ImageMetadata>> = {};
for (const [path, image] of Object.entries(files)) {
  const [slug, , file] = path.split('/src/assets/apps/')[1].split('/');
  (library[slug] ??= {})[file.replace(/\.[^.]+$/, '')] = image;
}

export const getPose = (app: string, pose: string): ImageMetadata | undefined => library[app]?.[pose];

/** Short descriptions for screen readers. */
export const poseAlt: Record<string, string> = {
  main: 'Hobby-chan reaching out beside her hobby wheel',
  cheer: 'Hobby-chan cheering with both arms up',
  sleep: 'Hobby-chan asleep on a stack of books',
  dice: 'Hobby-chan hugging a giant die',
  idea: 'Hobby-chan with a bright idea',
  question: 'Hobby-chan thinking it over',
  painter: 'Hobby-chan with a paintbrush and palette',
  camera: 'Hobby-chan taking a photograph',
  front: 'Hobby-chan standing',
};
