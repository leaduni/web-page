import { defineMiddleware } from 'astro:middleware';
import { crearCliente } from './cms/sesion';

export const onRequest = defineMiddleware(async (context, next) => {
  const ruta = context.url.pathname.replace(/\/+$/, '');
  if (context.isPrerendered || (ruta !== '/cms' && !ruta.startsWith('/cms/'))) return next();

  const cabeceras = new Headers({ 'Cache-Control': 'private, no-store' });
  const supabase = crearCliente(context, cabeceras);
  if (!supabase) {
    return new Response('El panel no está configurado: faltan las variables de Supabase.', {
      status: 503,
    });
  }
  context.locals.supabase = supabase;

  // getUser() valida la sesión contra Supabase; no basta con leer la cookie.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    const { data } = await supabase
      .from('perfiles')
      .select('nombre, correo, rol')
      .eq('id', user.id)
      .maybeSingle();
    if (data) context.locals.miembro = data;
  }

  const enLogin = ruta === '/cms/login';
  let respuesta: Response;
  if (!context.locals.miembro && !enLogin) respuesta = context.redirect('/cms/login');
  else if (context.locals.miembro && enLogin) respuesta = context.redirect('/cms');
  else respuesta = await next();

  // Astro envía la página por partes: se vería el menú solo mientras responde la base. Al mandarla
  // completa, el navegador mantiene la pantalla anterior hasta tener la nueva.
  if (respuesta.headers.get('Content-Type')?.startsWith('text/html')) {
    respuesta = new Response(await respuesta.text(), respuesta);
  }

  cabeceras.forEach((valor, nombre) => respuesta.headers.set(nombre, valor));
  return respuesta;
});
