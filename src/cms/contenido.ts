import { getEntry } from 'astro:content';
import { documentos, type ClaveDocumento } from './esquemas';
import type { z } from 'astro/zod';

export async function obtenerDocumento<C extends ClaveDocumento>(
  clave: C,
): Promise<z.infer<(typeof documentos)[C]>> {
  const entrada = await getEntry('documentos', clave);
  if (!entrada) {
    throw new Error(`El documento "${clave}" no existe o no está publicado en el CMS.`);
  }
  const resultado = documentos[clave].safeParse(entrada.data.contenido);
  if (!resultado.success) {
    throw new Error(`El documento "${clave}" no es válido:\n${resultado.error.message}`);
  }
  return resultado.data as z.infer<(typeof documentos)[C]>;
}

/** Eventos del más reciente al más antiguo. `getCollection()` no conserva el orden. */
export const porFechaDesc = (a: { data: { fecha: string } }, b: { data: { fecha: string } }) =>
  b.data.fecha.localeCompare(a.data.fecha);

/** Devuelve null si el texto está vacío o es un marcador "Pendiente: ...". */
export function textoPublicable(texto?: string | null): string | null {
  const limpio = texto?.trim();
  return limpio && !/^pendiente\b/i.test(limpio) ? limpio : null;
}
