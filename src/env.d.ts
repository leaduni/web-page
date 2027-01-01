/** Fecha ISO en que se construyó la web (astro.config.mjs). */
declare const __CONSTRUIDA__: string;

interface ImportMetaEnv {
  /** URL del proyecto de Supabase del CMS. */
  readonly PUBLIC_SUPABASE_URL?: string;
  /** Clave pública de Supabase (publishable o anon). Nunca la secreta. */
  readonly PUBLIC_SUPABASE_KEY?: string;
  /** Dominio oficial. Lo lee astro.config.mjs; en el código, usar `Astro.site`. */
  readonly PUBLIC_SITE_URL?: string;
  /** ID de Google Analytics 4 (G-XXXXXXX). Sin él, la analítica queda apagada. */
  readonly PUBLIC_GA_ID?: string;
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
