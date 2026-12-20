# Since Colombia: reglas propias de agenciasincemarketing.com

> Congelado: no recibe cambios hasta ser cliente SEO; solo se tocan `_plans` y archivos de contexto (lista en ~/dev/centro/sitios.md). Desde el 2026-12-19.

Antes de trabajar, lee `_plans/ESTADO-DEL-PROYECTO.md` (estado y pendientes) y `_plans/ficha.md` (datos del negocio). Las reglas comunes del equipo están en las skills (protocolo del equipo, `metodo-web`, `redaccion-geo`): no se repiten aquí. Antes de planear contenido nuevo, revisa `_plans/archivo/2026-11-28-estado-por-iniciativa.md` para no canibalizar una keyword o una URL.

## Publicación: Cloudflare Pages desde `main`

- Cloudflare Pages (proyecto `since-web`) detrás del proxy de Cloudflare publica cada push a `main`. No se usa Netlify ni GitHub Pages.
- Redirecciones solo por Cloudflare: lista de Bulk Redirects (`_plans/datos/cloudflare-bulk-redirects.csv`) y `_redirects` con sintaxis de Pages (`301`, nunca `301!`). Toda redirección nueva va en el CSV, en `_redirects` y en el `redirect_from:` del destino.
- Push: solo con el sí de la persona que dirige el trabajo para esta tarea (regla 7 del protocolo del equipo).

## Reglas de código que no están en metodo-web

- **Finales de línea LF.** `.gitattributes` (`* text=auto eol=lf`) los fuerza. Si `git diff` muestra ruido de CRLF, `git add --renormalize .` una vez. En Windows no se usa la herramienta Edit (allí metió bytes NUL y CRLF): se edita con `python3` y `newline="\n"`. En Linux Edit es segura. Comprobación: `grep -c $'\r' archivo` y `tr -cd '\000' < archivo | wc -c` dan 0.
- **`hero:` necesita 5 variantes** (solo páginas sin `tema: componentes`). `_includes/header.html` arma el `<picture>` con `-440`, `-768`, `-1024`, `-1440` y `-1920` del `.avif` base (layouts `general`, `servicios`, `categoria` y `post`; también las tarjetas del blog usan `-440` y `-768`). Sin ellas el hero no se ve. AVIF con Pillow `quality=50, speed=6`. Las imágenes del cuerpo con `<img src>` no las necesitan.
- **`last_modified_at`** alimenta `dateModified` del schema. Solo cambia con contenido real (texto, datos, precios, FAQ) y con la fecha exacta de esa edición; nunca en pases técnicos de todo el sitio (en sep-2026 había 27 posts con la misma fecha puesta en bloque).
- **Tema `since-tema` (desde el 15-dic-2026).** `_layouts/default.html` va sobre `tema-base` del tema, que arma head, cabecera, pie y scripts con los enganches `seo.html`, `schema.html`, `analitica-*.html`, `head-extra.html`, `menu-extra.html` y `pie-extra.html`. Con `tema: componentes` la página se arma con los componentes del tema; sin él lleva la capa `compat`. `head.html`, `nav.html`, `footer.html`, `styles.html` y `scripts.html` ya no se usan.
- **CSS.** `_includes/head-extra.html` carga `css/styles-home.css` en las páginas de componentes y, en el resto, `compat.css` del tema con los módulos viejos de `_includes/css/` dentro de `@layer compat.viejo`.
- **hreflang entre sedes.** `_data/versiones.yml` (mismo archivo en `since-ecuador`) y `_includes/hreflang.html`, activado con `version:` en el front matter. Hoy: home, páginas web y agente de IA con `es-CO`, `es-EC` y `x-default`. México entra cuando `sincemarketing.mx` responda 200 con canonical propio.
- **Teléfonos.** `telefono` y `telefono_visible` en `_config.yml`; Venezuela y Panamá se atienden con el de Colombia (`areaServed` CO, VE y PA en el `contactPoint`).

## Dónde vive cada elemento SEO (escrito leyendo el código)

| Elemento | Archivo | Nota |
|---|---|---|
| title, description, canonical, Open Graph, hreflang | `_includes/seo.html` | reemplaza al `seo.html` del tema; hreflang desde `_includes/hreflang.html` |
| Schema | `_includes/schema.html` | `Organization` con `areaServed` Colombia, Venezuela y Panamá |
| Sitemap, `robots.txt`, feeds, 404 | `sitemap.xml`, `robots.txt`, `feed.xml`, `servicios-feed.xml`, `404.html` | plantillas propias, sin plugin de sitemap |
| Analítica | `_includes/analitica-head.html` y `analitica-body.html` | GTM `GTM-M8WXMRJW` y, desde el 18-dic-2026, `GTM-W2BKP4KM` (cuenta de Sebastián: GA4 `G-217EQ9X91C`, Clarity `zv8srhuied`) |
| Buscador | `_includes/buscador-*.html`, `_data/buscador.yml` | |

## Front matter

- **Post:** `layout: post`, `title` (50-60), `description` (150-155), `h1`, `category` (`estrategias-marketing` o `casos-estudio`), `author`, `date`, `hero`, `jpg`, `alt`, `tags`, `sitemap`, `related_services`, `related_categories`.
- **Servicio** (`_servicios/`): `layout: servicios`, `title`, `description`, `h1`, `hero`, `jpg`, `excerpt`, `testimonios`, `sitemap`.
- **Ciudad** (raíz, `publicidad-digital-[ciudad].html` y `marketing-digital-[ciudad].html`): `layout: general`, `title`, `description`, `hero`, `h1`, `excerpt`, `canonical`.

## Reglas de contenido de este cliente

- **Mercado:** Colombia, Venezuela y Panamá. Ecuador y México tienen sitio propio y se enlazan como sedes, nunca como filiales; ningún texto ofrece el servicio en Ecuador (decisión del 8-dic-2026).
- **Nunca descuentos ni promociones.** Tono directo, conversacional y orientado a resultados, con datos concretos; nada corporativo ni genérico.
- **Paleta de marca:** la de `since-tema` (negro, blanco roto, plata y amarillo `#FFC302`).
- **No tocar** `/servicios/posicionamiento-web-seo/` ni «Qué es B2B» antes de la lectura del 2027-01-07.
