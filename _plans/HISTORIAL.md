# Historial de Since Marketing Colombia (since-web)

Una entrada por sesión con cambios. Solo se añade al final. Máximo 5 líneas por entrada; el detalle va en `planes/` o `archivo/` y aquí queda el enlace.

### 2026-08-07 — 10 páginas de sector BOFU, schema multipaís y limpieza de planes

- Schema: `areaServed` y `contactPoint` para CO, EC, VE y PA; `BlogPosting.author` enlazado al `Person`; `Service` por sector. Detalle: `archivo/2026-08-07-schema-multipais-y-limpieza.md`.
- 10 landing de sector (`/marketing-digital-para-*/`) con la misma maquetación y 5 CTA de WhatsApp: `archivo/2026-08-07-landing-pages-sector-bofu.md`, `archivo/2026-08-07-rediseno-clinicas-y-bug-hero.md`, `archivo/2026-08-07-rediseno-9-paginas-restantes.md`.
- Meta tags y keywords de las 10 páginas: `archivo/2026-08-07-auditoria-seo-meta-tags-keywords.md`. Finales de línea a LF: `archivo/2026-08-07-normalizacion-crlf-y-revision-final.md`.

### 2026-08-08 — Auditoría de Ahrefs remediada: 11 arreglos y 4 ciudades migradas de URL

- Foto de autor rota en 28 posts, canonical de `/contacto/`, guard de longitud del title, 24 títulos de blog acortados, hero de Barranquilla y 2 imágenes de más de 1 MB.
- Medellín, Bucaramanga, Cali y Manizales pasan de `/publicidad-digital-*/` a `/marketing-digital-*/` con 301.
- Detalle: `archivo/2026-08-08-remediacion-auditoria-ahrefs.md`.

### 2026-09-03 — Planes de schema y de contenido por embudo dados por superados

- Según la cabecera de los dos planes, ese día se implementaron las páginas, los posts MOFU y los pilares, y se añadió `ProfessionalService`, `Service`, `geo` y `areaServed`. No hay bitácora de esa sesión.
- Planes: `archivo/plan-mejora-schema.md` y `archivo/plan-contenido-embudo-cliente.md`.

### 2026-09-26 — Caída orgánica de la home: canibalización de «agencia de marketing» entre 8 URL

- Enlaces contextuales a `/` desde 8 posts, `/servicios/` y 10 ciudades; FAQ con `FAQPage` y precios en la home; `LocalBusiness` pasa a `ProfessionalService`; hubs `/ciudades/` y `/sectores/`.
- GA4 subreportaba desde el 29-may por Consent Mode: corregido en `0e750ab`.
- Detalle: `archivo/2026-09-26-caida-home-canibalizacion.md`.

### 2026-09-28 — Maquetación de la home, hero de posts y mapa de keywords por URL

- Cifras, precios e intro de servicios en la home; resumen solo en contenido informativo (fuera de 17 páginas); hero de posts sin excerpt duplicado; contrato sin permanencia.
- Detalle: `archivo/2026-09-28-maquetacion-home-y-hero-posts.md`. Mapa de keywords: `estrategia/2026-09-28-mapa-keywords-subtitulos.md`.

### 2026-10-07 — Hosting en Cloudflare Pages y cierre de pendientes del informe SEO multipaís

- DNS y hosting a Cloudflare; Netlify eliminado del repo; `_redirects` con sintaxis de Pages. Página de Houston creada. `whatsapp_contact` marcado como evento clave.
- Quedó sin terminar: activar la Bulk Redirect Rule (0 de 81 reglas daban 301) y volver a subir el CSV.
- Detalle: `archivo/2026-10-07-cierre-pendientes-informe-seo.md`.

### 2026-10-08 — Espacio negativo uniforme: 192 px en escritorio y 112 px en móvil entre secciones

- Escala `--space-*` con `.wrapper`, `.section` y `.flow`. Detalle: `archivo/2026-10-08-espaciado-uniforme.md`.

### 2026-11-07 — 291 encabezados H1–H3 con keyword distinta por URL en 54 archivos

- Sin «marketing médico» ni «consultor SEO» en encabezados. Detalle: `archivo/2026-11-07-encabezados-con-keyword.md`.

### 2026-11-10 — Sitemap con `lastmod` real y sin workflow propio de IndexNow

- Commits `06492a1` y `b2f2039`. Reconstruido desde `git log` el 30-nov: no hay bitácora de la sesión.

### 2026-11-19 — WhatsApp medido al abrir la app y botón de fuente preferida en Google

- `canales.js` 3.2 mide `whatsapp_contact` al abrir WhatsApp y `button_location` por página; botones de WhatsApp en verde (`9ffcc5d`, `352bf19`, `eb4fed3`).
- «Fuente preferida en Google» como botón de contorno con ↗ al final de los posts (`35eb6da`, `e3295fc`).
- Reconstruido desde `git log` el 30-nov.

### 2026-11-25 — Paquete Júpiter de redes sociales y datos de contacto

- Cambios en `_config.yml`, `_includes/mapa.html` y `contacto.html` (`c6d546b`, mensaje «updates») y en el post de precios y el servicio de redes (`aa243f5`, `946a03b`). Los dos primeros commits no describen el cambio [confirmar qué se cambió].

### 2026-11-27 — Meta de «Qué es B2B» acortada a 144 caracteres y gemas al día

- Commits `22ae8a4` y `7d31ef8` (addressable 2.10.0, kramdown 2.6.1).

### 2026-11-28 — Caída de noviembre diagnosticada, sin cambios en el sitio

- Posición media 21,7 → 30,8 tras el core update del 10 al 24-nov y los cambios propios del 6 y 9-nov. Gaps TF-IDF en 7 páginas y 9 tarjetas en Trello.
- `_plans` vuelve a versionarse (`d49acad`). Plan: `planes/2026-11-28-caida-core-update-y-gaps-tfidf.md`. Nota de sesión: `archivo/2026-11-28-nota-sesion-caida-core-update.md`.

### 2026-11-30 — `_plans` pasa al formato único de la skill estado-proyecto

- Motivo: unificación de las carpetas de planes de todos los sitios (`C:\dev\sitios\_estrategia-agencia\planes\2026-11-30-formato-unico-plans.md`).
- `history/ESTADO_ACTUAL.md` se reparte: lo abierto pasa a `ESTADO-DEL-PROYECTO.md`, lo hecho a este historial y la tabla completa queda en `archivo/2026-11-28-estado-por-iniciativa.md`. Las 13 bitácoras de `history/log/` y los dos planes superados pasan a `archivo/`.
- `_plans/AGENTS.md` se borra (copia vieja de `.claude/CLAUDE.md`); el pendiente del service worker pasa a una línea del estado; CSV y keywords crudas a `datos/`.

### 2026-12-02 — Enlaces a la web de Sebastián Rincón (sebastianrincon.co)

- `authors.yml`: `website` y `website_label` para Sebastián; Julián recibe `website_label`. La caja de autor de `post.html` ya no tiene fijo «Mira la web del SEO Julián Franco»: usa el texto de cada autor.
- `/autor/sebastian-rincon/`: botón a su web y `sameAs` en el schema Person. Footer de `/contacto/`: crédito de pauta y redes junto al de juli.com.co.
- Mismo cambio en since-ecuador. Sin cambio de contenido, así que `last_modified_at` no se toca.

### 2026-12-02 — Decisión de México, demo de presencia internacional y regla de Edit

- Edit probada en Linux sin corromper archivos; la regla de `.claude/CLAUDE.md` queda solo para Windows.
- Demo aprobada de la sección «presencia internacional» (mapa con rutas que se dibujan con el scroll, tarjetas por país y selector; 0 JS), con referencias de 21st estudiadas a nivel de código.
- Decisión: México se crea primero con el diseño nuevo como tema compartido y después se migran Colombia y Ecuador. Primera pasada de keywords de México (Ubersuggest, 2484). Todo en `planes/2026-12-02-mexico-y-rediseno.md`.
