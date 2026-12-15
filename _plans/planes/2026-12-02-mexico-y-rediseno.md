# Since México y rediseño de Colombia y Ecuador

> Estado: en curso (2026-12-02). México y el tema compartido siguen en la rama `remodelacion-2026-12`.

> Fecha: 2026-12-02 · Autor: sesión con Claude (Julián) · Estado: decisión tomada, por ejecutar en un chat nuevo
> Alcance: since-web (Colombia), since-ecuador (Ecuador) y un sitio nuevo para México.

## 1. Decisión

**Primero se crea el sitio de México con el diseño nuevo, empaquetado como tema compartido. Después se pasa ese tema a Colombia y a Ecuador, una plantilla a la vez.** No se rediseñan primero los sitios actuales.

### Por qué este camino es el más fácil y el más seguro

| Criterio | A: rediseñar Colombia y Ecuador primero | B: crear México y luego migrar (elegido) |
|---|---|---|
| Riesgo SEO | Alto. Colombia está en recuperación (posición media de 21,7 a 30,8 tras el core update de noviembre) y la medición del 3-dic sigue abierta. Un rediseño mezclaría su efecto con el de la recuperación | Nulo al empezar: México no tiene posiciones que perder |
| Trabajo | Doble: since-web y since-ecuador ya se separaron (21 frente a 25 includes, CSS distinto); habría que rediseñar dos bases de código con deuda | Se diseña una vez, desde cero, con `metodo-web` en modo proyecto nuevo |
| Validación | El diseño se prueba sobre sitios con tráfico | El diseño se valida en México (Core Web Vitals, clics a WhatsApp) antes de tocar los sitios que ya venden |
| Mantenimiento | Siguen siendo tres copias del mismo código | Un tema compartido: un cambio llega a los tres sitios |
| Tiempo hasta tener algo publicado | Largo: hay que esperar el fin de la pausa y migrar unas 150 URL | Corto: México arranca con unas 10 a 15 URL |

### Cómo se migran luego Colombia y Ecuador

- **Solo cambia la presentación.** Se conservan URL, title, description, H1, contenido, schema y enlaces internos, para que el efecto del diseño se pueda medir aislado.
- **Por tipo de plantilla y en lotes:** home y /nosotros/, luego servicios, luego ciudades y sectores, y al final el blog. Cada lote se mide 28 días antes de seguir (regla de un tercio de páginas a la vez, del plan de la caída de noviembre).
- **Colombia empieza solo después de la medición del 3-dic** y con la recuperación confirmada.

### Tema compartido

Un repo propio con layouts, includes, CSS por capas y JS mínimo. Cada sitio queda con su contenido, su `_config.yml` y su `_data/` (país, moneda, WhatsApp, precios). Hay tres opciones a decidir en el chat nuevo, según lo que permita el build de Cloudflare Pages:

1. Gema de tema de Jekyll servida desde un repo de git. Es la más limpia y necesita que Cloudflare pueda leer el repo.
2. Submódulo de git.
3. Script que sincroniza los archivos del tema en cada sitio. Es la más simple, pero se puede desincronizar.

La sección «presencia internacional» (aprobada el 2-dic, ver §5) es el primer componente de ese tema.

## 2. Estudio de keywords para México (primera pasada)

Fuente: Ubersuggest, México (`locId 2484`), español, 2026-12-02. Volumen mensual. SD es la dificultad SEO, de 0 a 100. Es una primera pasada: en el chat nuevo falta el análisis de SERP y de competidores (`02-investigacion.md`).

### Núcleo: agencia

| Keyword | Volumen | SD | Nota |
|---|---:|---:|---|
| agencia de marketing digital | 1.900 | 9 | Dificultad muy baja para el volumen que tiene |
| agencia de marketing digital méxico / en mexico / en méxico | 480 + 260 + 210 | 34 / 57 / 23 | Variantes de país; van a la home |
| agencia de marketing digital toluca / en toluca | 880 + 480 | 9 / 11 | **La mejor oportunidad por ciudad.** Toluca es la capital del Estado de México, donde está la clienta (Nezahualcóyotl) |
| agencia de marketing digital en monterrey / monterrey | 720 + 260 + 70 | 10 / 52 / 26 | Segunda ciudad |
| agencia de marketing digital en cdmx / cdmx | 390 + 210 | 42 / 10 | |
| agencia de marketing digital guadalajara / en guadalajara | 170 + 170 (+210 de una marca) | 10 / 47 | |
| agencia de marketing digital en puebla / puebla | 170 + 70 | 28 / 33 | |
| agencia de marketing digital cancún (variantes) | 170 + 140 + 90 + 50 | 9–37 | |
| agencia de marketing digital en querétaro (variantes) | 90 + 50 + 20 | 9–17 | |
| agencia de marketing digital para médicos | 170 | 22 | Sector con prueba real: la clienta dental |
| cuanto cobra una agencia de marketing digital (en méxico) | 50 + 40 + 30 | 19–24 | Para el blog |

### Servicios

| Servicio y keyword | Volumen | SD | Nota |
|---|---:|---:|---|
| diseño de paginas web | 2.400 | 10 | La keyword de servicio más grande |
| diseño de paginas web monterrey / guadalajara / puebla / cdmx / querétaro / torreón | 480 / 380 / 170 / 240 / 170 / 210 | 9–42 | |
| diseño de paginas web precios (variantes) | 110 + 90 + 70 | 18–30 | |
| agencia seo | 880 | 18 | |
| agencia seo méxico (variantes) | 320 + 210 + 170 + 170 | 13–43 | |
| agencia seo en monterrey (variantes) | 390 + 210 + 110 | 9–11 | |
| agencia de posicionamiento web / agencias de posicionamiento web | 210 + 140 | 27–29 | |
| manejo de redes sociales | 480 | 11 | Intención informativa |
| precio / paquetes de manejo de redes sociales (variantes) | 210 + 170 + 140 + 140 | 9 | Intención comercial: página con precios en MXN |
| agencia(s) de google ads (variantes) | 260 + 210 + 210 + 170 | 11–20 | |
| cuánto cuesta la publicidad en facebook (variantes) | 390 + 320 + 170 + 170 + 140 | 15–39 | Para el blog |

**Qué se lee en los datos:**
- **La dificultad es baja** (SD 9–20) en las keywords comerciales centrales, mucho menor que en Colombia.
- **Ciudades con más demanda:** Toluca, Monterrey, CDMX y Guadalajara.
- **El nicho dental como keyword es pequeño** (marketing dental: 140). «Para médicos» (170) es mejor como página de sector, con la clienta dental como prueba.

## 3. Estructura SEO propuesta para México (v1)

Alcance: **internacional**, con México como mercado (`references/alcance.md`): términos mexicanos, `inLanguage es-MX`, precios en MXN y WhatsApp de México si existe. Una keyword por URL.

| URL | Keyword principal | Variantes |
|---|---|---|
| `/` | agencia de marketing digital | en México, méxico |
| `/servicios/diseno-de-paginas-web/` | diseño de paginas web | precios, profesional, empresa de diseño de paginas web |
| `/servicios/agencia-seo/` | agencia seo | agencia seo méxico, posicionamiento web |
| `/servicios/manejo-de-redes-sociales/` | precio manejo de redes sociales | paquetes, manejo de redes sociales |
| `/servicios/agencia-google-ads/` | agencia de google ads | campañas de google ads, Meta Ads |
| `/marketing-digital-para-medicos-y-dentistas/` | agencia de marketing digital para médicos | marketing dental |
| `/agencia-marketing-digital-toluca/` | agencia de marketing digital toluca | en toluca |
| `/agencia-marketing-digital-monterrey/` | agencia de marketing digital en monterrey | monterrey |
| `/nosotros/`, `/contacto/`, `/casos-de-exito/` | marca | |
| Blog | cuánto cobra una agencia de marketing digital en México; cuánto cuesta la publicidad en Facebook | |

Reglas para las páginas de ciudad:
- Solo se crean si tienen contenido local propio: casos, sectores y datos de esa ciudad. Since atiende en remoto, y en Colombia Miami quedó en espera por riesgo de páginas puerta.
- Se empieza por Toluca y Monterrey; CDMX y Guadalajara entran cuando haya contenido real.

**Dominio:** sitio propio por país, como Ecuador (`agenciamarketingecuador.com`). `agenciamarketingmexico.com` está **ocupado** (resuelve). Candidatos sin DNS el 2-dic, con disponibilidad **[por confirmar]**:
- `agenciasincemarketing.mx`
- `sincemarketing.mx`
- `sincemarketing.com.mx`
- `agenciamarketingmexico.mx`

Un `.mx` o `.com.mx` da la señal de país más fuerte. La otra opción, la subcarpeta `agenciasincemarketing.com/mx/`, hereda autoridad, pero esa autoridad es baja (DA 11) y mezcla un sitio orientado a Colombia con otro mercado.

## 4. Datos que hay que pedirle a Since antes de maquetar

- Dominio elegido y comprado.
- WhatsApp de México, o confirmar que se usa el de Colombia.
- Precios en MXN por servicio, o la regla para convertirlos.
- Facturación: se factura desde Colombia y los contratos se firman en línea, válidos en Colombia y Ecuador. Falta confirmar si en México es igual.
- Casos de México: Servicios Dentales Personalizados, de Nezahualcóyotl (serviciosdentalespersonalizados.mx, repo `sitios/dra-raquel`); Julián autorizó nombrarla. Faltan resultados medibles **[dato]**.
- Fotos reales del equipo y referentes de diseño que le gusten a Since. Para 21st: `search_picker` para que elijan entre opciones.

## 5. Lo aprendido el 2-dic (aplicar en el chat nuevo)

1. **21st se estudia con sus animaciones, no solo con su aspecto.**
   - `get_component` trae el código; el plan de pago no tiene tope diario.
   - Cada animación se traduce a CSS moderno: `animation-timeline: view()`, `:has()`, `sibling-index()`, `@starting-style`.
   - Se juzga con `interactividad-wow-seo` (ficha y presupuesto) y con los estándares de `review-animations`, y se presenta en una tabla: referencia, traducción, veredicto y por qué.
   - Se entrega una demo navegable que se vea en el celular.
2. **Demo aprobada: sección «presencia internacional».** https://claude.ai/artifact/64qRWUhJcVVzcSGqeaa8jv
   - Mapa de puntos en SVG estático (2.423 puntos en un `path`, 4,5 KB gzip, generado una vez con `dotted-map`).
   - Rutas desde Bogotá que se dibujan con el scroll.
   - Tarjetas por país con «Estás aquí» según el sitio, y selector de país en el footer.
   - 0 bytes de JS.
   - Código fuente: `_plans/demos/presencia-internacional.html` y el generador `_plans/demos/generar-mapa-puntos.mjs` (necesita `npm i dotted-map@2`).
   - Va en la home y en /nosotros/ de los tres sitios, como componente del tema compartido.
3. **Animaciones que no entran** (para no volver a proponerlas):
   - Puntos que laten sin fin.
   - Inclinación 3D con el cursor: necesita JS y no existe en móvil.
   - Tarjetas que se expanden animando ancho y alto.
   - Indicador con resorte en el selector: cada opción lleva a otro dominio, así que nunca se ve.
   - Globos WebGL.
4. **Herramientas que faltan:**
   - El workflow `jurado-animaciones` que exige la skill no existe: crearlo o hacer el juicio a mano.
   - `review-animations` solo la puede lanzar Julián (`/review-animations`).
   - `animation-performance` y `remove-animations` no están instaladas.
   - Since no tiene `_plans/animaciones.md`: crearlo con lo elegido.
5. **La herramienta Edit es segura en Linux.** Se probó el 2-dic: UTF-8 válido, sin CR ni NUL. En Windows se sigue editando con Python (`.claude/CLAUDE.md` de since-web, ya actualizado).
6. **Autores:**
   - `authors.yml` tiene `website` y `website_label` por autor; la caja de autor del post ya no lleva el nombre de Julián fijo.
   - La web de Sebastián Rincón es **sebastianrincon.co**. `sebastianrincon.com` es de otra persona.
   - El repo `sitios/soysebastianrincon` se deja quieto (él desarrolla su propia web); solo se cambió su `CNAME` a `sebastianrincon.co`, sin commit.

## 6. Prompt para el chat nuevo

```
Vamos a crear el sitio de Since México con un diseño nuevo, empaquetado como tema compartido, y después migrar a ese tema since-web (Colombia) y since-ecuador (Ecuador).

Lee primero:
- ~/dev/sitios/since-web/_plans/planes/2026-12-02-mexico-y-rediseno.md (decisión, keywords, estructura, lo aprendido y la demo aprobada)
- ~/dev/sitios/since-web/_plans/ESTADO-DEL-PROYECTO.md y .claude/CLAUDE.md de since-web y since-ecuador

Reglas:
- Usa la skill metodo-web en modo proyecto nuevo para México, redaccion-geo para los textos e interactividad-wow-seo para cualquier animación. Las reglas de cada proyecto mandan.
- Inspiración en 21st: estudia también las animaciones con get_component, tradúcelas a CSS moderno con el mínimo JS y preséntame qué entra y qué no en una tabla. Deja que yo elija las referencias con search_picker.
- Colombia y Ecuador no se tocan hasta que la medición de la caída de noviembre confirme la recuperación. Cuando se migren, solo cambia la presentación: URL, title, H1, contenido y schema se quedan igual, en lotes medidos 28 días.
- No toques el repo soysebastianrincon.
- No inventes datos: lo que falte va como [dato] y me lo preguntas.

Orden:
1. Completa el estudio de keywords y de competencia de México (SERP del top 10 de las keywords del plan, Ubersuggest locId 2484, es) y cierra la arquitectura de URL.
2. Propón cómo compartir el tema entre los tres sitios (gema, submódulo o script) según lo que permita el build de Cloudflare Pages, con tu recomendación.
3. Dirección de diseño con referencias de 21st, más la sección «presencia internacional» ya aprobada.
4. Maqueta la home y una página flagship de México y entrégame una demo navegable para revisarla desde el celular.

Antes de maquetar pregúntame lo del §4 del plan: dominio, WhatsApp de México, precios en MXN, facturación y resultados de la clienta dental.
```
