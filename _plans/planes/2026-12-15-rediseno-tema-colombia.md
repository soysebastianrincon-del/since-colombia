# Rediseño de Colombia con el tema since-tema v0.5.0 y fase 2 por país (2026-12-15)

> Estado: ejecutado (2026-12-15, `b4eee5f`, `e57a8ec`, `4cca317` y `85cf921`; en vivo).

Pedido de Julián (2026-12-15, 00:08): Ecuador primero como piloto (publicado el 15-dic, commits `7f4740b` y `e80c666` de `since-ecuador`) y después Colombia, con la fase 2 por país a la vez. «Cuida sobre todo el contenido SEO. Puedes aumentar el número de secciones si es necesario pero cuidando el diseño ya establecido.» Publicación por lotes en `main` (Cloudflare Pages), con el comparador antes de cada push.

## Qué ya está hecho (infraestructura, 15-dic)

`Gemfile` con `since-tema` en la etiqueta v0.5.0; `_config.yml` con las claves del tema; `default.html` encadenado a `tema-base`; includes de extensión (`seo.html`, `analitica-*`, `cuerpo-atributos`, `head-extra`, `cierre-body`, `menu-extra`, `pie-extra`); CSS viejo en `@layer compat.viejo` y ajustes de Colombia en `compat.sitio` (`_includes/css/ajustes-tema.css`). `general.html` y `servicios.html` imprimen solo `content` cuando la página lleva `tema: componentes`.

## Cómo se rehace una página con componentes

- Modelos: Ecuador ya rehecho (`~/dev/sitios/since-ecuador/index.html`, `servicios.html`, `contacto.html`, `nosotros.html`, `_servicios/*.html`) y México (`~/dev/sitios/since-mexico`). Componentes y parámetros: comentario al inicio de cada archivo de `~/dev/sitios/since-tema/_includes/tema/`. Clases de maqueta en `~/dev/sitios/since-tema/_sass/since/tema.css` y `portada.css` (banda, banda--plata, ancho, pila, cabeza, cabeza--centro, columnas, columnas__fija, filas, nota, tabla stack, scroll, cta, aparece, avatares, chips…). No se crean clases ni CSS nuevos; cero `style=`.
- Front matter: se conserva `layout:` (nunca cambia), `title`, `description`, `h1` (el H1 del componente da el mismo texto que `page.h1`, partido en `h1` + `h1_marca`), `hero`, `jpg`, `alt`, `excerpt`, `faq`, `sitemap`, `date`, `redirect_from`; se suman `tema: componentes` y `css: [portada]`. `last_modified_at` solo si cambia el contenido, con la fecha real (`.claude/CLAUDE.md`).
- Precios en `bento` y `srv`: `desde:` con el número ya en pesos y el separador de miles del sitio, y `unidad:`. La moneda sale de `site.moneda` (COP).
- CTA: `tema/hero.html` o `tema/portada.html`, `tema/boton-cta.html`, `tema/dif.html`, `tema/cierre.html`, con `mensaje` prellenado propio de la página y `ubicacion` única en la página. El hero lleva `ubicacion="hero"` (GTM lo usa). Un solo botón sólido por pantalla.
- Fotos reales: las del sitio y `img/equipo-*.avif` y `img/logos-partners/*.avif` de Ecuador (cópialas si no están en Colombia).
- Alianza con Julián Franco (asociado que gerencia la web y el SEO, enlace a https://juli.com.co/): `~/dev/sitios/since-ecuador/_includes/alianza.html` (cópialo a Colombia y cambia el H3 de Since a Colombia). Va en páginas web y nosotros; nunca en la home. El servicio de SEO no se toca hasta el 2027-01-07.
- FAQ: en `faq:` del front matter (lo emite `_includes/schema.html` como FAQPage) y visible con `tema/faq.html` sin `json`. Respuestas con HTML: revisa que el schema las limpie (`strip_html`).

## Reglas de contenido (fase 2 de Colombia, ficha del 14-dic)

- Keyword por URL: `informes/2026-12-08-keywords-colombia.md` §5. Keyword en title, description, H1, primer párrafo, al menos 5 H2 y 3 H3; variantes en alt, title de imágenes y enlaces. Gancho emocional y respuesta directa a la intención en el primer párrafo.
- Precios en COP (ficha, §Oferta): redes, Mercurio ya no se ofrece y Urano, Saturno y Júpiter están en revisión: se escriben «a cotizar según el alcance», sin cifra; Ads desde $800.000/mes más la pauta; branding paquetes desde $600.000; web (los de juli.com.co, siempre con «desde»): corporativa $3.000.000, amplia con blog $5.000.000, bilingüe $7.000.000, tienda Shopify $4.500.000, catálogo Shopify con WhatsApp $2.000.000; SEO: la página de SEO publica hoy «desde $1.500.000» y no se toca hasta el 7-ene, así que home y hub usan esa misma cifra; agente de IA sin precio.
- Sí se puede: equipo y oficina en Bogotá (Cra. 59 #152-52, piso 4), agencia de Colombia, «desde 2018», «más de 100 empresas» (con la aclaración de que suma todos los países donde trabaja Since). Ecuador (https://agenciamarketingecuador.com/) y México se nombran como sedes aparte, nunca como filiales y sin decir que se atienden desde Colombia.
- Prohibido: «gratis» y ofertas sin costo, video o edición de video como parte de un plan, permanencia mínima (todo es mes a mes), descuentos, resultados garantizados, clientes fuera de la lista de la ficha (Haskell Venezuela, Holographic Ecuador, Dra. Jazmín Landazábal; sus cifras sin fuente no se publican), «más de 70», el teléfono de Venezuela y el de Ecuador, cifras sin fuente.
- Ningún `[dato]` ni `[confirmar]` visible: donde falte una cifra va un texto verdadero o se quita la frase, y se anota en el informe.
- Similitud con la misma URL de Ecuador ya publicada < 0,30: `MSYS_NO_PATHCONV=1 PYTHONIOENCODING=utf-8 uv run -q --with beautifulsoup4 python C:/dev/sitios/since-ecuador/_plans/herramientas/similitud.py <build-co> C:/tmp/since-final/ec /ruta/`.
- No se pierde texto SEO: comparador contra `C:/tmp/since-base/co` sin pérdidas de palabras, enlaces internos, H1, title, description ni canonical (`C:/dev/sitios/since-ecuador/_plans/herramientas/comparar-builds.py`).
- No se toca: `_servicios/posicionamiento-web-seo.html` y el post «Qué es B2B» (hasta el 2027-01-07); los H2 de la home del commit `625a358`.
- Redacción: `~/dev/claude-personal/reglas-redaccion.md`. Sin mayúscula en cada palabra; subtítulos específicos (prueba del competidor).
- En Windows se edita con python (`newline="\n"`), nunca con la herramienta Edit.

## Reparto

| Parte | Quién | Archivos |
|---|---|---|
| Infraestructura | agente web-jekyll (hecha) y sesión principal | layouts, includes, CSS, `_config.yml` |
| Home | agente 1 | `index.html` |
| Hub, redes y Ads | agente 2 | `servicios.html`, `_servicios/administracion-redes-sociales.html`, `_servicios/campanas-ads-y-embudos-de-venta.html` |
| Web, branding y agente de IA | agente 3 | `_servicios/creacion-paginas-web.html`, `branding.html`, `agente-ia-ventas.html` |
| Contacto y nosotros | agente 4 | `contacto.html`, `nosotros.html` |
| Fase 2 en el resto | agente 5 | todo lo demás |

## Verificación antes de publicar

Build de producción, comparador completo, similitud con Ecuador, QA a 1280, 390 y 320 px con y sin movimiento reducido, `tema.css` ≤ 6 KB gzip, GTM solo en el dominio real. Push a `main` con el sí de Julián del 15-dic («De una vez»), revisión del despliegue de Cloudflare y informe en el hilo.
