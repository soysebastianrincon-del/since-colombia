# Estado del proyecto Since Marketing Colombia (since-web)

> Actualizado: 2026-12-16 · último commit registrado: ed5f4d7

El sitio está en SEO continuo. **Veredicto del 10-dic sobre la caída de noviembre:** no hubo recuperación (13 clics y posición 35,7 del 2 al 8-dic, frente a 54 y 21,8 del 26-oct al 1-nov). Se revirtieron los encabezados del servicio SEO y el title de «Qué es B2B» (`5c509be`); esas dos páginas no se tocan hasta la lectura del 2027-01-07. El resto del sitio se puede editar con la regla de ventanas del 8-dic (`~/.claude/skills/equipo/metodos/ventanas-de-medicion.md`): una mejora se publica sin esperar, salvo durante un core update o en los 7 días después. El «December 2026 core update» estaba preanunciado y sin desplegar el 10-dic: comprobar el Search Status Dashboard antes de cada tanda.

**Colombia como proyecto propio (8-dic):** este sitio atiende Colombia, Venezuela y Panamá; Ecuador y México tienen sitio aparte y se enlazan como sedes, nunca como filiales. Datos del negocio y precios: `ficha.md` (al día el 14-dic con los precios de juli.com.co del 12-dic y las respuestas de Julián del 11-dic). Orden y plan: `~/dev/claude-personal/planes/2026-12-08-since-por-pais-fichas-y-estudio-de-keywords-de-colombia-ecua.md` y `2026-12-08-since-tres-proyectos-por-pais-plan.md`.

Antes de editar, lee `CLAUDE.md` (raíz): finales LF, cada `hero:` necesita 5 variantes de tamaño, `last_modified_at` solo cambia con contenido real y en Windows no se usa la herramienta Edit (en Linux sí). Antes de planear contenido nuevo, revisa `archivo/2026-11-28-estado-por-iniciativa.md` para no canibalizar una keyword. **Reglas de Sofía** en sus tarjetas (`planes/2026-12-10-traspaso-tarjetas-colombia.md` §1): nada se publica ni va a Trello sin su sí explícito.

## agenciasincemarketing.com en Cloudflare Pages desde el 2026-10-07

- **Repo y publicación:** `Klerpson/since-web`, rama `main`. Cada push lo despliega la integración de Git de Cloudflare Pages (proyecto `since-web`), detrás del proxy de Cloudflare. Sin workflow en el repo. En local: `bundle exec jekyll serve`.
- **Dónde se trabaja (Julián, 2026-12-16):** directo en `main`, sin ramas de vista previa. El 16-dic se unió `main` con el documento «Webs since.pdf», sin permanencia y la home sin tabla de precios (`1d2fff5`, en vivo); la rama `respaldo-antes-de-main-2026-12-16` guarda lo anterior a la unión.
- **Redirecciones:** lista de Bulk Redirects de Cloudflare (`datos/cloudflare-bulk-redirects.csv`, 81 reglas, la única vigente) y `_redirects` con sintaxis de Pages (`301`, nunca `301!`). Toda redirección nueva va en el CSV, en `_redirects` y en el `redirect_from:` del destino. El MCP de Cloudflare no conecta en el portátil Linux (permisos de la llave).
- **Medición:** GA4 `properties/497036253`. Eventos clave desde el 14-dic (https://trello.com/c/Dp0cOvdX): `whatsapp_contact`, `contact_click` y `generate_lead`, los tres «Una vez por sesión», más `purchase` (de Google). Las cifras de antes del 14-dic no se comparan con las de después; tampoco las de antes y después del 18-nov (WhatsApp al abrir) ni del 11-dic (WhatsApp sin cuadro, medición en el clic: commits `3b988e7` y `58af76d`, desplegados por Cloudflare Pages el 2026-12-11 a las 15:35 hora de Colombia según el check «Cloudflare Pages» de `ada48fe`; el `469617a` del HISTORIAL es el hash local anterior al push). Las 4 semanas de medición de WhatsApp empiezan el 2026-12-12. GTM `GTM-M8WXMRJW` solo carga en `agenciasincemarketing.com` desde `65f8a6a`; falta la excepción de host en el contenedor (https://trello.com/c/LGyHiMC7). Since no tiene Google Ads vinculado.
- **Search Console:** propiedad `https://agenciasincemarketing.com/`, cuenta «seo» de Composio.
- **Indexación:** `sitemap.xml` con `lastmod` real desde el 10-nov; el aviso a buscadores sale de `C:\dev\apps\indexar-clientes`.
- **Ficha de Google:** Bogotá, «Since | Agencia de marketing digital» (CID 432875832094201644). El 16-dic tenía 5,0 con 8 opiniones, que son los testimonios del sitio (rama `opiniones-google`); mostraba la dirección Cl. 140 #11-45, Usaquén, distinta de la Cra. 59 #152-52 piso 4 del sitio, y el teléfono 301 329 1994. Sin fichas en VE ni PA.
- **Último despliegue:** 2026-12-16 · tarjetas de precios con movimiento (21st Pricing Plan Tilt), tema since-tema v0.11.8 · se comprueba en Cloudflare Pages tras el push · https://agenciasincemarketing.com/ · el check «build» de GitHub Actions falla desde antes (también en 3a796c7 y 6ac12ba) y el repo no tiene workflows propios

## En curso: 4 iniciativas tras el veredicto del 10-dic

| Iniciativa | Estado | Siguiente paso | Documento |
|---|---|---|---|
| Reversiones del servicio SEO y de «Qué es B2B» | Publicadas el 10-dic (`5c509be`) | Lectura el 2027-01-07 (31-dic a 6-ene contra 2 a 8-dic); hasta entonces no se tocan | `planes/2026-11-28-caida-core-update-y-gaps-tfidf.md` |
| Gaps TF-IDF en 7 páginas | Hechas diseño web y Bogotá (10-dic, Sofía) y branding y B2C (4-dic). Faltan las demás del plan | Un tipo de cambio por página y como máximo un tercio de las páginas con clics a la vez | `planes/2026-12-02-gaps-tfidf-serp-refrescadas.md`, `registro-cambios-seo.md` |
| Rediseño con el tema compartido `since-tema` | v0.11.9 en vivo en Colombia (16-dic, ya sin vista previa aparte); Ecuador en vivo con v0.9.4; México por etiqueta | Migrar las 29 páginas con maqueta vieja (pilotos: restaurantes y Bogotá); publicar v0.9.4 en Colombia; bajar el CSS a su tope; alinear `main` de since-tema | `HISTORIAL.md` (15/16-dic) |
| Colombia como proyecto propio | Fases 0 y 1 hechas (ficha, keywords, mercados, SERP comercial del 9-dic) | Fases 2 y 3: sacar Ecuador y hreflang; cambios de sitio del 8-dic | `informes/2026-12-08-mercados.md`, `informes/2026-12-09-serp-colombia.md`, `informes/2026-12-08-fichas-hallazgos.md` |

## Pendientes nuestros: 9

1. **Rediseño con since-tema y fase 2 aplicados el 2026-12-15** (`planes/2026-12-15-rediseno-tema-colombia.md`; HISTORIAL del 15-dic). Quedan para Julián: title y description de `/recursos-gratuitos/`, `casos-exito-latinoamerica.html` y `testimonios-de-clientes.html` con Ecuador; tarifas de ciudades ($900.000 a $1.500.000) frente a Ads desde $800.000; página de Houston con `areaServed` sin EE. UU.; `site.name` vacío en la «Denominación social» de los legales; borrar los includes viejos sin uso (`head.html`, `nav.html`, `footer.html`, `styles.html`, `scripts.html`, `css/styles.css`), con su sí.
2. **México en el hreflang** (https://trello.com/c/WnmGdvx1): `es-CO`, `es-EC` y `x-default` en home, páginas web y agente de IA quedaron en vivo el 2026-12-15 (`_data/versiones.yml`). Falta `es-MX` cuando `sincemarketing.mx` responda 200 con canonical propio.
3. **Servicio SEO después del 2027-01-07** (nota en https://trello.com/c/BAHF6yBg): nota de quién hace el SEO (Julián, desde 2019), plazos de juli.com.co y «SEO B2B desde $1.600.000».
4. **Excepción de host en el contenedor de GTM** (https://trello.com/c/LGyHiMC7), con el sí de Julián o Camilo.
5. **`/autor/julian-franco/` aparece en 2 sitemaps:** sin causa confirmada desde el código (punto 6 de https://trello.com/c/WnmGdvx1).
6. **Fase 4, tema compartido:** hecha el 15-dic para home, hub, servicios (menos SEO), contacto y nosotros; el resto lleva la piel por `compat`. Falta quitar el naranja `#f59e0b` de `css/pages.css` si sigue visible.
7. **Ficha de Google de Bogotá** (nota en https://trello.com/c/DRUsEjHq): comprobar el 2027-01-02 que Since cambió el teléfono a 316 052 0942.
8. **Venezuela** (https://trello.com/c/TyGPSKq3, Sofía): reforzar `/blog/agencia-de-marketing-digital-caracas/`, sin URL nueva. Miami en espera por riesgo de páginas puerta.
9. **Safari con `scroll-safari.js`** (since-tema v0.11.9, publicado el 16-dic): que Julián lo pruebe en Safari del Mac mini (home de arriba abajo y de vuelta, preguntas frecuentes) y quitar el script cuando Safari 27.3 sea estable (`planes/2026-12-16-safari-animaciones-de-scroll-movidas-por-javascript.md`).

Fuera de la lista, sin fecha: enlaces externos (DA 11 frente a 17-31 de la competencia; `archivo/2026-09-26-caida-home-canibalizacion.md`), paddings a tokens `--space-*` (`archivo/2026-10-08-espaciado-uniforme.md`) y service worker después de versionar con `?v=` los 5 archivos CSS/JS locales.

## Pendientes de Since: 2 datos (`informes/2026-12-08-pedido-since.md`)

1. Teléfono de la ficha de Google de Bogotá: 316 052 0942 antes del 31-dic-2026.
2. Resultados de los casos de la Dra. Jazmín Landazábal y de Haskell Venezuela.

## Pendientes de Julián: 8 decisiones (https://trello.com/c/cMjj5nOG)

1. El sí y las fechas para enviar el pedido a Since.
2. **Houston** (`agencia-marketing-digital-houston.html`, enlazada desde `_includes/nav.html`): sale, se redirige o se mantiene con ficha propia.
3. **Post de Perú** (`_posts/2026-09-03-marketing-digital-peru.md`): igual que Houston.
4. **Autores** (`autor/julian-franco`, `autor/sebastian-rincon`): opción A (canonical cruzado y mismo `@id`, propuesta) u opción B (texto propio).
5. **Grafía del nombre por país:** `informes/2026-12-08-nombre-por-pais.md`.
6. **Moneda de Venezuela y Panamá:** COP como en juli.com.co u otra.
7. **`625a358` (30-nov, H2 de la home):** revertir o dejar. El veredicto midió la home sin recuperación (posición 41,6 del 2 al 8-dic).
8. **Redes, entregables:** la página ofrece responder comentarios y mensajes (entregables, «incluye», proceso, description) y el PDF de Since dice que no lo hacen; y si los reels de los planes chocan con «sin producción audiovisual».

## Mediciones con fecha

| Fecha | Qué se mide | Dónde queda |
|---|---|---|
| 2027-01-02 | Teléfono de la ficha de Google de Bogotá | este estado, pendiente 8 |
| 2027-01-07 | Servicio SEO y «Qué es B2B» tras las reversiones: 31-dic a 6-ene contra 2 a 8-dic | `planes/2026-11-28-caida-core-update-y-gaps-tfidf.md` |
| 2027-01-08 | WhatsApp sin cuadro: tasa de clics por sesión y dispositivo, 4 semanas antes y 4 después del 11-dic | `~/dev/claude-personal/planes/2026-12-11-whatsapp-sin-cuadro.md` |
| Según el registro | Diseño web, Bogotá y el post del costo de un empleado (10-dic) | `registro-cambios-seo.md` |

## Mapa de `_plans`

| Ruta | Para qué sirve |
|---|---|
| `HISTORIAL.md` | Una entrada por sesión, lo nuevo al final |
| `ficha.md` | Datos del negocio para Colombia, Venezuela y Panamá |
| `registro-cambios-seo.md` | Cambios SEO publicados y su ventana de medición |
| `informes/` | Hallazgos, keywords, mercados, SERP, pedido a Since, nombre por país, consultas de GSC y diseño |
| `planes/` | Caída de noviembre, gaps TF-IDF, México y rediseño, requisitos del tema y traspaso de tarjetas |
| `estrategia/` | Mapa de keywords y subtítulos por URL (28-sep) |
| `datos/` | CSV de redirecciones de Cloudflare (vigente), keywords crudas y cuentas de Facebook |
| `archivo/demos/` | Demo de presencia internacional (2-dic) |
| `archivo/` | Estado por iniciativa al 28-nov, estado viejo al 18-nov, bitácoras de ago a nov, auditorías de sep y planes ejecutados |
