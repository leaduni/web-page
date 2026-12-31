-- Convocatoria de cada pilar y las postulaciones que llegan desde la web.
begin;

alter table public.pilares
  add column convocatoria_abierta boolean not null default false,
  add column convocatoria_texto text check (char_length(convocatoria_texto) <= 600),
  -- Último día para postular (incluido), en hora de Lima. Sin fecha, se cierra a mano.
  add column convocatoria_cierre date;

create table public.postulaciones (
  id uuid primary key default gen_random_uuid(),
  -- Un pilar con postulaciones no se puede borrar: se perdería a qué postularon.
  pilar text not null references public.pilares (slug) on update cascade,
  nombre text not null check (char_length(nombre) between 1 and 100),
  correo text not null check (char_length(correo) between 3 and 200),
  whatsapp text not null check (whatsapp ~ '^\+?[0-9]{9,15}$'),
  codigo text not null check (codigo ~ '^[0-9A-Z]{6,12}$'),
  carrera text not null check (char_length(carrera) between 1 and 80),
  ciclo text not null check (char_length(ciclo) between 1 and 20),
  motivo text not null check (char_length(motivo) between 1 and 1000),
  revisada boolean not null default false,
  creado_en timestamptz not null default now()
);

create index postulaciones_por_fecha on public.postulaciones (creado_en desc);
create index postulaciones_por_pilar on public.postulaciones (pilar);

-- Son datos personales: el público solo puede enviarlos, nunca leerlos.
alter table public.postulaciones enable row level security;
revoke all on public.postulaciones from anon, authenticated;
grant insert (pilar, nombre, correo, whatsapp, codigo, carrera, ciclo, motivo)
  on public.postulaciones to anon, authenticated;
grant select, delete, update (revisada) on public.postulaciones to authenticated;

create policy "Se postula a una convocatoria abierta"
  on public.postulaciones for insert to anon, authenticated
  with check (
    exists (
      select 1 from public.pilares as p
      where p.slug = postulaciones.pilar
        and p.estado = 'publicado'
        and p.convocatoria_abierta
        and (
          p.convocatoria_cierre is null
          or p.convocatoria_cierre >= (now() at time zone 'America/Lima')::date
        )
    )
  );

create policy "Los miembros leen las postulaciones"
  on public.postulaciones for select to authenticated
  using ((select public.es_miembro()));

create policy "Los miembros marcan las revisadas"
  on public.postulaciones for update to authenticated
  using ((select public.es_miembro()))
  with check ((select public.es_miembro()));

create policy "Solo admin borra postulaciones"
  on public.postulaciones for delete to authenticated
  using ((select public.es_admin()));

commit;

-- Avisa a la API de los cambios.
notify pgrst, 'reload schema';
