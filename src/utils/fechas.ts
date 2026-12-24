// También se usa en el navegador: no importar aquí astro:content ni imágenes.
import type { Evento } from '../cms/esquemas';

type Horario = Pick<Evento, 'fecha' | 'solo_mes' | 'hora_inicio' | 'hora_fin'>;

/** Instante de una fecha y hora de Lima, que es siempre UTC-5. */
export const instanteLima = (fecha: string, hora = '00:00') =>
  new Date(`${fecha}T${formatearHora(hora)}:00-05:00`);

/** AAAA-MM-DD del día siguiente. */
export function diaSiguiente(iso: string): string {
  const [anio, mes, dia] = iso.split('-').map(Number);
  return new Date(Date.UTC(anio, mes - 1, dia + 1)).toISOString().slice(0, 10);
}

/** Instante en que el evento pasa a "realizado". */
export function finDeEvento(e: Horario): Date {
  if (e.solo_mes) {
    const [anio, mes] = e.fecha.split('-').map(Number);
    return instanteLima(new Date(Date.UTC(anio, mes, 1)).toISOString().slice(0, 10));
  }
  if (!e.hora_fin) return instanteLima(diaSiguiente(e.fecha));
  const cruzaMedianoche =
    e.hora_inicio && formatearHora(e.hora_fin) <= formatearHora(e.hora_inicio);
  return instanteLima(cruzaMedianoche ? diaSiguiente(e.fecha) : e.fecha, e.hora_fin);
}

export function yaPaso(e: Horario, ahora = new Date()): boolean {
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

/** "18:30" a partir de HH:MM o HH:MM:SS. */
export function formatearHora(hora: string): string {
  return hora.slice(0, 5);
}
