// El proyecto no incluye los tipos de Node.
const entorno =
  (globalThis as { process?: { env: Record<string, string | undefined> } }).process?.env ?? {};

const sinWww = (host: string) => host.replace(/^www\./, '');

/**
 * Solo se indexa el despliegue de producción de Netlify en el dominio oficial (`site`).
 * Local, vistas previas y beta llevan "noindex".
 */
export function esIndexable(site: URL | undefined): boolean {
  const { CONTEXT, URL: urlNetlify } = entorno;
  if (!site || CONTEXT !== 'production' || !urlNetlify || !URL.canParse(urlNetlify)) return false;
  const host = sinWww(site.hostname);
  return sinWww(new URL(urlNetlify).hostname) === host && !host.startsWith('beta.');
}
