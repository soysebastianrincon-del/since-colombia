# Estado Actual — Since Marketing Colombia (since-web)

> **Este archivo es la fuente única de verdad sobre qué está implementado y qué falta.**
> Antes de empezar a trabajar en SEO/contenido en este proyecto: lee este archivo completo.
> Antes de terminar una sesión de trabajo: actualiza el estado de lo que tocaste y agrega una entrada en `log/`.
> No dupliques este archivo en otro lugar — si hace falta más detalle de una sesión puntual, va en `log/`, no aquí.

Última actualización: 2026-08-07 (sesión 5 — normalización CRLF→LF de 115 archivos con ruido preexistente, repo verificado listo para push: `git diff HEAD --shortstat` = 12 files changed (5 borrados + 7 con ediciones reales), ver log/2026-08-07-normalizacion-crlf-y-revision-final.md)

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

## 4. Cómo usar este archivo

1. **Al empezar una sesión nueva de trabajo en SEO/contenido:** lee este archivo primero. No repitas algo que ya está en ✅.
2. **Al planear algo nuevo:** revisa la sección relevante antes de generarlo, para no canibalizar keywords/URLs con algo que ya existe (posts, páginas de servicio, páginas de ciudad).
3. **Al terminar de implementar algo:** actualiza la fila correspondiente (⬜ → 🟡 o ✅), agrega la fecha, y crea una entrada nueva en `log/YYYY-MM-DD-descripcion.md` con el detalle de lo que se hizo.
4. **Si un plan completo de `plans/*.md` queda 100% ejecutado**, anótalo aquí y considera archivarlo (no borrarlo sin confirmar con el usuario).
