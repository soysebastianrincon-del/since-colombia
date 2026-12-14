# 2026-11-18 — «Qué es B2B»: snippet y enlace a /servicios/

**URL:** `/blog/que-es-b2b-significado-ejemplos-colombia/`
**Archivo:** `_posts/2026-07-13-que-es-b2b-significado-ejemplos-colombia.md`

## Tarea pedida

- Reescribir el title y la meta description para que respondan «qué es B2B» con una definición corta.
- Añadir un enlace del post hacia `/servicios/` dentro del texto.

Datos de GSC que la motivaron (los pasó el usuario): impresiones 1.355 → 2.520, clics 5 → 0, posición 12,2 → 8,4. La consulta «b2b» tiene 643 impresiones, posición 5,2 y 0 clics.

## Qué encontramos: ya estaba hecha, pero no completa

El 2026-11-09 Juan Camilo ya había hecho la mayor parte (commit `0be4277` «SEO: define B2B en el snippet y enlaza los servicios», ya en `origin/main`):

| Criterio | Estado al revisar | Detalle |
|---|---|---|
| Title empieza con «Qué es B2B» | ✅ Ya cumplía | «¿Qué es B2B? Venta entre empresas y ejemplos en Colombia» (56 caracteres). |
| Meta da la definición en la primera frase | 🟡 Cumplía a medias | La primera frase sí definía B2B, pero la meta tenía **158 caracteres**. `_includes/head.html` corta con `truncate: 155`, así que Google y las redes recibían «…en qué se diferencia del ...», sin «B2C». |
| Enlace a `/servicios/` dentro del texto | ✅ Ya cumplía | Párrafo 3 de la introducción, con el texto «servicios de marketing digital» (no solo en menú ni en botones). |

## Qué completamos

Se acortó la meta description de 158 a **144 caracteres**, sin cambiar la definición:

- Antes: «B2B significa business-to-business: una empresa vende a otra empresa. Conoce ejemplos en Colombia, cómo funciona este modelo y en qué se diferencia del B2C.» → se publicaba cortada en «del ...».
- Después: «B2B significa business-to-business: una empresa vende a otra empresa. Conoce ejemplos en Colombia, cómo funciona y en qué se diferencia del B2C.»

No se tocó el title ni el enlace porque ya cumplían. Tampoco `last_modified_at`: es un cambio solo de meta, no de contenido.

## Verificación

En el servidor local (`http://127.0.0.1:4000/`), leyendo el DOM:

- `<title>`: «¿Qué es B2B? Venta entre empresas y ejemplos en Colombia» (56).
- `meta description` y `og:description`: la nueva, 144 caracteres, completa, sin «...».
- Enlace a `/servicios/` dentro de un `<p>` del contenido, fuera de nav/header/footer: «servicios de marketing digital».
- `git diff`: un archivo y una línea, sin CRLF.

## Pendiente / cómo medir

- Hacer deploy (commit + push a `main`).
- Comparar en GSC desde el **2026-11-09** (fecha del cambio de title), no con periodos anteriores. Darle 3-4 semanas antes de volver a cambiar el title, para poder atribuir el resultado.
