# 2026-09-28 — Maquetación de la home, resumen, hero de posts, contrato y evento de WhatsApp

Réplica de los cambios hechos el mismo día en since-ecuador (`since-ecuador/_plans/2026-09-26-revision-visibilidad-organica.md`, rondas 3 a 5), adaptados a la estructura de esta home. Revisado en navegador (Chrome, 1440 px) contra `jekyll serve` local.

## Cambios

- **Los números detrás de nuestro trabajo:** las fichas llevaban `text_center`, que fija `inline-size: min(100%, 720px)` y las apilaba en una columna. Quitada la clase; la sección lleva `.stats` y el texto se centra con `.stats .three_columns > div`.
- **Precios publicados por servicio:** los cinco `.hover` (H3 grandes, efecto de elevación, sin aspecto de tarjeta) pasan a `ul.precios-grid` con `li.precio-card`: fondo #111313, sin borde ni movimiento, nombre, "Desde", precio grande, nota y enlace. Las cifras COP son las mismas que ya estaban publicadas.
- **Párrafos con varios enlaces** ("¿Quieres el detalle por servicio…" y "Ver todas las ciudades…"): tenían `text_center` (`display: grid`), que parte cada enlace en una celda. Nueva utilidad `.parrafo-centrado` (texto centrado, 70ch, margen superior).
- **Servicios de marketing digital para empresas en Colombia:** los párrafos tenían `text-align: start` dentro de un bloque centrado. `.services-individual-intro` pasa a `text-align: center` con `max-width: 60ch` en los párrafos.
- **Resumen (`resumen:` pintado por `_layouts/default.html` entre el hero y el contenido):** quitado de las 17 páginas que lo tenían, todas comerciales (home, 10 ciudades, 6 servicios). Ningún post lo usaba. Criterio: el resumen solo va en contenido informativo que responde una pregunta.
- **Hero de los posts** (`_includes/header.html`): ya no muestra `page.excerpt`, que es el primer bloque del cuerpo y salía dos veces. Queda H1 + "fecha · nombre de la categoría" (de `blog_categories`), centrado (`.hero-services .post-date` en `header.css`).
- **Contrato:** las notas de `_servicios/administracion-redes-sociales.html` y `_servicios/campanas-ads-y-embudos-de-venta.html` decían "El contrato mínimo es de 3 meses"; ahora "Sin permanencia: el contrato es mes a mes." (decisión de Julian para todos los servicios).
- **WhatsApp:** `js/lead-whatsapp.js` envía `whatsapp_click` por defecto; el evento que usaba el sitio antes era `whatsapp_contact`. Añadido `data-wa-event="whatsapp_contact"` al `<body>` de `_layouts/default.html`. Comprobar en GTM (`GTM-M8WXMRJW`) que el activador espera ese nombre.

## Verificación

`JEKYLL_ENV=production bundle exec jekyll build` sin errores (126 páginas); 0 bloques JSON-LD con error; 0 enlaces internos rotos. En navegador: 3 fichas de cifras en fila (376 px), 5 tarjetas de precios, intro centrada, sin `.resumen` en la home, hero del post de Guayaquil con fecha y categoría centradas.

## No aplicado y por qué

- Recorte de la imagen `garantias-since-colombia.avif` (600×1119): en since-ecuador se recortó en el CTA final de la home; aquí la home no la usa y en `/testimonios-de-clientes/` acompaña un bloque de texto largo sin hueco.
- La sección "¿Todavía comparando agencias?" y los grupos "Por ciudad / Por industria" de since-ecuador no tienen equivalente en esta home (aquí las ciudades van en tarjetas por región).
- Durante la sesión había otra sesión con cambios sin commit en este repo (capitalización en 35 archivos, 10:09); los reemplazos se hicieron puntuales, releyendo cada archivo antes de escribir.
