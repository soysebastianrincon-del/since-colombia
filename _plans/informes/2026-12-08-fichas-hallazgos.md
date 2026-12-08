# Fichas de Since por país: 8 cosas por corregir y 25 a 33 datos por pedir en cada país

> Informe de cli-arranque del 2026-12-08, guardado por el director. Orden: `~/dev/claude-personal/planes/2026-12-08-since-por-pais-fichas-y-estudio-de-keywords-de-colombia-ecua.md`.
> Fichas nuevas: `since-web/_plans/ficha.md` (25 `[dato]`, 27 `[confirmar]`), `since-ecuador/_plans/ficha.md` (26, 24) y `since-mexico/_plans/ficha.md` (33, 19).

## Sitios con el mercado anterior al 8-dic: lo que hay que corregir (nadie lo ha tocado)

1. **CLAUDE.md:** `since-web/.claude/CLAUDE.md` todavía incluye Ecuador (Quito, Guayaquil) y el teléfono de Ecuador. `since-ecuador/.claude/CLAUDE.md` incluye Colombia como «mercado secundario», más Venezuela, Panamá y los teléfonos de Colombia y Venezuela. En `since-mexico/_config.yml` dice `alcance: internacional`.
2. **Schema:** en `since-web/_includes/schema.html`, `areaServed` incluye Ecuador y Estados Unidos, y `telefono_ec` aparece en `_config.yml` y en el schema. En `since-ecuador/_includes/schema.html`, `areaServed` incluye Colombia, Venezuela y Panamá.
3. **Houston:** `since-web/agencia-marketing-digital-houston.html` (USD 800 al mes) queda fuera de Colombia, Venezuela y Panamá, y el pendiente 3 del estado manda enlazarla. Decide Julián.
4. **Video en Ecuador:** `since-ecuador/_servicios/administracion-redes-sociales.html` y el kit comercial dicen «todos los planes incluyen edición de video del material que graba tu equipo», y eso choca con «Since ya no ofrece video».
5. **Textos legales rotos:** `aviso-legal.md` y `terminos-condiciones.md` de Colombia y Ecuador usan `{{site.nit}}`, `{{site.name}}` y `{{site.direccion}}`, que no están definidos en `_config.yml`, así que el NIT sale vacío. El aviso legal de Colombia además cita `www.sincemarketingdigital.com`.
6. **Dirección de Bogotá en el sitio de Ecuador:** aparece en el mapa y en el schema.
7. **`since-web`:** falta `_plans/material/` y no está en `.gitignore`.
8. **Teléfono de Colombia:** resuelto el 2026-12-08: Julián confirmó 316 052 0942, que es el de `_config.yml`. La ficha de Google de Bogotá mostraba 301 329 1994 el 2026-10-07 y hay que cambiarla, con el sí del cliente.

## Datos que hay que pedir a Since, sin repetir los comunes

**Comunes a los tres países**
- Grafía oficial de la marca y qué se comparte entre países (nombre, logo, color base).
- Razón social y NIT, RUC o RFC por país.
- A nombre de quién quedan dominio, hosting y cuentas.
- Permanencia mínima y aviso por servicio.
- Costo de renovación del primer año de una web.
- Cómo se factura y se paga en cada país.
- Años de experiencia y cargo de quien hace SEO y de cada autor.
- Qué pasa después del contacto por WhatsApp y en cuánto tiempo responden.
- ~~Bing Webmaster y GA4 de cada país~~: no se piden, los averigua el equipo con la cuenta `seo` (revisión del 8-dic).
- Quién aprueba los cambios.
- Zona horaria y horario.
- Si «desde 2018» y «más de 70 empresas» siguen vigentes y cómo se cuentan.
- Si siguen vigentes los precios publicados y las cifras de los casos.
- Precios de B2B y del agente de IA, y si se ofrecen en México.
- Qué hacer con «14 días gratis» (`landing-leadsy.html`) y los recursos gratuitos.

**Solo Colombia, Venezuela y Panamá**
- Ficha de Google de Bogotá: categoría, servicios y reseñas.
- Teléfono de Panamá.
- Moneda y variante del español para Venezuela y Panamá.
- Qué ciudad de Panamá.
- Plazo de entrega de cada plan web.
- Si atienden Barranquilla, Pereira y Villavicencio.
- Cifras de los casos de Haskell Venezuela y de la Dra. Jazmín Landazábal.

**Solo Ecuador**
- Si sigue incluida la edición de video del material que graba el cliente.
- Palabras propias del mercado ecuatoriano.
- Correo y mensaje de WhatsApp propios de Ecuador.
- Si la dirección de Bogotá debe seguir visible en el sitio de Ecuador. La ficha de Google de Ecuador no se pide: no hay sede donde se atienda a clientes (kit del 2026-10-08).
- Otros clientes ecuatorianos además de Holographic Ecuador.
- Si siguen vigentes las condiciones del kit del 2026-10-08.

**Solo México: los 11 datos del estado más los nuevos**
- Dominio, preferiblemente `sincemarketing.mx`.
- WhatsApp mexicano en formato 52XXXXXXXXXX.
- Si los precios llevan IVA.
- CFDI y RFC.
- Resultados de la clínica dental y qué otros servicios se le prestan.
- Permanencia mínima en SEO y en Ads.
- Tiempo de respuesta por WhatsApp.
- GA4 e imagen og de 1200×630 con una foto real.
- Cita del CEO y si firman dos personas.
- Keyword final de la página principal (flagship).
- Botón flotante de WhatsApp.
- Nuevos: teléfono y correo propios de México, dirección fiscal o de contacto, horario, redes de Since México, si sirve en México la factura emitida desde Colombia, montos en MXN y si se ofrecen Branding, B2B e IA. La ficha de Google de México no se pide: no hay sede (Since, 2026-12-08).

## Verificado el 8-dic: la cuenta `seo` lee Search Console de Colombia y Ecuador

- Comprobado dos veces ese día (investigación del plan y eq-revisor). Houston y los eventos clave de GA4 de Ecuador salen de la lista para Since: el primero lo decide Julián y el segundo lo averigua el equipo.

## Sin verificar: Bing y terceros

- Bing: `[dato]` en las tres fichas.
- Inventario de terceros con `dependencias.py`: sin correr.
