# SERP comercial de Colombia: agenciasincemarketing.com (2026-12-09)

Modo SERP de `seo-investigador`. Orden: `~/dev/claude-personal/planes/2026-12-09-since-remodelacion-tema-compartido-keywords-de-mexico-y-21st.md`, casilla 3. Consultas de la sección 8 de `2026-12-08-keywords-colombia.md`.

## Fuente, fechas y límites de lo medido

- Herramienta: Ubersuggest `serp_analysis`, `locId` 2170, `language` es, top 10 orgánico más bloques (AI Overview, local pack, People also ask). Es la última recogida guardada por la herramienta, no el SERP de hoy. La fecha de cada recogida va en la tabla (`updated_at`).
- Medidas: 14 de las 15 consultas de la sección 8, más «servicios de marketing digital» y «cuanto cuesta una pagina web en colombia» (las dos de «segunda lectura») y «agencia de identidad corporativa» (recogida hoy). Total con SERP legible: 17.
- Sin medir: «agencia de posicionamiento web» y «agencia de pauta digital en cali» (la herramienta devuelve vacío tras el intento de recogida; ver «Sin medir»). «agencia seo bogota» tiene una recogida del 2026-09-24 contaminada (turismo y vídeos de Bogotá en los puestos orgánicos): se usa solo su local pack.
- «DA» es la autoridad de dominio que da Ubersuggest. «Tráfico est.» es la estimación de la herramienta para esa URL, no clics reales. Dos columnas que la herramienta no da: volumen por consulta (se toma de la sección 2 del estudio del 8-dic) y la presencia de AI Overview en la UI de Google (aquí solo se sabe que Ubersuggest lo reporta como bloque).
- Since solo se busca por `agenciasincemarketing.com`. Aparece en 1 de las 17 consultas.

## Hallazgos que cambian la arquitectura o el contenido

1. **Dos tercios de los SERP comerciales por servicio tienen local pack en las primeras posiciones** (11 de 17 con bloque `local_pack`). Para consultas con ciudad (Bogotá, Cali) y para «agencia seo», «agencia de redes sociales», «agencia de publicidad» y «diseño de paginas web», los 3 primeros lugares son fichas de Google de negocios con dirección. Since tiene una sola ficha, la de Bogotá (ficha: 5,0 con 2 reseñas el 2026-10-07). Sin ficha en Cali, Medellín u otra ciudad, las páginas `/marketing-digital-cali/` y similares solo compiten por el bloque orgánico.
2. **Las consultas de agencia genérica las ganan páginas de inicio de agencias, no páginas de servicio ni listicles.** En «agencia de marketing digital» los puestos 2 a 10 son 5 home de agencias, 1 Instagram y 1 listicle. La home de Since debe cumplir el patrón: «agencia de marketing digital» + ciudad en title/H1, local pack asociado y prueba de reseñas.
3. **El listicle propio de una agencia es una táctica de la competencia en 4 SERP.** AMD (`agenciadigitalamd.com/marketing-digital/agencias-de-marketing-digital-en-cali/`), `branch.com.co`, `happymundo.com`, `tuatara.co`, `agenciamarketingdigital360.com`, `togrowagencia.com` y `agenciadigitalenusa.com` posicionan «las N mejores agencias». Since tiene `/blog/mejor-agencia-publicidad-colombia/` (233 impr., pos 43 en «agencia de publicidad»): no lo supera en autoridad (DA 44 de Branch) ni en formato; no hay motivo para duplicar el formato en más URL.
4. **«manejo de redes sociales» es la única donde Since aparece (pos 9) y el SERP es informativo y de agencia a la vez.** Delante: Kerawa (DA 7, tráfico est. 99), curso de HubSpot Academy (DA 93), AMD. Con DA 6 Since compite con páginas de DA 7 a 26: se puede subir por contenido, no por enlaces.
5. **Precios en SERP: «manejo de redes sociales precios colombia» lo ocupan 3 páginas, ninguna de una agencia grande** (`way2net.com` DA 34, `fanpagekarma.com` DA 55, `audiovisualmedia.es` DA 10, esta última de España). Since está en posición 3 en GSC con 46 impresiones (sección 8): consulta ganable y confirma que una página con planes y tarifas visibles es el formato que Google premia aquí. Los precios de redes están `[confirmar]` en la ficha.
6. **«diseño de paginas web» (volumen 1.900) no es una consulta de agencia.** Posiciones 2 a 18: Wix, Canva, Figma, Wikipedia, HubSpot, Pinterest y 4 agencias. Una agencia sube, pero la consulta de intención comercial real es «diseño web colombia» (SERP con agencias en 9 de 10 puestos, `sortlist.com` y 1 listicle).
7. **«cuanto cuesta una pagina web en colombia» tiene 10 resultados de agencias pequeñas (DA 4 a 18) con precios publicados.** Es el SERP más accesible de los medidos: la autoridad más alta es DA 18. Since publica los precios de juli.com.co.

## 1. Tabla por consulta

Posiciones según la numeración de la herramienta (incluye bloques no orgánicos). `LP` = local pack, `AIO` = AI Overview, `PAA` = People also ask.

| # | Consulta (vol. / SD) | Recogida | Bloques | Top orgánico y local (dominio · tipo · DA) | Since |
|---|---|---|---|---|---|
| 1 | agencia de marketing digital (1.300 / 37) | 2026-09-03 | AIO, LP, PAA | agenciadigitalamd.com home agencia, DA 26 (tráfico est. 381) · instagram.com perfil AMD, DA 94 · designplus.co, knowbi.com, smdigital.com.co LP · marketerosagencia.com `/co/` agencia, DA 31 · tuatara.co listicle «Las 10 mejores agencias de marketing digital en Colombia», DA 24 · smdigital.com.co home DA 33 · kommo.com directorio de socios DA 52 · agenciamarketingdigital360.com listicle «Top 9», DA 14 · madagencia.com, cangrejodigital.com, agenciamarketingdigital.com.co (AMD Medellín, DA 56) | No aparece hasta la posición 16. GSC: pos 24 (home) |
| 2 | agencia de publicidad (720 / 15) | 2026-11-08 | AIO, LP, imágenes, People also search | branch.com.co listicle «Top 10 de agencias de publicidad en Bogotá», DA 44 (tráfico est. 235) · clickcreativobta.com y lappublicitaria.com LP · theorangelab.co agencia B2B DA 14 · xtresmedia.com página de ciudad «Agencia de publicidad Bogotá» DA 19 · happymundo.com listicle «Top 5», DA 18 · sortlist.com DA 48 · co.kompass.com directorio DA 67 · effiecolombia.com ranking · instagram wodi.co | No aparece hasta la posición 18. GSC: pos 21 (`/publicidad-digital-bogota/` 15) |
| 3 | agencia de marketing digital bogota (210 / 13) | 2026-09-21 | LP, PAA | designplus.co, seoimpacto.com, atraetusmejoresclientes.com LP · tigerbid.co `/marketing-digital-bogota/` DA 12 (tráfico est. 73) · instagram AMD · marketerosagencia.com · sepapublicidad.com · agenciadigitalamd.com · sortlist.com directorio DA 48 · designplus.co · albeiroochoa.com · facebook AMD · simbolointeractivo.com | No aparece hasta la posición 15. GSC: pos 35 |
| 4 | manejo de redes sociales (210 / 12) | 2026-11-21 | AIO, imágenes, PAA, vídeo | kerawacreativa.com `/gestion-de-redes-sociales/` agencia, DA 7 (tráfico est. 99) · academy.hubspot.com curso, DA 93 · agenciadigitalamd.com `/manejo-de-redes-sociales/` DA 26 · beedigital.es blog España DA 47 · **agenciasincemarketing.com `/servicios/administracion-redes-sociales/` pos 9, DA 6** · ropofy.com blog · youtube curso · muselab.com.co «redes sociales económicas» · seranking.com · buzzmonitor.com | **Pos 9**, servicio de redes, DA 6 |
| 5 | agencia de redes sociales (90 / 21) | 2026-09-26 | LP, PAA | 3 LP: «Marketing redes sociales Cali», «Interacción Colombia», thementedigital.com.co · marketerosagencia.com `/co/agencia-redes-sociales/` DA 31 (tráfico est. 26) · sortlist.com social-media Bogotá DA 48 · instagram wodi.co · laboratorioweb.com.co · marketing4ecommerce.co listicle DA 36 · pixelpro.com.co community manager Bogotá · digitalwebpanama.com listicle · kerawacreativa.com · agenciadigitalamd.com · smdigital.com.co | No aparece hasta la posición 15. GSC: pos 30 |
| 6 | agencia seo (590 / 23) | 2026-11-12 | LP, PAA (solo 5 resultados) | agenciaroco.com, designsandit.com, agenciaseocolombia.com.co LP · ia.university `/agencia-seo/` DA 26 (tráfico est. 335) · agenciaseobogota.co DA 11 (102) | SERP corto: no aparece |
| 7 | agencia seo bogota (1.000 / 23) | 2026-09-24 | LP | agenciaroco.com, seoimpacto.com, agenciaseobogota.co (LP). Resto de la recogida: turismo de Bogotá, no válido | No aparece en el LP |
| 8 | agencia de posicionamiento web | sin recogida | | | [dato] |
| 9 | diseño de paginas web (1.900 / 22) | 2026-09-26 | AIO, LP, imágenes, PAA | es.wix.com DA 59 (568) · fabiotriana.com, creainnovavision.com, paginas-web.com.co (AMD) LP · pacoweb.com.co DA 15 (105) · canva.com DA 93 · imaginacolombia.com · wikipedia · figma · pinterest · design.com · hubspot blog | No aparece hasta la posición 18. GSC: pos 83 |
| 10 | diseño web colombia (170 / 11) | 2026-11-02 | People also search | orbitlabco.com DA 6 · creasotol.com DA 20 · cangrejodigital.com `/diseno-web/` DA 13 · cocosolution.com listicle «Mejores agencias de diseño web en Colombia 2026», DA 31 · designsandit.com guía WordPress · pacoweb.com.co `/diseno-de-paginas-web-en-bogota/` · endupla.com Medellín · sortlist.com · loscreativos.co · designincolombia.com (puestos 3 a 30; la herramienta no da los puestos 1, 2 ni 4 a 6) | No aparece hasta la posición 30. GSC: pos 50 |
| 11 | agencia de identidad corporativa | 2026-12-09 | AIO, PAA, imágenes | laboratorioweb.com.co `/branding/` «Agencia de branding e imagen corporativa: precios», DA 13 · sortlist.com imagen corporativa Colombia DA 48 · agenciadigitalamd.com `/diseno-imagen-corporativa-logo/` DA 26 | No aparece en los 5 resultados recogidos. GSC: pos 14 |
| 12 | agencia google ads (110 / 20) | 2026-09-26 | AIO, PAA | marketerosagencia.com `/co/agencia-google-ads/` DA 31 (58) · agenciadigitalamd.com `/publicidad-en-google/` DA 26 (21) · business.google.com DA 93 · togrowagencia.com listicle Medellín · agcseo.com Bogotá · laboratorioweb.com.co guía «cómo evaluarla» · mdmarketingdigital.com `/co/` DA 37 · nirvine.com blog · agenciagoogleads.com (Madrid) | No aparece hasta la posición 13. GSC: pos 12 con el post |
| 13 | agencia de pauta digital en cali | sin recogida | | | [dato] |
| 14 | agencia de marketing digital en cali (210 / 9) | 2026-09-21 | LP, PAA | marketingdigitalodin.com, market360.com.co, seoimpacto.com `/agencia-de-marketing-en-cali/` LP · agenciamarketingdigital360.com home DA 14 (115) · gmarketing.co DA 22 · sortlist.com Cali DA 48 · mystartco.com DA 18 («+200 empresas» en el título) · instagram coldi · agenciadigitalamd.com listicle propio Cali · cfagenciadigital.com · jecux.com · waze · youtube | No aparece hasta la posición 15. GSC: pos 26 |
| 15 | manejo de redes sociales precios colombia | 2026-12-09 | AIO, PAA | way2net.com `/planes-de-redes-sociales-y-precios/` DA 34 (tráfico est. 6) · fanpagekarma.com guía DA 55 · audiovisualmedia.es guía España DA 10 | No aparece entre los 5 resultados recogidos. GSC: pos 3 (46 impr.) |
| 16 | servicios de marketing digital | 2026-11-23 | AIO, PAA, imágenes | ecosystem.hubspot.com directorio de socios Colombia DA 93 (96) · agenciadigitalenusa.com «Top 5 mejores agencias Bogotá», DA 8 · pymdigital.co blog «¿por qué contratar una agencia?», DA 37 | No aparece. GSC: pos 40 |
| 17 | cuanto cuesta una pagina web en colombia | 2026-10-07 | AIO, PAA | estudiowebcolombia.com Barranquilla, DA 18 (68) · paginaswebenmedellin.com.co «precios reales 2026», DA 7 · ingaamira.com DA 4 · valnet.com.co DA 5 «2026» · tiolne.com · makeonsolutions.com · ingenima.com mantenimiento · viiktech.com «2026» · bastiansoft.com cotizador · naxorweb.com Bogotá «Guía 2026» | No aparece. GSC: `/blog/cuanto-cuesta-una-pagina-web-...` 176 impr., pos 28 (sección 8) |

## 2. Qué debe tener la URL de Since para superar a los primeros

Se cruzan solo las secciones que el SERP muestra, no un modelo genérico. Todo dato propio es `[dato]` hasta que salga de `_plans/ficha.md`.

| Consulta | URL de Since | Lo que ganan los primeros | Qué agregar o decidir |
|---|---|---|---|
| agencia de marketing digital | `/` | Título con ciudad (Bogotá en AMD y Marketeros), local pack, reseñas visibles | Title y H1 con «agencia de marketing digital en Bogotá» si la ficha de Google es de Bogotá; reseñas de Google de la ficha (5,0, 2 reseñas el 2026-10-07: cifra baja, se pide subir reseñas a `cli-pedidos`); precios visibles; casos con nombre de la ficha (Holographic Ecuador es de Ecuador: no va en Colombia sin decidir). FAQ. No competir con el listicle |
| agencia de publicidad | `/publicidad-digital-bogota/` | Listicle de DA 44 en el 2; página de ciudad «Agencia de publicidad Bogotá» en el 7 (DA 19) | La URL ya compite por pos 15 en GSC. Mantener keyword «agencia de publicidad» + Bogotá en title/H1; sumar servicios, casos y FAQ. El listicle de Branch no se supera con una página de agencia: el objetivo realista es el puesto de página de ciudad como la de xtresmedia (pos 7 en la recogida) |
| agencia de marketing digital bogota | `/` y `/publicidad-digital-bogota/` | LP de Design Plus y Seoimpacto; página `/marketing-digital-bogota/` de DA 12 en el 4 | Decidir qué URL responde (hoy dos compiten: home pos 30, Bogotá pos 54). La ventaja de tigerbid (DA 12) muestra que una URL de ciudad con DA bajo entra en el top 5: no hace falta autoridad, hace falta una URL única con la consulta exacta en title, H1 y primer párrafo |
| manejo de redes sociales | `/servicios/administracion-redes-sociales/` | Kerawa (DA 7): título «Gestión de redes sociales Medellín \| Manejo de redes» | Ya está en 9. Subir a 4: precios y planes visibles en la página, casos, FAQ de qué incluye cada plan. Planes nuevos `[dato]` (Since cambia el plan más pequeño). Quitar la mezcla con la home en «agencia de redes sociales» |
| agencia de redes sociales | mismo servicio | Marketeros tiene URL propia `/co/agencia-redes-sociales/` (DA 31) | Una sola URL para «agencia de redes sociales» y «manejo»: el SERP de «agencia de redes» solo tiene 1 resultado de agencia con URL de servicio en el top 4 y Marketeros lo hace con una URL separada. Probar el H1 «Agencia de redes sociales» en la misma URL |
| agencia seo | `/servicios/posicionamiento-web-seo/` | 3 LP; `ia.university/agencia-seo/` (DA 26, tráfico est. 335) y `agenciaseobogota.co` (DA 11) | La URL ya está en pos 13 en GSC. Precios de juli.com.co (SEO B2B desde $3.000.000 COP/mes), casos con cifras (`[dato]`: los de Haskell y la Dra. Landazábal faltan), FAQ y keyword «Bogotá» en title (las dos URL del top orgánico la llevan) |
| agencia seo bogota | misma | LP; recogida inservible | Sin SERP útil. Repetir la recogida cuando haya cupo (ver «Sin medir») |
| diseño de paginas web | `/servicios/creacion-paginas-web/` | Wix, Canva y Figma ocupan 4 de 10; el SERP es mixto | Pos 83 en GSC. No competir por la genérica. Subir con la comercial «diseño web colombia» y «cuánto cuesta una página web» (ver filas siguientes) |
| diseño web colombia | misma | Agencias de DA 6 a 20 en el 3 y el 7: la autoridad no es el filtro. Listicle `cocosolution.com` y Sortlist | H1 con «diseño web en Colombia», precios de juli.com.co (corporativa desde $3.000.000 COP, pago único), casos de páginas, FAQ. Hay espacio para entrar en top 10 |
| agencia de identidad corporativa | `/servicios/branding/` | `laboratorioweb.com.co/branding/` DA 13, título con «precios» | GSC pos 14. Añadir precios al branding (hoy `[confirmar]`), casos y FAQ. El SERP recogido es de solo 5 resultados |
| agencia google ads | servicio de ads (hoy sin keyword) y post | `marketerosagencia.com/co/agencia-google-ads/` (URL de servicio, DA 31) en pos 2; AMD URL de servicio en el 3 | **Decisión de arquitectura:** el top 3 son 2 URL de servicio. Since posiciona un post, no el servicio. `/servicios/campanas-ads-y-embudos-de-venta/` debe llevar «agencia google ads» en title/H1; el post enlaza al servicio |
| agencia de marketing digital en cali | `/marketing-digital-cali/` | LP de 3 agencias de Cali; AMD Cali (DA 14) en el primer orgánico; Sortlist y un listicle de AMD | No hay ficha de Google en Cali: el bloque queda fuera de alcance. Competir por la posición orgánica 4 a 8 con URL única, `redirect_from` limpio y sin la URL vieja `/publicidad-digital-cali/` compartiendo impresiones (1.265). `mystartco.com` (DA 18) usa «+200 empresas» en el title: solo si Since tiene la cifra `[dato]` |
| manejo de redes sociales precios colombia | servicio de redes | way2net (DA 34): página dedicada de planes y precios | Pos 3 en GSC con 46 impresiones: el SERP solo tiene 3 resultados recogidos. Una sección o página de planes con precios (`[dato]` hasta confirmar) con la consulta en un H2 |
| servicios de marketing digital | `/servicios/` | HubSpot directorio (DA 93) y listicles de agencias | GSC pos 40 con la home en la misma consulta. Poca probabilidad: SERP de directorio. Mantener `/servicios/` como índice y no invertir más |
| cuanto cuesta una pagina web en colombia | post de precios de web | 10 blogs de agencias con DA 4 a 18 y el año 2026 en 4 títulos | Es la más ganable. Publicar el rango de precios de juli.com.co con «desde», por tipo (corporativa, con blog, bilingüe, Shopify) y el año en el title. Respetar que los precios son los de juli.com.co |

## 3. Competidores recurrentes de Colombia (17 SERP leídos)

| Dominio | Tipo | Apariciones | DA (Ubersuggest) | Consultas |
|---|---|---|---|---|
| agenciadigitalamd.com y 3 dominios con título «AMD» (`agenciamarketingdigital360.com`, `agenciamarketingdigital.com.co`, `paginas-web.com.co`) | agencia con sitio por ciudad o servicio, más listicle propio | 9 de 17 en el dominio principal; 4 dominios si se cuentan los «AMD» | 14 a 58 | 1, 3, 4, 5, 9, 11, 12, 14 |
| marketerosagencia.com | agencia, URL por servicio (`/co/...`) | 4 | 31 | 1, 3, 5, 12 |
| sortlist.com | directorio | 5 | 48 | 2, 3, 5, 10, 14, 11 |
| smdigital.com.co | agencia | 3 | 33 | 1, 5 |
| seoimpacto.com | agencia (LP) | 3 | sin dato | 3, 7, 14 |
| laboratorioweb.com.co | agencia (guías y servicio) | 4 | 13 | 5, 11, 12, 4 |
| designplus.co | agencia (LP) | 2 | 35 | 1, 3 |
| kerawacreativa.com | agencia | 2 | 7 | 4, 5 |
| togrowagencia.com | listicle de agencia | 1 (más Ecuador) | 24 | 12 |
| instagram.com | perfil (AMD, wodi, coldi) | 5 | 94 | 1, 3, 5, 14, 2 |
| ecosystem.hubspot.com, academy.hubspot.com, blog.hubspot.es | directorio y contenido | 3 | 67 a 93 | 16, 4, 9 |

El nombre «AMD» se repite en 4 dominios con títulos del tipo «AMD Agencia». La propiedad común no se pudo verificar con esta herramienta: se deja como [dato].

## Sin medir

- 2 consultas sin SERP: «agencia de posicionamiento web» y «agencia de pauta digital en cali». La herramienta contestó `Global` sin datos después de pedir la recogida con `refresh`; 6 consultas de Ecuador quedaron igual (ver informe de Ecuador). `user_limits` muestra 8 de 50 créditos mensuales usados y 49 de 100 informes del día; una de las 12 recogidas pedidas costó créditos y la herramienta rechazó el último refresh (permiso denegado por el clasificador del entorno). No se reintentó.
- Las recogidas guardadas tienen entre 1 y 3 meses (2026-09-03 a 2026-11-23). Una recogida actual con `refresh` de «agencia de marketing digital» (la más importante) no se hizo.
- Volumen y SD: no medidos aquí; se toman del estudio del 8-dic. «agencia de posicionamiento web» y «agencia de pauta digital en cali» seguían sin volumen.
- Tipo de página por URL: se infiere del dominio, del título y de la URL (agencia, directorio, listicle, blog). No se abrió ninguna página competidora. Formato (secciones, precios, FAQ) de los competidores: no medido, se infiere del título.
- AI Overview y People also ask: la herramienta los reporta como bloque; no da su contenido ni las fuentes que citan.
- Dominios y DA de Ubersuggest: orientación, no autoridad de Google.

## Mejoras propuestas

- Repetir las recogidas de 2 y 6 consultas cuando se reinicie el cupo (el 1 del mes) y volver a «agencia de marketing digital» con `refresh`.
- Cuando `seo-estrategia` decida el mapa de URL: asignar «agencia google ads» al servicio de ads, no al post.
