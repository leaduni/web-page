interface ImportMetaEnv {
  /** URL del proyecto de Supabase del CMS. */
  readonly PUBLIC_SUPABASE_URL?: string;
  /** Clave pública de Supabase (publishable o anon). Nunca la secreta. */
  readonly PUBLIC_SUPABASE_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
