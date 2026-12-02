> Estado: vigente (2026-12-02). Faltan 4 decisiones de Julián (sección 1)

# Qué falta antes de pasar Colombia y Ecuador al tema `since-tema` (2026-12-02)

Inventario hecho el 2-dic sobre `since-tema` v0.2.0, `since-web` (`bdb936d`) y `since-ecuador` (`3de099e`), solo con lectura del código. Confirma la prueba anterior del 2-dic: si Colombia pasara entero a `tema-base`, cambiarían el H1 de 85 páginas, el JSON-LD de 43, la description de 25, el title de 3 y el canonical de 1, y desaparecería GTM. Contrato vigente del tema: `since-mexico/_plans/estrategia/04-TEMA-COMPARTIDO.md`.

**Conclusión:** el tema hoy sirve para México y para la sección «presencia internacional». Para alojar Colombia y Ecuador sin tocar URL, title, description, H1, contenido, schema ni enlaces, le faltan puntos de enganche, unos 15 componentes y una red de seguridad que compare el antes y el después de cada página.

## 1. Cuatro decisiones pendientes antes del primer lote

| # | Decisión | Por qué hace falta | Recomendación |
|---|---|---|---|
| D1 | **Qué hacer con el HTML del cuerpo de las páginas.** Colombia usa 203 clases propias en páginas y servicios (`wrapper`, `two_columns`, `highlighted-title`, `tarjetas-3col`…), salidas de unas 6.700 líneas de CSS; Ecuador, las mismas familias. Ninguna existe en `tema.css` | Sin ellas, el cuerpo se ve roto. Reescribir el HTML de 34 páginas `general` (Colombia) y 23 (Ecuador) pone en riesgo «contenido idéntico» | **Capa de compatibilidad:** las clases viejas se rediseñan dentro de un `@layer compat` del tema con los tokens nuevos. El HTML del cuerpo no cambia ni un byte y el diff sale limpio. La otra vía (reescribir el HTML) queda para después, página por página |
| D2 | **Cómo se arma un lote si un layout sirve a varias plantillas.** `general` mezcla /nosotros/ con ciudades, sectores, contacto, blog/index y autores (34 páginas en Colombia, 23 en Ecuador). Cambiar `layout:` en una página cambia `page.layout`, y con él el hero, el schema y el índice del buscador | La regla «un lote = un layout» del contrato no permite empezar por home y /nosotros/ | **Marca por página** (`tema: true` en el front matter): el layout del sitio dibuja la versión nueva solo en las páginas marcadas, sin cambiar su `layout:`. Cada lote es la lista de URL marcadas, y añadir esa clave no toca contenido |
| D3 | **Selector de país en el pie.** Añade enlaces salientes a Ecuador y México (cuando `lanzado: true`) en todas las páginas | Los enlaces internos no cambian, pero el pie sí cambia | Va solo en la home y en /nosotros/, con la sección «presencia internacional» ya aprobada. El resto del pie se queda con sus enlaces de hoy |
| D4 | **Build en la cuenta de Cloudflare de Since** (Julián decidió el 2-dic que los tres sitios van allí). **Build de Colombia.** El comando de build de Cloudflare Pages no está en el repo y nadie probó si el `bundle install` ve `BUNDLE_GITHUB__COM` | Sin eso, Colombia no puede leer la gema privada | Probar primero con México (paso 4). Si Cloudflare falla, build en GitHub Actions + `wrangler pages deploy`, como cambio aparte y nunca junto a un lote |

## 2. Lo que le falta al tema v0.2.0 (trabajo nuestro, sin tocar los sitios)

1. **Hero con H1:** un include que lea `h1`, `excerpt`, `button` y `hero_cta_*` y arme el `<picture>` de 5 tamaños AVIF con `fetchpriority`. Hoy `tema-base` no dibuja ningún H1. Los textos fijos del hero de la home y de las categorías del blog se pasan como parámetros, copiados tal cual.
2. **Puntos de enganche en `tema-base`:** atributos del `<body>` (`data-wa-*`, que lee `canales.js`), atributos del `<main>` (`data-pagefind-body`), scripts al final del body, CSS por página (slider en /nosotros/, recursos, agente IA, generador de WhatsApp), banner de cookies y compresión opcional con `compress`.
3. **`data-pagefind-ignore`** en la cabecera, el pie y el WhatsApp flotante del tema. Sin eso, el índice del buscador se llena de menú.
4. **Menú con submenús** leído de `_data/menu.yml`, que reproduzca los enlaces de hoy (Colombia: 6 servicios, 11 ciudades, sectores, casos y blog; Ecuador: 4 desplegables, unos 22 enlaces) y la lupa del buscador.
5. **Pie configurable:** redes, créditos (juli.com.co solo en /contacto/ en Ecuador), ficha de Maps y reseña (Colombia).
6. **Componentes con los mismos parámetros que hoy:** FAQ (`page.faq`/`faqs`, `faq_titulo`), testimonios con imagen y en video (el VideoObject tiene que salir igual), logos y slider, formulario de Kommo diferido, `equipo-card`, `otras-ciudades`, mapa, `button.html` (137 usos en Colombia, con `data-location`) y `enlace-contacto`.
7. **Blog:** migas, posts relacionados, tarjeta con microdatos, caja de autor (`_data/authors.yml`), categorías, compartir, aside y fuente preferida.
8. **Medición:** el tema no carga gtag si el sitio usa GTM, y su botón de WhatsApp no duplica el evento que ya cuenta `canales.js`.
9. **Errores del tema:** `tema/precio.html` rompe el build sin `_data/precios.yml` y escribe «1150,000» con cifras de un millón o más; `legal.html` quedaría con dos `<main>`; `tema.css` bloquea el render y no lleva `?v=`; [confirmar] que `roboto-latin.woff2` trae los ejes `wdth` y `wght` que usa Colombia.

## 3. Preparación de Colombia y Ecuador al arrancar su primer lote

- `seo.html`, `schema.html`, `analitica-head.html` y `analitica-body.html` propios, con el bloque actual de `head.html` copiado tal cual (GTM `GTM-M8WXMRJW` en Colombia y `GTM-KMQGBW4K` en Ecuador, con Consent Mode v2). `html_lang` con el valor que hoy imprime `<html>`, dejando `lang: es`.
- Claves del tema en `_config.yml` (`pais`, `moneda`, `whatsapp_numero`, `wa_mensaje`, `separador_miles`, `pie_texto`) y `_data/menu.yml`, `legales.yml` y `precios.yml`.
- Gemfile con `gem "since-tema", git:, tag:` y `theme: since-tema`. En Ecuador, el secret en el `env` de `setup-ruby` del workflow. Ecuador está en Jekyll 4.3.4 y Colombia en 4.4.1; los dos sirven.
- Revisión a mano de las páginas con código propio: la home, /nosotros/, /recursos-gratuitos/, el agente IA, `blog/index`, las páginas de autor y el generador de WhatsApp. `landing-leadsy.html` queda fuera de la migración.

## 4. Script que compara title, H1, schema y enlaces antes y después de cada lote

Un script que construya el sitio con y sin el lote y compare, URL por URL: title, description, H1, canonical, robots, JSON-LD normalizado (incluido el que va dentro del cuerpo en 14 páginas de Ecuador), el conjunto de enlaces internos, el texto visible, GTM y los `data-location`. Un lote solo se publica con diferencia cero en todo eso. Sin esta herramienta, la regla «solo cambia la presentación» no se puede comprobar.

## 5. Orden: decisiones, tema v0.3.0, veredicto del 10-dic y primer lote

1. Decisiones D1 a D4.
2. Tema v0.3.0 con la sección 2 y el script de la sección 4, probado en copias locales de los dos sitios, sin push.
3. Veredicto de la caída el 10-dic (`2026-11-28-caida-core-update-y-gaps-tfidf.md`).
4. Primer lote (home y /nosotros/ de Colombia) con su línea base de Search Console y su fecha de medición a 28 días.
