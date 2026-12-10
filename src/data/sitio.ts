/**
 * Configuración general del sitio.
 * Provisional: cuando exista el CMS (WEB-6), estos datos vendrán de "Configuración del sitio".
 */
export const sitio = {
  nombre: 'LEAD UNI',
  descripcion:
    'Organización estudiantil de la Universidad Nacional de Ingeniería que forma líderes a través de la excelencia académica, el desarrollo profesional y el impacto social.',
  // Correo usado en la web anterior. Confirmar con la directiva.
  correo: 'leadatuni1403@gmail.com',
  leadPeru: 'https://www.leadmindset.org/',
  redes: [
    { nombre: 'Instagram', url: 'https://www.instagram.com/lead_uni/', icono: 'instagram' },
    { nombre: 'LinkedIn', url: 'https://www.linkedin.com/company/lead-uni/', icono: 'linkedin' },
  ],
  menu: [
    { href: '/', label: 'Inicio' },
    { href: '/nosotros', label: 'Nosotros' },
    { href: '/pilares', label: 'Pilares' },
    { href: '/eventos', label: 'Eventos' },
    { href: '/unete', label: 'Únete' },
    { href: '/contacto', label: 'Contacto' },
  ],
} as const;

export type Red = (typeof sitio.redes)[number];
