# Fichas de Since por país: 8 cosas por corregir, 2 datos por pedir y 9 grupos de cambios de sitio

> Informe de cli-arranque del 2026-12-08, guardado por el director. Orden: `~/dev/claude-personal/planes/2026-12-08-since-por-pais-fichas-y-estudio-de-keywords-de-colombia-ecua.md`.
> Fichas: `since-web/_plans/ficha.md`, `since-ecuador/_plans/ficha.md` y `since-mexico/_plans/ficha.md`. Actualizadas el 2026-12-08 por la tarde con las respuestas de Julián de las 14:41 (fuente de cada dato: «Julián, 2026-12-08»).

## Sitios con el mercado anterior al 8-dic: lo que hay que corregir (nadie lo ha tocado)

1. **CLAUDE.md:** `since-web/.claude/CLAUDE.md` todavía incluye Ecuador (Quito, Guayaquil) y el teléfono de Ecuador. `since-ecuador/.claude/CLAUDE.md` incluye Colombia como «mercado secundario», más Venezuela, Panamá y los teléfonos de Colombia y Venezuela. En `since-mexico/_config.yml` dice `alcance: internacional`.
2. **Schema:** en `since-web/_includes/schema.html`, `areaServed` incluye Ecuador y Estados Unidos, y `telefono_ec` aparece en `_config.yml` y en el schema. En `since-ecuador/_includes/schema.html`, `areaServed` incluye Colombia, Venezuela y Panamá.
3. **Houston:** `since-web/agencia-marketing-digital-houston.html` (USD 800 al mes) queda fuera de Colombia, Venezuela y Panamá, y el pendiente 3 del estado manda enlazarla. Decide Julián.
4. **Video en Ecuador:** `since-ecuador/_servicios/administracion-redes-sociales.html` y el kit comercial dicen «todos los planes incluyen edición de video del material que graba tu equipo», y eso choca con «Since ya no ofrece video».
5. **Textos legales rotos:** `aviso-legal.md` y `terminos-condiciones.md` de Colombia y Ecuador usan `{{site.nit}}`, `{{site.name}}` y `{{site.direccion}}`, que no están definidos en `_config.yml`, así que el NIT sale vacío. El aviso legal de Colombia además cita `www.sincemarketingdigital.com`.
6. **Dirección de Bogotá en el sitio de Ecuador:** aparece en el mapa y en el schema.
7. **`since-web`:** falta `_plans/material/` y no está en `.gitignore`.
8. **Teléfono de Colombia:** resuelto el 2026-12-08: Julián confirmó 316 052 0942, que es el de `_config.yml`. La ficha de Google de Bogotá mostraba 301 329 1994 el 2026-10-07 y hay que cambiarla, con el sí del cliente.

## Conteo de `[dato]` y `[confirmar]` en las fichas, antes y después

Conteo con `grep -o` sobre cada `ficha.md`; incluye las veces que el texto nombra el marcador.

| Ficha | `[dato]` antes | `[dato]` después | `[confirmar]` antes | `[confirmar]` después |
|---|---|---|---|---|
| Colombia (`since-web`) | 30 | 10 | 29 | 18 |
| Ecuador (`since-ecuador`) | 29 | 9 | 25 | 14 |
| México (`since-mexico`) | 37 | 16 | 19 | 12 |

Lo que queda son datos que no respondió Julián, listados en «Sin respuesta» más abajo, y los `[confirmar]` de redes, correo, horario y ciudades que ya existen en el sitio.

## Datos que siguen abiertos con Since: el teléfono de la ficha y 3 casos

Es todo lo que sigue abierto y es de web y SEO.

1. **Teléfono de la ficha de Google de Bogotá:** Since la cambia a 316 052 0942 antes del 31-dic-2026 (Julián, 2026-12-08). Hoy muestra 301 329 1994.
2. **Resultados de 3 casos:** la Dra. Jazmín Landazábal (Colombia), Haskell Venezuela y la clínica de Nezahualcóyotl, que es Servicios Dentales Personalizados, de la Dra. Raquel Méndez (repo `C:/dev/sitios/dra-raquel`). Sin esos resultados las cifras de los casos quedan en `[dato]`.

## Preguntas retiradas del pedido a Since: 33 y el motivo de cada una

**Comunes a los tres países**
- Grafía oficial de la marca: la marca es «Since Marketing»; las combinaciones por país las propone `seo-marca` en `since-web/_plans/informes/2026-12-08-nombre-por-pais.md`, pendiente de aprobación de Julián.
- Razón social, NIT, RUC o RFC por país: fuera del alcance web y SEO.
- A nombre de quién quedan dominio, hosting y cuentas: fuera del alcance.
- Permanencia mínima y aviso por servicio: ningún servicio tiene permanencia mínima.
- Costo de renovación del primer año de una web: es el de juli.com.co.
- Cómo se factura y se paga en cada país: fuera del alcance.
- Años de experiencia y cargo de quien hace SEO: lo hace Julián, asociado profesional de Since; los años son los de su ficha de juli.com.co.
- Qué pasa después del contacto por WhatsApp y en cuánto tiempo responden: fuera del alcance.
- Quién aprueba los cambios: fuera del alcance; los hace Julián y manda los resultados.
- Zona horaria y horario: la zona sale de la sede de cada país; el horario de Ecuador y México se carga con los contactos de Since.
- Si «desde 2018» y «más de 70 empresas» siguen vigentes: confirmado «desde 2018» y la cifra pasa a «más de 100».
- Si siguen vigentes los precios publicados: web y SEO son los de juli.com.co; el agente de IA no lleva precio.
- Precio del agente de IA: no se publica; la información se da aparte.
- Qué hacer con «14 días gratis» y los recursos gratuitos: se retira toda oferta gratis.
- Bing Webmaster y GA4 de cada país: ya estaban retiradas; las averigua el equipo con la cuenta `seo`.

**Solo Colombia, Venezuela y Panamá**
- Categoría, servicios y reseñas de la ficha de Google de Bogotá: las lee el equipo con la cuenta `seo`.
- Teléfono de Panamá: Venezuela y Panamá reciben los números de Colombia, o un formulario, una llamada o un mensaje de texto.
- Moneda y variante del español para Venezuela y Panamá, y ciudad de Panamá: salen del estudio de keywords de Colombia.
- Plazo de entrega de cada plan web: sale de juli.com.co.
- Si atienden Barranquilla, Pereira y Villavicencio: las ciudades salen del estudio de keywords.

**Solo Ecuador**
- Si sigue la edición de video del material del cliente: ningún país incluye video por ahora.
- Palabras propias del mercado ecuatoriano: salen del estudio de keywords de Ecuador.
- Correo y mensaje de WhatsApp propios de Ecuador: los contactos son de Since y hoy no existen; el mensaje lo define `web-cro`.
- Si la dirección de Bogotá sigue visible en el sitio de Ecuador: no se publica.
- Si siguen vigentes las condiciones del kit del 2026-10-08: sin permanencia queda confirmado; el pago y la facturación están fuera del alcance.

**Solo México**
- Dominio comprado y titular: el titular está fuera del alcance; si el sitio espera el dominio o sale antes en vista previa, [decide Julián].
- WhatsApp mexicano, teléfono, correo, dirección fiscal y horario: son de Since y hoy no existen; se cargan cuando Since los entregue.
- Si los precios llevan IVA, CFDI y RFC, y si sirve la factura emitida desde Colombia: fuera del alcance.
- Permanencia mínima en SEO y en Ads: ninguna.
- Tiempo de respuesta por WhatsApp: fuera del alcance.
- GA4: lo averigua el equipo.
- Keyword final de la página principal: sale del estudio independiente de México del 9-dic (casilla 12).
- Montos en MXN: web y SEO son los de juli.com.co; cómo se muestran en MXN, [decide Julián].

## Sin respuesta y sin retirar: 8 datos que Julián no mencionó

No estaban en las respuestas del 2026-12-08. Se dejan visibles para que Julián diga si se piden, se deciden por el equipo o se retiran.

1. Lista de planes nuevos de manejo de redes (Since los define, en los tres países).
2. Precio de Marketing B2B en Ecuador, y si México ofrece Branding, B2B e IA para ventas.
3. Otros clientes ecuatorianos además de Holographic Ecuador, y si sus cifras (más de 15 leads cualificados al día, CTR superior al 7 %) siguen vigentes.
4. Si los casos de Venezuela (Haskell, Dr. Edgar Chávez) se muestran en el sitio de Ecuador (decisión de Julián, estado de Ecuador).
5. Qué otros servicios, además del sitio, le hace Since a la clínica de Nezahualcóyotl.
6. Cita del CEO y si firman dos personas en la home de México.
7. Imagen og de 1200×630 con foto real del equipo, para México.
8. Si el botón flotante de WhatsApp se queda en México: lo decide `web-cro` con la regla 5, no se pide.

## Cambios en los sitios que exigen las respuestas: 9 grupos, ninguno hecho, todos después del veredicto del 10-dic

Ninguno de estos cambios se hizo. Se ejecutan después del veredicto del core update del 10-dic, en otra orden de trabajo, con `eq-guardian` por URL. Listas obtenidas con `grep` el 2026-12-08, sin contar `_site`, `_plans`, `.claude`, `.remember` ni `.jekyll-cache`.

### 1. Quitar «gratis» y «gratuito» de los archivos publicados
- Colombia (24 archivos): `landing-leadsy.html`, `publicidad-digital-zipaquira.html`, `recursos-gratuitos.html`, `_includes/nav.html`, `_includes/styles.html`, `_servicios/agente-ia-ventas.html`, `_servicios/campanas-ads-y-embudos-de-venta.html`, `_servicios/creacion-paginas-web.html`, `_servicios/posicionamiento-web-seo.html`; posts: `2025-07-15-optimizar-roi-campaigns-ads.md`, `2025-08-03-estrategias-marketing-digital.md`, `2025-08-15-como-aumentar-ventas-redes-sociales.md`, `2025-08-31-caso-exito-haskell-colombia.md`, `2025-09-20-marketing-b2b-estrategias-leads-cualificados.md`, `2025-10-08-agencia-marketing-digital-guayaquil-ecuador.md`, `2025-11-07-marketing-digital-venezuela.md`, `2025-11-28-marketing-empresas-b2b.md`, `2025-12-06-caso-haskell-venezuela.md`, `2026-01-25-5-tipos-de-influencers-para-tu-marca.md`, `2026-05-28-como-hacer-publicidad-en-google-ads-en-colombia.md`, `2026-06-26-google-ads-pymes-colombia-guia.md`, `2026-06-29-crm-para-agencias-marketing-colombia.md`, `2026-07-06-estrategias-b2b-agencias-marketing-digital-colombia.md`, `2026-07-08-regla-3-3-3-marketing.md`.
- Ecuador (21 archivos): `generador-link-whatsapp.html`, `landing-leadsy.html`, `marketing-digital-guayaquil.html`, `marketing-digital-quito.html`, `recursos-gratuitos.html`, `_includes/nav.html`, `_includes/styles.html`, `_servicios/agente-ia-ventas.html`, `_servicios/branding.html`, `_servicios/campanas-ads-y-embudos-de-venta.html`, `_servicios/creacion-paginas-web.html`, `_servicios/marketing-b2b.html`, `_servicios/posicionamiento-web-seo.html`; posts: `2025-10-08-agencia-marketing-digital-guayaquil-ecuador.md`, `2026-02-02-marketing-b2b-empresas.md`, `2026-02-08-estrategias-marketing-digital.md`, `2026-02-14-manejo-profesional-redes-sociales.md`, `2026-02-25-posicionamiento-seo-para-negocios.md`, `2026-03-06-sistema-generacion-prospectos-empresas.md`, `2026-03-14-estrategia-ventas-whatsapp.md`, `2026-07-10-mejores-agencias-marketing-digital-ecuador.md`.
- México: ningún archivo.
- `landing-leadsy.html` («14 días gratis, sin tarjeta») y `recursos-gratuitos.html` existen en Colombia y Ecuador: se retiran de la oferta o se rehacen sin la palabra. `generador-link-whatsapp.html` (Ecuador) puede seguir como herramienta sin «Gratis, sin registro».

### 2. Quitar el video del plan de redes de Ecuador
- `since-ecuador/_servicios/administracion-redes-sociales.html` («todos los planes incluyen edición de video del material que graba tu equipo»), `since-ecuador/_plans/informes/2026-10-08-kit-comercial-ecuador.md` y las páginas que repiten la promesa (grep de «edición de video»): `como-trabajamos.html`, `contacto.html`, `index.html` y `_includes/equipo-remoto.html`. Los testimonios en video de clientes (`_data/testimonios_video.yml`) son material del cliente y no se tocan.

### 3. Cambiar «más de 70» por «más de 100»
- Colombia: `contacto.html`, `humans.txt`, `index.html`, `landing-leadsy.html`, `nosotros.html`, `publicidad-digital-bogota.html`, `servicios.html`, `autor/sebastian-rincon.html`, `blog/index.html`, `_data/authors.yml`, `_servicios/administracion-redes-sociales.html`, `_servicios/agente-ia-ventas.html`; posts: `2025-08-15-como-aumentar-ventas-redes-sociales.md`, `2026-05-28-cuanto-cobra-una-agencia-de-marketing-digital-en-colombia.md`.
- Ecuador: `como-trabajamos.html`, `contacto.html`, `index.html`, `landing-leadsy.html`, `marketing-digital-ambato.html`, `marketing-digital-cuenca.html`, `marketing-digital-guayaquil.html`, `marketing-digital-loja.html`, `marketing-digital-manta.html`, `marketing-digital-quito.html`, `nosotros.html`, `servicios.html`, `autor/sebastian-rincon.html`, `blog/index.html`, `_data/authors.yml`, `_includes/equipo-remoto.html`; posts: `2026-07-10-mejores-agencias-marketing-digital-ecuador.md`.
- México: `index.html`.
- Con la aclaración de que la cifra suma clientes de todos los países (mercados §8.2, n.º 5).

### 4. Quitar el precio del agente de IA
- `since-web/_servicios/agente-ia-ventas.html` líneas 364-365 ($500.000 COP con $1.000.000 tachado, que además es un descuento). Ecuador y México no publican cifra del agente. Se pone «la información se da aparte» con el enlace a WhatsApp.

### 5. Poner los precios de web y SEO iguales a los de juli.com.co
- Colombia: `_servicios/posicionamiento-web-seo.html` («desde $1.500.000» pasa a los de juli: SEO B2B desde $3.000.000 COP/mes y los demás planes), `_servicios/creacion-paginas-web.html`, `index.html` (Shopify desde $5.000.000 pasa a $4.500.000), `_data/buscador.yml`, `marketing-digital-medellin.html` y `marketing-digital-pereira.html` (llevan $5.000.000) y, donde el grep de «$1.500.000» corresponda a SEO y no a un plan de redes, las páginas de ciudad `marketing-digital-barranquilla.html`, `-bucaramanga.html`, `-cali.html`, `publicidad-digital-bogota.html`, `-tunja.html` y `-zipaquira.html`, y los posts de precios (`_posts/2026-05-28-cuanto-cobra-una-agencia-de-marketing-digital-en-colombia.md`, `_posts/2026-07-20-cuanto-cuesta-marketing-digital-colombia.md`).
- Ecuador: `_servicios/posicionamiento-web-seo.html` (desde $375/mes y $45,5 por hora), `_servicios/creacion-paginas-web.html` (desde $750), `index.html`, `_data/buscador.yml` y `_posts/2026-07-06-cuanto-cuesta-pagina-web-ecuador.md` más los otros 4 posts que citan $750. Cómo se muestran en USD: [decide Julián].
- México: `_data/precios.yml` (desde $10,100 y $20,300 MXN, que salen de la regla TRM por FIX), `index.html` y `servicios/`. Cómo se muestran en MXN: [decide Julián]. No se convierte ninguna cifra sin su decisión.
- Fuente: `C:/dev/sitios/juli/_data/precios.yml` y `_data/proceso.yml`. Las descripciones (`description`) de front matter no renderizan Liquid: se actualizan a mano.

### 6. Agregar el bloque del asociado con enlace a juli.com.co
- Un include nuevo del tema compartido o de cada sitio (`_includes/`), con Julián como asociado profesional de Since que gerencia la web y el SEO, en `nosotros.html`, las páginas de SEO y de creación de páginas web de Colombia y Ecuador, y en `index.html` de México. Las páginas `autor/julian-franco.html` de Colombia y Ecuador cambian su cargo.

### 7. Enlazar las sedes entre sí
- Colombia: `_includes/footer.html` ya enlaza a Ecuador; se presenta como sede aparte y se suma México. Ecuador: pie y `nosotros.html` con enlaces a Colombia y México. México: bloque `presencia` de `index.html` y `sameAs` de `_includes/schema.html`. Nunca como filiales, y ningún texto dice que se atiende desde Colombia.

### 8. Quitar «desde Bogotá» de México y la dirección de Bogotá de Ecuador
- México: `_config.yml` (`pie_texto`: «Equipo en Bogotá, Colombia»), `index.html` y `_includes/schema.html`.
- Ecuador: `como-trabajamos.html`, `contacto.html`, `index.html`, `llms.txt`, `nosotros.html`, `terminos-condiciones.md`, `_config.yml`, `_data/buscador.yml`, `_includes/equipo-remoto.html`, `_includes/mapa.html`, `_includes/schema.html`, `_servicios/administracion-redes-sociales.html`; posts: `2025-10-08-agencia-marketing-digital-guayaquil-ecuador.md`, `2026-02-08-estrategias-marketing-digital.md`, `2026-07-10-mejores-agencias-marketing-digital-ecuador.md`.

### 9. Quitar las menciones a permanencia mínima
- Ningún servicio tiene permanencia mínima. Se quitan los textos que la preguntan o la condicionan. «Sin permanencia» es verdad y puede quedarse; si se publica como garantía, [decide Julián].
- Colombia: `agencia-marketing-digital-houston.html`, `landing-leadsy.html`, `politica-privacidad.md`, `_servicios/administracion-redes-sociales.html`, `_servicios/agente-ia-ventas.html`, `_servicios/campanas-ads-y-embudos-de-venta.html`, `_servicios/posicionamiento-web-seo.html`; posts: `2026-05-28-agencia-de-marketing-digital-caracas.md`, `2026-07-01-mejor-agencia-publicidad-colombia.md`, `2026-09-03-como-elegir-agencia-marketing-digital-colombia.md`.
- Ecuador: `como-trabajamos.html`, `contacto.html`, `index.html`, `landing-leadsy.html`, `marketing-digital-quito.html`, `politica-privacidad.md`, `precios-redes-sociales-ecuador.html`, `_data/buscador.yml`, `_servicios/administracion-redes-sociales.html`, `_servicios/agente-ia-ventas.html`, `_servicios/campanas-ads-y-embudos-de-venta.html`, `_servicios/creacion-paginas-web.html`, `_servicios/posicionamiento-web-seo.html`; posts: `2026-07-06-cuanto-cuesta-pagina-web-ecuador.md`, `2026-08-13-seo-vs-google-ads-cual-elegir-ecuador.md`.
- México: `index.html` y `servicios/manejo-de-redes-sociales.html`.

## Otros cambios que traen las respuestas, también para esa orden
- Venezuela y Panamá: `telefono_ve` de `since-web/_config.yml` y el schema pasan a los números de Colombia o a un formulario, llamada o mensaje de texto.
- Ecuador: el sitio publica +593995171362 y el correo de Colombia, pero Julián dijo que los contactos de Ecuador y México no existen. [decide Julián] si se retiran hasta que Since los entregue.
- México: sin número, el botón de WhatsApp queda sin destino real; [decide Julián] qué hace hasta entonces.
- Marca: aplicar la grafía que apruebe Julián en `title`, schema y pie de cada sitio.
- `aviso-legal.md` y `terminos-condiciones.md` de Colombia y Ecuador: quitar `{{site.nit}}`, ya que NIT y RUC están fuera del alcance.

## Verificado el 8-dic: la cuenta `seo` lee Search Console de Colombia y Ecuador

- Comprobado dos veces ese día (investigación del plan y eq-revisor). Houston y los eventos clave de GA4 de Ecuador salen de la lista para Since: el primero lo decide Julián y el segundo lo averigua el equipo.

## Sin verificar: Bing y terceros

- Bing: `[dato]` en las tres fichas.
- Inventario de terceros con `dependencias.py`: sin correr.
