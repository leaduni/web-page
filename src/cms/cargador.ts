import type { Loader } from 'astro/loaders';
import { clavesDocumento, type ClaveDocumento } from './esquemas';
import { cabecerasPublicas, direccionTabla, hayConexion } from './publica';
import { documentosRespaldo, respaldo } from './respaldo';

type Fila = Record<string, unknown>;

// El proyecto no incluye los tipos de Node.
const entorno =
  (globalThis as { process?: { env: Record<string, string | undefined> } }).process?.env ?? {};

async function consultar(tabla: string, orden: string): Promise<Fila[]> {
  const direccion = direccionTabla(tabla);
  direccion.searchParams.set('select', '*');
  direccion.searchParams.set('estado', 'eq.publicado');
  direccion.searchParams.set('order', orden);

  const respuesta = await fetch(direccion, { headers: cabecerasPublicas() });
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
      if (!hayConexion && entorno.WORKERS_CI === '1' && entorno.WORKERS_CI_BRANCH === 'main') {
        throw new Error('Faltan PUBLIC_SUPABASE_URL y PUBLIC_SUPABASE_KEY en Cloudflare.');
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
        ? // La base puede guardar documentos que esta versión ya no usa.
          (await consultar('documentos', 'clave.asc')).filter((d) =>
            clavesDocumento.includes(d.clave as ClaveDocumento),
          )
        : Object.entries(documentosRespaldo).map(([clave, contenido]) => ({ clave, contenido })),
    (fila) => [String(fila.clave), { clave: fila.clave, contenido: fila.contenido }],
  );
