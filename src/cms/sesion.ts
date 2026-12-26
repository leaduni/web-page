import type { APIContext } from 'astro';
import { createServerClient, parseCookieHeader } from '@supabase/ssr';
import type { Database } from './database.types';

/** Cliente de Supabase que guarda la sesión en cookies. */
export function crearCliente({ request, cookies }: APIContext, cabeceras: Headers) {
  const url = import.meta.env.PUBLIC_SUPABASE_URL;
  const clave = import.meta.env.PUBLIC_SUPABASE_KEY;
  if (!url || !clave) return null;

  return createServerClient<Database>(url, clave, {
    cookieOptions: { path: '/', sameSite: 'lax', httpOnly: true, secure: import.meta.env.PROD },
    cookies: {
      getAll: () =>
        parseCookieHeader(request.headers.get('cookie') ?? '').map(({ name, value }) => ({
          name,
          value: value ?? '',
        })),
      setAll: (nuevas, extra) => {
        for (const { name, value, options } of nuevas) cookies.set(name, value, options);
        for (const [nombre, valor] of Object.entries(extra ?? {})) cabeceras.set(nombre, valor);
      },
    },
  });
}
