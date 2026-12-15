# Gaps TF-IDF con SERP refrescadas — Since Colombia (2026-12-02)

> Estado: ejecutado (2026-12-02). El veredicto del 10-dic está en el estado.

Repite el análisis del 28-nov (`2026-11-28-caida-core-update-y-gaps-tfidf.md`) con las SERP de Google del 2-dic, sacadas del Chrome de Camilo (`gl=co`, `hl=es`, `pws=0`) en vez de Ubersuggest: 0 créditos gastados. Cierra la tarjeta «Refrescar las SERP y repetir el TF-IDF antes de editar».

## Qué cambia frente al 28-nov

- Las 14 consultas (8 de Colombia, 6 de Ecuador) tienen SERP de hoy. «plan de marketing digital», «manejo de redes sociales» y «agencia de branding» ya tienen datos; antes venían vacías o con menos de 5 páginas.
- Ninguna página de Since Colombia aparece en el top 10 de su consulta.
- Se leyeron las páginas del top con `curl`; las que no se pudieron leer (directorios como Sortlist, páginas con JavaScript o bloqueadas) se descartan y la última columna dice cuántas entraron.
- El patrón del 28-nov se mantiene: las páginas comerciales de Since son más largas que el top y repiten más la ciudad o el país.

## Tabla de gaps

Palabras y encabezados H2-H3: Since / mediana del top. Sobreuso: peso TF-IDF (por mil) en Since / media del top.

| Consulta → página | Palabras | H2-H3 | Mayor sobreuso | Subtemas del top que faltan | Top leído |
|---|---|---|---|---|---|
| agencia de marketing digital → `/` | 1.246 / 1.239 | 38 / 20 | «ads» 29,3 / 3,1 | visibilidad (4 de 4), usuarios (4 de 4), mejorar (4 de 4), inicio (4 de 4) | 4 de 7 |
| agencia de publicidad → `/` | 1.246 / 663 | 38 / 18 | «cop» 29,7 / 0,0 | objetivos (5 de 5), marcas (5 de 5), comunicacion (5 de 5), usuario (4 de 5) | 5 de 6 |
| agencia de marketing digital bogota → `/publicidad-digital-bogota/` | 715 / 827 | 24 / 18 | «bogota» 53,9 / 9,5 | visibilidad (5 de 5), trafico (5 de 5), tiempo (5 de 5), servicio (5 de 5) | 5 de 7 |
| agencia seo → `/servicios/posicionamiento-web-seo/` | 1.109 / 1.110 | 30 / 31 | «clientes» 19,5 / 4,6 | visibilidad (8 de 8), servicio (8 de 8), enlaces (8 de 8), cuanto (8 de 8) | 8 de 9 |
| diseño de paginas web → `/servicios/creacion-paginas-web/` | 1.214 / 945 | 32 / 22 | «colombia» 25,5 / 0,6 | usuario (4 de 4), usar (4 de 4), proceso (4 de 4), plantillas (4 de 4) | 4 de 7 |
| que es b2b → `/blog/que-es-b2b-significado-ejemplos-colombia/` | 1.016 / 2.071 | 25 / 16 | «ads» 46,7 / 0,0 | ventas (6 de 6), todas (6 de 6), tiempo (6 de 6), relaciones (6 de 6) | 6 de 6 |
| b2c → `/blog/que-es-b2c-significado-ejemplos-colombia/` | 897 / 955 | 25 / 8 | «colombia» 64,7 / 0,0 | vender (5 de 5), transaccion (5 de 5), refiere (5 de 5), modelos (5 de 5) | 5 de 6 |
| agencia de branding → `/servicios/branding/` | 997 / 525 | 29 / 4 | «brandbook» 55,2 / 0,0 | visuales (3 de 3), objetivos (3 de 3), narrativa (3 de 3), grafico (3 de 3) | 3 de 7 |

## Lectura

- **Bogotá repite la ciudad ~5,7 veces más que el top** («bogota» 53,9 / 9,5): sigue siendo el sobreuso más claro y coincide con el hallazgo del 28-nov.
- **Branding:** ya hay datos (3 páginas leídas). Since tiene 997 palabras y 29 encabezados H2-H3 frente a 525 y 4 del top: el cambio es recortar y ordenar, no añadir texto. «brandbook» pesa 55,2 contra 0 en el top.
- **«Qué es B2B» y B2C:** el top habla de ventas, relaciones comerciales y comercio electrónico; los posts de Since cargan «ads», «colombia» y «marketing». El desajuste de intención del 28-nov se confirma.
- **Servicio SEO** está a la par del top en palabras y encabezados (1.109 / 1.110 y 30 / 31); lo que falta es «visibilidad» y «enlaces» (8 de 8), igual que en el 28-nov.
- **Home:** más larga que el top en «agencia de publicidad» (1.246 / 663); en «agencia de marketing digital» está a la par.

## Cómo leerla y sus límites

- El script `since_tfidf.py` se reescribió porque el del 28-nov quedó en el scratchpad de la sesión. Los pesos **no son comparables** con los de la tabla del 28-nov; sí lo es la lectura (qué sobra y qué falta).
- Sin stopwords y sin acentos; se compara el texto de `main` o `article`. Los términos que faltan son los que aparecen en al menos el 60 % de las páginas leídas del top y menos de 2 veces en la página de Since. Los muy genéricos («tiempo», «solo») se pueden ignorar.
- Con 3 a 5 páginas leídas el resultado es orientativo, sobre todo en branding.
- La SERP del Chrome es la de la ubicación de Camilo con el país fijado por `gl`; puede diferir de la de Ubersuggest.
- Sin cambios en el sitio. La regla del 28-nov sigue: un tipo de cambio por página y no se tocan páginas existentes hasta el veredicto.

Archivos de trabajo (fuera de git): `Juli/since/tmp/serp-2026-12-02/` (`serps.json`, `since_tfidf.py`, `resultado.json`, `paginas/`).
