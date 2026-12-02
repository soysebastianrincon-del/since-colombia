# Estado del proyecto Since Marketing Colombia (since-web)

> Actualizado: 2026-11-30 · último commit registrado: d49acad

El sitio está en SEO continuo. Desde el 28-nov hay una pausa de cambios en páginas existentes hasta medir el 3-dic la caída de noviembre (posición media 21,7 → 30,8 tras el core update del 10 al 24-nov y los cambios propios del 6 y 9-nov).

Antes de planear contenido nuevo (post, página de sector, ciudad, schema), revisa `archivo/2026-11-28-estado-por-iniciativa.md`: lista qué URL y qué schema ya existen, para no repetir trabajo ni canibalizar una keyword.

## agenciasincemarketing.com en Cloudflare Pages desde el 2026-10-07

- **Repo y publicación:** rama `main`; Cloudflare Pages (proyecto `since-web`) detrás del proxy de Cloudflare. No se usa Netlify ni GitHub Pages.
- **Redirecciones:** lista de Bulk Redirects de Cloudflare (`datos/cloudflare-bulk-redirects.csv`) y `_redirects` con sintaxis de Pages (`301`, nunca `301!`). Toda redirección nueva va en el CSV, en `_redirects` y en el `redirect_from:` del destino.
- **Medición:** GA4 con `whatsapp_contact` como evento clave desde el 7-oct (lo dispara `js/canales.js` al abrir WhatsApp, commit `352bf19`). Hasta el 4-nov el aviso de cookies arrancaba en denegado y GA4 veía cerca de la mitad de las visitas de Search Console. Search Console: propiedad `https://agenciasincemarketing.com/`, cuenta «seo».
- **Indexación:** `sitemap.xml` con `lastmod` real desde el 10-nov (commit `06492a1`); el aviso a buscadores sale de `C:\dev\apps\indexar-clientes`.
- **Ficha de Google:** existe en Bogotá («Since | Agencia de marketing digital», Cra. 59 #152-52 piso 4). El 7-oct tenía 5,0 con 2 reseñas y un teléfono (301 329 1994) distinto al del sitio (316 052 0942). Sin fichas en EC, VE, PA ni MX.
- **Sitio hermano:** `C:\dev\sitios\since-ecuador`; Guayaquil lleva canonical cruzado.

## En curso: 4 iniciativas; las de Colombia esperan la medición del 3-dic

| Iniciativa | Estado | Siguiente paso | Documento |
|---|---|---|---|
| Caída de noviembre | Diagnosticada el 28-nov, sin cambios en el sitio | Medir el 3-dic. Si no hay recuperación: devolver los H2 del servicio SEO (posición 11 → 50) y «Significado» al title de «Qué es B2B» | `planes/2026-11-28-caida-core-update-y-gaps-tfidf.md` |
| Gaps TF-IDF frente al top 10 en 7 páginas, y bloques tomados de páginas en inglés, portugués, alemán y francés | Pendiente, después del 3-dic | Un tipo de cambio por página y como máximo un tercio de las páginas con clics a la vez. 9 tarjetas en Trello (tablero Juli, etiqueta Since Colombia; enlaces en el plan) | `planes/2026-11-28-caida-core-update-y-gaps-tfidf.md` |
| Since México con diseño nuevo como tema compartido; luego migrar Colombia y Ecuador | Decidido el 2-dic; keywords de México en primera pasada | Chat nuevo con el prompt del plan (§6): estudio de SERP, arquitectura, tema compartido, home y flagship de México | `planes/2026-12-02-mexico-y-rediseno.md` |
| Sección «presencia internacional» (Colombia, Ecuador y México) | Demo aprobada el 2-dic | Implementar en la home y /nosotros/ después del 3-dic, como componente del tema compartido | `planes/2026-12-02-mexico-y-rediseno.md` §5 |

## Pendientes nuestros: 11

1. **Hasta el 3-dic no se toca ninguna página existente.**
2. **Bulk Redirects de Cloudflare:** el 7-oct, 0 de 81 reglas daban 301 y faltaba activar la regla con la lista; después faltó volver a subir el CSV con los 3 destinos con noindex [confirmar si ya se activó y se subió].
3. **GA4:** desmarcar `page_view` como evento clave en el .com (quedó marcado el 7-oct) [confirmar].
4. **Schema `Service` con `geo` por página de ciudad:** `archivo/plan-mejora-schema.md`, punto 9. El plan dice que se añadió el 3-sep y el estado anterior lo daba por pendiente [confirmar contra `_includes/schema.html`].
5. **MOFU y pilares de autoridad:** el estado anterior los daba por pendientes y `archivo/plan-contenido-embudo-cliente.md` dice que se implementaron el 3-sep [confirmar contra `_posts/` antes de escribir nada].
6. **`/autor/julian-franco/` aparece en 2 sitemaps:** sin causa confirmada desde el código.
7. **Houston:** enlazar `/agencia-marketing-digital-houston/` desde el refuerzo de Caracas. Miami sigue en espera por riesgo de páginas puerta.
8. **Venezuela:** reforzar `/blog/agencia-de-marketing-digital-caracas/`, sin URL nueva.
9. **Enlaces externos** (DA 11 frente a 17-31 de la competencia): lista de directorios y medios en `archivo/2026-09-26-caida-home-canibalizacion.md`. Trabajo fuera del repo.
10. **Paddings internos de componentes** a tokens `--space-*` (`archivo/2026-10-08-espaciado-uniforme.md`).
11. **Service worker** para imágenes, CSS y JS, como `C:\dev\sitios\hermes-gamba\sw.js`: antes hay que versionar con `?v=` los 5 archivos CSS/JS locales que no lo llevan (anotado el 2-nov, sin implementar).

## Pendientes de Since: 4 datos para los bloques nuevos, y la ficha de Google

1. Plazo de entrega por plan de diseño web (pedido previsto en el plan del 28-nov).
2. A nombre de quién quedan dominio, hosting y cuentas.
3. Permanencia mínima y aviso.
4. Costo de renovación del primer año.
5. Ficha de Google de Bogotá: categoría, servicios, reseñas y cuál de los dos teléfonos es el correcto.
6. Teléfono de Panamá, si lo consiguen: hoy Panamá está en `areaServed` sin `contactPoint`.

## Mediciones con fecha

| Fecha | Qué se mide | Dónde queda |
|---|---|---|
| 2026-12-03 | Posición y clics del 25-nov al 1-dic contra 26-oct a 1-nov y 2 a 8-nov | `planes/2026-11-28-caida-core-update-y-gaps-tfidf.md` |
| 2026-12-10 | Revisión en Search Console de la ronda de enlazado interno de noviembre | `.claude/docs/plan-enlazado-interno.md` |

## Mapa de `_plans`

| Ruta | Para qué sirve |
|---|---|
| `HISTORIAL.md` | Una entrada por sesión, lo nuevo al final |
| `planes/` | Plan vigente: caída de noviembre y gaps TF-IDF |
| `estrategia/` | Mapa de keywords y subtítulos por URL (28-sep) |
| `datos/` | CSV de redirecciones para Cloudflare, keywords crudas (`temas/`) y exportación de cuentas de Facebook |
| `archivo/` | Estado por iniciativa hasta el 28-nov, las 13 bitácoras de sesión (ago a nov) y los dos planes superados el 3-sep (schema y contenido por embudo) |
