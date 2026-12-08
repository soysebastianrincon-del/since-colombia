# Estado del proyecto Since Marketing Colombia (since-web)

> Actualizado: 2026-12-08 · último commit registrado: c2c0e27

El sitio está en SEO continuo. El 28-nov se acordó no tocar páginas existentes hasta medir el 3-dic la caída de noviembre (posición media 21,7 → 30,8 tras el core update del 10 al 24-nov y los cambios propios del 6 y 9-nov). **La pausa se rompió el 30-nov:** el commit `625a358` (Camilo) cambió dos H2 de la home y añadió un enlace en un post; ver el pendiente 1.

**8-dic, Colombia como proyecto propio:** Julián decidió que cada sitio atiende solo su país (este atiende Colombia, Venezuela y Panamá; deja Quito y Guayaquil) y confirmó el teléfono de Colombia (ver `ficha.md`). Search Console no muestra penalización por duplicado. Since respondió que quiere el mismo diseño en los tres países. Ficha nueva en `ficha.md`; estudios, mapa de mercados y pedido en `informes/` (2026-12-08). Orden y plan: `~/dev/claude-personal/planes/2026-12-08-since-por-pais-fichas-y-estudio-de-keywords-de-colombia-ecua.md` (orden) y `2026-12-08-since-tres-proyectos-por-pais-plan.md` (plan, con la fase 4 corregida).

Antes de editar, lee `.claude/CLAUDE.md`: en este repo no se usa la herramienta Edit (corrompe los archivos; se escribe con Python y `newline="\n"`), los finales de línea son LF, cada `hero:` necesita 5 variantes de tamaño y `last_modified_at` solo cambia con contenido real. Antes de planear contenido nuevo (post, página de sector, ciudad, schema), revisa `archivo/2026-11-28-estado-por-iniciativa.md`: lista qué URL y qué schema ya existen, para no canibalizar una keyword.

## agenciasincemarketing.com en Cloudflare Pages desde el 2026-10-07

- **Repo y publicación:** `Klerpson/since-web`, rama `main`. Cada push lo despliega la integración de Git de Cloudflare Pages (proyecto `since-web`), detrás del proxy de Cloudflare. No hay workflow en el repo, ni Netlify ni GitHub Pages. En local: `bundle exec jekyll serve`.
- **Redirecciones:** lista de Bulk Redirects de Cloudflare (`datos/cloudflare-bulk-redirects.csv`, 81 reglas) y `_redirects` con sintaxis de Pages (`301`, nunca `301!`). Comprobado el 30-nov: 7 de 7 reglas probadas dan 301 al destino correcto. Toda redirección nueva va en el CSV, en `_redirects` y en el `redirect_from:` del destino.
- **Medición:** GA4 `properties/497036253`. Eventos clave (30-nov): `whatsapp_contact`, `contact_click`, `generate_lead`, `qualify_lead`, `close_convert_lead` y `purchase`; `page_view` ya no lo es. `whatsapp_contact` es evento clave desde el 7-oct y desde el 18-nov se dispara al abrir WhatsApp (`js/canales.js`, commit `352bf19`): las conversiones de antes y después del 18-nov no son comparables. Hasta el 4-nov el aviso de cookies arrancaba en denegado y GA4 veía cerca de la mitad de las visitas de Search Console.
- **Search Console:** propiedad `https://agenciasincemarketing.com/`, cuenta «seo».
- **Indexación:** `sitemap.xml` con `lastmod` real desde el 10-nov (`06492a1`); el aviso a buscadores sale de `C:\dev\apps\indexar-clientes`.
- **Ficha de Google:** existe en Bogotá («Since | Agencia de marketing digital», Cra. 59 #152-52 piso 4); su mapa está incrustado en `/contacto/` desde el 24-nov. El 7-oct tenía 5,0 con 2 reseñas y un teléfono distinto al del sitio (ver `ficha.md`). Sin fichas en EC, VE, PA ni MX.
- **Sitio hermano:** `C:\dev\sitios\since-ecuador`; Guayaquil lleva canonical cruzado.

## En curso: 5 iniciativas; las de Colombia esperan el veredicto del 10-dic

| Iniciativa | Estado | Siguiente paso | Documento |
|---|---|---|---|
| Caída de noviembre | Diagnosticada el 28-nov. El 2-dic Julián decidió: lectura preliminar el 3-dic y veredicto el 10-dic | Veredicto el 10-dic con la ventana del 2 al 8-dic. Si no hay recuperación: devolver los H2 del servicio SEO (posición 11 → 50) y «Significado» al title de «Qué es B2B» | `planes/2026-11-28-caida-core-update-y-gaps-tfidf.md` |
| Gaps TF-IDF frente al top 10 en 7 páginas, y bloques tomados de páginas en inglés, portugués, alemán y francés | Pendiente; SERP y TF-IDF repetidos el 2-dic, los cambios esperan el veredicto del 10-dic | Un tipo de cambio por página y como máximo un tercio de las páginas con clics a la vez. 9 tarjetas en Trello (tablero Juli, etiqueta Since Colombia; enlaces en el plan) | `planes/2026-11-28-caida-core-update-y-gaps-tfidf.md`, `planes/2026-12-02-gaps-tfidf-serp-refrescadas.md` |
| Since México con diseño nuevo como tema compartido; luego migrar Colombia y Ecuador | Estudio, arquitectura, tema (v0.1.0) y demo de home + manejo de redes hechos el 2-dic (`~/dev/sitios/since-mexico/_plans/`) | Que Julián apruebe la demo; luego datos pendientes (WhatsApp, dominio, IVA, CFDI, resultados de la clínica dental), repo `since-tema` y el resto de URL por lotes | `planes/2026-12-02-mexico-y-rediseno.md` |
| Requisitos para migrar Colombia y Ecuador al tema | Inventario hecho el 2-dic: al tema le faltan enganches, unos 15 componentes y un script que compare antes y después | Julián decide D1 a D4 (CSS de compatibilidad, marca por página, selector de país, build de Cloudflare) | `planes/2026-12-02-requisitos-migracion-tema.md` |
| Sección «presencia internacional» (Colombia, Ecuador y México) | Demo aprobada el 2-dic; el 8-dic Since pidió que cada sitio se presente como agencia de su país | Julián decide si se mantiene como enlace entre sitios hermanos en el pie (mercados §8.3) | `planes/2026-12-02-mexico-y-rediseno.md` §5 |
| Colombia como proyecto propio (fases 0 y 1 hechas el 8-dic) | Ficha, estudio de keywords de Colombia, mapa de mercados y pedido a Since listos. Falta el SERP local (casilla 4 de la orden) | Fases 2 y 3 después del veredicto del 10-dic; fase 4 con el tema compartido | `informes/2026-12-08-keywords-colombia.md`, `informes/2026-12-08-mercados.md` |

## Pendientes nuestros: 9

1. **Decidir qué hacer con `625a358` (30-nov):** cambió en la home «Agencia de publicidad digital enfocada en ventas desde 2018» y «¿Buscas una agencia de publicidad que rinda cuentas?» por «marketing digital», y añadió en `_posts/2026-07-01-mejor-agencia-publicidad-colombia.md` un enlace a `/publicidad-digital-bogota/`. Cae dentro de la ventana que se mide el 3-dic (25-nov a 1-dic). Opciones: revertirlo, o medir la home aparte y anotar el cambio como factor. Hasta decidir, no se toca ninguna otra página existente.
2. **`/autor/julian-franco/` aparece en 2 sitemaps:** sin causa confirmada desde el código.
3. **2026-12-09, SERP local de Colombia y de Ecuador** (`seo-serp`, casilla 4 de la orden, con el cupo de Ubersuggest renovado): consultas en la sección 8 del estudio de Colombia y la 5 del de Ecuador. Salida: un informe de SERP de Colombia aquí y otro de Ecuador en since-ecuador, en `informes/`.
4. **Pedido a Since en 11 tandas:** listo y sin enviar en `informes/2026-12-08-pedido-since.md`. Espera el sí y las fechas de Julián (ver sus pendientes).
5. **Fases 2 y 3 del plan, después del veredicto del 10-dic** y con `eq-guardian` por URL: sacar Ecuador del sitio de Colombia (14 puntos, mercados §8.1) y hreflang `es-CO`, `es-EC`, `es-MX` y `x-default` en la home y los servicios (mercados §3). La reescritura de los servicios de Ecuador es de ese repo.
6. **Corregir el mercado viejo:** `.claude/CLAUDE.md` (Quito, Guayaquil y teléfono de Ecuador), `_includes/schema.html` (`areaServed` con Ecuador y Estados Unidos, `contactPoint` y `telefono_ec`) y `llms.txt` línea 22. Lista completa en mercados §8.1.
7. **Fase 4, tema compartido con la paleta nueva:** migrar a `since-tema` (requisitos en `planes/2026-12-02-requisitos-migracion-tema.md`) con logo amarillo y blanco sobre fondo negro, menú y página en blanco, separadores plateados y pie negro. Quitar el naranja `#f59e0b` de `css/pages.css`.
8. **Ficha de Google de Bogotá:** cambiar el teléfono al de la ficha del proyecto, con el sí de Since.
9. **Venezuela:** reforzar `/blog/agencia-de-marketing-digital-caracas/`, sin URL nueva. Miami sigue en espera por riesgo de páginas puerta.

Fuera de la lista de prioridad, sin fecha: enlaces externos (DA 11 frente a 17-31 de la competencia; directorios y medios en `archivo/2026-09-26-caida-home-canibalizacion.md`), paddings internos a tokens `--space-*` (`archivo/2026-10-08-espaciado-uniforme.md`) y service worker para imágenes, CSS y JS como en `C:\dev\sitios\hermes-gamba\sw.js`, después de versionar con `?v=` los 5 archivos CSS/JS locales que no lo llevan.

## Pendientes de Since: 6 datos, dentro del pedido de 11 tandas

1. Plazo de entrega por plan de diseño web.
2. A nombre de quién quedan dominio, hosting y cuentas.
3. Permanencia mínima y aviso.
4. Costo de renovación del primer año.
5. Ficha de Google de Bogotá: categoría, servicios y reseñas.
6. Teléfono de Panamá, si lo consiguen: hoy Panamá está en `areaServed` sin `contactPoint`.
7. Lista de planes de redes nuevos: Since retiró el plan más pequeño (Mercurio) y los precios «desde» pasan al siguiente.

## Pendientes de Julián: 6 decisiones

1. El sí y las fechas para enviar el pedido a Since.
2. **Houston** (`agencia-marketing-digital-houston.html`, enlazada desde `_includes/nav.html`): sale, se redirige o se mantiene con ficha propia. Ningún país decidido la cubre.
3. **Post de Perú** (`_posts/2026-09-03-marketing-digital-peru.md`): igual que Houston.
4. **Pie con enlace a Ecuador:** queda como enlace entre sitios hermanos o se retira (mercados §8.4).
5. **Autores** (`autor/julian-franco`, `autor/sebastian-rincon`): opción A (canonical cruzado y mismo `@id`) u opción B (texto propio con datos de Since). Se propone A.
6. **Precios de web y SEO de 2027:** Since pidió que el equipo los proponga. Julián decide si se suma un estudio de precios al trabajo del 9-dic.

## Mediciones con fecha

| Fecha | Qué se mide | Dónde queda |
|---|---|---|
| 2026-12-03 | Lectura preliminar, sin veredicto: posición y clics del 25-nov al 1-dic contra 26-oct a 1-nov y 2 a 8-nov. Esa ventana cae en los 7 días posteriores al core update de noviembre (terminó el 24-nov, 06:03 PST, según el Search Status Dashboard) | `planes/2026-11-28-caida-core-update-y-gaps-tfidf.md` |
| 2026-12-10 | **Veredicto de la caída** (decisión de Julián del 2-dic): ventana del 2 al 8-dic contra las mismas bases. Solo vale si el «December 2026 core update» (preanunciado el 24-nov) no empezó antes del 8-dic; si empieza, se espera a que termine y pasen 7 días | mismo plan |
| 2026-12-10 | Clics e impresiones de las páginas enlazadas en la ronda de enlazado interno de noviembre (10 sitios). La ronda no dejó línea base en este repo: se compara contra los 28 días anteriores al 7-nov | `.claude/docs/plan-enlazado-interno.md` |

## Mapa de `_plans`

| Ruta | Para qué sirve |
|---|---|
| `HISTORIAL.md` | Una entrada por sesión, lo nuevo al final |
| `ficha.md` | Ficha del cliente para Colombia, Venezuela y Panamá (8-dic) |
| `informes/` | Fichas (hallazgos), estudio de keywords de Colombia, mapa de mercados y pedido a Since, todos del 8-dic |
| `planes/` | Plan vigente: caída de noviembre y gaps TF-IDF |
| `estrategia/` | Mapa de keywords y subtítulos por URL (28-sep) |
| `datos/` | CSV de redirecciones para Cloudflare, keywords crudas (`temas/`) y exportación de cuentas de Facebook |
| `archivo/` | Estado por iniciativa hasta el 28-nov, las 13 bitácoras de sesión (ago a nov) y los dos planes ejecutados el 3-sep (schema y contenido por embudo) |
