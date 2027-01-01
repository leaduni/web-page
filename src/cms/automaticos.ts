/**
 * Contenido que usa la web mientras no se guarde otro en el panel, donde sale ya puesto.
 * Una lista guardada vacía se queda vacía; un texto o una foto vacíos vuelven a estos.
 */
import { textoPublicable } from './contenido';
import type { Imagen } from './esquemas';

const foto = (archivo: string, alt: string): Imagen => ({
  url: `/src/assets/fotos/${archivo}`,
  alt,
});
const beneficios: { titulo: string; descripcion?: string | null }[] = [
  {
    titulo: 'Cercanía con estudiantes',
    descripcion: 'Conoce a estudiantes de ingeniería de la UNI.',
  },
  { titulo: 'Presencia en actividades', descripcion: 'Participa con charlas, retos o mentorías.' },
  {
    titulo: 'Visibilidad de marca',
    descripcion: 'Aparece en la comunicación de las actividades que apoyes.',
  },
];

/** La clave es el documento y la ruta del campo. */
export const automaticos = {
  'configuracion.pagina_404.titulo': 'No encontramos esta página',
  'configuracion.pagina_404.texto':
    'Puede que el enlace haya cambiado o que la dirección tenga un error. Vuelve al inicio para seguir explorando LEAD UNI.',
  'configuracion.pagina_aliados.texto':
    'Un aliado es una empresa u organización que se suma a LEAD UNI como patrocinadora o colaboradora.',
  'configuracion.pagina_aliados.beneficios': beneficios,
  'configuracion.pagina_aliados.foto': foto(
    'aliados.jpg',
    'Participantes de Proyecto Mundo Real abrazados en una ronda',
  ),
  'configuracion.pagina_aliados.cierre_titulo': '¿Quieres ser aliado?',
  'configuracion.pagina_aliados.cierre_texto':
    'Escríbenos y cuéntanos qué tiene en mente tu organización.',
  'configuracion.pagina_pilares.titulo': 'Todos los pilares, un solo equipo',
  'configuracion.pagina_pilares.texto':
    'Cada pilar tiene su enfoque, y todos trabajamos por lo mismo: formar líderes en la UNI.',
  'configuracion.pagina_pilares.foto': foto(
    'lead-games-2026-1.jpg',
    'Equipo de LEAD UNI con la copa de los LEAD Games 2026',
  ),
  'configuracion.pagina_eventos.texto': 'Todo lo que hacemos, en un solo lugar.',
  'inicio.quienes_somos.foto': foto(
    'portada-quienes-somos.jpg',
    'Equipo de LEAD UNI con la copa de los LEAD Games 2026',
  ),
  'nosotros.foto': foto(
    'portada-nosotros.jpg',
    'Grupo de Proyecto Mundo Real, evento de LEAD UNI, sonriendo en el escenario',
  ),
  'nosotros.red_titulo': 'Somos parte de una red',
  'nosotros.red_lead': 'LEAD UNI es parte de la red LEAD.',
  // Países según la propuesta del inicio (WEB-4).
  'nosotros.red_paises': ['EE. UU.', 'Colombia', 'Perú'],
  'nosotros.cierre.titulo': 'LEAD UNI la hacemos entre todos',
  'nosotros.cierre.texto': 'Somos estudiantes como tú. Súmate y sé parte de lo que viene.',
  'nosotros.cierre.boton': { texto: 'Súmate', url: '/unete' },
  'nosotros.cierre.foto': foto(
    'cierre-nosotros.jpg',
    'Integrantes de LEAD UNI con polos de la organización hacen la L con la mano',
  ),
  'unete.texto': 'Hay dos formas de ser parte.',
  'unete.comunidad.texto': 'Súmate sin esperar a la convocatoria.',
  'unete.equipo.texto': 'Organiza los proyectos de LEAD UNI.',
  // Cada línea resume actividades ya realizadas (ver los eventos del CMS).
  'unete.ven': [
    { verbo: 'Competir', detalle: 'En torneos abiertos a estudiantes de todas las universidades.' },
    { verbo: 'Programar', detalle: 'En hackatones y concursos, con retos por resolver en equipo.' },
    { verbo: 'Debatir', detalle: 'En un Modelo de Naciones Unidas hecho en la UNI.' },
    { verbo: 'Enseñar', detalle: 'Ciencia a escolares, con juegos, charlas y experimentos.' },
    { verbo: 'Ayudar', detalle: 'En jornadas de voluntariado.' },
    { verbo: 'Aprender', detalle: 'De gente que ya trabaja en tecnología, datos e IA.' },
  ],
};
export type ClaveAutomatica = keyof typeof automaticos;

/** Lo guardado en el panel o, si no hay nada (o dice "Pendiente"), lo automático. */
export function valorO<C extends ClaveAutomatica>(
  valor: (typeof automaticos)[C] | null | undefined,
  clave: C,
): (typeof automaticos)[C] {
  const propio = typeof valor === 'string' ? textoPublicable(valor) : valor;
  return (propio ?? automaticos[clave]) as (typeof automaticos)[C];
}

/** Las fotos automáticas tienen su propio encuadre y miniatura; las del panel, no. */
export const esAutomatica = (imagen: Imagen, clave: ClaveAutomatica) =>
  imagen.url === (automaticos[clave] as Imagen).url;
