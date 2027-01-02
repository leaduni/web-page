// El proyecto no incluye los tipos de Node.
const entorno =
  (globalThis as { process?: { env: Record<string, string | undefined> } }).process?.env ?? {};

/**
 * Solo se indexa el build de producción de Cloudflare (rama main) cuando el dominio oficial se
 * declara en PUBLIC_SITE_URL. Local, vistas previas y beta llevan "noindex".
 */
export function esIndexable(site: URL | undefined): boolean {
  const { WORKERS_CI_BRANCH, PUBLIC_SITE_URL } = entorno;
  if (!site || WORKERS_CI_BRANCH !== 'main' || !PUBLIC_SITE_URL) return false;
  return !site.hostname.startsWith('beta.');
}
