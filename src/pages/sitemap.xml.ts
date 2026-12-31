import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { porFechaDesc } from '../cms/contenido';
import { convocatoriaAbierta } from '../utils/fechas';

/** Al crear una página pública fija, añádela aquí. */
const fijas = ['/', '/nosotros/', '/pilares/', '/eventos/', '/unete/', '/aliados/', '/contacto/'];

export const GET: APIRoute = async ({ site }) => {
  const [pilares, eventos] = await Promise.all([
    getCollection('pilares'),
    getCollection('eventos'),
  ]);
  const rutas = [
    ...fijas,
    ...pilares
      .sort((a, b) => a.data.orden - b.data.orden)
      .map(({ data }) => `/pilares/${data.slug}/`),
    ...pilares
      .filter(({ data }) => convocatoriaAbierta(data))
      .map(({ data }) => `/convocatoria/${data.slug}/`),
    ...eventos.sort(porFechaDesc).map(({ data }) => `/eventos/${data.slug}/`),
  ];
  const urls = rutas.map((ruta) => `  <url><loc>${new URL(ruta, site).href}</loc></url>`);

  return new Response(
    [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...urls,
      '</urlset>',
      '',
    ].join('\n'),
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
