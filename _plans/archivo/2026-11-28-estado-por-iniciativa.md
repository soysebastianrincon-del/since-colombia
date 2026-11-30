> Estado: archivado el 2026-11-30. Lo abierto pasó a `ESTADO-DEL-PROYECTO.md` y lo hecho a `HISTORIAL.md`. Se conserva como inventario de qué URL y schema existen. Las rutas `log/` de este archivo son hoy `archivo/`.

# Estado Actual — Since Marketing Colombia (since-web)

> **Este archivo es la fuente única de verdad sobre qué está implementado y qué falta.**
> Antes de empezar a trabajar en SEO/contenido en este proyecto: lee este archivo completo.
> Antes de terminar una sesión de trabajo: actualiza el estado de lo que tocaste y agrega una entrada en `log/`.
> No dupliques este archivo en otro lugar — si hace falta más detalle de una sesión puntual, va en `log/`, no aquí.

Última actualización: 2026-11-07 (encabezados H1–H3 con keyword en 54 archivos — ver log/2026-11-07-encabezados-con-keyword.md). Anterior: 2026-09-28 (maquetación de la home, resumen, hero de posts, contrato y evento de WhatsApp — ver sección 5 y log/2026-09-28-maquetacion-home-y-hero-posts.md)

---

## 1. Schema.org / datos estructurados

Fuente del plan: `plans/plan-mejora-schema.md`

| Ítem | Estado | Notas |
|---|---|---|
| Fase 1 — Bugs críticos (AggregateRating falso, `@id` a revisemos.com, `priceValidUntil` vencido) | ✅ Resuelto | Confirmado por auditoría 2026-08-07: no queda ninguna referencia en el sitio real. |
| Fase 2 — Consolidar JSON-LD duplicado en una sola capa (`_includes/schema.html`) | ✅ Resuelto | Confirmado por auditoría 2026-08-07: no hay JSON-LD inline duplicado en `_servicios/` ni páginas de ciudad. |
| Fase 3 — `areaServed`/`contactPoint` multipaís (CO/EC/VE/PA) en Organization | ✅ Implementado 2026-08-07 | Ver `log/2026-08-07-schema-multipais-y-limpieza.md`. Panamá se agregó a `areaServed` pero sin `contactPoint` propio (no existe teléfono de Panamá en `_config.yml` ni en el sitio — pendiente si el negocio consigue uno). |
| Fase 3 — `BlogPosting.author` enlazado al `@id` del `Person` de la página de autor | ✅ Implementado 2026-08-07 | Antes era un string plano. Ahora usa `{"@id": ".../autor/<slug>/#person"}` para Sebastián Rincón y Julián Franco. Autores futuros que no estén en ese mapeo caen a un `Person` inline (fallback seguro). |
| Fase 4 — Schema `Service` por sector (salud, inmobiliaria, B2B...) | ✅ Implementado 2026-08-07 | `_includes/schema.html` ahora emite un bloque `Service` con `audience.audienceType` cuando `page.sector` está presente (rama `elsif` junto a la de `page.ciudad`). Las 10 páginas de sector nuevas ya usan este campo. |
| Fase 4 — Schema `Service`/`ProfessionalService` con `geo` por página de ciudad | ⬜ Pendiente | No evaluado en esta sesión, revisar `plan-mejora-schema.md` punto 9 cuando se retome. |

---

## 2. Limpieza de `plans/`

| Ítem | Estado | Notas |
|---|---|---|
| Borrar duplicados y basura (`03_ESTRATEGIA_SEO_OPTIMIZADA.md`, `10_PROMPT_OPTIMIZADO.md`, `Diseño sin título.png`, `temas/colombia_backup.csv`) | ✅ Hecho 2026-08-07 | |
| Archivo temporal huérfano `autor/julian-franco.html.tmp.9324.a4b9aca49eae` | ✅ Borrado 2026-08-07 | Residuo de una edición anterior, sin uso. |
| Docs 00–10 (brief, estrategia, home, casos, posts 1-6, roadmap) | ✅ Ejecutados y superados | Ya no representan trabajo pendiente. Se conservan como referencia histórica, no como To-Do. |

---

## 3. Plan de contenido por embudo (TOFU/MOFU/BOFU)

Fuente del plan: `plans/plan-contenido-embudo-cliente.md`

### BOFU — Páginas de sector (el hueco más grande, prioridad 1 del plan)

| Sector | Estado | URL | Fecha |
|---|---|---|---|
| Salud (clínicas, consultorios, estética) | ✅ Implementado y rediseñado 2026-08-07 (piloto de calidad de imágenes/CTAs) | `/marketing-digital-para-clinicas-y-consultorios/` | 2026-08-10 |
| Inmobiliarias | ✅ Rediseñado 2026-08-07 (igual que el piloto) | `/marketing-digital-para-inmobiliarias/` | 2026-08-17 |
| Restaurantes/gastronomía | ✅ Rediseñado 2026-08-07 (igual que el piloto) | `/marketing-digital-para-restaurantes/` | 2026-08-24 |
| Abogados / contadores / servicios profesionales | ✅ Rediseñado 2026-08-07 (igual que el piloto) | `/marketing-digital-para-abogados-y-contadores/` | 2026-08-31 |
| B2B / industrial | ✅ Rediseñado 2026-08-07 (igual que el piloto) | `/marketing-digital-para-empresas-b2b/` | 2026-09-07 |
| E-commerce / marcas de producto | ✅ Rediseñado 2026-08-07 (igual que el piloto) | `/marketing-digital-para-ecommerce/` | 2026-09-14 |
| Constructoras / arquitectura | ✅ Rediseñado 2026-08-07 (igual que el piloto) | `/marketing-digital-para-constructoras/` | 2026-09-21 |
| Educación (colegios/universidades) | ✅ Rediseñado 2026-08-07 (igual que el piloto) | `/marketing-digital-para-colegios-y-universidades/` | 2026-09-28 |
| Hoteles / turismo | ✅ Rediseñado 2026-08-07 (igual que el piloto) | `/marketing-digital-para-hoteles-y-turismo/` | 2026-10-05 |
| Concesionarios / vehículos | ✅ Rediseñado 2026-08-07 (igual que el piloto) | `/marketing-digital-para-concesionarios/` | 2026-10-12 |

Detalle completo (auditoría de canibalización, imágenes usadas, criterios editoriales) en `log/2026-08-07-landing-pages-sector-bofu.md`.

**Nota 2026-08-07 (sesión 3):** se encontró que varias imágenes reutilizadas en las 10 páginas de sector eran en realidad screenshots de anuncios de clientes reales (no genéricas) y que faltaban las 5 variantes responsive del hero (`-440/-768/-1024/-1440/-1920.avif`) que `_includes/header.html` requiere para mostrar la imagen — por eso el hero no se veía. El bug de variantes responsive ya se corrigió en las 10 páginas (60 archivos generados) y se reemplazó la peor imagen (hero de e-commerce era un screenshot de un cliente). Ver `log/2026-08-07-rediseno-clinicas-y-bug-hero.md`.

**Nota 2026-08-07 (sesión 6):** se aplicó a las otras 9 páginas el mismo rediseño hecho en clínicas (imágenes correctas en `team-img-card`/`image-container`/`figure`, 5 CTAs de WhatsApp por página, sin imágenes rotas en `.hover`/`.three_columns`). Las 10 páginas de sector ahora tienen exactamente la misma maquetación. Ver `log/2026-08-07-rediseno-9-paginas-restantes.md`.

Nota: `_posts/2026-07-27-marketing-digital-para-empresas-por-sector-colombia.md` sigue siendo el post agregador TOFU/informativo. Se le agregaron 6 enlaces internos hacia las landing pages nuevas (clínicas, inmobiliarias, restaurantes, abogados/contadores, constructoras, B2B) para diferenciar intención y dirigir tráfico BOFU hacia la landing correspondiente, sin canibalizar keyword.

### MOFU — Dudas profundas

| Bloque | Estado |
|---|---|
| Dudas de dinero (cuánto invertir, ROI, presupuesto mínimo) | 🟡 Parcial — hay posts de precio/costo, falta la serie completa del plan |
| "¿Lo hago yo, interno o agencia?" | ⬜ Pendiente |
| Tiempo y expectativas (cuánto tarda el marketing en dar resultados) | ⬜ Pendiente |
| Control y confianza ("cómo saber si tu agencia hace bien su trabajo") | ⬜ Pendiente |

### Pilares de autoridad

| Pilar | Estado |
|---|---|
| Guía de captación predecible (sin depender de referidos) | ⬜ Pendiente |
| Guía honesta de inversión (cuánto cuesta y rinde el marketing) | ⬜ Pendiente |
| Marketing por industria (hub de las 10 páginas de sector) | ⬜ Pendiente — las 10 páginas ya existen (ver arriba), falta crear el pilar que las une |

---

## 4. Auditoría técnica Ahrefs (2026-08-08)

Fuente: 34 reportes de Ahrefs Site Audit en `plans/issues/` (crawl 07-ago-2026). Detalle completo en `log/2026-08-08-remediacion-auditoria-ahrefs.md`.

| Ítem | Estado | Notas |
|---|---|---|
| Foto rota de Sebastián Rincón (`_data/authors.yml`, afectaba 28 posts) | ✅ Resuelto | Ruta corregida a un archivo que sí existe. |
| 2 enlaces internos rotos en post B2C (faltaba `/blog/`) | ✅ Resuelto | |
| Microdata `LocalBusiness` duplicada/inválida en `contacto.html` y `nosotros.html` | ✅ Resuelto | Ya estaba cubierto por JSON-LD en `_includes/schema.html`, se eliminó el bloque redundante. |
| Canonical roto de `/contacto/` (`page.canonical: /contacto` sin slash/dominio) | ✅ Resuelto | Confirmado roto en producción vía curl antes del fix. Corregido a URL absoluta con slash, igual que el patrón de las páginas de ciudad. Pendiente confirmar en producción tras el próximo deploy. |
| Title tag >60 chars por sufijo `\| Since Marketing` sin guard de longitud | ✅ Resuelto | `_includes/head.html`: guard agregado, no concatena el sufijo si el título ya supera 41 chars. |
| Open Graph sin imagen en páginas de autor | ✅ Resuelto | Se agregó solo `jpg:` (no `hero:`, para no disparar el bug de variantes responsive en `_includes/header.html`). |
| 4 páginas de ciudad con URL vieja (`/publicidad-digital-*/`) pese a contenido ya rebrandeado | ✅ Migrado | Medellín, Bucaramanga, Cali, Manizales → `/marketing-digital-*/` con redirect 301 y ~21 archivos de enlaces internos actualizados. Tunja/Zipaquirá/Villavicencio quedaron fuera (su contenido no fue rebrandeado). |
| `marketing-digital-barranquilla.html` con hero roto (solo existía el archivo base, sin las 5 variantes responsive) | ✅ Resuelto | Mismo bug que ya se había corregido en las 10 páginas de sector (ver log 07-ago) — variantes generadas con Pillow. |
| 2 imágenes hero >1MB (Bogotá, Manizales) | ✅ Resuelto | Recomprimidas con Pillow (quality=60), -80% de peso sin cambiar dimensiones. |
| 24 títulos de blog >60 chars | ✅ Resuelto | Acortados a 45-59 chars preservando la keyword principal. Solo se tocó `title:`, no `h1:`. |
| Caída de contenido/enlaces en ~20 posts (correlacionaba con caída de tráfico) | 🟢 Revisado, sin acción | Confirmado por el usuario como rediseño intencional. Los 2 posts con caída de tráfico medible ya tienen enlaces internos contextuales relevantes. |
| `/autor/julian-franco/` con pocos inlinks | 🟢 Revisado, sin acción | Solo 1 de ~30 posts tiene `author: "Julián Franco"` — coherente con su rol, no es un bug. |
| `/autor/julian-franco/` referenciada en 2 sitemaps | ⬜ Sin resolver | No se pudo confirmar la causa desde el código fuente solo. Requiere revisar logs de build de producción (posible plugin de GitHub Pages corriendo en paralelo a la plantilla `sitemap.xml` custom del repo). |

---

## 5. Caída orgánica de la home (2026-09-26)

Fuente: Search Console (Composio, cuenta "seo"). Detalle en `log/2026-09-26-caida-home-canibalizacion.md`.

| Ítem | Estado | Notas |
|---|---|---|
| Canibalización de "agencia de marketing (digital)" entre 8 URLs | ✅ Mitigado | Enlaces contextuales a `/` desde 8 posts, `/servicios/` y 10 ciudades; title de `/servicios/` sin "Bogotá". Medir en GSC en 4-6 semanas. |
| Home sin FAQ, sin precios, H2 con relleno de marca | ✅ Hecho | FAQ + FAQPage, sección de precios, enlaces a casos completos. |
| Schema Organization | ✅ Hecho | `LocalBusiness` → `ProfessionalService`. |
| Ciudades migradas perdieron visibilidad (meta refresh con 200) | 🟡 Parcial 2026-10-07 | El DNS pasó a Cloudflare (Cloudflare Pages `since-web.pages.dev` detrás del proxy). Prueba del 7-oct: 0 de 81 reglas dan 301. `_redirects` ya usa `301` (sintaxis de Pages). Falta activar la Bulk Redirect Rule con la lista en el panel de Cloudflare. Ver log/2026-10-07-cierre-pendientes-informe-seo.md. |
| GA4 subreporta desde 29-may (Consent Mode) | ✅ Corregido (commit 0e750ab, 26-sep) | Verificado 2026-10-07: desde el 28-sep GA4 orgánico vuelve a superar a GSC. `whatsapp_contact` marcado como evento clave en el .com el 7-oct, pero también `page_view` (hay que desmarcarlo). Ecuador sin eventos clave propios. |
| Hubs `/ciudades/` y `/sectores/` | ✅ Hecho | Pereira ya no es huérfana. |
| Duplicado Guayaquil con since-ecuador | ✅ Canonical cruzado | |
| Hosting | ✅ Cloudflare 2026-10-07 | Hosting y redirecciones solo por Cloudflare (Pages `since-web` + Bulk Redirects). Netlify eliminado del repo: `netlify.toml` borrado; comentarios de `_redirects` y `_config.yml` reescritos. GitHub Pages sigue sirviendo hasta que termine la propagación del DNS. |
| Google Business Profile | 🟡 Existe en Bogotá (verificado 2026-10-07) | "Since \| Agencia de marketing digital", Cra. 59 #152-52 piso 4; 5,0 con 2 reseñas. Teléfono de la ficha (301 329 1994) distinto al del sitio (316 052 0942). Sin fichas en EC, VE, PA, MX. |
| Enlaces externos (DA 11 vs 17-31) | ⬜ Pendiente (fuera del repo) | Lista de directorios/medios en el log. |
| Maquetación de la home (cifras, precios, intro de servicios) | ✅ Hecho 2026-09-28 | log/2026-09-28-maquetacion-home-y-hero-posts.md |
| Resumen solo en contenido informativo | ✅ Hecho 2026-09-28 | Quitado de home, ciudades y servicios (17 páginas). |
| Hero de posts sin excerpt duplicado | ✅ Hecho 2026-09-28 | |
| Contrato sin permanencia | ✅ Hecho 2026-09-28 | Notas de redes y campañas. |
| Evento `whatsapp_contact` desde lead-whatsapp.js | ✅ Hecho | Marcado como evento clave en el .com el 2026-10-07. Falta Ecuador. |
| Destinos de redirección con noindex | ✅ Hecho 2026-10-07 | `/blog/manejo-profesional-redes-sociales/` y `/blog/manejo-redes-sociales-empresas-colombia-guia/` → `/servicios/administracion-redes-sociales/`; `/blog/categoria/optimizacion-resultados/` → `/blog/`. CSV, `_redirects` y `redirect_from`. Falta volver a subir el CSV a Cloudflare. |
| Expansión EE. UU. hispano | 🟡 Houston creada 2026-10-07 | `/agencia-marketing-digital-houston/` (keyword "agencia de marketing digital en Houston", 210/mes). Miami en espera (riesgo de páginas puerta). Falta enlazarla desde el refuerzo de Caracas. |
| Venezuela | ⬜ Pendiente | Reforzar `/blog/agencia-de-marketing-digital-caracas/` (sin URL nueva). |
| Espacio negativo uniforme (escala `--space-*` + `.wrapper`/`.section`/`.flow`) | ✅ Hecho 2026-10-08 | Sección ↔ sección: 192 px en escritorio y 112 px en móvil. Pendiente: pasar a tokens los paddings internos de componentes. log/2026-10-08-espaciado-uniforme.md |
| Encabezados H1–H3 con keyword distinta por URL | ✅ Hecho 2026-11-07 | 291 encabezados en 54 archivos; sin "marketing médico" ni "consultor SEO" en encabezados. log/2026-11-07-encabezados-con-keyword.md |
| Caída de noviembre: posición 21,7 → 30,8 (core update del 10 al 24-nov + cambios propios del 6 y 9-nov) | 🟡 Diagnosticado 2026-11-28, sin cambios en el sitio | No tocar páginas existentes hasta medir el 3-dic con base 26-oct a 1-nov y 2 a 8-nov. Si no hay recuperación: devolver los H2 del servicio SEO (posición 11 → 50) y «Significado» al title de «Qué es B2B». `_plans/2026-11-28-caida-core-update-y-gaps-tfidf.md` y log/2026-11-28-caida-core-update-y-gaps-tfidf.md |
| Gaps TF-IDF frente al top 10 (7 páginas) y bloques de páginas en inglés, portugués, alemán y francés | ⬜ Pendiente (después del 3-dic) | Since tiene más texto que el top y repite más la keyword («bogota» 20,4 contra 3,9). Faltan: SEO local y enlaces en SEO; redes y experiencia en Bogotá; plazo por plan, propiedad del dominio y costo del primer año en diseño web. Un tipo de cambio por página. 9 tarjetas en Trello (tablero Juli, etiqueta Since Colombia). |

---

## 6. Cómo usar este archivo

1. **Al empezar una sesión nueva de trabajo en SEO/contenido:** lee este archivo primero. No repitas algo que ya está en ✅.
2. **Al planear algo nuevo:** revisa la sección relevante antes de generarlo, para no canibalizar keywords/URLs con algo que ya existe (posts, páginas de servicio, páginas de ciudad).
3. **Al terminar de implementar algo:** actualiza la fila correspondiente (⬜ → 🟡 o ✅), agrega la fecha, y crea una entrada nueva en `log/YYYY-MM-DD-descripcion.md` con el detalle de lo que se hizo.
4. **Si un plan completo de `plans/*.md` queda 100% ejecutado**, anótalo aquí y considera archivarlo (no borrarlo sin confirmar con el usuario).
