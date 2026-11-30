# 2026-11-07 — Encabezados H1–H3 con keyword

## Contexto
Regla de Juli: cada H1–H3 lleva una keyword real, distinta en cada encabezado de la misma URL y elegida por intención de búsqueda. Leídos en orden, los encabezados cuentan la oferta. Se reescriben las fórmulas prohibidas ("Por qué elegir…", "Contexto:", "Testimonio:", "Tu siguiente paso", "¿Listo…?", "Conoce…", "Todo lo que necesitas saber…", "El equipo que va a atender tu cuenta", "Resultados típicos…") y los encabezados sin keyword. Ningún encabezado ofrece algo gratis. Complementa el mapa de keywords del 2026-09-28 (`_plans/2026-09-28-mapa-keywords-subtitulos.md`).

## Datos
GSC query × página, 90 días (2026-08-09 a 2026-11-07), 500 filas. Se mantienen en los encabezados las queries que ya ganan las URLs: "agencias de publicidad" (Bogotá, pos. 6), "manejo de redes sociales" (pos. 7), "manejo de redes sociales precios colombia" (pos. 3), "servicios de posicionamiento web" (pos. 7), "agencia de identidad corporativa" (pos. 12), "agencia de ia en colombia" (pos. 13), "¿qué es la regla 3-3-3 en marketing?" (pos. 3), "que es b2b/b2c" (pos. 7–10).

## Cambios (291 encabezados en 54 archivos)
- **Sectores (10 páginas, 8–16 por página):** los H3 de argumentos, "Resultados típicos" (ahora con la cifra que ya estaba en el párrafo, p. ej. "Costo por lead calificado en inmobiliarias: entre 25% y 40% menos"), "El equipo que va a atender tu cuenta", los H2 "¿Listo…?" y el H2 de cierre.
- **Clínicas:** se quitan de los encabezados "agencia de marketing médico" y "marketing para médicos" (keyword de otro sitio); quedan "marketing para clínicas", "consultorios" y "sector salud".
- **Ciudades (9 páginas):** "Por qué elegir Since…" → "Qué gana tu empresa con una agencia de marketing (digital) en [ciudad]"; "También hacemos… en ciudades cercanas" → "… en ciudades cercanas a [ciudad]"; H3 sin keyword de Cali, Medellín, Bogotá, Tunja, Zipaquirá, Villavicencio, Manizales y Barranquilla.
- **Home, contacto, nosotros, servicios, testimonios, recursos, blog y autores:** casos con su cifra, regiones con keyword, H1 de contacto y nosotros, "+57/6+/100%" del blog pasan a `<p class="h3">`. Autor: "consultor SEO" → "especialista SEO".
- **Servicios (6):** procesos con keyword, "Guía gratuita de…" → "Guía de…", "Por qué elegir Since como agencia SEO en Bogotá" → "Agencia SEO en Bogotá…", agente IA sin "14 días gratis" ni "demo" en el encabezado.
- **Posts (16):** "Contexto:", "Testimonio:", "Qué sigue…", "Tu siguiente/próximo paso", "Objetivos 2025", "Quién es Haskell", H3 "En Google Ads/En redes…" de la regla 3-3-3.
- **Plantillas:** `_layouts/post.html` ("Servicios de marketing digital relacionados con este artículo"), `_includes/blog-related-posts.html` y `blog-post-card.html` ("Más artículos de marketing digital").

No se cambiaron URLs, titles, metas, cuerpo ni `last_modified_at`. Ediciones de una línea con LF preservado.

## Sin tocar (y por qué)
- Legales, 404, gracias, buscar, `landing-leadsy` y los posts con `noindex`/`sitemap: false`.
- Preguntas exactas que la gente busca: "¿Qué es B2B/B2C y qué significa?", "¿Qué es la regla 3-3-3…?".
- Nombres de caso y de persona (Haskell Venezuela, Holographic Ecuador, Dra. Jazmín Landazábal, Julián Franco), etiquetas de comparación ("Sin agente de IA", "Sin pauta profesional") y preguntas de FAQ.
- H3 de pasos, fases y errores de los posts que ya llevan el término del tema (p. ej. "Optimización de pujas", "Error 1: medir métricas incorrectas").

## Pendientes
- `servicios.html` y `/blog/` muestran "+57 clientes"; el resto del sitio dice +70 (unificado el 2026-09-28). No se tocó el cuerpo.
- Tarjeta Haskell Venezuela de la home: el cuerpo dice "ROAS superior al 5%" y la cifra destacada dice 5x. El encabezado usa 5x.
- Agente IA: la prueba de 14 días sin pago sigue en el cuerpo (decisión del 2026-09-28). El encabezado ya no dice "gratis". Confirmar con Juli si se mantiene.
- `/recursos-gratuitos/`: la URL y el botón "Descargar gratis" siguen. Solo cambiaron los encabezados.
- Medir en GSC a las 3–4 semanas con las mismas dimensiones.
