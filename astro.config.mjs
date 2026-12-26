// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import netlify from '@astrojs/netlify';

// https://astro.build/config
export default defineConfig({
  // Las páginas son estáticas; solo /cms se renderiza en el servidor.
  // Sin Image CDN: las imágenes públicas se siguen optimizando en el build.
  adapter: netlify({ imageCDN: false, devFeatures: false }),

  // Las imágenes del CMS vienen de Supabase Storage; Astro las optimiza al construir (WEB-6).
  image: {
    remotePatterns: [{ protocol: 'https', hostname: '**.supabase.co' }],
  },

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [react()],
});
