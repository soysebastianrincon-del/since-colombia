# Ficha de Since Marketing Colombia (since-web)

> Actualizada: 2026-12-16 (documento «Webs since.pdf»: sede, precios de redes, teléfono, equipo; precios de juli.com.co del 12-dic y respuestas de Julián del 11-dic) · Fuente de cada dato entre paréntesis · Creada por `cli-arranque` con lo que hay en el repo; un dato tomado del sitio entra como `[confirmar]` y se pide a Since (regla 3 del protocolo). Respuestas de Julián del 2026-12-08 a las 14:41 incorporadas.
> Sitio hermano por país: `~/dev/sitios/since-ecuador` (Ecuador) y `~/dev/sitios/since-mexico` (México). Cada país es un proyecto independiente con su propia ficha.

## Negocio

- **Nombre comercial y razón social:** la marca es «Since Marketing» (Julián, 2026-12-08). Razón social: fuera del alcance web y SEO (Julián, 2026-12-08). Grafía por país: propuesta en `_plans/informes/2026-12-08-nombre-por-pais.md`, pendiente de aprobación de Julián. Marca y diseño: ver el punto siguiente.
- **Marca y diseño (Since, 2026-12-08):** el mismo diseño en los tres países, con el tema compartido `since-tema`. Logo amarillo y blanco sobre fondo negro; menú y página en blanco; separadores de sección plateados o difuminados; pie negro (el detalle lo decide el equipo). Nada de naranja. Cada sitio se presenta como agencia de su país: este, como agencia de Colombia. Grafía por país: propuesta en `_plans/informes/2026-12-08-nombre-por-pais.md`, pendiente de aprobación de Julián.
- **Rol de Julián (Julián, 2026-12-08):** es el asociado profesional de Since que gerencia la web y el SEO. Los sitios deben transmitirlo y enlazar a su sitio, juli.com.co. Los precios, plazos, condiciones y cualquier aclaración sobre páginas web y SEO son los de juli.com.co (fuente: `~/dev/sitios/juli/_data/precios.yml`, `_data/proceso.yml` y `_plans/ficha.md`).
- **Identificación fiscal:** el NIT no se publica (Julián, 2026-12-11). `aviso-legal.md` y `terminos-condiciones.md` imprimen `{{site.nit}}`, variable que `_config.yml` no define: hoy sale vacío y se quita la mención en la orden de cambios del sitio.
- **Sector:** agencia de marketing digital (`CLAUDE.md`) [confirmar]. Sector con normas propias (salud, legal, financiero): no. Los clientes de salud no cambian la norma de Since.
- **Sedes y dirección:** Bogotá, Calle 140 #11-45, piso 4 (documento «Webs since.pdf», 2026-12-16; `_includes/schema.html`, `_config.yml` `mapa`, por dirección y sin coordenadas). La ficha de Google sigue en la dirección anterior hasta que Since la cambie. Cada país se presenta como una agencia de ese país, para que el cliente no tema por facturación, impuestos ni bancos; este sitio es la agencia de Colombia y enlaza a los de Ecuador y México como sedes aparte, nunca como filiales. Ningún sitio dice que desde Colombia se atiende a los otros países; no se inventa ninguna dirección (Julián, 2026-12-08).
- **Teléfono, WhatsApp y correo:**
  - Colombia: 3160520942, que se muestra como +57 316 052 0942 (`_config.yml`: `telefono`, `telefono_visible`). Confirmado por Julián el 2026-12-08. La ficha de Google mostraba 301 329 1994 el 2026-10-07 (estado): hay que cambiarlo a 316 052 0942 para que el teléfono coincida en el sitio y en Google, lo que necesita el sí del cliente porque se toca su cuenta.
  - Venezuela y Panamá: se dan los números de Colombia, o se invita a llenar un formulario, llamar o enviar mensaje de texto (Julián, 2026-12-08). No se pide teléfono de Panamá. El sitio todavía publica +584141489073 (`_config.yml`: `telefono_ve`): cambia en la orden de cambios del sitio.
  - Correo: contacto@agenciasincemarketing.com (`_config.yml`: `email`) [confirmar].
  - El sitio de Colombia aún publica `telefono_ec` (+593995171362) en `_config.yml` y en el schema: Ecuador pasa a su propio sitio (ver informe).
- **Horario:** lunes a viernes, 09:00 a 18:00 (`_includes/schema.html`, `openingHoursSpecification`) [confirmar]. Zona horaria: America/Bogota, UTC-5, la de la sede; no se pide a Since.

## Mercado

- **Alcance:** varios países (decisión de Julián, 2026-12-08).
- **Países y ciudades:** Colombia, Venezuela y Panamá (decisión de Julián, 2026-12-08). Ecuador y México tienen sitio propio y quedan fuera de este.
  - Colombia, ciudades con página: Bogotá, Medellín, Cali, Bucaramanga, Manizales, Tunja, Zipaquirá (`CLAUDE.md`), y también Barranquilla, Pereira y Villavicencio (archivos en la raíz del repo). Las palabras y ciudades de cada país salen de su estudio de keywords (`informes/2026-12-08-keywords-colombia.md`) y no se piden a Since (Julián, 2026-12-08).
  - Venezuela: Caracas (post `_posts/2026-05-28-agencia-de-marketing-digital-caracas.md`); se cubre desde este sitio.
  - Panamá: post `_posts/2026-05-28-marketing-digital-panama.md`. Ciudad: la define el estudio de keywords de Colombia (Julián, 2026-12-08).
  - Páginas fuera de la decisión que existen hoy: `agencia-marketing-digital-houston.html` (Estados Unidos) y `areaServed` de Ecuador y Estados Unidos en `_includes/schema.html`. Qué se hace con ellas: decide Julián (ver informe).
- **Presentación:** el sitio se presenta como agencia de Colombia, con oficina en Bogotá (Since, 2026-12-08).
- **Idiomas y variantes:** español de Colombia (`_config.yml`: `lang: "es"`) [confirmar]. Las palabras propias de Venezuela y Panamá salen del estudio de keywords (Julián, 2026-12-08).
- **Moneda y unidades:** pesos colombianos (COP), con punto de miles: $750.000 (`_servicios/administracion-redes-sociales.html`) [confirmar]. Los precios de web y SEO son los de juli.com.co, publicados en COP (SEO internacional en USD). Venezuela y Panamá ven los mismos precios en COP; si se muestra otra moneda, [decide Julián]. La página de Houston publica USD 800 al mes, pero ese país queda fuera del mercado decidido.

## Oferta

Precios de redes, Ads y branding: los que hoy publica el sitio, todos `[confirmar]`, en COP. Precios de páginas web y SEO: los de juli.com.co (Julián, 2026-12-08; `~/dev/sitios/juli/_data/precios.yml`), que se escriben siempre con «desde».

| Servicio | Precio | Cómo se escribe el precio | Fuente |
|---|---|---|---|
| Manejo de redes sociales, plan Mercurio | se deja de ofrecer (Since, 2026-12-08) | no se publica | — |
| Manejo de redes sociales, plan Urano | $1.350.000/mes: 12 creativos al mes (carruseles, historias o reels), textos de cada publicación, 2 redes (Meta y TikTok), 3 campañas en Meta, reuniones cada quince días, reporte mensual con las métricas clave. «Para pymes que están empezando a crecer» | «$1.350.000 al mes» | Since, `_plans/Webs since.pdf` (2026-12-16) |
| Manejo de redes sociales, plan Saturno | $1.850.000/mes: 25 creativos, textos, 3 redes (Meta, TikTok y LinkedIn), campañas ilimitadas en Meta, embudo de ventas básico, reunión semanal, reporte mensual detallado. «Para empresas en expansión» | «$1.850.000 al mes» | Since, PDF del 2026-12-16 |
| Manejo de redes sociales, plan Júpiter | $2.800.000/mes: 35 creativos, textos, 4 redes (Meta, TikTok, LinkedIn y Google My Business), campañas ilimitadas en Meta y Google Ads, embudo de ventas avanzado, asesoría semanal, reporte mensual estratégico. «Para empresas que quieren vender en todos los canales» | «$2.800.000 al mes» | Since, PDF del 2026-12-16 |
| Manejo de redes sociales, «desde» | $1.350.000/mes (plan Urano) | «desde $1.350.000 al mes» | Since, PDF del 2026-12-16 |
| Campañas Ads y embudos de venta (honorarios, pauta aparte) | desde $800.000/mes | «Desde $800.000/mes» más la pauta | `_servicios/campanas-ads-y-embudos-de-venta.html`, líneas 12 y 216 [confirmar] |
| Posicionamiento web SEO | los de juli: SEO B2B desde $1.600.000 COP/mes; con equipo dedicado desde $4.500.000; growth desde $6.500.000; SEO médico desde $1.600.000; por hora $45,5 USD; SEO internacional bilingüe desde 1.500 USD/mes | «desde», como en juli.com.co | `~/dev/sitios/juli/_data/precios.yml` (commit `a13ce64c` del 2026-12-12); el sitio hoy publica «desde $1.500.000» en `_servicios/posicionamiento-web-seo.html` y cambia después de la lectura del 2027-01-07 |
| Creación de páginas web (corporativa, catálogo, tienda Shopify) | los de juli: corporativa desde $3.000.000 COP, pago único; amplia con blog desde $5.000.000; bilingüe desde $7.000.000; tienda Shopify desde $4.500.000; catálogo Shopify con WhatsApp desde $2.000.000; mantenimiento 32 USD por hora | «desde», como en juli.com.co | `~/dev/sitios/juli/_data/precios.yml` (12-dic); el sitio hoy publica Shopify desde $5.000.000 en `_servicios/creacion-paginas-web.html` e `index.html` y cambia |
| Branding (brandbook y manual de marca) | desde $600.000 | «paquetes desde $600.000 COP» | `_servicios/branding.html` |
| Agente de IA para ventas | no se publica precio; la información se da aparte (Julián, 2026-12-08) | sin cifra | `_servicios/agente-ia-ventas.html` líneas 364-365 publican $500.000 COP con $1.000.000 tachado: se quitan |

- **Planes de redes (Since, 2026-12-16):** Mercurio sale; Urano, Saturno y Júpiter con los precios y entregables del PDF `_plans/Webs since.pdf`. El mismo PDF dice que Since no contesta los comentarios ni los mensajes de las redes del cliente. Los precios de páginas web y SEO ya no se proponen para 2027: son los de juli.com.co (Julián, 2026-12-08). Cómo se muestran en USD y MXN en los otros países: [decide Julián]. Los anuncios de Colombia no están en el documento y no se tocan.
- **Servicios que se ofrecen:** administración de redes sociales, campañas Ads y embudos de venta (Google Ads, Meta Ads, LinkedIn Ads), posicionamiento web SEO, creación de páginas web, branding y agente de IA para ventas (carpeta `_servicios/`) [confirmar]. Marketing B2B tiene página de sector (`marketing-digital-para-empresas-b2b.html`) y servicio propio solo en Ecuador.
- **Lo que se ofrece sin costo:** nada. Se retira toda oferta gratis (Julián, 2026-12-08): ni «14 días gratis» de `landing-leadsy.html`, ni `recursos-gratuitos.html`, ni diagnósticos gratis, ni nada parecido. El diagnóstico va incluido en el precio final, como en juli.com.co, y no se presenta como gratis.
- **Descuentos y promociones vigentes:** ninguno. Regla de Since para el sitio: nunca ofrecer descuentos ni promociones (`CLAUDE.md`).
- **Garantías:** ninguna confirmada. Decisión de Julián del 2026-12-16: el sitio deja de decir «sin permanencia» y «mes a mes». La garantía corta es «Las cuentas y los accesos quedan a tu nombre desde el primer día.»
- **Lo que este negocio no hace:** creación audiovisual ni producción de video: ningún país incluye video por ahora (Julián, 2026-12-08; `since-ecuador/.claude/CLAUDE.md`).
- **Plazos, renovación y titularidad:** el plazo de entrega de la web y el costo de renovación son los de juli.com.co (`_data/proceso.yml`, `_data/precios.yml`; no se preguntan a Since). Dominio, hosting, cuentas y perfiles (web, redes y Ads) quedan a nombre del cliente, sin permanencia (Julián, 2026-12-11; publicado en redes y Ads con `da55325`).
- **Quién hace el SEO:** Julián, desde 2019 (Julián, 2026-12-11).

## Afirmaciones

- **Permitidas (con su prueba):**
  - Equipo y oficina en Bogotá (schema, ficha de Google) [confirmar].
  - «Desde 2018» (Julián, 2026-12-08). El commit `625a358` del 2026-11-30 reescribió dos H2 de la home que decían «desde 2018»: se decide qué hacer con él después del veredicto del 10-dic (pendiente 1 del estado).
  - «Más de 100 empresas» (Julián, 2026-12-08). El sitio dice «más de 70» (`index.html`, `contacto.html` y otros): cambia en la orden de cambios del sitio.
  - Casos con nombre en `casos-exito-latinoamerica.html`: Haskell Venezuela (expansión Colombia a Venezuela), Holographic Ecuador (acepta ser referencia con nombre; kit, confirmado por Since el 2026-10-08) y Dra. Jazmín Landazábal (profesional de la salud en Colombia) [confirmar]. Testimonios con nombre aprobados por Julián el 2026-12-15 (home y páginas de servicio): Dra. Flor Arias (Dermatología Integral), T. M. (academia de ballet), Henry Franco (GurCoff), Dr. Daniel Cardona, Mía A.L y Abby (Abby Coffee). Los resultados de Haskell Venezuela y de la Dra. Jazmín Landazábal se piden a Since (Julián, 2026-12-08); hasta entonces sus cifras son [dato].
- **Prohibidas:** resultados garantizados o «#1» asegurado, descuentos y promociones, cualquier oferta o recurso gratis (Julián, 2026-12-08) y nombrar clientes que no estén en la lista de arriba.

## Personas y credenciales

La agencia no tiene credencial profesional que verificar en un registro público. Las personas que firman contenido:

| Persona | Cargo | Credencial verificable | Número de registro | Enlace al registro | Verificada el |
|---|---|---|---|---|---|
| Sebastián Rincón | CEO de Since (kit de Ecuador); autor «Especialista en Marketing Digital» (`_data/authors.yml`) | No aplica | No aplica | No aplica | No aplica |
| Julián Franco | asociado profesional de Since que gerencia la web y el SEO (Julián, 2026-12-08); autor «Desarrollador Web & Consultor SEO en Colombia» (`_data/authors.yml`) | No aplica | No aplica | No aplica | No aplica |

Años de experiencia de Julián: los de juli.com.co (desarrollo web desde 2009, SEO desde 2016; `~/dev/sitios/juli/_plans/ficha.md`, 2026-12-02). Los de Sebastián Rincón no se piden: el sitio no los publica.

## Conversión

- **Acción principal del sitio:** WhatsApp (botones con `wa.me/57{{ site.telefono }}`, `_includes/button.html`) [confirmar].
- **Mensaje prellenado base:** «Hola, quiero información sobre sus servicios de marketing digital» (`_includes/button.html`) [confirmar].
- **Qué pasa después del contacto:** fuera del alcance web y SEO (Julián, 2026-12-08). Tiempo de respuesta por WhatsApp: fuera del alcance web y SEO (Julián, 2026-12-08).
- **Eventos de contacto en GA4:** `whatsapp_contact` (evento clave; se dispara al abrir WhatsApp desde el 2026-11-18), `contact_click`, `generate_lead`, `qualify_lead`, `close_convert_lead` y `purchase` (estado, 2026-11-30).

## Canales y permisos

- **Perfil de Google:** ficha de Bogotá «Since | Agencia de marketing digital», Cra. 59 #152-52 piso 4 (estado; mapa de `_config.yml`). El 2026-12-16 mostraba 5,0 con 8 opiniones y la dirección Cl. 140 #11-45, Usaquén, Bogotá (la vigente: el documento «Webs since.pdf» del 2026-12-16 da la sede en Calle 140 #11-45, piso 4). Las 8 opiniones, con su enlace, son los testimonios de la home y de los servicios de redes, branding y Ads. Categoría, servicios y reseñas actuales: [dato], las lee el equipo con la cuenta `seo`; no se piden a Since. Teléfono: Since cambia la ficha a 316 052 0942 antes del 31-dic-2026 (Julián, 2026-12-08). Sin fichas en Venezuela ni Panamá (estado).
- **Redes:** Instagram `https://www.instagram.com/sinceagenciamarketingdigital`, Facebook `https://www.facebook.com/SinceAgenciaDigital?locale=es_LA`, LinkedIn `https://www.linkedin.com/company/since-agencia-marketing-digital`, TikTok `https://www.tiktok.com/@sincemarketingdigital` (`_config.yml`, `social`) [confirmar].
- **Correos en nombre del cliente:** no autorizado.
- **Quién aprueba los cambios:** fuera del alcance web y SEO (Julián, 2026-12-08): los hace Julián y manda los resultados.

## Medición y publicación: Cloudflare Pages, rama main y Search Console `https://agenciasincemarketing.com/`

- **Hosting y dominio:** `agenciasincemarketing.com` en Cloudflare Pages, proyecto `since-web`, desde el 2026-10-07 (estado). Comprobado el 2026-12-08: `curl -sI https://agenciasincemarketing.com/` devuelve `HTTP/1.1 200 OK` y `Server: cloudflare`. A nombre de quién quedan dominio, hosting y cuentas: fuera del alcance web y SEO (Julián, 2026-12-08).
- **Cómo se publica:** rama `main` del repo `Klerpson/since-web`, despliegue por la integración de Git de Cloudflare Pages; sin workflow en `.github/`. Comprobado el 2026-12-08: `git rev-parse --is-inside-work-tree` da `true`, `git remote -v` da `origin https://github.com/Klerpson/since-web.git`, `git branch --show-current` da `main`, último commit `c2c0e27` del 2026-12-04, `git status --short` vacío. PR obligatorio: no [confirmar].
- **Search Console:** propiedad `https://agenciasincemarketing.com/`, cuenta `seo` de Composio. Verificado el 2026-12-08: la cuenta `seo` lee esta propiedad (comprobación del equipo, sin captura en el repo).
- **Bing Webmaster Tools:** [dato] (el estado de Colombia no lo registra).
- **GA4:** `properties/497036253` (estado); GTM `GTM-M8WXMRJW` (`_includes/head.html`, `_layouts/default.html`); eventos de contacto en «Conversión».
- **Redirecciones:** `_redirects` y lista de Bulk Redirects de Cloudflare (`_plans/datos/cloudflare-bulk-redirects.csv`; estado).
- **`_plans/material/`:** existe y está fuera de git (`.gitignore`, comprobado con `git check-ignore` el 2026-12-14).

## Terceros aceptados en este sitio

Pendiente el inventario de `eq-controles` (`dependencias.py` y rastreo del sitio publicado). Hasta que corra, solo consta lo que el código declara.

| Tercero | Para qué | Por qué no se hizo con código propio |
|---|---|---|
| Google Tag Manager (`GTM-M8WXMRJW`) | Medición | Excepción de analítica |
| LordIcon (`aviso-legal.md` lo atribuye) | Íconos animados | [dato] confirmar si sigue en uso; `seo-video` lo reemplaza con GIF propios |
| Go High Level (CRM del agente de IA) | CRM del servicio de IA (`_servicios/agente-ia-ventas.html`) | Parte del servicio que se vende, no del sitio |
