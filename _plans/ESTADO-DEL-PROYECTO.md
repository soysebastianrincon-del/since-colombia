# Estado del proyecto Since Marketing Colombia (since-web)

> Actualizado: 2026-12-14 · último commit registrado: 1a5684a

El sitio está en SEO continuo. **Veredicto del 10-dic sobre la caída de noviembre:** no hubo recuperación (13 clics y posición 35,7 del 2 al 8-dic, frente a 54 y 21,8 del 26-oct al 1-nov). Se revirtieron los encabezados del servicio SEO y el title de «Qué es B2B» (`5c509be`); esas dos páginas no se tocan hasta la lectura del 2027-01-07. El resto del sitio se puede editar con la regla de ventanas del 8-dic (`~/.claude/skills/equipo/metodos/ventanas-de-medicion.md`): una mejora se publica sin esperar, salvo durante un core update o en los 7 días después. El «December 2026 core update» estaba preanunciado y sin desplegar el 10-dic: comprobar el Search Status Dashboard antes de cada tanda.

**Colombia como proyecto propio (8-dic):** este sitio atiende Colombia, Venezuela y Panamá; Ecuador y México tienen sitio aparte y se enlazan como sedes, nunca como filiales. Datos del negocio y precios: `ficha.md` (al día el 14-dic con los precios de juli.com.co del 12-dic y las respuestas de Julián del 11-dic). Orden y plan: `~/dev/claude-personal/planes/2026-12-08-since-por-pais-fichas-y-estudio-de-keywords-de-colombia-ecua.md` y `2026-12-08-since-tres-proyectos-por-pais-plan.md`.

Antes de editar, lee `.claude/CLAUDE.md`: finales LF, cada `hero:` necesita 5 variantes de tamaño, `last_modified_at` solo cambia con contenido real y en Windows no se usa la herramienta Edit (en Linux sí). Antes de planear contenido nuevo, revisa `archivo/2026-11-28-estado-por-iniciativa.md` para no canibalizar una keyword. **Reglas de Sofía** en sus tarjetas (`planes/2026-12-10-traspaso-tarjetas-colombia.md` §1): nada se publica ni va a Trello sin su sí explícito.

## agenciasincemarketing.com en Cloudflare Pages desde el 2026-10-07

- **Repo y publicación:** `Klerpson/since-web`, rama `main`. Cada push lo despliega la integración de Git de Cloudflare Pages (proyecto `since-web`), detrás del proxy de Cloudflare. Sin workflow en el repo. En local: `bundle exec jekyll serve`.
- **Redirecciones:** lista de Bulk Redirects de Cloudflare (`datos/cloudflare-bulk-redirects.csv`, 81 reglas, la única vigente) y `_redirects` con sintaxis de Pages (`301`, nunca `301!`). Toda redirección nueva va en el CSV, en `_redirects` y en el `redirect_from:` del destino. El MCP de Cloudflare no conecta en el portátil Linux (permisos de la llave).
- **Medición:** GA4 `properties/497036253`. Eventos clave desde el 14-dic (https://trello.com/c/Dp0cOvdX): `whatsapp_contact`, `contact_click` y `generate_lead`, los tres «Una vez por sesión», más `purchase` (de Google). Las cifras de antes del 14-dic no se comparan con las de después; tampoco las de antes y después del 18-nov (WhatsApp al abrir) ni del 11-dic (WhatsApp sin cuadro, medición en el clic). GTM `GTM-M8WXMRJW` solo carga en `agenciasincemarketing.com` desde `65f8a6a`; falta la excepción de host en el contenedor (https://trello.com/c/LGyHiMC7). Since no tiene Google Ads vinculado.
- **Search Console:** propiedad `https://agenciasincemarketing.com/`, cuenta «seo» de Composio.
- **Indexación:** `sitemap.xml` con `lastmod` real desde el 10-nov; el aviso a buscadores sale de `C:\dev\apps\indexar-clientes`.
- **Ficha de Google:** Bogotá, «Since | Agencia de marketing digital», Cra. 59 #152-52 piso 4. El 7-oct tenía 5,0 con 2 reseñas y un teléfono distinto al del sitio. Sin fichas en VE ni PA.
- **Último despliegue:** 2026-12-14 · commit 65f8a6a (GTM solo en el dominio real) · despliegue correcto · https://agenciasincemarketing.com/

## En curso: 4 iniciativas tras el veredicto del 10-dic

| Iniciativa | Estado | Siguiente paso | Documento |
|---|---|---|---|
| Reversiones del servicio SEO y de «Qué es B2B» | Publicadas el 10-dic (`5c509be`) | Lectura el 2027-01-07 (31-dic a 6-ene contra 2 a 8-dic); hasta entonces no se tocan | `planes/2026-11-28-caida-core-update-y-gaps-tfidf.md` |
| Gaps TF-IDF en 7 páginas | Hechas diseño web y Bogotá (10-dic, Sofía) y branding y B2C (4-dic). Faltan las demás del plan | Un tipo de cambio por página y como máximo un tercio de las páginas con clics a la vez | `planes/2026-12-02-gaps-tfidf-serp-refrescadas.md`, `registro-cambios-seo.md` |
| Rediseño con el tema compartido `since-tema` | Tema 0.4.0 en curso en la rama `remodelacion-2026-12`; México en la misma rama, montaje pendiente en el PC Windows | Que Julián apruebe la demo de México; después migrar Colombia (fase 4) | `planes/2026-12-02-requisitos-migracion-tema.md`, `~/dev/claude-personal/planes/2026-12-09-since-remodelacion-tema-compartido-keywords-de-mexico-y-21st.md` |
| Colombia como proyecto propio | Fases 0 y 1 hechas (ficha, keywords, mercados, SERP comercial del 9-dic) | Fases 2 y 3: sacar Ecuador y hreflang; cambios de sitio del 8-dic | `informes/2026-12-08-mercados.md`, `informes/2026-12-09-serp-colombia.md`, `informes/2026-12-08-fichas-hallazgos.md` |

## Pendientes nuestros: 9

1. **Cambios de sitio por las respuestas del 8 y 11-dic** (`informes/2026-12-08-fichas-hallazgos.md`; cifras y ofertas: https://trello.com/c/frNTtmYE, Sofía; contacto, NIT, asociado y sedes: https://trello.com/c/WnmGdvx1, Camilo), en tandas de 3 o 4 páginas, sin tocar el servicio SEO ni B2B antes del 2027-01-07:
   - «+70» o «más de 70» → «más de 100» en 11 archivos (`index.html`, `contacto.html`, `servicios.html`, `nosotros.html`, `blog/index.html`, `landing-leadsy.html`, redes sociales, 2 posts, `autor/sebastian-rincon.html`, `_data/authors.yml`).
   - «gratis» en 15 archivos: quitar toda oferta gratis (`recursos-gratuitos.html`, `landing-leadsy.html`, servicios); en los posts, revisar uno por uno si es oferta o uso informativo.
   - Precio del agente de IA fuera; Shopify $5.000.000 → «desde $4.500.000»; precios de la FAQ y la description de Bogotá; «leads en 30 días» en la FAQ de Bogotá.
   - Diseño web: «más de 150 proyectos», «hosting de por vida» del schema, «menos de 2 segundos» y «Descargar gratis».
   - `telefono_ve` de `_config.yml` → teléfono de Colombia; mención del NIT fuera de `aviso-legal.md` y `terminos-condiciones.md`.
   - Bloque del asociado con enlace a juli.com.co y sedes enlazadas en el pie.
2. **Fases 2 y 3 del plan** (https://trello.com/c/WnmGdvx1, Camilo): sacar Ecuador del sitio (14 puntos de mercados §8.1, con `telefono_ec`, `areaServed`, `contactPoint` y `llms.txt` línea 22) y hreflang `es-CO`, `es-EC`, `es-MX` y `x-default` en la home y los servicios (mercados §3). Necesita las decisiones 2 a 4 de Julián.
3. **Servicio SEO después del 2027-01-07** (nota en https://trello.com/c/BAHF6yBg): nota de quién hace el SEO (Julián, desde 2019), plazos de juli.com.co y «SEO B2B desde $1.600.000».
4. **Excepción de host en el contenedor de GTM** (https://trello.com/c/LGyHiMC7), con el sí de Julián o Camilo.
5. **Repo al estándar** (`revisar-repo.py since-web`; https://trello.com/c/LE9CANEW, Camilo): `CLAUDE.md` en la raíz con lo propio de `.claude/CLAUDE.md` (que aún lista Ecuador y la paleta vieja), retirar las 6 skills del kit viejo y sacar de git `.claude/settings.local.json` y `.vscode/`. Cabecera «> Estado:» en 3 planes y `demos/` a `archivo/`.
6. **`/autor/julian-franco/` aparece en 2 sitemaps:** sin causa confirmada desde el código (punto 6 de https://trello.com/c/WnmGdvx1).
7. **Fase 4, tema compartido:** migrar a `since-tema` con la paleta nueva (negro, blanco roto, plata y amarillo `#FFC302`) y quitar el naranja `#f59e0b` de `css/pages.css`.
8. **Ficha de Google de Bogotá** (nota en https://trello.com/c/DRUsEjHq): comprobar el 2027-01-02 que Since cambió el teléfono a 316 052 0942.
9. **Venezuela** (https://trello.com/c/TyGPSKq3, Sofía): reforzar `/blog/agencia-de-marketing-digital-caracas/`, sin URL nueva. Miami en espera por riesgo de páginas puerta.

Fuera de la lista, sin fecha: enlaces externos (DA 11 frente a 17-31 de la competencia; `archivo/2026-09-26-caida-home-canibalizacion.md`), paddings a tokens `--space-*` (`archivo/2026-10-08-espaciado-uniforme.md`) y service worker después de versionar con `?v=` los 5 archivos CSS/JS locales.

## Pendientes de Since: 3 datos (`informes/2026-12-08-pedido-since.md`)

1. Teléfono de la ficha de Google de Bogotá: 316 052 0942 antes del 31-dic-2026.
2. Resultados de los casos de la Dra. Jazmín Landazábal y de Haskell Venezuela.
3. Lista de planes de redes nuevos (Mercurio retirado; los demás en revisión: no se publican precios de redes nuevos).

## Pendientes de Julián: 7 decisiones (https://trello.com/c/cMjj5nOG)

1. El sí y las fechas para enviar el pedido a Since.
2. **Houston** (`agencia-marketing-digital-houston.html`, enlazada desde `_includes/nav.html`): sale, se redirige o se mantiene con ficha propia.
3. **Post de Perú** (`_posts/2026-09-03-marketing-digital-peru.md`): igual que Houston.
4. **Autores** (`autor/julian-franco`, `autor/sebastian-rincon`): opción A (canonical cruzado y mismo `@id`, propuesta) u opción B (texto propio).
5. **Grafía del nombre por país:** `informes/2026-12-08-nombre-por-pais.md`.
6. **Moneda de Venezuela y Panamá:** COP como en juli.com.co u otra.
7. **`625a358` (30-nov, H2 de la home):** revertir o dejar. El veredicto midió la home sin recuperación (posición 41,6 del 2 al 8-dic).

## Mediciones con fecha

| Fecha | Qué se mide | Dónde queda |
|---|---|---|
| 2027-01-02 | Teléfono de la ficha de Google de Bogotá | este estado, pendiente 8 |
| 2027-01-07 | Servicio SEO y «Qué es B2B» tras las reversiones: 31-dic a 6-ene contra 2 a 8-dic | `planes/2026-11-28-caida-core-update-y-gaps-tfidf.md` |
| 2027-01-08 | WhatsApp sin cuadro: tasa de clics por sesión y dispositivo, 4 semanas antes y 4 después del 11-dic | `~/dev/claude-personal/planes/2026-12-11-whatsapp-sin-cuadro.md` |
| Según el registro | Diseño web, Bogotá y el post del costo de un empleado (10-dic) | `registro-cambios-seo.md` |

## Mapa de `_plans`

| Ruta | Para qué sirve |
|---|---|
| `HISTORIAL.md` | Una entrada por sesión, lo nuevo al final |
| `ficha.md` | Datos del negocio para Colombia, Venezuela y Panamá |
| `registro-cambios-seo.md` | Cambios SEO publicados y su ventana de medición |
| `informes/` | Hallazgos, keywords, mercados, SERP, pedido a Since, nombre por país, consultas de GSC y diseño |
| `planes/` | Caída de noviembre, gaps TF-IDF, México y rediseño, requisitos del tema y traspaso de tarjetas |
| `estrategia/` | Mapa de keywords y subtítulos por URL (28-sep) |
| `datos/` | CSV de redirecciones de Cloudflare (vigente), keywords crudas y cuentas de Facebook |
| `demos/` | Demo de presencia internacional (2-dic); pasa a `archivo/` |
| `archivo/` | Estado por iniciativa al 28-nov, estado viejo al 18-nov, bitácoras de ago a nov, auditorías de sep y planes ejecutados |
