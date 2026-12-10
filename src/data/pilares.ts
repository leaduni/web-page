/**
 * Los 8 pilares de LEAD UNI.
 * Descripciones tomadas de la web anterior; la de Marketing es nueva y debe confirmarse
 * con la directiva (WEB-3). Cuando exista el CMS, vendrán de ahí.
 */
export type IconoPilar =
  'compass' | 'laptop' | 'briefcase' | 'handshake' | 'star' | 'rocket' | 'puzzle' | 'megaphone';

export interface Pilar {
  slug: string;
  nombre: string;
  descripcion: string;
  icono: IconoPilar;
  /** Color de acento del pilar: gama rosada de LEAD, del rosado al fucsia de la marca. */
  color: string;
}

export const pilares: Pilar[] = [
  {
    slug: 'liderazgo',
    nombre: 'Liderazgo',
    descripcion:
      'Formamos líderes con valores y habilidades para dirigir equipos e iniciativas con visión y propósito.',
    icono: 'compass',
    color: '#E0307A',
  },
  {
    slug: 'excelencia-academica',
    nombre: 'Excelencia Académica',
    descripcion:
      'Impulsamos el alto rendimiento académico y el desarrollo continuo de habilidades técnicas.',
    icono: 'laptop',
    color: '#DB2D80',
  },
  {
    slug: 'desarrollo-profesional',
    nombre: 'Desarrollo Profesional',
    descripcion: 'Facilitamos oportunidades de crecimiento y conexiones profesionales valiosas.',
    icono: 'briefcase',
    color: '#D62C86',
  },
  {
    slug: 'impacto-social',
    nombre: 'Impacto Social',
    descripcion:
      'Generamos cambios positivos en nuestra comunidad a través de proyectos significativos.',
    icono: 'handshake',
    color: '#D12A8C',
  },
  {
    slug: 'impulso-femenino',
    nombre: 'Impulso Femenino',
    descripcion: 'Empoderamos y promovemos el liderazgo femenino en el campo de la tecnología.',
    icono: 'star',
    color: '#CC2892',
  },
  {
    slug: 'lead-academia',
    nombre: 'LEAD Academia',
    descripcion: 'Desarrollamos programas educativos innovadores para potenciar el aprendizaje.',
    icono: 'rocket',
    color: '#C82697',
  },
  {
    slug: 'desarrollo-del-capitulo',
    nombre: 'Desarrollo del Capítulo',
    descripcion: 'Fortalecemos y expandimos nuestro capítulo para maximizar nuestro impacto.',
    icono: 'puzzle',
    color: '#C4239C',
  },
  {
    slug: 'marketing',
    nombre: 'Marketing',
    // Pendiente de confirmar: no existía descripción en la web anterior.
    descripcion: 'Contamos lo que hace LEAD UNI y llevamos cada iniciativa a más estudiantes.',
    icono: 'megaphone',
    color: '#C020A0',
  },
];

export const pilarPorSlug = (slug: string) => pilares.find((p) => p.slug === slug);
