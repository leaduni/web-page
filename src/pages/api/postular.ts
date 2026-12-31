import type { APIRoute } from 'astro';
import { postulacion } from '../../cms/esquemas';
import { cabecerasPublicas, direccionTabla, hayConexion } from '../../cms/publica';

export const prerender = false;

const gracias = 'Recibimos tu postulación. Gracias por querer ser parte de LEAD UNI.';

/** Recibe el formulario de /convocatoria/<pilar>. La base comprueba que siga abierta. */
export const POST: APIRoute = async ({ request }) => {
  const responder = (status: number, mensaje: string) =>
    new Response(mensaje, {
      status,
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
    });

  const datos = await request.formData().catch(() => null);
  if (!datos) return responder(400, 'No pudimos leer el formulario. Inténtalo de nuevo.');
  // Campo trampa: solo lo llenan los programas de spam.
  if (datos.get('sitio')) return responder(200, gracias);

  const leida = postulacion.safeParse(Object.fromEntries(datos));
  if (!leida.success) return responder(400, leida.error.issues[0].message);
  if (!hayConexion) return responder(503, 'El formulario no está disponible por ahora.');

  const respuesta = await fetch(direccionTabla('postulaciones'), {
    method: 'POST',
    headers: {
      ...cabecerasPublicas(),
      'Content-Type': 'application/json',
      Prefer: 'return=minimal',
    },
    body: JSON.stringify({ ...leida.data, acepta: undefined }),
    signal: AbortSignal.timeout(8000),
  }).catch(() => null);

  if (respuesta?.ok) return responder(200, gracias);
  const error = await respuesta?.json().catch(() => null);
  // 42501: lo rechazó la regla que exige una convocatoria abierta.
  if (error?.code === '42501') return responder(409, 'Esta convocatoria ya cerró.');
  console.error('No se guardó una postulación:', respuesta?.status, error?.code);
  return responder(502, 'No pudimos enviar tu postulación. Inténtalo de nuevo en un momento.');
};
