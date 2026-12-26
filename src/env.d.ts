interface ImportMetaEnv {
  /** URL del proyecto de Supabase del CMS. */
  readonly PUBLIC_SUPABASE_URL?: string;
  /** Clave pública de Supabase (publishable o anon). Nunca la secreta. */
  readonly PUBLIC_SUPABASE_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

declare namespace App {
  interface Locals {
    /** Cliente con la sesión del usuario. Solo existe en /cms. */
    supabase: import('@supabase/supabase-js').SupabaseClient<
      import('./cms/database.types').Database
    >;
    /** Miembro del CMS con sesión iniciada. */
    miembro?: { nombre: string; correo: string; rol: 'admin' | 'editor' };
  }
}
