# Ficha de Since Marketing Colombia (since-web)

> Actualizada: 2026-12-08 · Fuente de cada dato entre paréntesis · Creada por `cli-arranque` con lo que hay en el repo; un dato tomado del sitio entra como `[confirmar]` y se pide a Since (regla 3 del protocolo).
> Sitio hermano por país: `~/dev/sitios/since-ecuador` (Ecuador) y `~/dev/sitios/since-mexico` (México). Cada país es un proyecto independiente con su propia ficha.

## Negocio

- **Nombre comercial y razón social:** Since Marketing (`_config.yml`, `title`) [confirmar]. Razón social: [dato]. Marca y diseño: ver el punto siguiente.
- **Marca y diseño (Since, 2026-12-08):** el mismo diseño en los tres países, con el tema compartido `since-tema`. Logo amarillo y blanco sobre fondo negro; menú y página en blanco; separadores de sección plateados o difuminados; pie negro (el detalle lo decide el equipo). Nada de naranja. Cada sitio se presenta como agencia de su país: este, como agencia de Colombia. Grafía oficial del nombre en cada país: [dato].
- **Identificación fiscal:** [dato]. `aviso-legal.md` y `terminos-condiciones.md` imprimen `{{site.nit}}`, variable que `_config.yml` no define: hoy el NIT sale vacío (hallazgo).
- **Sector:** agencia de marketing digital (`.claude/CLAUDE.md`) [confirmar]. Sector con normas propias (salud, legal, financiero): no. Los clientes de salud no cambian la norma de Since.
- **Sedes y dirección:** Bogotá, Cra. 59 #152-52, piso 4 (`_includes/schema.html`, `_config.yml` `mapa`; estado: ficha de Google de Bogotá) [confirmar]. El equipo trabaja desde esa oficina para todos los países (kit comercial Ecuador, confirmado por Since el 2026-10-08).
- **Teléfono, WhatsApp y correo:**
  - Colombia: 3160520942, que se muestra como +57 316 052 0942 (`_config.yml`: `telefono`, `telefono_visible`). Confirmado por Julián el 2026-12-08. La ficha de Google mostraba 301 329 1994 el 2026-10-07 (estado): hay que cambiarlo a 316 052 0942 para que el teléfono coincida en el sitio y en Google, lo que necesita el sí del cliente porque se toca su cuenta.
  - Venezuela: +584141489073 (`_config.yml`: `telefono_ve`) [confirmar].
  - Panamá: [dato] (hoy está en `areaServed` sin `contactPoint`; estado, pendiente de Since 6).
  - Correo: contacto@agenciasincemarketing.com (`_config.yml`: `email`) [confirmar].
  - El sitio de Colombia aún publica `telefono_ec` (+593995171362) en `_config.yml` y en el schema: Ecuador pasa a su propio sitio (ver informe).
- **Horario:** lunes a viernes, 09:00 a 18:00 (`_includes/schema.html`, `openingHoursSpecification`) [confirmar]. Zona horaria que se publica: [dato].

## Mercado

- **Alcance:** varios países (decisión de Julián, 2026-12-08).
- **Países y ciudades:** Colombia, Venezuela y Panamá (decisión de Julián, 2026-12-08). Ecuador y México tienen sitio propio y quedan fuera de este.
  - Colombia, ciudades con página: Bogotá, Medellín, Cali, Bucaramanga, Manizales, Tunja, Zipaquirá (`.claude/CLAUDE.md`), y también Barranquilla, Pereira y Villavicencio (archivos en la raíz del repo) [confirmar] que todas se atienden.
  - Venezuela: Caracas (post `_posts/2026-05-28-agencia-de-marketing-digital-caracas.md`) [confirmar].
  - Panamá: post `_posts/2026-05-28-marketing-digital-panama.md` [confirmar]. Ciudad: [dato].
  - Páginas fuera de la decisión que existen hoy: `agencia-marketing-digital-houston.html` (Estados Unidos) y `areaServed` de Ecuador y Estados Unidos en `_includes/schema.html`. Qué se hace con ellas: decide Julián (ver informe).
- **Presentación:** el sitio se presenta como agencia de Colombia, con oficina en Bogotá (Since, 2026-12-08).
- **Idiomas y variantes:** español de Colombia (`_config.yml`: `lang: "es"`) [confirmar]. Variante para Venezuela y Panamá: [dato].
- **Moneda y unidades:** pesos colombianos (COP), con punto de miles: $750.000 (`_servicios/administracion-redes-sociales.html`) [confirmar]. Moneda para Venezuela y Panamá: [dato]. La página de Houston publica USD 800 al mes, pero ese país queda fuera del mercado decidido.

## Oferta

Precios que hoy publica el sitio, todos `[confirmar]`. Los de Colombia son en COP.

| Servicio | Precio | Cómo se escribe el precio | Fuente |
|---|---|---|---|
| Manejo de redes sociales, plan Mercurio | se deja de ofrecer (Since, 2026-12-08) | no se publica | `_servicios/administracion-redes-sociales.html` publica $750.000/mes hasta el cambio |
| Manejo de redes sociales, plan Urano | $1.150.000/mes, pauta máxima $1.000.000; en revisión | [dato] | `_servicios/administracion-redes-sociales.html` |
| Manejo de redes sociales, plan Saturno | $1.500.000/mes; en revisión | [dato] | `_servicios/administracion-redes-sociales.html`, línea 168 [confirmar] |
| Manejo de redes sociales, plan Júpiter Premium | $2.600.000/mes; en revisión | [dato] | `_servicios/administracion-redes-sociales.html`, línea 187 [confirmar] |
| Manejo de redes sociales, «desde» nuevo | [dato] | [dato] | planes nuevos que Since va a definir |
| Campañas Ads y embudos de venta (honorarios, pauta aparte) | desde $800.000/mes | «Desde $800.000/mes» más la pauta | `_servicios/campanas-ads-y-embudos-de-venta.html`, líneas 12 y 216 [confirmar] |
| Posicionamiento web SEO | desde $1.500.000; en revisión para 2027 | [dato] | `_servicios/posicionamiento-web-seo.html` |
| Creación de páginas web (corporativa, catálogo, tienda Shopify) | desde $3.000.000, pago único; Shopify desde $5.000.000; en revisión para 2027 | [dato] | `_servicios/creacion-paginas-web.html`, `index.html` |
| Branding (brandbook y manual de marca) | desde $600.000 | «paquetes desde $600.000 COP» | `_servicios/branding.html` |
| Agente de IA para ventas | [dato] | [dato] | `_servicios/agente-ia-ventas.html` (sin precio en el `description`) |

- **Precios en revisión (Since, 2026-12-08):** Since deja de ofrecer el plan más pequeño de manejo de redes, por lo que cambia el «desde» de los tres países; los planes nuevos son [dato] porque Since los va a modificar. Pidió además revisar los precios de páginas web y SEO de los tres países para 2027: hasta entonces esos montos son [confirmar] y no se publican como definitivos.
- **Servicios que se ofrecen:** administración de redes sociales, campañas Ads y embudos de venta (Google Ads, Meta Ads, LinkedIn Ads), posicionamiento web SEO, creación de páginas web, branding y agente de IA para ventas (carpeta `_servicios/`) [confirmar]. Marketing B2B tiene página de sector (`marketing-digital-para-empresas-b2b.html`) y servicio propio solo en Ecuador.
- **Lo que se ofrece sin costo:** nada confirmado. El sitio tiene `recursos-gratuitos.html` y `landing-leadsy.html` con «14 días gratis, sin tarjeta» en su `description`: ninguno de los dos se usa como oferta hasta que Since lo confirme [confirmar].
- **Descuentos y promociones vigentes:** ninguno. Regla de Since para el sitio: nunca ofrecer descuentos ni promociones (`.claude/CLAUDE.md`).
- **Garantías:** ninguna confirmada. «Sin permanencia» y «mes a mes» aparecen en la página de Houston y en el kit de Ecuador, no en Colombia: permanencia mínima y aviso, [dato] (estado, pendiente de Since 3).
- **Lo que este negocio no hace:** creación audiovisual ni producción de video (Since ya no la ofrece; decisión de Julián, 2026-12-08, y `since-ecuador/.claude/CLAUDE.md`). Toma de fotos y video en el negocio del cliente: no, según el kit de Ecuador; para Colombia [confirmar].
- **Pendientes de Since sobre la oferta:** plazo de entrega por plan de diseño web, costo de renovación del primer año y a nombre de quién quedan dominio, hosting y cuentas (estado, pendientes de Since 1, 2 y 4): [dato].

## Afirmaciones

- **Permitidas (con su prueba):**
  - Equipo y oficina en Bogotá (schema, ficha de Google) [confirmar].
  - «Desde 2018» (`foundingDate` del schema) [confirmar]. El commit `625a358` del 2026-11-30 reescribió dos H2 de la home que decían «desde 2018»: confirmar antes de repetirlo.
  - «Más de 70 empresas» (`index.html`, `contacto.html`; kit de Ecuador) [confirmar] con qué criterio se cuenta.
  - Casos con nombre en `casos-exito-latinoamerica.html`: Haskell Venezuela (expansión Colombia a Venezuela), Holographic Ecuador (acepta ser referencia con nombre; kit, confirmado por Since el 2026-10-08) y Dra. Jazmín Landazábal (profesional de la salud en Colombia) [confirmar]. Las cifras de cada caso van a la ficha solo cuando Since las confirme: [dato].
- **Prohibidas:** resultados garantizados o «#1» asegurado, descuentos y promociones, «gratis» sin confirmación, y nombrar clientes que no estén en la lista de arriba.

## Personas y credenciales

La agencia no tiene credencial profesional que verificar en un registro público. Las personas que firman contenido:

| Persona | Cargo | Credencial verificable | Número de registro | Enlace al registro | Verificada el |
|---|---|---|---|---|---|
| Sebastián Rincón | CEO de Since (kit de Ecuador); autor «Especialista en Marketing Digital» (`_data/authors.yml`) | No aplica | No aplica | No aplica | [dato] |
| Julián Franco | autor «Desarrollador Web & Consultor SEO en Colombia» (`_data/authors.yml`) | No aplica | No aplica | No aplica | [dato] |

Años de experiencia de quien hace SEO y de cada autor: [dato] (el pedido de Ecuador del 2026-11-28 ya lo preguntó, pendiente 5).

## Conversión

- **Acción principal del sitio:** WhatsApp (botones con `wa.me/57{{ site.telefono }}`, `_includes/button.html`) [confirmar].
- **Mensaje prellenado base:** «Hola, quiero información sobre sus servicios de marketing digital» (`_includes/button.html`) [confirmar].
- **Qué pasa después del contacto:** [dato]. Tiempo de respuesta por WhatsApp: [dato].
- **Eventos de contacto en GA4:** `whatsapp_contact` (evento clave; se dispara al abrir WhatsApp desde el 2026-11-18), `contact_click`, `generate_lead`, `qualify_lead`, `close_convert_lead` y `purchase` (estado, 2026-11-30).

## Canales y permisos

- **Perfil de Google:** ficha de Bogotá «Since | Agencia de marketing digital», Cra. 59 #152-52 piso 4 (estado; mapa de `_config.yml`). El 2026-10-07 tenía 5,0 con 2 reseñas. Categoría, servicios y reseñas actuales: [dato]. Teléfono: debe pasar a 316 052 0942 (Julián, 2026-12-08). Sin fichas en Venezuela ni Panamá (estado).
- **Redes:** Instagram `https://www.instagram.com/sinceagenciamarketingdigital`, Facebook `https://www.facebook.com/SinceAgenciaDigital?locale=es_LA`, LinkedIn `https://www.linkedin.com/company/since-agencia-marketing-digital`, TikTok `https://www.tiktok.com/@sincemarketingdigital` (`_config.yml`, `social`) [confirmar].
- **Correos en nombre del cliente:** no autorizado.
- **Quién aprueba los cambios:** Julián (decide el calendario SEO y las mediciones, estado) y Sebastián Rincón como CEO de Since [confirmar] quién aprueba por parte de Since.

## Medición y publicación: Cloudflare Pages, rama main y Search Console `https://agenciasincemarketing.com/`

- **Hosting y dominio:** `agenciasincemarketing.com` en Cloudflare Pages, proyecto `since-web`, desde el 2026-10-07 (estado). Comprobado el 2026-12-08: `curl -sI https://agenciasincemarketing.com/` devuelve `HTTP/1.1 200 OK` y `Server: cloudflare`. A nombre de quién quedan dominio, hosting y cuentas: [dato].
- **Cómo se publica:** rama `main` del repo `Klerpson/since-web`, despliegue por la integración de Git de Cloudflare Pages; sin workflow en `.github/`. Comprobado el 2026-12-08: `git rev-parse --is-inside-work-tree` da `true`, `git remote -v` da `origin https://github.com/Klerpson/since-web.git`, `git branch --show-current` da `main`, último commit `c2c0e27` del 2026-12-04, `git status --short` vacío. PR obligatorio: no [confirmar].
- **Search Console:** propiedad `https://agenciasincemarketing.com/`, cuenta `seo` de Composio. Verificado el 2026-12-08: la cuenta `seo` lee esta propiedad (comprobación del equipo, sin captura en el repo).
- **Bing Webmaster Tools:** [dato] (el estado de Colombia no lo registra).
- **GA4:** `properties/497036253` (estado); GTM `GTM-M8WXMRJW` (`_includes/head.html`, `_layouts/default.html`); eventos de contacto en «Conversión».
- **Redirecciones:** `_redirects` y lista de Bulk Redirects de Cloudflare (`_plans/datos/cloudflare-bulk-redirects.csv`; estado).
- **`_plans/material/`:** la carpeta no existe y `.gitignore` no la excluye (`git check-ignore` no la reconoce): se crea y se ignora antes de recibir material de Since.

## Terceros aceptados en este sitio

Pendiente el inventario de `eq-controles` (`dependencias.py` y rastreo del sitio publicado). Hasta que corra, solo consta lo que el código declara.

| Tercero | Para qué | Por qué no se hizo con código propio |
|---|---|---|
| Google Tag Manager (`GTM-M8WXMRJW`) | Medición | Excepción de analítica |
| LordIcon (`aviso-legal.md` lo atribuye) | Íconos animados | [dato] confirmar si sigue en uso; `seo-video` lo reemplaza con GIF propios |
| Go High Level (CRM del agente de IA) | CRM del servicio de IA (`_servicios/agente-ia-ventas.html`) | Parte del servicio que se vende, no del sitio |
