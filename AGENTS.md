## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Reglas del proyecto

Valen para cualquier agente que trabaje en este repositorio.

**Límites**

- No hacer `git commit`, `git push` ni cambiar de rama: los cambios se dejan en el árbol de trabajo y una persona los revisa y los sube.
- No tocar `supabase/migrations/` ni ejecutar `npm run db:push` salvo que la persona lo pida expresamente: afecta a la base de datos compartida.
- No leer ni mostrar el contenido de `.env`.
- No añadir dependencias sin que la persona lo apruebe.

**Código**

- Antes de crear un componente, revisar `src/components/ui/` (Button, Section, Card, íconos).
- Usar los tokens de `src/styles/global.css` (`bg-noche`, `text-titulo`, `py-seccion`...) en lugar de colores o tamaños sueltos. Si el README no coincide con ese archivo, manda el archivo.
- Las páginas usan `src/layouts/Layout.astro` y van en `src/pages/`. `src/pages/dev/` es solo para páginas internas.
- React (`.tsx` con `client:*`) solo en partes interactivas; lo demás, en `.astro`.
- Diseñar primero para celular. Respetar `prefers-reduced-motion` y mantener visible el foco del teclado.

**Contenido**

- Todo el texto visible va en español.
- No inventar cifras, testimonios, personas ni aliados. Si falta un dato real, ocultar la sección o marcarlo como ejemplo.
- Los textos vendrán del CMS: el diseño debe aguantar textos largos, cortos o vacíos.

Contexto del producto en `PRODUCT.md`; alcance de cada página en `docs/propuesta-landing-2027.md`.
