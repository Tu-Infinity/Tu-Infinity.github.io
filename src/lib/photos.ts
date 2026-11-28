// Photo library. Reads every image in src/assets/photos/<category>/ at build time.
// See src/assets/photos/README.md for how to add photographs.

import type { ImageMetadata } from 'astro';

export interface Photo {
  id: string;
  category: string;
  categoryId: string;
  title: string;
  caption?: string;
  location?: string;
  /** width / height */
  ratio: number;
  /** Missing for placeholders */
  image?: ImageMetadata;
  /** Placeholder tint, 0–1 */
  tone?: number;
}

type Captions = Record<string, { title?: string; caption?: string; location?: string }>;

const files = import.meta.glob<ImageMetadata>(
  '/src/assets/photos/*/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
  { eager: true, import: 'default' },
);

const captionFiles = import.meta.glob<Captions>('/src/assets/photos/captions.json', {
  eager: true,
  import: 'default',
});
const captions: Captions = Object.values(captionFiles)[0] ?? {};

const titleCase = (value: string) =>
  value
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (letter) => letter.toUpperCase())
    .trim();

// Order by file name across all categories, so a `01-` prefix puts a photo first site-wide.
const fileName = (path: string) => path.slice(path.lastIndexOf('/') + 1);

const real: Photo[] = Object.entries(files)
  .sort(
    ([a], [b]) =>
      fileName(a).localeCompare(fileName(b), undefined, { numeric: true }) ||
      a.localeCompare(b, undefined, { numeric: true }),
  )
  .map(([path, image]) => {
    const [categoryId, file] = path.split('/src/assets/photos/')[1].split('/');
    const info = captions[`${categoryId}/${file}`] ?? {};
    const name = file.replace(/\.[^.]+$/, '');
    return {
      id: `${categoryId}-${name}`.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      category: titleCase(categoryId),
      categoryId,
      title: info.title ?? titleCase(name.replace(/^\d+[-_ ]*/, '')),
      caption: info.caption,
      location: info.location,
      ratio: image.width / image.height,
      image,
    };
  });

// Stand-ins shown until real photographs are added.
const shapes: [string, number][] = [
  ['places', 3 / 2],
  ['people', 2 / 3],
  ['details', 1],
  ['places', 16 / 9],
  ['details', 4 / 5],
  ['places', 3 / 2],
  ['people', 3 / 2],
  ['details', 3 / 2],
  ['places', 2 / 3],
  ['people', 4 / 5],
  ['places', 3 / 2],
  ['details', 16 / 9],
];

const placeholders: Photo[] = shapes.map(([categoryId, ratio], i) => ({
  id: `frame-${String(i + 1).padStart(2, '0')}`,
  category: titleCase(categoryId),
  categoryId,
  title: `Frame ${String(i + 1).padStart(2, '0')}`,
  ratio,
  tone: ((i * 5) % 7) / 7,
}));

export const hasRealPhotos = real.length > 0;
export const photos: Photo[] = hasRealPhotos ? real : placeholders;

export const categories = [...new Map(photos.map((p) => [p.categoryId, p.category])).entries()].map(
  ([id, label]) => ({ id, label, count: photos.filter((p) => p.categoryId === id).length }),
);
