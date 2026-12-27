/** Contenido para las páginas: lo publicado al construir, o también los borradores en la vista previa. */
import { getCollection } from 'astro:content';
import type { z } from 'astro/zod';
import { obtenerDocumento } from './contenido';
import * as esquemas from './esquemas';

const tablas = {
  pilares: esquemas.pilar,
  eventos: esquemas.evento,
  aliados: esquemas.aliado,
  testimonios: esquemas.testimonio,
  logros: esquemas.logro,
  preguntas: esquemas.pregunta,
};
type Tabla = keyof typeof tablas;

// `supabase` solo existe en las rutas /cms, con la sesión del usuario.
export async function coleccion<T extends Tabla>(
  locals: Partial<App.Locals>,
  tabla: T,
): Promise<z.infer<(typeof tablas)[T]>[]> {
  type Fila = z.infer<(typeof tablas)[T]>;
  if (!locals.supabase) {
    return (await getCollection(tabla)).map((e) => e.data) as Fila[];
  }
  const { data, error } = await locals.supabase.from(tabla).select('*');
  if (error) throw new Error(`No se pudo leer "${tabla}": ${error.message}`);
  // Un borrador incompleto no debe romper la vista previa.
  return data.flatMap((fila) => {
    const leida = tablas[tabla].safeParse(fila);
    return leida.success ? [leida.data as Fila] : [];
  });
}

export async function documento<C extends esquemas.ClaveDocumento>(
  locals: Partial<App.Locals>,
  clave: C,
): Promise<z.infer<(typeof esquemas.documentos)[C]>> {
  if (!locals.supabase) return obtenerDocumento(clave);
  const { data } = await locals.supabase
    .from('documentos')
    .select('contenido')
    .eq('clave', clave)
    .maybeSingle();
  return esquemas.documentos[clave].parse(data?.contenido) as z.infer<
    (typeof esquemas.documentos)[C]
  >;
}
