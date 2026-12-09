import type { APIRoute } from 'astro';
import { brand } from '../config/brand';

export const GET: APIRoute = () => new Response(
  `User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap-index.xml', brand.siteUrl)}\n`,
  { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
);
