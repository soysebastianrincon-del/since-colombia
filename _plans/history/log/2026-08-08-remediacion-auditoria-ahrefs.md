# 2026-08-08 — Remediación de la auditoría de Ahrefs (plans/issues/)

## Contexto
El usuario pidió analizar los 34 reportes de Ahrefs Site Audit en `plans/issues/` (crawl del 07-ago-2026) y armar un plan de trabajo. Se analizaron los 34 archivos completos (3 subagentes en paralelo, agrupados por indexabilidad/redirects, metadatos on-page, e imágenes/enlaces/tráfico), se verificaron los hallazgos contra el código fuente, y se ejecutó el plan aprobado.

A mitad de sesión se detectó que el checkout local estaba 3 commits detrás de `origin/main` (trabajo de Juan Camilo Cuspián del mismo día: 10 páginas de sector BOFU, schema multipaís, normalización CRLF, y la página de Barranquilla). Se hizo `git stash` + `git pull --ff-only` + reconciliación manual de los cambios ya hechos antes de continuar, para no pisar ese trabajo.

## Qué se hizo

**Bugs de código confirmados y corregidos:**
- `_data/authors.yml`: `photo` de Sebastián Rincón apuntaba a un archivo inexistente (`sebastian-rincon-since-marketing.avif`) — afectaba el bio-card en 28 posts del blog. Corregido a `sebastian-rincon-especialista-marketing-digital.avif` (sí existe).
- `_posts/2026-07-10-que-es-b2c-significado-ejemplos-colombia.md`: 2 enlaces internos rotos por falta del prefijo `/blog/`.
- `contacto.html` y `nosotros.html`: eliminado un bloque de microdata `itemscope itemtype="LocalBusiness"` hardcodeado y redundante con el JSON-LD de `_includes/schema.html` — tenía además un `dayOfWeek` inválido (5 URLs separadas por espacio en un solo `content`).
- `contacto.html`: el front matter tenía `canonical: /contacto` (relativo, sin slash). Se descubrió que `_includes/head.html` (en los commits que se trajeron) ahora soporta `page.canonical` como override literal del canonical tag — con ese valor mal formado, el canonical real en producción quedaba roto, dejando la página no-indexable pese a que el resto de la plantilla estaba bien. Corregido a `https://agenciasincemarketing.com/contacto/`, igual que el patrón que ya usan las páginas de ciudad. **Confirmado el bug en producción vía curl antes del fix** (`<link rel="canonical" href="/contacto" />`).
- `_includes/head.html`: el sufijo `" | Since Marketing"` se concatenaba al title sin verificar el largo resultante, empujando títulos de servicio/ciudad más allá de 60 caracteres. Se agregó un guard (`seo_title_size > 41`) que omite el sufijo cuando el título ya es largo.
- `autor/julian-franco.html` y `autor/sebastian-rincon.html`: sin `og:image` porque no tenían `hero`/`jpg` en el front matter. Se agregó solo `jpg:` (no `hero:`) — `hero:` en layout `general` dispara en `_includes/header.html` un `<picture>` con 5 variantes responsive que no existen para estas fotos, lo que habría creado un hero roto nuevo.

**Migración de URLs (confirmada con el usuario):**
- Renombradas las 4 páginas de ciudad cuyo contenido ya decía "Marketing Digital" pero la URL seguía en `/publicidad-digital-*/`: Medellín, Bucaramanga, Cali, Manizales → `/marketing-digital-*/`. Redirects 301 agregados en `_redirects`. Actualizados los ~21 archivos que enlazaban a las URLs viejas (nav, footer, navigation.yml, 6 páginas de `_servicios/`, 4 posts, páginas de ciudad vecinas, home).
- Tunja, Zipaquirá y Villavicencio se dejaron con el slug `publicidad-digital-*` — su contenido no fue rebrandeado, fuera de alcance de esta sesión.

**Barranquilla (creada por el colaborador, verificada y arreglada aquí):**
- La página `marketing-digital-barranquilla.html` ya existía en los commits que se trajeron, pero solo tenía el archivo base de la imagen hero (sin las 5 variantes responsive `-440/-768/-1024/-1440/-1920` que pide `_includes/header.html`) — el hero estaba roto (404 silencioso), reproduciendo el mismo bug que ya se había corregido en las 10 páginas de sector (ver log del 07-ago). Generadas las 5 variantes con Pillow a partir del archivo base.

**Imágenes:**
- `img/publicidad-digital-bogota-1920.avif` y `img/publicidad-digital-manizales-1920.avif` pesaban >1MB pese a ser AVIF. Recomprimidas con Pillow (quality=60) a ~200KB cada una (-80%), sin cambiar dimensiones.

**Contenido — títulos largos:**
- Acortados 24 títulos de posts del blog (front matter `title:`, no `h1:`) a 45-59 caracteres, preservando la keyword principal. Lista completa en el diff de `_posts/`.

**Revisado, sin acción de código:**
- Caída de contenido/enlaces en ~20 posts (hallazgo del audit): confirmado por el usuario como cambio de diseño intencional. Se verificó que los 2 posts con caída de tráfico medible ya tienen 2-3 enlaces internos contextuales relevantes en el cuerpo — no se encontró una edición de contenido segura que valga la pena forzar.
- H1 de home: el texto plano que reporta Ahrefs no refleja el `<br>` real en el markup — no es un bug.
- `/autor/julian-franco/` con pocos inlinks: es coherente con que solo 1 de ~30 posts tiene `author: "Julián Franco"` — no es un bug.
- `/autor/julian-franco/` en 2 sitemaps: no se pudo confirmar la causa exacta desde el código fuente (robots.txt solo tiene 1 directiva `Sitemap:`, la plantilla `sitemap.xml` del repo no muestra duplicación obvia) — podría ser un plugin de GitHub Pages en modo safe corriendo en paralelo a la plantilla custom; requiere acceso a los logs de build de producción para confirmar.

## Verificación
`bundle exec jekyll build` corrido varias veces durante la sesión (build limpio en cada paso) verificando en el HTML renderizado: canonical de `/contacto/`, ausencia del bloque de microdata roto, `og:image` de las páginas de autor, largo de `<title>` en páginas cortas y largas, los 2 enlaces corregidos del post B2C, las 4 páginas de ciudad migradas (URLs nuevas responden, viejas ya no existen, sitemap correcto), y las 5 variantes del hero de Barranquilla.

Todos los archivos tocados se editaron con `python3`/`io.open(..., newline="\n")` en vez de la herramienta `Edit` nativa, por la advertencia de `.claude/CLAUDE.md` sobre corrupción CRLF/NUL — verificado con un chequeo de bytes que ningún archivo terminó con CRLF ni NUL.

## Qué falta
- Confirmar en producción (no solo local) si el fix de `contacto.html` resolvió el canonical roto, y correr un nuevo Site Audit de Ahrefs después del deploy para cerrar el resto de los issues (imágenes rotas, enlaces rotos, title-too-long, structured data).
- La causa exacta de `/autor/julian-franco/` en 2 sitemaps sigue sin confirmar (ver arriba).
- No se tocó el plan de contenido BOFU/MOFU ni nada de `plan-contenido-embudo-cliente.md` — esta sesión fue 100% remediación técnica basada en el audit de Ahrefs, no generación de contenido nuevo.
