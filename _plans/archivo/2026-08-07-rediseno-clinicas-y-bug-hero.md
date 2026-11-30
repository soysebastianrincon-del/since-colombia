# 2026-08-07 (sesión 3) — Rediseño de la landing de clínicas + bug de hero en las 10 páginas de sector

## Contexto
El usuario revisó `marketing-digital-para-clinicas-y-consultorios.html` en vivo y reportó: sin imágenes en el hero, layout feo con imágenes mal encajadas, y pocos CTAs (mucho scroll para encontrar el botón de compra).

## Hallazgo grave: imágenes mal reutilizadas
Al inspeccionar visualmente (vía PIL, convirtiendo los `.avif` a `.png` para poder verlas) las imágenes que se habían duplicado como "genéricas" en la sesión anterior, se descubrió que varias NO eran genéricas:
- `resultados-pauta.avif` (usada en clínicas) = screenshot real de un anuncio de Instagram de una clínica cliente (@dra_flor_arias, campaña de "renovación de piel post-vacaciones"), con la interfaz de Instagram visible.
- `resultados-since.avif` (usada como HERO de la página de e-commerce) = screenshot real de un anuncio de Instagram de otra clínica cliente, con fotos de antes/después de Botox.
- `marketing-digital-since-colombia`, `campanas-embudos-since-colombia`, `paginas-web-agencia-marketing-digital-since-1440`, `seo-posicionamiento-web-agencia-marketing-digital-since-1440`, `servicio-branding-agencia-marketing-digital-since-1024`, `administracion-redes-sociales-agencia-marketing-digital-since-1024`, `agente-ia-ventas-agencia-marketing-digital-since-1024`, `mascota-since-marketing-digital`, `agentes-marketing-since` = todas parte de una serie ilustrada de "astronauta" que Since usa específicamente para sus propias páginas de servicio (SEO, branding, redes, IA ventas). Visualmente llamativas pero fuera de tema para una landing de "marketing para tu clínica/restaurante/etc.".
- `agencia-marketing-digital` / `agencia-marketing-digital-1024` = foto de stock de un planeta/espacio, sin relación con marketing.

Lección: el nombre del archivo NO es señal confiable de que una imagen sea genérica/reutilizable en este repo — hay que verificar el contenido visual antes de duplicar una imagen para un contexto nuevo. Corregido: `img/marketing-digital-para-ecommerce-hero.avif` (y sus variantes) ahora usa `campanas-embudos-since.avif` (gráfico genérico de marketing digital) en vez del screenshot de Botox.

## Bug técnico real detrás de "no veo el hero"
`_includes/header.html` arma automáticamente un `<picture>` de hero (fuera del `{{ content }}` de la página, para layouts `general`/`servicios`/`categoria`) usando `page.hero` con 5 variantes de ancho: `{{ page.hero | replace: '.avif', '-440.avif' }}`, `-768`, `-1024`, `-1440`, `-1920`. Las páginas de ciudad reales (ej. `publicidad-digital-medellin.html`) tienen 6 archivos por imagen de hero: el base + esas 5 variantes. Al crear las 10 páginas de sector solo se duplicó el archivo base — las 5 variantes no existían, así que el `<picture>` del header hacía 404 silenciosamente y el hero quedaba en blanco. Esto NO tenía nada que ver con las animaciones JS (`.scroll-animations`/`.animate-element`), que también se revisaron y ajustaron por seguridad (ese mecanismo pone `opacity:0` por defecto y depende de un IntersectionObserver en JS — si el JS no corre, el contenido queda invisible; se sacó esa dependencia del hero y el CTA principal para que no dependan de JS bajo ninguna circunstancia).

**Corregido:** se generaron con PIL (redimensionado proporcional, sin recorte forzado ya que `.hero-background` usa `object-fit: cover` en CSS) las 5 variantes responsive para las 10 imágenes de hero de sector — 60 archivos en total. Documentado en `.claude/CLAUDE.md` como convención obligatoria para evitar que se repita.

## Rediseño de clínicas (piloto)
- Quitadas las clases `scroll-animations`/`animate-element`/`slide-from-*` del hero y del primer highlight-card (contenido crítico arriba del pliegue no debería depender de JS para ser visible).
- Sacadas las imágenes de las tarjetas `.hover` y `.three_columns` (esas clases no tienen soporte CSS para imágenes en el sitio real, se veían aplastadas).
- Imagen de "resultados" reemplazada (ya no es el screenshot de Instagram) y movida a un `<figure class="wrapper">`, patrón ya usado en los posts del blog.
- Agregadas 4 imágenes de contenido nuevas en componentes reales del sitio (`team-img-card` dentro de `.highlight-card`, `.image-container` dentro de `.two_columns_left`, `<figure class="wrapper">`): sección "Así trabajamos tu estrategia", segundo highlight-card con imagen de ROI, highlight-card de "el equipo que atiende tu cuenta", figura de proceso antes del formulario. Total: hero + 6 imágenes de contenido.
- Agregados 4 CTAs (`{% include button.html %}`, todos apuntan a WhatsApp) repartidos: fin del hero, primer highlight-card, sección "así trabajamos", banda dedicada después de "cómo nos diferenciamos", y uno más junto al formulario final. Nota: el sitio ya tiene un botón flotante de WhatsApp sitewide (`_layouts/default.html`, `.whatsapp-float`) presente en todas las páginas sin necesidad de scroll — se lo mencioné al usuario como refuerzo, no como sustituto de los CTAs inline.

## Pendiente
- Las otras 9 páginas de sector tienen el mismo problema de imágenes fuera de tema (serie de astronauta) y el mismo layout roto (imágenes en `.hover`/`.three_columns`) que tenía clínicas antes de este rediseño. El bug de variantes responsive del hero ya se corrigió para las 10 (técnico, bajo riesgo). El rediseño completo de contenido/layout de las otras 9 está pendiente de que el usuario apruebe el resultado de clínicas.
