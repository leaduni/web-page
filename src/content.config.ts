/**
 * Colecciones de contenido (WEB-6): todo viene del CMS en Supabase al construir la web.
 * Los esquemas viven en src/cms/esquemas.ts; para leer documentos únicos con su tipo
 * usa `obtenerDocumento()` de src/cms/contenido.ts.
 */
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import * as esquemas from './cms/esquemas';
import { documentosCms, tablaCms } from './cms/cargador';

export const collections = {
  pilares: defineCollection({ loader: tablaCms('pilares'), schema: esquemas.pilar }),
  eventos: defineCollection({ loader: tablaCms('eventos', 'fecha.desc'), schema: esquemas.evento }),
  aliados: defineCollection({ loader: tablaCms('aliados'), schema: esquemas.aliado }),
  logros: defineCollection({ loader: tablaCms('logros'), schema: esquemas.logro }),
  testimonios: defineCollection({ loader: tablaCms('testimonios'), schema: esquemas.testimonio }),
  preguntas: defineCollection({ loader: tablaCms('preguntas'), schema: esquemas.pregunta }),
  documentos: defineCollection({
    loader: documentosCms(),
    schema: z.object({
      clave: z.enum(esquemas.clavesDocumento),
      contenido: z.record(z.string(), z.unknown()),
    }),
  }),
};
