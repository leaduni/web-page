-- Lista de correos que pueden entrar al panel con Google.
-- Ejecutar ANTES de activar "Allow new users to sign up".

create table public.correos_autorizados (
  correo text primary key check (correo = lower(btrim(correo))),
  rol public.rol_cms not null default 'editor'
);

alter table public.correos_autorizados enable row level security;

revoke all on public.correos_autorizados from anon;
grant select, insert, update, delete on public.correos_autorizados to authenticated;

create policy "Solo admin gestiona la lista"
  on public.correos_autorizados for all to authenticated
  using ((select public.es_admin()))
  with check ((select public.es_admin()));

-- Quienes ya son miembros entran en la lista con su rol actual.
insert into public.correos_autorizados (correo, rol)
select lower(correo), rol from public.perfiles where correo <> ''
on conflict (correo) do nothing;

-- Solo hay perfil si el correo está en la lista y la cuenta entró con Google.
-- Así, registrarse por otra vía con un correo de la lista no da acceso.
create or replace function public.crear_perfil()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if coalesce(new.raw_app_meta_data -> 'providers', '[]'::jsonb) ? 'google' then
    insert into public.perfiles (id, correo, nombre, rol)
    select
      new.id,
      new.email,
      coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'nombre', ''),
      a.rol
    from public.correos_autorizados a
    where a.correo = lower(new.email)
    on conflict (id) do nothing;
  end if;
  return new;
end;
$$;

drop trigger al_crear_usuario on auth.users;

create trigger al_crear_usuario
  after insert or update of raw_app_meta_data on auth.users
  for each row execute function public.crear_perfil();

-- Cambiar la lista se aplica también a las cuentas que ya existen.
create function public.aplicar_autorizacion()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if tg_op = 'DELETE' or (tg_op = 'UPDATE' and old.correo <> new.correo) then
    delete from public.perfiles where lower(correo) = old.correo;
  end if;

  if tg_op <> 'DELETE' then
    update public.perfiles set rol = new.rol where lower(correo) = new.correo;

    insert into public.perfiles (id, correo, nombre, rol)
    select u.id, u.email, coalesce(u.raw_user_meta_data ->> 'full_name', ''), new.rol
    from auth.users u
    where lower(u.email) = new.correo
      and coalesce(u.raw_app_meta_data -> 'providers', '[]'::jsonb) ? 'google'
    on conflict (id) do nothing;
  end if;
  return null;
end;
$$;

create trigger aplicar_autorizacion
  after insert or update or delete on public.correos_autorizados
  for each row execute function public.aplicar_autorizacion();
