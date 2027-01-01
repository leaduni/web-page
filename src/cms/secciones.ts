/**
 * Cómo se ordena cada documento de "Páginas y ajustes" en el panel.
 * Aquí solo va lo que se ve en la web. Lo que no esté en ninguna sección se conserva al guardar
 * si es un campo de primer nivel; dentro de un grupo que sí está, se perdería.
 */
import { nombresDocumento } from './etiquetas';
import { estaOculta } from './ocultas';
import { desenvolver, type Nodo } from './formulario';

export interface CampoDocumento {
  ruta: string;
  etiqueta?: string;
  /** Se ve en gris si está vacío: lo que la web usa en su lugar. */
  ejemplo?: string;
  /** Ocupa las dos columnas. Los textos largos y las listas ya lo hacen, salvo con `false`. */
  ancho?: boolean;
  /** Una foto con dos campos a su izquierda. */
  alto?: boolean;
}

export interface Seccion {
  titulo: string;
  ayuda?: string;
  /** Vacía, la web usa algo propio: no se marca como incompleta. */
  automatica?: boolean;
  campos: CampoDocumento[];
}

const pagina = (clave: string, titulo: string): Seccion => ({
  titulo,
  ayuda: 'Cómo sale en Google y al compartir el enlace. Lo que dejes vacío lo completa la web.',
  campos: [
    {
      ruta: `paginas.${clave}.titulo`,
      ejemplo: clave === 'inicio' ? 'LEAD UNI' : `${titulo} · LEAD UNI`,
    },
    { ruta: `paginas.${clave}.imagen`, etiqueta: 'Imagen al compartir', alto: true },
    { ruta: `paginas.${clave}.descripcion`, ancho: false },
  ],
});

export const secciones: Record<keyof typeof nombresDocumento, Seccion[]> = {
  configuracion: [
    {
      titulo: 'Datos del sitio',
      campos: [
        { ruta: 'nombre' },
        { ruta: 'correo' },
        { ruta: 'descripcion' },
        { ruta: 'lead_peru_url' },
      ],
    },
    {
      titulo: 'Logo e imagen al compartir',
      ayuda: 'Si las dejas vacías, la web usa las de LEAD UNI.',
      automatica: true,
      campos: [{ ruta: 'logo' }, { ruta: 'imagen_compartir' }],
    },
    { titulo: 'Redes sociales', campos: [{ ruta: 'redes' }] },
    { titulo: 'Menú', campos: [{ ruta: 'menu' }] },
    {
      titulo: 'Pie de página',
      ayuda: 'Vacío, sale el texto en gris, con el año siempre al día.',
      campos: [
        {
          ruta: 'pie.texto',
          ejemplo: `© ${new Date().getFullYear()} LEAD UNI. Universidad Nacional de Ingeniería, Lima, Perú.`,
        },
      ],
    },
    {
      titulo: 'Página de aliados',
      ayuda: 'Sale en Únete y en su propia página. Sin beneficios, esa parte se oculta.',
      campos: [
        { ruta: 'pagina_aliados.texto', ancho: false },
        { ruta: 'pagina_aliados.foto' },
        { ruta: 'pagina_aliados.beneficios' },
        { ruta: 'pagina_aliados.cierre_titulo', etiqueta: 'Título del cierre', ancho: true },
        { ruta: 'pagina_aliados.cierre_texto', etiqueta: 'Texto del cierre' },
      ],
    },
    {
      titulo: 'Página de pilares',
      ayuda: 'El mensaje con foto que va al final. El texto de arriba está en Página de inicio.',
      campos: [
        { ruta: 'pagina_pilares.titulo' },
        { ruta: 'pagina_pilares.foto', alto: true },
        { ruta: 'pagina_pilares.texto', ancho: false },
      ],
    },
    {
      titulo: 'Página de eventos',
      campos: [{ ruta: 'pagina_eventos.texto', etiqueta: 'Texto de la portada' }],
    },
    {
      titulo: 'Página de error 404',
      ayuda: 'Es lo que ve quien abre una dirección que no existe.',
      campos: [{ ruta: 'pagina_404.titulo', ancho: true }, { ruta: 'pagina_404.texto' }],
    },
  ],
  inicio: [
    {
      titulo: 'Portada',
      campos: [
        { ruta: 'portada.frase' },
        { ruta: 'portada.boton_principal' },
        { ruta: 'portada.boton_secundario' },
      ],
    },
    {
      titulo: 'Quiénes somos',
      campos: [
        { ruta: 'quienes_somos.titulo' },
        { ruta: 'quienes_somos.foto', alto: true },
        { ruta: 'quienes_somos.sello' },
        { ruta: 'quienes_somos.texto' },
        { ruta: 'quienes_somos.boton' },
      ],
    },
    {
      titulo: 'Títulos de las demás secciones',
      campos: [
        { ruta: 'pilares.titulo', etiqueta: 'Pilares' },
        { ruta: 'eventos.titulo', etiqueta: 'Eventos' },
        ...(estaOculta('aliados') ? [] : [{ ruta: 'aliados.titulo', etiqueta: 'Aliados' }]),
        { ruta: 'testimonios.titulo', etiqueta: 'Testimonios' },
        { ruta: 'pilares.texto', etiqueta: 'Texto de Pilares' },
      ],
    },
    {
      titulo: 'Cierre',
      campos: [
        { ruta: 'cierre.titulo', ancho: true },
        { ruta: 'cierre.texto' },
        { ruta: 'cierre.boton_principal' },
        { ruta: 'cierre.boton_secundario' },
      ],
    },
  ],
  nosotros: [
    {
      titulo: 'Portada',
      ayuda: 'El texto de la portada es el de Quiénes somos, en Página de inicio.',
      campos: [{ ruta: 'foto', etiqueta: 'Foto de fondo' }],
    },
    {
      titulo: 'Red LEAD',
      ayuda: 'El último país es el que lleva "Aquí está LEAD UNI".',
      campos: [
        { ruta: 'red_titulo', ancho: true },
        { ruta: 'red_lead' },
        { ruta: 'red_paises', etiqueta: 'Países' },
      ],
    },
    {
      titulo: 'Cierre',
      ayuda: 'Si el texto incluye la palabra del botón, esa palabra lleva el enlace.',
      campos: [
        { ruta: 'cierre.titulo' },
        { ruta: 'cierre.foto', alto: true },
        { ruta: 'cierre.texto', ancho: false },
        { ruta: 'cierre.boton' },
      ],
    },
  ],
  unete: [
    { titulo: 'Portada', campos: [{ ruta: 'titulo', ancho: true }, { ruta: 'texto' }] },
    {
      titulo: 'Comunidad',
      ayuda: 'Sin enlace, la web invita a seguir las redes sociales.',
      campos: [
        { ruta: 'comunidad.texto' },
        { ruta: 'comunidad.url', etiqueta: 'Enlace para unirse', ancho: true },
      ],
    },
    { titulo: 'Equipo', campos: [{ ruta: 'equipo.texto' }] },
    {
      titulo: 'Ven a…',
      ayuda:
        'Los verbos gigantes: "Ven a competir, programar…". Sin ninguno, la sección se oculta.',
      campos: [{ ruta: 'ven' }],
    },
  ],
  seo: [
    pagina('inicio', 'Inicio'),
    pagina('nosotros', 'Nosotros'),
    pagina('pilares', 'Pilares'),
    pagina('eventos', 'Eventos'),
    pagina('unete', 'Únete'),
    pagina('contacto', 'Contacto'),
    pagina('aliados', 'Aliados'),
  ],
};

/** Esquema del campo que está en `ruta` ("portada.boton_principal"). */
export function esquemaEn(esquema: unknown, ruta: string): Nodo {
  return ruta.split('.').reduce((actual, clave) => {
    const { nodo } = desenvolver(actual);
    return (nodo.shape?.[clave] ?? nodo.def.valueType)!;
  }, esquema as Nodo);
}

export const valorEn = (valor: unknown, ruta: string): unknown =>
  ruta
    .split('.')
    .reduce<unknown>((v, clave) => (v as Record<string, unknown> | undefined)?.[clave], valor);

// Supabase no conserva el orden de los campos: se busca el que da nombre a la fila.
function nombreDe(fila: unknown): string {
  if (typeof fila === 'string') return fila;
  const { label, nombre, titulo, verbo } = (fila ?? {}) as Record<string, unknown>;
  return String(label ?? nombre ?? titulo ?? verbo ?? '');
}

/** Lo que hay en una sección, para leerlo sin abrirla: "Inicio, Nosotros, Pilares". */
export function resumir(valores: unknown[]): string {
  const textos = valores.flatMap((v): string[] => {
    if (typeof v === 'string') return [v];
    if (Array.isArray(v)) return v.map(nombreDe);
    if (v && typeof v === 'object' && 'alt' in v) return ['Con imagen'];
    return [];
  });
  return textos.filter(Boolean).join(', ');
}
