# CLAUDE.md - Archivo Maestro de Skills para Since Marketing

> **Leer primero:** `_plans/ESTADO-DEL-PROYECTO.md` (skill global `estado-proyecto`): qué está en curso, los pendientes y la próxima medición. Antes de planear contenido SEO nuevo (posts, páginas de sector, ciudades, schema), revisa también `_plans/archivo/2026-11-28-estado-por-iniciativa.md` para no repetir trabajo ni canibalizar keywords o URL que ya existen.
> Al terminar una sesión con cambios: una entrada al final de `_plans/HISTORIAL.md` y el estado al día.

## Descripción del Proyecto: Since Marketing

Since Marketing es una agencia de marketing digital especializada en estrategias de crecimiento para empresas en Latinoamérica. El sitio web está desarrollado con Jekyll y alojado en `https://agenciasincemarketing.com`.

**Servicios principales:**
- **Administración de Redes Sociales** → `/servicios/administracion-redes-sociales/`
- **Campañas Ads y Embudos de Venta** (Google Ads, Meta Ads, LinkedIn Ads) → `/servicios/campanas-ads-y-embudos-de-venta/`
- **Posicionamiento Web SEO** → `/servicios/posicionamiento-web-seo/`
- **Creación de Páginas Web** (Landing, Corporativa, E-commerce) → `/servicios/creacion-paginas-web/`
- **Branding** (Brandbook y Manual de Marca) → `/servicios/branding/`

**Cobertura geográfica:**
- Colombia (principal): Bogotá, Medellín, Cali, Bucaramanga, Manizales, Tunja, Zipaquirá
- Ecuador: Quito, Guayaquil
- Venezuela
- Panamá

**Contacto:**
- Email: contacto@agenciasincemarketing.com
- Teléfono CO: 3160520942
- Teléfono EC: +593995171362
- Teléfono VE: +584141489073

**Estructura del sitio:**
- `_servicios/` → Páginas de servicios (layout: servicios)
- `_posts/` → Blog de marketing digital (layout: post)
- `_layouts/` → default, post, servicios, general, legal, categoria, compress, redirections
- `_includes/` → 21 componentes reutilizables + 10 archivos CSS modulares
- `_includes/css/` → critical, universal, header, nav, footer, buttons, pages, slider, testimonios, queries
- `css/` → styles.css, styles-home.css, styles-pages.css
- Páginas de ciudades en raíz: `publicidad-digital-[ciudad].html` (layout: general)

**Colores de marca:**
- Primario: #16262e (azul oscuro)
- Secundario: #111313 (negro)
- Acción/Dorado: #b3953b / #ddb308
- Grises: #797b84, #c1c4ce
- Blanco: #fbfbfb
- Border radius: 24px

**IMPORTANTE — hosting y redirecciones solo por Cloudflare:** desde 2026-10-07 el sitio se sirve con Cloudflare Pages (proyecto `since-web`) detrás del proxy de Cloudflare. No se usa Netlify. Los 301 se gestionan en Cloudflare: lista de Bulk Redirects (`_plans/datos/cloudflare-bulk-redirects.csv`) y `_redirects` con sintaxis de Pages (`301`, nunca `301!`). Toda redirección nueva va en el CSV, en `_redirects` y en el `redirect_from:` del destino.

**IMPORTANTE — finales de línea (LF, no CRLF):** el repo tiene `.gitattributes` (`* text=auto eol=lf`) que fuerza LF en todos los archivos de texto, sin importar el sistema operativo o editor. Si alguna vez ves ruido de CRLF en `git diff` (archivos marcados como modificados sin cambios reales), corre `git add --renormalize .` una vez y listo. **En Windows**, no uses la herramienta `Edit` nativa: allí corrompió archivos (agregó bytes NUL y convirtió LF a CRLF); edita con `bash`/`python3` y `open(path, "w", encoding="utf-8", newline="\n")`. **En Linux** `Edit` es segura: probada el 2026-12-02 sobre un archivo del repo con tildes, ñ y Liquid, quedó en UTF-8 válido, sin CR ni bytes NUL y con LF. Si dudas, después de editar revisa con `grep -c $'\r' archivo` y `tr -cd '\000' < archivo | wc -c` (ambos deben dar 0).

**IMPORTANTE — `page.hero` requiere 5 variantes responsive:** `_includes/header.html` arma un `<picture>`/`srcset` automático para páginas con `layout: general/servicios/categoria/post` (los posts desde 2026-09-17; también las tarjetas de `/blog/`, categorías y posts relacionados usan `-440`/`-768`) usando `{{ page.hero | replace: '.avif', '-440.avif' }}`, `-768`, `-1024`, `-1440` y `-1920`. Si solo existe el archivo base (`nombre.avif`) sin esas 5 variantes, el hero no se ve (404 silencioso en el navegador). Cada vez que se crea una página nueva con `hero:` en el front matter, hay que generar las 5 variantes además del archivo base (6 archivos en total por imagen de hero). Codificar AVIF con Pillow `quality=50, speed=6` (verificado sin pérdida visible; las imágenes a calidad alta pesaban 5–8× más y eran la causa del LCP lento del blog). Las imágenes de contenido dentro del cuerpo (referenciadas directo con `<img src>`, no via `page.hero`) NO necesitan estas variantes.

**IMPORTANTE — regla para `last_modified_at`:** este campo alimenta `dateModified` en el schema `BlogPosting` (`_includes/schema.html`) y le dice a Google cuándo se actualizó el contenido de verdad. Auditoría de freshness 2026-09-22 encontró 27 posts con exactamente el mismo `last_modified_at: 2026-07-10` puesto en bloque (probablemente un set masivo, no ediciones reales) — no repetir ese patrón:
1. `last_modified_at` **solo se actualiza cuando cambia contenido real** del post o la página (texto, datos, precios, FAQ) — nunca en pases técnicos que tocan todos los archivos por igual (CSS, accesibilidad, performance, front matter masivo).
2. Se pone a la fecha exacta en que se hizo esa edición de contenido, no la fecha del deploy ni una fecha redondeada.
3. Si en el futuro se automatiza, debe leer la fecha real del último commit que tocó el body del archivo (excluyendo commits que solo tocaron front matter técnico) en vez de mantenerse a mano.

**Categorías del blog:**
- `estrategias-marketing` → Estrategias de Marketing Digital (color: #ddb308)
- `casos-estudio` → Casos de Éxito (color: #2563eb)

**Front matter común (posts):**
```yaml
layout: post
title: "Título SEO (50-60 chars)"
description: "Meta description (150-155 chars)"
h1: "H1 de la página"
category: estrategias-marketing
author: "Sebastián Rincón"
date: YYYY-MM-DD HH:MM:SS -0500
hero: /img/nombre-imagen.avif
jpg: /img/nombre-imagen.jpg
alt: "Descripción de la imagen"
tags: [tag1, tag2]
sitemap: {changefreq: monthly, priority: 0.8}
related_services: [servicio1, servicio2]
related_categories: [estrategias-marketing]
```

**Front matter común (servicios):**
```yaml
layout: servicios
title: "Título SEO del servicio"
description: "Meta description del servicio"
h1: "H1 con propuesta de valor"
hero: /img/nombre-imagen.avif
jpg: /img/nombre-imagen-1440.jpg
excerpt: "Frase corta de beneficio"
testimonios: [{image: /img/testimonio.avif, alt: "Nombre"}]
sitemap: {changefreq: monthly, priority: 0.9}
```

**Front matter (páginas de ciudades):**
```yaml
layout: general
title: "Publicidad Digital en [Ciudad] | Agencia Since Marketing"
description: "Meta description con propuesta de valor local"
hero: /img/publicidad-digital-[ciudad].avif
h1: "Publicidad Digital en [Ciudad] que [beneficio]"
excerpt: "Hook persuasivo"
canonical: /publicidad-digital-[ciudad]
```

**Tono de marca:**
- Directo, conversacional, orientado a resultados
- Primera persona empática ("Entiendo tu frustración...")
- Datos concretos, sin vaguedades
- Persuasión con sesgos psicológicos (escasez, autoridad, prueba social)
- NUNCA ofrecer descuentos ni promociones
- NUNCA sonar corporativo o genérico

## Guía para la Activación de Skills

### Principios de Activación

1. **Análisis de Intención:** Inferir si el usuario quiere crear contenido nuevo, optimizar existente, investigar, o desarrollar técnicamente.
2. **Contexto del Proyecto:** Siempre considerar el nicho de Since Marketing (agencia de marketing digital para Latinoamérica).
3. **Flujo Lógico:** `keyword-research` → `competitor-analysis` → `copywriter` → `dev-jekyll` → `seo-onpage`
4. **Especificidad:** Priorizar la skill más específica para la solicitud.

### Skills Disponibles

#### 1. `competitor-analysis`
- **Propósito:** Análisis de competencia en SERPs para una keyword específica.
- **Activación:** "competencia", "qué rankea", "análisis SERP", "top resultados", "qué hace la competencia".

#### 2. `copywriter`
- **Propósito:** Creación de contenido NUEVO (posts, páginas de servicio, landing pages de ciudades).
- **Activación:** "escribe post", "crea contenido", "redacta página", "nuevo artículo", "/new-post".

#### 3. `dev-jekyll`
- **Propósito:** Maquetación y desarrollo en Jekyll (HTML, CSS, Liquid).
- **Activación:** "maquetar", "crear layout", "CSS", "Jekyll", "Liquid", trabajo en `_layouts/`, `_includes/`, `.html/.css`.

#### 4. `keyword-research`
- **Propósito:** Investigación de keywords ANTES de crear contenido.
- **Activación:** "keywords", "volumen de búsqueda", "investigación", "Ubersuggest", CSVs de keywords.

#### 5. `seo-onpage`
- **Propósito:** Optimización de contenido EXISTENTE.
- **Activación:** "optimizar página", "mejorar SEO de", "revisar contenido", "optimizar post", datos de GSC.

#### 6. `seo-technical`
- **Propósito:** Auditorías y setup técnico SEO.
- **Activación:** "auditoría técnica", "meta tags", "schema markup", "Core Web Vitals", "robots.txt", "sitemap".
