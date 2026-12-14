# 2026-09-17 — Fase 4: accesibilidad técnica y validación HTML

Plan: `_plans/sofi/fase-4-accesibilidad-validacion-cierre.md` (eliminado al completarse; ver `_plans/history/informe-plan-seo-tecnico-since-2026-09-17.md`). Sin commit (Sofi hace commit al terminar las 4 fases). No se tocó GTM, la redirección hacia la página con `noindex` ni `_site/` versionado (solo se regenera con `jekyll serve`).

## 4.1 Fallos exactos (local, http://127.0.0.1:4000/)
Herramienta: **axe-core 4.10.3** (el motor que usa Lighthouse 12) inyectado en Chrome, ejecutado solo con las reglas que puntúan en la categoría Accesibilidad de Lighthouse, iframe de 412 px (móvil) y verificación extra a 1366 px.

| URL (score CSV) | Fallos encontrados | Componente |
|---|---|---|
| `/contacto/` (90) | `color-contrast` CTA WhatsApp blanco sobre #25D366 (1,98:1); `frame-title` iframe de Google Maps; `heading-order` h1→h3 (cifras) | `contacto.html`, `pages.css` |
| `/blog/casos-estudio/`, `/blog/estrategias-marketing/` (94) | `heading-order` h1→h3 y h2→h4; `link-name` `<a href="/blog/">` vacío | `_layouts/categoria.html` |
| `/nosotros/` (94) | `color-contrast` nombre del equipo #525151 sobre #1c2030 (2,04:1); `heading-order` h1→h3 | `pages.css` (`.equipo-card-content`), `nosotros.html` |
| `/servicios/agente-ia-ventas/` (94) | `color-contrast` dorado #ddb308 sobre #f8f6f2 (1,84:1) en cifras, etiqueta del banner y kicker; precio tachado (3,32:1); `heading-order` h3→h5 | `agente-ia-ventas.css`, `pages.css`, `_servicios/*` |
| `/servicios/creacion-paginas-web/`, `/servicios/posicionamiento-web-seo/` (94) | `color-contrast` kicker dorado sobre #edebe8 (1,82:1, estilo en línea); `heading-order` h3→h5 (precio en `<h5>`) | `_servicios/*`, `pages.css` |
| `/recursos-gratuitos/` (96) | `color-contrast` `.recurso-badge` #797b84 sobre #283b44 (2,76:1) | `recursos.css` |
| `/politicas-cookies/` (96) | `color-contrast` filas pares de tabla: texto #fefefe sobre fondo #f3f3f3 (1,1:1, ilegible) | `universal.css` (`table`) |
| `/` (98) | `heading-order` h2→h4 (testimonios y regiones) | `index.html` |
| `/autor/*` (98) | `heading-order` h2→h4; `landmark-one-main` (sin `<main>`) | `autor/*.html`, `_layouts/default.html` |
| `/blog/agencia-marketing-digital-guayaquil-ecuador/` (98) | `heading-order` h2→h4 | post (HTML dentro del .md) |

Hallazgo transversal: `<main>` no estaba en el layout. 22 páginas lo usaban a mitad de página (`<main class="space-services">`) y posts, categorías y autores no tenían ninguno.

## 4.2 Correcciones
**Reutilizables (CSS)**
- `critical.css`: token `--color-primary-dark: #7d6300` (5,3:1 sobre #f8f6f2 y 4,8:1 sobre #edebe8). Utilidades `.h3` y `.h4` = apariencia de encabezado para usar el nivel semántico correcto sin cambiar el diseño (en línea → sin CLS).
- `pages.css`: CTA WhatsApp con texto `--color-dark` (9,5:1); `.implementacion-banner__label` y nuevo `.paquete-kicker` con `--color-primary-dark`; `.precio-antes` opacidad 0,5→0,7; `.valor h5` → `.valor .valor__precio`; nombres del equipo `--text-primary`; `.experience-item :is(h3,.h3)`; `.categories-container h3:not(.h4)`.
- `agente-ia-ventas.css`: cifras `.agitacion-stat strong` con `--color-primary-dark`. `recursos.css`: badge #b8bcc6 (6,1:1). `universal.css`: filas pares de tabla `color-mix(in srgb, currentColor 8%, transparent)` (legible en fondo claro y oscuro); `.three_columns :is(h4,.h4)`.

**Plantillas / HTML**
- `_layouts/default.html`: **un único `<main id="contenido">`** (hero + contenido; nav y footer fuera). Botón subir: `aria-label`/`title` "Volver arriba"; SVG decorativos con `aria-hidden="true" focusable="false"`.
- `<main>` interno → `<section>` (misma clase) en `index.html`, `servicios.html`, `contacto.html`, 10 páginas de sector y 9 de ciudad; `_layouts/legal.html` `<main>` → `<div>`. Ningún CSS/JS apuntaba al elemento `main`. `landing-leadsy.html` (sin layout) no se tocó.
- `_layouts/categoria.html`: título repetido `<h3>` → `<p class="h3">`; tarjetas `<h4>` → `<h3 class="h4">`; eliminado el `<a href="/blog/">` vacío.
- `contacto.html`: cifras `<h3>` → `<p class="h3">`; `title` en el iframe del mapa; SVG de las 3 opciones con `aria-hidden`.
- `nosotros.html`: "Comprometidos con tus resultados" `<h3>` → `<h2 class="h3">`.
- `index.html` (7), `autor/*.html` (2), post Guayaquil (1): `<h4>` → `<h3 class="h4">`.
- `_servicios/` (creación web, SEO, agente IA): precios `<h5>` → `<p class="valor__precio">` (10); kicker en línea → `<p class="paquete-kicker">` (12).

## 4.3 Validación HTML (Nu Html Checker `vnu-jar` 23.4.11, local sobre `_site/`)
Primera pasada por plantilla (default `/`, general `/contacto/` y `/nosotros/`, servicios, post, categoría, legal, ciudad) → errores reales corregidos:
- `<source srcset="x.avif" sizes="…">` sin descriptores `w` (16 en `_includes/header.html`): se quitó `sizes` (sin `w` no tenía efecto).
- `<style>` dentro de `<body>` (cookie banner, todas las páginas): CSS movido a `_includes/css/cookie-banner.css`, incluido en el `<style>` del `<head>` (`styles.html`) y en `landing-leadsy.html`. Verificado visualmente igual.
- `<p>` anidado en el hero de posts: `page.excerpt` automático de Jekyll ya trae `<p>` → `{{ page.excerpt | strip_html | strip }}`.
- `404.html`: los enlaces salían literalmente como `href=" tel:+57{{site.telefono}}"` (Liquid no interpola dentro de un literal) → `capture` + `strip`. Ahora `tel:+573160520942`, `https://wa.me/573160520942`, `mailto:contacto@…`.
- `gracias.html`: `<li>` dentro de `<div>` → `<ul class="contact_info">`.

Pasada final sobre **86 páginas** (todas las de `_site/` sin meta refresh): **0 errores HTML**, salvo 1 documentado fuera de alcance:
- `itemprop` sin `itemscope` en `/blog/seo-para-agencias-marketing-colombia/` → microdata, pertenece a `plan-mejora-schema.md`.

Advertencias/falsos positivos documentados (no se corrigen): el validador CSS de vnu no soporta CSS anidado, `rotate`, `translate` ni `size-adjust` (CSS moderno válido); "Section lacks heading" / "Article lacks heading" (informativas); barra final en elementos vacíos (`<meta … />`, informativa).

## Verificación
- axe-core (reglas de Lighthouse) tras los cambios: **0 fallos** en las 13 URLs del CSV + `/gracias/`, `/404.html`, un post y 13 URLs de otras plantillas (servicios, ciudad, sector, blog, branding, casos de éxito, testimonios, términos, redes, ads). A 1366 px: 0 fallos en contacto, SEO, nosotros y cookies.
- Orden de encabezados en todo `_site/` (script propio): 0 saltos. `<main>`: exactamente 1 en cada página no-redirect.
- CLS (PerformanceObserver, iframe 412/1366) en `/contacto/`, `/`, `/servicios/posicionamiento-web-seo/`, `/blog/casos-estudio/`, `/nosotros/`: 0,000.
- Revisión visual: cifras de contacto, tarjetas de categoría (ancho 270 px, sin el 16ch), cookie banner.
- Copia de los originales de esta fase en la VM de Cowork (`~/fase4-backup`, temporal).

## 4.4 Pendiente (requiere deploy / cuentas)
- Correr la misma herramienta del CSV sobre las 82 URLs en producción y guardar `lighthouse-report-AAAA-MM-DD-despues.csv`.
- Línea base "antes" ya calculada del CSV (83 filas, 1 sin datos): Performance **69,9** · Accesibilidad **99,2** · Best Practices **100** · SEO **90,1** · URLs con CLS > 0,1: **69** · LCP > 2,5 s: **60** · TBT > 200 ms: **29** · Accesibilidad < 100: **13**.
- Search Console 28 días después del deploy (Core Web Vitals y "Páginas" 404/redirecciones).
- Crear `log/AAAA-MM-DD-cierre-plan-seo-tecnico.md` con la tabla antes/después.

## Visto de paso (fuera de alcance, para el equipo)
- `nosotros.html`: descripción de María Camila termina en "inspiran y行动." (caracteres chinos) → contenido.
- `_includes/blog-post-card.html` tiene concatenados otros includes (slider de categoría, breadcrumbs con un `<style>`, CTA); en `/blog/` solo se renderiza la tarjeta y el `<style>` no llega al HTML, pero conviene limpiarlo.

## Verificación integral posterior (misma fecha, tarde)
- axe-core sobre las **86 páginas reales** de `_site/`: 0 fallos. 4 posts dieron contraste falso positivo en la corrida paralela (axe corrió antes de cargar la hoja asíncrona); repetidos con 3 s de espera: 0.
- `landing-leadsy.html` (noindex, fuera del CSV) tenía 2 fallos reales → corregidos: `role="img"` en los 4 bloques de estrellas con `aria-label` y `.logos p` de `--ink-faint` (#9e9e9e) a `--ink-soft` (#4a4a4a).
- vnu sobre 86 páginas: 1 error (itemprop → schema). Solo 1 aviso "Section lacks heading" viene de los `<main>` convertidos a `<section>`.
- Script de comprobación de fases 1–3 sobre `_site/`: 37 páginas de redirección = 37 reglas de `_redirects` (+`/QUICK_START/` como 404), 0 destinos erróneos, 0 cadenas; 0 enlaces/recursos internos rotos; 0 enlaces internos hacia redirecciones; sitemap 77 URLs sin redirecciones ni duplicados; 40/40 heros de post con `srcset` + `fetchpriority`; CLS 0,000 en 14 URLs × 2 anchos.
- Visto: 4 `og:image`/`twitter:image` apuntan a archivos inexistentes (home, Zipaquirá, gracias, un post) — meta tags, fuera de alcance, preexistente.
- Se eliminó `.git/index.lock` (0 bytes) creado por un `git status` de esta sesión que no pudo borrarse; habría bloqueado el commit.
