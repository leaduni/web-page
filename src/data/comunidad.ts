/**
 * Aliados y testimonios.
 * Vacíos a propósito: no se publican aliados ni citas sin aprobación de la directiva (WEB-3).
 * Mientras estén vacíos, la sección de testimonios se oculta y la de aliados muestra
 * solo la invitación a ser aliado.
 */
import type { ImageMetadata } from 'astro';

export interface Aliado {
  nombre: string;
  logo: ImageMetadata | string;
  url?: string;
}

export interface Testimonio {
  nombre: string;
  carrera: string;
  pilar: string; // slug del pilar
  foto?: ImageMetadata;
  cita: string;
}

export const aliados: Aliado[] = [];

export const testimonios: Testimonio[] = [];
