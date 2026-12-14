# Informe de ejecución: Auditoría de Content Freshness

**Sitio:** agenciasincemarketing.com (Since Agencia de Marketing Digital)
**Repositorio:** `since-web` (Jekyll, publicado en GitHub Pages)
**Fuente de la auditoría original:** `_plans/auditoria-content-freshness-since-web.md` — datos reales de Search Console (22-may-2025 a 19-sep-2026), código fuente y herramienta de Inspección de URLs
**Fecha de ejecución:** 22 de septiembre de 2026
**Fecha de verificación independiente:** 22 de septiembre de 2026 (segunda pasada, mismo día)
**Responsable del plan:** Sofi · **Ejecución técnica y verificación:** Claude (Cowork), con decisiones validadas por Sofi
**Estado:** Fases 1, 2 y 3 ejecutadas y verificadas dos veces (ejecución + verificación independiente). Pendiente el commit (lo hace Sofi) y una decisión de equipo sobre `_site/` en git, fuera del alcance de esta auditoría.

---

## Índice

1. [Resumen ejecutivo](#1-resumen-ejecutivo)
2. [Alcance, principios y metodología](#2-alcance-principios-y-metodología)
3. [Diagnóstico de partida](#3-diagnóstico-de-partida)
4. [Fase 1: correcciones mecánicas](#4-fase-1-correcciones-mecánicas)
5. [Fase 2: enlazado interno y contenido](#5-fase-2-enlazado-interno-y-contenido)
6. [Fase 3: Search Console](#6-fase-3-search-console)
7. [Verificación independiente de resultados](#7-verificación-independiente-de-resultados)
8. [Beneficios y su relación con el SEO](#8-beneficios-y-su-relación-con-el-seo)
9. [Hallazgos de la auditoría original que resultaron obsoletos o imprecisos](#9-hallazgos-de-la-auditoría-original-que-resultaron-obsoletos-o-imprecisos)
10. [Pendientes, con criterios de aceptación](#10-pendientes-con-criterios-de-aceptación)
11. [Limitaciones y riesgos declarados](#11-limitaciones-y-riesgos-declarados)
12. [Anexos](#12-anexos)

---

## 1. Resumen ejecutivo

| Área | Situación de partida (auditoría original) | Acción ejecutada | Estado verificado |
|---|---|---|---|
| Fecha de publicación | 1 post con `date: 2023-10-15` en el front matter, sin coincidir con el nombre del archivo ni con el contenido | Corregida a `2025-08-03`, coherente con el nombre del archivo | Confirmado en el diff de código |
| FAQ / schema `FAQPage` | 7 posts con tráfico real de Search Console (hasta 16.520 impresiones) sin ningún bloque FAQ | Se agregaron 7 bloques FAQ (2 a 4 preguntas cada uno), activando `FAQPage` automático | 7/7 válidos como YAML, sin CRLF/NUL, ninguna cifra inventada |
| `ESTADO_ACTUAL.md` desatualizado | 6 filas marcadas "⬜ Pendiente" con contenido o funcionalidad que ya existía en el código | Corregidas las 6 filas (schema `geo` por ciudad + 5 posts MOFU/pilar) | Confirmado leyendo el código real, no el historial |
| `related_services` | Campo declarado en 40 posts, sin ningún render asociado (data muerta) | Conectado a un render real en `_layouts/post.html` | Confirmado en el diff; reutiliza clases CSS ya existentes en el sitio |
| Enlazado interno | La auditoría reportaba "26 posts huérfanos" (solo con ejemplos, no la lista completa) | Recalculado desde cero: **9 huérfanos reales**, enlazados con texto editorial | **0 huérfanos hoy**, confirmado con dos cálculos independientes (ejecución + verificación) |
| Página pilar de sectores | El post agregador TOFU enlazaba 6 de las 10 landings de sector | Ampliado a las 10, sin crear página nueva (evita canibalizar la keyword) | Confirmado: 10/10 landings enlazadas, sin precios inventados |
| Search Console (duplicado Zipaquirá + URLs fantasma) | 4 URLs señaladas para "limpiar" | Verificadas en vivo con Inspección de URLs; las 4 ya estaban excluidas del índice por el rastreo normal de Google | Confirmado en vivo el 22-sep-2026; no se envió ninguna solicitud de retirada innecesaria |
| `_site/` en git | La auditoría pide sacarlo del control de versiones ("alta prioridad, bajo esfuerzo") | No se tocó: conflicto directo con la decisión de equipo ya documentada en `ESTADO_ACTUAL.md` | Pendiente de decisión de equipo — fuera del alcance de esta auditoría |

**Nota metodológica:** antes de ejecutar cualquier cambio, cada hallazgo de la auditoría original se verificó contra el estado actual del repositorio y de Search Console, no se asumió que seguía vigente. Cuatro hallazgos resultaron obsoletos o imprecisos (sección 9) y no se ejecutaron tal como estaban planteados. Además, el mismo día se hizo una **segunda pasada de verificación independiente**, sin apoyarse en el registro de la ejecución, que confirmó casi todas las cifras y encontró dos cabos sueltos menores (sección 7).

---

## 2. Alcance, principios y metodología

### 2.1 Alcance

**Dentro:** enlazado interno entre posts, activación de `FAQPage`/schema en posts con tráfico real, coherencia de fechas de publicación y de `last_modified_at`, corrección del inventario de estado del proyecto (`ESTADO_ACTUAL.md`) y limpieza de URLs fantasma/duplicadas en Search Console.

**Fuera, por decisión ya documentada, y no se tocó:**

- Meta tags, Core Web Vitals y accesibilidad técnica — tienen su propio plan, ya ejecutado el 17-sep-2026 (`informe-plan-seo-tecnico-since-2026-09-17.md`).
- Creación de una página nueva para el hub de sectores, cuando ampliar la página existente evitaba canibalización de keyword.
- `_site/` versionado en git.
- Commit y push: los hace Sofi al terminar.

### 2.2 Principios aplicados

1. **Datos reales antes que supuestos.** Ninguna FAQ, precio o cifra nueva se inventó: todo sale de contenido ya publicado en el propio sitio o de queries reales de Search Console.
2. **Verificar antes de ejecutar.** Cada hallazgo de la auditoría original se comprobó contra el repositorio o Search Console actual antes de tocar nada. Cuatro resultaron obsoletos (sección 9).
3. **Evitar canibalización.** Se prefirió ampliar contenido existente antes que crear páginas nuevas que compitieran por la misma keyword (caso del hub de sectores).
4. **Enlazado editorial, nunca genérico.** Todo enlace interno nuevo lleva texto descriptivo, nunca "clic aquí".
5. **Cambios reversibles y documentados.** Log completo por fase en `_plans/history/log/`, estado único en `ESTADO_ACTUAL.md`.
6. **Verificación independiente.** El mismo día se recalculó cada cifra principal con un método propio, sin depender del registro de la ejecución (sección 7).

### 2.3 Herramientas y método

| Uso | Herramienta / método |
|---|---|
| Auditoría de origen | `_plans/auditoria-content-freshness-since-web.md` — Search Console 22-may-2025 a 19-sep-2026, código fuente, Inspección de URLs |
| Grafo de enlazado interno | Script propio en Python: regex sobre `/blog/<slug>/` en los 40 posts, resolviendo alias por `redirect_from` — ejecutado en la fase de ejecución y repetido, de forma independiente, en la verificación |
| Validación de contenido | Parseo YAML de cada archivo tocado + búsqueda de CRLF y bytes NUL |
| Search Console | Herramienta "Inspección de URLs", cuenta `sofiacuspianseo@gmail.com`, perfil "Trabajo SEO" |
| Integridad de precios | Comparación línea por línea de cada cifra nueva en las FAQ contra el cuerpo ya publicado del mismo post |

---

## 3. Diagnóstico de partida

Datos reales de la auditoría original (Search Console, 16 meses):

| Post | Clics | Impresiones | FAQ al momento de auditar |
|---|---:|---:|---|
| `/blog/marketing-digital-venezuela/` | 188 | 16.520 | No |
| `/blog/agencia-marketing-digital-guayaquil-ecuador/` | 28 | 5.922 | No |
| `/blog/marketing-digital-panama/` | 12 | 2.017 | No |
| `/blog/como-hacer-publicidad-en-google-ads-en-colombia/` | 4 | 1.906 | No |
| `/blog/marketing-b2b-estrategias-leads-cualificados/` | 1 | 3.609 | No |
| `/blog/empresas-marketing-digital-colombia/` | 0 | 1.512 | No |
| `/blog/seo-para-agencias-marketing-colombia/` | 0 | 2.114 | No |

Otros hallazgos de partida:

- **26 posts sin ningún enlace entrante editorial**, según la auditoría (con ejemplos, no la lista completa) — incluía la serie de precios/costos, la serie de países y los posts MOFU/pilar que `ESTADO_ACTUAL.md` ya marcaba como pendientes.
- **1 post con fecha anómala**: `date: 2023-10-15` en un archivo nombrado `2025-08-03-...md`.
- **`related_services:` declarado en 40 posts sin ningún render** — dato muerto.
- **`ESTADO_ACTUAL.md` con 6 filas desactualizadas** respecto al código real.
- **4 URLs a limpiar en Search Console**: duplicado sin slash de Zipaquirá, 10 variantes `welcome-to-jekyll-copy-N`, `/plans/seo-plan/` y `/email-copywriter-salud/`.
- **Página pilar de sectores** enlazando solo 6 de las 10 landings de sector.

---

## 4. Fase 1: correcciones mecánicas

### 4.1 Fecha anómala corregida

`_posts/2025-08-03-estrategias-marketing-digital.md` tenía `date: 2023-10-15 09:00:00 -0500`, sin coincidir con el nombre del archivo. Se corrigió a `date: 2025-08-03 09:00:00 -0500`. El nombre del archivo es la referencia más clara y es la que ya usaba la auditoría como fecha a aplicar.

### 4.2 Siete bloques FAQ agregados

Se agregó `faq:` en front matter (activa `FAQPage` automático vía `_includes/schema.html`) en los 7 posts de la sección 3, todos con tráfico real y sin FAQ previa. Preguntas y respuestas se redactaron a partir de queries reales de Search Console y de datos ya presentes en el cuerpo de cada post — ninguna cifra se inventó (verificación línea por línea en la sección 7).

Al ejecutar se detectaron y corrigieron **2 rutas de archivo mal escritas en el plan original**: decía `2026-05-19-marketing-digital-panama.md` y `2026-05-22-como-hacer-publicidad-en-google-ads-en-colombia.md`; las rutas reales de ambos archivos son `2026-05-28`.

### 4.3 `ESTADO_ACTUAL.md` corregido

La fila de schema `Service`/`ProfessionalService` con `geo` por ciudad decía "⬜ Pendiente". Se confirmó leyendo `_includes/schema.html` que el bloque `elsif page.ciudad` ya emite `GeoCoordinates` reales para las 9 ciudades definidas — el historial estaba desactualizado, no el sitio. Se corrigió a "✅ Implementado".

Se corrigieron además 5 filas más (sección MOFU y Pilares de autoridad) que decían "Pendiente" pero cuyo contenido ya existía en el repositorio sin enlazar (ver sección 5.2).

### 4.4 Regla de `last_modified_at` documentada

Se encontraron 26 posts con exactamente el mismo `last_modified_at: 2026-07-10` (probablemente un ajuste masivo, no ediciones de contenido reales). Se documentó en `.claude/CLAUDE.md` una regla de 3 puntos: este campo solo se actualiza cuando cambia contenido real, con la fecha exacta de esa edición, nunca en pases técnicos que tocan todos los archivos por igual. Previene que se repita un patrón que, si Google lo detecta, puede leerse como una señal de frescura poco creíble.

---

## 5. Fase 2: enlazado interno y contenido

### 5.1 `related_services` conectado a un render real

Se agregó en `_layouts/post.html` una sección "Servicios relacionados con este artículo" que lee `page.related_services`, busca cada slug en `site.servicios` y reutiliza las clases `three_columns` y `hover` ya usadas en el resto del sitio — sin CSS nuevo. Los 5 slugs realmente usados en los 40 posts (`administracion-redes-sociales`, `branding`, `campanas-ads-y-embudos-de-venta`, `creacion-paginas-web`, `posicionamiento-web-seo`) existen todos como servicios reales, así que ningún post queda con la sección vacía.

### 5.2 Grafo real de enlazado interno recalculado

La auditoría original reportaba "26 posts huérfanos" pero solo daba ejemplos. Se recalculó desde cero sobre los 40 posts, resolviendo también alias por `redirect_from`. **Resultado real: 9 huérfanos**, no 26 — la mayoría de los ejemplos que daba la auditoría ya tenían enlaces entrantes al momento de verificar:

- `5-tipos-de-influencers-para-tu-marca`
- `agencia-vs-equipo-interno-marketing`
- `como-saber-si-agencia-marketing-funciona`
- `cuanto-cuesta-y-rinde-marketing-digital`
- `guia-conseguir-clientes-predecible`
- `marketing-digital-argentina`
- `marketing-digital-para-empresas-por-sector-colombia`
- `optimizar-roi-campaigns-ads`
- `seo-para-agencias-marketing-colombia`

Cuatro de estos nueve (`agencia-vs-equipo-interno-marketing`, `como-saber-si-agencia-marketing-funciona`, `cuanto-cuesta-y-rinde-marketing-digital`, `guia-conseguir-clientes-predecible`) eran exactamente los posts MOFU/pilar que `ESTADO_ACTUAL.md` marcaba "⬜ Pendiente": ya existían en el repositorio desde el 2026-09-03, solo les faltaba enlazado.

### 5.3 Enlazado de los 9 huérfanos reales

Se agregaron enlaces editoriales contextuales (1-2 por huérfano, texto descriptivo, nunca "clic aquí") desde **11 posts** ya publicados y con enlaces entrantes propios. Verificado después: **0 huérfanos reales restantes** (recalculando el grafo completo).

### 5.4 Página pilar de sectores: se amplió, no se creó una nueva

Antes de crear una página nueva para "marketing digital por sector en Colombia", se verificó que ya existía `_posts/2026-07-27-marketing-digital-para-empresas-por-sector-colombia.md`, un post agregador TOFU que ya enlazaba 6 de las 10 landings. Crear una página nueva sobre el mismo tema habría arriesgado canibalizar esa keyword. Se amplió el post con las 4 secciones faltantes (e-commerce, colegios/universidades, hoteles/turismo, concesionarios), mismo formato que las 6 existentes. Se verificó primero que esas 4 landings **no publican ningún rango de precio fijo** (FAQ de cada una dice "cotización personalizada") — no se inventó ningún rango en COP. El post ahora enlaza las 10 landings de sector.

---

## 6. Fase 3: Search Console

A pedido explícito de Sofi, se verificó el estado real de cada URL con la herramienta Inspección de URLs (cuenta `sofiacuspianseo@gmail.com`) antes de tocar nada en "Retirada de URLs", en vez de confiar en los datos de la auditoría (5 días desactualizados).

| URL | Estado real verificado en vivo (22-sep-2026) | Acción |
|---|---|---|
| `/publicidad-digital-zipaquira` (sin slash) | Google no reconoce esta URL | Ninguna — ya no está en el índice |
| `welcome-to-jekyll-copy-N` (muestra: copy-1, copy-4, copy-9) | Google no reconoce esta URL | Ninguna |
| `/plans/seo-plan/` | Google la rastrea y confirma correctamente 404 | Ninguna — ya excluida del índice |
| `/email-copywriter-salud/` | Igual que la anterior: rastreada, 404 confirmado | Ninguna |

**No se envió ninguna solicitud nueva en "Retirada de URLs".** Esa herramienta oculta contenido que Google *todavía* tiene indexado; en los 4 casos, Google ya había excluido la URL del índice por su propio rastreo — una solicitud no habría tenido ningún efecto real, solo habría servido para "marcar como hecho".

**Hallazgo adicional:** ya existían 2 solicitudes previas de retirada para `/email-copywriter-salud/` (16-jun y 30-jul-2026), ambas caducadas. También hay solicitudes caducadas para `/REFACTORING_SUMMARY/`, `/AGENTS/` y `/QUICK_START/` (archivos internos/técnicos sin relación con esta auditoría, que en algún momento quedaron rastreables por Google) — recomendación en la sección 10.

---

## 7. Verificación independiente de resultados

El mismo día, en una segunda pasada, se recalculó cada cifra principal **sin apoyarse en el registro de la ejecución**, directamente contra el repositorio:

| Comprobación | Método | Resultado |
|---|---|---|
| Grafo de enlazado interno de los 40 posts | Script propio, independiente del usado en la ejecución | **0 huérfanos**, coincide exactamente |
| Las 7 FAQ (YAML, CRLF/NUL, cifras) | Parseo + comparación línea por línea contra el cuerpo de cada post | Válidas, ninguna cifra inventada — cada precio de las FAQ ya aparecía en el cuerpo del mismo post |
| `related_services` en `_layouts/post.html` | Lectura del diff + búsqueda de las clases CSS reutilizadas | Confirmado, sin CSS nuevo |
| Página pilar de sectores | Búsqueda de las 10 URLs de landing en el post | Las 10 landings están enlazadas |
| Corrección de `ESTADO_ACTUAL.md` | Lectura directa del archivo (está en `.gitignore`, no aparece en `git diff`) | Las 6 filas corregidas son exactas |
| `_site/` trackeado pese a `.gitignore` | `git ls-files _site/ \| wc -l` | 59 archivos — coincide con el log |
| Enlaces a `/servicios/creacion-audiovisual/` | `grep` en todo el repositorio | 0 enlaces reales (solo el `redirect_from` correcto en `branding.html`) |

**Dos cabos sueltos encontrados en esta verificación, no reportados en el log de ejecución:**

1. **El archivo `memoria/estado-auditoria-freshness-2026-09-22.md`**, que el log dice haber creado para continuidad entre chats, **no existe** en el repositorio ni en ninguna carpeta del proyecto.
2. **`welcome-to-jekyll-copy-1` y `-copy-6` no tienen redirect** en `_redirects`, a diferencia de sus 10 variantes hermanas (`copy-2` a `copy-12`, salvo `copy-6`), que sí redirigen con 301 a `/blog/`. El log de fase 3 revisó `copy-1` como parte de su muestra representativa sin notar esta diferencia de tratamiento en el código.

Además, una diferencia menor sin impacto: `.claude/CLAUDE.md` cita "27 posts" con el mismo `last_modified_at`; el conteo real hoy es 26 (no afecta la regla documentada).

---

## 8. Beneficios y su relación con el SEO

Se separan los beneficios **directos y verificables** de los **indirectos o esperables**, para no sobredimensionar el impacto.

### 8.1 Directos (verificados en el código)

1. **Redistribución de enlazado interno:** 9 páginas que no recibían ningún enlace entrante ahora reciben 1-2 enlaces editoriales desde 11 posts ya publicados. Dos de ellas (`seo-para-agencias-marketing-colombia`, con 2.114 impresiones y 0 clics; `marketing-b2b-estrategias-leads-cualificados`, con 3.609 impresiones y 1 clic) eran justo las que la propia auditoría marcaba como prioritarias por volumen de impresiones sin aprovechar.
2. **Elegibilidad de FAQ rich snippets en 7 posts con tráfico real**, algunos con miles de impresiones y muy pocos clics (0 clics con más de 1.500-2.100 impresiones en dos de ellos) — más superficie en el SERP sin depender de subir de posición.
3. **Señal de frescura corregida:** un post ya no declara una fecha de publicación de 2023 que contradecía el nombre del archivo y el contenido.
4. **Cluster temático de sectores completo:** la página pilar enlaza ahora las 10 landings BOFU de sector (antes 6), sin arriesgar canibalización de keyword.
5. **Ruta editorial hacia servicios activada en 40 posts** (antes data muerta) — más enlaces internos hacia páginas de conversión.
6. **Inventario de estado alineado con la realidad del código** — evita que el equipo repita trabajo ya hecho o deje de reportar como resuelto lo que ya lo está.

### 8.2 Indirectos o esperables

- **CTR al alza en los 7 posts con FAQ nueva**, por el espacio adicional que ocupa el rich snippet en el SERP — a confirmar en Search Console (Rendimiento > páginas) en 4-6 semanas.
- **Mejor distribución del link equity interno** puede ayudar a que Google rastree y revalore con más frecuencia los 9 posts antes huérfanos.
- **Menor riesgo de que Google interprete** el patrón de `last_modified_at` idéntico en 26 posts como una señal de manipulación de frescura, ahora que hay una regla documentada.
- **Cuota de Search Console sin desperdiciar:** no se envió ninguna solicitud de retirada sobre URLs que Google ya había excluido por su cuenta.

En este informe se evita a propósito prometer subidas de posiciones que no se pueden atribuir con rigor: los beneficios directos son estructurales (enlazado, schema, coherencia de fechas); el impacto en ranking y tráfico se debe medir después, no darse por hecho.

---

## 9. Hallazgos de la auditoría original que resultaron obsoletos o imprecisos

| Hallazgo original | Por qué resultó obsoleto o impreciso |
|---|---|
| "3 enlaces internos rotos a `/servicios/creacion-audiovisual/`" | Ya estaban corregidos desde el 2026-09-17 (otro plan) — el dato venía de un rastreo de Google del 25-jul-2026, anterior al fix |
| "26 posts huérfanos" | Impreciso: el número real verificado, dos veces, es 9 |
| Rutas de archivo de 2 de las 7 FAQ | El plan decía `2026-05-19` y `2026-05-22`; las rutas reales son `2026-05-28` en ambos casos |
| Duplicado de Zipaquirá y URLs fantasma "por limpiar" en Search Console | Ya estaban excluidas del índice por el rastreo normal de Google al momento de verificar — no requerían ninguna acción manual |

---

## 10. Pendientes, con criterios de aceptación

| # | Tarea | Criterio de aceptación | Prioridad |
|---|---|---|---|
| 1 | Commit y push de los cambios | Sofi revisa el `git diff` completo y decide qué entra | — |
| 2 | Decidir el conflicto de `_site/` en git | Definir si se aplica `git rm -r --cached _site/` o se mantiene versionado | Decisión de equipo, fuera de alcance |
| 3 | Recrear `memoria/estado-auditoria-freshness-2026-09-22.md`, si se necesita continuidad entre sesiones | Archivo presente en el repositorio con el estado real | Baja |
| 4 | Unificar el redirect de `welcome-to-jekyll-copy-1` y `-copy-6` con sus 10 hermanas en `_redirects` | Las 12 variantes con el mismo tratamiento de redirección | Baja — ya no están indexadas |
| 5 | Revisar si `/REFACTORING_SUMMARY/`, `/AGENTS/` y `/QUICK_START/` deben bloquearse por `robots.txt` | Decisión documentada en `ESTADO_ACTUAL.md` | Media — hallazgo de fase 3, fuera del alcance pedido |
| 6 | Confirmar en Search Console el CTR de los 7 posts con FAQ nueva | Comparar Rendimiento > páginas, antes/después, 4-6 semanas tras el deploy | — |

---

## 11. Limitaciones y riesgos declarados

1. No se ejecutó `bundle exec jekyll build` para verificar en caliente el render de `related_services` (el bundler del entorno no soporta la sintaxis del `Gemfile` y no hay red para actualizar gemas). Se verificó manualmente: tags Liquid balanceados, mismo patrón que un include ya en producción.
2. La fase 3 (Search Console) no se repitió en vivo durante la verificación independiente de la sección 7 — esa parte se apoya en lo que reportó la sesión de ejecución, no en una segunda comprobación propia en Search Console.
3. La muestra revisada en Search Console de las URLs `welcome-to-jekyll-copy-N` fue de 3 sobre un total de 11 variantes reales en el código (no 10, como asumió el registro de ejecución) — representativa, pero no exhaustiva.
4. Ningún commit se hizo en esta sesión; todo lo descrito vive en el árbol de trabajo sin confirmar.
5. `404.html` y `.claude/CLAUDE.md` tienen una modificación adicional, sin relación con esta auditoría (un ajuste de comentario Liquid y la regla de variantes de imagen `hero`) — van a aparecer mezclados en el `git diff` al momento de revisar.

---

## 12. Anexos

### 12.1 Documentación generada

- **Este informe:** `_plans/informe-auditoria-content-freshness-since-web.md`.
- Auditoría original completa (editable, con comentarios): `_plans/auditoria-content-freshness-since-web.md`.
- Log de ejecución (fase 1 + 2 + 3): `_plans/history/log/2026-09-22-auditoria-freshness-fase-1.md`.
- `_plans/history/ESTADO_ACTUAL.md` (secciones 3, 4 y 6).
- Doc completo de la auditoría (Claude, editable): https://claude.ai/code/artifact/5df7918a-e548-4e7f-8e19-3e7a92d4fdf8
- Doc de verificación independiente (Claude, editable): https://claude.ai/code/artifact/376a994a-5d83-4dee-bcc1-23dc249eda71

### 12.2 Archivos de código modificados (resumen)

| Grupo | Archivos |
|---|---|
| Layout | `_layouts/post.html` (sección `related_services`) |
| Posts con FAQ nueva (7) | `2025-11-07-marketing-digital-venezuela.md`, `2025-10-08-agencia-marketing-digital-guayaquil-ecuador.md`, `2026-05-28-marketing-digital-panama.md`, `2026-05-28-como-hacer-publicidad-en-google-ads-en-colombia.md`, `2025-09-20-marketing-b2b-estrategias-leads-cualificados.md`, `2025-10-25-empresas-marketing-digital-colombia.md`, `2026-01-27-seo-para-agencias-marketing-colombia.md` |
| Post con fecha corregida (1) | `2025-08-03-estrategias-marketing-digital.md` |
| Posts con enlaces nuevos a huérfanos (11, algunos coinciden con los anteriores) | `2025-08-15-como-aumentar-ventas-redes-sociales.md`, `2025-09-26-como-funciona-manejo-redes-sociales-empresas-colombia.md`, `2026-06-26-cuanto-cobra-agencia-publicidad-colombia.md`, `2026-06-26-google-ads-pymes-colombia-guia.md`, `2026-07-06-estrategias-b2b-agencias-marketing-digital-colombia.md`, `2026-07-20-cuanto-cuesta-marketing-digital-colombia.md`, más 5 de la lista de FAQ |
| Post pilar ampliado (1) | `2026-07-27-marketing-digital-para-empresas-por-sector-colombia.md` |
| Estado del proyecto | `_plans/history/ESTADO_ACTUAL.md` (gitignored, no aparece en `git diff`) |
| Reglas de proceso | `.claude/CLAUDE.md` (regla de `last_modified_at`) |

En total, 15 posts y 1 layout modificados por esta auditoría, más el archivo de estado (fuera de git). Ningún commit ni push se hizo en esta sesión.

### 12.3 Glosario breve

- **`FAQPage`:** tipo de schema de Google que puede mostrar preguntas y respuestas directamente en el resultado de búsqueda (rich snippet), ocupando más espacio en el SERP.
- **`redirect_from`:** plugin de Jekyll que genera páginas de redirección declarando alias en el front matter, usado aquí para resolver URLs antiguas al calcular el grafo de enlazado.
- **Canibalización de keyword:** cuando dos páginas del mismo sitio compiten por la misma intención de búsqueda, diluyendo la señal de relevancia de ambas.
- **Enlazado huérfano / link equity:** una página sin enlaces internos entrantes no recibe la señal de relevancia interna que sí reciben las páginas bien enlazadas, incluso si está en el sitemap.
- **CTR:** porcentaje de clics sobre impresiones en el SERP; una de las métricas que más puede moverse con un rich snippet, sin necesidad de cambiar de posición.
