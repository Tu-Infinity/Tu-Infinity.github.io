// Serves the repository's root app-ads.txt at /app-ads.txt, unchanged.
// The file itself stays at the top of the repo; edit it there.
import type { APIRoute } from 'astro';
import content from '../../app-ads.txt?raw';

export const GET: APIRoute = () =>
  new Response(content, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
