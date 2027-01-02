import type { APIRoute } from 'astro';

// Dirección de la web anterior (WEB-15).
export const prerender = false;

export const GET: APIRoute = ({ redirect }) => redirect('/eventos/lead-gala-2025/', 301);
