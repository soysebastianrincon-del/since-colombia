# Keywords y localidad de Colombia: agenciasincemarketing.com (2026-12-08)

Estudio de lectura. No se modificó ninguna página ni se tocó Search Console. Pausa de cambios vigente hasta el veredicto del 10-dic.

**Nota de vocabulario (ronda 2):** «pauta» y «mkt» no son términos exclusivos de Colombia. Ecuador también los busca: «agencia mkt» 284 impresiones (posición 29,0) y «agencia de pauta digital en ecuador» 85 (posición 42,3), «…en quito» 58 (posición 30,7), según `since-ecuador/_plans/informes/2026-12-08-keywords-ecuador.md`. En Colombia son «agencia mkt» 716 y 16 consultas con «pauta» (441 impresiones). La sección 3 y las mejoras lo reflejan. En la ronda 2 todas las cifras por consulta se rehicieron con la dimensión consulta sola, filtro `col`, misma ventana.

## Fuentes, fechas y cómo leer las cifras

| Dato | Fuente | Fecha / filtro |
|---|---|---|
| Consultas y páginas de Colombia | Search Console por Composio, cuenta `seo`, propiedad `https://agenciasincemarketing.com/`, búsqueda web | 2026-09-06 a 2026-12-05 (91 días; el 6 y 7-dic no entran por el retraso de datos). Filtro de país `col`. Sacado el 2026-12-08 |
| Venezuela, Panamá, Ecuador | mismo origen, filtro `ven`, `pan`, `ecu` | mismo periodo |
| Volumen, dificultad (SEO difficulty, 0-100) y CPC | Ubersuggest `keyword_overview`, `locId` 2170 (Colombia), idioma `es` | 2026-12-08. 22 consultas. Volumen = último mes que devuelve la herramienta (los meses corren de 2025-11 a 2026-11 según la keyword) |
| Estudio previo y estado del sitio | `_plans/estrategia/2026-09-28-mapa-keywords-subtitulos.md`, `ESTADO-DEL-PROYECTO.md`, `archivo/2026-11-28-estado-por-iniciativa.md` | leídos hoy |
| Términos de Ecuador | `since-ecuador/_plans/informes/2026-12-08-keywords-ecuador.md` (GSC de Ecuador de hoy) y, para el vocabulario de septiembre, `since-ecuador/_plans/estrategia/2026-09-28-mapa-keywords-subtitulos.md` y `2026-06-29-clusters-contenido-datos-reales.md` (26-jun a 25-sep) | solo lectura; no consulté la propiedad de Ecuador |

Datos crudos: `C:/Users/usuario/AppData/Local/Temp/claude/10381691cee772cd/daf9fc04-4722-4e29-8bfd-109fa9ecbca2/scratchpad/gsc/` (JSON por consulta, por consulta × página y por página de col, ven, pan y ecu; se borran solos: la receta para volver a sacarlos está al final, en «Cómo volver a sacar los datos»). No se copiaron a `_plans/datos/` porque el encargo limita al lector a escribir solo este informe; el director decide si los guarda.

### Dos totales de Colombia que no cuadran entre sí

| Medición | Clics | Impresiones | Posición |
|---|---|---|---|
| País `col`, total de la propiedad (sin dimensión de página) | 494 | 94.698 | 25,0 |
| Suma de las filas por página (`col` + dimensión página) | 168 | 83.448 | no calculada |
| Suma de las filas por consulta × página | 168 | 83.448 (una impresión que muestra dos URL cuenta en cada una) | no calculada |
| Consulta sola (`col` + dimensión consulta, 2.835 consultas) | 168 | 75.446 | no calculada |

La suma por fecha da 494 y 94.698, igual que el total de la propiedad. Los clics por página de Colombia son 326 menos que el total. No encontré la causa (la API de Search Console reparte distinto el total por propiedad y el total por página). Las cifras por consulta de este informe son las de la dimensión consulta sola (168 clics, 75.446 impresiones: Google deja fuera las consultas anónimas). Las cifras por URL vienen de las filas por página y de consulta × página. Todas son un piso, no el total de 494 clics. Sumar consulta × página infla las impresiones (83.448 contra 75.446): la ronda 1 lo hizo y se corrigió. Antes de usar los 494 clics como línea base, abrir la interfaz de Search Console y comparar. Los mismos desfases pasan en Venezuela (74 clics por país contra 17 por consulta).

Limpieza aplicada: 8 consultas de marca (`since`, `since marketing`, `since empresa`, `since web`, `since colombia`, `since plataforma` y dos con signo) con 10 clics y 799 impresiones quedan fuera de las tablas (la ronda 1 había incluido por error una consulta sobre Sincelejo). Quedan 2.827 consultas sin marca con 158 clics y 74.647 impresiones. Dispositivo en Colombia: escritorio 326 clics y 66.901 impresiones (posición 26,6); móvil 167 y 26.823 (posición 20,4); tableta 1 y 974. Por mes (total `col`): sep (desde el 6) 119 clics y 17.221 impr.; oct 202 y 35.317; nov 159 y 35.533; dic (1 al 5) 14 y 6.627.

## 1. Consultas reales de Colombia por servicio e intención

Cifras por consulta con la dimensión consulta sola (filtro `col`, 2026-09-06 a 2026-12-05). Posición = posición media que devuelve Search Console para la consulta. La columna «Página que sale» sale de las filas consulta × página: cuando una consulta aparece en dos URL, las impresiones por URL entre paréntesis pueden sumar más que las de la consulta, porque Google mostró las dos URL en la misma búsqueda o en búsquedas distintas. Casi todas las consultas tienen 0 clics: el sitio vive entre las posiciones 20 y 60, así que la lectura útil son las impresiones y la página que Google elige.

Resumen por grupo (sin marca; agrupación por palabras de la consulta, cada una en un solo grupo, en este orden: marca, informativa, redes, SEO, web, ads, branding, agencia general):

| Grupo | Consultas | Clics | Impresiones | Posición |
|---|---|---|---|---|
| Agencia general (marketing, publicidad, digital) | 924 | 83 | 34.938 | 31,0 |
| Informativas (qué es B2B/B2C, CRM, influencers, google ads cómo hacer) | 613 | 21 | 10.308 | 12,9 |
| Páginas web | 424 | 4 | 10.025 | 51,3 |
| Redes sociales | 248 | 43 | 7.074 | 24,7 |
| SEO | 217 | 4 | 6.687 | 21,8 |
| Branding e identidad | 135 | 1 | 2.694 | 31,5 |
| Ads y pauta | 92 | 0 | 2.026 | 27,6 |
| Otras | 174 | 2 | 895 | 22,1 |
| Total sin marca | 2.827 | 158 | 74.647 | — |

### Agencia general: 924 consultas, 83 clics, posición 31

| Consulta | Clics | Impr. | Pos. | Página que sale |
|---|---|---|---|---|
| agencia de marketing | 6 | 2.311 | 33 | / |
| agencia de publicidad | 12 | 2.072 | 21 | /publicidad-digital-bogota/ |
| agencia de marketing digital | 0 | 1.715 | 24 | / |
| agencia marketing digital | 2 | 850 | 22 | / |
| agencia mkt | 0 | 716 | 37 | / |
| agencia de marketing digital bogota | 0 | 697 | 35 | / (504 impr. de esa URL) y /publicidad-digital-bogota/ (451) |
| servicios de marketing digital | 0 | 613 | 40 | /servicios/ y / |
| agencia de publicidad digital | 0 | 603 | 33 | / y /publicidad-digital-bogota/ |
| agencia de marketing digital colombia | 0 | 482 | 25 | / |
| empresa de marketing digital | 0 | 441 | 34 | / |
| agencias de publicidad | 19 | 421 | 6 | /publicidad-digital-bogota/ |
| agencia digital bogota | 0 | 388 | 42 | / y /publicidad-digital-bogota/ |
| agencia marketing | 1 | 366 | 49 | / |
| agencia de marketing digital en cali | 0 | 315 | 26 | /marketing-digital-cali/ |
| agencia de marketing digital en bogota | 0 | 314 | 36 | / y /publicidad-digital-bogota/ |
| agencia de marketing colombia | 0 | 289 | 22 | / |
| agencia de publicidad y marketing digital | 0 | 284 | 28 | /publicidad-digital-bogota/ |
| empresas de marketing | 0 | 280 | 40 | / |
| agencia de marketing bogota | 0 | 261 | 31 | /publicidad-digital-bogota/ |
| agencia de marketing ciudad | 0 | 241 | 20 | / (literal «ciudad»; ver sección 7) |
| agencia de marketing digital precios | 0 | 225 | 24 | /blog/cuanto-cobra-una-agencia-de-marketing-digital-en-colombia/ |
| agencia de comunicacion | 0 | 211 | 46 | /publicidad-digital-bogota/ |
| agencia publicidad | 5 | 182 | 11 | /publicidad-digital-bogota/ |
| agencia de mercadeo | 1 | 127 | 45 | / |

### Redes sociales: 43 clics, la familia de servicio con más clics

| Consulta | Clics | Impr. | Pos. | Intención |
|---|---|---|---|---|
| manejo de redes sociales | 20 | 895 | 6 | comercial (Ubersuggest la marca informativa) |
| agencia de redes sociales | 0 | 796 | 30 | comercial |
| agencia de publicidad en redes sociales | 0 | 368 | 20 | comercial |
| agencia redes sociales | 0 | 260 | 45 | comercial |
| administración de redes sociales | 0 | 279 | 27 | comercial |
| manejo de redes sociales en cali | 0 | 192 | 24 | comercial local |
| administracion de redes sociales | 1 | 245 | 32 | comercial |
| gestion de redes sociales | 0 | 235 | 27 | comercial |
| gestión de redes sociales | 0 | 153 | 10 | comercial |
| agencias redes sociales colombia | 0 | 100 | 12 | comercial |
| manejo de redes sociales en colombia | 1 | 73 | 6 | comercial |
| manejo de redes sociales precios colombia | 3 | 46 | 3 | precio (3 clics con 46 impresiones) |
| manejo de redes sociales en barranquilla | 0 | 74 | 31 | comercial local (sin página de ciudad con ese servicio) |
| manejo de redes sociales en medellin | 0 | 72 | 37 | comercial local (sin página de ciudad con ese servicio) |
| community manager colombia | 0 | 71 | 19 | roles y precio: 37 consultas con «community manager», 818 impresiones, 2 clics |
| cuanto cobra un community manager en colombia | 0 | 70 | 8 | precio |

### SEO: 217 consultas, 4 clics, posición 22

| Consulta | Clics | Impr. | Pos. | Página que sale |
|---|---|---|---|---|
| agencia seo | 1 | 424 | 17 | /servicios/posicionamiento-web-seo/ |
| agencia seo en cali | 0 | 367 | 51 | /marketing-digital-cali/ |
| agencia de posicionamiento seo | 0 | 344 | 15 | servicio |
| agencia de posicionamiento web | 0 | 328 | 15 | servicio |
| agencia seo bogota | 0 | 275 | 14 | servicio |
| posicionamiento seo colombia | 0 | 207 | 27 | servicio y /blog/seo-para-agencias-marketing-colombia/ (pos 44 en esa URL) |
| empresa seo | 0 | 175 | 14 | servicio |
| agencia de seo | 0 | 172 | 13 | servicio |
| agencia seo colombia | 0 | 115 | 12 | /blog/seo-para-agencias-marketing-colombia/ |
| agencia seo en barranquilla | 0 | 93 | 26 | /marketing-digital-barranquilla/ |
| agencia seo cali | 0 | 102 | 55 | /marketing-digital-cali/ |
| servicios de posicionamiento web | 2 | 58 | 7 | servicio |

### Páginas web: 424 consultas, 4 clics, posición 51

| Consulta | Clics | Impr. | Pos. | Página que sale |
|---|---|---|---|---|
| diseño de paginas web | 0 | 771 | 83 | servicio |
| diseño web colombia | 0 | 520 | 50 | servicio |
| agencia web | 0 | 405 | 57 | / |
| agencia de paginas web | 0 | 371 | 53 | / (home, no el servicio) |
| agencia de páginas web | 0 | 362 | 56 | / (home, no el servicio) |
| desarrollo de paginas web | 0 | 322 | 53 | servicio |
| agencia de diseño de paginas web | 0 | 311 | 37 | servicio |
| agencia de ecommerce | 0 | 222 | 79 | / |
| cuanto cuesta una pagina web en colombia | 0 | 176 | 28 | servicio (el post `cuanto-cuesta-una-pagina-web-en-colombia` solo tiene 129 impr. en total) |
| cotizacion pagina web | 0 | 56 | 24 | cotización |

### Branding e identidad: 135 consultas, 1 clic, posición 32

| Consulta | Clics | Impr. | Pos. | Página que sale |
|---|---|---|---|---|
| empresa de identidad corporativa | 0 | 313 | 30 | /servicios/branding/ |
| agencia de imagen corporativa | 0 | 260 | 27 | servicio |
| agencia de identidad corporativa | 0 | 260 | 14 | servicio |
| empresa de imagen corporativa | 0 | 234 | 45 | servicio |
| empresa de branding | 0 | 178 | 34 | servicio |
| diseño de marca | 0 | 111 | 42 | servicio |
| agencia de branding | 0 | 87 | 40 | servicio |
| branding | 0 | 88 | 85 | /blog/que-es-el-branding-... (informativa) |

### Ads y pauta: 92 consultas, 0 clics, posición 28

| Consulta | Clics | Impr. | Pos. | Página que sale |
|---|---|---|---|---|
| agencia google ads | 0 | 217 | 12 | /blog/como-hacer-publicidad-en-google-ads-en-colombia/ (no el servicio) |
| agencia de pauta digital en cali | 0 | 167 | 18 | /marketing-digital-cali/ |
| agencia performance marketing | 0 | 119 | 48 | / |
| google ads colombia | 0 | 125 | 29 | el mismo post |
| agencia de pauta digital | 0 | 112 | 28 | / |
| agencia linkedin ads | 0 | 115 | 49 | /blog/estrategias-efectivas-linkedin-ads-colombia/ |
| mejores agencia de meta ads bogota | 0 | 92 | 13 | /publicidad-digital-bogota/ |

La página de servicio `/servicios/campanas-ads-y-embudos-de-venta/` recibe solo 136 impresiones en 3 meses (`google ads en bogota` 31, pos 33 en esa URL).

### Informativas B2B y B2C: 21 clics sin ser de servicio

| Consulta | Clics | Impr. | Pos. | Página |
|---|---|---|---|---|
| b2b | 12 | 3.296 | 6 | /blog/que-es-b2b-significado-ejemplos-colombia/ |
| que es b2b | 0 | 1.275 | 8 | mismo |
| b2c | 0 | 527 | 8 | /blog/que-es-b2c-significado-ejemplos-colombia/ |
| que es b2c | 1 | 252 | 10 | mismo |
| precios marketing digital colombia | 0 | 84 | 22 | /blog/cuanto-cobra-una-agencia-de-marketing-digital-en-colombia/ |

Esas dos páginas informativas (B2B y B2C) suman 21 de los 168 clics y 9.718 impresiones por página (8.044 y 1.674); ninguna es de servicio.

### Local (consultas con ciudad, Colombia)

Una consulta cuenta en la ciudad cuyo nombre contiene (por subcadena); una consulta con dos ciudades cuenta en las dos.

| Ciudad | Consultas | Clics | Impr. | Página con servicio |
|---|---|---|---|---|
| Bogotá | 201 | 1 | 7.788 | /publicidad-digital-bogota/ y / |
| Cali | 66 | 0 | 3.545 | /marketing-digital-cali/ (más la URL vieja /publicidad-digital-cali/) |
| Barranquilla | 55 | 0 | 1.622 | /marketing-digital-barranquilla/ |
| Medellín | 59 | 0 | 829 | /marketing-digital-medellin/ (105 impr. propias) |
| Villavicencio | 19 | 3 | 569 | /publicidad-digital-villavicencio/ |
| Bucaramanga | 25 | 1 | 510 | /marketing-digital-bucaramanga/ |
| Tunja | 5 | 3 | 179 | /publicidad-digital-tunja/ |
| Manizales | 13 | 0 | 173 | /marketing-digital-manizales/ |
| Pereira | 24 | 0 | 156 | /marketing-digital-pereira/ |
| Zipaquirá | 2 | 1 | 45 | /publicidad-digital-zipaquira/ (su primera consulta es «marketing san patricio», 46 impr., ajena al servicio) |
| Cartagena (sin página) | 8 | 0 | 78 | ninguna |
| Santa Marta, Pasto, Armenia, Cúcuta (sin página) | 7 | 0 | 38 | ninguna |

## 2. Volumen y dificultad en Colombia (Ubersuggest, locId 2170, es, 2026-12-08)

SD = dificultad SEO de Ubersuggest (0-100). CPC en la moneda que devuelve la herramienta, sin confirmar. «Impr. GSC» = impresiones de esa consulta exacta en Colombia en los 91 días, y la posición media.

### Keyword principal de cada servicio

| Servicio | Keyword probada | Volumen/mes | SD | CPC | Intención (Ubersuggest) | Impr. GSC y posición |
|---|---|---|---|---|---|---|
| Redes sociales | manejo de redes sociales | 210 (rango 140-320 en 13 meses) | 12 | 1,93 | informacional | 895 / pos 6, 20 clics |
| Redes sociales | agencia de redes sociales | 90 (pico 320 en sep-25) | 21 | 1,61 | sin dato | 796 / pos 30 |
| Ads | agencia google ads | 110 (pico 590 en sep-25) | 20 | 0 | sin dato | 217 / pos 12 |
| Ads | agencia de pauta digital | 10 | 8 | 3,49 | comercial | 112 / pos 28 |
| SEO | agencia seo | 590 | 23 | 4,15 | comercial | 424 / pos 17 |
| SEO | agencia seo bogota | 1.000 | 23 | 4,14 | comercial | 275 / pos 14 |
| Páginas web | diseño de paginas web | 1.900 | 22 | 2,65 | informacional | 771 / pos 83 |
| Páginas web | diseño web colombia | 170 | 11 | 7,09 | comercial | 520 / pos 50 |
| Branding | agencia de branding | 90 | 26 | 0,73 | sin dato | 87 / pos 40 |
| Branding | identidad corporativa | 480 | 15 | 1,52 | informacional | no se midió la consulta exacta |
| General | agencia de marketing digital | 1.300 | 37 | 2,62 | comercial | 1.715 / pos 24 |
| General | agencia de publicidad | 720 | 15 | 1,75 | comercial | 2.072 / pos 21 |

`agencia de identidad corporativa` (la que mejor posiciona en branding, pos 14) no se midió en Ubersuggest. Medida: 22 consultas hoy; el panel marcaba 52 de 100 informes diarios usados antes de empezar.

### Ciudades con página propia

| Ciudad | Keyword probada | Volumen/mes | SD | CPC | Intención | Impr. GSC (Colombia) |
|---|---|---|---|---|---|---|
| Bogotá | agencia de marketing digital bogota | 210 | 13 | 9,79 | comercial | 697 / pos 35 |
| Bogotá | agencia de publicidad bogota | 110 | 23 | 1,01 | sin dato | 213 / pos 24 |
| Medellín | agencia de marketing digital medellin | 210 | 27 | 5,62 | comercial | 130 / pos 37 (la página de Medellín recibe solo 11; ver sección 5) |
| Cali | agencia de marketing digital cali | 210 | 9 | 2,51 | comercial | 315 / pos 26 («en cali») |
| Barranquilla | agencia de marketing digital barranquilla | 50 | 13 | 1,22 | comercial | 124 / pos 24 |
| Bucaramanga | agencia de marketing digital bucaramanga | 40 | 20 | 0,95 | comercial | 67 / pos 10 |
| Manizales | marketing digital manizales | 70 | 33 | 1,03 | sin dato | 49 / pos 12 |
| Pereira | marketing digital pereira | 140 | 37 | 1,01 | sin dato | 30 / pos 8 |
| Tunja | marketing digital tunja | 10 | 19 | 0,63 | sin dato | 99 en «publicidad tunja» / pos 10, 3 clics |
| Villavicencio | marketing digital villavicencio | 40 | 35 | 1,51 | sin dato | 59 / pos 9; «publicidad villavicencio» 127 / pos 9 (0 clics) |
| Zipaquirá | publicidad zipaquira | 140 | 27 | 0,52 | sin dato | 42 / pos 8, 1 clic |

Lectura: Ubersuggest da volumen de ciudad a nivel de país (`locId` 2170); el volumen real de Tunja, Manizales o Villavicencio es de 10 a 70 búsquedas al mes. Una página de ciudad con ese volumen vive de la consulta sin ciudad («agencia de marketing») más que de la ciudad, como pasa hoy con Cali.

## 3. Términos propios de Colombia frente a Ecuador

Cada término de Colombia lleva su consulta real de Search Console (91 días, Colombia). La columna de Ecuador sale del GSC del sitio hermano (jun-sep 2026) y solo prueba lo que ese estudio ya midió; lo no medido va como tal. Los datos de Ecuador de «mkt» y «pauta» salen de su informe de hoy; «mercadeo» no está medido en Ecuador en este estudio.

| Concepto | Término de Colombia (consulta real) | Dato de Colombia | Lo que se midió en Ecuador | Veredicto |
|---|---|---|---|---|
| Pauta | agencia de pauta digital (112 impr., pos 28) y «en cali» (167, pos 18), «en bogota» (77), «en barranquilla» (54) | 16 consultas con «pauta», 441 impr., 0 clics | Ecuador: «agencia de pauta digital en ecuador» 85 impr. (pos 42,3) y «…en quito» 58 (pos 30,7); también «sem quito», «agencias sem ecuador» | Se usa en los dos países; no distingue a Colombia. En Colombia también aparece «agencias sem colombia» (74 impr.) |
| Mercadeo | agencia de mercadeo (127 impr., pos 45), «agencia de mercadeo tunja» (31, pos 18) | 22 consultas, 352 impr., 1 clic | No medido en Ecuador | Usado en Colombia; no se puede afirmar que Ecuador no lo use |
| Abreviatura | agencia mkt (716 impr., pos 37), agencia de mkt digital (74, pos 36) | 9 consultas, 918 impr., 0 clics | Ecuador: «agencia mkt» 284 impr. (pos 29,0) | Se usa en los dos países; no distingue a Colombia. Sin página que lo lleve en un título (la home aparece por contexto) |
| Redes | manejo de redes sociales (895 impr., pos 6) | 33 consultas con «manejo de redes», 35 clics | Ecuador: «manejo de redes sociales en ecuador» (88 impr., pos 40), «gestión de redes sociales en ecuador» (97), «servicio de redes sociales» (114) | Mismo término de cabecera en los dos países. En Colombia «gestión de redes» (326 impr. sin tilde, 164 con tilde) y «administración de redes» (336 con tilde, 271 sin) sin clics |
| Rol | community manager colombia / cuanto cobra un community manager en colombia | 37 consultas, 818 impr., 2 clics | No medido | Consulta de contratar a una persona; sin página que la responda |
| Branding | agencia / empresa de imagen corporativa e identidad corporativa | 12 y 7 consultas, 869 y 616 impr., 0 clics | Ecuador mide «agencia de branding» (4 impr., pos 49) y «diseño logotipos ecuador» | Colombia busca «imagen corporativa» e «identidad corporativa»; «branding» pesa menos (87 impr. de «agencia de branding») |
| Web | diseño de paginas web (771), agencia web (405), desarrollo de paginas web (322) | 424 consultas, 10.025 impr. | Ecuador: «diseño de páginas web en ecuador», «creación de páginas web ecuador», «diseño de landing page ecuador» | Misma familia; sin diferencia medible. «Cotización» (20 consultas, 193 impr.) y «cuanto cuesta … en colombia» (49 consultas, 718 impr.) son consultas de precio en Colombia |
| SEO | agencia seo (424), posicionamiento web, «empresa seo» | 217 consultas, 6.687 impr. | Ecuador: «asesor seo» (258 impr., pos 77), «agencia seo en ecuador» | Colombia no muestra «asesor seo» en esta tabla; usa «agencia/empresa de posicionamiento» |
| Empresa | empresa de marketing digital, empresas de marketing | 53 y 69 consultas con «empresa(s) de», 3.686 y 1.831 impr. | No medido | Colombia busca «empresa» casi igual que «agencia» |
| Pymes | agencia de marketing digital para pymes | 16 consultas con «pyme(s)», 59 impr. | No medido | Poco volumen: sin página propia |
| Moneda | cotizacion pagina web, costo landing page colombia, precios marketing digital colombia | sin «cop» ni «$» en las consultas | — | En consultas de Colombia no aparece la moneda; el precio va como «precios» o «cuanto cuesta» |
| Barrios y zonas | marketing san patricio (46 impr., a la página de Zipaquirá) | consulta ajena al servicio | — | Descartar; Google llegó por «san patricio» y no por Zipaquirá |

Nota sobre Venezuela: las consultas con página tienen su propio vocabulario («marketing digital en venezuela» 272 impr., pos 8; «agencia de branding caracas» 59; «agencia de marketing en caracas» 48). Panamá: «marketing digital panama» 230, «mercadeo digital panama» 125, «estrategia digital farmacias en panama» 111 y 70 (farmacias sale en dos consultas con 181 impr.). Panamá usa «mercadeo»; Venezuela no mostró «mercadeo» en las 11 consultas mayores.

## 4. Venezuela y Panamá (totales cortos, mismo periodo, propiedad completa)

| País | Clics | Impresiones | Posición | Páginas que reciben las consultas |
|---|---|---|---|---|
| Venezuela (`ven`) | 74 | 6.059 | 12,0 | /blog/marketing-digital-venezuela/ (4 clics, 498 impr. en las filas por página de ven; 57 clics y 3.336 impr. entre todos los países), /blog/agencia-de-marketing-digital-caracas/ (7 clics, 1.634 impr.) |
| Panamá (`pan`) | 4 | 2.106 | 23,9 | /blog/marketing-digital-panama/ (1.308 impr., pos 29,7; 8 clics y 2.107 impr. entre todos los países) |
| Ecuador (`ecu`), para referencia | 14 | 782 | 18,2 | /blog/agencia-marketing-digital-guayaquil-ecuador/ (91 impr., pos 33) |

Los totales por país y los de las filas por página difieren (ver arriba): usar la columna «Clics» como orden de magnitud. El post de Venezuela, sumando todos los países, da 57 clics con 3.336 impresiones (1,7 clics por cada 100 impresiones). Colombia da 168 clics con 83.448 impresiones por página (0,2 por cada 100).

## 5. Mapa de una keyword principal por URL y URL que compiten

Estado actual medido en Colombia y propuesta de keyword principal. La decisión final es de `seo-estrategia`. Se respeta el mapa del 2026-09-28 salvo donde los datos de hoy lo contradicen.

| URL | Keyword principal | Impr. / clics / pos. de la URL (Colombia, 91 días; las cifras «esta consulta» son de esa URL) | Compite con |
|---|---|---|---|
| / | agencia de marketing digital | 21.484 / 19 / 37,7; esta consulta en esa URL 1.430 / pos 21 (total de la consulta 1.715 / pos 24) | /publicidad-digital-bogota/ (20.689 impr. sumadas por URL en las mismas consultas; una búsqueda que muestra las dos cuenta en cada una), /marketing-digital-cali/ (aparece en «agencia de marketing» pos 53), /servicios/ |
| /publicidad-digital-bogota/ | agencia de publicidad | 12.918 / 56 / 39,7; esta consulta en esa URL 1.616 / 12 clics / pos 15 (total de la consulta 2.072 / pos 21) | Home en «agencia de marketing digital bogota»: home 504 impr. pos 30 contra Bogotá 451 impr. pos 54; y /blog/mejor-agencia-publicidad-colombia/ (233 impr., pos 43 en «agencia de publicidad») |
| /servicios/ | servicios de marketing digital | 2.762 / 2 / 63,8; 389 impr. pos 40 | Home 362 impr. pos 58 en la misma consulta |
| /servicios/administracion-redes-sociales/ | manejo de redes sociales | 6.021 / 44 / 19,7; 886 impr. pos 5, 20 clics | Home en «agencia de redes sociales» (473 impr., pos 62 contra 516 pos 17 del servicio); post `como-funciona-manejo-redes-sociales-empresas-colombia` (1.223 impr. compartidas, pos 73-79) |
| /servicios/posicionamiento-web-seo/ | agencia seo | 4.710 / 2 / 15,6; 392 impr. pos 13 | /blog/seo-para-agencias-marketing-colombia/ (555 impr. compartidas: gana «agencia seo colombia» pos 7), páginas de ciudad con «agencia seo en cali» (367 pos 51) |
| /servicios/creacion-paginas-web/ | diseño de paginas web | 8.016 / 4 / 50,6; 771 impr. pos 83 | Home en «agencia web» / «agencia de paginas web» (home 269 pos 64 contra servicio 144 pos 43) |
| /servicios/branding/ | agencia de identidad corporativa | 2.322 / 1 / 27,1; 260 impr. pos 14 | Post `que-es-el-branding-...` en «branding» (88 impr., pos 85) |
| /servicios/campanas-ads-y-embudos-de-venta/ | agencia google ads (hoy no la tiene) | 136 / 0 / 36,8 | El post `como-hacer-publicidad-en-google-ads-en-colombia` posiciona «agencia google ads» (217 impr., pos 12) en lugar del servicio |
| /servicios/agente-ia-ventas/ | agencia de marketing con inteligencia artificial | 304 / 1 / 14,3; 53 impr. pos 15 | Sin competencia propia |
| /marketing-digital-cali/ | agencia de marketing digital en cali | 5.068 / 3 / 41,7; esta consulta 234 pos 31 | /publicidad-digital-cali/ (URL vieja que `marketing-digital-cali` declara en `redirect_from`; Search Console aún le asigna 1.623 impr., 1 clic y 1.265 impr. compartidas con la nueva). Además la página recibe «agencia de marketing» (613 pos 53) y «agencia seo en cali» (367 pos 51), que son consultas genéricas |
| /marketing-digital-medellin/ | agencia de marketing digital medellin | 105 / 0 / 44,4 | Home en «agencia de marketing medellin» (125 impr. pos 43). La URL vieja `publicidad-digital-medellin` no aparece en Search Console de Colombia |
| /marketing-digital-barranquilla/ | agencia de marketing digital barranquilla | 1.447 / 0 / 27,6 | Ninguna medida |
| /marketing-digital-bucaramanga/ | agencia de marketing digital bucaramanga | 490 / 1 / 13,6 | Ninguna medida |
| /marketing-digital-manizales/ | marketing digital manizales | 150 / 0 / 15,0 | Ninguna medida |
| /marketing-digital-pereira/ | marketing digital pereira | 158 / 1 / 25,3 | Ninguna medida |
| /publicidad-digital-tunja/ | publicidad tunja | 179 / 3 / 9,4 | Ninguna medida |
| /publicidad-digital-villavicencio/ | publicidad villavicencio | 597 / 3 / 8,3 | Ninguna medida |
| /publicidad-digital-zipaquira/ | publicidad zipaquira | 95 / 1 / 25,4 | Ninguna medida |
| 10 páginas de sector (`marketing-digital-para-*`) | «marketing digital para [sector]» | todas bajo 80 impr.; inmobiliarias 76 / 0 / 24,0; clínicas 7; B2B 5 | Ninguna medida; sin consultas de sector con volumen en Colombia: volumen no medido en Ubersuggest (cupo) |
| /blog/que-es-b2b-significado-ejemplos-colombia/ | b2b / que es b2b | 8.044 / 18 / 11,4 | Informativa; no compite con ningún servicio por la misma consulta |
| /blog/que-es-b2c-significado-ejemplos-colombia/ | b2c | 1.674 / 3 / 9,2 | igual |
| /blog/cuanto-cobra-una-agencia-de-marketing-digital-en-colombia/ | agencia de marketing digital precios | 810 / 5 / 11,5; 110 impr. pos 16 | /blog/cuanto-cuesta-marketing-digital-colombia/ (125 impr., pos 48) y su URL vieja `/blog/cuanto-cuesta-y-rinde-marketing-digital/` (72 impr.) |
| /blog/como-hacer-publicidad-en-google-ads-en-colombia/ | google ads colombia | 820 / 0 / 20,0 | Servicio de ads (ver arriba) |

Pares de URL con más impresiones compartidas, sumadas por URL (consultas con 25 o más impresiones en cada una; 94 consultas): / con /publicidad-digital-bogota/ (20.689), / con el servicio de redes (2.172), / con /servicios/ (2.045), /marketing-digital-cali/ con /publicidad-digital-cali/ (1.265), post de funcionamiento de redes con el servicio de redes (1.223), / con /marketing-digital-cali/ (1.163), / con el servicio de páginas web (817), /marketing-digital-cali/ con /publicidad-digital-bogota/ (743), post SEO para agencias con el servicio SEO (555).

## 6. Páginas y posts que hoy apuntan a Ecuador

Julián decidió el 8-dic que Colombia deja de atender Ecuador. Cifras: clics e impresiones de los 91 días (2026-09-06 a 2026-12-05); «todos» = suma de todos los países; «col» = filas por página con filtro Colombia (piso, ver el desajuste de totales arriba).

### Ecuador en title, H1, slug o description

| URL (archivo) | Dónde dice Ecuador | Todos los países | Colombia | Ecuador (`ecu`) | Nota |
|---|---|---|---|---|---|
| /blog/agencia-marketing-digital-guayaquil-ecuador/ (`_posts/2025-10-08-agencia-marketing-digital-guayaquil-ecuador.md`) | slug, title «Agencia de marketing digital en Guayaquil: guía 2026», H1 «Marketing digital en Guayaquil: cómo elegir agencia», description (Holographic Ecuador), 87 menciones en el cuerpo | 2 clics / 204 impr. / pos 20,3 | 0 / 0 | 0 / 91 / pos 33,2 | Ya lleva `canonical` a `agenciamarketingecuador.com`, `sitemap: false` y `redirect_from: /marketing-digital-guayaquil/`. Es la única que cumple los criterios completos |
| /casos-exito-latinoamerica/ (`casos-exito-latinoamerica.html`, antes `/casos-exito/`) | H1 «Casos de éxito en Venezuela, Ecuador y Colombia», description, caso «Holographic Ecuador» con ancla `#holographic-ecuador` | 2 / 511 / — | 0 / 6 | no figura | 5 menciones en el cuerpo |
| /testimonios-de-clientes/ (`testimonios-de-clientes.html`) | description «empresas en Colombia y Ecuador» | 0 / 216 / — | 0 / 6 | no figura | — |
| /terminos-condiciones/ | description menciona Ecuador | sin impresiones | — | — | 1 mención |

No existe ninguna página ni post con «Quito» en title, H1 o slug; «Quito» no aparece en el repo salvo en las menciones de abajo (0 coincidencias de `quito` en title, H1, slug o description).

### Ecuador solo en el cuerpo, el pie o los datos (sin cambiar URL)

| Archivo | Menciones | Todos los países | Colombia |
|---|---|---|---|
| `index.html` (home): H2 «Casos de éxito de marketing digital en Colombia, Venezuela y Ecuador», una respuesta de preguntas frecuentes («y también en Ecuador, Venezuela y Panamá») y la cita del caso Holographic Ecuador | 4 | 108 clics / 26.761 impr. | 19 / 21.484 |
| `_includes/footer.html`: enlace «También estamos en Ecuador» a agenciamarketingecuador.com (se repite en todas las páginas) | 3 | — | — |
| `_includes/schema.html` (`areaServed`) y `_data/buscador.yml`, `llms.txt`, `landing-leadsy.html` (2) | 1, 1, 1 y 2 | — | — |
| Las 10 páginas `marketing-digital-para-*` (una mención cada una; la de ecommerce: «Colombia, Ecuador, Venezuela y Panamá») | 1 c/u | bajo 80 impr. | bajo 80 |
| `_posts/2025-11-07-marketing-digital-venezuela.md` | 8 | 57 / 3.336 | 0 / 2 |
| `_posts/2025-11-28-marketing-empresas-b2b.md` y `2025-09-20-marketing-b2b-...` | 4 y 3 | 0 / 31 y 0 / 410 | — / 0 / 1 |
| `_posts/2026-09-03-como-elegir-agencia-marketing-digital-colombia.md` | 3 | 0 / 316 | 0 / 157 |
| `contacto.html` (2), `recursos-gratuitos.html` (3), `ciudades.html` (1), `_servicios/administracion-redes-sociales.html` (1), `_posts/2026-09-03-marketing-digital-peru.md` (1), `agencia-marketing-digital-houston.html` (1) | número entre paréntesis | contacto 540 impr.; recursos 1 clic / 64; ciudades 1 / 69; Perú 1 / 351 | contacto 34; ciudades 32; Perú 4 |

`.claude/CLAUDE.md` lista Ecuador (Quito, Guayaquil) en la cobertura geográfica y el teléfono de Ecuador (+593 995171362). No se abrió `_config.yml`: puede llevar el teléfono y datos de Ecuador (por revisar).

Un dato que importa para la decisión: de las 85 páginas con impresiones, la única con Ecuador en title, H1 y slug (la de Guayaquil) tiene 204 impresiones en total y 0 en Colombia. La home y el servicio de redes llevan la mención de Ecuador en el cuerpo y concentran los clics.

## 7. Consultas literales «ciudad» y otras señales raras

- «agencia de marketing ciudad» (241 impr., pos 20; por URL: home 131, Bogotá 121, Cali 107) y variantes: Search Console las muestra tal cual; no hay una ciudad detrás. Descartar del conteo de intención local.
- «since» (775 impr., 2 clics) y «since marketing» (17 impr., 8 clics): marca, fuera de las tablas.
- «marketing san patricio» (46 impr., llegan a la página de Zipaquirá): consulta ajena a la ciudad; no es una keyword de servicio.

## 8. Consultas comerciales de Colombia para que seo-serp lea el SERP

Cifras por consulta con la dimensión consulta sola (ronda 2). Se eligen por impresiones, posición alcanzable (entre 5 y 50) y relación con un servicio o ciudad con página propia. SERP con `locId` 2170 (o el de la ciudad con `location_suggest`).

| # | Consulta | Impr. GSC | Pos. | Volumen / SD (Ubersuggest) | URL que hoy responde | Por qué leerla |
|---|---|---|---|---|---|---|
| 1 | agencia de marketing digital | 1.715 | 24 | 1.300 / 37 | / | Cabecera del sitio; ver si Google premia home o página de ciudad |
| 2 | agencia de publicidad | 2.072 | 21 | 720 / 15 | /publicidad-digital-bogota/ | Posición media 21: en /publicidad-digital-bogota/ sola es 15 (1.616 impr.) y en la home 67 (519 impr.). Ver qué URL muestra Google y quién ocupa los puestos 1 a 3 |
| 3 | agencia de marketing digital bogota | 697 | 35 | 210 / 13 | home y Bogotá | Dos URL propias en el mismo SERP |
| 4 | manejo de redes sociales | 895 | 6 | 210 / 12 | servicio de redes | 20 clics: ver qué lo separa del puesto 1 y cuántos clics caben |
| 5 | agencia de redes sociales | 796 | 30 | 90 / 21 | servicio de redes | Misma URL que la 4 con 24 puestos de diferencia |
| 6 | agencia seo | 424 | 17 | 590 / 23 | servicio SEO | Término simple con mejor posición |
| 7 | agencia seo bogota | 275 | 14 | 1.000 / 23 | servicio SEO | Volumen mayor que «agencia seo»: ¿se gana con o sin «bogotá» en el título? |
| 8 | agencia de posicionamiento web | 328 | 15 | no medido | servicio SEO | Sinónimo de la 6 con la misma URL |
| 9 | diseño de paginas web | 771 | 83 | 1.900 / 22 | servicio de páginas web | Mayor volumen y peor posición; ver si el SERP es informativo (Ubersuggest dice informacional) |
| 10 | diseño web colombia | 520 | 50 | 170 / 11 | servicio de páginas web | Comercial, SD 11 |
| 11 | agencia de identidad corporativa | 260 | 14 | no medido | servicio de branding | La mejor posición de branding; falta volumen |
| 12 | agencia google ads | 217 | 12 | 110 / 20 | post de Google Ads, no el servicio | Define qué URL debe responder |
| 13 | agencia de pauta digital en cali | 167 | 18 | no medido (la genérica: 10 / 8) | /marketing-digital-cali/ | «Pauta» se usa en Colombia y en Ecuador; ver si Google lo trata como Google Ads |
| 14 | agencia de marketing digital en cali | 315 | 26 | 210 / 9 | /marketing-digital-cali/ | Ciudad con SD 9: comprobar si hay mapa y qué competidores locales |
| 15 | manejo de redes sociales precios colombia | 46 | 3 | no medido | servicio de redes | 3 clics con 46 impresiones: CTR de 6,5%; ver qué gana el resultado |

Otras que valen una segunda lectura si sobra cupo: agencia mkt (716 impr., pos 37), servicios de marketing digital (613, pos 40), community manager colombia (71, pos 19), cuanto cuesta una pagina web en colombia (176, pos 28).

## Verificado y sin verificar

Verificado: totales por país, mes, dispositivo, página y consulta de Colombia, Venezuela, Panamá y Ecuador con Search Console (cuenta `seo`, ventana 91 días); front matter de todas las páginas y posts; menciones de Ecuador por archivo; 22 consultas de volumen y dificultad con `locId` 2170. Ronda 2: todas las tablas por consulta se rehicieron con la dimensión consulta sola; los números de Ubersuggest no cambiaron (en la ronda 2 no se usó Ubersuggest).

No se pudo medir:
- Causa del desajuste entre 494 y 168 clics de Colombia (ver arriba).
- Volumen de «agencia de identidad corporativa», «agencia de posicionamiento web», «agencia mkt», «agencia de pauta digital en cali» y de las consultas de sector: no se gastó cupo diario de Ubersuggest en ellas. Hoy el panel marcaba 52 de 100 informes antes de empezar; este estudio usó 22.
- Dificultad real de los competidores por SERP: eso lo lee `seo-serp`.
- Los términos de Ecuador salen de `since-ecuador/_plans/informes/2026-12-08-keywords-ecuador.md` (Search Console de Ecuador de hoy) y del estudio de septiembre; yo no consulté la propiedad de Ecuador ni verifiqué sus cifras. «Mercadeo» no está medido en Ecuador en este estudio.
- Bing Webmaster: no se cruzó con Bing en esta tanda.
- Estacionalidad: los meses de Ubersuggest muestran picos en sep-2025 (redes 320, google ads 590) sin explicación; no se tomaron como señal.

## Mejoras propuestas

1. Decidir con la tabla de la sección 5 quién se queda con «agencia de marketing digital bogota»: la home posiciona mejor (pos 30) que Bogotá (pos 54); entre las dos suman 20.689 impresiones por URL en consultas comunes, y una búsqueda que muestra las dos URL cuenta en cada una.
2. Resolver antes del 10-dic la causa del desajuste de clics por país (494 contra 168) para usar una línea base única en el veredicto.
3. El servicio de ads no posiciona su keyword (la lleva un post); `seo-estrategia` debe decidir qué URL gana «agencia google ads».
4. Validar con `seo-tecnico` por qué `/publicidad-digital-cali/` conserva 1.623 impresiones si `marketing-digital-cali` la declara como `redirect_from`.
5. 113 consultas llevan «precio» (1.402 impresiones, 14 clics), lo que indica demanda de precios: el servicio de redes con precio ya gana clics a pos 3-5. Mirar con `seo-estrategia` si cada servicio necesita su bloque de precio.
6. Hipótesis a probar, no cambios: «pauta digital», «mercadeo», «mkt» e «imagen corporativa» tienen impresiones en Colombia y ningún título los usa. «Pauta» y «mkt» también los busca Ecuador (85 y 284 impresiones), así que no distinguen a Colombia; «mercadeo» pesa en Panamá («mercadeo digital panama» 125 impr.).

## Cómo volver a sacar los datos

Los JSON del scratchpad se borran solos. Para repetir el estudio:

1. Herramienta: Composio, `GOOGLE_SEARCH_CONSOLE_SEARCH_ANALYTICS_QUERY`, cuenta `seo`, `site_url` = `https://agenciasincemarketing.com/`, `search_type` = `web`, `data_state` = `final`.
2. Ventana: `start_date` 2026-09-06 y `end_date` 2026-12-05.
3. Filtro de país: `dimension_filter_groups` = `[{"filters":[{"dimension":"country","operator":"equals","expression":"col"}]}]` (`ven`, `pan` y `ecu` para los otros países).
4. Tablas por consulta (secciones 1, 2, 3 y 8): `dimensions` = `["query"]`, `row_limit` 25000. Resultado esperado: 2.835 filas, 168 clics, 75.446 impresiones. No sumar filas de consulta × página para obtener impresiones por consulta.
5. Cifras por URL (secciones 5 y 6): `dimensions` = `["page"]` (66 filas, 168 clics, 83.448 impresiones) y, para la consulta que lleva cada URL, `["query","page"]` (4.004 filas).
6. Totales: sin dimensiones, con el filtro de país: 494 clics y 94.698 impresiones. Por dispositivo, `["device"]`; por mes, `["date"]`.
7. Marca excluida: las consultas exactas `since`, `since marketing`, `since empresa`, `since web`, `since colombia`, `since plataforma`, `since.` y `since?` (8 consultas, 10 clics, 799 impresiones). Las 2.827 restantes son las del resumen por grupo.
8. Ubersuggest (si hay cupo): `keyword_overview` con `locId` 2170 e idioma `es`, una consulta a la vez.

