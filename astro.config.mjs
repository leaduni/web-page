// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  // Las imágenes del CMS vienen de Supabase Storage; Astro las optimiza al construir (WEB-6).
  image: {
    remotePatterns: [{ protocol: 'https', hostname: '**.supabase.co' }],
  },

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [react()],
});
