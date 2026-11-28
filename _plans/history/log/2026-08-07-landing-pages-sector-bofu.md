# 2026-08-07 (sesión 2) — 10 landing pages BOFU de sector + schema Service

## Contexto
Continuación de la sesión anterior (`2026-08-07-schema-multipais-y-limpieza.md`). El usuario pidió implementar el bloque de mayor prioridad de `plans/plan-contenido-embudo-cliente.md` (sección 5.1): 10 landing pages BOFU por sector/industria. Instrucción explícita: primero auditar canibalización de keywords/URLs/intención, y solo implementar si no había conflicto.

## Auditoría de canibalización (hecha antes de escribir nada)
Se encontró que `_posts/2026-07-27-marketing-digital-para-empresas-por-sector-colombia.md` (post TOFU/informativo) ya tiene H2 dedicados a 6 de los 10 sectores (clínicas, inmobiliarias, restaurantes, abogados, constructoras, B2B). Riesgo real de canibalización si las landings nuevas usaban el mismo título/H1. Mitigación aplicada:
- Las landing pages usan título/H1/description explícitamente **comerciales** ("Agencia de Marketing Digital para..."), distintos al H2 informativo del post.
- El FAQ de cada landing es de **decisión/objeción** (precio, tiempo, diferenciador, proceso), no comparativo entre sectores como el FAQ del post.
- Se agregaron **6 enlaces internos** desde el post hacia las landings correspondientes (antes el post no enlazaba a ninguna landing de sector, solo a `/servicios/` genérico), para dirigir el tráfico BOFU sin duplicar intención.
- Abogados/contadores y constructoras/arquitectura se ampliaron explícitamente para cubrir sub-segmentos que el post NO cubre (contadores, arquitectura), como diferenciador adicional.
- E-commerce, colegios/universidades, hoteles/turismo y concesionarios tenían riesgo bajo o nulo (sin contenido previo dedicado).

## Qué se implementó

**10 páginas nuevas** (layout `general`, mismo patrón que `publicidad-digital-[ciudad].html`, permalink manual en raíz, sin pertenecer a la colección `_posts` — son páginas comerciales, no artículos de blog):

1. `marketing-digital-para-clinicas-y-consultorios.html` — fecha 2026-08-10
2. `marketing-digital-para-inmobiliarias.html` — fecha 2026-08-17
3. `marketing-digital-para-restaurantes.html` — fecha 2026-08-24
4. `marketing-digital-para-abogados-y-contadores.html` — fecha 2026-08-31
5. `marketing-digital-para-empresas-b2b.html` — fecha 2026-09-07
6. `marketing-digital-para-ecommerce.html` — fecha 2026-09-14
7. `marketing-digital-para-constructoras.html` — fecha 2026-09-21
8. `marketing-digital-para-colegios-y-universidades.html` — fecha 2026-09-28
9. `marketing-digital-para-hoteles-y-turismo.html` — fecha 2026-10-05
10. `marketing-digital-para-concesionarios.html` — fecha 2026-10-12

Fechas escalonadas semanalmente (lunes), continuando desde el último post real del blog (2026-07-27), siguiendo el ritmo de publicación semanal que el sitio ha llevado desde julio 2026. Nota: como estas páginas no son `_posts`, el campo `date`/`last_modified_at` del front matter alimenta el `lastmod` del sitemap, pero **no publica ni oculta la página automáticamente** — Jekyll construye el HTML igual sea cual sea la fecha. Si se quiere un rollout escalonado real (que no todas aparezcan indexadas el mismo día), hay que espaciar los `git push`/deploys en el tiempo, no solo la fecha del front matter.

**Imágenes:** se duplicaron 30 imágenes (3 por sector: hero + 2 de contenido) desde el pool de imágenes genéricas ya existente (`equipo-*.avif`, `resultados-*.avif`, series de servicios, etc. — ninguna imagen específica de un cliente real como Haskell u Holographic). Los originales quedaron intactos; las copias tienen nombre SEO (`marketing-digital-para-<sector>-hero/equipo/resultados.avif`) y alt-text único por página. Nota dejada para el usuario: el pool de imágenes verdaderamente "neutras" es limitado (~15-20), así que hay cierta repetición de la imagen fuente original entre páginas — si se quiere que cada sector se vea visualmente distinto de verdad, conviene generar imágenes nuevas más adelante (hay una skill de generación de imágenes SEO disponible para eso).

**Schema.org (`_includes/schema.html`):** se agregó una rama `{% elsif page.sector %}` (junto a la ya existente `{% if page.ciudad %}`) que emite un bloque `Service` con `serviceType`, `audience.audienceType` y `provider` enlazado a la Organization — esto resuelve la Fase 4 de `plan-mejora-schema.md` para páginas de sector (la de páginas de ciudad con `geo` sigue pendiente).

**Enlazado:** cada landing enlaza a mínimo 3 servicios reales (`/servicios/...`), a 2 sectores relacionados, y al post guía. El post guía ahora enlaza a las 6 landings que se solapaban con su contenido.

**Verificación:** las 10 páginas se revisaron por bytes NUL (ninguna corrupción, todas creadas con el tool Write, no Edit) y se confirmó que las 30 imágenes referenciadas existen físicamente en `img/`. No se pudo correr `jekyll build` real (sin gems de Ruby disponibles en este entorno/sin acceso a rubygems.org) — pendiente correrlo en CI o localmente antes del próximo deploy para confirmar que todo renderiza sin errores de Liquid.

## Pendiente después de esta sesión
- Correr `bundle exec jekyll build` real antes de deploy (no se pudo en este entorno).
- El pilar de autoridad "Marketing por industria" que debería unir estas 10 páginas (sección 7 del plan de embudo) todavía no existe.
- MOFU de dudas profundas (dinero, agencia vs. interno, control/confianza) sigue pendiente.
- Si se quiere diferenciación visual real entre sectores, valorar generar imágenes nuevas en vez de reutilizar el pool genérico limitado.
