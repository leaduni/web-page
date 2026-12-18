-- Datos iniciales del CMS (WEB-6), tomados de src/data/ (mismo contenido que src/cms/respaldo.ts).
-- Se ejecuta una sola vez por proyecto. Las fotos de src/assets/fotos se suben desde el panel.

-- pilares
insert into public.pilares (estado, orden, slug, nombre, descripcion, icono, color) values
  ('publicado', 1, 'liderazgo', 'Liderazgo', 'Formamos líderes con valores y habilidades para dirigir equipos e iniciativas con visión y propósito.', 'compass', '#E0307A'),
  ('publicado', 2, 'excelencia-academica', 'Excelencia Académica', 'Impulsamos el alto rendimiento académico y el desarrollo continuo de habilidades técnicas.', 'laptop', '#DB2D80'),
  ('publicado', 3, 'desarrollo-profesional', 'Desarrollo Profesional', 'Facilitamos oportunidades de crecimiento y conexiones profesionales valiosas.', 'briefcase', '#D62C86'),
  ('publicado', 4, 'impacto-social', 'Impacto Social', 'Generamos cambios positivos en nuestra comunidad a través de proyectos significativos.', 'handshake', '#D12A8C'),
  ('publicado', 5, 'impulso-femenino', 'Impulso Femenino', 'Empoderamos y promovemos el liderazgo femenino en el campo de la tecnología.', 'star', '#CC2892'),
  ('publicado', 6, 'lead-academia', 'LEAD Academia', 'Desarrollamos programas educativos innovadores para potenciar el aprendizaje.', 'rocket', '#C82697'),
  ('publicado', 7, 'desarrollo-del-capitulo', 'Desarrollo del Capítulo', 'Fortalecemos y expandimos nuestro capítulo para maximizar nuestro impacto.', 'puzzle', '#C4239C'),
  ('publicado', 8, 'marketing', 'Marketing', 'Contamos lo que hace LEAD UNI y llevamos cada iniciativa a más estudiantes.', 'megaphone', '#C020A0');

-- eventos
insert into public.eventos (estado, slug, titulo, fecha, solo_mes, pilar, lugar, resumen, luma_url, imagen, galeria) values
  ('publicado', 'leadher-2026', 'LEADHer 2026', '2026-11-28', false, 'impulso-femenino', 'CTIC-UNI', 'Hackatón para mujeres: equipos de tres resolvieron retos de emprendimiento, movilidad segura y residuos.', null, null, '[]'::jsonb),
  ('publicado', 'the-hunter-games', 'The Hunter Games', '2026-11-09', false, null, 'ACUNI', 'Competencia abierta a estudiantes de todas las universidades.', null, null, '[]'::jsonb),
  ('publicado', 'lead-mun-uni-2026', 'LEAD MUN UNI 2026', '2026-10-01', true, null, 'UNI', 'El primer Modelo de Naciones Unidas de la UNI, con más de 50 participantes.', null, null, '[]'::jsonb),
  ('publicado', 'lead-discover-day-2026', 'LEAD Discover Day 2026', '2026-09-01', true, 'lead-academia', 'UTEC', 'Una estación de química para escolares, junto a la red LEAD Americas.', null, null, '[]'::jsonb),
  ('publicado', 'voluntariado-hogar-de-peluche', 'Voluntariado en Hogar de Peluche', '2026-08-01', true, 'impacto-social', null, 'Jornada de voluntariado del pilar de Impacto Social.', null, null, '[]'::jsonb),
  ('publicado', 'el-mejor-programador', 'El Mejor Programador', '2026-07-24', false, null, 'Microsoft Perú', 'Competencia de programación con becas de DMC Institute para los ganadores.', null, null, '[]'::jsonb),
  ('publicado', 'lead-gala-2025', 'LEAD Gala 2025', '2025-12-27', false, 'desarrollo-del-capitulo', null, 'LEAD UNI recibió tres premios, entre ellos Chapter of the Year.', null, null, '[]'::jsonb),
  ('publicado', 'ai-recap-2025', 'AI Recap 2025', '2025-10-24', false, null, null, 'Cuatro ponentes sobre inteligencia artificial, con el apoyo de Microsoft.', null, null, '[]'::jsonb),
  ('publicado', 'entrevistas-sin-filtro', 'Tech Talk: Entrevistas sin filtro', '2025-08-03', false, 'liderazgo', 'Virtual', 'Antuanet Elias Ayllon contó qué valoran de verdad los reclutadores de tecnología.', null, null, '[]'::jsonb),
  ('publicado', 'lead-discovery-day-2025', 'Lead Discovery Day 2025', '2025-07-26', false, 'lead-academia', 'OpenPUCP', 'Juegos interactivos y realidad virtual para escolares, con más de 10 capítulos LEAD.', null, null, '[]'::jsonb),
  ('publicado', 'little-einsteins', 'Little Einsteins', '2025-07-22', false, 'impacto-social', 'Colegio Nuestra Señora de Lourdes', 'Charlas y dinámicas para despertar el interés por la ciencia en escolares.', null, null, '[]'::jsonb),
  ('publicado', 'presentacion-microsoft', 'LEAD UNI en Microsoft', '2025-07-07', false, 'desarrollo-del-capitulo', 'Microsoft Perú', 'Presentamos nuestra visión y los primeros proyectos de cada pilar.', null, null, '[]'::jsonb),
  ('publicado', 'women-leading-data-ia', 'Women Leading Data & IA', '2025-06-13', false, 'impulso-femenino', null, 'Mujeres líderes en tecnología contaron cómo usan datos e IA para liderar el cambio.', null, null, '[]'::jsonb),
  ('publicado', 'google-cloud-skills-boost', 'Google Cloud Skills Boost', '2025-05-25', false, 'excelencia-academica', 'Virtual', 'Cursos gratuitos de IA, datos y nube para certificarse con Google.', null, null, '[]'::jsonb),
  ('publicado', 'primera-integracion', 'Primera integración', '2025-05-18', false, 'desarrollo-del-capitulo', null, 'El primer encuentro de todo el equipo de LEAD UNI.', null, null, '[]'::jsonb),
  ('publicado', 'lanzamiento-lead-uni', 'Lanzamiento de LEAD UNI', '2025-03-26', false, null, 'UNI', 'El evento con el que LEAD UNI se presentó en la universidad.', null, null, '[]'::jsonb);

-- documentos
insert into public.documentos (clave, contenido, estado) values
  ('configuracion', '{"nombre":"LEAD UNI","descripcion":"Organización estudiantil de la Universidad Nacional de Ingeniería que forma líderes a través de la excelencia académica, el desarrollo profesional y el impacto social.","correo":"leadatuni1403@gmail.com","lead_peru_url":"https://www.leadmindset.org/","redes":[{"nombre":"Instagram","url":"https://www.instagram.com/lead_uni/","icono":"instagram"},{"nombre":"LinkedIn","url":"https://www.linkedin.com/company/lead-uni/","icono":"linkedin"}],"menu":[{"href":"/","label":"Inicio"},{"href":"/nosotros","label":"Nosotros"},{"href":"/pilares","label":"Pilares"},{"href":"/eventos","label":"Eventos"},{"href":"/unete","label":"Únete"},{"href":"/contacto","label":"Contacto"}]}'::jsonb, 'publicado'),
  ('inicio', '{"portada":{"frase":"Organización estudiantil de la Universidad Nacional de Ingeniería que forma líderes a través de la excelencia académica, el desarrollo profesional y el impacto social.","boton_principal":{"texto":"Conoce los pilares","url":"#pilares"},"boton_secundario":{"texto":"Contáctanos","url":"/contacto"}},"quienes_somos":{"titulo":"Quiénes somos","texto":"Somos el capítulo de LEAD en la Universidad Nacional de Ingeniería. Desde 2025 formamos líderes con eventos, proyectos y comunidad en 8 pilares.","sello":"Chapter of the Year · LEAD Gala 2025","boton":{"texto":"Conoce nuestra historia","url":"/nosotros"}},"pilares":{"titulo":"Nuestros 8 pilares","texto":"Cada pilar es un camino para crecer en LEAD UNI. Elige el que más te mueve."},"eventos":{"titulo":"Lo que hemos vivido"},"aliados":{"titulo":"Nuestros aliados"},"testimonios":{"titulo":"Lo que dicen de LEAD UNI"},"cierre":{"titulo":"¿Listo para liderar?","texto":"Súmate a la comunidad de LEAD UNI o trae a tu organización como aliada.","boton_principal":{"texto":"Únete","url":"/unete"},"boton_secundario":{"texto":"Sé aliado","url":"/aliados"},"nota":"¿Quieres organizar proyectos? Postula al equipo"}}'::jsonb, 'publicado'),
  ('cifras', '{"items":[]}'::jsonb, 'publicado'),
  ('nosotros', '{"historia":"Pendiente: historia de LEAD UNI.","mision":"Pendiente: misión de LEAD UNI.","valores":[]}'::jsonb, 'publicado'),
  ('unete', '{"titulo":"Únete a LEAD UNI","texto":"Pendiente: texto de la página Únete.","comunidad":{"texto":"Pendiente: cómo unirse a la comunidad abierta."}}'::jsonb, 'publicado'),
  ('convocatoria','{"abierta":false,"requisitos":[]}'::jsonb, 'publicado'),
  ('seo', '{"paginas":{}}'::jsonb, 'publicado');
