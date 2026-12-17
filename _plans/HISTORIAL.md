# Historial de Since Marketing Colombia (since-web)

Una entrada por sesión con cambios. Solo se añade al final. Máximo 5 líneas por entrada; el detalle va en `planes/` o `archivo/` y aquí queda el enlace.

### 2026-08-07 — 10 páginas de sector BOFU, schema multipaís y limpieza de planes

- Schema: `areaServed` y `contactPoint` para CO, EC, VE y PA; `BlogPosting.author` enlazado al `Person`; `Service` por sector. Detalle: `archivo/2026-08-07-schema-multipais-y-limpieza.md`.
- 10 landing de sector (`/marketing-digital-para-*/`) con la misma maquetación y 5 CTA de WhatsApp: `archivo/2026-08-07-landing-pages-sector-bofu.md`, `archivo/2026-08-07-rediseno-clinicas-y-bug-hero.md`, `archivo/2026-08-07-rediseno-9-paginas-restantes.md`.
- Meta tags y keywords de las 10 páginas: `archivo/2026-08-07-auditoria-seo-meta-tags-keywords.md`. Finales de línea a LF: `archivo/2026-08-07-normalizacion-crlf-y-revision-final.md`.

### 2026-08-08 — Auditoría de Ahrefs remediada: 11 arreglos y 4 ciudades migradas de URL

- Foto de autor rota en 28 posts, canonical de `/contacto/`, guard de longitud del title, 24 títulos de blog acortados, hero de Barranquilla y 2 imágenes de más de 1 MB.
- Medellín, Bucaramanga, Cali y Manizales pasan de `/publicidad-digital-*/` a `/marketing-digital-*/` con 301.
- Detalle: `archivo/2026-08-08-remediacion-auditoria-ahrefs.md`.

### 2026-09-03 — Planes de schema y de contenido por embudo dados por superados

- Commit `c809efa` («gu'g»): 5 posts MOFU (agencia frente a equipo interno, cómo saber si la agencia funciona, cuánto tarda, cuánto cuesta y rinde, guía para conseguir clientes de forma predecible), 5 posts más, página de Pereira y `ProfessionalService`, `Service`, `geo` y `areaServed` por ciudad en `_includes/schema.html`. No hay bitácora de esa sesión: reconstruido desde el diff el 30-nov.
- Planes: `archivo/plan-mejora-schema.md` y `archivo/plan-contenido-embudo-cliente.md`.

### 2026-09-26 — Caída orgánica de la home: canibalización de «agencia de marketing» entre 8 URL

- Enlaces contextuales a `/` desde 8 posts, `/servicios/` y 10 ciudades; FAQ con `FAQPage` y precios en la home; `LocalBusiness` pasa a `ProfessionalService`; hubs `/ciudades/` y `/sectores/`.
- GA4 subreportaba desde el 29-may por Consent Mode: corregido en `0e750ab`.
- Detalle: `archivo/2026-09-26-caida-home-canibalizacion.md`.

### 2026-09-28 — Maquetación de la home, hero de posts y mapa de keywords por URL

- Cifras, precios e intro de servicios en la home; resumen solo en contenido informativo (fuera de 17 páginas); hero de posts sin excerpt duplicado; contrato sin permanencia.
- Detalle: `archivo/2026-09-28-maquetacion-home-y-hero-posts.md`. Mapa de keywords: `estrategia/2026-09-28-mapa-keywords-subtitulos.md`.

### 2026-10-07 — Hosting en Cloudflare Pages y cierre de pendientes del informe SEO multipaís

- DNS y hosting a Cloudflare; Netlify eliminado del repo; `_redirects` con sintaxis de Pages. Página de Houston creada. `whatsapp_contact` marcado como evento clave.
- Quedó sin terminar: activar la Bulk Redirect Rule (0 de 81 reglas daban 301) y volver a subir el CSV.
- Detalle: `archivo/2026-10-07-cierre-pendientes-informe-seo.md`.

### 2026-10-08 — Espacio negativo uniforme: 192 px en escritorio y 112 px en móvil entre secciones

- Escala `--space-*` con `.wrapper`, `.section` y `.flow`. Detalle: `archivo/2026-10-08-espaciado-uniforme.md`.

### 2026-11-07 — 291 encabezados H1–H3 con keyword distinta por URL en 54 archivos

- Sin «marketing médico» ni «consultor SEO» en encabezados. Detalle: `archivo/2026-11-07-encabezados-con-keyword.md`.

### 2026-11-10 — Sitemap con `lastmod` real y sin workflow propio de IndexNow

- Commits `06492a1` y `b2f2039`. Reconstruido desde `git log` el 30-nov: no hay bitácora de la sesión.

### 2026-11-19 — WhatsApp medido al abrir la app y botón de fuente preferida en Google

- `canales.js` 3.2 mide `whatsapp_contact` al abrir WhatsApp y `button_location` por página; botones de WhatsApp en verde (`9ffcc5d`, `352bf19`, `eb4fed3`).
- «Fuente preferida en Google» como botón de contorno con ↗ al final de los posts (`35eb6da`, `e3295fc`).
- Reconstruido desde `git log` el 30-nov.

### 2026-11-25 — Mapa de Google Maps en contacto y paquete Saturno de redes (24 y 25-nov)

- `c6d546b` («updates»): el iframe del mapa de la sede pasa a `_includes/mapa.html` con la URL en `_config.yml` (`mapa:`), usado en `/contacto/`.
- `aa243f5` («aaa») y `946a03b`: el paquete «Saturn» pasa a «Saturno» y «Jupiter» a «Júpiter» en el post de precios y en el servicio de redes. Descripción reconstruida desde los diffs el 30-nov.

### 2026-11-27 — Meta de «Qué es B2B» acortada a 144 caracteres y gemas al día

- Commits `22ae8a4` y `7d31ef8` (addressable 2.10.0, kramdown 2.6.1).

### 2026-11-28 — Caída de noviembre diagnosticada, sin cambios en el sitio

- Posición media 21,7 → 30,8 tras el core update del 10 al 24-nov y los cambios propios del 6 y 9-nov. Gaps TF-IDF en 7 páginas y 9 tarjetas en Trello.
- `_plans` vuelve a versionarse (`d49acad`). Plan: `planes/2026-11-28-caida-core-update-y-gaps-tfidf.md`. Nota de sesión: `archivo/2026-11-28-nota-sesion-caida-core-update.md`.

### 2026-11-30 — Dos H2 de la home pasan de «publicidad» a «marketing digital», en plena pausa de cambios

- Commit `625a358` («hjk,hfg», Camilo): en `index.html`, «Agencia de publicidad digital enfocada en ventas desde 2018» y «¿Buscas una agencia de publicidad que rinda cuentas?» pasan a «marketing digital»; el post «mejor agencia de publicidad en Colombia» gana un enlace a `/publicidad-digital-bogota/`.
- Rompe la pausa acordada el 28-nov y cae en la ventana que se mide el 3-dic. Sin decisión todavía: pendiente 1 del estado.

### 2026-11-30 — `_plans` pasa al formato único de la skill estado-proyecto

- Motivo: unificación de las carpetas de planes de todos los sitios (`C:\dev\sitios\_estrategia-agencia\planes\2026-11-30-formato-unico-plans.md`).
- `history/ESTADO_ACTUAL.md` se reparte: lo abierto pasa a `ESTADO-DEL-PROYECTO.md`, lo hecho a este historial y la tabla completa queda en `archivo/2026-11-28-estado-por-iniciativa.md`. Las 13 bitácoras de `history/log/` y los dos planes superados pasan a `archivo/`.
- `_plans/AGENTS.md` se borra (copia vieja de `.claude/CLAUDE.md`); el pendiente del service worker pasa a una línea del estado; CSV y keywords crudas a `datos/`.

### 2026-11-30 — Pendientes dudosos comprobados contra el sitio en vivo, GA4 y el repo

- Bulk Redirects de Cloudflare activos: 7 de 7 reglas probadas dan 301 al destino correcto. `page_view` ya no es evento clave en GA4. `geo` por ciudad existe en `_includes/schema.html` y los posts MOFU existen desde el 3-sep (`c809efa`). Los cuatro salen de los pendientes.
- Una prueba de arranque en frío (un agente leyó solo el estado y lo contrastó con el repo) encontró el commit `625a358` sin registrar y la falta de las reglas de edición de `.claude/CLAUDE.md`: corregido en el estado.

### 2026-12-02 — Enlaces a la web de Sebastián Rincón (sebastianrincon.co)

- `authors.yml`: `website` y `website_label` para Sebastián; Julián recibe `website_label`. La caja de autor de `post.html` ya no tiene fijo «Mira la web del SEO Julián Franco»: usa el texto de cada autor.
- `/autor/sebastian-rincon/`: botón a su web y `sameAs` en el schema Person. Footer de `/contacto/`: crédito de pauta y redes junto al de juli.com.co.
- Mismo cambio en since-ecuador. Sin cambio de contenido, así que `last_modified_at` no se toca.

### 2026-12-02 — Decisión de México, demo de presencia internacional y regla de Edit

- Edit probada en Linux sin corromper archivos; la regla de `.claude/CLAUDE.md` queda solo para Windows.
- Demo aprobada de la sección «presencia internacional» (mapa con rutas que se dibujan con el scroll, tarjetas por país y selector; 0 JS), con referencias de 21st estudiadas a nivel de código.
- Decisión: México se crea primero con el diseño nuevo como tema compartido y después se migran Colombia y Ecuador. Primera pasada de keywords de México (Ubersuggest, 2484). Todo en `planes/2026-12-02-mexico-y-rediseno.md`.

### 2026-12-02 (tarde) — Since México: estudio, arquitectura, tema compartido y demo

- Proyecto nuevo `~/dev/sitios/since-mexico` (sin git todavía) y tema `~/dev/sitios/since-tema` (gema v0.1.0, sin repo). Documentos en `since-mexico/_plans/estrategia/` 01 a 04 y `investigacion/B-competidores.md`; animaciones en `since-mexico/_plans/animaciones.md`.
- 14 SERP de México. «diseño de paginas web» descartada (SERP de gigantes); la página web apunta a «agencia de diseño web». Ciudades a fase 2, solo con caso local.
- Tema: gema git con tag y token de solo lectura (Colombia en Cloudflare Pages y Ecuador en GitHub Actions; los tres repos son privados).
- Decisiones de Julián: precio MXN = COP ÷ tasa oficial del día + 20 %, redondeado al centenar (TRM 3.490,60 y FIX DOF 19,6533 del 2-dic); factura con CFDI; WhatsApp mexicano pendiente; dominio pendiente, preferido sincemarketing.mx; flagship = manejo de redes sociales.
- Demo navegable (home + manejo de redes sociales + decisiones): https://claude.ai/artifact/Nnf9hPuUyitz78tze7cgss
- Colombia y Ecuador sin cambios.


### 2026-12-02 (noche): la medición de la caída se pasa al 10-dic

- Search Status Dashboard: el core update de noviembre terminó el 24-nov (06:03 PST) y el de diciembre está preanunciado desde el 24-nov, sin lanzar. La ventana 25-nov a 1-dic cae en los 7 días posteriores al update.
- Decisión de Julián: lectura preliminar el 3-dic y veredicto el 10-dic con la ventana del 2 al 8-dic. Ninguna página tocada.
- Inventario de lo que le falta a `since-tema` para alojar Colombia y Ecuador sin cambiar SEO: `planes/2026-12-02-requisitos-migracion-tema.md` (4 decisiones de Julián pendientes).

### 2026-12-02 — SERP y TF-IDF repetidos sin gastar créditos

- SERP de Google del 2-dic con `gl=co` (8 consultas, incluida «agencia de branding», antes sin datos) y páginas del top leídas con `curl`; `since_tfidf.py` reescrito, 0 créditos de Ubersuggest. Ninguna página tocada.
- Tabla de gaps: `planes/2026-12-02-gaps-tfidf-serp-refrescadas.md`.

### 2026-12-04 — Menos repetición de «Colombia» y «brandbook» según el TF-IDF del 2-dic

- Julián pidió el 3-dic editar con lo descubierto. Un solo tipo de cambio por página: bajar el término que más sobra frente al top.
- `/blog/que-es-b2c-significado-ejemplos-colombia/`: 8 menciones de «Colombia» fuera del cuerpo útil (frases, alt y una FAQ). Title, H1 y URL sin cambios.
- `/servicios/creacion-paginas-web/`: «Colombia» fuera de un H2, del título de las FAQ y de una tarjeta de blog.
- `/servicios/branding/`: 10 «brandbook» cambiados por «manual de marca» o «identidad visual» en texto, H3 y título de FAQ. Nombres de paquete sin cambios.
- Tarjeta: https://trello.com/c/kN0K7wzo

### 2026-12-08 - Colombia como proyecto propio: ficha, estudio de keywords y respuesta de Since
- Por qué: Julián cree que Ecuador está penalizado por compartir contenido con Colombia. Search Console no muestra penalización por duplicado: las 10 URL principales de Ecuador están indexadas con su propia canónica. Decisiones de Julián: cada sitio atiende solo su país, Venezuela y Panamá van con Colombia y el teléfono de Colombia es 316 052 0942.
- Respuesta de Since (13:17): el mismo diseño en los tres países con `since-tema`; logo amarillo y blanco sobre fondo negro, menú y página en blanco, separadores plateados, pie negro y sin naranja; cada sitio se presenta como agencia de su país; se retira el plan más pequeño de redes; el equipo propone los precios de web y SEO de 2027. La fase 4 del plan vuelve al tema compartido.
- Creados: `_plans/ficha.md` y `_plans/informes/2026-12-08-fichas-hallazgos.md`, `-keywords-colombia.md`, `-mercados.md` y `-pedido-since.md` (11 tandas, sin enviar). Ninguna página tocada. Sin commits todavía.
- Plan y orden: `~/dev/claude-personal/planes/2026-12-08-since-tres-proyectos-por-pais-plan.md` y `2026-12-08-since-por-pais-fichas-y-estudio-de-keywords-de-colombia-ecua.md`.

### 2026-12-08 (tarde) - Respuestas de Julián en la ficha y los hallazgos
- Por qué: Julián respondió a las 14:41 las preguntas del pedido a Since.
- Respuestas de Julián (14:41): ningún país incluye video; se retira toda oferta gratis; «desde 2018» y «más de 100 empresas»; Julián es el asociado profesional que gerencia la web y el SEO, y sus precios de web y SEO son los de juli.com.co; permanencia: ninguna; cada país es una agencia propia que enlaza a los otros dos como sedes aparte; facturación, impuestos, titularidad, aprobaciones y contactos de Ecuador y México están fuera del alcance.
- Cambió: `_plans/ficha.md` (sin `[dato]` ni `[confirmar]` en lo respondido; 30/29 a 10/18), `_plans/informes/2026-12-08-fichas-hallazgos.md` (pedido reducido a teléfono de la ficha y 3 casos; 9 grupos de cambios de sitio, sin hacer) y `_plans/ESTADO-DEL-PROYECTO.md`. Ninguna página tocada. Commit previo: `2a5fa6a`.
- Plan y orden: `~/dev/claude-personal/planes/2026-12-08-since-por-pais-fichas-y-estudio-de-keywords-de-colombia-ecua.md` (casilla 10).

### 2026-12-10 - Veredicto de la caída de noviembre y reversiones del servicio SEO y B2B
- Por qué: medición acordada por Julián el 2-dic (ventana 2 a 8-dic). El core update de diciembre seguía sin desplegarse; el spam update de diciembre empezó el 8-dic.
- Resultado: sin recuperación (sitio 13 clics y posición 35,7 frente a 54 y 21,8). Servicio SEO en posición 50,9 y «Qué es B2B» con 346 impresiones frente a 1.982.
- Cambió: commit `5c509be` (6 encabezados del servicio SEO como antes de `a8bf202`; title de B2B con «Significado» como antes de `0be4277`), publicado en Cloudflare Pages y comprobado en vivo. Tabla y decisión en `planes/2026-11-28-caida-core-update-y-gaps-tfidf.md`. Medición a 28 días: 2027-01-07.

### 2026-12-10 (tarde) - Las 3 tarjetas de Colombia: diseño web, Bogotá y costo de un empleado
- Por qué: mismas 3 tarjetas que se cerraron en Ecuador el 10-dic (traspaso `planes/2026-12-10-traspaso-tarjetas-colombia.md`). El core update de diciembre seguía sin desplegarse.
- `/servicios/creacion-paginas-web/`: línea de plazo, propiedad y costo anual bajo los planes; FAQ de plazo y de pago único iguales a la línea. Datos comprobados el 10-dic en juli.com.co (cómo trabajamos, consultorio en Google y cuánto cuesta una página web). Sin alargar: se quitó relleno, incluida la cifra sin fuente del 87 %.
- `/publicidad-digital-bogota/`: «Bogotá» de 35 a 10 en texto visible; cifras sin fuente fuera (11,9 millones, 62 %, 46 %, 791 startups, 84 %, 99,5 %, tres casos anónimos y «resultado típico»); suma redes sociales, marca, experiencia y el caso de la Dra. Jazmín Landazábal. Title, description, H1 y H2 con clics sin cambios.
- `/blog/como-elegir-agencia-marketing-digital-colombia/`: bloque del costo de un community manager en nómina (≈ $2.716.000 con el mínimo, ≈ $3.752.000 con $2.500.000) con fuente por fila, comparación con Imagina Colombia y Kerawa Creativa (precios comprobados el 10-dic) y FAQ nueva. Freelance sin fuente: el texto lo dice.
- Revisado por `eq-verificador` y `eq-revisor`. Sin build local (sin gemas en la sesión). Registro creado: `registro-cambios-seo.md`.
- Fuera del alcance, para la orden de cambios del sitio: «+70 empresas» y precios de la FAQ y la description de Bogotá, «leads en 30 días» en su FAQ, «más de 150 proyectos», «hosting de por vida» del schema, «menos de 2 segundos» y «Descargar gratis» en diseño web.

### 2026-12-11 - Titularidad de cuentas en redes y Ads
- Por qué: tarjeta «Pedir a Since los 6 datos» (https://trello.com/c/uA7yMWpS). Julián respondió el 11-dic: todo queda a nombre del cliente, sin permanencia, el SEO lo hace él (desde 2019), el NIT no va y los plazos son los de juli.com.co.
- Cambió: nota bajo los planes de `/servicios/campanas-ads-y-embudos-de-venta/` y `/servicios/administracion-redes-sociales/` (cuentas y perfiles a nombre del cliente).
- En espera: la página de SEO (nota de quién hace el SEO, plazos de juli.com.co y SEO B2B desde $1.600.000 para 2027) no se toca antes de la lectura del 2027-01-07 de las reversiones del 10-dic.

### 2026-12-11 — WhatsApp sin cuadro «¿App o WhatsApp Web?»
- Se quita el cuadro propio; cada botón es `https://wa.me/NUM?text=…` con `target="_blank"` y la medición es un solo push al dataLayer en el clic. Commit 469617a (local, sin push). Plan: `~/dev/claude-personal/planes/2026-12-11-whatsapp-sin-cuadro.md`.
- Vuelve a medir en el clic; los botones salen con `?text=` y `_blank`.

### 2026-12-13 — GTM solo en el dominio real
- Por qué: GA4 recibía visitas de localhost, 127.0.0.1 y vistas previas (tarjeta https://trello.com/c/LGyHiMC7).
- Cambió en `_includes/head.html`: gtm.js solo se pide si el host es `agenciasincemarketing.com`, con o sin www. Sin condición de Liquid: el build de Cloudflare Pages se configura en el panel y no se sabe si usa `JEKYLL_ENV=production` [confirmar].
- Comprobado el 2026-12-14: build de producción y local sin errores (en local no sale el código de Google o solo se pide en el dominio real), el HTML cambia solo en ese bloque frente a `main`, y `auditoria.py` sin problemas nuevos.
- Publicado el 2026-12-14 con el sí de Camilo (commit `65f8a6a` en `main`; despliegue correcto). Falta la excepción de host en el contenedor de GTM (cuenta de GTM, con el sí de Julián o Camilo).

### 2026-12-14 — Eventos clave de GA4 (tarjeta https://trello.com/c/Dp0cOvdX)
- Por qué: la tarjeta pedía quitar `page_view` de eventos clave porque inflaba los contactos. Revisado por la API el 13-dic: `page_view` solo fue evento clave del 7-oct al 9-nov (de ahí los 1.370 de la tarjeta); ya no lo era. Lo que sí inflaba era el recuento por evento: 422 `whatsapp_contact` en 178 sesiones (13-sep a 12-dic).
- Cambió en GA4 `properties/497036253` (Administrar > Eventos > Eventos clave, desde el Chrome de Camilo con su sí): `whatsapp_contact`, `contact_click` y `generate_lead` pasan a «Una vez por sesión»; se desmarcan `qualify_lead` y `close_convert_lead`, que el sitio nunca envía. `purchase` queda (es de Google y no se puede borrar). Comprobado por la API el mismo día.
- Sin Google Ads vinculado a la propiedad: el paso 3 de la tarjeta no aplica.
- Efecto: desde el 14-dic un evento clave es una sesión con contacto real (WhatsApp, teléfono, correo, agenda o el formulario de recursos). No comparar con las cifras anteriores.

### 2026-12-14 — `_plans` limpio de la copia vieja que trajo `dac77db`, ficha y estado al día
- Por qué: `dac77db` (10-dic) se armó sobre una copia de `_plans` anterior al 30-nov y volvió a meter `history/`, `AGENTS.md`, `temas/`, `cuentas-facebook/` y un CSV de redirecciones viejo (83 reglas, `include_subdomains=TRUE`), distinto del vigente de `datos/`.
- Cambió: se borraron los duplicados exactos y el CSV viejo; las 12 bitácoras del 17-sep al 18-nov, el estado viejo (18-nov) y las auditorías de septiembre pasaron a `archivo/`. `ficha.md`: SEO B2B y médico desde $1.600.000 (juli.com.co, 12-dic), titularidad a nombre del cliente, SEO de Julián desde 2019 y NIT que no se publica (Julián, 11-dic). Estado reescrito tras el veredicto del 10-dic.
- Corrección: el commit de WhatsApp `469617a` que la entrada del 11-dic da como «sin push» se publicó como `3b988e7`.

### 2026-12-15 — Colombia con since-tema v0.5.0 y fase 2 por país (pedido de Julián del 15-dic, «De una vez»)
- Infraestructura: Gemfile en la etiqueta v0.5.0, `default.html` sobre `tema-base`, includes de extensión, CSS viejo en `@layer compat.viejo` y `ajustes-tema.css` en `compat.sitio`. WhatsApp flotante (y su globo) oculto mientras se ve el hero (`canales.js` 4.1). Buscador con tokens del tema en páginas de componentes. FAQ del schema sin HTML.
- Con componentes: home, `/servicios/`, redes, Ads, web, branding, agente de IA, contacto y nosotros. SEO y «Qué es B2B» sin tocar hasta el 2027-01-07; H2 de 625a358 conservados.
- Fase 2: «más de 100», sin «gratis» como oferta, Mercurio fuera y redes «a cotizar», precios web de juli.com.co, agente de IA sin precio ni descuento, sin teléfonos de Ecuador y Venezuela, `areaServed` CO-VE-PA, NIT fuera, cifras sin fuente fuera (sectores, ciudades, testimonios sin respaldo en la ficha).
- Comparador contra main: cero palabras ni enlaces internos perdidos salvo los 2 vídeos de testimonios de la home (y sus VideoObject). Cambian descriptions de home, contacto, nosotros, Bogotá, recursos y hub, y title de redes (quitaba el plan de $750.000, que ya no existe). Similitud con Ecuador entre 0,016 y 0,171.

### 2026-12-15 — Ajustes al lote de Colombia (nota del proyecto sobre b4eee5f)
- Fuera el horario «lunes a viernes, 9:00 a 18:00» del texto de contacto y nosotros (sin confirmar en la ficha). El `openingHoursSpecification` del schema ya existía antes del rediseño y sigue: decide Julián.
- `casos-exito-latinoamerica` (H1 y description) y `testimonios-de-clientes` (description) sin Ecuador. Línea vacía de «Denominación social» fuera de los legales.
- Houston ya tenía su propio `areaServed` (Houston, Estados Unidos) en su Service; el sitio sigue en CO, VE y PA. `/recursos-gratuitos/` mantiene «gratuitos» en title y URL.
- Includes viejos sin uso (`head`, `nav`, `footer`, `styles`, `scripts`, `css/styles.css`): comprobado con grep que nadie los llama; no se borran sin el sí de Julián.

### 2026-12-15 — hreflang con Since Ecuador sobre el tema since-tema

- Home, `/servicios/creacion-paginas-web/` y `/servicios/agente-ia-ventas/` anuncian es-CO, es-EC y x-default (es-CO) desde `_data/versiones.yml`, el mismo archivo que since-ecuador. El include va en `_includes/seo.html`, porque desde hoy el `<head>` lo arma el tema. Tarjeta WnmGdvx1.
- La limpieza de Ecuador en textos, casos, testimonios y legales quedó como la dejó Julián en `e57a8ec`.

### 2026-12-15 — Repo al estándar (tarjeta LE9CANEW)
- `CLAUDE.md` en la raíz con lo propio de `.claude/CLAUDE.md` (Cloudflare, LF, 5 variantes de `hero:`, `last_modified_at`, front matter, CSS, hreflang) y el mercado Colombia, Venezuela y Panamá; fuera `.claude/CLAUDE.md` y las 6 skills del kit viejo, que no tenían nada propio fuera de eso.
- `.claude/settings.json` de la plantilla; `.claude/settings.local.json` y `.vscode/` fuera de git; `.gitignore` estándar (ya no ignora `.claude/` entero).
- Cabecera «> Estado:» en 3 planes; `demos/` pasa a `archivo/demos/`; las entradas «(tarde)» y «(noche)» del 2-dic pasan a `###`.
- `CLAUDE.md` puesto al día con el tema since-tema (head, CSS, analítica y teléfonos).

### 2026-12-15 — Equipo duotono, tarjetas a 3 columnas y piezas que acompañan las secciones largas (tema v0.6.0 y v0.7.0)
- Por qué: Juli vio servicios con bloques de solo texto, tarjetas apretadas en 4 o 5 columnas y el carrusel del equipo anticuado.
- Cambió: Nosotros con `tema/equipo.html`, retratos duotono del 21st 38219, sin carrusel y a 3 columnas en celular. Las tarjetas `srv__lista` y `cas__rejilla` van a 3 columnas como máximo; los pasos de 5 o más van en filas de 3. Hay piezas `tema/grupo.html` y pantallas en las secciones largas de servicios y en la mitad baja de la home (`css: [portada, secciones]`; piezas nuevas `ia` y `marca`).
- Herramienta: `_plans/herramientas/secciones-sin-visual.py`, que marca tramos de más de 250 palabras sin visual y rejillas de más de 3 columnas. La regla quedó en las skills `metodo-web` e `interactividad-wow-seo`.
- Comprobado: comparador sin pérdidas, QA a 1280, 390 y 320 px con y sin movimiento, y despliegue en vivo.
- Falta: los posts (más de 70 tramos largos por sitio) y la tanda de astronautas sin fondo, que espera el visto bueno de Juli.


### 2026-12-16 — Testimonios desde las opiniones de la ficha de Google, con enlace a cada una (tema v0.9.6)
- Por qué: Julián pidió usar las opiniones de la ficha de Google en lugar de los testimonios del sitio y enlazar cada una (regla 3 del protocolo).
- Cambió: la home lleva las 8 opiniones (5,0) además de los 2 videos, que se quedan; Ads, redes y branding llevan 3 cada una, con títulos que solo afirman lo que dicen las opiniones. Salen Henry Franco (home), Dr. Daniel Cardona y Mía A.L (redes), Abby y Dra. Flor Arias (branding) y Dra. Jazmín Landazábal (Ads). Citas textuales; los cortes van con «…». Enlaces `maps.app.goo.gl` sacados del botón Compartir de cada opinión y comprobados contra el ID de la opinión. Sin schema de reseñas (Google no admite reseñas copiadas de otro sitio).
- Tema v0.9.6 (rama `testimonios-google-v0.9.6` de since-tema, desde v0.9.5): campo `url` por cita, letra de lectura con más de 4 tarjetas y rejilla de 3 columnas como máximo.
- Comprobado: build con el tema local, capturas a 1872, 390 y 320 px, sin desborde horizontal, CSS de testimonios en 867 B con gzip.
- Publicado el 2026-12-16 (commit `3a796c7`, Cloudflare Pages en verde). Falta: la dirección de la ficha (Cl. 140 #11-45) no coincide con la del sitio.
- Después, el mismo día: `testimonios-de-clientes.html` también pasa a las 8 opiniones de Google, completas y con su enlace (comprobadas con hash contra Google Maps), y salen las 9 citas viejas (3 en rejilla y 6 con logo). Los videos se quedan. El include heredado `testimonios.html` admite `muro=true` y la tarjeta `testimonio-card.html`, `url`; el enlace va en blanco (`ajustes-tema.css`), sin el amarillo de conversión. Los logos de `img/logos-social-media/` quedan sin uso.

### 2026-12-16 — Precios en tarjetas con neuromarketing y planes de redes del PDF de Since (tema v0.9.7)
- Por qué: Juli pidió mostrar los precios en tarjetas con neuromarketing y Since entregó el PDF `_plans/Webs since.pdf` con los planes de redes: Urano $1.350.000, Saturno $1.850.000 y Júpiter $2.800.000 al mes.
- Tema `since-tema` v0.9.7 en la rama `precios-neuro` (worktree `C:\dev\sitios\since-tema-precios`, commit 105a717, sobre v0.9.6, etiqueta `v0.9.7` en GitHub): `tema/paquetes.html` (destacado, sello, por_unidad, garantia, prefijo, grupo y boton por paquete), `tema/tarifas.html` y el módulo `precios.css`.
- since-web: home con tarifas en tarjetas (sale la tabla); redes con los precios nuevos (paquetes, FAQ, H2, sin tabla); Ads y branding con destacado; diseño web con dos bloques de paquetes (web y Shopify); «desde $1.350.000» en `contacto.html`, `servicios.html`, la home y las tarjetas «otros» de 4 servicios; y el post de cuánto cobra una agencia. `_plans/ficha.md` con los planes del PDF.
- Revisión `eq-revisor`: 4 fallos, corregidos. Commit: el de «Precios en tarjetas con neuromarketing» del 2026-12-16. Orden: `planes/2026-12-16-precios-en-tarjetas-con-neuromarketing-tema-y-since-web.md`.
- Publicado el 2026-12-16: el tema pasó a `main` de since-tema como v0.11.4 (`71e0e60`, encima de la v0.11.3 de la otra sesión; la etiqueta v0.9.7 queda sin uso) y since-web subió con `ec03c34` y `ed5f4d7`. Cloudflare Pages correcto; en vivo, la home con 7 tarjetas de tarifa y las páginas de redes, Ads, branding y diseño web con el plan destacado.

## 2026-12-16 · Tema único en main y ritmo visual en ciudades, sectores y posts

- Por qué: Juli confirmó que todo sale de un solo tema en `main` y pidió seguir con ciudades, sectores y los posts con más clics, por lotes con `secciones-sin-visual.py` y el comparador en verde.
- Tema: `main` de since-tema une diseno-mexico (v0.11.1), los astronautas recortados (v0.9.5) y el enlace a cada opinión (v0.9.6). Etiquetas v0.11.2 y v0.11.3, y v0.11.5 y v0.11.6 desde `main` (piezas bajo los títulos de la capa compat y dentro de los posts). La v0.11.4 es la de precios de la otra sesión.
- Lote 1 (983b20d): piezas del tema en 18 páginas de ciudades y sectores y en `/ciudades/`; `faqs.html` acepta `pieza=`. Quedan sin visual solo las preguntas frecuentes.
- Lote 2 (c44ce1a): 6 posts con más clics de Search Console (90 días), con piezas bajo los títulos que abrían tramos largos. `cuanto-tarda` ya cumplía y «Qué es B2B» espera hasta el 2027-01-07. Quedan dos tramos de cierre (Venezuela 366 y «Más artículos» de cuanto-cobra, 259).
- Herramienta: `secciones-sin-visual.py` ahora cuenta como visual las piezas con `aria-hidden`, el formulario de Kommo y las tablas, y trata como FAQ la sección «Preguntas frecuentes» escrita en el post.
- Comprobado: el comparador sin pérdidas en contenido (solo sube el `wordCount` del schema de los posts por el marcado de las piezas), QA sin desbordes ni errores a 1280, 390 y 320 px, y los builds con el Gemfile real iguales a los del tema local.

## 2026-12-16 · Tarjetas de precios con las animaciones de un modelo de 21st

- Por qué: Julián pidió usar un modelo de 21st con sus animaciones en CSS y JS para las tarjetas de precios.
- Modelo: Pricing Plan Tilt (21st 46292), reescrito sin React ni framer-motion en since-tema v0.11.8 (`precios.css` en la capa movimiento y `assets/tema/precios.js`, 0,9 KB con gzip). Queda: luz que recorre el borde del plan destacado solo mientras se ve y, con mouse desde 900 px, inclinación 3D de hasta 5°, elevación y brillo en el destacado. Fuera: selector mensual/anual y su sello de ahorro, dígitos que ruedan, selección con atenuado y cascada de ítems (presupuesto de interacción).
- Revisión `eq-revisor`: reprobada al principio por la versión (la 0.11.5 ya existía), la luz sin pausa, el presupuesto, la vuelta de 0,5 s y el script sin `css: [precios]`; todo corregido. Otra sesión publicó entre tanto su v0.11.7 (tema.css más liviano) y el trabajo quedó encima, como v0.11.8.
- Comprobado: inclinación y vuelta a reposo a 1280, luz pausada fuera de pantalla, nada con movimiento reducido, sin desborde a 390 y 320, sin errores de JS ni hojas 404. Ficha en `animaciones.md`; orden: `planes/2026-12-16-tarjetas-de-precios-con-animaciones-de-21st-pricing-plan-til.md`.

### 2026-12-16 — Testimonios de clientes rehecha con los componentes del tema
- Por qué: Julián vio que la parte baja de la página seguía con el diseño viejo (logo, «Muy inteligente», garantías, formulario).
- Cambió: `testimonios-de-clientes.html` pasa a `tema: componentes`: hero con las fotos de Sebastián, Laura, Natalia y Michael (los nombra una opinión), slider con los 2 videos y las 8 opiniones de Google con su enlace, cifras (5,0, 2018, +100), «lo que Since sí promete» y cierre. Las opiniones largas van en fragmentos textuales: el slider usa letra grande. Sale la sección de garantías: «agencia premium» y «director a cargo de cada proyecto» no están en la ficha (garantías: ninguna confirmada); en su lugar, sin permanencia, cuentas a nombre del cliente, reporte mensual y sin resultados garantizados. Sale el formulario: el cierre va a WhatsApp.
- Comprobado: build, `secciones-sin-visual.py` sin hallazgos, capturas a 1489, 390 y 320 px sin desborde ni citas cortadas.
- Queda sin uso el include heredado `_includes/testimonios.html` (y `testimonio-fila.html`); se borra con el sí de Julián.

## 2026-12-16 · Safari: animaciones de scroll movidas por JavaScript (since-tema v0.11.9)

- Por qué: en Safari del Mac mini las animaciones de scroll se quedaban a medias (final de la portada sobre el H1, preguntas frecuentes en gris). El CSS está bien: son fallos de Safari estable con `animation-timeline` (view-timeline con nombre, sticky, cambios de altura), arreglados en Safari 27.3, todavía en beta. Julián eligió moverlas con JavaScript en Safari en vez de apagarlas.
- Cambio: `assets/tema/scroll-safari.js` (2,8 KB con gzip), cargado desde `tema-base.html`. Solo en WebKit (`hanging-punctuation`) toma las animaciones que crea el CSS, las pasa al reloj del documento en pausa y fija su avance con los rangos de la especificación (insets, zoom, contenedores propios, tramo sticky). Mismos `@keyframes`; Chrome y Edge siguen con el CSS nativo.
- Comprobado con Playwright sobre el build local: avance igual al CSS nativo de WebKit (máx. 0,003) en home, servicios, nosotros y contacto a 1440 y 390; rueda abajo y arriba sin estados a medias; Chrome sin cambios; nada escondido con movimiento reducido; p95 de 2 ms por cuadro. No se pudo probar en un Safari de Mac desde Windows: falta la prueba de Julián en el Mac mini.
- Orden: `planes/2026-12-16-safari-animaciones-de-scroll-movidas-por-javascript.md`.

### 2026-12-16 · Sin «gratis», sin «más de 70» y sin cifras que la ficha no respalda (https://trello.com/c/frNTtmYE)
- Por qué: tarjeta del 14-dic. El lote del 15-dic ya había hecho casi todo; esta sesión cerró lo que faltaba.
- Cambió: Bogotá (description y FAQ con Ads desde $800.000 más la pauta, sin «leads en 30 días»), diseño web y post de cuánto cobra (sin «menos de 2 segundos»), autor Sebastián Rincón (+100), 2 posts sin «diagnóstico gratuito» como CTA de agencia, ejemplo de redacción de `.claude` (más de 100) y comentario de `landing-leadsy.html`. `last_modified_at` 2026-12-16 en las páginas con contenido nuevo.
- Sin tocar, por decisión de Sofía: `/recursos-gratuitos/` (pendiente de Julián) y el «Descargar gratis» del servicio SEO (espera al 2027-01-07).
- Comprobado: grep de «Listo cuando» en 0 (solo queda «+70» dentro del base64 de una fuente en `landing-leadsy.html`, sin publicar); front matter YAML válido; `eq-verificador` sin fallos en las cifras cambiadas. Build de Sofía en local (127.0.0.1:4000): las 14 URL revisadas responden 200 con el texto nuevo, la FAQ de Bogotá y el `dateModified` del 2026-12-16 en el schema, y sin desborde a 390 px (Bogotá, diseño web y autor).
- Para Julián (lo informó el verificador): «hosting sin costo (GitHub Pages)» en diseño web; enlaces «descarga nuestra guía» en 2 posts; SEO «desde $1.500.000» en home, servicios, contacto, buscador, ciudades y posts (ficha: $1.600.000); «+8 años» de Sebastián Rincón; «30 días de ajustes» en diseño web.

### 2026-12-16 · Post de Caracas reforzado para Venezuela, sin URL nueva (https://trello.com/c/TyGPSKq3)
- Por qué: tarjeta del 14-dic. Venezuela se atiende desde este sitio y su única página es este post.
- Datos: Search Console, cuenta seo, país Venezuela, 15-ago-2025 a 14-dic-2026. El post suma 3.916 impresiones y 23 clics (pos. 17,1) con consultas comerciales («agencia de marketing digital en Venezuela» 356 impr. pos. 22; «en Caracas», «agencia de branding Caracas», precios). `/blog/marketing-digital-venezuela/` se queda con la informativa («marketing digital en Venezuela», 1.036 impr., pos. 8,6); los dos se enlazan y no se pisan.
- Cambió: `_posts/2026-05-28-agencia-de-marketing-digital-caracas.md` (title, description, H1, cuerpo y FAQ). Precios en COP de la ficha, Haskell sin cifras, contacto Colombia + formulario, Google Ads con fuente. Fuera lo que la ficha no respalda (USD, cifras de Haskell, «desde 2022», plazos, «sortear restricciones»).
- Revisado: `eq-verificador` y `revisor-geo`; sus correcciones aplicadas («desde» en la web, FAQ de Google Ads matizada, caso Haskell con lo que dice `casos-exito-latinoamerica`, sin «de forma remota»).
- Para Julián: el enlace a Houston sigue (decide él); `/blog/marketing-digital-venezuela/` y `/blog/caso-haskell-venezuela/` aún publican ROAS 5x, 20 leads/día y la «solución técnica» para Meta; la description de `2026-01-26-estrategias-efectivas-linkedin-ads-colombia.md` dice «ROAS 5x garantizado» y sale en las tarjetas de «Más artículos».

### 2026-12-16 · Revisión de la ficha de Google de Bogotá (https://trello.com/c/DRUsEjHq)
- Vista pública en Google Maps (sin panel). Informe: `informes/2026-12-16-ficha-google-bogota.md`.
- No coinciden con el sitio: teléfono (301 329 1994), WhatsApp (321 417 3420), dirección (Cl. 140 #11-45 frente a Cra. 59 #152-52) y horario. La portada muestra el 301 y el número de Venezuela.
- Pack local en Maps centrado en Usaquén: Since en el puesto 36-38 en las dos consultas de marketing digital y fuera de los primeros 32 en publicidad, SEO y diseño web. 5,0 con 8 reseñas; última publicación del 19-oct.
- Nada se cambió en la ficha ni en el sitio. El teléfono se revisa de nuevo el 2027-01-02 (nota de Julián).

### 2026-12-15/16 — Los tres sitios con el diseño de México (tema v0.9.x); Colombia y Ecuador en vivo
- Por qué: Julián rechazó la v0.8 («terrible») y pidió que el diseño de la vista previa de México salga del tema y alimente los tres sitios.
- Cambió en el tema (`since-tema`, rama `diseno-mexico`, etiquetas v0.9.0 a v0.9.4): portada de México; casos, precios y guías en tarjetas con pieza; testimonios en carrusel; mapa de Colombia con pines; pie con columnas, sedes sobre el mapa de puntos (`assets/tema/mapa-puntos.svg`) y base legal; cifras con seis grupos, barras de 2018 a 2026, barrido de puntos y piezas de redes (perfiles, feed, personas); `srv.html` en tarjetas con número grande, pieza, precio y última fila repartida.
- Cambió en Colombia: home (H1 corto, guías en tarjetas), contacto (canales con chat de WhatsApp), redes (lista del mes y cifras propias), nosotros (equipo por área, mapa, servicios en filas), servicios con grupo por tarjeta; menú sin mayúscula en cada palabra.
- Corregido: choques de `@keyframes` (`llenar` dañaba los números de los pasos; `encender` el brillo de la portada).
- Publicado: Colombia en `main` con v0.9.3 (16-dic); v0.9.4 en la vista previa `vista-diseno-mexico`. Ecuador en vivo con v0.9.4 (comparador: 76 páginas, 0 diferencias). México: `main` por etiqueta v0.9.4 y rama `vista-previa` regenerada.
- Falta: 29 páginas siguen con la maqueta vieja (11 ciudades, 10 industrias, índices de ciudades y sectores, recursos gratuitos, casos, testimonios, SEO, buscar, gracias y 404): plan propuesto con pilotos de restaurantes y Bogotá. CSS sobre su tope (tema 6,4 KB y portada 5,8 KB con gzip). `main` de since-tema aún con la v0.8. Fotos de restaurantes genéricas. Correo de México igual al de Colombia.

### 2026-12-16 — Las 29 páginas con maqueta vieja pasan al tema: industrias, ciudades, índices, recursos, casos, testimonios y SEO (tema v0.10.0)
- Por qué: Julián vio industrias, ciudades, recursos gratuitos y los índices sin mejorar, las fotos de restaurantes sin relación con el sector y los carruseles básicos. Pidió que los tres sitios se alimenten del tema.
- Cambió en el tema: `tema/bloques.html` dibuja una página entera desde el front matter (`hero_bloque` + `bloques`: filas, tarjetas, texto, pasos, destacado, cifras, casos, faq, índice y cierre). Piezas nuevas por sector: carta, ficha de Google, reserva, auto, casa y carrito. El bloque `indice` lista solo las páginas con `ciudad` o `sector`. Los testimonios pasan a slider de historias (referencias 21st: Rippling, Materialize y Loom), con contador, flechas y segmentos (`carrusel.js`, 1 KB). La rejilla de 4 columnas de las tarjetas dejó de estirar la última tarjeta en escritorio.
- Cambió en Colombia: 10 industrias, 11 ciudades, ciudades, sectores, recursos gratuitos, casos, testimonios y la página de SEO con componentes; sin fotos de banco en el cuerpo; un CTA de WhatsApp con mensaje y `data-location` por sección; garantía unificada «Sin permanencia: el contrato es mes a mes.»; los nombres de sector sin mayúscula en cada palabra.
- Comprobado: comparador contra el sitio publicado sin pérdidas de texto, enlaces ni preguntas (el FAQPage cambia de lugar con las mismas preguntas; varios H3 y H4 suben un nivel); sin desborde a 390 y 320 px en las 36 páginas con componentes.
- Falta: buscar, gracias y 404 siguen con la maqueta vieja. CSS sobre su tope (portada 6,4 KB y tema 6,7 KB con gzip). Publicar en vivo espera el sí de Julián.

### 2026-12-16 — Sin permanencia y datos del documento de Since: precios de redes, sede, equipo (tema v0.11.0)
- Por qué: Julián pidió quitar la permanencia de las tres webs («solo dejar de decirlo») y aplicar el documento «Webs since.pdf» (en `since-web/_plans/`), con la orden de no salirse de él en ningún caso.
- Cambió: la garantía bajo los botones pasa a «Las cuentas y los accesos quedan a tu nombre desde el primer día.»; salen las preguntas y frases de permanencia. Redes: Urano $1.350.000, Saturno $1.850.000 y Júpiter $2.800.000 al mes con los entregables del documento (componente de paquetes del tema). Sede: Calle 140 #11-45, piso 4 (schema, pie, contacto, legales; sin coordenadas viejas). «+100 empresas» sin «todos los países». Since no responde comentarios ni mensajes: salió de redes y posts. Equipo de la lista del documento, con fotos de su Drive para Natalia Barraneche, Vanessa Castellanos y Jeferson Timote.
- Comprobado: build y comparador contra co-tag (diferencias del encargo), sin desborde a 390 y 320 px.
- Falta: correo de contacto (el documento dice contacto@sinceagenciamarketing.com; se pregunta a Sebastián). La tarjeta de redes de la página de SEO (congelada) cambió solo para no contradecir el documento.

### 2026-12-16 — Home sin tabla de precios; sección de ecommerce en su lugar
- Por qué: Julián prefirió los precios en cada página y usar el espacio para SEO. Search Console (90 días): la home casi no recibe consultas de precio (64 de 16.680 impresiones, 0 clics) y sí «agencia de ecommerce» (230 impr., pos. 79) sin contenido que la responda.
- Cambió: fuera la tabla; los «desde» siguen en las tarjetas de servicios. Nueva sección de ecommerce (catálogo Shopify con WhatsApp, tienda Shopify, campañas por ROAS) con CTA `ecommerce-home`; se perdió `precios-home`. Los bloques «agencia o freelancer» y «agencia mkt» pasaron a «Empresa de marketing digital».
- Comprobado: build, comparador (solo la home cambia, −96 palabras), captura a 1280 y sin desborde a 320 px.

### 2026-12-16 — Unión con main y publicación en vivo
- Por qué: otras sesiones habían publicado en `main` el mismo día (tema v0.11.x, precios en tarjetas, testimonios nuevos, post de Caracas); Julián pidió juntar y publicar («sí, trabaja en main»).
- Cambió: merge `1d2fff5`. Donde chocaron, mandan el documento de Since y la decisión de quitar los precios de la home; de main quedan el diseño y las piezas. Fuera de main: «sin permanencia» en testimonios, Caracas, Ads y redes, y las tarjetas de tarifas de la home.
- Comprobado: build, comparador contra la construcción de `main` (sin pérdidas de texto), búsqueda de permanencia y precios viejos, despliegue revisado en vivo.
### 2026-12-17 · Julián Franco como especialista asociado y sin precios de Juli
- Por qué: plan comercial 2027 (`~/dev/claude-personal/planes/2026-12-17-plan-comercial-2027.md`, «SINCE en 2027»): Juli y Since se presentan como asociados; Julián no figura en el equipo de Since y los precios de Juli no van en esta web.
- Qué cambió: Julián sale de las listas del equipo de `nosotros` y pasa a «especialista asociado» en alianza, autor y páginas de servicio; se quitan las cifras de web y SEO de Juli (title, description, FAQ, tarjetas `desde:`, `offers` del JSON-LD, posts y buscador) y quedan «según el alcance, con propuesta escrita».
- Pendiente: los precios propios de Since para web y SEO los decide Sebastián (frente 1 del plan); hasta entonces van sin cifra.
