# Consultas reales de Search Console: 3 URL de Colombia (lectura previa a editar)

- **Fecha de la lectura:** 2026-12-10. Modo: lector, medición. No se editó ninguna página.
- **Fuente:** Search Console (API vía Composio), propiedad `https://agenciasincemarketing.com/`, búsqueda web. Cuenta: conector Composio `google_search_console_omit-pelves` (alias `sofiacuspianseo-gnherramientas-v2`). La ficha dice cuenta «seo»; ningún alias se llama así. Hay dos cuentas con alias `sofiacuspianseo-gnherramientas…` que lista la misma propiedad. Usé la predeterminada y no cruzé con la otra.
- **Filtros:** `country = col`; página con `equals` y URL completa con barra final. Sin filtro de dispositivo.
- **Periodo actual:** 2026-11-10 a 2026-12-07 (28 días, 4 semanas completas; termina 3 días antes del 10-dic).
- **Periodo anterior:** 2026-10-13 a 2026-11-09 (28 días, mismos días de la semana).
- **CTR:** el conector lo da en fracción; aquí va ya en %.
- **Limpieza:** consultas de marca («since») sumadas aparte: 42 impr. y 0 clics en `/publicidad-digital-bogota/` (actual), 10 impr. y 0 clics (anterior), 1 impr. en `/servicios/creacion-paginas-web/` (ambos periodos), 0 en el blog. Consultas basura: no quité ninguna; la suma de las filas de consulta coincide con el total por página en las seis series (no hay consultas anonimizadas fuera de la tabla).

## Advertencia de ventana: periodo actual contaminado

El core update del 10-nov-2026 (13 días, hasta el 23-nov aprox.; boletín `novedades/google.md`) cae dentro del periodo actual. El periodo anterior termina el día antes de que empiece. Toda diferencia entre periodos puede venir del update: se anota «contaminada» y no se diagnostica ninguna caída con ella. El boletín (2-dic) también habla de un core de diciembre preanunciado sin fecha; no comprobé hoy en el Search Status Dashboard si ya empezó. Antes de concluir nada con datos posteriores al 7-dic, conviene verlo.

## Registro de cambios

`_plans/registro-cambios-seo.md` no existe en `since-web` (comprobado con `ls` el 2026-12-10). Por tanto no hay filas `[experimento]` ni ninguna otra sobre estas tres URL. Quien las edite debe pasar la página y el cambio a `seo-analitica` para abrir el registro.

## Resumen por URL

| URL | Clics act. | Clics ant. | Impr. act. | Impr. ant. | Pos. act. | Pos. ant. | CTR act. |
|---|---|---|---|---|---|---|---|
| `/servicios/creacion-paginas-web/` | 1 | 1 | 4.144 | 3.308 | 56,0 | 48,0 | 0,02 % |
| `/publicidad-digital-bogota/` | 9 | 26 | 4.639 | 3.895 | 40,9 | 35,0 | 0,19 % |
| `/blog/como-elegir-agencia-marketing-digital-colombia/` | 0 | 0 | 40 | 61 | 37,5 | 48,5 | 0 % |

Lectura honesta: las tres URL están muy lejos del top 10. Lo que hoy trae clics es mínimo (11 clics entre las tres en 28 días) y concentrado en `/publicidad-digital-bogota/`. Los datos de posición son promedios con muchas consultas de poquísimas impresiones: orientan, no prueban.

## 1. `/servicios/creacion-paginas-web/` (archivo `since-web/_servicios/creacion-paginas-web.html`)

Clics: 1 en cada periodo, de una consulta con 1 o 2 impresiones. No hay consulta con clics que proteger de forma real. Lo que importa aquí es la demanda sin clics.

Top 15 del periodo actual (por clics, luego impresiones):

| Consulta | Clics | Impr. | Pos. | Dónde aparece hoy en la página | Estado |
|---|---|---|---|---|---|
| realizacion de paginas web | 1 | 2 | 6,0 | no aparece la frase ni «realización» | falta (1 impresión de volumen, ruido) |
| diseño de paginas web | 0 | 338 | 82,9 | front matter (2 campos) y H3 «Pruebas y lanzamiento…», H2 «Proceso de diseño de páginas web profesional en 6 fases» | débil |
| agencia de diseño web | 0 | 256 | 45,9 | H2 «Agencia de diseño web: qué nos diferencia» + front matter | cubierta |
| diseño web colombia | 0 | 242 | 56,4 | sin la frase; H3 «Creación de páginas web en toda Colombia» | débil |
| diseño de páginas web | 0 | 192 | 75,2 | igual que la de arriba (con tilde) | débil |
| agencia de diseño de paginas web | 0 | 178 | 43,2 | solo front matter (2 campos); sin H2/H3 | débil |
| empresa de diseño web | 0 | 156 | 52,0 | no aparece | falta |
| diseño paginas web | 0 | 147 | 70,1 | no aparece | falta |
| agencia de páginas web | 0 | 134 | 44,1 | no aparece | falta |
| empresas de paginas web | 0 | 124 | 48,4 | no aparece | falta |
| agencia de paginas web | 0 | 119 | 42,2 | no aparece | falta |
| empresa de paginas web | 0 | 107 | 45,7 | H2 «¿Buscas una empresa de páginas web que te traiga clientes?» | cubierta |
| diseño de paginas web profesionales | 0 | 103 | 66,1 | no aparece | falta |
| servicio de diseño web | 0 | 96 | 45,4 | no aparece | falta |
| diseño web profesional | 0 | 91 | 66,2 | no aparece | falta |

Periodo anterior (contexto): 1 clic en «diseño web precios» (1 impr., pos. 6; la frase no aparece en la página, y «precios» no está en ningún sitio del texto). Mayores demandas del periodo anterior: «diseño de paginas web» 428 impr., «diseño web colombia» 287, «desarrollo de paginas web» 254 (aparece en el H2 «Desarrollo de páginas web con una metodología…»), «cuanto cuesta una pagina web en colombia» 85 impr. pos. 29,7 (no aparece; la página no tiene «precios», solo «desde $3M» en el FAQ).

Para el redactor: la página no tiene consulta que proteger por clics. Conservar los H2 que hoy casan con demanda real («Agencia de diseño web…», «Desarrollo de páginas web…», «empresa de páginas web…») y no quitar «diseño de páginas web» del title ni del H1.

## 2. `/publicidad-digital-bogota/` (archivo `since-web/publicidad-digital-bogota.html`)

Es la única de las tres con clics reales. Página protegida: sus clics vienen de «agencia(s) de publicidad», no de «marketing digital».

Top 15 del periodo actual:

| Consulta | Clics | Impr. | Pos. | Dónde aparece hoy en la página | Estado |
|---|---|---|---|---|---|
| agencias de publicidad | 5 | 97 | 2,7 | H2 «Qué nos separa de otras agencias de publicidad en Bogotá» (línea 122) | cubierta, proteger |
| agencia de publicidad | 2 | 568 | 14,4 | H2 «Servicios de nuestra agencia de publicidad en Bogotá» (línea 77), title, description, pregunta de FAQ | cubierta, proteger |
| agencia publicidad | 1 | 41 | 3,9 | no aparece la frase exacta; la cubren las dos de arriba | cubierta por variante |
| empresas de publicidad | 1 | 34 | 26,3 | no aparece; ni «empresa(s) de publicidad» | falta |
| agencia de marketing | 0 | 277 | 80,5 | H2 línea 25, H3 línea 69, alt de imagen | cubierta |
| agencia de marketing digital bogota | 0 | 210 | 47,6 | no aparece sin «en»; sí «agencia de marketing digital en Bogotá» (H2 línea 25) | cubierta por variante |
| agencia de publicidad digital | 0 | 138 | 50,3 | no aparece | falta |
| agencia de marketing digital | 0 | 124 | 65,6 | H2 línea 25 | cubierta |
| advertising agency | 0 | 95 | 10,5 | no aparece (inglés) | otra intención; no añadir |
| agencia digital bogota | 0 | 91 | 60,6 | no aparece | falta |
| agencia de marketing digital en bogota | 0 | 82 | 46,8 | H2 línea 25 | cubierta |
| agencia de publicidad y marketing digital | 0 | 78 | 11,6 | title y description (2 campos del front matter) | cubierta, proteger |
| empresas de marketing | 0 | 76 | 59,2 | no aparece | falta |
| agencia de marketing digital en bogotá | 0 | 75 | 43,7 | H2 línea 25 | cubierta |
| agencia mkt | 0 | 75 | 83,5 | no aparece | ruido; no añadir |

Consultas con clics del periodo anterior (26 clics en total, por eso la caída de 26 a 9 clics): agencias de publicidad 8 (120 impr., pos. 2,5), agencia de publicidad 6 (476, pos. 13,5), agencia publicidad 2, agencias de publicidad y marketing 2 (4 impr., pos. 1,5), agencia de marketing 1 (214, pos. 60), empresa de publicidad 1, agencia de publicidad y marketing 1, agencias publicitarias 1, empresa de marketing y publicidad 1, empresa de publicidad y marketing 1, empresas de publicidad en colombia 1, mejores agencias de publicidad 1. Ninguna de las variantes «empresa(s) de publicidad», «agencias publicitarias» ni «mejores agencias de publicidad» está hoy en el texto: ahí hay clics históricos sin sección propia.

Para el redactor: no tocar la forma «agencias de publicidad» / «agencia de publicidad» de los H2 de las líneas 77 y 122, ni «agencia de publicidad y marketing digital» del title y la description. La caída de clics (26 a 9) cruza la ventana del core update del 10-nov: no se atribuye a ningún cambio de texto sin el registro (no existe).

## 3. `/blog/como-elegir-agencia-marketing-digital-colombia/` (archivo `since-web/_posts/2026-09-03-como-elegir-agencia-marketing-digital-colombia.md`)

Sin clics en ninguno de los dos periodos. Muy poca demanda: 40 impresiones (actual) y 61 (anterior) en 28 días, 18 consultas distintas en cada una. Ninguna consulta que proteger por clics.

Top 15 del periodo actual (todas con 0 clics, ordenadas por impresiones):

| Consulta | Clics | Impr. | Pos. | Dónde aparece hoy en la página | Estado |
|---|---|---|---|---|---|
| como elegir una agencia de marketing digital | 0 | 6 | 28,5 | H2 «Cómo elegir una agencia de marketing digital: qué revisar» + title/h1 | cubierta |
| contratar agencia de marketing digital | 0 | 4 | 85,5 | no aparece | falta |
| marketing digital agencia | 0 | 4 | 82,8 | no aparece | falta |
| ¿cómo elegir una agencia de marketing digital confiable para mejorar la presencia online de mi negocio? my location is colombia. | 0 | 4 | 5,0 | no aparece (consulta con aspecto de pregunta de asistente de IA) | pista, no keyword |
| marketing agencias | 0 | 3 | 50,0 | no aparece | falta |
| recomendaciones de agencias de marketing digital | 0 | 3 | 34,0 | no aparece | falta |
| ¿cómo puedo comparar los servicios de give me service frente a otras agencias de marketing en cali? | 0 | 3 | 18,7 | no aparece | consulta basura (plantilla de prompt) |
| contratar una agencia de marketing digital | 0 | 2 | 73,5 | H2 «Señales de alerta al contratar una agencia de marketing digital» | cubierta |
| ¿qué aspectos considerar para seleccionar una agencia de marketing digital especializada en redes sociales? my location is colombia. | 0 | 2 | 1,5 | no aparece | pista, no keyword |
| contratar agencia de marketing | 0 | 1 | 21,0 | no aparece | falta |
| contratar una agencia | 0 | 1 | 47,0 | no aparece | ruido |
| mejores agencias de performance marketing para conseguir clientes potenciales en colombia | 0 | 1 | 8,0 | no aparece | pista |
| necesito contratar una agencia de marketing digital en cali que garantice retorno de inversión, ¿cuáles recomiendan? | 0 | 1 | 64,0 | no aparece | pista |
| ¿cómo elegir una agencia de marketing digital confiable para mi empresa? my location is colombia. | 0 | 1 | 1,0 | no aparece | pista |
| ¿cómo elegir una agencia de marketing digital confiable? my location is colombia. | 0 | 1 | 7,0 | no aparece | pista |

Periodo anterior: «agencia de marketing» 16 impr. (pos. 62), «marketing digital agencia» 8, «agencias de marketing» 5, «¿cómo elegir una agencia de marketing digital confiable?» 4 (pos. 11,5), «¿cómo seleccionar una agencia de marketing digital confiable?» 4 (pos. 9,5), «¿cómo comparar agencias de marketing digital para optimización seo en colombia?» 3 (pos. 2,0).

Observación: varias consultas con «my location is colombia.» y «give me service» son textos de prompts de IA que aparecen como consultas de Google. Con 1 a 4 impresiones y 0 clics no pesan; no se usan como keyword. Las preguntas tipo «cómo elegir… confiable» sí coinciden en intención con el H1 y podrían ser un H2/FAQ, a decisión del redactor.

## Verificado y sin verificar

- **Verificado:** cifras por URL y por consulta (API de Search Console, 6 llamadas de consultas y 2 de totales por página para Colombia); suma de filas = total por página en las seis series de Colombia; los H2/H3 y frases salen del archivo fuente en el repo (comparación sin tildes ni mayúsculas, línea y encabezado más cercano), no del HTML renderizado. No hay `_plans/registro-cambios-seo.md`.
- **Sin verificar:** ubicación de las frases en el HTML publicado (el repo puede diferir del sitio en vivo; el último commit leído en la ficha es del 2026-12-04); que la cuenta usada sea «la seo» de la ficha (ver arriba); si el core de diciembre ya empezó; Bing y GA4 (no pedidos en este encargo; no hay cifras de Bing ni de clics de contacto, por lo que ninguna cifra aquí es resultado de negocio).
