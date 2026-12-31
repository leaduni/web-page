-- Los dos logros de 2025 que faltaban en contenido-2026.sql. Salen de src/cms/respaldo.ts.
-- Se puede ejecutar más de una vez: no duplica ni cambia los que ya existan.
insert into public.logros (estado, orden, titulo, anio, descripcion)
select 'publicado', n.orden, n.titulo, n.anio, n.descripcion
from (values
  (1, 'Chapter of the Year', 2025, 'LEAD UNI recibió tres premios en la LEAD Gala 2025, entre ellos Chapter of the Year.'),
  (2, 'LEAD UNI en Microsoft', 2025, 'Presentamos nuestra visión y los primeros proyectos de cada pilar.')
) as n (orden, titulo, anio, descripcion)
where not exists (select 1 from public.logros as l where l.titulo = n.titulo);
