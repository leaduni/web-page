# Supabase del CMS

Base de datos, inicio de sesión e imágenes del CMS (WEB-6). Un solo proyecto en la nube, para desarrollo y para la web publicada: las pruebas publicadas y las migraciones afectan a la web real.

- `migrations/`: tablas, roles, reglas de acceso (RLS) y la carpeta `imagenes`.
- `seed.sql`: contenido inicial, tomado de `src/data/`.
- `contenido-2026.sql`: eventos con fotos y pilares reales. Se ejecuta después de publicar el código que incluye las fotos.
- `logros-2025.sql`: los dos logros de 2025 que faltaban en el anterior.
- `plantillas.sql`: contenido de ejemplo en borrador, mientras llega el real.
- `../src/cms/esquemas.ts`: campos y límites de largo, compartidos con Astro y el panel.
- `../src/cms/database.types.ts`: tipos generados (`npm run db:types`).

## Permisos

| Acción                         | Público              | Editor | Admin |
| ------------------------------ | -------------------- | ------ | ----- |
| Leer lo publicado              | Sí                   | Sí     | Sí    |
| Leer borradores                | No                   | Sí     | Sí    |
| Crear y editar, subir imágenes | No                   | Sí     | Sí    |
| Borrar, ver y cambiar roles    | No                   | No     | Sí    |
| Enviar una postulación         | Solo si está abierta | Sí     | Sí    |
| Leer postulaciones y marcarlas | No                   | Sí     | Sí    |

## Preparar un proyecto

1. **SQL Editor:** ejecuta las migraciones de `migrations/` en orden y después `seed.sql`, una sola vez cada uno. Si Supabase avisa que las tablas no tienen RLS, es un falso aviso: la migración la activa dentro de un bucle.
2. **Entrar con Google:** en Google Cloud Console crea un cliente OAuth web con la URI de redirección `https://<ref>.supabase.co/auth/v1/callback`. Pega el Client ID y el Secret en **Authentication > Sign In / Providers > Google**, y añade `<web>/cms/login` en **Authentication > URL Configuration > Redirect URLs**.
3. **Authentication > Sign In / Providers:** activa "Allow new users to sign up" y deja activado "Confirm email". **Hazlo solo después de la migración `correos_autorizados`**: sin ella, cualquiera que se registre entra como editor.

## Dar y quitar acceso

Entra quien esté en la tabla `correos_autorizados` y use **Continuar con Google** con ese correo. Se gestiona en **Table Editor** o con SQL, con el correo en minúsculas:

```sql
insert into public.correos_autorizados (correo, rol) values ('persona@gmail.com', 'editor'); -- o 'admin'
delete from public.correos_autorizados where correo = 'persona@gmail.com'; -- quita el acceso
```

4. Pon `PUBLIC_SUPABASE_URL` y `PUBLIC_SUPABASE_KEY` (Publishable key) en tu `.env` y en las variables del build de Cloudflare. Sin ellas, la publicación falla.

Para cambiar el esquema, agrega una migración nueva (no edites una ya aplicada) y ejecútala.

## Plan gratuito

- Un proyecto sin uso por una semana se pausa. Si está pausado, la publicación falla y la web sigue con la versión anterior.
- No transforma imágenes: Astro las optimiza al construir.
- Máximo 5 MB por archivo en la carpeta `imagenes`.
