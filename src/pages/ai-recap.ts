import type { APIRoute } from 'astro';

// Dirección de la web anterior (WEB-15). No sirve public/_redirects: Netlify evalúa antes la
// función del adaptador, que cubre todas las rutas.
export const prerender = false;

export const GET: APIRoute = ({ redirect }) => redirect('/eventos/ai-recap-2025/', 301);
