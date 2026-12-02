-- =========================================================================
-- Tejiendo Conexiones · Esquema de base de datos para Supabase
-- Ejecutar completo en: Supabase → SQL Editor → New query → Run
-- =========================================================================

-- ---------- Perfiles de participantes y equipo ---------------------------
create table if not exists public.perfiles (
  id                     uuid primary key references auth.users (id) on delete cascade,
  dni                    char(8) not null unique check (dni ~ '^[0-9]{8}$'),
  nombres                text not null,
  apellidos              text not null,
  fecha_nacimiento       date,
  rol                    text not null default 'participante'
                           check (rol in ('participante', 'instructora', 'admin')),
  nivel                  text not null default 'inicial'
                           check (nivel in ('inicial', 'intermedio', 'final')),
  telefono               text check (telefono ~ '^9[0-9]{8}$'),
  correo                 text,
  direccion              text,
  emergencia_nombre      text,
  emergencia_parentesco  text,
  emergencia_telefono    text check (emergencia_telefono ~ '^9[0-9]{8}$'),
  creado_en              timestamptz not null default now(),
  actualizado_en         timestamptz not null default now()
);

create or replace function public.marcar_actualizacion()
returns trigger language plpgsql as $$
begin
  new.actualizado_en := now();
  return new;
end $$;

drop trigger if exists perfiles_actualizado on public.perfiles;
create trigger perfiles_actualizado before update on public.perfiles
  for each row execute function public.marcar_actualizacion();

-- ¿La persona conectada es parte del equipo? (security definer evita recursión en RLS)
create or replace function public.es_equipo()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.perfiles
    where id = auth.uid() and rol in ('instructora', 'admin')
  );
$$;

-- ---------- Clases grabadas ------------------------------------------------
create table if not exists public.clases (
  id            uuid primary key default gen_random_uuid(),
  titulo        text not null check (char_length(titulo) between 3 and 120),
  descripcion   text,
  nivel         text not null check (nivel in ('inicial', 'intermedio', 'final')),
  youtube_id    text not null check (youtube_id ~ '^[A-Za-z0-9_-]{11}$'),
  duracion_min  int check (duracion_min between 1 and 300),
  orden         int not null default 1,
  publicada     boolean not null default true,
  creado_por    uuid references public.perfiles (id) on delete set null default auth.uid(),
  creado_en     timestamptz not null default now()
);

create index if not exists clases_nivel_orden on public.clases (nivel, orden);

-- ---------- Clases que cada persona ya vio ---------------------------------
create table if not exists public.clases_vistas (
  usuario_id  uuid not null default auth.uid() references public.perfiles (id) on delete cascade,
  clase_id    uuid not null references public.clases (id) on delete cascade,
  vista_en    timestamptz not null default now(),
  primary key (usuario_id, clase_id)
);

-- =========================================================================
-- Seguridad (Row Level Security)
-- La "anon key" del frontend es pública: estas reglas son las que protegen
-- los datos. No las desactives.
-- =========================================================================
alter table public.perfiles      enable row level security;
alter table public.clases        enable row level security;
alter table public.clases_vistas enable row level security;

-- Perfiles: cada persona ve el suyo; el equipo ve todos.
drop policy if exists "ver perfil propio o equipo" on public.perfiles;
create policy "ver perfil propio o equipo" on public.perfiles
  for select to authenticated
  using (id = auth.uid() or public.es_equipo());

drop policy if exists "editar perfil propio" on public.perfiles;
create policy "editar perfil propio" on public.perfiles
  for update to authenticated
  using (id = auth.uid()) with check (id = auth.uid());

-- Solo se pueden modificar los datos de contacto. DNI, nombres, rol y nivel
-- quedan bloqueados para el usuario (los cambia el equipo desde el panel).
revoke insert, update, delete on public.perfiles from anon, authenticated;
grant update (telefono, correo, direccion,
              emergencia_nombre, emergencia_parentesco, emergencia_telefono)
  on public.perfiles to authenticated;

-- Clases: los participantes ven las publicadas; el equipo ve y gestiona todas.
drop policy if exists "ver clases publicadas" on public.clases;
create policy "ver clases publicadas" on public.clases
  for select to authenticated
  using (publicada or public.es_equipo());

drop policy if exists "equipo gestiona clases" on public.clases;
create policy "equipo gestiona clases" on public.clases
  for all to authenticated
  using (public.es_equipo()) with check (public.es_equipo());

revoke all on public.clases from anon;

-- Clases vistas: cada persona marca y desmarca las suyas; el equipo puede ver el avance.
drop policy if exists "ver avance" on public.clases_vistas;
create policy "ver avance" on public.clases_vistas
  for select to authenticated
  using (usuario_id = auth.uid() or public.es_equipo());

drop policy if exists "marcar vista propia" on public.clases_vistas;
create policy "marcar vista propia" on public.clases_vistas
  for insert to authenticated
  with check (usuario_id = auth.uid());

drop policy if exists "desmarcar vista propia" on public.clases_vistas;
create policy "desmarcar vista propia" on public.clases_vistas
  for delete to authenticated
  using (usuario_id = auth.uid());

revoke all on public.clases_vistas from anon;
