/**
 * Eventos de LEAD UNI.
 * Recopilados de LinkedIn, Instagram, Luma y la web anterior (WEB-3), y de las fotos que
 * entregó LEAD UNI, cuyas fechas coinciden con las de la cámara. Se cargan en el CMS con
 * supabase/contenido-2026.sql.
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
  /** La primera es la portada. `src` es la ruta desde la raíz del proyecto. */
  fotos?: { src: string; alt: string }[];
}

export const eventos: Evento[] = [
  {
    slug: 'chocoluni-2026',
    titulo: 'Chocoluni 2026',
    fecha: '2026-12-19',
    pilar: 'impacto-social',
    resumen: 'Una tarde de juegos y baile con niños y niñas por Navidad.',
    fotos: [
      {
        src: '/src/assets/fotos/chocoluni-2026-1.jpg',
        alt: 'Voluntarios de LEAD UNI dirigen un baile con niños y niñas en una losa deportiva',
      },
    ],
  },
  {
    slug: 'leadher-2026',
    titulo: 'LEADHer 2026',
    fecha: '2026-11-28',
    pilar: 'impulso-femenino',
    lugar: 'CTIC-UNI',
    resumen:
      'Hackatón para mujeres: equipos de tres resolvieron retos de emprendimiento, movilidad segura y residuos.',
    fotos: [
      {
        src: '/src/assets/fotos/leadher-2026-1.jpg',
        alt: 'Participantes y organizadores de LEADHer en el escenario del CTIC-UNI',
      },
      {
        src: '/src/assets/fotos/leadher-2026-2.jpg',
        alt: 'Tres participantes de LEADHer con sus premios',
      },
      {
        src: '/src/assets/fotos/leadher-2026-3.jpg',
        alt: 'Tres invitadas de LEADHer con flores y certificados',
      },
    ],
  },
  {
    slug: 'visita-ism',
    titulo: 'Visita a Industrias San Miguel',
    fecha: '2026-11-24',
    pilar: 'desarrollo-profesional',
    lugar: 'Industrias San Miguel',
    resumen: 'Recorrimos las instalaciones de Industrias San Miguel (ISM).',
    fotos: [
      {
        src: '/src/assets/fotos/visita-ism-1.jpg',
        alt: 'Grupo de LEAD UNI en la entrada de Industrias San Miguel',
      },
      {
        src: '/src/assets/fotos/visita-ism-2.jpg',
        alt: 'El grupo con casco y bata durante la visita a ISM',
      },
    ],
  },
  {
    slug: 'the-hunter-games',
    titulo: 'The Hunter Games',
    fecha: '2026-11-09',
    lugar: 'ACUNI',
    resumen: 'Competencia abierta a estudiantes de todas las universidades.',
  },
  {
    slug: 'visita-hogar-adulto-mayor',
    titulo: 'Visita al Hogar del Adulto Mayor',
    fecha: '2026-10-08',
    pilar: 'impacto-social',
    resumen: 'Compartimos una mañana de juegos y dinámicas con adultos mayores.',
    fotos: [
      {
        src: '/src/assets/fotos/hogar-adulto-mayor-1.jpg',
        alt: 'Dos señoras juegan en una mesa junto a voluntarias',
      },
      {
        src: '/src/assets/fotos/hogar-adulto-mayor-2.jpg',
        alt: 'Voluntarios conversan con adultos mayores en el jardín',
      },
      {
        src: '/src/assets/fotos/hogar-adulto-mayor-3.jpg',
        alt: 'Dinámica con escaleras de agilidad en el jardín',
      },
      {
        src: '/src/assets/fotos/hogar-adulto-mayor-4.jpg',
        alt: 'Un voluntario habla ante el grupo de adultos mayores',
      },
    ],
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
    slug: 'lead-mun-uni-2026',
    titulo: 'LEAD MUN UNI 2026',
    fecha: '2026-08-29',
    lugar: 'UNI',
    resumen: 'El primer Modelo de Naciones Unidas de la UNI, con más de 50 participantes.',
    fotos: [
      {
        src: '/src/assets/fotos/lead-mun-uni-2026-1.jpg',
        alt: 'Delegados y organizadores del LEAD MUN',
      },
      { src: '/src/assets/fotos/lead-mun-uni-2026-2.jpg', alt: 'Sesión de debate del LEAD MUN' },
      {
        src: '/src/assets/fotos/lead-mun-uni-2026-3.jpg',
        alt: 'Entrega de certificados a delegados del LEAD MUN',
      },
      {
        src: '/src/assets/fotos/lead-mun-uni-2026-4.jpg',
        alt: 'Entrega de un certificado en el LEAD MUN',
      },
    ],
  },
  {
    slug: 'lead-games-2026',
    titulo: 'LEAD Games 2026',
    fecha: '2026-08-15',
    pilar: 'desarrollo-del-capitulo',
    resumen: 'LEAD UNI ganó la copa de los LEAD Games y logró el bicampeonato.',
    fotos: [
      {
        src: '/src/assets/fotos/lead-games-2026-1.jpg',
        alt: 'Equipo de LEAD UNI con la copa de los LEAD Games',
      },
      {
        src: '/src/assets/fotos/lead-games-2026-2.jpg',
        alt: 'Integrantes de LEAD UNI con la copa en la losa deportiva',
      },
      { src: '/src/assets/fotos/lead-games-2026-3.jpg', alt: 'Copa de los LEAD Games' },
    ],
  },
  {
    slug: 'voluntariado-hogar-de-peluche',
    titulo: 'Voluntariado en Hogar de Peluche',
    fecha: '2026-07-26',
    pilar: 'impacto-social',
    resumen: 'Jornada de voluntariado en un albergue de gatos.',
    fotos: [
      {
        src: '/src/assets/fotos/hogar-de-peluche-2.jpg',
        alt: 'Gatos del albergue junto a sus platos de comida',
      },
      {
        src: '/src/assets/fotos/hogar-de-peluche-1.jpg',
        alt: 'Gatos descansando en el albergue Hogar de Peluche',
      },
    ],
  },
  {
    slug: 'el-mejor-programador',
    titulo: 'El Mejor Programador',
    fecha: '2026-07-24',
    lugar: 'Microsoft Perú',
    resumen: 'Competencia de programación con becas de DMC Institute para los ganadores.',
    fotos: [
      {
        src: '/src/assets/fotos/el-mejor-programador-1.jpg',
        alt: 'Participantes de El Mejor Programador junto al letrero de Microsoft',
      },
      {
        src: '/src/assets/fotos/el-mejor-programador-2.jpg',
        alt: 'Foto grupal de El Mejor Programador',
      },
      {
        src: '/src/assets/fotos/el-mejor-programador-3.jpg',
        alt: 'Participantes resolviendo los retos en sus laptops',
      },
      {
        src: '/src/assets/fotos/el-mejor-programador-4.jpg',
        alt: 'Un grupo revisa un reto de programación',
      },
    ],
  },
  {
    slug: 'talent-tank',
    titulo: 'Talent Tank',
    fecha: '2026-06-26',
    lugar: 'UNI',
    resumen: 'Una tarde de dinámicas para conectar, con un jurado invitado.',
    fotos: [
      {
        src: '/src/assets/fotos/talent-tank-1.jpg',
        alt: 'Equipo organizador del Talent Tank en el escenario',
      },
      {
        src: '/src/assets/fotos/talent-tank-2.jpg',
        alt: 'Participantes durante el bingo para conocerse',
      },
      {
        src: '/src/assets/fotos/talent-tank-3.jpg',
        alt: 'Tres invitadas del Talent Tank en el escenario',
      },
      {
        src: '/src/assets/fotos/talent-tank-4.jpg',
        alt: 'Presentación del bingo para romper el hielo',
      },
    ],
  },
  {
    slug: 'proyecto-mundo-real',
    titulo: 'Proyecto Mundo Real',
    fecha: '2026-06-19',
    resumen: 'Taller con dinámicas en grupo, junto a HugoTech.',
    fotos: [
      {
        src: '/src/assets/fotos/proyecto-mundo-real-1.jpg',
        alt: 'Participantes de Proyecto Mundo Real en el escenario',
      },
      {
        src: '/src/assets/fotos/proyecto-mundo-real-2.jpg',
        alt: 'Los participantes trabajan sentados en círculo',
      },
      {
        src: '/src/assets/fotos/proyecto-mundo-real-3.jpg',
        alt: 'Los participantes abrazados en círculo',
      },
    ],
  },
  {
    slug: 'visita-cirion',
    titulo: 'Visita a Cirion',
    fecha: '2026-06-17',
    pilar: 'desarrollo-profesional',
    lugar: 'Cirion',
    resumen: 'Visitamos las instalaciones de Cirion.',
    fotos: [
      {
        src: '/src/assets/fotos/visita-cirion-1.jpg',
        alt: 'Grupo de LEAD UNI en la recepción de Cirion',
      },
      {
        src: '/src/assets/fotos/visita-cirion-2.jpg',
        alt: 'Grupo de LEAD UNI junto al letrero de Cirion',
      },
    ],
  },
  {
    slug: 'lead-uni-en-peru-hub',
    titulo: 'LEAD UNI en Perú Hub',
    fecha: '2026-05-15',
    lugar: 'Perú Hub',
    resumen: 'Presentamos LEAD UNI en un stand y conversamos con quienes nos visitaron.',
    fotos: [
      {
        src: '/src/assets/fotos/peru-hub-2.jpg',
        alt: 'Integrantes de LEAD UNI con una mascota de rana en Perú Hub',
      },
      {
        src: '/src/assets/fotos/peru-hub-1.jpg',
        alt: 'Integrantes de LEAD UNI en su stand de Perú Hub',
      },
      {
        src: '/src/assets/fotos/peru-hub-3.jpg',
        alt: 'Mesa del stand con stickers y un polo de LEAD',
      },
    ],
  },
  {
    slug: 'mentes-en-vivo',
    titulo: 'Mentes en Vivo',
    fecha: '2026-04-10',
    resumen: 'Conversatorio con invitados en el escenario y ronda de preguntas del público.',
    fotos: [
      {
        src: '/src/assets/fotos/mentes-en-vivo-1.jpg',
        alt: 'Público y escenario durante las preguntas de Mentes en Vivo',
      },
      {
        src: '/src/assets/fotos/mentes-en-vivo-2.jpg',
        alt: 'Panel de invitados en el escenario de Mentes en Vivo',
      },
      {
        src: '/src/assets/fotos/mentes-en-vivo-3.jpg',
        alt: 'Entrega de un reconocimiento en el escenario',
      },
    ],
  },
  {
    slug: 'discover-lead-uni',
    titulo: 'Discover LEAD UNI',
    fecha: '2026-03-21',
    lugar: 'Microsoft Perú',
    resumen: 'Una tarde de charlas y juegos para conocer LEAD UNI.',
    fotos: [
      {
        src: '/src/assets/fotos/discover-lead-uni-1.jpg',
        alt: 'Foto grupal de Discover LEAD UNI en Microsoft',
      },
      { src: '/src/assets/fotos/discover-lead-uni-2.jpg', alt: 'Asistentes en una mesa de juegos' },
      { src: '/src/assets/fotos/discover-lead-uni-3.jpg', alt: 'Público durante la presentación' },
    ],
  },
  {
    slug: 'sesquicentenario-uni',
    titulo: 'Proclama del Sesquicentenario de la UNI',
    fecha: '2026-03-18',
    resumen: 'Acompañamos el inicio de las actividades por los 150 años de la universidad.',
    fotos: [
      {
        src: '/src/assets/fotos/sesquicentenario-uni-1.jpg',
        alt: 'Integrantes de LEAD UNI en el escenario de la proclama',
      },
      {
        src: '/src/assets/fotos/sesquicentenario-uni-2.jpg',
        alt: 'Integrantes de LEAD UNI entre el público',
      },
    ],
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
      {
        src: '/src/assets/fotos/equipo-microsoft-1.jpeg',
        alt: 'Equipo de LEAD UNI frente al letrero de Microsoft',
      },
      {
        src: '/src/assets/fotos/equipo-microsoft-2.jpeg',
        alt: 'Integrantes de LEAD UNI en las oficinas de Microsoft',
      },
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

/**
 * Encuadre (object-position) de las fotos que, centradas, cortan o esconden lo importante en la
 * portada. El primer valor se nota en celular; el segundo, en pantallas anchas.
 */
const encuadres: Record<string, string> = {
  'chocoluni-2026-1.jpg': '84% 50%',
  'leadher-2026-1.jpg': '50% 88%',
  'hogar-adulto-mayor-1.jpg': '92% 0%',
  'hogar-de-peluche-2.jpg': '76% 10%',
  'peru-hub-2.jpg': '76% 12%',
};
export const encuadreDe = (url: string) => encuadres[url.split('/').pop() ?? ''];
