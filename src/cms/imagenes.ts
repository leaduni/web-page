import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';
import type { Imagen } from './esquemas';

const locales = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/fotos/*.{jpg,jpeg,png,webp,avif}',
  { eager: true },
);

export type FuenteImagen =
  | { tipo: 'local'; src: ImageMetadata }
  | { tipo: 'remota'; src: string }
  | { tipo: 'directa'; src: string };

/** El respaldo guarda rutas de desarrollo (/@fs/.../src/assets/...); el CMS, URL de Supabase. */
export function resolverImagen({ url }: Pick<Imagen, 'url'>): FuenteImagen {
  const ruta = url.split('?')[0];
  const inicio = ruta.lastIndexOf('/src/assets/');
  if (inicio >= 0) {
    const local = locales[ruta.slice(inicio)];
    if (!local) throw new Error(`No existe la imagen local "${ruta.slice(inicio)}".`);
    return { tipo: 'local', src: local.default };
  }
  const optimizable = /^https:\/\/[^/]+\.supabase\.co\//.test(url) && !/\.svg$/i.test(ruta);
  return { tipo: optimizable ? 'remota' : 'directa', src: url };
}

/** Dirección de una foto en pequeño para el panel; null si no hay foto o ya no existe. */
export async function miniatura(imagen: unknown, width: number): Promise<string | null> {
  const url = (imagen as { url?: string } | null | undefined)?.url;
  if (!url?.match(/^(https?:|\/)/)) return null;
  try {
    const fuente = resolverImagen({ url });
    if (fuente.tipo !== 'local') return fuente.src;
    return (await getImage({ src: fuente.src, width, format: 'webp' })).src;
  } catch {
    return null;
  }
}
