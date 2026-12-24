// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';

// `process` sin tipos: el proyecto no incluye los de Node.
const entorno = /** @type {any} */ (globalThis).process?.env ?? {};

// https://astro.build/config
export default defineConfig({
  // Dominio de las URL canónicas, el sitemap y la vista previa al compartir (WEB-15).
  site: entorno.PUBLIC_SITE_URL || 'https://leaduni.page',

  // Las imágenes del CMS vienen de Supabase Storage; Astro las optimiza al construir (WEB-6).
  image: {
    remotePatterns: [{ protocol: 'https', hostname: '**.supabase.co' }],
  },

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [react()],
});
