# Supabase del CMS

Base de datos, inicio de sesión e imágenes del CMS (WEB-6). Un solo proyecto en la nube, para desarrollo y para la web publicada: las pruebas publicadas y las migraciones afectan a la web real.

- `migrations/`: tablas, roles, reglas de acceso (RLS) y la carpeta `imagenes`.
- `seed.sql`: contenido inicial, tomado de `src/data/`.
- `plantillas.sql`: contenido de ejemplo en borrador, mientras llega el real.
- `../src/cms/esquemas.ts`: campos y límites de largo, compartidos con Astro y el panel.
- `../src/cms/database.types.ts`: tipos generados (`npm run db:types`).

## Permisos

| Acción                         | Público | Editor | Admin |
| ------------------------------ | ------- | ------ | ----- |
| Leer lo publicado              | Sí      | Sí     | Sí    |
| Leer borradores                | No      | Sí     | Sí    |
| Crear y editar, subir imágenes | No      | Sí     | Sí    |
| Borrar, ver y cambiar roles    | No      | No     | Sí    |

## Preparar un proyecto

1. **Authentication > Sign In / Providers:** desactiva "Allow new users to sign up". Es obligatorio: todo usuario nuevo entra como editor, así que con el registro abierto cualquiera podría editar la web.
2. **SQL Editor:** ejecuta las migraciones de `migrations/` en orden y después `seed.sql`, una sola vez cada uno. Si Supabase avisa que las tablas no tienen RLS, es un falso aviso: la migración la activa dentro de un bucle.
3. **Authentication > Users > Invite user:** invita al equipo. Todos entran como editor. Para hacer admin a los devs:
   ```sql
   update public.perfiles set rol = 'admin' where correo in ('...', '...');
   ```
4. Pon `PUBLIC_SUPABASE_URL` y `PUBLIC_SUPABASE_KEY` (Publishable key) en tu `.env` o en Netlify. Sin ellas, la publicación en Netlify falla.

Para cambiar el esquema, agrega una migración nueva (no edites una ya aplicada) y ejecútala.

## Plan gratuito

- Un proyecto sin uso por una semana se pausa. Si está pausado, la publicación falla y la web sigue con la versión anterior.
- No transforma imágenes: Astro las optimiza al construir.
- Máximo 5 MB por archivo en la carpeta `imagenes`.
