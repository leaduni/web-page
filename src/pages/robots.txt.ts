import type { APIRoute } from 'astro';
import { esIndexable } from '../utils/seo';

/** Siempre permite rastrear: si se bloqueara, los buscadores no leerían el "noindex". */
export const GET: APIRoute = ({ site }) => {
  const lineas = ['User-agent: *', 'Allow: /'];
  if (esIndexable(site)) lineas.push('', `Sitemap: ${new URL('/sitemap.xml', site).href}`);
  return new Response(`${lineas.join('\n')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
