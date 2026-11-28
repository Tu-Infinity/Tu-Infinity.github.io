// Home-screen icon, generated at build time from the logo.
import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { markInner } from '../lib/logo';

export const GET: APIRoute = async () => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180">
    <rect width="180" height="180" fill="#fdf5e9"/>
    <g transform="translate(26 32.1) scale(0.1645) translate(-233 -215)" fill="#014529" color="#014529">${markInner('-ati')}</g>
  </svg>`;
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
