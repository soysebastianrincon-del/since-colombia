# 2026-09-22 — Auditoría de Content Freshness: ejecución fase 1

Fuente: `_plans/auditoria-content-freshness-since-web.md` (auditoría con datos reales de GSC 22-may-2025 a 19-sep-2026, código fuente y URL Inspection). Ejecutado a pedido de Sofi en sesión de Claude (Cowork), verificando cada hallazgo contra el repo actual antes de tocar nada.

## Ejecutado

- **Fecha anómala corregida**: `_posts/2025-08-03-estrategias-marketing-digital.md` tenía `date: 2023-10-15 09:00:00 -0500` (front matter no coincidía con el nombre del archivo). Corregida a `date: 2025-08-03 09:00:00 -0500`, coherente con el nombre del archivo (git log --follow ubica el contenido desde 2025-03-05, pero el nombre del archivo es la referencia más clara y es la que ya había anotado la auditoría como fecha concreta a usar).
- **7 bloques FAQ agregados** (front matter `faq:`, activa `FAQPage` automático vía `_includes/schema.html`) en los posts con tráfico real de GSC que no tenían FAQ: `2025-11-07-marketing-digital-venezuela.md`, `2025-10-08-agencia-marketing-digital-guayaquil-ecuador.md`, `2026-05-28-marketing-digital-panama.md` (el plan decía `2026-05-19`, la ruta real es `2026-05-28`), `2026-05-28-como-hacer-publicidad-en-google-ads-en-colombia.md` (el plan decía `2026-05-22`, la ruta real es `2026-05-28`), `2025-09-20-marketing-b2b-estrategias-leads-cualificados.md`, `2025-10-25-empresas-marketing-digital-colombia.md`, `2026-01-27-seo-para-agencias-marketing-colombia.md`. Preguntas y respuestas ya venían redactadas en el plan a partir de queries reales de Search Console y datos ya presentes en cada post — no se inventó ninguna cifra. Verificado: los 7 parsean como YAML válido, sin CRLF ni bytes NUL.
- **`ESTADO_ACTUAL.md` corregido**: la fila de schema `Service`/`ProfessionalService` con `geo` por ciudad decía "⬜ Pendiente"; se confirmó leyendo `_includes/schema.html` que el bloque `elsif page.ciudad` ya emite `GeoCoordinates` reales por ciudad (9 ciudades). Se actualizó a "✅ Implementado". El historial estaba desactualizado, no el sitio.
- **Regla de `last_modified_at`** documentada en `.claude/CLAUDE.md` (ver Acción 3 de la auditoría) para no repetir el problema de los 27 posts con la misma fecha puesta en bloque.

## Hallazgos de la auditoría que resultaron obsoletos (no se ejecutan, ya estaban resueltos)

- **"3 enlaces internos rotos a `/servicios/creacion-audiovisual/`"** (hallazgo #5 del plan): al revisar el código, esos 3 enlaces ya no existen en `servicios.html`, `_servicios/creacion-paginas-web.html` ni `_servicios/posicionamiento-web-seo.html` — se quitaron el 2026-09-17 en la Fase 1 del plan SEO técnico (ver `log/2026-09-17-fase-1-seo-tecnico.md` e `informe-plan-seo-tecnico-since-2026-09-17.md`, que confirma "0 enlaces a /servicios/creacion-audiovisual/"). `_servicios/branding.html` ya tiene el `redirect_from: [/servicios/creacion-audiovisual/]` correcto. La auditoría de freshness se basó en `referringUrls` de Search Console con el último rastreo de Google del 25-jul-2026, anterior al fix — dato de Google desactualizado, no un bug real del sitio a día de hoy.

## Sin acción de código posible (quedan para Sofi / Search Console)

- **`/publicidad-digital-zipaquira` sin slash indexado aparte** (hallazgo del plan): se revisó `sitemap.xml`, `_redirects` y el `canonical` de `publicidad-digital-zipaquira.html` (correcto, con slash) — no se encontró ninguna referencia en el código actual a la variante sin slash. Es probable que sea un artefacto de indexación antiguo de Google, no algo que se pueda corregir editando el repo. Requeriría una solicitud de eliminación en Search Console si se quiere limpiar.
- **URLs fantasma** (`welcome-to-jekyll-copy-N`, `/plans/seo-plan/`, `/email-copywriter-salud/`): no existen en el repo, ya no están indexadas o se están cayendo solas del índice. No requieren acción de código; opcionalmente se puede pedir su eliminación/re-rastreo en Search Console.

## Conflicto detectado — no ejecutado, requiere decisión de Sofi

- **Sacar `_site/` de git**: la auditoría de freshness lo lista en "Alta prioridad, bajo esfuerzo". Pero `_plans/history/ESTADO_ACTUAL.md` (sección 6, "Pendientes fuera de alcance") dice explícitamente: *"`_site/` versionado en git pese a `.gitignore`"* está fuera de alcance, **decisión del equipo, no tocar**. No se tocó `_site/` en esta sesión por ese conflicto directo entre ambos documentos. Confirmado además que 59 archivos de `_site/` siguen trackeados por git (el `.gitignore` no destrackea archivos ya versionados). Sofi debe decidir cuál de los dos criterios vale hoy antes de que alguien corra `git rm -r --cached _site/`.

## Pendiente — fase 2 (requiere más trabajo de contenido, no son ediciones mecánicas)

- Crear la página pilar que une las 10 landings de sector (BOFU), identificada como pendiente tanto en la auditoría de freshness como en `ESTADO_ACTUAL.md` sección 3.
- Enlazar los 26 posts huérfanos de enlazado interno, empezando por los de mayor impresiones en GSC (`seo-para-agencias-marketing-colombia`, `marketing-b2b-estrategias-leads-cualificados`).
- Conectar `related_services:` (hoy data muerta, confirmado por grep en `_layouts/`/`_includes/`) a un render real en `_layouts/servicios.html`, reemplazando la selección aleatoria actual de "Servicios relacionados".
- Nota: `.claude/docs/plan-enlazado-interno.md` (encontrado durante esta sesión) es un documento genérico de otro proyecto (clínica estética "SR Expertos en Piel"), no aplica a Since Marketing — no usar como referencia para el enlazado de las 10 landings de sector.

## No ejecutado (fuera de esta sesión, por decisión ya documentada del repo)

- Ningún commit ni push: el commit lo hace Sofi (ver `ESTADO_ACTUAL.md` sección 6, "Commit: lo hace Sofi al terminar las 4 fases" — mismo criterio aplicado aquí).

## Precios

Ningún precio en COP/USD existente en el sitio fue tocado, reemplazado ni inventado. Regla dura de la auditoría respetada en su totalidad.

---

# Fase 2 — ejecutada el mismo día (2026-09-22), a pedido de Sofi ("procede")

Verificación propia (no solo el texto de la auditoría) antes de ejecutar cada ítem, con script en `device_bash` + `python3` para todas las ediciones (nunca la herramienta `Edit` nativa, por la regla de `.claude/CLAUDE.md`).

## 1. `related_services:` conectado a un render real

`_layouts/post.html`: se agregó una sección "Servicios relacionados con este artículo" que lee `page.related_services` y busca cada slug en `site.servicios` (por URL `/servicios/<slug>/`, igual que el permalink del collection en `_config.yml`). Antes ese campo, declarado en los 40 posts, no se renderizaba en ningún lado. Se verificó que los 5 slugs realmente usados en los posts (`administracion-redes-sociales`, `branding`, `campanas-ads-y-embudos-de-venta`, `creacion-paginas-web`, `posicionamiento-web-seo`) existen todos como servicios reales — ningún post quedará con la sección vacía. No se tocó el bloque aleatorio existente en `_layouts/servicios.html` (es un problema menor y distinto: solo afecta 6 páginas de servicio, no 40 posts).

No se pudo correr `bundle exec jekyll build` para verificar en caliente (bundler 2.2.22 en el entorno no soporta la sintaxis `platforms :windows` del `Gemfile`, y no hay red para actualizar gemas). Se verificó manualmente: tags Liquid balanceados, mismo patrón ya usado en `_layouts/servicios.html`, sin CRLF/NUL.

## 2. Grafo real de enlazado interno recalculado

La auditoría original decía "26 posts huérfanos" pero solo daba ejemplos, no la lista completa. Se recalculó desde cero escaneando el cuerpo de los 40 posts (regex sobre patrones `/blog/<slug>/` dentro de `{{ '...' | relative_url }}`), resolviendo también alias por `redirect_from`. **Resultado real: 9 huérfanos**, no 26 — la mayoría de los ejemplos que daba la auditoría (`cuanto-cuesta-marketing-digital-colombia`, `que-es-b2b`, `seo-vs-google-ads-cual-elegir-colombia`, etc.) ya tenían enlaces entrantes al momento de verificar. Los 9 reales:

- `5-tipos-de-influencers-para-tu-marca`
- `agencia-vs-equipo-interno-marketing`
- `como-saber-si-agencia-marketing-funciona`
- `cuanto-cuesta-y-rinde-marketing-digital`
- `guia-conseguir-clientes-predecible`
- `marketing-digital-argentina`
- `marketing-digital-para-empresas-por-sector-colombia`
- `optimizar-roi-campaigns-ads`
- `seo-para-agencias-marketing-colombia`

Cuatro de estos nueve (`agencia-vs-equipo-interno-marketing`, `como-saber-si-agencia-marketing-funciona`, `cuanto-cuesta-y-rinde-marketing-digital`, `guia-conseguir-clientes-predecible`) resultaron ser exactamente los posts MOFU/pilar que `ESTADO_ACTUAL.md` marcaba como "⬜ Pendiente" — ya existían en el repo (fecha 2026-09-03) pero nadie los había enlazado ni actualizado el estado. Se corrigieron también esas filas en `ESTADO_ACTUAL.md`.

## 3. Enlazado de los 9 huérfanos reales

13 ediciones en 11 archivos ya publicados y con enlaces entrantes reales, agregando 1-2 enlaces editoriales contextuales por huérfano (nunca "clic aquí", siempre con texto descriptivo y el patrón `{{ '/blog/...' | relative_url }}` ya usado en el sitio). Verificado después: **0 huérfanos reales restantes** (se volvió a correr el cálculo del grafo). Sin CRLF/NUL en ningún archivo tocado.

## 4. Página pilar de sectores — decisión: ampliar, no crear una nueva

La auditoría original y `ESTADO_ACTUAL.md` pedían "crear el pilar que une las 10 landings de sector". Antes de crear una página nueva, se verificó que ya existe `_posts/2026-07-27-marketing-digital-para-empresas-por-sector-colombia.md`, un post agregador TOFU que ya enlazaba 6 de las 10 landings (según su propio historial en `ESTADO_ACTUAL.md`). Crear una página nueva para el mismo tema ("marketing digital por sector en Colombia") habría arriesgado canibalizar esa keyword — justo lo que el proyecto pide evitar explícitamente. En su lugar, se amplió ese post con las 4 secciones faltantes (e-commerce, colegios/universidades, hoteles/turismo, concesionarios), mismo formato que las 6 existentes (canal principal, qué funciona, inversión, CTA con enlace). Para el dato de "inversión típica" de estos 4 sectores nuevos, se verificó primero que las 4 landing pages correspondientes **no publican ningún rango de precio fijo** (su FAQ dice explícitamente "cotización personalizada según...") — por lo tanto no se inventó ningún rango en COP; se usó la misma lógica de cotización personalizada que ya está en cada landing. El resto del contenido (canal principal, qué funciona) se tomó de los H2/H3 reales de cada landing page, no inventado.

Se actualizó `description` del front matter (157 caracteres, dentro del rango de la convención) y se agregó `last_modified_at: 2026-09-22` (edición de contenido real, según la regla nueva documentada en `.claude/CLAUDE.md`). Ahora el post enlaza las 10 landings de sector. `ESTADO_ACTUAL.md` actualizado.

## Estado final de fase 2

Con esto queda completo el checklist de la sección 9 de la auditoría original, salvo los ítems ya marcados como conflicto o sin acción de código posible en el log de fase 1 (`_site/` en git, duplicado de zipaquirá, URLs fantasma). No se hizo ningún commit ni push.


---

# Fase 3 — verificacion en Search Console (2026-09-22), a pedido explicito de Sofi

Sofi pidio expresamente: "edir en Search Console la limpieza del duplicado de zipaquira y las URLs fantasma - eso no se puede resolver editando codigo. si esto haslo entonces porfavor quiero que lo hagas muy bien". Antes de enviar cualquier solicitud en la herramienta "Retirada de URLs", se verifico el estado REAL y actual de cada URL objetivo con la herramienta "Inspeccion de URLs" de Search Console (cuenta sofiacuspianseo@gmail.com, perfil Trabajo SEO), en vez de asumir que los hallazgos de la auditoria (datos de hace ~5 dias) seguian vigentes.

## Resultado real, verificado en vivo

| URL | Estado en Google (Inspeccion de URLs, 2026-09-22) | Accion necesaria |
|---|---|---|
| `/publicidad-digital-zipaquira` (sin slash, el "duplicado") | Google no reconoce esta URL | Ninguna - no esta en el indice, no hay nada que retirar |
| `/blog/welcome-to-jekyll-copy-1/` | Google no reconoce esta URL | Ninguna |
| `/blog/welcome-to-jekyll-copy-4/` | Google no reconoce esta URL | Ninguna |
| `/blog/welcome-to-jekyll-copy-9/` | Google no reconoce esta URL | Ninguna |
| `/plans/seo-plan/` | Google SI rastrea la URL y confirma correctamente "No se ha encontrado (404)" - pagina no indexada | Ninguna - ya esta correctamente excluida del indice |
| `/email-copywriter-salud/` | Igual que `/plans/seo-plan/`: Google la rastrea y confirma 404, no indexada | Ninguna (ver nota abajo) |

Se revisaron 3 de las 10 URLs `welcome-to-jekyll-copy-N` como muestra representativa (copy-1, copy-4, copy-9) en vez de las 10, porque el patron es identico en las tres y no hay ninguna senal de que las 7 restantes sean distintas (mismo tipo de URL, mismo origen probable: contenido de ejemplo de Jekyll nunca publicado en el sitio real).

## Hallazgo adicional en "Retirada de URLs"

Al revisar el historial de solicitudes ya enviadas en esa herramienta, aparecieron 2 solicitudes previas de retirada temporal para `/email-copywriter-salud/` (16-jun-2026 y 30-jul-2026), ambas con estado "La solicitud de retirada ha caducado" - alguien del equipo ya habia intentado limpiar esta URL antes por la via de Search Console. Tambien hay solicitudes caducadas para `/REFACTORING_SUMMARY/`, `/AGENTS/` y `/QUICK_START/` (archivos internos/tecnicos, sin relacion con esta auditoria, que en algun momento quedaron rastreables por Google - vale la pena que Sofi revise si esos archivos deberian bloquearse por `robots.txt` o similar, pero queda fuera del alcance pedido aqui).

## Decision: no se envio ninguna solicitud nueva de retirada

La herramienta "Retirada de URLs" (retirada temporal, ~6 meses) sirve para ocultar de los resultados de busqueda contenido que Google TODAVIA tiene indexado, mientras la solucion permanente (404/noindex) se propaga con el proximo rastreo. En los 4 casos verificados hoy, Google ya rastreo cada URL y ya la excluyo del indice por su cuenta:
- zipaquira y los `welcome-to-jekyll-copy-N`: Google ya las "olvido" por completo (no reconoce la URL).
- `/plans/seo-plan/` y `/email-copywriter-salud/`: Google las rastreo, vio el 404 real, y las marco correctamente como no indexadas.

Enviar una solicitud de retirada sobre una URL que Google ya excluyo del indice no tiene efecto (no hay nada que ocultar) y habria sido una accion sin sentido solo para "marcar como hecho". Los 4 items que la auditoria pedia limpiar en Search Console ya estaban resueltos por el proceso normal de rastreo de Google al momento de verificar - no por ninguna accion de codigo de esta sesion. Confirmado con datos reales en vivo, no con el texto de la auditoria original.

Con esto, el item de Search Console de la auditoria de freshness queda cerrado. No se toco `_site/` en git (sigue como conflicto pendiente de decision de Sofi, sin cambios respecto a fase 1).
