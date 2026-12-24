import type { Evento } from '../cms/esquemas';
import { diaSiguiente, finDeEvento, instanteLima } from './fechas';

type EventoCalendario = Pick<
  Evento,
  | 'slug'
  | 'titulo'
  | 'fecha'
  | 'solo_mes'
  | 'hora_inicio'
  | 'hora_fin'
  | 'lugar'
  | 'resumen'
  | 'luma_url'
>;

const compacta = (fecha: string) => fecha.replaceAll('-', '');
const enUtc = (instante: Date) => instante.toISOString().replace(/[-:]|\.\d{3}/g, '');

/** Sin `fin`, el evento no tiene hora de cierre conocida. */
function periodo(e: EventoCalendario) {
  if (!e.hora_inicio) {
    return { todoElDia: true, inicio: compacta(e.fecha), fin: compacta(diaSiguiente(e.fecha)) };
  }
  return {
    todoElDia: false,
    inicio: enUtc(instanteLima(e.fecha, e.hora_inicio)),
    fin: e.hora_fin ? enUtc(finDeEvento(e)) : undefined,
  };
}

/** Texto del evento: resumen y enlaces, sin líneas vacías. */
const detalle = (e: EventoCalendario, pagina?: string) =>
  [e.resumen, e.luma_url && `Registro: ${e.luma_url}`, pagina].filter(Boolean).join('\n');

/** Enlace para guardar el evento en Google Calendar. Null si no se conoce el día. */
export function enlaceGoogle(e: EventoCalendario, pagina?: string): string | null {
  if (e.solo_mes) return null;
  const { inicio, fin = inicio } = periodo(e);
  const enlace = new URL('https://calendar.google.com/calendar/render');
  enlace.searchParams.set('action', 'TEMPLATE');
  enlace.searchParams.set('text', e.titulo);
  enlace.searchParams.set('dates', `${inicio}/${fin}`);
  enlace.searchParams.set('details', detalle(e, pagina));
  if (e.lugar) enlace.searchParams.set('location', e.lugar);
  return enlace.href;
}

const escapar = (texto: string) => texto.replace(/[\\,;]/g, '\\$&').replace(/\r\n|\r|\n/g, '\\n');

/** RFC 5545: líneas de hasta 75 bytes; las continuaciones empiezan con un espacio. */
function plegar(linea: string): string {
  const codificador = new TextEncoder();
  let bytes = 0;
  let salida = '';
  for (const caracter of linea) {
    const largo = codificador.encode(caracter).length;
    if (bytes + largo > 75) {
      salida += '\r\n ';
      bytes = 1;
    }
    salida += caracter;
    bytes += largo;
  }
  return salida;
}

/** Contenido del archivo .ics. Null si no se conoce el día. */
export function textoIcs(
  e: EventoCalendario,
  pagina?: string,
  generado: Date = new Date(),
): string | null {
  if (e.solo_mes) return null;
  const { todoElDia, inicio, fin } = periodo(e);
  const tipo = todoElDia ? ';VALUE=DATE' : '';
  const lineas = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//LEAD UNI//Eventos//ES',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${e.slug}@leaduni.page`,
    `DTSTAMP:${enUtc(generado)}`,
    `DTSTART${tipo}:${inicio}`,
    fin && `DTEND${tipo}:${fin}`,
    `SUMMARY:${escapar(e.titulo)}`,
    `DESCRIPTION:${escapar(detalle(e, pagina))}`,
    e.lugar && `LOCATION:${escapar(e.lugar)}`,
    pagina && `URL:${pagina}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].filter((linea): linea is string => Boolean(linea));
  return lineas.map((linea) => `${plegar(linea)}\r\n`).join('');
}
