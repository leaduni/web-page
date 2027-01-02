/**
 * Los 7 pilares de LEAD UNI.
 * Descripciones tomadas del documento "Pilares de LEAD" que entregó LEAD UNI.
 */
export type IconoPilar =
  'compass' | 'laptop' | 'briefcase' | 'handshake' | 'star' | 'rocket' | 'puzzle' | 'megaphone';

export interface Pilar {
  slug: string;
  nombre: string;
  descripcion: string;
  descripcionLarga?: string;
  icono: IconoPilar;
  /** Color de acento del pilar: gama rosada de LEAD, del rosado al fucsia de la marca. */
  color: string;
}

export const pilares: Pilar[] = [
  {
    slug: 'liderazgo',
    nombre: 'Liderazgo',
    descripcion: 'Impulsar el crecimiento de estudiantes como líderes.',
    descripcionLarga:
      'A través de actividades que fortalezcan su capacidad de toma de decisiones, pensamiento crítico y trabajo en equipo.',
    icono: 'compass',
    color: '#E0307A',
  },
  {
    slug: 'excelencia-academica',
    nombre: 'Excelencia Académica',
    descripcion: 'Apoyar el fortalecimiento académico de los estudiantes.',
    descripcionLarga:
      'Mediante programas de mentoría, recursos educativos, espacios de estudio y bootcamps para mejorar el desempeño y fomentar la pasión por el aprendizaje.',
    icono: 'laptop',
    color: '#DB2D80',
  },
  {
    slug: 'desarrollo-profesional',
    nombre: 'Desarrollo Profesional',
    descripcion: 'Preparar a los estudiantes para el mundo laboral.',
    descripcionLarga:
      'Mediante ferias de empleo, sesiones de marca personal, entrevistas simuladas y talleres de elevator pitch.',
    icono: 'briefcase',
    color: '#D62C86',
  },
  {
    slug: 'impacto-social',
    nombre: 'Impacto Comunitario',
    descripcion: 'Fomentar el compromiso social.',
    descripcionLarga:
      'A través de actividades de voluntariado, asistencia a comunidades vulnerables y promoción de la empatía y el liderazgo con propósito.',
    icono: 'handshake',
    color: '#D12A8C',
  },
  {
    slug: 'impulso-femenino',
    nombre: 'Impulso Femenino',
    descripcion: 'Promover el empoderamiento de mujeres en STEM.',
    descripcionLarga:
      'Generando espacios de inspiración, mentoría y fortalecimiento de redes de apoyo.',
    icono: 'star',
    color: '#CC2892',
  },
  {
    slug: 'lead-academia',
    nombre: 'LEAD Academia',
    descripcion: 'Preparar a las nuevas generaciones de estudiantes desde temprana edad.',
    descripcionLarga:
      'A través de visitas universitarias, talleres y programas que incentiven la curiosidad y el interés por la educación STEM.',
    icono: 'rocket',
    color: '#C82697',
  },
  {
    slug: 'desarrollo-del-capitulo',
    nombre: 'Desarrollo del Capítulo',
    descripcion: 'Fomentar la conexión entre los miembros.',
    descripcionLarga:
      'Creando un ambiente inclusivo y colaborativo que promueva la participación, el apoyo mutuo y el trabajo en equipo.',
    icono: 'puzzle',
    color: '#C4239C',
  },
];

export const pilarPorSlug = (slug: string) => pilares.find((p) => p.slug === slug);

/**
 * Foto de la portada de cada pilar (`posicion` es el object-position). Liderazgo, Excelencia
 * Académica y LEAD Academia aún no tienen fotos de eventos propios: usan una actividad afín.
 */
export const fotosPilar: Record<string, { url: string; posicion: string }> = {
  liderazgo: { url: '/src/assets/fotos/lead-mun-uni-2026-1.jpg', posicion: '50% 45%' },
  'excelencia-academica': {
    url: '/src/assets/fotos/el-mejor-programador-3.jpg',
    posicion: '50% 62%',
  },
  'desarrollo-profesional': { url: '/src/assets/fotos/visita-ism-2.jpg', posicion: '50% 45%' },
  'impacto-social': { url: '/src/assets/fotos/hogar-adulto-mayor-1.jpg', posicion: '50% 30%' },
  'impulso-femenino': { url: '/src/assets/fotos/leadher-2026-2.jpg', posicion: '50% 100%' },
  'lead-academia': { url: '/src/assets/fotos/mentes-en-vivo-1.jpg', posicion: '50% 50%' },
  'desarrollo-del-capitulo': {
    url: '/src/assets/fotos/lead-games-2026-2.jpg',
    posicion: '50% 100%',
  },
};

/**
 * "Qué hacemos" en la página de cada pilar. Los nombres salen del documento "Pilares de LEAD";
 * las frases son una explicación breve, pendiente de que LEAD UNI las confirme.
 */
export const actividadesPilar: Record<string, { nombre: string; texto: string }[]> = {
  liderazgo: [
    {
      nombre: 'Toma de decisiones',
      texto: 'Analizar opciones, elegir y hacerse cargo del resultado.',
    },
    {
      nombre: 'Pensamiento crítico',
      texto: 'Cuestionar ideas y sostener las propias con argumentos.',
    },
    { nombre: 'Trabajo en equipo', texto: 'Escuchar, coordinar y sacar adelante metas en común.' },
  ],
  'excelencia-academica': [
    { nombre: 'Mentoría', texto: 'Acompañamiento para avanzar en los estudios y resolver dudas.' },
    { nombre: 'Recursos educativos', texto: 'Material para reforzar lo que se ve en clase.' },
    { nombre: 'Espacios de estudio', texto: 'Encuentros para estudiar en grupo y apoyarse.' },
    { nombre: 'Bootcamps', texto: 'Formación intensiva para aprender haciendo.' },
  ],
  'desarrollo-profesional': [
    { nombre: 'Ferias de empleo', texto: 'Un primer contacto con empresas y sus oportunidades.' },
    { nombre: 'Marca personal', texto: 'Sesiones para mostrar bien quién eres y qué sabes hacer.' },
    {
      nombre: 'Entrevistas simuladas',
      texto: 'Práctica para llegar con confianza a la entrevista real.',
    },
    {
      nombre: 'Elevator pitch',
      texto: 'Talleres para presentarte de forma clara y en poco tiempo.',
    },
  ],
  'impacto-social': [
    {
      nombre: 'Voluntariado',
      texto: 'Actividades para poner nuestro tiempo al servicio de otras personas.',
    },
    { nombre: 'Apoyo a comunidades', texto: 'Asistencia a comunidades en situación vulnerable.' },
    { nombre: 'Liderazgo con propósito', texto: 'Aprender a liderar desde la empatía.' },
  ],
  'impulso-femenino': [
    { nombre: 'Inspiración', texto: 'Espacios para conocer la trayectoria de mujeres en STEM.' },
    { nombre: 'Mentoría', texto: 'Orientación para crecer en lo académico y lo profesional.' },
    { nombre: 'Redes de apoyo', texto: 'Vínculos entre mujeres que se acompañan en su camino.' },
  ],
  'lead-academia': [
    {
      nombre: 'Visitas universitarias',
      texto: 'Una oportunidad para conocer la universidad por dentro.',
    },
    {
      nombre: 'Talleres',
      texto: 'Actividades prácticas para acercarse a la ciencia y la tecnología.',
    },
    {
      nombre: 'Programas STEM',
      texto: 'Iniciativas que despiertan la curiosidad desde temprana edad.',
    },
  ],
  'desarrollo-del-capitulo': [
    {
      nombre: 'Participación',
      texto: 'Un ambiente inclusivo donde cada integrante puede aportar.',
    },
    { nombre: 'Apoyo mutuo', texto: 'Conexión entre integrantes para crecer en compañía.' },
    { nombre: 'Trabajo en equipo', texto: 'Colaboración entre pilares para lograr metas comunes.' },
  ],
};
