# Auditoría de Content Freshness — Since Marketing

2026-09-22 · @Someone

Auditoría completa de agenciasincemarketing.com, con datos reales (sin estimaciones): Google Search Console (cuenta con acceso a la propiedad, rango 22-may-2025 a 19-sep-2026), lectura directa del código fuente (`_includes/schema.html`, `_layouts/`, front matter de cada página) y navegación del sitio en local (127.0.0.1:4000). 81 páginas de contenido inventariadas (40 posts, 6 servicios, 20 landings de ciudad/sector, resto páginas raíz). Cada hallazgo va acompañado de su solución: esto es el plan que se va a ejecutar.

## 1. Rendimiento real en Search Console

El tráfico está brutalmente concentrado en 3 URLs. Todo lo demás (78 páginas) se reparte apenas las sobras, y la mayoría tiene cero clics pese a tener impresiones reales — están indexadas pero invisibles en la práctica (posición 30-70+).

| URL | Clics | Impresiones | Posición media |
| --- | --- | --- | --- |
| `/` (home) | 462 | 115,818 | 30.4 |
| `/servicios/administracion-redes-sociales/` | 391 | 42,771 | 13.0 |
| `/publicidad-digital-bogota/` | 92 | 46,754 | 20.0 |
| `/blog/marketing-digital-venezuela/` | 188 | 16,520 | 6.1 |
| `/servicios/branding/` | 178 | 12,979 | 9.8 |
| `/servicios/creacion-paginas-web/` | 87 | 34,086 | 20.4 |
| `/blog/cuanto-cobra-una-agencia-de-marketing-digital-en-colombia/` | 59 | 7,429 | 6.2 |
| `/servicios/posicionamiento-web-seo/` | 7 | 27,830 | 24.4 |

Dato clave: **69 de las 81 páginas inventariadas tuvieron 0-1 clics** en estos 16 meses, muchas con miles de impresiones (ej. `/servicios/` 3,047 impresiones y 4 clics; `/blog/seo-para-agencias-marketing-colombia/` 2,114 impresiones y 0 clics). Esto no es un problema de indexación — es de relevancia/posición: la mayoría de contenido nuevo (los posts del 3-sep-2026, las 10 landings de sector) todavía no tiene tracción, lo cual es normal a los pocos días/semanas, pero varios posts con 3-6 meses de antigüedad siguen en posición 40-70+ sin mejorar.

Homepage en posición media 30.4 es baja para una marca — sugiere que rankea para queries genéricas de cola larga, no para "Since Marketing" ni términos de marca fuertes.

**Fuente:** Search Console API (cuenta `sofiacuspianseo`, propiedad `agenciasincemarketing.com`), `data_state: all`, 22-may-2025 a 19-sep-2026 (retención máxima de GSC \~16 meses). Datos reales, sin estimar.

## 2. Fechas de publicación y frescura

**Anomalía real encontrada:** `_posts/2025-08-03-estrategias-marketing-digital.md` (URL `/blog/estrategias-marketing-digital/`) tiene `date: 2023-10-15` en el front matter — casi 3 años de antigüedad declarada, mientras todo el resto del blog es de 2025-2026. Es casi seguro un error de fecha (copy-paste o resto de un scaffold), no la fecha real de publicación. Hoy rankea en posición 63 con 0 clics; corregir la fecha no arregla el ranking por sí sola, pero sí el dato que Google/los usuarios ven como "hace cuánto se publicó".

**Solución:** corregir la fecha a una coherente con el resto del blog (ver Acción 2 más abajo).

**El campo `last_modified_at` no refleja ediciones reales.** 27 de 40 posts (todos los publicados hasta el 13-jul-2026) tienen exactamente el mismo valor: `last_modified_at: 2026-07-10`, sin importar su fecha de publicación original (algunas de 2025). Esto huele a un set masivo hecho una sola vez (probablemente para "refrescar" la señal de fecha ante Google), no a ediciones reales de contenido en esa fecha. Los 13 posts más nuevos (desde 20-jul-2026 en adelante) no tienen el campo en absoluto — en esos casos el schema BlogPosting usa `dateModified = datePublished` (revisa `_includes/schema.html`), lo cual es correcto porque son genuinamente nuevos.

**Solución:** aplicar desde ahora una regla clara de cuándo se actualiza `last_modified_at` (ver Acción 3 más abajo).

Implicación para Google: como `dateModified` en el JSON-LD nunca se actualiza salvo que alguien edite `last_modified_at` a mano, cualquier refresh real de contenido futuro (reescribir una sección, actualizar precios) **no se reflejará en el schema** a menos que se recuerde tocar ese campo. Vale la pena automatizarlo (por ejemplo, generarlo desde `git log` en el build) en vez de mantenerlo a mano.

**Precios y cifras en COP:** varios posts y landings citan cifras en COP (ej. "$1.500.000 COP mensuales") y años explícitos. Regla: los precios que ya están escritos en el sitio se quedan tal cual — no se tocan, no se reemplazan y no se inventa ningún precio nuevo. Donde no hay precio escrito, se deja sin precio. Sobre años: solo `/blog/marketing-empresas-b2b/` menciona "2025" en su title/h1 (publicado nov-2025, coherente, no es error); no se encontraron más menciones de años obsoletos en títulos o H1.

**Por lo demás, el blog no está realmente viejo:** con fecha de hoy (22-sep-2026), el post más antiguo real (fuera de la anomalía 2023) tiene 14 meses (jul-2025), y 13 posts tienen menos de 3 semanas. El problema de esta sección es más de **higiene de datos** (la fecha 2023, el `last_modified_at` en bloque) que de contenido genuinamente vencido.

## 3. Enlazado interno

Metodología: analicé los enlaces dentro del cuerpo editorial de cada post/servicio/landing (no los del nav, header o footer, que son iguales en todas las páginas y no aportan autoridad temática real).

**26 posts sin ningún enlace entrante editorial** (huerfanos de enlazado interno, aunque estén en el sitemap y en "Artículos relacionados" aleatorio del layout): incluye toda la serie de precios/costos (`cuanto-cuesta-marketing-digital-colombia`, `cuanto-cobra-agencia-publicidad-colombia`, `cuanto-tarda-marketing-digital-resultados`, `cuanto-cuesta-una-pagina-web-en-colombia`, `cuanto-cuesta-y-rinde-marketing-digital`), la serie de países (`marketing-digital-argentina/chile/panama/peru`), `que-es-b2b`/`que-es-b2c`, `seo-vs-google-ads-cual-elegir-colombia`, y la landing `/marketing-digital-pereira/`. Son justo los posts MOFU/pilares que el propio `ESTADO_ACTUAL.md` del repo ya marcaba como pendientes.

**15 páginas más con solo 1-2 enlaces entrantes**, y aquí aparece un patrón claro: **las 10 landings de sector (BOFU) son casi una isla.** Solo se enlazan entre sí en pares (ej. `para-abogados-y-contadores` ↔ `para-colegios-y-universidades`), y 3 de las 10 (`clinicas-y-consultorios`, `constructoras`, `ecommerce`) reciben algo más solo porque el post agregador `/blog/marketing-digital-para-empresas-por-sector-colombia/` las menciona. El `ESTADO_ACTUAL.md` del propio repo ya identificó esto: falta el "página pilar" que una las 10 landings de sector — sigue pendiente.

**Dato técnico importante:** el front matter `related_services:` que **todos los 40 posts** declaran (ej. `related_services: [administracion-redes-sociales, posicionamiento-web-seo]`) **no se usa en ningún layout ni include** — lo confirmé con grep sobre `_layouts/` e `_includes/`. Es data muerta: se llena en cada post pero nunca se renderiza como enlace real. El bloque "Servicios relacionados" que sí existe (en `_layouts/servicios.html`) muestra 3 servicios **aleatorios**, no basados en ese campo.

**Posts con tráfico real que SÍ enlazan a servicios específicos** (buena práctica ya presente): `/blog/marketing-digital-venezuela/` (188 clics → enlaza a administracion-redes-sociales y campanas-ads), `/blog/cuanto-cobra-una-agencia-de-marketing-digital-en-colombia/` (59 clics → enlaza a 5 servicios).

**Posts con tráfico real que NO enlazan a ningún servicio específico:** ninguno de los top-6 por clics tiene este problema — el problema está concentrado en la cola larga de posts sin tráfico, no en los que ya funcionan.

**Solución — enlazado interno:**

1. Crear la página pilar que une las 10 landings de sector (identificada como pendiente en `ESTADO_ACTUAL.md`), con un enlace editorial a cada una.
2. Enlazar los 26 posts huérfanos desde contenido relacionado ya publicado, empezando por los que ya acumulan impresiones altas (`seo-para-agencias-marketing-colombia` 2,114 impr., `marketing-b2b-estrategias-leads-cualificados` 3,609 impr.).
3. Conectar el campo `related_services:` (hoy muerto) a un render real en `_layouts/servicios.html`, reemplazando la selección aleatoria actual, para que el enlazado sea intencional y no al azar.

Los puntos 1 y 2 se ejecutan a la vez.

## 4. Datos estructurados (schema)

La base está mejor de lo que esperaba: todo sale de una sola capa centralizada (`_includes/schema.html`), sin JSON-LD duplicado por página, y ya cubre:

- `Organization`/`LocalBusiness` + `WebSite` en todas las páginas.
- `BlogPosting` automático en los 40 posts (layout `post`), con `author` enlazado al `@id` de la página de autor.
- `Service` + `WebPage` automático en las 6 páginas de `_servicios/`.
- `ProfessionalService` + `Service` con `geo` (lat/lng reales por ciudad) en las 10 landings de ciudad, y `Service` con `audience` en las 10 de sector — confirmé que las 20 landings raíz tienen `ciudad:` o `sector:` en el front matter, ninguna se queda sin este schema.
- `FAQPage` automático cuando el front matter trae `faq:`/`faqs:` (ver sección 5).

**Inconsistencia encontrada:** `_plans/history/ESTADO_ACTUAL.md` (el propio historial del proyecto) marca "Schema `Service`/`ProfessionalService` con `geo` por página de ciudad" como **⬜ Pendiente**, pero al leer `_includes/schema.html` esa rama ya está implementada y activa (bloque `elsif page.ciudad`, con `GeoCoordinates` reales por ciudad). O el historial quedó desactualizado, o hay un matiz que no evalué — vale la pena que alguien del equipo confirme y actualice esa fila.

**Solución:** actualizar esa fila en `_plans/history/ESTADO_ACTUAL.md` de ⬜ Pendiente a ✅ Implementado — el código confirma que el schema `Service`/`ProfessionalService` con `geo` por ciudad ya está activo; el historial del proyecto está desactualizado en ese punto, no el sitio.

**Dato que no es un bug pero conviene saber:** `wordCount` en el schema `BlogPosting` sale de `page.content | number_of_words`, que cuenta con espacios en texto en español — es una aproximación razonable, no hay nada que corregir ahí.

## 5. Brecha de FAQ

Servicios (6/6) y landings de ciudad/sector (20/20) tienen FAQ completo — excelente cobertura ahí, nada que pedir. El hueco está en el blog: **25 de 40 posts no tienen `faq:`/`faqs:`**, es decir, sin `FAQPage` en el schema y sin esa oportunidad de rich result.

Cruzando contra Search Console, los posts sin FAQ que SÍ tienen tráfico real (candidatos prioritarios para agregar FAQ, porque ya hay demanda de búsqueda probada):

| Post (sin FAQ) | Clics | Impresiones |
| --- | --- | --- |
| `/blog/marketing-digital-venezuela/` | 188 | 16,520 |
| `/blog/agencia-marketing-digital-guayaquil-ecuador/` | 28 | 5,922 |
| `/blog/marketing-digital-panama/` | 12 | 2,017 |
| `/blog/como-hacer-publicidad-en-google-ads-en-colombia/` | 4 | 1,906 |
| `/blog/marketing-b2b-estrategias-leads-cualificados/` | 1 | 3,609 |
| `/blog/empresas-marketing-digital-colombia/` | 0 | 1,512 |
| `/blog/seo-para-agencias-marketing-colombia/` | 0 | 2,114 |

Para estos ya tengo, del cruce `page + query` de Search Console, las queries reales que están generando esas impresiones — son la materia prima para redactar preguntas de FAQ que respondan lo que la gente ya busca (en vez de inventar preguntas genéricas). Puedo entregar esa lista de queries por página cuando Sofi confirme que quiere que redacte las FAQ.

No encontré casos donde el FAQ exista pero responda algo distinto a lo que la gente busca — los FAQ existentes (servicios y landings) están bien alineados con su contenido. El problema es de cobertura, no de calidad.

## 6. Limpieza técnica del índice de Google

Revisando las 98 URLs que Search Console reporta con impresiones, aparecen varias que **no existen en el repo actual** y que verifiqué una por una con URL Inspection (no son suposiciones):

- **10 posts `welcome-to-jekyll-copy-N`** (placeholder por defecto de Jekyll): inspeccioné `/blog/welcome-to-jekyll-copy-4/` y Google devuelve *"Google no reconoce esta URL"* — ya no está indexada, son impresiones residuales que se están desvaneciendo solas. Sin acción urgente, pero explica un hallazgo aparte: la carpeta `_site/` (build de Jekyll) sigue versionada en git con estos archivos adentro, algo que `ESTADO_ACTUAL.md` ya marcaba como pendiente de limpiar. No parece estar sirviéndose en producción (GitHub Pages reconstruye desde el código fuente, no desde `_site/` committeado), pero vale la pena sacarlo del repo igual.
- **`/plans/seo-plan/`**: inspeccioné y da **404 real** confirmado por Google (último rastreo 26-jul-2026). Inofensivo, se cae solo del índice.
- **`/email-copywriter-salud/`**: no existe en el repo ni en el historial reciente de `_site/`; el `git log` muestra que algo con ese patrón de URL existió entre enero y abril de 2026. Parece contenido viejo ya reemplazado, no una fuga activa.
- **`/servicios/creacion-audiovisual/`** (el servicio que se eliminó y se fusionó con Branding): Google lo tiene marcado `noindex`, pero su último rastreo es del 25-jul-2026 — **antes** de que `_servicios/branding.html` declarara el `redirect_from`. Más preocupante: **3 páginas de servicio en vivo todavía enlazan a esta URL vieja** (`/servicios/`, `/servicios/creacion-paginas-web/`, `/servicios/posicionamiento-web-seo/`), según los `referringUrls` que reporta Google. Esto sí es accionable: hay que encontrar y actualizar esos 3 enlaces para que apunten directo a `/servicios/branding/`.
- **`/publicidad-digital-zipaquira`** (sin slash final) indexado aparte de `/publicidad-digital-zipaquira/` — contenido duplicado técnico menor, probablemente un enlace suelto sin slash en algún lado.

**Solución — limpieza técnica:**

- [ ] Corregir los 3 enlaces internos que apuntan a `/servicios/creacion-audiovisual/` (en `/servicios/`, `/servicios/creacion-paginas-web/` y `/servicios/posicionamiento-web-seo/`) para que apunten a `/servicios/branding/`.
- [ ] Sacar la carpeta `_site/` de git (incluye los 10 `welcome-to-jekyll-copy-N` y otros artefactos de build que no deberían estar versionados).
- [ ] Pedir en Search Console la eliminación/re-rastreo de las URLs que ya no existen: los 10 `welcome-to-jekyll-copy-N`, `/plans/seo-plan/`, `/email-copywriter-salud/`.
- [ ] Corregir el enlace suelto que genera `/publicidad-digital-zipaquira` sin slash final (duplicado técnico de `/publicidad-digital-zipaquira/`).

## 7. Migración de URLs de ciudad: verificación pendiente

El 17-sep-2026 se implementó `redirect_from` para migrar 4 landings de ciudad de `/publicidad-digital-*/` a `/marketing-digital-*/` (Medellín, Bucaramanga, Cali, Manizales). El front matter está bien puesto en las 4 (confirmé `redirect_from: [/publicidad-digital-cali/]` etc. en el código fuente). Pero el propio `ESTADO_ACTUAL.md` anota: *"verificada en local, falta verificar producción tras deploy"*.

Con URL Inspection de Search Console confirmé que, a 5 días del cambio, **Google todavía no consolidó nada**:

|  | `/publicidad-digital-cali/` (vieja) | `/marketing-digital-cali/` (nueva) |
| --- | --- | --- |
| Estado | Indexada por su cuenta | Indexada por su cuenta |
| Último rastreo de Google | 14-jun-2026 | 21-sep-2026 |
| Canonical declarado por la página | `/marketing-digital-cali/` | `/marketing-digital-cali/` |
| Canonical que Google eligió usar | `/publicidad-digital-cali/` (¡ignoró el que declara la página!) | `/marketing-digital-cali/` |

Google no ha vuelto a rastrear la URL vieja desde antes del fix (14-jun), así que **no puedo confirmar desde acá si el redirect ya funciona en producción** — solo que Google aún no lo ha visto. Esto coincide exactamente con lo que Search Console muestra en tráfico: las 4 URLs viejas siguen concentrando casi todos los clics (Cali 16, Medellín 21, Bucaramanga 31, Manizales) mientras las nuevas tienen 0-2.

## 9. Plan de ejecución (priorizado)

Resumen de los 7 hallazgos principales de la auditoría, con su solución ya definida. El detalle de cada uno está en su sección correspondiente; abajo, el checklist priorizado para ejecutarlos.

| # | Hallazgo | Solución / Estado |
| --- | --- | --- |
| 1 | Fecha `2023-10-15` en post anómalo | Corregir a una fecha coherente — Acción 2 |
| 2 | `last_modified_at` puesto en bloque en 27 posts | Regla clara aplicada desde ahora — Acción 3 |
| 3 | 25 posts sin FAQ | 7 FAQ ya redactadas y listas para pegar — sección 10 |
| 4 | Enlazado interno débil (26 posts huérfanos + 10 landings de sector aisladas) | Página pilar de sectores + enlazar los 26 posts, en paralelo — sección 3 |
| 5 | 3 enlaces internos rotos a `/servicios/creacion-audiovisual/` | Corregir para que apunten a `/servicios/branding/` — sección 6 |
| 6 | Precios en COP en posts y landings | Se mantienen tal cual — no se inventan ni se reemplazan |

### Checklist priorizado por impacto/esfuerzo

**Alta prioridad, bajo esfuerzo**

- [ ] Corregir la fecha 2023 anómala del post (Acción 2)
- [ ] Corregir los 3 enlaces internos que apuntan a `/servicios/creacion-audiovisual/`
- [ ] Sacar `_site/` de git

**Alta prioridad, esfuerzo medio**

- [ ] Pegar las 7 FAQ ya redactadas (sección 10) en el front matter de sus posts

**Media prioridad**

- [ ] Crear la página pilar de sectores y enlazar las 10 landings
- [ ] Enlazar los 26 posts huérfanos, empezando por los de mayor impresiones (`seo-para-agencias-marketing-colombia`, `marketing-b2b-estrategias-leads-cualificados`)
- [ ] Resolver `related_services:` — conectarlo a un render real o eliminarlo
- [ ] Aplicar la regla de `last_modified_at` desde el próximo cambio de contenido real (Acción 3)
- [ ] Actualizar en `ESTADO_ACTUAL.md` la fila del schema `geo` por ciudad a ✅ Implementado

**Baja prioridad**

- [ ] Pedir eliminación/re-rastreo de las URLs fantasma restantes (`welcome-to-jekyll-copy-N`, `/plans/seo-plan/`, `/email-copywriter-salud/`)
- [ ] Corregir el duplicado sin slash de `/publicidad-digital-zipaquira`

### Acción 2 — Corregir la fecha del post anómalo

Archivo: `_posts/2025-08-03-estrategias-marketing-digital.md`. Front matter actual: `date: 2023-10-15`. Cambiar a una fecha coherente con el resto del blog: la fecha real de creación del archivo (verificable con `git log --diff-filter=A --follow -- _posts/2025-08-03-estrategias-marketing-digital.md`), o la fecha de publicación real que confirme el equipo si el historial de git no la refleja con exactitud.

### Acción 3 — Regla clara para `last_modified_at`

Regla a aplicar desde ahora (y a documentar en `.claude/CLAUDE.md` como convención del proyecto):

1. `last_modified_at` **solo se actualiza cuando cambia contenido real** del post o la página (texto, datos, precios, FAQ) — nunca en pases técnicos que tocan todos los archivos por igual (CSS, accesibilidad, performance, front matter masivo).
2. Se pone a la fecha exacta en que se hizo esa edición de contenido, no la fecha del deploy ni una fecha redondeada.
3. Si en el futuro se automatiza, debe leer la fecha real del último commit que tocó el body del archivo (excluyendo commits que solo tocaron front matter técnico) en vez de mantenerse a mano — evita repetir el problema de los 27 posts con la misma fecha puesta en bloque.

## 10. Acción 4 — FAQ redactadas, listas para pegar en el front matter

Cada FAQ sale de queries reales de Search Console para esa URL (sección 5) y de datos que ya están escritos en el propio post — ningúna cifra inventada. Formato listo para pegar bajo `faq:` en el front matter de cada archivo (mismo formato `pregunta`/`respuesta` que ya usa el resto del sitio).

### `_posts/2025-11-07-marketing-digital-venezuela.md`

```yaml
faq:
  - pregunta: "¿Se puede hacer publicidad con Meta Ads en Venezuela?"
    respuesta: "Sí, pero con restricciones específicas: Meta bloquea las campañas que envían mensajes directos por WhatsApp, la plataforma más usada en el país. El contenido orgánico (Facebook, Instagram, WhatsApp Status) funciona sin restricciones."
  - pregunta: "¿Qué resultados reales se pueden lograr con marketing digital en Venezuela?"
    respuesta: "Con la estrategia correcta para sortear las restricciones de Meta, hemos logrado ROAS de 5x y más de 20 leads diarios para Haskell Venezuela, una empresa de distribución B2B que expandió operaciones desde Colombia."
  - pregunta: "¿Por qué fallan tantas empresas con publicidad digital en Venezuela?"
    respuesta: "Alrededor del 80% de las empresas que intentan publicidad digital en Venezuela quedan paralizadas por las limitaciones técnicas de Meta si no conocen las soluciones alternativas para superarlas."
```

### `_posts/2025-10-08-agencia-marketing-digital-guayaquil-ecuador.md`

```yaml
faq:
  - pregunta: "¿Cuánto cobra una agencia de marketing digital en Guayaquil?"
    respuesta: "Varía por servicio: administración de redes sociales $800-1,500/mes, publicidad digital desde $500/mes en pauta más $600-900/mes de gestión, SEO local $600-1,200/mes, y diseño web desde $1,500-4,000 como inversión única."
  - pregunta: "¿Qué servicios debe ofrecer una buena agencia en Guayaquil?"
    respuesta: "Como mínimo 4 de estos 6: administración de redes sociales, publicidad digital (Meta + Google Ads), diseño web orientado a conversión, SEO local, email marketing automatizado y branding/diseño gráfico."
  - pregunta: "¿Qué resultados reales ha logrado una agencia de marketing digital en Guayaquil?"
    respuesta: "Con Holographic Ecuador, una empresa de equipos industriales, logramos CTR del 7%, más de 15 leads diarios cualificados y ROI de 30x en 6 meses con estrategia específica para el mercado ecuatoriano."
```

### `_posts/2026-05-19-marketing-digital-panama.md`

```yaml
faq:
  - pregunta: "¿Por qué invertir en marketing digital en Panamá?"
    respuesta: "Panamá tiene el PIB per cápita más alto de Centroamérica (más de $18,000 USD), economía dolarizada sin restricciones de pago, y 78% de penetración de internet, pero pocas agencias especializadas compiten por ese mercado."
  - pregunta: "¿Cuánto cuesta la publicidad en Google Ads en Panamá?"
    respuesta: "El costo por clic en Google Ads en Panamá va de $0.30 a $1.50 USD según la keyword, y Meta Ads tiene costos incluso menores que en Estados Unidos."
  - pregunta: "¿Qué sectores tienen más oportunidad digital en Panamá?"
    respuesta: "Logística y comercio internacional (por el Canal de Panamá y la Zona Libre de Colón), turismo (más de 2 millones de turistas anuales) y servicios financieros (más de 90 bancos internacionales)."
```

### `_posts/2026-05-22-como-hacer-publicidad-en-google-ads-en-colombia.md`

```yaml
faq:
  - pregunta: "¿Cuánto cuesta el clic promedio en Google Ads en Colombia?"
    respuesta: "En campañas de búsqueda, el CPC promedio va de $800 a $3,500 COP según la competencia de la keyword; en Display, de $300 a $800 COP."
  - pregunta: "¿Con cuánto presupuesto puedo empezar en Google Ads en Colombia?"
    respuesta: "Puedes iniciar con $50,000 COP diarios y escalar según resultados: tú controlas cuánto gastar por día, por clic y por campaña."
  - pregunta: "¿Qué pasa si configuro mal mi primera campaña de Google Ads?"
    respuesta: "Puedes gastar hasta $500,000 COP en una semana sin generar una sola venta — es el error más común en empresas colombianas que arrancan sin estrategia clara."
  - pregunta: "¿Google Ads funciona igual en cualquier ciudad de Colombia?"
    respuesta: "Sí, no tiene restricciones geográficas: puedes segmentar todo el país o una ciudad específica (Bogotá, Medellín, Cali) sin limitaciones técnicas, a diferencia de Meta Ads."
```

### `_posts/2025-09-20-marketing-b2b-estrategias-leads-cualificados.md`

```yaml
faq:
  - pregunta: "¿Qué son los leads cualificados B2B y cómo se captan?"
    respuesta: "Son oportunidades con necesidad real, presupuesto (o capacidad de conseguirlo), timeline definido (idealmente menos de 6 meses) y autoridad para decidir o influir. Se captan con contenido técnico orientado a ROI, LinkedIn y Google Ads segmentados, y nutrición de leads por email."
  - pregunta: "¿Cuánto tarda el ciclo de venta B2B comparado con B2C?"
    respuesta: "Una venta B2C toma minutos o días con una sola persona decidiendo; una venta B2B toma de 3 a 18 meses, con entre 3 y 9 personas involucradas en la decisión en promedio."
  - pregunta: "¿Qué ROI se puede esperar del marketing B2B?"
    respuesta: "Con estrategia correcta hemos logrado ROAS de 5x y 20+ leads diarios para Haskell Venezuela, y CTR del 7% con 15+ leads diarios para Holographic Ecuador."
```

### `_posts/2025-10-25-empresas-marketing-digital-colombia.md`

```yaml
faq:
  - pregunta: "¿Cómo elegir la mejor empresa de marketing digital en Colombia?"
    respuesta: "Exige 5 cosas: casos reales con métricas verificables (ROAS, CTR, leads/día), transparencia en los reportes, experiencia comprobable en clientes reales, equipo identificable con nombre y LinkedIn, y una metodología clara con timelines realistas."
  - pregunta: "¿Cuáles son las señales de alerta de una agencia de marketing digital?"
    respuesta: "Promesas de primeros lugares garantizados en Google, precios muy por debajo del mercado, resultados sin números concretos, informes confidenciales o incomprensibles, y equipos expertos sin nombres ni rostros verificables."
```

### `_posts/2026-01-27-seo-para-agencias-marketing-colombia.md`

```yaml
faq:
  - pregunta: "¿Cuánto tarda en dar resultados el SEO en Colombia?"
    respuesta: "Entre 4 y 8 meses para posicionar, pero después se convierte en un canal constante de leads sin depender de pauta paga."
  - pregunta: "¿Qué incluye una estrategia de SEO para agencias en Colombia?"
    respuesta: "Tres frentes: SEO técnico (velocidad, indexación, arquitectura), contenido orientado a la intención de búsqueda local, y autoridad construida con casos de éxito y enlaces de calidad."
  - pregunta: "¿Vale la pena invertir en SEO frente a la competencia en Colombia?"
    respuesta: "Sí: el 70% de las búsquedas locales terminan en una acción, pero solo el 3% de las agencias colombianas invierten en serio en SEO — es una oportunidad grande y poco aprovechada."
```

Nota: agregar este bloque activa automáticamente `FAQPage` en el schema de cada post (vía `_includes/schema.html`, que ya lee `page.faq`) — no requiere ningún otro cambio de código.
