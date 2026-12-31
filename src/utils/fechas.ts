// También se usa en el navegador: no importar aquí astro:content ni imágenes.
import type { Evento, Pilar } from '../cms/esquemas';

type FechaEvento = Pick<Evento, 'fecha' | 'solo_mes'>;

/** Medianoche con que empieza una fecha en Lima, que es siempre UTC-5. */
const inicioDelDia = (fecha: string) => new Date(`${fecha}T00:00:00-05:00`);

/** AAAA-MM-DD del día siguiente. */
export function diaSiguiente(iso: string): string {
  const [anio, mes, dia] = iso.split('-').map(Number);
  return new Date(Date.UTC(anio, mes - 1, dia + 1)).toISOString().slice(0, 10);
}

/** Instante en que el evento pasa a "realizado": al terminar su día, o su mes con `solo_mes`. */
export function finDeEvento(e: FechaEvento): Date {
  if (e.solo_mes) {
    const [anio, mes] = e.fecha.split('-').map(Number);
    return inicioDelDia(new Date(Date.UTC(anio, mes, 1)).toISOString().slice(0, 10));
  }
  return inicioDelDia(diaSiguiente(e.fecha));
}

export function yaPaso(e: FechaEvento, ahora = new Date()): boolean {
  return ahora >= finDeEvento(e);
}

/** "28 de noviembre de 2026"; con soloMes, "noviembre de 2026". */
export function formatearFechaLarga(iso: string, soloMes = false): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString('es-PE', {
    timeZone: 'UTC',
    day: soloMes ? undefined : 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

/** AAAA-MM-DD de hoy en Lima. */
export const hoyEnLima = (ahora = new Date()) =>
  new Date(ahora.getTime() - 5 * 60 * 60 * 1000).toISOString().slice(0, 10);

/** Abierta en el panel y sin haber pasado su último día. La base aplica la misma regla. */
export const convocatoriaAbierta = (
  p: Pick<Pilar, 'convocatoria_abierta' | 'convocatoria_cierre'>,
  hoy = hoyEnLima(),
) => p.convocatoria_abierta && (!p.convocatoria_cierre || p.convocatoria_cierre >= hoy);
