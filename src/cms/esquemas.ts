// Los límites de largo se repiten en supabase/migrations: cambia ambos.
import { z } from 'astro/zod';

const texto = (max: number) => z.string().trim().min(1).max(max);
const textoOpcional = (max: number) => z.string().trim().max(max).nullish();
const slug = z
  .string()
  .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'Solo minúsculas, números y guiones (ej. lead-her-2026)');
const enlace = z.string().regex(/^https?:\/\//, 'Debe empezar con https://');

const estados = ['borrador', 'publicado'] as const;
const estado = z.enum(estados);

const imagen = z.object({
  url: z.string().min(1),
  alt: texto(200),
});
export type Imagen = z.infer<typeof imagen>;

const iconosPilar = [
  'compass',
  'laptop',
  'briefcase',
  'handshake',
  'star',
  'rocket',
  'puzzle',
  'megaphone',
] as const;
export type IconoPilar = (typeof iconosPilar)[number];

const comunes = {
  id: z.string(),
  estado,
  orden: z.number().int().default(0),
};

export const pilar = z.object({
  ...comunes,
  slug,
  nombre: texto(40),
  descripcion: texto(160),
  descripcion_larga: textoOpcional(3000),
  icono: z.enum(iconosPilar),
  color: z.string().regex(/^#[0-9A-Fa-f]{6}$/, 'Color en formato #RRGGBB'),
  imagen: imagen.nullish(),
  actividades: z
    .array(z.object({ nombre: texto(60), texto: texto(200) }))
    .max(8)
    .nullish(),
  lider_nombre: textoOpcional(80),
  lider_foto: imagen.nullish(),
  convocatoria_abierta: z.boolean().default(false),
  convocatoria_texto: textoOpcional(600),
  convocatoria_cierre: z.string().nullish(),
});
export type Pilar = z.infer<typeof pilar>;

const ponente = z.object({
  nombre: texto(80),
  cargo: textoOpcional(120),
  foto: imagen.nullish(),
});

export const evento = z.object({
  id: comunes.id,
  estado,
  slug,
  titulo: texto(80),
  /** AAAA-MM-DD. Con `solo_mes`, el día no es real y no se muestra. */
  fecha: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  solo_mes: z.boolean().default(false),
  pilar: slug.nullish(),
  lugar: textoOpcional(120),
  resumen: texto(200),
  descripcion: textoOpcional(5000),
  imagen: imagen.nullish(),
  luma_url: z
    .string()
    .regex(/^https:\/\//, 'Debe empezar con https://')
    .nullish(),
  // Después del evento
  asistentes: z.number().int().min(0).nullish(),
  galeria: z.array(imagen).default([]),
  ponentes: z.array(ponente).default([]),
  resumen_posterior: textoOpcional(5000),
});
export type Evento = z.infer<typeof evento>;

export const aliado = z.object({
  ...comunes,
  nombre: texto(80),
  logo: imagen,
  url: enlace.nullish(),
});
export type Aliado = z.infer<typeof aliado>;

export const logro = z.object({
  ...comunes,
  titulo: texto(100),
  anio: z.number().int().min(2020).max(2100).nullish(),
  descripcion: textoOpcional(300),
  imagen: imagen.nullish(),
});
export type Logro = z.infer<typeof logro>;

export const testimonio = z.object({
  ...comunes,
  nombre: texto(80),
  carrera: texto(80),
  pilar: slug.nullish(),
  foto: imagen.nullish(),
  cita: texto(280),
});
export type Testimonio = z.infer<typeof testimonio>;

const seccionesPregunta = ['unete', 'aliados', 'general'] as const;
export const pregunta = z.object({
  ...comunes,
  pregunta: texto(200),
  respuesta: texto(1000),
  seccion: z.enum(seccionesPregunta),
});
export type Pregunta = z.infer<typeof pregunta>;

const boton = z.object({ texto: texto(30), url: z.string().min(1) });

export const configuracion = z.object({
  nombre: texto(40),
  descripcion: texto(300),
  correo: z.email(),
  logo: imagen.nullish(),
  imagen_compartir: imagen.nullish(),
  lead_peru_url: enlace.nullish(),
  redes: z
    .array(
      z.object({
        nombre: texto(30),
        url: enlace,
        icono: z.enum(['instagram', 'linkedin', 'tiktok', 'facebook', 'youtube', 'x']),
      }),
    )
    .default([]),
  menu: z.array(z.object({ label: texto(20), href: z.string().min(1) })).default([]),
  pie: z.object({ texto: textoOpcional(200) }).default({}),
  pagina_404: z.object({ titulo: textoOpcional(60), texto: textoOpcional(300) }).nullish(),
  pagina_aliados: z
    .object({
      texto: textoOpcional(600),
      beneficios: z
        .array(z.object({ titulo: texto(60), descripcion: textoOpcional(200) }))
        .nullish(),
      foto: imagen.nullish(),
      cierre_titulo: textoOpcional(60),
      cierre_texto: textoOpcional(200),
    })
    .nullish(),
  pagina_pilares: z
    .object({ titulo: textoOpcional(60), texto: textoOpcional(200), foto: imagen.nullish() })
    .nullish(),
  pagina_eventos: z.object({ texto: textoOpcional(200) }).nullish(),
});
export type Configuracion = z.infer<typeof configuracion>;

export const inicio = z.object({
  portada: z.object({
    frase: texto(300),
    boton_principal: boton,
    boton_secundario: boton.nullish(),
  }),
  quienes_somos: z.object({
    titulo: texto(40),
    texto: texto(400),
    sello: textoOpcional(60),
    foto: imagen.nullish(),
    boton: boton.nullish(),
  }),
  pilares: z.object({ titulo: texto(60), texto: textoOpcional(200) }),
  eventos: z.object({ titulo: texto(60) }),
  aliados: z.object({ titulo: texto(60) }),
  testimonios: z.object({ titulo: texto(60) }),
  cierre: z.object({
    titulo: texto(40),
    texto: texto(200),
    boton_principal: boton,
    boton_secundario: boton.nullish(),
  }),
});
export type Inicio = z.infer<typeof inicio>;

export const cifras = z.object({
  items: z
    .array(z.object({ valor: texto(12), etiqueta: texto(40) }))
    .max(8)
    .default([]),
});
export type Cifras = z.infer<typeof cifras>;

export const nosotros = z.object({
  foto: imagen.nullish(),
  red_titulo: textoOpcional(60),
  red_lead: textoOpcional(1500),
  red_paises: z.array(texto(20)).max(4).nullish(),
  cierre: z
    .object({
      titulo: textoOpcional(60),
      texto: textoOpcional(200),
      boton: boton.nullish(),
      foto: imagen.nullish(),
    })
    .nullish(),
});
export type Nosotros = z.infer<typeof nosotros>;

export const unete = z.object({
  titulo: texto(80),
  texto: texto(600),
  comunidad: z.object({ texto: texto(400), url: enlace.nullish() }),
  equipo: z.object({ texto: textoOpcional(200) }).nullish(),
  ven: z
    .array(z.object({ verbo: texto(12), detalle: texto(150) }))
    .max(8)
    .nullish(),
});
export type Unete = z.infer<typeof unete>;

export const ciclos = [...Array.from({ length: 10 }, (_, i) => `${i + 1}`), 'Egresado'] as const;

/** Formulario de /convocatoria/<pilar>. Los mensajes los lee quien postula. */
const respuesta = (max: number, falta: string) =>
  z
    .string(falta)
    .trim()
    .min(1, falta)
    .max(max, `Hay una respuesta demasiado larga: el máximo es ${max} caracteres.`);
export const postulacion = z.object({
  pilar: slug,
  nombre: respuesta(100, 'Escribe tu nombre.'),
  correo: respuesta(200, 'Escribe tu correo.').pipe(z.email('Revisa tu correo.')),
  whatsapp: z
    .string('Escribe tu WhatsApp.')
    .transform((t) => t.replace(/[\s().-]/g, ''))
    .pipe(z.string().regex(/^\+?\d{9,15}$/, 'Revisa tu WhatsApp: debe tener al menos 9 dígitos.')),
  codigo: z
    .string('Escribe tu código UNI.')
    .transform((t) => t.replace(/[\s-]/g, '').toUpperCase())
    .pipe(z.string().regex(/^[0-9A-Z]{6,12}$/, 'Revisa tu código UNI.')),
  carrera: respuesta(80, 'Escribe tu carrera.'),
  ciclo: z.enum(ciclos, 'Elige tu ciclo.'),
  motivo: respuesta(1000, 'Cuéntanos por qué quieres unirte.'),
  acepta: z.literal('on', 'Falta aceptar el uso de tus datos.'),
});

export const mensajeContacto = z.object({
  nombre: respuesta(100, 'Escribe tu nombre.'),
  correo: respuesta(200, 'Escribe tu correo.').pipe(z.email('Revisa tu correo.')),
  asunto: respuesta(150, 'Escribe el asunto.'),
  mensaje: respuesta(5000, 'Escribe tu mensaje.'),
});

const seoPagina = z.object({
  titulo: textoOpcional(60),
  descripcion: textoOpcional(160),
  imagen: imagen.nullish(),
});
const paginasSeo = [
  'inicio',
  'nosotros',
  'pilares',
  'eventos',
  'unete',
  'contacto',
  'aliados',
] as const;
export const seo = z.object({
  paginas: z.partialRecord(z.enum(paginasSeo), seoPagina).default({}),
});
export type Seo = z.infer<typeof seo>;

/** Esquema del `contenido` de cada documento, por clave. */
export const documentos = {
  configuracion,
  inicio,
  cifras,
  nosotros,
  unete,
  seo,
} as const;
export type ClaveDocumento = keyof typeof documentos;
export const clavesDocumento = Object.keys(documentos) as ClaveDocumento[];
