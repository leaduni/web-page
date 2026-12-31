// Contenido para construir sin Supabase. Debe coincidir con supabase/seed.sql.
import { eventos as eventosLocales } from '../data/eventos';
import { fotosPilar, pilares as pilaresLocales } from '../data/pilares';
import { aliados as aliadosLocales, testimonios as testimoniosLocales } from '../data/comunidad';
import { sitio } from '../data/sitio';
import type { ClaveDocumento } from './esquemas';

type Fila = Record<string, unknown> & { id: string };

const urlDe = (src: string | { src: string }) => (typeof src === 'string' ? src : src.src);

export const respaldo: Record<string, Fila[]> = {
  pilares: pilaresLocales.map((p, i) => ({
    id: p.slug,
    estado: 'publicado',
    orden: i + 1,
    slug: p.slug,
    nombre: p.nombre,
    descripcion: p.descripcion,
    descripcion_larga: p.descripcionLarga ?? null,
    icono: p.icono,
    color: p.color,
    imagen: fotosPilar[p.slug] ? { url: fotosPilar[p.slug].url, alt: `Foto de ${p.nombre}` } : null,
  })),

  eventos: eventosLocales.map((e) => ({
    id: e.slug,
    estado: 'publicado',
    slug: e.slug,
    titulo: e.titulo,
    fecha: e.fecha,
    solo_mes: e.soloMes ?? false,
    pilar: e.pilar ?? null,
    lugar: e.lugar ?? null,
    resumen: e.resumen,
    luma_url: e.luma ?? null,
    imagen: e.fotos?.[0] ? { url: urlDe(e.fotos[0].src), alt: e.fotos[0].alt } : null,
    galeria: (e.fotos ?? []).slice(1).map((f) => ({ url: urlDe(f.src), alt: f.alt })),
  })),

  aliados: aliadosLocales.map((a, i) => ({
    id: a.nombre,
    estado: 'publicado',
    orden: i + 1,
    nombre: a.nombre,
    logo: { url: urlDe(a.logo), alt: a.nombre },
    url: a.url ?? null,
  })),

  testimonios: testimoniosLocales.map((t, i) => ({
    id: t.nombre,
    estado: 'publicado',
    orden: i + 1,
    nombre: t.nombre,
    carrera: t.carrera,
    pilar: t.pilar,
    foto: t.foto ? { url: urlDe(t.foto), alt: t.nombre } : null,
    cita: t.cita,
  })),

  // Hechos ya publicados en src/data/eventos.ts.
  logros: [
    {
      id: 'bicampeonato-lead-games',
      estado: 'publicado',
      orden: 0,
      titulo: 'Bicampeones de los LEAD Games',
      anio: 2026,
      descripcion: 'LEAD UNI ganó la copa de los LEAD Games por segunda vez.',
    },
    {
      id: 'chapter-of-the-year',
      estado: 'publicado',
      orden: 1,
      titulo: 'Chapter of the Year',
      anio: 2025,
      descripcion:
        'LEAD UNI recibió tres premios en la LEAD Gala 2025, entre ellos Chapter of the Year.',
    },
    {
      id: 'lead-uni-en-microsoft',
      estado: 'publicado',
      orden: 2,
      titulo: 'LEAD UNI en Microsoft',
      anio: 2025,
      descripcion: 'Presentamos nuestra visión y los primeros proyectos de cada pilar.',
    },
  ],
};

export const documentosRespaldo: Record<ClaveDocumento, Record<string, unknown>> = {
  configuracion: {
    nombre: sitio.nombre,
    descripcion: sitio.descripcion,
    correo: sitio.correo,
    lead_peru_url: sitio.leadPeru,
    redes: sitio.redes.map((r) => ({ ...r })),
    menu: sitio.menu.map((m) => ({ ...m })),
  },
  inicio: {
    portada: {
      frase: sitio.descripcion,
      boton_principal: { texto: 'Conoce los pilares', url: '#pilares' },
      boton_secundario: { texto: 'Contáctanos', url: '/contacto' },
    },
    quienes_somos: {
      titulo: 'Quiénes somos',
      texto:
        'Somos el capítulo de LEAD en la Universidad Nacional de Ingeniería. Desde 2025 formamos líderes con eventos, proyectos y comunidad en 7 pilares.',
      sello: 'Chapter of the Year · LEAD Gala 2025',
      boton: { texto: 'Conoce nuestra historia', url: '/nosotros' },
    },
    pilares: {
      titulo: 'Nuestros 7 pilares',
      texto: 'Cada pilar es un camino para crecer en LEAD UNI. Elige el que más te mueve.',
    },
    eventos: { titulo: 'Lo que hemos vivido' },
    aliados: { titulo: 'Nuestros aliados' },
    testimonios: { titulo: 'Testimonios' },
    cierre: {
      titulo: '¿Listo para liderar?',
      texto: 'Súmate a la comunidad de LEAD UNI o trae a tu organización como aliada.',
      boton_principal: { texto: 'Únete', url: '/unete' },
      boton_secundario: { texto: 'Sé aliado', url: '/aliados' },
      nota: '¿Quieres organizar proyectos? Postula al equipo',
    },
  },
  cifras: { items: [] },
  nosotros: {
    historia: 'Pendiente: historia de LEAD UNI.',
    mision: 'Pendiente: misión de LEAD UNI.',
    valores: [],
  },
  unete: {
    titulo: 'Únete a LEAD UNI',
    texto: 'Pendiente: texto de la página Únete.',
    comunidad: { texto: 'Pendiente: cómo unirse a la comunidad abierta.' },
  },
  seo: { paginas: {} },
};
