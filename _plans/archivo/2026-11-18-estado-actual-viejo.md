# Estado Actual — Since Marketing Colombia (since-web)

> **Este archivo es la fuente única de verdad sobre qué está implementado y qué falta.**
> Antes de empezar a trabajar en SEO/contenido en este proyecto: lee este archivo completo.
> Antes de terminar una sesión de trabajo: actualiza el estado de lo que tocaste y agrega una entrada en `log/`.
> No dupliques este archivo en otro lugar — si hace falta más detalle de una sesión puntual, va en `log/`, no aquí.

Última actualización: 2026-11-18 (post «Qué es B2B»: snippet y enlace a /servicios/ completados — ver `log/2026-11-18-que-es-b2b-snippet-servicios.md`)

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
| Fase 4 — Schema `Service`/`ProfessionalService` con `geo` por página de ciudad | ✅ Implementado | Confirmado 2026-09-22 leyendo `_includes/schema.html`: bloque `elsif page.ciudad` ya emite `ProfessionalService` con `GeoCoordinates` reales (lat/lng por ciudad) para las 9 ciudades definidas. El historial estaba desactualizado, no el sitio. Ver auditoría de freshness, sección 4. |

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

| Bloque | Estado | Notas |
|---|---|---|
| Dudas de dinero (cuánto invertir, ROI, presupuesto mínimo) | ✅ Implementado 2026-09-22 | Serie de costo ya existía; se sumó `cuanto-cuesta-y-rinde-marketing-digital.md` (ROI, ROAS, costo por lead) — existía en el repo pero sin ningún enlace entrante, se corrigió en la auditoría de freshness (ver log 2026-09-22). |
| "¿Lo hago yo, interno o agencia?" | ✅ Implementado 2026-09-22 | `agencia-vs-equipo-interno-marketing.md` ya existía en el repo (fecha 2026-09-03) pero sin ningún enlace entrante editorial — corregido en la auditoría de freshness. |
| Tiempo y expectativas (cuánto tarda el marketing en dar resultados) | ✅ Implementado | `cuanto-tarda-marketing-digital-resultados.md` ya existía y ya tenía enlaces entrantes. |
| Control y confianza ("cómo saber si tu agencia hace bien su trabajo") | ✅ Implementado 2026-09-22 | `como-saber-si-agencia-marketing-funciona.md` ya existía en el repo (fecha 2026-09-03) pero sin ningún enlace entrante editorial — corregido en la auditoría de freshness. |

### Pilares de autoridad

| Pilar | Estado | Notas |
|---|---|---|
| Guía de captación predecible (sin depender de referidos) | ✅ Implementado 2026-09-22 | `guia-conseguir-clientes-predecible.md` ya existía en el repo (fecha 2026-09-03) pero sin ningún enlace entrante editorial — corregido en la auditoría de freshness. |
| Guía honesta de inversión (cuánto cuesta y rinde el marketing) | ✅ Implementado 2026-09-22 | Mismo post que la fila de "Dudas de dinero" arriba (`cuanto-cuesta-y-rinde-marketing-digital.md`). |
| Marketing por industria (hub de las 10 páginas de sector) | ✅ Implementado 2026-09-22 | En vez de crear una página nueva (riesgo de canibalizar la keyword "marketing digital por sector"), se amplió el post agregador TOFU ya existente (`_posts/2026-07-27-marketing-digital-para-empresas-por-sector-colombia.md`), que ya enlazaba 6 de las 10 landings, agregando las 4 secciones faltantes (e-commerce, colegios/universidades, hoteles/turismo, concesionarios) con el mismo formato. Ahora enlaza las 10 landings de sector. Ver `log/2026-09-22-auditoria-freshness-fase-1.md`. |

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
| 4 páginas de ciudad con URL vieja (`/publicidad-digital-*/`) pese a contenido ya rebrandeado | ✅ Migrado (⚠️ los 301 de `_redirects` nunca funcionaron en GitHub Pages; corregido 2026-09-17 con `jekyll-redirect-from`, ver sección 6) | Medellín, Bucaramanga, Cali, Manizales → `/marketing-digital-*/` con redirect 301 y ~21 archivos de enlaces internos actualizados. Tunja/Zipaquirá/Villavicencio quedaron fuera (su contenido no fue rebrandeado). |
| `marketing-digital-barranquilla.html` con hero roto (solo existía el archivo base, sin las 5 variantes responsive) | ✅ Resuelto | Mismo bug que ya se había corregido en las 10 páginas de sector (ver log 07-ago) — variantes generadas con Pillow. |
| 2 imágenes hero >1MB (Bogotá, Manizales) | ✅ Resuelto | Recomprimidas con Pillow (quality=60), -80% de peso sin cambiar dimensiones. |
| 24 títulos de blog >60 chars | ✅ Resuelto | Acortados a 45-59 chars preservando la keyword principal. Solo se tocó `title:`, no `h1:`. |
| Caída de contenido/enlaces en ~20 posts (correlacionaba con caída de tráfico) | 🟢 Revisado, sin acción | Confirmado por el usuario como rediseño intencional. Los 2 posts con caída de tráfico medible ya tienen enlaces internos contextuales relevantes. |
| `/autor/julian-franco/` con pocos inlinks | 🟢 Revisado, sin acción | Solo 1 de ~30 posts tiene `author: "Julián Franco"` — coherente con su rol, no es un bug. |
| `/autor/julian-franco/` referenciada en 2 sitemaps | 🟢 Revisado 2026-09-17, sin duplicado | Producción solo tiene `/sitemap.xml` (urlset, aparece 1 vez); `/sitemap_index.xml` da 404. Falta revisar qué sitemaps hay enviados en Search Console. |

---

## 6. Plan SEO técnico — auditoría Lighthouse (Sofi, 2026-09)

**Resumen de referencia (leer antes de repetir cualquier trabajo técnico):** `_plans/history/informe-plan-seo-tecnico-since-2026-09-17.md`. El plan original (`_plans/sofi/`) se eliminó al completarse; los pendientes post-deploy están en la sección 10 del informe y el detalle por fase en `log/2026-09-17-fase-*.md`.

| Fase | Estado | Notas |
|---|---|---|
| 1 — Rastreo, redirecciones y enlaces | ✅ Implementada y verificada en local 2026-09-17 (falta verificar producción tras deploy) | `jekyll-redirect-from` (39 orígenes), `<body>` inválido corregido, `link-text` del cookie banner (causa del SEO 92), 3 enlaces a audiovisual quitados, cadena de redirect aplanada. Ver `log/2026-09-17-fase-1-seo-tecnico.md`. |
| 2 — CLS / estabilidad visual | ✅ Implementada y verificada en local 2026-09-17 (falta re-medir PSI tras deploy) | CSS del primer pantallazo movido a línea (header, buttons, tipografía base, utilidades, flotantes) + fallback de Roboto con métricas. 0 elementos movidos en 13 URLs probadas. Campo CrUX ya era CLS 0. Ver `log/2026-09-17-fase-2-cls.md`. |
| 3 — LCP / TBT / carga | ✅ Implementada y verificada 2026-09-17 (falta PSI de producción tras deploy) | Heros de posts sin variantes (300–808 KB) eran la causa del LCP del blog: 180 variantes nuevas + srcset/fetchpriority; 99 imágenes recomprimidas (22,5→4,8 MB); lordicon diferido; astronauts.js solo home; parallax passive+rAF; sin preconnect a Kommo. Lighthouse A/B: Panamá LCP 5,9→2,0 s, Cali 2,7→2,0 s. Ver `log/2026-09-17-fase-3-lcp-tbt.md`. |
| 4 — Accesibilidad, validación y cierre | 🟡 4.1–4.3 implementadas y verificadas en local 2026-09-17 · 4.4 pendiente tras deploy | axe-core (reglas de Lighthouse): 0 fallos en las 13 URLs < 100 y 17 URLs más. Contraste (token `--color-primary-dark`, CTA WhatsApp, equipo, badge, tabla de cookies), orden de encabezados con utilidades `.h3`/`.h4` (sin cambio visual), `<main>` único en `default.html` (22 `<main>` internos → `<section>`), iframe con `title`, enlace vacío fuera, "Volver arriba". vnu: 0 errores HTML en 86 páginas (salvo 1 `itemprop` → plan schema); corregidos `sizes` sin `w`, `<style>` del cookie banner en `<body>`, `<p>` anidado en posts, href con `{{ }}` literales en 404, `<li>` en `<div>` en gracias. CLS 0. Falta: CSV "después" de las 82 URLs en producción + comparativa (línea base ya calculada en el log) y Search Console a 28 días. Ver `log/2026-09-17-fase-4-accesibilidad-validacion.md`. |

Pendientes fuera de alcance (decisión del equipo, no tocar): destino de redirect con `noindex` (`/blog/como-funciona-manejo-redes-sociales-empresas-colombia/`); `_site/` versionado en git pese a `.gitignore`. Revisar sitemaps enviados en Search Console. Commit: lo hace Sofi al terminar las 4 fases.

---

## 7. Landings internacionales (fuera de Colombia)

| Página | Estado | URL | Notas |
|---|---|---|---|
| Houston (negocios hispanos, EE. UU.) | ✅ Publicada 2026-10-07 (commit `6409638`, Julián) y revisada 2026-10-07 (Sofi/Claude). ⬜ Pendiente: deploy de la revisión + solicitar indexación en GSC | `/agencia-marketing-digital-houston/` | `ciudad: "Houston"` + `geo_region: "US-TX"`. Schema `Service` (areaServed Houston, Estados Unidos) + `FAQPage` (4). Listada en `/ciudades/` en la sección "fuera de Colombia" (las páginas con `geo_region` se separan de las de Colombia). Enlace contextual desde `/blog/agencia-de-marketing-digital-caracas/` (2026-10-07), que se reforzó con datos de GSC — ver `log/2026-10-07-caracas-refuerzo-enlace-houston.md`. |

**Regla:** una landing de ciudad fuera de Colombia debe llevar `geo_region` en el front matter; así `/ciudades/` la saca del grid de Colombia y la muestra en la sección internacional, y `head.html` emite el `geo.region` correcto.

## 8. Analítica GA4 — eventos clave

| Ítem | Estado | Notas |
|---|---|---|
| .com (497036253): quitar `page_view` como evento clave | 🔴 Pendiente (manual en GA4) | Sin acceso a Analytics desde la cuenta de trabajo. Lo debe hacer quien administre GA4. Ver `log/2026-10-07-ga4-eventos-clave.md`. |
| Ecuador (525233801): marcar `whatsapp_contact` como evento clave | 🔴 Pendiente (manual en GA4) | Mismo motivo. En el .com el evento ya sale bien: 8/8 enlaces de la home envían un solo `whatsapp_contact` (verificado 2026-10-07). El sitio de Ecuador no está en este repo. |

---

## 9. Ficha de Google (Perfil de Empresa)

| Ítem | Estado | Notas |
|---|---|---|
| Teléfono de la ficha = sitio (316 052 0942) | 🔴 Pendiente (manual en Perfil de Empresa) | La ficha muestra 301 329 1994, el enlace de citas va a 321 417 3420 y la portada muestra 301 329 1994. Sin acceso de administrador desde la cuenta de trabajo. |
| Horario ficha vs. sitio | 🟡 Por confirmar | Ficha L–V 8:30–18:00 (martes 18:30) + sábado 8:30–12:00; sitio/schema L–V 9:00–18:00. Confirmar el real antes de tocar nada. |
| Enlace para pedir reseñas | ✅ Implementado 2026-10-07 | Footer de todo el sitio + enlace directo para enviar a clientes. Ver `log/2026-10-07-ficha-google.md`. |

---

## 10. Dominio

| Ítem | Estado | Notas |
|---|---|---|
| Renovar agenciasincemarketing.com antes del 2026-11-18 | 🔴 Pendiente (manual en el registrador) | Vence 2026-11-18 21:23 UTC (16:23 Colombia). Registrador: Hello Internet Corp. Recomendado: renovar 2+ años y activar renovación automática. Ver `log/2026-10-07-dominio-renovacion.md`. |

---

## 11. Optimización on-page de posts con datos de GSC

| Ítem | Estado | Notas |
|---|---|---|
| `/blog/que-es-b2b-significado-ejemplos-colombia/` — title/meta que responden «qué es B2B» + enlace en el texto a `/servicios/` | ✅ Completado 2026-11-18 | Se hizo casi todo el 2026-11-09 (commit `0be4277`), pero la meta description tenía 158 caracteres y `head.html` la cortaba a 155 («…del ...»). El 2026-11-18 se acortó a 144. Medir en GSC desde el 2026-11-09, no antes. Ver `log/2026-11-18-que-es-b2b-snippet-servicios.md`. |

---

## 5. Cómo usar este archivo

1. **Al empezar una sesión nueva de trabajo en SEO/contenido:** lee este archivo primero. No repitas algo que ya está en ✅.
2. **Al planear algo nuevo:** revisa la sección relevante antes de generarlo, para no canibalizar keywords/URLs con algo que ya existe (posts, páginas de servicio, páginas de ciudad).
3. **Al terminar de implementar algo:** actualiza la fila correspondiente (⬜ → 🟡 o ✅), agrega la fecha, y crea una entrada nueva en `log/YYYY-MM-DD-descripcion.md` con el detalle de lo que se hizo.
4. **Si un plan completo de `plans/*.md` queda 100% ejecutado**, anótalo aquí y considera archivarlo (no borrarlo sin confirmar con el usuario).

### Redirecciones en Cloudflare: variantes con y sin barra (2026-10-07)
✅ `_redirects` pasa de 43 a 83 reglas: cada origen va con y sin `/` final (corrige `/landing-leadsy` → 200 y `/privacidad/` → 308+301). `/QUICK_START` ahora va a `/` en vez de `/404.html`. Creado `_plans/cloudflare-bulk-redirects.csv` (83 filas, no existía en el repo). ✅ Verificado en producción 2026-10-07 tras el deploy (commit 5148408): las 83 en un solo salto, destino correcto y 200. Bulk Redirects queda opcional (sin acceso al panel). Ver `log/2026-10-07-redirects-barra-final.md`.

