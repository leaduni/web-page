const etiquetas: Record<string, string> = {
  aliados: 'Aliados',
  beneficios: 'Beneficios',
  boton: 'Botón',
  boton_principal: 'Botón principal',
  boton_secundario: 'Botón secundario',
  cargo: 'Cargo',
  cierre: 'Cierre',
  comunidad: 'Comunidad',
  contacto: 'Contacto',
  correo: 'Correo',
  descripcion: 'Descripción',
  detalle: 'Detalle',
  etiqueta: 'Etiqueta',
  eventos: 'Eventos',
  formulario_url: 'Enlace del formulario',
  foto: 'Foto',
  frase: 'Frase',
  href: 'Enlace',
  icono: 'Ícono',
  imagen: 'Imagen',
  imagen_compartir: 'Imagen al compartir',
  inicio: 'Inicio',
  items: 'Cifras',
  label: 'Texto',
  lead_peru_url: 'Sitio de LEAD Perú',
  logo: 'Logo',
  menu: 'Menú',
  nombre: 'Nombre',
  nosotros: 'Nosotros',
  pagina_404: 'Página de error 404',
  pagina_aliados: 'Página de aliados',
  paginas: 'Páginas',
  pie: 'Pie de página',
  pilares: 'Pilares',
  portada: 'Portada',
  quienes_somos: 'Quiénes somos',
  red_lead: 'Texto',
  red_titulo: 'Título',
  redes: 'Redes sociales',
  sello: 'Sello',
  testimonios: 'Testimonios',
  texto: 'Texto',
  titulo: 'Título',
  unete: 'Únete',
  url: 'Enlace',
  valor: 'Valor',
  verbo: 'Verbo',
};

export function etiquetaDe(clave: string, tipo: string) {
  if (tipo === 'string' && clave === 'inicio') return 'Fecha de apertura';
  if (tipo === 'string' && clave === 'cierre') return 'Fecha de cierre';
  return etiquetas[clave] ?? clave;
}

/** Documentos que se editan en el panel. Sin `cifras`: por ahora no se usan. */
export const nombresDocumento = {
  configuracion: 'Configuración del sitio',
  inicio: 'Página de inicio',
  nosotros: 'Nosotros',
  unete: 'Únete',
  seo: 'Buscadores (SEO)',
} as const;

/** Opciones de los desplegables, como se leen en el panel. */
export const nombresIcono: Record<string, string> = {
  instagram: 'Instagram',
  linkedin: 'LinkedIn',
  tiktok: 'TikTok',
  facebook: 'Facebook',
  youtube: 'YouTube',
  x: 'X',
  compass: 'Brújula',
  laptop: 'Laptop',
  briefcase: 'Maletín',
  handshake: 'Apretón de manos',
  star: 'Estrella',
  rocket: 'Cohete',
  puzzle: 'Rompecabezas',
  megaphone: 'Megáfono',
};
