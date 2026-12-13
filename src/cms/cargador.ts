/**
 * Cargadores de Astro que leen lo publicado en Supabase al construir la web.
 * Sin variables de Supabase usan src/cms/respaldo.ts, salvo en producción de Netlify, donde fallan.
 */
import type { Loader } from 'astro/loaders';
import { documentosRespaldo, respaldo } from './respaldo';

type Fila = Record<string, unknown>;

const url = import.meta.env.PUBLIC_SUPABASE_URL;
const clave = import.meta.env.PUBLIC_SUPABASE_KEY;
export const hayConexion = Boolean(url && clave);

// El proyecto no incluye los tipos de Node.
const entorno =
  (globalThis as { process?: { env: Record<string, string | undefined> } }).process?.env ?? {};

async function consultar(tabla: string, orden: string): Promise<Fila[]> {
  const direccion = new URL(`/rest/v1/${tabla}`, url);
  direccion.searchParams.set('select', '*');
  direccion.searchParams.set('estado', 'eq.publicado');
  direccion.searchParams.set('order', orden);

  const headers: Record<string, string> = { apikey: clave! };
  // La clave "anon" antigua es un JWT y también va como Authorization.
  if (!clave!.startsWith('sb_publishable_')) headers.Authorization = `Bearer ${clave}`;

  const respuesta = await fetch(direccion, { headers });
  if (!respuesta.ok) {
    throw new Error(
      `Supabase respondió ${respuesta.status} en "${tabla}": ${await respuesta.text()}`,
    );
  }
  return respuesta.json();
}

function cargador(
  tabla: string,
  leer: () => Promise<Fila[]>,
  aEntrada: (f: Fila) => [string, Fila],
): Loader {
  return {
    name: `cms-${tabla}`,
    load: async ({ store, parseData, logger }) => {
      if (!hayConexion && entorno.NETLIFY === 'true' && entorno.CONTEXT === 'production') {
        throw new Error('Faltan PUBLIC_SUPABASE_URL y PUBLIC_SUPABASE_KEY en Netlify.');
      }
      const filas = await leer();
      store.clear();
      for (const fila of filas) {
        const [id, data] = aEntrada(fila);
        store.set({ id, data: await parseData({ id, data }) });
      }
      logger.info(`${filas.length} de "${tabla}" (${hayConexion ? 'Supabase' : 'respaldo'}).`);
    },
  };
}

const soloPanel = new Set(['creado_en', 'actualizado_en', 'actualizado_por']);

/** Tabla de lista. El id de cada entrada es el slug si existe; si no, el id de la fila. */
export const tablaCms = (tabla: string, orden = 'orden.asc') =>
  cargador(
    tabla,
    async () => (hayConexion ? consultar(tabla, orden) : (respaldo[tabla] ?? [])),
    (fila) => [
      String(fila.slug ?? fila.id),
      Object.fromEntries(Object.entries(fila).filter(([campo]) => !soloPanel.has(campo))),
    ],
  );

/** Documentos únicos. El id de cada entrada es su clave. */
export const documentosCms = () =>
  cargador(
    'documentos',
    async () =>
      hayConexion
        ? consultar('documentos', 'clave.asc')
        : Object.entries(documentosRespaldo).map(([clave, contenido]) => ({ clave, contenido })),
    (fila) => [String(fila.clave), { clave: fila.clave, contenido: fila.contenido }],
  );
