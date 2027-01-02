# LEAD UNI - Web 2027

Repositorio de la nueva web de LEAD UNI. El sitio se está reconstruyendo desde cero: una página de inicio completa, secciones propias en el menú y un CMS para que el equipo de LEAD UNI edite el contenido sin programar.

> Estado: proyecto base montado (Astro, Tailwind, React, ESLint y Prettier). Las páginas se construyen a partir de ahora. La propuesta completa está en [docs/propuesta-landing-2027.md](docs/propuesta-landing-2027.md).

## Estructura del sitio

| Página   | Contenido                                                                                                          |
| -------- | ------------------------------------------------------------------------------------------------------------------ |
| Inicio   | Portada, quiénes somos, los 7 pilares, próximos eventos, galería, aliados, testimonios y cierre                    |
| Nosotros | Historia, misión, valores, la red LEAD, cifras y logros                                                            |
| Pilares  | Los 7 pilares y una página por cada uno con sus eventos                                                            |
| Eventos  | Próximos y pasados, con filtro por pilar; cada evento tiene su página con registro y, al terminar, fotos y resumen |
| Únete    | Unirse a la comunidad o postular al equipo, con requisitos y preguntas frecuentes                                  |
| Contacto | Formulario, correo y redes                                                                                         |

## Tecnologías

| Pieza              | Herramienta                                                             |
| ------------------ | ----------------------------------------------------------------------- |
| Framework          | Astro, con React solo en las partes interactivas                        |
| Estilos            | Tailwind CSS                                                            |
| Contenido          | CMS propio en `/cms` (base de datos por confirmar; propuesta: Supabase) |
| Hosting            | Cloudflare Workers, con vista previa por cada cambio                    |
| Registro a eventos | Luma                                                                    |

Cuando alguien publica desde el CMS o se aprueba un cambio en GitHub, Cloudflare vuelve a generar la web y queda en línea en uno o dos minutos.

## Diseño

Se mantiene la identidad de LEAD UNI: fondo oscuro, tipografía grande y un degradado de rojo a fucsia.

| Color         | Uso                                        | Código    |
| ------------- | ------------------------------------------ | --------- |
| Azul noche    | Fondo principal                            | `#0A092B` |
| Morado oscuro | Fondo de secciones y tarjetas              | `#1D0D47` |
| Rojo LEAD     | Botones principales e inicio del degradado | `#F72F48` |
| Fucsia        | Final del degradado y detalles             | `#C020A0` |
| Blanco        | Textos                                     | `#FFFFFF` |

El diseño se hace primero para celular y luego se adapta a pantallas grandes.

## Equipo

| Integrante        | Módulo                                                                            |
| ----------------- | --------------------------------------------------------------------------------- |
| Jeanpier Robles   | Líder del proyecto. Base técnica, sistema de diseño, menú, pie de página e inicio |
| Alejandro Velarde | CMS: contenido editable, roles, imágenes y publicación                            |
| Zhaid Candia      | Eventos y pilares                                                                 |
| John Tucto        | Nosotros, Únete, contacto, página para aliados, SEO y analítica                   |

## Flujo de trabajo

- `main`: versión en producción.
- `dev`: rama de integración.
- Cada cambio se hace en una rama propia a partir de `dev` y entra mediante pull request revisado.

## Desarrollo local

Requisitos: Node.js 22 o superior (ver `.nvmrc`) y npm.

```bash
git clone https://github.com/leaduni/web-page.git
cd web-page
git switch dev
npm install
npm run dev
```

La web queda disponible en http://localhost:4321 y se recarga sola al guardar cambios.

### Comandos

| Comando                | Qué hace                                       |
| ---------------------- | ---------------------------------------------- |
| `npm run dev`          | Servidor de desarrollo en `localhost:4321`     |
| `npm run build`        | Genera la web estática en `dist/`              |
| `npm run preview`      | Sirve localmente el resultado de `build`       |
| `npm run check`        | Revisa tipos de TypeScript y archivos `.astro` |
| `npm run lint`         | Revisa el código con ESLint                    |
| `npm run format`       | Formatea todo el proyecto con Prettier         |
| `npm run format:check` | Comprueba el formato sin modificar archivos    |

Antes de subir cambios, conviene que `npm run lint`, `npm run check` y `npm run build` pasen sin errores.

### Impeccable (asistente de diseño)

El proyecto incluye [Impeccable](https://github.com/pbakaus/impeccable), un conjunto de instrucciones de diseño para agentes de código. Está instalado para Claude Code en `.claude/skills/impeccable` y `.claude/agents`.

- Al abrir el proyecto con Claude Code, el comando `/impeccable` queda disponible: por ejemplo `/impeccable critique la portada` o `/impeccable polish el menú`.
- Para activar también el revisor automático de diseño en tu equipo, ejecuta `npx impeccable install --providers=claude --scope=project`. Ese hook se guarda en `.claude/settings.local.json`, que es personal y no se sube al repositorio.
- Si usas otra herramienta (Cursor, Codex, Copilot, etc.), cambia `--providers` por la tuya.
- El detector también funciona sin agente: `npx impeccable detect src/`.

### Estructura

```text
src/
  layouts/Layout.astro     Plantilla de cada página: head, menú, contenido y footer
  components/
    Header.astro           Menú principal (versión móvil incluida)
    Footer.astro           Pie de página con navegación, correo y redes
    Hero.astro             Portada del inicio
    home/                  Secciones del inicio (quiénes somos, pilares, eventos, galería...)
    ui/                    Componentes base: Button, Section, Card, íconos
  data/                    Contenido provisional (sitio, pilares, eventos, aliados, testimonios)
  pages/                   Cada archivo es una ruta: index.astro es /
    dev/estilos.astro      /dev/estilos: muestra colores, tipografía y componentes
  styles/global.css        Tokens del sistema de diseño (colores, tipografía, espaciado)
  assets/                  Imágenes que Astro optimiza
public/                    Archivos servidos tal cual (favicon)
docs/                      Propuesta y documentación del proyecto
```

### Sistema de diseño

Todo está en `src/styles/global.css` y se puede ver en `/dev/estilos` con `npm run dev`.

- Colores: `bg-noche`, `bg-morado`, `text-lead`, `bg-lead-boton`, `from-lead to-fucsia`, etc.
- Tipografía: Poppins (`font-display`) para títulos y botones; Manrope (`font-sans`, por defecto) para textos.
- Tamaños: `text-portada`, `text-titulo`, `text-subtitulo`, `text-destacado`.
- Espaciado entre secciones: `py-seccion`.
- Animación al hacer scroll: añadir la clase `aparecer`.

Componentes en `src/components/ui/`:

```astro
<Button href="/unete">Únete</Button>
<Button href="/contacto" variante="secundario">
  Contáctanos
</Button>
<Button href="https://..." variante="texto" externo>
  Enlace externo
</Button>

<Section id="eventos" titulo="Próximos eventos" subtitulo="..." fondo="morado">
  <Button slot="accion" href="/eventos" variante="texto">
    Ver todos
  </Button>
  ...contenido...
</Section>

<Card titulo="Título" href="/ruta" imagen={foto} alt="...">
  <span slot="meta">Fecha o pilar</span>
  Texto de la tarjeta.
  <Button slot="pie" href="#" tamano="pequeno">
    Acción
  </Button>
</Card>
```

Las páginas nuevas usan `Layout`, que ya incluye el menú y el footer:

```astro
---
import Layout from '../layouts/Layout.astro';
---

<Layout title="Nosotros">...</Layout>
```

### Contenido provisional

Mientras no exista el CMS, el contenido vive en `src/data/`. Los eventos marcados con `ejemplo: true` son de demostración y se muestran con la etiqueta "Evento de ejemplo". Aliados y testimonios están vacíos a propósito: sus secciones se adaptan o se ocultan hasta tener contenido aprobado por la directiva.

React se usa solo para partes interactivas, con archivos `.tsx` y una directiva `client:*` al usarlos.

## Publicar en Cloudflare

En el proyecto **web-page** de Cloudflare Workers, conectado a este repositorio:

1. **Settings > Builds:** rama de producción `main`, build `npm run build`, deploy `npx wrangler deploy`.
2. **Variables del build:** `PUBLIC_SUPABASE_URL` y `PUBLIC_SUPABASE_KEY` (Publishable key). Al pasar al dominio oficial, también `PUBLIC_SITE_URL`: mientras falte, la web no se indexa en buscadores.
3. **Settings > Builds > Deploy Hooks:** crea uno para `main` y copia la URL.
4. **Settings > Variables and Secrets:** añade el secreto `DEPLOY_HOOK` con esa URL. Activa el botón **Publicar** del panel.
5. **Supabase > Authentication > URL Configuration:** añade `<web>/cms/login` en Redirect URLs.
