import type { ImageMetadata } from 'astro';
import fotoMicrosoft1 from '../assets/fotos/equipo-microsoft-1.jpeg';
import fotoMicrosoft2 from '../assets/fotos/equipo-microsoft-2.jpeg';

/**
 * Eventos de LEAD UNI.
 * Recopilados de LinkedIn, Instagram, Luma y la web anterior (WEB-3). Pendientes de que la
 * directiva confirme fechas, pilares y lugares; luego vendrán del CMS (WEB-6).
 */
export interface Evento {
  slug: string;
  titulo: string;
  /** Fecha en formato ISO (AAAA-MM-DD). Con `soloMes`, el día no es real y no se muestra. */
  fecha: string;
  /** Solo se conoce el mes (la fuente no da el día). */
  soloMes?: boolean;
  pilar?: string; // slug del pilar
  lugar?: string;
  resumen: string;
  /** Enlace de registro en Luma. Sin él, el botón muestra "Registro próximamente". */
  luma?: string;
  fotos?: { src: ImageMetadata; alt: string }[];
}

export const eventos: Evento[] = [
  {
    slug: 'leadher-2026',
    titulo: 'LEADHer 2026',
    fecha: '2026-11-28',
    pilar: 'impulso-femenino',
    lugar: 'CTIC-UNI',
    resumen:
      'Hackatón para mujeres: equipos de tres resolvieron retos de emprendimiento, movilidad segura y residuos.',
  },
  {
    slug: 'the-hunter-games',
    titulo: 'The Hunter Games',
    fecha: '2026-11-09',
    lugar: 'ACUNI',
    resumen: 'Competencia abierta a estudiantes de todas las universidades.',
  },
  {
    slug: 'lead-mun-uni-2026',
    titulo: 'LEAD MUN UNI 2026',
    fecha: '2026-10-01',
    soloMes: true,
    lugar: 'UNI',
    resumen: 'El primer Modelo de Naciones Unidas de la UNI, con más de 50 participantes.',
  },
  {
    slug: 'lead-discover-day-2026',
    titulo: 'LEAD Discover Day 2026',
    fecha: '2026-09-01',
    soloMes: true,
    pilar: 'lead-academia',
    lugar: 'UTEC',
    resumen: 'Una estación de química para escolares, junto a la red LEAD Americas.',
  },
  {
    slug: 'voluntariado-hogar-de-peluche',
    titulo: 'Voluntariado en Hogar de Peluche',
    fecha: '2026-08-01',
    soloMes: true,
    pilar: 'impacto-social',
    resumen: 'Jornada de voluntariado del pilar de Impacto Social.',
  },
  {
    slug: 'el-mejor-programador',
    titulo: 'El Mejor Programador',
    // Año por confirmar.
    fecha: '2026-07-24',
    lugar: 'Microsoft Perú',
    resumen: 'Competencia de programación con becas de DMC Institute para los ganadores.',
  },
  {
    slug: 'lead-gala-2025',
    titulo: 'LEAD Gala 2025',
    fecha: '2025-12-27',
    pilar: 'desarrollo-del-capitulo',
    resumen: 'LEAD UNI recibió tres premios, entre ellos Chapter of the Year.',
  },
  {
    slug: 'ai-recap-2025',
    titulo: 'AI Recap 2025',
    fecha: '2025-10-24',
    resumen: 'Cuatro ponentes sobre inteligencia artificial, con el apoyo de Microsoft.',
  },
  {
    slug: 'entrevistas-sin-filtro',
    titulo: 'Tech Talk: Entrevistas sin filtro',
    fecha: '2025-08-03',
    pilar: 'liderazgo',
    lugar: 'Virtual',
    resumen: 'Antuanet Elias Ayllon contó qué valoran de verdad los reclutadores de tecnología.',
  },
  {
    slug: 'lead-discovery-day-2025',
    titulo: 'Lead Discovery Day 2025',
    fecha: '2025-07-26',
    pilar: 'lead-academia',
    lugar: 'OpenPUCP',
    resumen: 'Juegos interactivos y realidad virtual para escolares, con más de 10 capítulos LEAD.',
  },
  {
    slug: 'little-einsteins',
    titulo: 'Little Einsteins',
    fecha: '2025-07-22',
    pilar: 'impacto-social',
    lugar: 'Colegio Nuestra Señora de Lourdes',
    resumen: 'Charlas y dinámicas para despertar el interés por la ciencia en escolares.',
  },
  {
    slug: 'presentacion-microsoft',
    titulo: 'LEAD UNI en Microsoft',
    fecha: '2025-07-07',
    pilar: 'desarrollo-del-capitulo',
    lugar: 'Microsoft Perú',
    resumen: 'Presentamos nuestra visión y los primeros proyectos de cada pilar.',
    // Confirmar que las fotos son de esta visita.
    fotos: [
      { src: fotoMicrosoft1, alt: 'Equipo de LEAD UNI frente al letrero de Microsoft' },
      { src: fotoMicrosoft2, alt: 'Integrantes de LEAD UNI en las oficinas de Microsoft' },
    ],
  },
  {
    slug: 'women-leading-data-ia',
    titulo: 'Women Leading Data & IA',
    fecha: '2025-06-13',
    pilar: 'impulso-femenino',
    resumen: 'Mujeres líderes en tecnología contaron cómo usan datos e IA para liderar el cambio.',
  },
  {
    slug: 'google-cloud-skills-boost',
    titulo: 'Google Cloud Skills Boost',
    fecha: '2025-05-25',
    pilar: 'excelencia-academica',
    lugar: 'Virtual',
    resumen: 'Cursos gratuitos de IA, datos y nube para certificarse con Google.',
  },
  {
    slug: 'primera-integracion',
    titulo: 'Primera integración',
    fecha: '2025-05-18',
    pilar: 'desarrollo-del-capitulo',
    resumen: 'El primer encuentro de todo el equipo de LEAD UNI.',
  },
  {
    slug: 'lanzamiento-lead-uni',
    titulo: 'Lanzamiento de LEAD UNI',
    fecha: '2025-03-26',
    lugar: 'UNI',
    resumen: 'El evento con el que LEAD UNI se presentó en la universidad.',
  },
];

const porFecha = (a: Evento, b: Evento) => a.fecha.localeCompare(b.fecha);
const hoy = () => new Date().toLocaleDateString('en-CA', { timeZone: 'America/Lima' });

/** Eventos con fecha futura, del más cercano al más lejano. */
export function eventosProximos(): Evento[] {
  return eventos.filter((e) => e.fecha >= hoy()).sort(porFecha);
}

/** Eventos ya realizados, del más reciente al más antiguo. */
export function eventosRealizados(limite?: number): Evento[] {
  const lista = eventos
    .filter((e) => e.fecha < hoy())
    .sort(porFecha)
    .reverse();
  return limite ? lista.slice(0, limite) : lista;
}

export function formatearFecha(iso: string) {
  const fecha = new Date(`${iso}T12:00:00`);
  return {
    dia: fecha.toLocaleDateString('es-PE', { day: '2-digit' }),
    mes: fecha.toLocaleDateString('es-PE', { month: 'short' }).replace('.', ''),
    anio: fecha.toLocaleDateString('es-PE', { year: 'numeric' }),
    largo: fecha.toLocaleDateString('es-PE', { weekday: 'long', day: 'numeric', month: 'long' }),
  };
}
