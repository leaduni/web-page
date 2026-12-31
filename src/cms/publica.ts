/** Acceso a Supabase con la clave pública, sin sesión: solo lo que las reglas dejan al público. */
const url = import.meta.env.PUBLIC_SUPABASE_URL;
const clave = import.meta.env.PUBLIC_SUPABASE_KEY;
export const hayConexion = Boolean(url && clave);

export const direccionTabla = (tabla: string) => new URL(`/rest/v1/${tabla}`, url);

export function cabecerasPublicas(): Record<string, string> {
  const cabeceras: Record<string, string> = { apikey: clave! };
  // La clave "anon" antigua es un JWT y también va como Authorization.
  if (!clave!.startsWith('sb_publishable_')) cabeceras.Authorization = `Bearer ${clave}`;
  return cabeceras;
}
