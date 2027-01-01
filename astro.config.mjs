// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import netlify from '@astrojs/netlify';

// `process` sin tipos: el proyecto no incluye los de Node.
const entorno = /** @type {any} */ (globalThis).process?.env ?? {};

// https://astro.build/config
export default defineConfig({
  // Dominio de las URL canónicas, el sitemap y la vista previa al compartir (WEB-15).
  site: entorno.PUBLIC_SITE_URL || 'https://leaduni.page',

  // Las páginas son estáticas; solo /cms se renderiza en el servidor.
  // Sin Image CDN: las imágenes públicas se siguen optimizando en el build.
  adapter: netlify({ imageCDN: false, devFeatures: false }),

  // Las imágenes del CMS vienen de Supabase Storage; Astro las optimiza al construir (WEB-6).
  image: {
    remotePatterns: [{ protocol: 'https', hostname: '**.supabase.co' }],
  },

  vite: {
    plugins: [tailwindcss()],
    // Cuándo se construyó la web: el panel lo usa para saber qué cambios faltan publicar.
    define: { __CONSTRUIDA__: JSON.stringify(new Date().toISOString()) },
  },

  integrations: [react()],
});
