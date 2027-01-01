import type { z } from 'astro/zod';
import * as esquemas from './esquemas';
import { describirImagenes, desenvolver, leer, validar } from './formulario';

type Tipo =
  | 'texto'
  | 'parrafo'
  | 'numero'
  | 'fecha'
  | 'url'
  | 'color'
  | 'casilla'
  | 'opciones'
  | 'pilar'
  | 'imagen'
  | 'lista';

export interface Campo {
  nombre: string;
  etiqueta: string;
  tipo?: Tipo;
  ayuda?: string;
  /** Empieza una fila propia, que comparte con los campos cortos que siguen. */
  enFila?: boolean;
}

export interface Coleccion {
  nombre: string;
  singular: string;
  /** Campo que identifica cada fila en la lista y del que sale el slug. */
  titulo: string;
  orden: { campo: string; ascendente: boolean };
  esquema: z.ZodObject;
  campos: Campo[];
}

const slug: Campo = {
  nombre: 'slug',
  etiqueta: 'Dirección web',
  ayuda: 'Déjalo vacío para generarlo desde el nombre.',
};
const orden: Campo = {
  nombre: 'orden',
  etiqueta: 'Orden',
  tipo: 'numero',
  ayuda: 'El menor sale primero.',
};
const porOrden = { campo: 'orden', ascendente: true };

export const colecciones = {
  eventos: {
    nombre: 'Eventos',
    singular: 'evento',
    titulo: 'titulo',
    orden: { campo: 'fecha', ascendente: false },
    esquema: esquemas.evento,
    campos: [
      { nombre: 'titulo', etiqueta: 'Título' },
      slug,
      { nombre: 'fecha', etiqueta: 'Fecha', tipo: 'fecha' },
      { nombre: 'solo_mes', etiqueta: 'Mostrar solo el mes', tipo: 'casilla' },
      { nombre: 'pilar', etiqueta: 'Pilar', tipo: 'pilar' },
      { nombre: 'lugar', etiqueta: 'Lugar' },
      { nombre: 'imagen', etiqueta: 'Foto de portada', tipo: 'imagen' },
      { nombre: 'resumen', etiqueta: 'Resumen', tipo: 'parrafo' },
      { nombre: 'descripcion', etiqueta: 'Descripción', tipo: 'parrafo' },
      { nombre: 'asistentes', etiqueta: 'Asistentes', tipo: 'numero' },
      // Sin luma_url, resumen_posterior ni ponentes: por ahora no se usan en el panel.
      { nombre: 'galeria', etiqueta: 'Galería', tipo: 'lista' },
    ],
  },
  pilares: {
    nombre: 'Pilares',
    singular: 'pilar',
    titulo: 'nombre',
    orden: porOrden,
    esquema: esquemas.pilar,
    campos: [
      { nombre: 'nombre', etiqueta: 'Nombre' },
      slug,
      { nombre: 'imagen', etiqueta: 'Foto de portada', tipo: 'imagen' },
      { nombre: 'descripcion', etiqueta: 'Descripción corta', tipo: 'parrafo' },
      { nombre: 'descripcion_larga', etiqueta: 'Descripción larga', tipo: 'parrafo' },
      { nombre: 'actividades', etiqueta: 'Qué hacemos', tipo: 'lista' },
      { nombre: 'icono', etiqueta: 'Ícono', tipo: 'opciones', enFila: true },
      { nombre: 'lider_nombre', etiqueta: 'Nombre de quien lidera' },
      { nombre: 'color', etiqueta: 'Color', tipo: 'color' },
      orden,
    ],
  },
  aliados: {
    nombre: 'Aliados',
    singular: 'aliado',
    titulo: 'nombre',
    orden: porOrden,
    esquema: esquemas.aliado,
    campos: [
      { nombre: 'nombre', etiqueta: 'Nombre' },
      { nombre: 'logo', etiqueta: 'Logo', tipo: 'imagen' },
      { nombre: 'url', etiqueta: 'Sitio web', tipo: 'url' },
      orden,
    ],
  },
  logros: {
    nombre: 'Logros',
    singular: 'logro',
    titulo: 'titulo',
    orden: porOrden,
    esquema: esquemas.logro,
    campos: [
      { nombre: 'titulo', etiqueta: 'Título' },
      { nombre: 'anio', etiqueta: 'Año', tipo: 'numero' },
      { nombre: 'descripcion', etiqueta: 'Descripción', tipo: 'parrafo' },
      { nombre: 'imagen', etiqueta: 'Imagen', tipo: 'imagen' },
      orden,
    ],
  },
  testimonios: {
    nombre: 'Testimonios',
    singular: 'testimonio',
    titulo: 'nombre',
    orden: porOrden,
    esquema: esquemas.testimonio,
    campos: [
      { nombre: 'nombre', etiqueta: 'Nombre' },
      { nombre: 'carrera', etiqueta: 'Carrera' },
      { nombre: 'pilar', etiqueta: 'Pilar', tipo: 'pilar' },
      { nombre: 'cita', etiqueta: 'Testimonio', tipo: 'parrafo' },
      { nombre: 'foto', etiqueta: 'Foto', tipo: 'imagen' },
      orden,
    ],
  },
  preguntas: {
    nombre: 'Preguntas frecuentes',
    singular: 'pregunta',
    titulo: 'pregunta',
    orden: porOrden,
    esquema: esquemas.pregunta,
    campos: [
      { nombre: 'pregunta', etiqueta: 'Pregunta' },
      { nombre: 'respuesta', etiqueta: 'Respuesta', tipo: 'parrafo' },
      { nombre: 'seccion', etiqueta: 'Sección', tipo: 'opciones' },
      orden,
    ],
  },
} satisfies Record<string, Coleccion>;

export type Tabla = keyof typeof colecciones;
export const esTabla = (t: string | undefined): t is Tabla => !!t && Object.hasOwn(colecciones, t);

export type Fila = Record<string, unknown>;

const base = (c: Coleccion, campo: string) => desenvolver(c.esquema.shape[campo]).nodo;
export const largoMaximo = (c: Coleccion, campo: string) => base(c, campo).maxLength ?? undefined;
export const opcionesDe = (c: Coleccion, campo: string) => base(c, campo).options ?? [];

const aSlug = (t: string) =>
  t
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** Convierte el formulario en una fila y la valida. Las imágenes nuevas quedan con url "nueva". */
export function leerFormulario(c: Coleccion, datos: FormData, actual: Fila | null) {
  const texto = (n: string) =>
    String(datos.get(n) ?? '')
      .replace(/\r\n/g, '\n')
      .trim();
  const valores: Fila = { estado: texto('estado') };

  for (const { nombre, tipo } of c.campos) {
    if (tipo === 'imagen' || tipo === 'lista') {
      valores[nombre] = leer(c.esquema.shape[nombre], datos, nombre) ?? null;
    } else if (tipo === 'casilla') {
      valores[nombre] = datos.has(nombre);
    } else if (tipo === 'numero') {
      valores[nombre] = texto(nombre) ? Number(texto(nombre)) : nombre === 'orden' ? 0 : null;
    } else {
      valores[nombre] = texto(nombre) || null;
    }
  }
  if (c.campos.some((x) => x.nombre === 'slug') && !valores.slug) {
    valores.slug = aSlug(texto(c.titulo)) || null;
  }

  const nombre = texto(c.titulo);
  describirImagenes(valores, nombre && `Foto de ${nombre}`);

  const { datos: validos, errores } = validar(c.esquema, {
    ...valores,
    id: String(actual?.id ?? 'nueva'),
  });
  if (errores[c.titulo]) delete errores.slug;

  // Solo los campos del formulario.
  const fila: Fila = {};
  const limpio = (validos ?? valores) as Fila;
  for (const n of [...c.campos.map((x) => x.nombre), 'estado']) fila[n] = limpio[n] ?? null;

  return { valores, fila, errores };
}
