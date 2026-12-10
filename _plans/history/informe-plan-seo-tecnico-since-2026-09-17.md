# Informe de ejecución: Plan de SEO técnico (auditoría Lighthouse)

**Sitio:** agenciasincemarketing.com (Since Agencia de Marketing Digital)
**Repositorio:** `since-web` (Jekyll, publicado en GitHub Pages)
**Fecha de ejecución y verificación:** 17 de septiembre de 2026
**Responsable del plan:** Sofi · **Ejecución técnica:** Claude (Cowork), con decisiones validadas por Sofi
**Estado:** Fases 1 a 4 implementadas y verificadas en entorno local. Falta el deploy y la medición en producción (sección 10).

---

## Índice

1. [Resumen ejecutivo](#1-resumen-ejecutivo)
2. [Alcance, principios y metodología](#2-alcance-principios-y-metodología)
3. [Diagnóstico de partida](#3-diagnóstico-de-partida)
4. [Fase 1: rastreo, redirecciones y enlaces](#4-fase-1--rastreo-redirecciones-y-enlaces)
5. [Fase 2: CLS y estabilidad visual](#5-fase-2--cls-y-estabilidad-visual)
6. [Fase 3: LCP, TBT y peso de carga](#6-fase-3--lcp-tbt-y-peso-de-carga)
7. [Fase 4: accesibilidad técnica y validez del HTML](#7-fase-4--accesibilidad-técnica-y-validez-del-html)
8. [Verificación integral final](#8-verificación-integral-final)
9. [Beneficios esperados y cómo se relacionan con el SEO](#9-beneficios-esperados-y-cómo-se-relacionan-con-el-seo)
10. [Pendientes tras el deploy, con criterios de aceptación](#10-pendientes-tras-el-deploy-con-criterios-de-aceptación)
11. [Limitaciones y riesgos declarados](#11-limitaciones-y-riesgos-declarados)
12. [Hallazgos fuera de alcance recomendados al equipo](#12-hallazgos-fuera-de-alcance-recomendados-al-equipo)
13. [Anexos](#13-anexos)

---

## 1. Resumen ejecutivo

El plan corrigió los problemas técnicos que reportó la auditoría Lighthouse de 82 URLs. Casi todos venían de **plantillas compartidas**, así que un solo cambio arreglaba decenas de URLs a la vez.

| Área | Problema de partida (dato real) | Causa raíz confirmada | Estado verificado en local |
|---|---|---|---|
| **Redirecciones** | Las URLs antiguas devolvían **404 en producción** (`/publicidad-digital-medellin/`, `/casos-exito/`, `/servicios/creacion-audiovisual/`, `/blog/marketing-b2b-empresas/`) | El archivo `_redirects` **nunca funcionó**: GitHub Pages lo ignora | 37 URLs antiguas redirigen a su destino en **1 salto**. 0 errores y 0 cadenas |
| **Enlaces rotos** | `/servicios/creacion-audiovisual/` enlazada desde 3 páginas de sector | El servicio ya no existe | 0 enlaces o recursos internos rotos en 86 páginas |
| **SEO Lighthouse 92** | 1 auditoría fallaba en todo el sitio | `link-text`: "Más información" en el banner de cookies | 0 textos de enlace genéricos |
| **HTML de `<body>`** | Atributo `data-wa-message` roto en todas las páginas | Restos de Liquid de un commit anterior | `<body>` limpio en 86/86 |
| **CLS** | 69 de 82 URLs con CLS > 0,1 (casi todas ≈ 1,0) | El CSS del hero cargaba de forma asíncrona y el primer pintado salía sin estilos | CLS 0,000 en 14 URLs × 2 anchos; 0 elementos desplazados |
| **LCP** | 60 de 82 URLs con LCP > 2,5 s (lab), concentradas en el blog | Heros de los posts como un único AVIF de 1920 px (300–808 KB) también en móvil | 40/40 posts con `srcset` 440–1920w + `fetchpriority`. Lab A/B: **5,93 s → 1,97 s** |
| **TBT** | `/nosotros/` 8.430 ms; 29 URLs > 200 ms | `lordicon.js` (4,3 s de CPU) cargado al inicio; scripts globales innecesarios | Lordicon diferido por `IntersectionObserver`; `astronauts.js` solo en la home |
| **Peso de imágenes** | 99 imágenes sobredimensionadas | Compresión deficiente | **22,5 MB → 4,8 MB** (−79 %) sin cambiar dimensiones |
| **Accesibilidad** | 13 URLs entre 90 y 98 | Contraste, orden de encabezados, `<main>` ausente, iframe sin título, enlace vacío | axe-core (motor de Lighthouse): **0 fallos en 86/86 páginas** |
| **Validez HTML** | Errores en todas las plantillas | `sizes` sin descriptores `w`, `<style>` dentro de `<body>`, `<p>` anidados, `href` con `{{ }}` literales en la 404 | Nu Html Checker: **0 errores** en 86 páginas (1 excepción de schema, fuera de alcance) |

**Nota metodológica clave:** los datos de campo (CrUX, 28 días) del origen ya eran buenos antes de empezar: **LCP 1,7 s, CLS 0, Core Web Vitals superadas**. Por eso el CLS ≈ 1 del CSV era un problema **de laboratorio** (una carrera entre el CSS asíncrono y el primer pintado), no una penalización real en el ranking. Aun así valía la pena corregirlo:

- La página ya no depende de que el CSS llegue a tiempo, y los usuarios con redes lentas o en su primera visita (a quienes esa carrera sí les afecta) ven la página estable.
- Lighthouse ahora refleja el estado real del sitio.
- El sitio queda cubierto si cambian las condiciones de red o de tráfico.

En este informe se evita a propósito prometer subidas de posiciones que no se pueden atribuir con rigor.

---

## 2. Alcance, principios y metodología

### 2.1 Alcance

**Dentro:** rastreo, indexación técnica, redirecciones, enlaces internos, Core Web Vitals (CLS, LCP, TBT/INP), validez del HTML y accesibilidad técnica.

**Fuera, por decisión del equipo, y no se tocó:**

- Meta tags (`<title>`, meta description, meta robots/`noindex`, Open Graph).
- Contenido, keywords, intención de búsqueda y canibalización.
- Schema y datos estructurados, que tienen su propio plan (`plan-mejora-schema.md`).
- Google Tag Manager.
- La redirección hacia la página con `noindex`: se respetó la regla existente y se dejó anotada.
- `_site/` versionado en git.

### 2.2 Principios aplicados

1. **Datos reales antes que supuestos.** Cada cambio parte de una medición y cada "antes/después" se registró con su fuente. Cuando un dato del CSV no se reproducía (por ejemplo, el TBT de 8.430 ms), se dejó escrito.
2. **Campo antes que laboratorio.** Se consultó CrUX antes de tocar las plantillas, para dimensionar bien el impacto real.
3. **Arreglar en la plantilla, no en la página.** Se buscó el componente común (layout, include o CSS) para corregir una sola vez.
4. **HTML semántico, CSS reutilizable, JS no bloqueante.** Nada de estilos duplicados ni parches en línea: se crearon tokens y utilidades reutilizables.
5. **Sin regresiones.** Tras cada fase se verificó el HTML generado en `_site/` y el comportamiento en Chrome (desplazamientos, WhatsApp, cookies, animaciones).
6. **Cambios reversibles y documentados.** Hay un log por fase en `_plans/history/log/` y el estado único está en `ESTADO_ACTUAL.md`.

### 2.3 Herramientas

| Uso | Herramienta | Nota |
|---|---|---|
| Auditoría de origen | CSV Lighthouse de 82 URLs (`lighthouse-report-agenciasincemarketing.com.csv`) | Línea base |
| Campo | PageSpeed Insights / CrUX (móvil) | La API no tenía cuota; se leyó desde pagespeed.web.dev |
| Laboratorio A/B | Lighthouse 12 (móvil simulado, mediana de 3 corridas) sobre una copia estática | Mismo entorno antes y después, terceros bloqueados |
| Accesibilidad | axe-core 4.10.3 con **solo las reglas que puntúan en Lighthouse**, a 412 px y 1366 px | Es el motor que usa Lighthouse |
| Validez HTML | Nu Html Checker (`vnu-jar` 23.4.11) sobre el HTML generado | Equivale a validator.w3.org/nu, en local |
| Estabilidad | `PerformanceObserver` (`layout-shift`) y una prueba estructural "solo CSS en línea vs. CSS completo" | Reproduce la causa del CLS |
| Integridad | Scripts propios sobre `_site/`: redirecciones, enlaces, sitemap, imágenes, encabezados, `<main>`, IDs | Recorren las 123 páginas HTML generadas |

---

## 3. Diagnóstico de partida

Estos datos salen del CSV original: 83 filas, de las cuales 82 URLs tienen métricas.

| Métrica | Valor inicial |
|---|---|
| Performance (promedio) | **69,9** |
| Accesibilidad (promedio) | **99,2** (13 URLs < 100) |
| Best Practices (promedio) | 100 |
| SEO (promedio) | **90,1** (92 en todas las indexables, 85 en Guayaquil) |
| URLs con CLS > 0,1 | **69** |
| URLs con LCP > 2,5 s | **60** (23 de ellas > 4 s) |
| URLs con TBT > 200 ms | **29** (máximo: `/nosotros/` 8.430 ms) |
| Enlaces rotos | 1 destino (`/servicios/creacion-audiovisual/`) enlazado desde 3 páginas |

Datos de campo (CrUX, móvil, origen) medidos el mismo día: **LCP 1,7 s · CLS 0 · FCP 1,4 s · TTFB 0,9 s · Core Web Vitals superadas.**

---

## 4. Fase 1: rastreo, redirecciones y enlaces

**Prioridad: crítica.** Afecta a cómo Googlebot descubre y consolida las URLs.

### 4.1 Hallazgo principal: las redirecciones 301 no existían en producción

- Se comprobó en producción (WebFetch y Chrome) que las URLs antiguas devolvían **404**. Las URLs de control respondían 200.
- El hosting es **GitHub Pages**, que **ignora el archivo `_redirects`** (esa sintaxis es de Netlify o Cloudflare Pages). Es decir, las migraciones anteriores, como la de 4 ciudades de `/publicidad-digital-*` a `/marketing-digital-*`, nunca se habían aplicado.

**Solución aprobada por Sofi:** activar `jekyll-redirect-from`, que está en la lista blanca de GitHub Pages y ya venía en `Gemfile.lock`.

- `_config.yml`: `plugins: [jekyll-redirect-from]`. Se quitó `_redirects` de `include:` para que deje de publicarse.
- Se añadió `redirect_from:` en el front matter de cada página destino, con el inventario completo de `_redirects`.
- `/QUICK_START/` se dejó como 404 real, porque no tiene destino equivalente.
- Las páginas de redirección llevan `sitemap: false`, así que ninguna entra en `sitemap.xml`.
- `_redirects` se conserva como inventario de referencia.

> **Limitación técnica que conviene conocer:** en GitHub Pages, `jekyll-redirect-from` no emite un 301 de servidor. Genera una página HTML con `meta refresh` inmediato, `<link rel="canonical">` hacia el destino y `noindex`. Google trata el meta refresh instantáneo como una redirección permanente y la canonical refuerza la consolidación, pero no es idéntico a un 301 HTTP. Si en el futuro se necesitan 301 reales (por ejemplo, para otros motores de búsqueda o para herramientas que solo leen cabeceras), habría que usar un hosting o CDN con reglas de servidor. Hoy es la mejor opción posible sin migrar de hosting.

### 4.2 Enlace roto y cadenas

- **Enlace roto:** se eliminaron los 3 enlaces a `/servicios/creacion-audiovisual/` en constructoras, hoteles y restaurantes. Se dejó el texto (decisión de Sofi: ningún servicio actual ofrece audiovisual).
- **Cadena de redirección aplanada:** `/blog/manejo-profesional-redes-sociales/` ahora llega en **1 salto** al destino final.
- **Enlaces internos hacia URLs redirigidas:** 0. Todo el enlazado interno apunta a URLs canónicas finales, así que no se desperdicia rastreo en saltos intermedios.

### 4.3 La auditoría SEO que bajaba el score a 92

- PageSpeed identificó una única auditoría fallando en todo el sitio: **`link-text`**. Era el enlace "Más información" del banner de cookies, que aparece en todas las páginas.
- Se cambió a **"Consulta nuestra política de privacidad"**, un texto descriptivo que da contexto semántico al enlace, tanto para los buscadores como para los lectores de pantalla.
- Guayaquil ya no reproducía el 85 del CSV (daba 92 con la misma auditoría), así que no había una segunda causa.

### 4.4 `<body>` inválido en todas las páginas

- `data-wa-message` contenía restos de Liquid (`"…" | strip -%} ()`) del commit `657c177`. Se limpió en `_layouts/default.html`.
- Se verificó que `LeadWhatsApp` sigue cargando y midiendo clics.

### 4.5 Sitemap

- `sitemap.xml` en producción: `urlset` único, sin duplicados de `/autor/julian-franco/`. `robots.txt` declara solo `sitemap.xml`.
- En local: 77 URLs, **ninguna redirección, ninguna inexistente, ninguna duplicada y ninguna con `noindex`**.

### Beneficios SEO de la Fase 1

- **Recuperación de equidad de enlaces:** los backlinks y enlaces antiguos hacia las URLs migradas ya no terminan en 404 y consolidan en su destino.
- **Menos 404 en Search Console** y menos rastreo desperdiciado en URLs muertas.
- **Señales de consolidación coherentes:** redirección, canonical, sitemap limpio y enlazado interno apuntan a la misma URL.
- **SEO de Lighthouse:** se elimina la única auditoría fallida (esperable 92 → 100 en las indexables).

---

## 5. Fase 2: CLS y estabilidad visual

**Prioridad: alta.** 69 URLs con CLS > 0,1 en laboratorio.

### 5.1 Causa confirmada con evidencia

Se hizo una prueba en local sobre `/servicios/branding/` a 1366×625:

- Solo con el CSS en línea: la imagen del hero salía en `position: static` con 1080 px de alto y el **H1 aparecía en y = 1216 px**, fuera de la pantalla.
- Con la hoja asíncrona cargada: la imagen pasaba a `position: absolute` y el **H1 subía a y = 191 px**.

Las reglas del hero (`.hero`, `.hero-background`) vivían en `header.css`, que se cargaba de forma asíncrona. El resultado era una **carrera de tiempos**: la misma plantilla daba CLS 0,004 en una corrida y 1,0 en otra.

### 5.2 Corrección (sin volver bloqueante la hoja de 50 KB)

- **CSS del primer pantallazo, en línea y movido (no duplicado):** `header.css` y `buttons.css`, más la tipografía base (`h3`, `p`, `li`, `a`), `.two_columns`, las utilidades de texto y los botones flotantes de WhatsApp y "volver arriba". Se quitaron de las hojas asíncronas para no enviar dos veces los mismos bytes.
- **Fuente de respaldo con métricas ajustadas:** `@font-face "Roboto Fallback"` sobre Arial/Liberation Sans con `size-adjust: 100.3%`, `ascent-override: 92.49%` y `descent-override: 24.34%`. Así el cambio de la fuente de respaldo a Roboto no provoca reflujo.
- **Dimensiones explícitas** en el hero de los posts (`width="1920" height="1080"`).
- **Scroll horizontal global:** `html { overflow-x: clip; }`. Se eligió `clip` en vez de `hidden` para no crear un contenedor de scroll y no romper el `position: sticky` del aside de los posts (verificado).
- Los comentarios CSS pasaron a `{% comment %}` de Liquid y salen con 0 bytes al HTML. **CSS en línea: ≈ 15–16 KB en los posts** (el objetivo orientativo era ~14 KB).

### 5.3 Verificación

- **Prueba estructural** en 13 URLs, en móvil (412 px) y escritorio (1366 px): 0 elementos movidos al comparar "solo CSS en línea" con "CSS completo".
- **Verificación final de hoy:** CLS 0,000 en 14 URLs × 2 anchos (28 mediciones).

### Beneficios de la Fase 2

- Se elimina la **fragilidad estructural**: la página ya se pinta bien en el primer frame, sin depender de la red.
- Mejor experiencia en conexiones lentas o en la primera visita: sin saltos, sin clics accidentales y con el H1 visible de inmediato.
- Lighthouse vuelve a medir el sitio real, lo que evita diagnósticos falsos en futuras auditorías.
- Mejora la mantenibilidad: queda claro qué CSS es crítico y qué es diferido.

---

## 6. Fase 3: LCP, TBT y peso de carga

**Prioridad: media.** Afectaba sobre todo al blog y a `/nosotros/`.

### 6.1 Causa principal del LCP del blog

Los heros de los posts se servían como **un único AVIF de 1920 px sin `srcset`**, de 300 a 808 KB, también en móviles. Las URLs con peor LCP del CSV coincidían una a una con los heros más pesados: Panamá 789 KB → 7,4 s; Venezuela 808 KB → 7,2 s. Además, `/blog/` y las categorías cargaban esos mismos heros completos como miniaturas.

### 6.2 Correcciones

**Imágenes**

- **180 variantes nuevas** (`-440`, `-768`, `-1024`, `-1440` y `-1920`) de los 36 heros de posts, en AVIF calidad 50, sin ampliar ninguna.
- Hero de los posts con `srcset` 440–1920w, `sizes="100vw"`, `fetchpriority="high"`, `decoding="async"` y `width`/`height`.
- Tarjetas de `/blog/`, categorías y relacionados sirven variantes de 440 o 768 en lugar del original.
- **99 imágenes recomprimidas sobre sí mismas**, con las mismas dimensiones y solo si ahorraban más del 20 %: **22,5 MB → 4,8 MB**. Por ejemplo, `publicidad-digital-medellin-768.avif` pasó de 396 a 59 KB.
  - *Incidente controlado y documentado:* un primer intento recomprimió variantes de ciudad a partir del archivo base, que en Medellín es otra imagen. Se detectó en la misma sesión, se restauraron las 45 variantes desde git y se recomprimieron sobre sí mismas. La verificación automática contra `HEAD` dio una diferencia media ≤ 3,2/255 y dimensiones idénticas.

**JavaScript y conexiones**

- **`lordicon.js`** (4.337 ms de CPU en `/nosotros/`): ahora se inyecta con `IntersectionObserver` solo cuando los iconos se acercan al viewport.
- **`astronauts.js`** solo se carga en la home, que es la única página con `.space-services-individual`.
- **Parallax:** listener `{ passive: true }` + `requestAnimationFrame`, sin variables globales.
- Se quitaron los `preconnect` a Kommo y amoCRM (el formulario ya cargaba diferido) y se conservó el `dns-prefetch`.
- **GTM no se tocó.** Consume ≈ 250–490 ms de CPU e incluye Clarity; queda recomendado revisarlo con quien administra el contenedor.

### 6.3 Verificación A/B de laboratorio

Lighthouse 12, móvil simulado, mediana de 3 corridas, mismo entorno antes y después:

| Página | Antes | Después |
|---|---|---|
| `/blog/marketing-digital-panama/` | LCP **5,93 s** · Performance 78 · 946 KB | LCP **1,97 s** · Performance 99 · 177 KB |
| `/marketing-digital-cali/` | LCP 2,72 s · Performance 96 · 291 KB | LCP **1,96 s** · Performance 99 · 176 KB |

El "antes" ya incluía la Fase 2, así que la mejora corresponde solo a las imágenes.

**Verificación final de hoy:**

- 679 referencias únicas a `/img/` en el HTML y 0 recursos de `src` o `srcset` rotos.
- 40/40 heros de post con `srcset` completo y `fetchpriority`.
- `lordicon` no aparece como `<script src>` inicial.
- `astronauts.js` solo en `index.html`.
- 0 `preconnect` a Kommo.

### Beneficios de la Fase 3

- **LCP de laboratorio del blog por debajo de 2,5 s** en las páginas medidas. El blog es la sección que capta tráfico informativo (TOFU), así que es donde más pesa la primera impresión.
- **−79 % de peso** en las imágenes recomprimidas y hasta **−81 % de bytes** por página de post: menos consumo de datos móviles y mejor INP/TBT en dispositivos modestos.
- **Menos CPU en el hilo principal** de `/nosotros/`, una página de confianza (EEAT) clave en la decisión de contacto.
- Tiene un efecto indirecto en el rastreo: las páginas más ligeras reducen el coste de renderizado para Googlebot.

---

## 7. Fase 4: accesibilidad técnica y validez del HTML

**Prioridad: baja**, pero con un impacto real en la calidad semántica que interpretan los buscadores.

### 7.1 Diagnóstico exacto

Se usó axe-core con las reglas de Lighthouse sobre las 13 URLs con score < 100.

| URL (score CSV) | Fallos | Componente |
|---|---|---|
| `/contacto/` (90) | Contraste de la CTA de WhatsApp (1,98:1); iframe del mapa sin `title`; salto h1→h3 | `contacto.html`, `pages.css` |
| Categorías del blog (94) | Saltos h1→h3 y h2→h4; `<a href="/blog/">` vacío | `_layouts/categoria.html` |
| `/nosotros/` (94) | Nombres del equipo #525151 sobre #1c2030 (2,04:1); salto h1→h3 | `pages.css`, `nosotros.html` |
| Servicios: IA, web y SEO (94) | Dorado #ddb308 sobre fondo claro (1,82–1,84:1); precio tachado (3,32:1); precios en `<h5>` (salto h3→h5) | `_servicios/*`, CSS |
| `/recursos-gratuitos/` (96) | Badge #797b84 sobre #283b44 (2,76:1) | `recursos.css` |
| `/politicas-cookies/` (96) | Filas pares de la tabla: blanco sobre #f3f3f3 (**1,1:1, ilegible**) | `universal.css` |
| `/`, autores y post de Guayaquil (98) | Saltos h2→h4; los autores sin `<main>` | `index.html`, `autor/*`, post |

**Hallazgo transversal:** el layout no tenía `<main>`. 22 páginas (home, servicios, contacto, 10 de sector y 9 de ciudad) lo usaban a mitad de página y los posts, categorías y autores no tenían ninguno.

### 7.2 Correcciones (reutilizables)

**Diseño y CSS**

- **Token `--color-primary-dark: #7d6300`** para el dorado sobre fondo claro: 5,3:1 sobre #f8f6f2 y 4,8:1 sobre #edebe8 (cumple WCAG AA). La marca conserva su dorado sobre los fondos oscuros.
- **Utilidades `.h3` y `.h4`** en el CSS crítico: permiten usar el nivel semántico correcto sin alterar el diseño y sin CLS. Por ejemplo, `<h3 class="h4">` mantiene la jerarquía y el aspecto visual.
- **Tablas:** las filas pares usan `color-mix(in srgb, currentColor 8%, transparent)` y son legibles sobre fondo claro u oscuro.
- **Otros contrastes:**
  - CTA de WhatsApp con texto oscuro (9,5:1).
  - Nombres del equipo en blanco.
  - Badge en #b8bcc6 (6,1:1).
  - Precio tachado con opacidad 0,7.

**HTML semántico**

- **Un único `<main id="contenido">` en `default.html`** que envuelve el hero y el contenido, con nav y footer fuera. Los 22 `<main>` internos pasaron a `<section>` con la misma clase; en `legal.html`, a `<div>`. Se comprobó que ningún CSS ni JS apuntaba al elemento `main`.
- **Jerarquía de encabezados:**
  - Las cifras de contacto dejaron de ser encabezados (`<p class="h3">`).
  - Los precios pasaron de `<h5>` a `<p class="valor__precio">`.
  - Los títulos de tarjeta pasaron de `<h4>` a `<h3 class="h4">`.
  - "Comprometidos con tus resultados" pasó de `<h3>` a `<h2>`.
- **Ajustes puntuales:**
  - `title` descriptivo en el iframe de Google Maps.
  - Se eliminó el enlace vacío de las categorías.
  - "Volver arriba" en español, coherente con `lang="es-CO"`.
  - SVG decorativos con `aria-hidden="true" focusable="false"`.
- Kickers de precios: el estilo en línea se sustituyó por la clase `.paquete-kicker`, que es reutilizable.

### 7.3 Validez del HTML (Nu Html Checker)

Errores reales encontrados y corregidos:

| Error | Alcance | Corrección |
|---|---|---|
| `<source srcset>` sin descriptores `w` pero con `sizes` | 16 fuentes del hero (home, ciudades, servicios, contacto, nosotros, categorías) | Se quitó `sizes`, que no tenía efecto sin `w` |
| `<style>` dentro de `<body>` | Todas las páginas (banner de cookies) | CSS movido a `_includes/css/cookie-banner.css`, en línea en el `<head>` |
| `<p>` dentro de `<p>` | Hero de **todos los posts** (el `excerpt` automático de Jekyll ya trae `<p>`) | `{{ page.excerpt \| strip_html \| strip }}` |
| `href=" tel:+57{{site.telefono}}"` literal | Página 404: teléfono, WhatsApp y correo **no funcionaban** | `capture` + `strip`; ahora `tel:+573160520942`, etc. |
| `<li>` dentro de `<div>` | `/gracias/` | `<ul class="contact_info">` |

Falsos positivos documentados, que no son errores: el validador CSS de vnu no reconoce el **CSS anidado nativo**, `rotate`, `translate` ni `size-adjust`, todos válidos en navegadores modernos. Tampoco se consideran errores los avisos informativos "Section lacks heading" ni la barra final en `<meta … />`.

### Beneficios de la Fase 4

- **Jerarquía semántica limpia.** Un H1 por página, encabezados sin saltos y un `<main>` único ayudan a los buscadores a identificar el contenido principal y la estructura temática, y facilitan la extracción de pasajes y respuestas.
- **Contenido realmente legible.** La tabla de cookies era ilegible y el dorado sobre fondo claro no cumplía AA. Mejora la experiencia y la percepción de calidad.
- **Contribución a EEAT y a la confianza de marca.** Las páginas de equipo, autores y contacto se leen correctamente con cualquier tecnología de apoyo.
- **Conversión:** los enlaces de contacto de la 404 volvieron a funcionar y el botón de WhatsApp tiene un contraste suficiente.
- **Riesgo legal y reputacional reducido** en materia de accesibilidad (WCAG 2.1 AA en los criterios auditados).

---

## 8. Verificación integral final

La verificación se ejecutó el 17-09-2026 sobre el HTML generado por `jekyll serve`, que estaba al día con los últimos cambios de código fuente.

### 8.1 Rastreo e integridad (scripts sobre `_site/`, 123 HTML)

| Comprobación | Resultado |
|---|---|
| Páginas reales / páginas de redirección | 86 / 37 |
| Reglas de `_redirects` con su redirección generada al destino correcto | 37/37 (+ `/QUICK_START/` como 404 intencional) |
| Destinos inexistentes / cadenas de redirección | 0 / 0 |
| Redirecciones probadas en el servidor local (Medellín, audiovisual, casos de éxito, redes sociales) | 4/4 correctas |
| Enlaces y recursos internos rotos (`href`, `src`, `srcset`) | **0** |
| Enlaces internos que apuntan a una redirección | **0** |
| Textos de enlace genéricos ("más información", "aquí", "leer más"…) | 0 |
| Enlaces a `/servicios/creacion-audiovisual/` | 0 |
| `sitemap.xml`: URLs / inexistentes o redirigidas / duplicadas / con `noindex` | 77 / 0 / 0 / 0 |
| `<body>` con restos de Liquid | 0 |

### 8.2 Rendimiento y estabilidad

| Comprobación | Resultado |
|---|---|
| Reglas del hero en el CSS en línea (home y post) | Sí |
| `.hero-background` duplicado en las hojas asíncronas | 0 |
| Fuente de respaldo con `size-adjust` / `overflow-x: clip` | Sí / Sí |
| CLS (`PerformanceObserver`) en 14 URLs × 412 y 1366 px | **0,000 en las 28 mediciones** |
| Heros de post con `srcset` 440–1920w + `fetchpriority="high"` | **40/40** |
| `lordicon.js` diferido / `astronauts.js` solo en la home / `preconnect` a Kommo | Sí / Sí / 0 |

### 8.3 Accesibilidad y semántica

| Comprobación | Resultado |
|---|---|
| axe-core (reglas de Lighthouse) en las **86 páginas reales** | **0 fallos** (ver nota) |
| Páginas sin exactamente un `<main>` | 0 |
| Saltos en el orden de encabezados | 0 |
| Imágenes sin `alt` / iframes sin `title` / enlaces vacíos | 0 / 0 / 0 |
| IDs duplicados | 0 |
| `lang="es…"` | 86/86 |
| Nu Html Checker: errores en 86 páginas | **1** (`itemprop` sin `itemscope` → plan de schema) |

> **Nota de rigor:** en la corrida en paralelo, 4 posts largos dieron fallos de contraste porque axe se ejecutó antes de que cargara la hoja asíncrona. Se repitieron en secuencia con 3 s de espera y dieron 0: eran falsos positivos. También apareció `landing-leadsy` (con `noindex`, fuera del CSV) con 2 fallos reales. Se corrigieron en esta verificación (`role="img"` en las estrellas con `aria-label` y contraste del rótulo de logos) y ahora da 0.

### 8.4 Funcionalidad y restricciones respetadas

| Comprobación | Resultado |
|---|---|
| Banner de cookies (`acceptCookies` / `rejectCookies`) | Funciona; visualmente idéntico |
| `LeadWhatsApp` cargado y enlaces de WhatsApp reescritos | Sí |
| Scroll horizontal accesible al usuario | No (el desborde de la animación `slide-from-right` queda recortado por `clip`) |
| GTM (`GTM-M8WXMRJW`) en `head.html` y `default.html` | Presente y sin cambios frente a `HEAD` |
| `noindex` del post destino de redirección | Intacto |
| Commit | Pendiente, lo hace Sofi |

**Incidencia operativa resuelta:** un `git status` de la sesión dejó un `.git/index.lock` vacío que no se pudo borrar en ese momento y que habría bloqueado el commit. Se eliminó con autorización y ahora git funciona con normalidad.

---

## 9. Beneficios esperados y cómo se relacionan con el SEO

Se separan los beneficios **directos y verificables** de los **indirectos o esperables**, para no sobredimensionar el impacto.

### 9.1 Directos (verificados en el código)

1. **Indexación y consolidación:** 37 URLs antiguas dejan de dar 404 y consolidan en su destino. Es el beneficio SEO más tangible del plan, porque recupera la señal de los enlaces que apuntaban a esas URLs.
2. **Arquitectura interna limpia:** 0 enlaces rotos, 0 enlaces a redirecciones y un sitemap sin ruido. Todo el rastreo se invierte en URLs canónicas.
3. **HTML válido y semántico en todas las plantillas:** menos ambigüedad al interpretar la página (contenido principal, jerarquía, relaciones).
4. **Scores de laboratorio realistas:** se eliminan las causas del SEO 92, de la accesibilidad < 100 y del CLS ≈ 1.
5. **Menos bytes y menos CPU:** el ahorro es medible (imágenes −79 %, LCP de laboratorio en el blog de 5,9 a 2,0 s).

### 9.2 Indirectos o esperables

- **Experiencia de página:** los Core Web Vitals son una señal de ranking de peso moderado, que actúa sobre todo como factor de desempate entre resultados de relevancia similar. Como el campo ya era "Superado", el objetivo es **mantener y blindar** ese estado mientras crece el tráfico, especialmente en el blog y en páginas nuevas sin datos propios de CrUX.
- **Comportamiento del usuario:** con una carga más rápida y estable es de esperar menos rebote temprano y más interacción con las CTA (WhatsApp, contacto). Hay que confirmarlo en GA4 comparando periodos equivalentes.
- **Pasajes y resultados enriquecidos o de IA:** una estructura de encabezados coherente facilita la extracción de fragmentos. No es un factor garantizado, pero sí una buena práctica alineada con cómo los buscadores segmentan el contenido.
- **Mantenibilidad y escalabilidad:** tokens (`--color-primary-dark`), utilidades (`.h3`, `.h4`, `.paquete-kicker`), un `<main>` único, CSS crítico ordenado y variantes de imagen obligatorias documentadas en `CLAUDE.md`. Las páginas nuevas nacen correctas y se evita volver a introducir la misma deuda técnica.

---

## 10. Pendientes tras el deploy, con criterios de aceptación

| # | Tarea | Criterio de aceptación | Cuándo |
|---|---|---|---|
| 1 | Verificar las redirecciones en producción (muestra de 10 orígenes) | Cada origen muestra la página de redirección con canonical al destino y llega al destino en 1 salto | Día del deploy |
| 2 | Re-auditar las 82 URLs con la misma herramienta del CSV y guardar `lighthouse-report-AAAA-MM-DD-despues.csv` | Comparativa frente a la línea base de la sección 3 | 1–3 días después del deploy |
| 3 | PageSpeed Insights en `/`, `/nosotros/`, `/contacto/`, `/servicios/agente-ia-ventas/`, Panamá y Guayaquil | CLS ≤ 0,1 y LCP ≤ 2,5 s (lab móvil); SEO 100; Accesibilidad 100 | 1–3 días después |
| 4 | Search Console → Páginas: "No encontrada (404)" y "Página con redirección" | Las URLs migradas pasan de 404 a "Página con redirección" | 2–4 semanas |
| 5 | Search Console → Core Web Vitals (móvil y escritorio) | Se mantienen las URLs "Buenas"; ninguna pasa a "Necesita mejora" | 28 días |
| 6 | Search Console → Sitemaps enviados | Solo `sitemap.xml`, sin errores | Día del deploy |
| 7 | Log de cierre `log/AAAA-MM-DD-cierre-plan-seo-tecnico.md` con la tabla antes/después | Plan cerrado en `ESTADO_ACTUAL.md` | Tras los puntos 2–5 |

**Aviso para el commit:** `_site/` está versionado aunque figure en `.gitignore`. Hoy hay 4 archivos de `_site/` modificados por la regeneración local. El equipo debe decidir si se incluyen o si se aplica `git rm -r --cached _site`. Además, `_includes/css/cookie-banner.css` es un archivo nuevo sin seguimiento: **hay que añadirlo al commit**, o el banner de cookies se quedará sin estilos en producción.

---

## 11. Limitaciones y riesgos declarados

1. **Sin medición de producción después de los cambios.** Todo lo verificado es local o de laboratorio sobre una copia estática. El impacto real se confirmará con los pendientes de la sección 10.
2. **Laboratorio frente a campo.** Lighthouse es una corrida simulada con alta variabilidad. Las cifras A/B de la Fase 3 son medianas de 3 corridas en el mismo entorno, pero no sustituyen a CrUX.
3. **El CLS local sin limitación de red** (0,000) confirma que el mecanismo está corregido, pero no simula redes lentas. La prueba estructural de la Fase 2 ("solo CSS en línea") es la evidencia principal, porque reproduce el peor caso.
4. **Redirecciones por meta refresh**, no 301 HTTP (limitación de GitHub Pages; ver 4.1).
5. **CSS en línea ≈ 15–16 KB**, algo por encima del objetivo orientativo de 14 KB. Se puede mejorar minificándolo.
6. **Cambios visuales intencionales** por contraste: el dorado es más oscuro sobre fondos claros, la CTA de WhatsApp lleva texto oscuro y los nombres del equipo son blancos. Conviene que diseño los valide.
7. **GTM sin optimizar** por decisión del equipo. Sigue siendo el mayor consumo de CPU de terceros.

---

## 12. Hallazgos fuera de alcance recomendados al equipo

Ordenados por impacto SEO estimado.

| Prioridad | Hallazgo | Por qué importa |
|---|---|---|
| Alta | **`og:image` y `twitter:image` apuntan a archivos inexistentes** en la home (`/img/marketing-digital-since-1440.jpg`), Zipaquirá, `/gracias/` y un post. El problema es anterior a este plan: esos archivos nunca estuvieron en git | Al compartir en redes o mensajería no hay imagen; resta CTR social y confianza |
| Alta | `/blog/como-funciona-manejo-redes-sociales-empresas-colombia/` tiene `noindex` pero **recibe redirecciones** de 2 URLs antiguas | La señal consolidada acaba en una URL que no se indexa. Hay que decidir si se indexa o si se cambia el destino |
| Media | Títulos de más de 60 caracteres reportados en el CSV | Riesgo de truncado en la SERP (meta tags) |
| Media | `/blog/casos-estudio/` con ≈ 226 palabras | Contenido escaso en una página de categoría (contenido) |
| Media | GTM + Clarity: 250–490 ms de CPU | Posible impacto en INP; revisar disparadores |
| Media | `itemprop` sin `itemscope` en `/blog/seo-para-agencias-marketing-colombia/` | Microdata inválida (plan de schema) |
| Baja | `nosotros.html`: la descripción de María Camila termina en "inspiran y行动." | Error de contenido visible (calidad percibida, EEAT) |
| Baja | `_includes/blog-post-card.html` contiene otros includes concatenados | Deuda técnica: hoy no rompe nada, pero confunde |
| Baja | Bloque `sitemap:` muerto en `_config.yml` (jekyll-sitemap no está activo) | Limpieza de configuración |
| Operativa | Revisar en Search Console qué sitemaps están enviados | Evitar sitemaps obsoletos |

---

## 13. Anexos

### 13.1 Documentación generada

- **Este informe:** `_plans/history/informe-plan-seo-tecnico-since-2026-09-17.md`. Es el resumen de referencia; los archivos del plan (`_plans/sofi/`) se eliminaron tras completarse para no dejar planes ya ejecutados en el repo.
- `_plans/history/log/2026-09-17-fase-1-seo-tecnico.md`
- `_plans/history/log/2026-09-17-fase-2-cls.md`
- `_plans/history/log/2026-09-17-fase-3-lcp-tbt.md`
- `_plans/history/log/2026-09-17-fase-4-accesibilidad-validacion.md` (incluye la verificación integral)
- `_plans/history/ESTADO_ACTUAL.md` (sección 6)
- `auditorias-since-colombia/memoria/00-memoria-plan-seo-tecnico.md` (memoria para retomar)

### 13.2 Archivos de código modificados (resumen)

| Grupo | Archivos |
|---|---|
| Configuración | `_config.yml`, `_redirects` (inventario), `.claude/CLAUDE.md` |
| Layouts | `default.html`, `categoria.html`, `legal.html` |
| Includes | `head.html`, `header.html`, `styles.html`, `cookie-banner.html`, `blog-related-posts.html` |
| CSS | `critical.css`, `header.css`, `buttons.css`, `universal.css`, `pages.css`, `agente-ia-ventas.css`, `recursos.css`, `cookie-banner.css` (**nuevo**), `css/styles*.css` |
| Páginas | `index.html`, `contacto.html`, `nosotros.html`, `servicios.html`, `404.html`, `gracias.html`, `landing-leadsy.html`, `blog/index.html`, 3 categorías, 2 autores, 10 páginas de sector, 9 de ciudad |
| Servicios | `_servicios/` (creación web, SEO, agente IA, branding, campañas) |
| Posts | Front matter `redirect_from:` y referencias de imagen en varios posts; HTML del post de Guayaquil |
| Imágenes | 180 variantes nuevas de heros + 99 recompresiones sobre sí mismas |

En total hay unos 70 archivos de código fuente modificados, más 1 nuevo (`cookie-banner.css`) y 279 archivos de imagen entre nuevos y recomprimidos.

### 13.3 Glosario breve

- **CrUX:** Chrome User Experience Report, datos reales de usuarios de Chrome en los últimos 28 días. Es lo que usa Google para la señal de experiencia de página.
- **CLS / LCP / INP / TBT:** desplazamiento acumulado del diseño, tiempo hasta el elemento visible más grande, latencia de interacción y tiempo total de bloqueo del hilo principal (el indicador de laboratorio más cercano a INP).
- **CSS crítico:** estilos mínimos en línea para pintar correctamente el primer pantallazo.
- **axe-core:** motor de reglas de accesibilidad que usa Lighthouse para calcular su puntuación.
- **Meta refresh + canonical:** mecanismo de redirección del lado del cliente que usa `jekyll-redirect-from` en hostings sin reglas de servidor.
