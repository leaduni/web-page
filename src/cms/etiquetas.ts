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
  dossier_url: 'Enlace del dossier',
  etiqueta: 'Etiqueta',
  eventos: 'Eventos',
  formulario_url: 'Enlace del formulario',
  foto: 'Foto',
  frase: 'Frase',
  historia: 'Historia',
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
  mision: 'Misión',
  nombre: 'Nombre',
  nosotros: 'Nosotros',
  nota: 'Nota',
  pagina_404: 'Página de error 404',
  pagina_aliados: 'Página de aliados',
  paginas: 'Páginas',
  pie: 'Pie de página',
  pilares: 'Pilares',
  portada: 'Portada',
  quienes_somos: 'Quiénes somos',
  red_lead: 'Red LEAD',
  redes: 'Redes sociales',
  sello: 'Sello',
  testimonios: 'Testimonios',
  texto: 'Texto',
  titulo: 'Título',
  unete: 'Únete',
  url: 'Enlace',
  valor: 'Valor',
  valores: 'Valores',
  vision: 'Visión',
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

/** Íconos de los pilares, como se leen en el panel. */
export const nombresIcono: Record<string, string> = {
  compass: 'Brújula',
  laptop: 'Laptop',
  briefcase: 'Maletín',
  handshake: 'Apretón de manos',
  star: 'Estrella',
  rocket: 'Cohete',
  puzzle: 'Rompecabezas',
  megaphone: 'Megáfono',
};
