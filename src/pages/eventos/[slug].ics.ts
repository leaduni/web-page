import type { APIRoute, GetStaticPaths, InferGetStaticPropsType } from 'astro';
import { getCollection } from 'astro:content';
import { textoIcs } from '../../utils/calendario';

export const getStaticPaths = (async () => {
  const eventos = await getCollection('eventos', ({ data }) => !data.solo_mes);
  return eventos.map(({ data }) => ({ params: { slug: data.slug }, props: { evento: data } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute<InferGetStaticPropsType<typeof getStaticPaths>> = ({ props, site }) => {
  const { evento } = props;
  const pagina = site && new URL(`/eventos/${evento.slug}/`, site).href;
  return new Response(textoIcs(evento, pagina), {
    headers: { 'Content-Type': 'text/calendar; charset=utf-8' },
  });
};
