# Landing 2027 de LEAD UNI

Equipo web: Jeanpier Robles, Zhaid Candia, John Tucto y Alejandro Velarde  
Noviembre de 2026

Vamos a reconstruir desde cero la web de LEAD UNI con una página de inicio completa, secciones propias en el menú y un CMS para que el contenido se edite sin programar.

## 1. Estructura del sitio

```mermaid
flowchart TB
    NAV["Menú"] --> H["Inicio"]
    NAV --> N["Nosotros"]
    NAV --> P["Pilares"]
    NAV --> E["Eventos"]
    NAV --> U["Únete"]
    NAV --> C["Contacto"]
    P --> PD["Página de cada pilar"]
    E --> ED["Página de cada evento"]
```

Ya no estarán la GALA 2025, el organigrama, Noticias ni AI Recap. Las noticias se reemplazan por los eventos, que es lo que publica LEAD UNI.

**Inicio** es una página larga con estos bloques:

1. Portada con el nombre, una frase sobre LEAD UNI y el botón "Únete"
2. Quiénes somos, en pocas líneas
3. Los 7 pilares
4. Próximos eventos
5. Galería de eventos recientes
6. Aliados
7. Testimonios
8. Cierre con las formas de participar

**Páginas del menú:**

| Página   | Contenido                                                                                                          |
| -------- | ------------------------------------------------------------------------------------------------------------------ |
| Nosotros | Historia, misión, valores, la red LEAD, cifras y logros                                                            |
| Pilares  | Los 7 pilares y una página por cada uno con sus eventos                                                            |
| Eventos  | Próximos y pasados, con filtro por pilar. Cada evento tiene su página con registro y, al terminar, fotos y resumen |
| Únete    | Unirse a la comunidad o postular al equipo, con requisitos y preguntas frecuentes                                  |
| Contacto | Formulario, correo y redes                                                                                         |

## 2. Funcionalidades

| Funcionalidad             | Descripción                                                                       |
| ------------------------- | --------------------------------------------------------------------------------- |
| CMS                       | Textos, imágenes, enlaces, eventos, pilares y aliados editables sin programar     |
| Eventos                   | Registro por Luma antes del evento; fotos, asistentes y resumen después           |
| Pilares                   | Página por pilar con sus eventos                                                  |
| Únete                     | Comunidad abierta y convocatoria de cada pilar, que se abre o cierra desde el CMS |
| Contacto                  | Formulario que confirma si el mensaje llegó                                       |
| Vista previa al compartir | Imagen y título propios de cada página en WhatsApp y LinkedIn                     |
| Analítica                 | Visitas, clics en "Únete" y registros a eventos                                   |
| Página para aliados       | Información para empresas y dossier descargable                                   |
| Añadir al calendario      | Guardar un evento en Google Calendar u Outlook                                    |

## 3. Arquitectura

```mermaid
flowchart TB
    COM["Equipo LEAD UNI"] -- edita --> CMS["CMS propio (/cms)"]
    DEV["Desarrolladores"] -- código --> GH["GitHub"]
    CMS -- publica --> NL["Netlify + Astro"]
    GH -- publica --> NL
    NL --> V["Visitante"]
    V --> LU["Luma (registro a eventos)"]
```

Cuando alguien pulsa Publicar en el CMS o se aprueba un cambio en GitHub, Netlify vuelve a generar la web y en uno o dos minutos está en línea.

| Pieza     | Herramienta                                                                                                             | Para qué                                                                                    |
| --------- | ----------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Framework | Astro                                                                                                                   | Genera páginas rápidas; React solo en partes interactivas como filtros y formularios        |
| Estilos   | Tailwind CSS                                                                                                            | Colores y componentes definidos una sola vez                                                |
| Contenido | CMS propio en `/cms` (propuesta: Supabase para base de datos, inicio de sesión e imágenes; por confirmar con Alejandro) | Panel donde el equipo de LEAD UNI edita el contenido e imágenes optimizadas automáticamente |
| Hosting   | Netlify                                                                                                                 | Publicación automática y una vista previa por cada cambio                                   |
| Código    | GitHub                                                                                                                  | Repositorio del equipo y revisión de cambios                                                |
| Eventos   | Luma                                                                                                                    | Registro de asistentes                                                                      |

Todo funciona con planes gratuitos.

## 4. Diseño

Se mantiene la identidad actual de LEAD UNI: fondo oscuro, tipografía grande y un degradado de rojo a fucsia.

| Color                                                                            | Uso                                        | Código    |
| -------------------------------------------------------------------------------- | ------------------------------------------ | --------- |
| <span class="sw" style="background:#0A092B"></span> Azul noche                   | Fondo principal                            | `#0A092B` |
| <span class="sw" style="background:#1D0D47"></span> Morado oscuro                | Fondo de secciones y tarjetas              | `#1D0D47` |
| <span class="sw" style="background:#F72F48"></span> Rojo LEAD                    | Botones principales e inicio del degradado | `#F72F48` |
| <span class="sw" style="background:#C020A0"></span> Fucsia                       | Final del degradado y detalles             | `#C020A0` |
| <span class="sw" style="background:#FFFFFF;border:1px solid #ccc"></span> Blanco | Textos                                     | `#FFFFFF` |

- **Tipografía:** dos familias, una gruesa para títulos y otra legible para textos.
- **Componentes base:** botón, tarjeta, sección, menú y pie de página, usados en todas las páginas.
- **Celular primero:** se diseña para celular y luego se adapta a pantallas grandes.
- **Movimiento suave:** animaciones al hacer scroll y en las tarjetas, sin hacer lenta la página.

## 5. Equipo y módulos

### Jeanpier Robles · Inicio y diseño

Líder del proyecto. Se encarga de la base técnica, del sistema de diseño y de la página de inicio.

- Configuración del proyecto en Astro, Tailwind y Netlify
- Sistema de diseño: colores, tipografía y componentes base (botón, tarjeta, sección)
- Menú y pie de página, compartidos por todas las páginas
- Página de inicio con sus 8 bloques: portada, quiénes somos, pilares, próximos eventos, galería, aliados, testimonios y cierre
- Animaciones y adaptación a celular
- Revisión final de cada módulo

### Alejandro Velarde · CMS

Construye nuestro propio CMS, un panel dentro de la web en `/cms`, para que todo el contenido se pueda editar sin programar.

- Base de datos del CMS e inicio de sesión solo por invitación, con dos roles: admin (devs) y editor (comunicaciones)
- Modelo de contenido, con campos obligatorios y límites de largo: eventos, pilares, aliados, testimonios, logros y preguntas frecuentes
- Textos editables de cada página: portada, Nosotros, Únete y datos generales del sitio (menú, redes, correo)
- Imágenes optimizadas automáticamente
- Botón Publicar en el panel: reconstruye la web en Netlify y en 1-2 minutos está en línea
- Estado borrador/publicado y vista previa de borradores antes de publicar
- Carga del contenido inicial (la web se construye desde cero, sin migrar código ni datos de la web actual)
- Guía de uso para el equipo de LEAD UNI

### Zhaid Candia · Eventos y pilares

Se encarga de las secciones de Eventos y Pilares.

- Página de Eventos con próximos y pasados, y filtro por pilar
- Página de cada evento: antes, con información y registro por Luma; después, con fotos, asistentes y resumen
- Página de Pilares con los 7 pilares
- Página de cada pilar con su descripción, líder y eventos
- Opción "Añadir al calendario" en cada evento

### John Tucto · Nosotros, Únete y contacto

Se encarga de las páginas institucionales y de que la web se encuentre y se mida.

- Página Nosotros: historia, misión, valores, la red LEAD, cifras y logros
- Página Únete: comunidad abierta, convocatoria por pilar con formulario (abierta o cerrada desde el CMS) y preguntas frecuentes
- Página de Contacto con formulario que confirma el envío
- Página para aliados con información y dossier descargable
- Vista previa al compartir en WhatsApp y LinkedIn, y posicionamiento en Google
- Analítica de visitas, clics en "Únete" y registros a eventos
- Redirecciones desde las direcciones de la web actual
