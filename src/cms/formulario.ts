/** Formularios generados desde los esquemas Zod. Los nombres siguen la ruta: "portada.boton.url". */
import { z } from 'astro/zod';
import type { SupabaseClient } from '@supabase/supabase-js';

export interface Nodo {
  def: {
    type: string;
    innerType?: Nodo;
    element?: Nodo;
    keyType?: Nodo;
    valueType?: Nodo;
  };
  shape?: Record<string, Nodo>;
  options?: string[];
  maxLength?: number | null;
}

export type Errores = Record<string, string>;

export function desenvolver(esquema: unknown) {
  let nodo = esquema as Nodo;
  let opcional = false;
  while (nodo.def.innerType) {
    opcional = true;
    nodo = nodo.def.innerType;
  }
  return { nodo, opcional };
}

export const esImagen = (n: Nodo) => !!n.shape && 'url' in n.shape && 'alt' in n.shape;

/** Lee un campo del formulario. Lo vacío queda como undefined. */
export function leer(esquema: unknown, datos: FormData, ruta: string): unknown {
  const { nodo, opcional } = desenvolver(esquema);
  const texto = (n: string) =>
    String(datos.get(n) ?? '')
      .replace(/\r\n/g, '\n')
      .trim();
  const sub = (n: string) => (ruta ? `${ruta}.${n}` : n);

  if (esImagen(nodo)) {
    const archivo = datos.get(ruta);
    const hayNueva = archivo instanceof File && archivo.size > 0;
    const url = hayNueva ? `nueva:${ruta}` : datos.has(sub('quitar')) ? '' : texto(sub('url'));
    // La descripción guardada es de la foto anterior: con una nueva, se vuelve a generar.
    return url ? { url, alt: hayNueva ? '' : texto(sub('alt')) } : undefined;
  }
  if (nodo.shape) {
    const objeto = Object.fromEntries(
      Object.entries(nodo.shape).map(([k, v]) => [k, leer(v, datos, sub(k))]),
    );
    const vacio = Object.values(objeto).every((v) => v === undefined);
    return vacio && opcional ? undefined : objeto;
  }
  if (nodo.def.type === 'record') {
    const entradas = nodo.def.keyType!.options!.map(
      (k) => [k, leer(z.optional(nodo.def.valueType as never), datos, sub(k))] as const,
    );
    return Object.fromEntries(entradas.filter(([, v]) => v !== undefined));
  }
  if (nodo.def.type === 'array') {
    const indices = new Set<string>();
    for (const clave of datos.keys()) {
      if (!clave.startsWith(`${ruta}.`)) continue;
      indices.add(clave.slice(ruta.length + 1).split('.')[0]!);
    }
    return [...indices]
      .map((i) => leer(z.optional(nodo.def.element as never), datos, sub(i)))
      .filter((v) => v !== undefined);
  }
  if (nodo.def.type === 'boolean') return datos.has(ruta);
  if (nodo.def.type === 'number') return texto(ruta) ? Number(texto(ruta)) : undefined;
  return texto(ruta) || undefined;
}

/**
 * El panel no pide describir las fotos: a las que no tienen descripción les pone una con el nombre
 * de lo que muestran, para los lectores de pantalla.
 */
export function describirImagenes(valor: unknown, descripcion: string): void {
  if (Array.isArray(valor)) return valor.forEach((v) => describirImagenes(v, descripcion));
  if (!valor || typeof valor !== 'object') return;
  const objeto = valor as Record<string, unknown>;
  if ('url' in objeto && 'alt' in objeto) objeto.alt ||= (descripcion || 'LEAD UNI').slice(0, 200);
  const propia = typeof objeto.nombre === 'string' ? `Foto de ${objeto.nombre}` : descripcion;
  for (const v of Object.values(objeto)) describirImagenes(v, propia);
}

const mensaje: z.core.$ZodErrorMap = (i) => {
  if (i.input == null || i.input === '') return 'Obligatorio';
  if (i.code === 'too_big') {
    const unidad = i.origin === 'string' ? ' caracteres' : i.origin === 'array' ? ' elementos' : '';
    return `Máximo ${i.maximum}${unidad}`;
  }
  if (i.code === 'too_small') {
    return i.origin === 'string' ? 'Obligatorio' : `Mínimo ${i.minimum}`;
  }
  if (i.code === 'invalid_format' && i.format === 'email') return 'Correo no válido';
  return 'Valor no válido';
};

export function validar(esquema: z.ZodType, valores: unknown) {
  const resultado = esquema.safeParse(valores, { error: mensaje });
  const errores: Errores = {};
  for (const i of resultado.error?.issues ?? []) {
    const ruta = i.path.join('.');
    errores[ruta] ??= i.path.at(-1) === 'alt' ? 'Describe la imagen' : i.message;
  }
  return { datos: resultado.data as unknown, errores };
}

const extensiones: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/avif': 'avif',
};
/** Límite por envío, para no agotar la memoria del servidor. */
const pesoMaximo = 4 * 1024 * 1024;

export function revisarImagenes(datos: FormData, errores: Errores) {
  for (const [ruta, valor] of datos) {
    if (!(valor instanceof File) || valor.size === 0) continue;
    if (!extensiones[valor.type]) errores[ruta] = 'Usa una imagen JPG, PNG, WebP o AVIF';
    else if (valor.size > pesoMaximo) errores[ruta] = 'La imagen pesa más de 4 MB';
  }
}

/** Sube las imágenes nuevas y cambia cada "nueva:ruta" por su dirección pública. */
export async function subirImagenes(
  supabase: SupabaseClient,
  carpeta: string,
  datos: FormData,
  valor: unknown,
): Promise<unknown> {
  if (typeof valor === 'string' && valor.startsWith('nueva:')) {
    const archivo = datos.get(valor.slice('nueva:'.length)) as File;
    const ruta = `${carpeta}/${crypto.randomUUID()}.${extensiones[archivo.type]}`;
    const almacen = supabase.storage.from('imagenes');
    const { error } = await almacen.upload(ruta, archivo, { contentType: archivo.type });
    if (error) throw new Error('No se pudo subir la imagen. Intenta de nuevo.');
    return almacen.getPublicUrl(ruta).data.publicUrl;
  }
  if (Array.isArray(valor)) {
    const lista = [];
    for (const v of valor) lista.push(await subirImagenes(supabase, carpeta, datos, v));
    return lista;
  }
  if (valor && typeof valor === 'object') {
    const objeto: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(valor)) {
      objeto[k] = await subirImagenes(supabase, carpeta, datos, v);
    }
    return objeto;
  }
  return valor;
}
