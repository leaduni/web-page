-- "Qué hacemos" de cada pilar, para editarlo desde su ficha en el panel.
-- Se puede ejecutar más de una vez: no reemplaza lo que ya se haya guardado.
begin;

alter table public.pilares add column if not exists actividades jsonb
  check (actividades is null or jsonb_typeof(actividades) = 'array');

-- Las que hasta ahora estaban fijas en el código (src/data/pilares.ts).
update public.pilares as p
set actividades = a.lista
from (values
  ('liderazgo', '[{"nombre":"Toma de decisiones","texto":"Analizar opciones, elegir y hacerse cargo del resultado."},{"nombre":"Pensamiento crítico","texto":"Cuestionar ideas y sostener las propias con argumentos."},{"nombre":"Trabajo en equipo","texto":"Escuchar, coordinar y sacar adelante metas en común."}]'::jsonb),
  ('excelencia-academica', '[{"nombre":"Mentoría","texto":"Acompañamiento para avanzar en los estudios y resolver dudas."},{"nombre":"Recursos educativos","texto":"Material para reforzar lo que se ve en clase."},{"nombre":"Espacios de estudio","texto":"Encuentros para estudiar en grupo y apoyarse."},{"nombre":"Bootcamps","texto":"Formación intensiva para aprender haciendo."}]'::jsonb),
  ('desarrollo-profesional', '[{"nombre":"Ferias de empleo","texto":"Un primer contacto con empresas y sus oportunidades."},{"nombre":"Marca personal","texto":"Sesiones para mostrar bien quién eres y qué sabes hacer."},{"nombre":"Entrevistas simuladas","texto":"Práctica para llegar con confianza a la entrevista real."},{"nombre":"Elevator pitch","texto":"Talleres para presentarte de forma clara y en poco tiempo."}]'::jsonb),
  ('impacto-social', '[{"nombre":"Voluntariado","texto":"Actividades para poner nuestro tiempo al servicio de otras personas."},{"nombre":"Apoyo a comunidades","texto":"Asistencia a comunidades en situación vulnerable."},{"nombre":"Liderazgo con propósito","texto":"Aprender a liderar desde la empatía."}]'::jsonb),
  ('impulso-femenino', '[{"nombre":"Inspiración","texto":"Espacios para conocer la trayectoria de mujeres en STEM."},{"nombre":"Mentoría","texto":"Orientación para crecer en lo académico y lo profesional."},{"nombre":"Redes de apoyo","texto":"Vínculos entre mujeres que se acompañan en su camino."}]'::jsonb),
  ('lead-academia', '[{"nombre":"Visitas universitarias","texto":"Una oportunidad para conocer la universidad por dentro."},{"nombre":"Talleres","texto":"Actividades prácticas para acercarse a la ciencia y la tecnología."},{"nombre":"Programas STEM","texto":"Iniciativas que despiertan la curiosidad desde temprana edad."}]'::jsonb),
  ('desarrollo-del-capitulo', '[{"nombre":"Participación","texto":"Un ambiente inclusivo donde cada integrante puede aportar."},{"nombre":"Apoyo mutuo","texto":"Conexión entre integrantes para crecer en compañía."},{"nombre":"Trabajo en equipo","texto":"Colaboración entre pilares para lograr metas comunes."}]'::jsonb)
) as a (slug, lista)
where p.slug = a.slug and p.actividades is null;

commit;

-- Avisa a la API de la columna nueva.
notify pgrst, 'reload schema';
