// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import cloudflare from '@astrojs/cloudflare';

// `process` sin tipos: el proyecto no incluye los de Node.
const entorno = /** @type {any} */ (globalThis).process?.env ?? {};

// https://astro.build/config
export default defineConfig({
  // Dominio de las URL canónicas, el sitemap y la vista previa al compartir (WEB-15).
  site: entorno.PUBLIC_SITE_URL || 'https://leaduni.page',

  // Las páginas son estáticas; solo /cms se renderiza en el servidor.
  // Imágenes optimizadas en el build, sin el servicio de pago de Cloudflare. El prerenderizado
  // usa Node para leer las variables del build y procesar fotos con sharp.
  adapter: cloudflare({ imageService: 'compile', prerenderEnvironment: 'node' }),
  // La sesión del panel va en cookies de Supabase: no hace falta KV.
  session: false,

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
