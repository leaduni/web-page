-- Foto de portada de cada pilar, para verla y cambiarla desde el panel.
-- Se puede ejecutar más de una vez: no reemplaza una foto que ya se haya puesto.
begin;

alter table public.pilares add column if not exists imagen jsonb;

-- Las que hasta ahora estaban fijas en el código (src/data/pilares.ts).
update public.pilares as p
set imagen = jsonb_build_object('url', '/src/assets/fotos/' || f.archivo, 'alt', 'Foto de ' || p.nombre)
from (values
  ('liderazgo', 'lead-mun-uni-2026-1.jpg'),
  ('excelencia-academica', 'el-mejor-programador-3.jpg'),
  ('desarrollo-profesional', 'visita-ism-2.jpg'),
  ('impacto-social', 'hogar-adulto-mayor-1.jpg'),
  ('impulso-femenino', 'leadher-2026-2.jpg'),
  ('lead-academia', 'mentes-en-vivo-1.jpg'),
  ('desarrollo-del-capitulo', 'lead-games-2026-2.jpg')
) as f (slug, archivo)
where p.slug = f.slug and p.imagen is null;

commit;

-- Avisa a la API de la columna nueva.
notify pgrst, 'reload schema';
