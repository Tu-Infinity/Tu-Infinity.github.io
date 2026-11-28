// Social preview image, generated at build time from the logo.
import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { markInner } from '../lib/logo';

export const GET: APIRoute = async () => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <rect width="1200" height="630" fill="#fdf5e9"/>
    <g transform="translate(396 135) scale(0.5244) translate(-233 -215)" fill="#014529" color="#014529">${markInner('-og')}</g>
  </svg>`;
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
