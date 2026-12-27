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
