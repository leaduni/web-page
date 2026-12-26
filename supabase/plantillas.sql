-- Contenido de ejemplo mientras llega el real (WEB-8). Todo en borrador: solo se ve en la
-- vista previa. Ejecutar una sola vez.
insert into public.aliados (nombre, logo, orden) values
  ('Aliado de ejemplo 1', '{"url":"/logos/aliado-ejemplo.svg","alt":"Logo de ejemplo"}', 1),
  ('Aliado de ejemplo 2', '{"url":"/logos/aliado-ejemplo.svg","alt":"Logo de ejemplo"}', 2);

insert into public.logros (titulo, anio, descripcion, orden) values
  ('Logro de ejemplo', 2026, 'Describe aquí el logro en una o dos líneas.', 1);

insert into public.testimonios (nombre, carrera, cita, orden) values
  ('Nombre de ejemplo 1', 'Carrera', 'Testimonio de ejemplo: qué aprendiste en LEAD UNI.', 1),
  ('Nombre de ejemplo 2', 'Carrera', 'Testimonio de ejemplo: qué le dirías a quien quiere unirse.', 2),
  ('Nombre de ejemplo 3', 'Carrera', 'Testimonio de ejemplo: tu momento favorito en el capítulo.', 3);

insert into public.preguntas (pregunta, respuesta, seccion, orden) values
  ('Pregunta de ejemplo: ¿quién puede unirse?', 'Respuesta de ejemplo.', 'unete', 1);
