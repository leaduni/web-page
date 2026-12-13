-- CMS de LEAD UNI (WEB-6): tablas de contenido, perfiles con roles, reglas de acceso
-- y almacenamiento de imágenes.
--
-- Reglas generales:
-- - El público (anon) solo lee lo publicado.
-- - Cualquier miembro del CMS (admin o editor) lee todo, crea y edita.
-- - Solo un admin borra contenido y cambia roles.
-- - Los límites de largo se repiten aquí y en src/cms/esquemas.ts para que el diseño
--   no se rompa aunque alguien escriba directo en la base de datos.

-- ---------------------------------------------------------------------------
-- Tipos
-- ---------------------------------------------------------------------------

create type public.estado_contenido as enum ('borrador', 'publicado');
create type public.rol_cms as enum ('admin', 'editor');

-- ---------------------------------------------------------------------------
-- Perfiles y roles
-- ---------------------------------------------------------------------------

create table public.perfiles (
  id uuid primary key references auth.users (id) on delete cascade,
  nombre text not null default '' check (char_length(nombre) <= 80),
  correo text not null,
  rol public.rol_cms not null default 'editor',
  creado_en timestamptz not null default now()
);

comment on table public.perfiles is
  'Un registro por usuario del CMS. Se crea solo al invitar a alguien; el rol por defecto es editor.';

-- Crea el perfil cuando Supabase Auth registra un usuario (por invitación).
create function public.crear_perfil()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.perfiles (id, correo, nombre)
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(new.raw_user_meta_data ->> 'nombre', '')
  );
  return new;
end;
$$;

create trigger al_crear_usuario
  after insert on auth.users
  for each row execute function public.crear_perfil();

-- Rol del usuario con sesión, o null si no es miembro del CMS.
-- security definer para que las reglas de acceso puedan leer perfiles sin recursión.
create function public.rol_actual()
returns public.rol_cms
language sql
stable
security definer
set search_path = ''
as $$
  select rol from public.perfiles where id = (select auth.uid());
$$;

create function public.es_miembro()
returns boolean
language sql
stable
set search_path = ''
as $$
  select public.rol_actual() is not null;
$$;

create function public.es_admin()
returns boolean
language sql
stable
set search_path = ''
as $$
  select coalesce(public.rol_actual() = 'admin', false);
$$;

alter table public.perfiles enable row level security;

create policy "Cada miembro ve su perfil y los admin ven todos"
  on public.perfiles for select to authenticated
  using (id = (select auth.uid()) or (select public.es_admin()));

create policy "Solo admin cambia perfiles"
  on public.perfiles for update to authenticated
  using ((select public.es_admin()))
  with check ((select public.es_admin()));

create policy "Solo admin borra perfiles"
  on public.perfiles for delete to authenticated
  using ((select public.es_admin()));

-- ---------------------------------------------------------------------------
-- Columnas de auditoría
-- ---------------------------------------------------------------------------

create function public.marcar_edicion()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.actualizado_en := now();
  new.actualizado_por := auth.uid();
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- Pilares
-- ---------------------------------------------------------------------------

create table public.pilares (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  nombre text not null check (char_length(nombre) between 1 and 40),
  descripcion text not null check (char_length(descripcion) between 1 and 160),
  descripcion_larga text check (char_length(descripcion_larga) <= 3000),
  icono text not null check (
    icono in ('compass', 'laptop', 'briefcase', 'handshake', 'star', 'rocket', 'puzzle', 'megaphone')
  ),
  color text not null check (color ~ '^#[0-9A-Fa-f]{6}$'),
  lider_nombre text check (char_length(lider_nombre) <= 80),
  lider_foto jsonb,
  orden integer not null default 0,
  estado public.estado_contenido not null default 'borrador',
  creado_en timestamptz not null default now(),
  actualizado_en timestamptz not null default now(),
  actualizado_por uuid references auth.users (id) on delete set null
);

-- ---------------------------------------------------------------------------
-- Eventos
-- ---------------------------------------------------------------------------

create table public.eventos (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  titulo text not null check (char_length(titulo) between 1 and 80),
  fecha date not null,
  -- Solo se conoce el mes: el día de `fecha` no es real y no se muestra.
  solo_mes boolean not null default false,
  hora_inicio time,
  hora_fin time,
  pilar text references public.pilares (slug) on update cascade on delete set null,
  lugar text check (char_length(lugar) <= 120),
  resumen text not null check (char_length(resumen) between 1 and 200),
  descripcion text check (char_length(descripcion) <= 5000),
  imagen jsonb,
  luma_url text check (luma_url ~ '^https://'),
  -- Después del evento
  asistentes integer check (asistentes >= 0),
  galeria jsonb not null default '[]'::jsonb check (jsonb_typeof(galeria) = 'array'),
  ponentes jsonb not null default '[]'::jsonb check (jsonb_typeof(ponentes) = 'array'),
  resumen_posterior text check (char_length(resumen_posterior) <= 5000),
  estado public.estado_contenido not null default 'borrador',
  creado_en timestamptz not null default now(),
  actualizado_en timestamptz not null default now(),
  actualizado_por uuid references auth.users (id) on delete set null
);

create index eventos_fecha_idx on public.eventos (fecha desc);
create index eventos_pilar_idx on public.eventos (pilar);

-- ---------------------------------------------------------------------------
-- Aliados, logros, testimonios y preguntas frecuentes
-- ---------------------------------------------------------------------------

create table public.aliados (
  id uuid primary key default gen_random_uuid(),
  nombre text not null check (char_length(nombre) between 1 and 80),
  logo jsonb not null,
  url text check (url ~ '^https?://'),
  orden integer not null default 0,
  estado public.estado_contenido not null default 'borrador',
  creado_en timestamptz not null default now(),
  actualizado_en timestamptz not null default now(),
  actualizado_por uuid references auth.users (id) on delete set null
);

create table public.logros (
  id uuid primary key default gen_random_uuid(),
  titulo text not null check (char_length(titulo) between 1 and 100),
  anio integer check (anio between 2020 and 2100),
  descripcion text check (char_length(descripcion) <= 300),
  imagen jsonb,
  orden integer not null default 0,
  estado public.estado_contenido not null default 'borrador',
  creado_en timestamptz not null default now(),
  actualizado_en timestamptz not null default now(),
  actualizado_por uuid references auth.users (id) on delete set null
);

create table public.testimonios (
  id uuid primary key default gen_random_uuid(),
  nombre text not null check (char_length(nombre) between 1 and 80),
  carrera text not null check (char_length(carrera) between 1 and 80),
  pilar text references public.pilares (slug) on update cascade on delete set null,
  foto jsonb,
  cita text not null check (char_length(cita) between 1 and 280),
  orden integer not null default 0,
  estado public.estado_contenido not null default 'borrador',
  creado_en timestamptz not null default now(),
  actualizado_en timestamptz not null default now(),
  actualizado_por uuid references auth.users (id) on delete set null
);

create table public.preguntas (
  id uuid primary key default gen_random_uuid(),
  pregunta text not null check (char_length(pregunta) between 1 and 200),
  respuesta text not null check (char_length(respuesta) between 1 and 1000),
  seccion text not null default 'unete' check (seccion in ('unete', 'aliados', 'general')),
  orden integer not null default 0,
  estado public.estado_contenido not null default 'borrador',
  creado_en timestamptz not null default now(),
  actualizado_en timestamptz not null default now(),
  actualizado_por uuid references auth.users (id) on delete set null
);

-- ---------------------------------------------------------------------------
-- Documentos únicos: configuración, Inicio, Cifras, Nosotros, Únete, Convocatoria y SEO.
-- El contenido es JSON; su forma la valida src/cms/esquemas.ts.
-- ---------------------------------------------------------------------------

create table public.documentos (
  clave text primary key check (
    clave in ('configuracion', 'inicio', 'cifras', 'nosotros', 'unete', 'convocatoria', 'seo')
  ),
  contenido jsonb not null default '{}'::jsonb check (jsonb_typeof(contenido) = 'object'),
  estado public.estado_contenido not null default 'borrador',
  creado_en timestamptz not null default now(),
  actualizado_en timestamptz not null default now(),
  actualizado_por uuid references auth.users (id) on delete set null
);

-- ---------------------------------------------------------------------------
-- Auditoría, permisos y reglas de acceso para todas las tablas de contenido
-- ---------------------------------------------------------------------------

do $$
declare
  tabla text;
begin
  foreach tabla in array array[
    'pilares', 'eventos', 'aliados', 'logros', 'testimonios', 'preguntas', 'documentos'
  ]
  loop
    execute format(
      'create trigger marcar_edicion before insert or update on public.%I
         for each row execute function public.marcar_edicion()',
      tabla
    );

    execute format('alter table public.%I enable row level security', tabla);

    execute format('grant select on public.%I to anon', tabla);
    execute format('grant select, insert, update, delete on public.%I to authenticated', tabla);

    execute format(
      'create policy "El público lee lo publicado" on public.%I
         for select to anon, authenticated
         using (estado = ''publicado'')',
      tabla
    );
    execute format(
      'create policy "Los miembros leen todo" on public.%I
         for select to authenticated
         using ((select public.es_miembro()))',
      tabla
    );
    execute format(
      'create policy "Los miembros crean" on public.%I
         for insert to authenticated
         with check ((select public.es_miembro()))',
      tabla
    );
    execute format(
      'create policy "Los miembros editan" on public.%I
         for update to authenticated
         using ((select public.es_miembro()))
         with check ((select public.es_miembro()))',
      tabla
    );
    execute format(
      'create policy "Solo admin borra" on public.%I
         for delete to authenticated
         using ((select public.es_admin()))',
      tabla
    );
  end loop;
end;
$$;

grant select on public.perfiles to authenticated;
grant update (nombre, rol), delete on public.perfiles to authenticated;

-- ---------------------------------------------------------------------------
-- Almacenamiento: imágenes y el dossier, en una carpeta pública
-- ---------------------------------------------------------------------------

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'imagenes',
  'imagenes',
  true,
  5242880, -- 5 MB
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/svg+xml', 'application/pdf']
)
on conflict (id) do nothing;

-- La carpeta es pública: cualquiera abre un archivo por su URL sin esta regla.
-- Esta regla permite a los miembros listar archivos en el panel y subir con upsert.
create policy "Los miembros ven los archivos"
  on storage.objects for select to authenticated
  using (bucket_id = 'imagenes' and (select public.es_miembro()));

create policy "Los miembros suben archivos"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'imagenes' and (select public.es_miembro()));

create policy "Los miembros reemplazan archivos"
  on storage.objects for update to authenticated
  using (bucket_id = 'imagenes' and (select public.es_miembro()))
  with check (bucket_id = 'imagenes' and (select public.es_miembro()));

create policy "Solo admin borra archivos"
  on storage.objects for delete to authenticated
  using (bucket_id = 'imagenes' and (select public.es_admin()));
