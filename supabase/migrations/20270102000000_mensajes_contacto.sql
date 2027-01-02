-- Mensajes que llegan desde el formulario de /contacto.
begin;

create table public.mensajes (
  id uuid primary key default gen_random_uuid(),
  nombre text not null check (char_length(nombre) between 1 and 100),
  correo text not null check (char_length(correo) between 3 and 200),
  asunto text not null check (char_length(asunto) between 1 and 150),
  mensaje text not null check (char_length(mensaje) between 1 and 5000),
  revisado boolean not null default false,
  creado_en timestamptz not null default now()
);

create index mensajes_por_fecha on public.mensajes (creado_en desc);

-- Son datos personales: el público solo puede enviarlos, nunca leerlos.
alter table public.mensajes enable row level security;
revoke all on public.mensajes from anon, authenticated;
grant insert (nombre, correo, asunto, mensaje) on public.mensajes to anon, authenticated;
grant select, delete, update (revisado) on public.mensajes to authenticated;

create policy "Cualquiera envía un mensaje"
  on public.mensajes for insert to anon, authenticated
  with check (true);

create policy "Los miembros leen los mensajes"
  on public.mensajes for select to authenticated
  using ((select public.es_miembro()));

create policy "Los miembros marcan los revisados"
  on public.mensajes for update to authenticated
  using ((select public.es_miembro()))
  with check ((select public.es_miembro()));

create policy "Solo admin borra mensajes"
  on public.mensajes for delete to authenticated
  using ((select public.es_admin()));

commit;

-- Avisa a la API de los cambios.
notify pgrst, 'reload schema';
