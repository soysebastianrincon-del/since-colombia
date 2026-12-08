# Diseño de Magnetic Podcasting aplicado a Since: técnicas, paleta y densidad

> Autor: `web-ui` (lector de los sitios, escritor de este informe y de la muestra). Fecha: 2026-12-08. Orden: `~/dev/claude-personal/planes/2026-12-08-since-rediseno-estudio-de-diseno-de-magnetic-podcasting-y-pa.md`, casilla 1.
> Fuentes medidas: `~/dev/sitios/podcast-agency/_includes/css/*.css` y `index.html`, el sitio en vivo https://magneticpodcasting.co (home, `/services/podcast-editing/`, `/pricing/`, `/case-studies/`) con `getComputedStyle` en Chromium de Playwright a 1440 y 390 px, y el sitio actual de Colombia en https://agenciasincemarketing.com.
> `_plans/design/Magnetic Home.dc.html` es la maqueta de origen; no se usó porque el sitio publicado y el CSS son la fuente que manda.
> Capturas y muestra en `~/dev/sitios/since-web/_plans/material/capturas-diseno/`.

## Resumen para decidir

1. Magnetic no es un diseño vacío ni oscuro: es un papel cálido (`#FBF8F2`), una sola tinta oscura azulada (`#0E2233`) y un acento. Nunca usa blanco ni negro puros. Eso ya es lo que pide el dueño de Since (blanco roto, negro roto).
2. Lo que se ve «lleno» no es falta de aire: es que cada pantalla trae contenido (logos bajo el hero, barra de cifras, tarjetas con foto) y que las franjas cambian de superficie cada 600 a 900 px.
3. Since hoy deja 192 px entre secciones en escritorio (96 arriba y 96 abajo de cada `.wrapper`) y 112 px en 390. Magnetic deja 104 px. Recortar esa suma casi a la mitad llena la página sin tocar la jerarquía.
4. El logo de Since es amarillo y blanco para fondo oscuro, y la decisión es menú blanco: el logo solo se ve sobre una placa negra. Hay que pedir a Since la versión de logo para fondo claro (ver «Pendiente»).
5. Hay un conflicto entre lo que gustó y lo que Julián rechaza: Magnetic usa píldora antes del titular y tarjetas de colores degradados con naranja. Nada de eso se traslada. Se toma el ritmo, las superficies, la barra de cifras y la tipografía de dos pesos.

---

## a) Estudio de Magnetic: qué es, dónde está, valores y traducción

### Ritmo de superficies de la home (1440 px, medido)

| Orden | Sección (clase) | Superficie | Alto 1440 | Alto 390 | Padding superior |
|---|---|---|---|---|---|
| 1 | Barra fija `.site-header` | `rgba(251,248,242,.82)` + blur 10 px, borde inferior 1 px `#E7DFCF` | 80 | 74 | 16 px de `.nav` |
| 2 | Hero `.hero` | papel `#FBF8F2` + halo azul 16 % | 693 | 1215 | 104 (abajo 72) |
| 3 | Logos `.logo-strip` | papel | 172 | 288 | 24 (abajo 64) |
| 4 | Cifras `.stats-bar` | papel, con tarjeta blanca de 4 columnas | 185 | 517 | 8 |
| 5 | Quién `.who-serve` | papel | 350 | 477 | 104 |
| 6 | Servicios `.services` | papel, tarjetas blancas con foto y una azul profunda | 1463 | 2633 | 72 |
| 7 | Etapas `.engine` | franja beige `#F1EADC` con 4 tarjetas de color | 791 | 1643 | 104 dentro de la franja, 104 de margen superior |
| 8 | Cómo funciona `.how` | papel, 4 pasos con fondos tintados | 576 | 1341 | 104 |
| 9 | Complementos `.addons` | papel | 457 | 969 | 104 |
| 10 | Resultados `.results` | papel, 4 tarjetas de color con cifra | 449 | 1038 | 104 |
| 11 | Testimonios `.testimonials` | papel, 2 tarjetas blancas | 779 | 1735 | 104 |
| 12 | Logos de entrevistas | papel | 220 | 355 | 72 |
| 13 | Por qué `.why` | franja azul profunda `#034577` (única banda oscura intermedia) | 593 | 1186 | 104 dentro, 104 de margen |
| 14 | Precios `.pricing` | papel, 3 tarjetas (una azul profunda) | 824 | 1888 | 104 |
| 15 | No es para ti `.not-fit` | papel, caja beige `#F1EADC` | 412 | 716 | 104 |
| 16 | CTA final `.final-cta` | papel con caja degradada ámbar a naranja | 614 | 704 | 104 y 104 |
| 17 | Pie `.site-footer` | tinta `#0E2233` | 408 | 950 | 64 interno |

Página completa: 9464 px en escritorio y 18230 px en 390 (21,6 pantallas de 844 px). Since hoy: 18977 px y 23665 px (28 pantallas).

Dato clave: Magnetic aplica solo `padding-top` a cada sección (104 px). No hay `padding-bottom` salvo en el CTA final. Entre dos secciones hay 104 px en escritorio y también en 390: no reduce el aire en móvil, y por eso su móvil es largo. Since suma 96 + 96 = 192.

### Las técnicas, una por una

#### T1. Papel cálido y una sola tinta oscura, sin blanco ni negro puros

- **Qué es:** fondo de página crema, texto en azul casi negro, tarjetas en blanco puro como único «blanco» para que levanten. Es la regla que pide el dueño de Since.
- **Dónde:** `_includes/css/critical.css`, `:root` y `body`; `universal.css` líneas 28 a 40.
- **Valores:** `--paper #FBF8F2`, `--paper-2 #F1EADC`, `--ink #0E2233`, `--muted #54677A`, `--line #E7DFCF`. Texto `--ink` sobre `--paper`: 15,29:1. `--muted` sobre `--paper`: 5,51:1.
- **Por qué funciona:** el crema baja la fatiga de la página y hace que las tarjetas blancas «floten» sin sombra dura. La tinta no es negra: da calidez y sigue pasando AA con holgura.
- **Traducción a Since:** blanco roto `#F8F7F3` como página, negro roto `#14161A` como texto y pie, tarjetas en `#FDFCFA`. Sustituye al fondo `#0d1117` que Since usa hoy en toda la página. Ver tokens en la sección b.

#### T2. Franjas de superficie que cambian cada 600 a 900 px

- **Qué es:** la página nunca es un plano liso: papel, franja beige, papel, franja azul, papel, caja beige, caja degradada, pie oscuro. Hay 4 tipos de superficie, no 15.
- **Dónde:** `styles-home.css`: `.engine` (líneas 708 a 717), `.why` (1215 a 1237), `.not-fit__box` (1523), `.inline-cta__box` (1487), `.final-cta__box` (1588); pie en `footer.css`.
- **Valores:** `.engine` fondo `#F1EADC`, `margin-top: 104px`, padding interno `104px 32px`. `.why` fondo `#034577`, texto blanco, `margin-top: 104px`. `.inline-cta__box` fondo `#F1EADC`, radio 26 px, padding `36px 48px`. Cajas con radio 26 a 30 px.
- **Por qué funciona:** el ojo lee cada cambio de superficie como un capítulo nuevo y la página se ve compuesta aunque el contenido de cada franja sea simple. Cada franja ocupa una pantalla casi completa a 1440 × 900.
- **Traducción a Since:** tres superficies claras que alternan: blanco roto (`#F8F7F3`), plata extra clara (`#EFF0F2`) y plata clara (`#E7E9EC`), unidas con separadores plata o transiciones difuminadas de 56 px (ya mostradas en la muestra). El negro roto queda solo para el cierre. **No se copia la banda oscura intermedia** (la azul `.why`): mi regla de acabado prohíbe una banda negra en medio de una página clara, y el dueño pidió pie negro, no banda negra. El cierre oscuro continuo es el CTA final pegado al pie (muestra, sección 5).

#### T3. Prueba social pegada al hero: logos y barra de cifras

- **Qué es:** a 1440 × 900 el primer pliegue ya muestra el titular, el botón y la fila de logos de clientes. Debajo viene una tarjeta blanca con 4 cifras separadas por líneas de 1 px.
- **Dónde:** `.logo-strip` (líneas 296 a 361) y `.stats-bar` (365 a 417) de `styles-home.css`; marcado en `index.html` líneas 89 y 131.
- **Valores:**
  - Rótulo de logos: JetBrains Mono 11,5 px, mayúsculas, tracking 0,14 em, `--muted`.
  - Logos: altura fija 40 px, ancho automático, `gap: 18px 48px`, opacidad 0,9.
  - Tarjeta de cifras: fondo `#fff`, borde 1 px `#E7DFCF`, radio 24 px, padding `38px 20px`, sombra `0 18px 40px -28px rgba(14,34,51,.35)`, 4 columnas iguales (273,5 px a 1440), divisores `border-left: 1px solid #E7DFCF`.
  - Cifra: Bricolage Grotesque 800, `clamp(2rem, 4vw, 2.75rem)` (44 px a 1440, 32 px a 390), interlineado 1, color `#034577`. Etiqueta 13,5 px, peso 600, `--muted`.
- **Por qué funciona:** convierte lo que sería un hueco bajo el hero en 2 bloques de contenido y entrega confianza antes del primer scroll. Los logos con altura común y el número grande dan lectura en 2 segundos.
- **Traducción a Since:** logos de clientes en escala de grises (`filter: grayscale(1)`), unifican marcas de colores muy distintos con la paleta plata, y barra de cifras con los datos que Since ya publica (+100 empresas, ROAS 4x–30x, CTR +7%) marcados «por confirmar». En 390 la barra va en 2 × 2 (no en una columna de 509 px como en Magnetic): ahorra unos 300 px.

#### T4. Tarjetas grandes de radio 24 a 26 px con foto real arriba y sombra larga

- **Qué es:** tarjeta con imagen de 200 px de alto, cuerpo con título, frase, 3 viñetas y un enlace con flecha. Una de las cuatro va en azul profundo con detalles amarillos.
- **Dónde:** `.service-card` (líneas 518 a 705 de `styles-home.css`); `.services__grid` 2 columnas en la home de Magnetic, 3 en páginas de servicio.
- **Valores:** radio 26 px; borde 1 px `#E7DFCF`; fondo `#fff`; `overflow: hidden`; sombra `0 18px 40px -28px rgba(14,34,51,.35)`; cuerpo `padding: 30px`; título Bricolage 800, 23 px, interlineado 23,7 px, tracking -0,02 em; descripción 14,5 px; viñetas 13,5 px peso 600; enlace 14,5 px peso 700; `gap` de rejilla 28 px (escritorio) y 24 px (resto). La tarjeta destacada: fondo `#034577`, viñetas y enlace en `#FBB03B` (5,36:1 sobre ese azul).
- **Por qué funciona:** el radio generoso y la sombra casi sin offset (el `-28px` de spread negativo) da volumen sin ensuciar el papel. La tarjeta oscura marca prioridad sin color nuevo. La foto de una persona reconocible sostiene el titular.
- **Traducción a Since:** la tarjeta destacada pasa a negro roto `#1E2126` con checks y enlace amarillo (10,04:1); las demás, blanco carta sobre franja plata. En el visual de cada tarjeta se usa una placa negra con el astronauta recortado de `img/astronaut-N.avif` (plateado sobre negro, ya encaja con la paleta). No hay borde ni franja de color en las tarjetas y cada una abre con una frase distinta, como pide la regla de patrones de IA de Julián.

#### T5. Tipografía de dos pesos y una etiqueta mono

- **Qué es:** titulares de 800 de peso con una palabra clave en peso 500 oblicuo y color de acento (`.em`), cuerpo en una sans humanista de peso 500 a 600, y etiquetas pequeñas en mono mayúsculas.
- **Dónde:** `critical.css` `h1..h4` y `.em` (líneas 61 a 76); `.hero__title` (línea 73), `.section-header__title` (426).
- **Valores:** Bricolage Grotesque 800, tracking -0,02 em; Manrope 16 px con interlineado 1,6 y peso 500 a 700 según nivel; JetBrains Mono 11,5 px / 0,08 a 0,14 em para etiquetas. Variables autoalojadas (`font-display: swap`).
- **Escala medida:**

| Nivel | 1440 px | 390 px | Peso | Interlineado | Tracking |
|---|---|---|---|---|---|
| H1 hero (`.hero__title`) | 62 px | 40 px | 800 | 74,4 px (1,2) a 1440; 48 px a 390 | -0,02 em |
| H2 (`.section-header__title`) | 42 px | 32 px | 800 | 43,26 px (1,03) | -0,02 em |
| H2 secundario (testimonios, no-fit) | 34 px a 38 px | 28 px | 800 | 1,03 | -0,02 em |
| H3 de tarjeta | 23 px | 23 px | 800 | 23,7 px | -0,02 em |
| Subtítulo hero | 19 px | 19 px | 500 | 30,4 px | normal |
| Cuerpo | 16 px | 16 px | 400 a 500 | 25,6 px | normal |
| Etiqueta mono | 11,5 px | 11,5 px | 600 | 11,8 px | 0,08 a 0,14 em |
| Cifra | 44 px | 32 px | 800 | 1 | normal |
| Botón mediano | 16 px | 16 px | 700 | 25,6 px | normal |

- **Por qué funciona:** el contraste de peso dentro de una misma frase da una marca de voz sin un segundo tipo de letra de pantalla. A 1440 el H1 de 62 px ocupa solo 2 líneas y se lee en un golpe de vista.
- **Traducción a Since:** Roboto (la fuente que Since ya sirve) con `font-weight: 900` en el titular y la palabra de apoyo en `400` oblicuo 8°, la misma técnica sin segundo tipo. H1 de 64 px a 1440 y 40 px a 390 (hoy 80 px y 40 px); H2 de 44 px a 1440 (hoy 54,56 px). El acento amarillo no va en el texto del titular (1,50:1 sobre blanco roto): va como marcador detrás de una palabra, solo en el hero. **Se descarta la píldora** que Magnetic pone antes del titular (`.badge`): Julián la rechaza. Tampoco se pone una etiqueta en mayúsculas sobre el titular (ni sobre los H2): la auditoría de diseño la marcó como el mismo patrón, así que el dato va dentro del titular.

#### T6. Hero de dos columnas con una acción sólida y una de contorno

- **Qué es:** texto a la izquierda y visual a la derecha; botón sólido con flecha y, al lado, uno de contorno.
- **Dónde:** `.hero`, `.hero__grid`, `.hero__actions` (líneas 42 a 128); `.btn` en `button.css`.
- **Valores:** `.hero` `padding: 104px 32px 72px`; grid `1.05fr / .95fr`, `gap: 64px`; visual 460 px de alto con radio 28 px y sombra `0 30px 60px -20px`; botones `padding: 17px 28px` (62 px de alto), radio 999 px; el sólido con sombra de apoyo `0 3px 0` (efecto pulsable); contorno blanco con borde 1,5 px `#E7DFCF`; separación entre botones 14 px; margen del bloque 38 px.
- **Por qué funciona:** el sólido es la única masa de color pesado en el pliegue y el contorno no compite. El visual con esquinas redondas completa la pantalla sin cargar texto.
- **Traducción a Since:** botón amarillo sólido `#FFC302` con texto `#14161A` (11,26:1) y contorno negro 1,5 px en la segunda acción. El visual es el panel negro con el astronauta de `img/marketing-digital-since.avif`, que ya trae fondo negro y amarillo de marca.

### Componentes restantes (para la ficha de diseño)

| Componente | Dónde | Valores medidos | Traducción |
|---|---|---|---|
| Testimonio | `.testimonial` (1146) | fondo `#fff`, borde 1 px `#E7DFCF`, radio 24 px, padding 32 px, cita 15 px / 25,5 px peso 500, avatar 44 px | tarjeta clara con la cita real de la ficha de Google (ver «Pendiente» sobre testimonios) |
| Precio | `.price-card` (1326) | 363 × 450 px, radio 26 px, padding 36 px, precio Bricolage 800 de 46 px, lista de 13,5 px peso 600 | solo si Since publica precios; hoy van `[dato]` |
| CTA en línea | `.inline-cta__box` (1487) | 1136 × 132 px, fondo `#F1EADC`, radio 26 px, padding `36px 48px`, titular 18 a 22 px, botón a la derecha | caja plata clara `#E7E9EC` con titular y botón de contorno, nunca un segundo sólido |
| «No es para ti» | `.not-fit__box` (1523) | caja beige, radio 26 px, padding 52 px, 2 columnas `.8fr / 1.2fr` | idea de descarte honesto; opcional en Since |
| Pasos | `.step` (862) | radio 24 px, padding 34 px, fondos tintados `#E8F2FB`, `#FFF3DE`, `#E4F5F7`, `#E3EAF2` con borde 1 px | se descarta el tinte multicolor; ver «No copiar» |
| Pie | `.site-footer` (`footer.css`) | fondo `#0E2233`, padding `64px 32px 40px`, grid `1.4fr 1fr 1fr 1fr` gap 48 px, rótulos mono 11 px | pie `#14161A`, mismo grid; logo del pie amarillo (`logo-footer-since.avif`) |
| FAQ | `_includes/faq.html` | no se midió en la home de Magnetic (no la incluye); Since ya tiene `faqs.html` | se queda el componente propio de Since, solo cambia a las superficies nuevas |

### Móvil de Magnetic (390 px, medido)

- Padding lateral 20 px (`--container-padding` baja de 32). Las secciones **siguen en 104 px** de aire: no se recortan.
- Hero: H1 de 40 px, subtítulo de 19 px sin bajar (182 px de alto), botones apilados al ancho (310 px), visual de 380 px. El hero mide 1215 px (casi 1,5 pantallas).
- Barra fija de 74 px con el CTA compacto siempre visible, igual que la regla de Since (logo y CTA).
- Rejillas de 4 y 3 columnas pasan a 1; la de servicios a 1 con 2105 px de alto; la barra de cifras a 1 columna de 509 px.
- Lección para Since: Magnetic gana por contenido por pantalla en escritorio y pierde en móvil por exceso de aire y tarjetas apiladas. Since debe usar 2 columnas donde el contenido es corto (cifras, logos).

### Qué no se copia de Magnetic y defectos vistos

| Elemento | Motivo |
|---|---|
| Degradado ámbar a naranja `#FBB03B → #F2793B` (CTA final, tarjeta de resultados, pilar, tarjeta de servicio) | el dueño de Since descarta el naranja; además el ámbar tiene 1,85:1 contra blanco |
| Tarjetas en azul, turquesa y naranja degradados (`.pillar--*`, `.result-card--*`) | multicolor; la paleta de Since es amarillo, blanco roto, negro roto y plata |
| Píldora antes del titular (`.badge`) | rechazo explícito de Julián |
| Emoji como icono de pilar (`.pillar__icon`) | rechazo de Julián a íconos infantiles; en Since va foto o ilustración propia |
| Banda oscura en medio (`.why`) | norma de acabado del equipo |
| `.hero__avatar` con 3 círculos de color | tarjeta decorativa sin dato |
| Aire de 104 px también en móvil | alarga la página: 18230 px |
| Defecto: `.service-card--dark` sin `position: relative`, así que la píldora «MOST POPULAR» (`.service-card__popular`) escapa a la esquina superior derecha de la ventana y en 390 queda encima del botón de la barra fija (se ve en `magnetic-01-hero-movil.png`) | corregir en Magnetic; en Since no hay equivalente |
| Defecto: el H1 es la píldora «B2B Podcast Production Agency»; el titular visible es un `<p class="hero__title">` | revisar el SEO de Magnetic: el H1 real debería contener el titular |
| Defecto: el logo del pie no se ve sobre `#0E2233` (hueco vacío en `magnetic-11-cta-final-y-pie-escritorio.png`) | en Since el logo del pie ya es amarillo y se ve sobre negro |
| Contraste: `.stats-bar__unit--accent` `#B86F00` sobre blanco da 3,95:1 a 22 px | no llega a 4,5:1 |

Los defectos de Magnetic quedan fuera del alcance de este encargo y no se tocaron.

---

## b) Paleta: amarillo del logo, blanco roto, negro roto y plata

### Lectura del logo (píxeles reales)

Archivos leídos con Pillow desde `~/dev/sitios/since-web/img/`:

| Archivo | Tamaño | Lectura |
|---|---|---|
| `since-logo.avif` | 180 × 59 px | amarillo dominante **`#FFC302`** (también `#FFC403`, `#FFC201`); blanco de las letras **`#F0F0F0`** (no es `#FFF`). Pensado para fondo oscuro: sobre blanco roto las letras se pierden |
| `logo-footer-since.avif` | 240 × 240 px | solo el hexágono: amarillo `#FFC201` / `#FDC203` con degradado hacia **`#EEA216`** (ámbar). Es el único tono cercano al naranja y está dentro del propio logo |
| `since-marketing-digital-logotipo.avif` | 560 × 629 px | canal alfa de 0 a 74 sobre 255: es una imagen casi transparente (marca de agua), sin pixel amarillo utilizable |

La carpeta «Since Marca» con los logos oficiales no está en este PC. El amarillo queda como **`#FFC302`, tomado del logo publicado, por confirmar con el archivo oficial de Since**. Si el archivo oficial trae otro valor, se cambia el token `--amarillo` y todo lo demás sigue igual (los contrastes de abajo se vuelven a medir).

El degradado del hexágono llega a `#EEA216`: no se usa como color del sitio. Se pide a Since el logo plano si «nada de naranja» incluye el logo.

### Tokens propuestos

| Token | Valor | Rol |
|---|---|---|
| `--amarillo` | `#FFC302` | botón principal y detalles de marca |
| `--amarillo-hover` | `#FFD233` | estado hover del botón principal |
| `--blanco` | `#F8F7F3` | fondo de página y menú. Ya existe en Since como `--bg-content`/`--color-white` (`#f8f6f2`) |
| `--blanco-carta` | `#FDFCFA` | tarjetas sobre franjas plata |
| `--plata-xl` | `#EFF0F2` | franja alterna suave, barra de menú secundaria |
| `--plata-l` | `#E7E9EC` | franja alterna marcada, superficie de dato |
| `--plata` | `#C9CCD1` | separadores, bordes decorativos |
| `--plata-d` | `#8A9099` | borde de campos de formulario |
| `--negro` | `#14161A` | texto principal, pie, paneles del hero, texto del botón amarillo |
| `--negro-2` | `#1E2126` | superficie sobre negro (tarjeta destacada) |
| `--blanco-d` | `#F2F1ED` | texto sobre negro (el blanco del logo es `#F0F0F0`) |
| `--texto-2` | `#555B65` | texto secundario sobre claros |
| `--texto-d` | `#AEB3BB` | texto secundario sobre negro |
| `--dorado` | `#7A5C00` | el amarillo como texto sobre claros, solo si hace falta |

Sustituyen a los valores actuales de `_includes/css/critical.css` (`--color-primary #ddb308`, `--bg-main #141820`, `--color-dark #0d1117`, `--bg-grey #1c2030`). El `#ddb308` de hoy es un amarillo verdoso apagado que no coincide con el del logo (`#FFC302`) y tiene 1,85:1 sobre blanco roto.

### Contraste medido (WCAG 2.2, fórmula de luminancia relativa)

| Pareja (texto sobre fondo) | Ratio | Umbral | Resultado |
|---|---|---|---|
| `#14161A` sobre `#F8F7F3` (texto principal en página) | 16,90:1 | 4,5 | pasa AAA |
| `#14161A` sobre `#FDFCFA` (tarjeta) | 17,66:1 | 4,5 | pasa AAA |
| `#14161A` sobre `#E7E9EC` (franja plata clara) | 14,89:1 | 4,5 | pasa AAA |
| `#555B65` sobre `#F8F7F3` (texto secundario) | 6,38:1 | 4,5 | pasa AA |
| `#555B65` sobre `#FDFCFA` | 6,67:1 | 4,5 | pasa AA |
| `#555B65` sobre `#EFF0F2` | 6,00:1 | 4,5 | pasa AA |
| `#555B65` sobre `#E7E9EC` | 5,62:1 | 4,5 | pasa AA |
| `#14161A` sobre `#FFC302` (texto del botón amarillo) | 11,26:1 | 4,5 | pasa AAA |
| `#14161A` sobre `#FFD233` (botón amarillo en hover) | 12,52:1 | 4,5 | pasa AAA |
| `#FFC302` sobre `#14161A` (amarillo sobre negro, enlace y cifra) | 11,26:1 | 4,5 | pasa AAA |
| `#FFC302` sobre `#1E2126` (amarillo en tarjeta destacada) | 10,04:1 | 4,5 | pasa AAA |
| `#F2F1ED` sobre `#14161A` (texto en pie) | 16,03:1 | 4,5 | pasa AAA |
| `#F2F1ED` sobre `#1E2126` | 14,28:1 | 4,5 | pasa AAA |
| `#AEB3BB` sobre `#14161A` (texto secundario en pie) | 8,60:1 | 4,5 | pasa AAA |
| `#AEB3BB` sobre `#1E2126` | 7,66:1 | 4,5 | pasa AAA |
| `#7A5C00` sobre `#F8F7F3` (dorado de texto) | 5,83:1 | 4,5 | pasa AA |
| `#7A5C00` sobre `#E7E9EC` | 5,14:1 | 4,5 | pasa AA |
| `#8A9099` sobre `#F8F7F3` (borde de campo, 1.4.11) | 3,00:1 | 3,0 | pasa justo |
| `#8A9099` sobre `#14161A` | 5,63:1 | 3,0 | pasa |
| `#C9CCD1` sobre `#F8F7F3` (separador) | 1,50:1 | no exigido | decorativo |
| `#FFC302` sobre `#F8F7F3` (amarillo como texto o borde sobre claros) | 1,50:1 | 4,5 | **no pasa: prohibido como texto** |
| `#FFC302` sobre `#E7E9EC` | 1,32:1 | 4,5 | **no pasa: prohibido como texto** |
| Antes: `#ddb308` sobre `#f8f6f2` (Since hoy) | 1,85:1 | 4,5 | no pasa |

El botón amarillo sobre fondo claro tiene 1,50:1 contra el fondo, pero lo identifica su etiqueta (11,26:1) y no depende del borde (criterio 1.4.11 no exige el borde cuando el texto define el control). Verificado con la fórmula del apartado 1.4.3 de WCAG 2.2 y con un script propio; no se usó contrast-color().

### Reglas de uso

1. **Amarillo sólido (`--amarillo`)**: el botón de la acción principal (una por pantalla, más el CTA compacto de la barra fija) y detalles de marca: marcador detrás de una palabra del H1, checks y enlaces sobre negro, cifras sobre negro. Nunca como texto sobre claros, nunca como borde de tarjeta, nunca en degradados con otro color.
2. **Plata**: separadores (línea de 1 px con degradado a los lados o transición difuminada de 56 px entre franjas), franjas alternas (`--plata-xl`, `--plata-l`), borde de tarjetas (1 px `--plata`) y barra de menú secundaria. `--plata-d` solo en bordes de campos.
3. **Blanco roto**: fondo de la página y de la barra fija. El blanco puro no aparece en ninguna parte (ni en tarjetas: `--blanco-carta`).
4. **Negro roto**: pie, paneles del hero con el astronauta, tarjeta destacada de servicios, dato de caso en negro y CTA final. Nunca una banda negra intermedia de ancho completo.
5. **Logo**: en barra clara va dentro de una placa `--negro` de radio 14 px (ver «Pendiente»); en el pie va directo sobre `--negro`.
6. **Texto sobre amarillo**: siempre `--negro`; el blanco sobre `#FFC302` da 1,6:1.

---

## c) Estrategia de densidad para el dueño

### Aire vertical: Magnetic, Since hoy y propuesta

| Medida | Magnetic (escritorio) | Magnetic (390) | Since hoy (1440) | Since hoy (390) | Propuesta (1440) | Propuesta (390) |
|---|---|---|---|---|---|---|
| Entre dos secciones del mismo fondo | 104 px | 104 px | **192 px** (96 + 96) | **112 px** (56 + 56) | **96 px** (48 + 48) | **64 px** (32 + 32) |
| Padding interno de franja o caja | 104 px arriba y abajo (`.engine`, `.why`) | 104 px | no hay franjas | no hay | 64 px arriba y abajo | 48 px |
| Cabecera de sección a contenido | 44 a 56 px | 52 px | 48 px aprox. (`--space-l`) | 32 px | 40 px | 28 px |
| Título a descripción | 22 px | 22 px | 1 em de margen (`h2 margin-bottom`) | igual | 16 px | 16 px |
| Hero, arriba / abajo | 104 / 72 px | 104 / 72 px | 80 px de cabecera, hero de 868 px | 717 px | 72 / 48 px | 40 / 32 px |
| Alto de página | 9464 px | 18230 px | 18977 px | 23665 px | objetivo ≤ 14000 px | objetivo ≤ 17000 px |
| Gap de tarjetas | 24 a 28 px | 24 a 28 px | `--space-m` 24 a 32 px | 24 px | 24 px | 16 px |

En el CSS de la muestra la regla es `--seccion: clamp(2rem, 1.25rem + 2.2vw, 3rem)` por lado (da 48 px a 1440 y 32 px a 390) y `--cabecera-a-contenido: clamp(1.75rem, 1.2rem + 1.6vw, 2.5rem)`. Para el tema `since-tema` sustituye al `--space-xl` actual (`clamp(3.5rem, 2rem + 5vw, 6rem)` aplicado por lado).

Tamaños de letra de la propuesta: H1 64 px a 1440 y 40 px a 390; H2 44 px y 30 px; H3 22 px; cuerpo 17 px / 1,6; etiquetas 12 px mínimo.

### Cómo se llena la página sin perder jerarquía

1. **Franjas de superficie alternas:** blanco roto, plata extra clara, blanco roto, plata clara, blanco roto, negro roto (CTA + pie). Una superficie nueva cada 600 a 900 px. Con transiciones difuminadas de 56 px o línea plata, nunca cortes bruscos.
2. **Contenido real en cada franja:** bajo el hero, fila de logos de clientes (altura 40 px, 32 px en 390) y barra de cifras de 4 columnas (2 × 2 en 390). Las tarjetas de servicio llevan imagen, título, frase, 2 viñetas, precio con «desde» y un enlace con flecha. Casos: foto, cita real y 2 datos de resultado.
3. **Una sola acción sólida por pantalla:** el botón amarillo del hero; el CTA compacto de la barra fija; el botón del CTA final. Lo demás va con contorno negro y flecha (→) o como enlace con flecha dentro de la tarjeta.
4. **El aire se reserva donde importa:** alrededor del botón principal (mínimo 32 px de margen a cada lado en escritorio y 24 px en 390) y entre el titular y el primer párrafo (16 a 20 px). El resto de la página va compacto.
5. **La jerarquía la dan tres contrastes, no el vacío:** tamaño (H1 64 px frente a cuerpo 17 px), peso (900 frente a 400) y color (el amarillo solo en la acción). Una pantalla puede estar llena de tarjetas y tener un punto focal claro porque solo el botón es amarillo y sólido.
6. **Móvil:** 2 columnas donde el dato es corto (cifras, logos), tarjetas con visual de 160 px en lugar de 200 px y menú secundario en una fila deslizable de 44 px.

### Cómo explicárselo al dueño (texto para decirle)

«El espacio en blanco no está vacío: es lo que le dice al ojo dónde mirar primero. Si todo tiene el mismo peso y la misma distancia, nada se destaca y la gente no sabe dónde hacer clic. Por eso llenamos la página con cosas que sí venden (logos de clientes, cifras, casos reales) y le damos colores de fondo distintos a cada franja, y dejamos aire solo alrededor del botón amarillo. Así la página se ve completa y el botón se ve primero.»

Esa explicación ya está resumida en la muestra: el hero tiene un solo botón amarillo y la sección siguiente aparece a 96 px, no a 192 px.

---

## Hecho

- Estudio de Magnetic en CSS y en vivo (home, servicio `podcast-editing`, precios y casos), con 38 capturas.
- Lectura de color del logo de Since en 3 archivos y propuesta de 14 tokens con 23 parejas de contraste medidas.
- Muestra visual estática con la paleta aplicada a 5 secciones más una referencia de paleta: `_plans/material/capturas-diseno/muestra-paleta.html`.
- 12 capturas de la muestra (6 secciones × 2 anchos) y 2 completas (1440 y 390).

## Evidencia

- Medidas: scripts propios con `getComputedStyle` a 1440 y 390 (Chromium de Playwright, no el Chrome de Julián), guardadas en `C:/tmp/work/magnetic-measure.json` (temporal).
- Contraste: fórmula WCAG 2.2 de luminancia relativa en Python; los 23 valores de la tabla salen de ahí.
- Muestra: 0 `style=` (el hook de reglas las detectó al crear y se quitaron), CSS en `@layer reset, tokens, base, primitivas, componentes, utilidades`, sin frameworks; 0 imágenes rotas y sin scroll horizontal a 1440 ni a 390 (medido).
- Las capturas de Magnetic ocultan el cookie banner y dejan la barra fija estática para que no tape la sección; es solo para la captura.

## Verificado y sin verificar

| Verificado | Sin verificar |
|---|---|
| Valores de Magnetic con `getComputedStyle` a 1440 y 390 | `_plans/design/Magnetic Home.dc.html` no se abrió; no hace falta, el sitio en vivo es la referencia |
| Amarillo `#FFC302` del logo publicado | el amarillo del archivo oficial «Since Marca» |
| Contrastes de la tabla | modo oscuro: no se evaluó (la página es clara) |
| Muestra a 1440 y 390 en Chromium | Safari y Firefox |
| Roboto como fuente de la muestra | la muestra se capturó con la fuente de reserva si Roboto no está instalada en este PC; la proporción cambia poco |
| | cifras de la muestra (+100, 4x–30x, +7%, ROAS 5x, CTR 7%): salen del sitio de Colombia, la de empresas (+100) ya la confirmó Julián el 2026-12-08; el resto entra a la ficha como `[confirmar]` |

## Pendiente o bloqueado

1. **Logo para fondo claro** (bloquea decisión de diseño): el logo oficial es amarillo y blanco, y el menú va en blanco. Hasta que Since entregue una versión con letras oscuras, la muestra usa una placa negra. Lo destraba Since (carpeta «Since Marca»); lo pide `cli-pedidos`.
2. **Carpeta «Since Marca» no está en este PC:** el amarillo queda «tomado del logo publicado, por confirmar con el archivo oficial».
3. **Naranja en el logo:** `logo-footer-since.avif` llega a `#EEA216` en el degradado. Decide Julián con Since si el logo plano cumple «nada de naranja».
4. **Precios y microgarantía de la muestra:** van `[dato]` (los precios de redes están en revisión y los de web y SEO son los de juli.com.co, según `_plans/ficha.md`).
5. **Testimonios:** la muestra usa la cita de Emilia Lizcano (CEO de Haskell Colombia) tal como la publica el sitio. La regla 3 del protocolo dice que los testimonios salen de las reseñas de la ficha de Google; el equipo decide si esa cita se queda.
6. **`#f59e0b` en `_includes/css/pages.css`** (líneas 856, 1256, 1614 y 1624) de Colombia y de Ecuador: hallazgo de la orden, no se tocó.

## Mejoras propuestas

1. **Al tema `since-tema`:** un solo `--seccion` por lado (reemplaza `--space-xl`) y las 4 superficies como primitivas (`.franja-plata`, `.franja-negra`, `.difuminado-a-*`), tal como en la muestra.
2. **Al sitio de Colombia:** hoy no tiene logos de clientes ni barra de cifras bajo el hero; la muestra los incluye con datos ya publicados.
3. **A las reglas del equipo:** añadir a la guía de diseño que el logo amarillo y blanco pide placa negra en barra clara, y que el amarillo sobre claros nunca va como texto (1,50:1).
4. **A Magnetic (fuera de este encargo):** `position: relative` en `.service-card--dark`, H1 real en el hero y logo del pie visible sobre fondo oscuro.

---

## Lista de capturas (rutas absolutas)

Carpeta: `C:/dev/sitios/since-web/_plans/material/capturas-diseno/`. Todas pesan menos de 1,5 MB. Las `anim-*.png` de la misma carpeta son de `web-animacion` y no se tocaron.

### Magnetic: escritorio a 1440 px (`magnetic-NN-<tema>-escritorio`) y móvil a 390 px (`-movil`)

| Nº | Tema | Escritorio | Móvil |
|---|---|---|---|
| 01 | hero | `magnetic-01-hero-escritorio.png` | `magnetic-01-hero-movil.png` |
| 02 | logos y cifras | `magnetic-02-logos-y-cifras-escritorio.png` | `magnetic-02-logos-y-cifras-movil.png` |
| 03 | tarjetas de servicio | `magnetic-03-servicios-tarjetas-escritorio.png` | `magnetic-03-servicios-tarjetas-movil.png` |
| 04 | franja beige con pilares | `magnetic-04-banda-beige-pilares-escritorio.png` | `magnetic-04-banda-beige-pilares-movil.png` |
| 05 | cómo funciona | `magnetic-05-como-funciona-pasos-escritorio.png` | `magnetic-05-como-funciona-pasos-movil.png` |
| 06 | resultados con cifras | `magnetic-06-resultados-cifras-escritorio.png` | `magnetic-06-resultados-cifras-movil.png` |
| 07 | testimonios | `magnetic-07-testimonios-escritorio.png` | `magnetic-07-testimonios-movil.png` |
| 08 | franja azul profunda | `magnetic-08-banda-azul-profunda-escritorio.png` | `magnetic-08-banda-azul-profunda-movil.png` |
| 09 | precios en la home | `magnetic-09-precios-home-escritorio.png` | `magnetic-09-precios-home-movil.png` |
| 10 | no es para ti | `magnetic-10-no-es-para-ti-escritorio.png` | `magnetic-10-no-es-para-ti-movil.png` |
| 11 | CTA final y pie | `magnetic-11-cta-final-y-pie-escritorio.png` | `magnetic-11-cta-final-y-pie-movil.png` |
| 12 | página de servicio, hero | `magnetic-12-servicio-hero-escritorio.png` | `magnetic-12-servicio-hero-movil.png` |
| 13 | servicio: cifras e incluido | `magnetic-13-servicio-cifras-incluido-escritorio.png` | `magnetic-13-servicio-cifras-incluido-movil.png` |
| 14 | servicio: precios | `magnetic-14-servicio-precios-escritorio.png` | `magnetic-14-servicio-precios-movil.png` |
| 15 | página de precios, hero | `magnetic-15-precios-hero-escritorio.png` | `magnetic-15-precios-hero-movil.png` |
| 16 | precios: planes | `magnetic-16-precios-planes-escritorio.png` | `magnetic-16-precios-planes-movil.png` |
| 17 | precios: complementos | `magnetic-17-precios-addons-escritorio.png` | `magnetic-17-precios-addons-movil.png` |
| 18 | casos: hero y cifras | `magnetic-18-casos-hero-cifras-escritorio.png` | `magnetic-18-casos-hero-cifras-movil.png` |
| 19 | casos: bloques (JPG) | `magnetic-19-casos-bloques-escritorio.jpg` | `magnetic-19-casos-bloques-movil.jpg` |

### Muestra de Since

| Captura | 1440 px | 390 px |
|---|---|---|
| Completa | `muestra-paleta-completa-1440.png` | `muestra-paleta-completa-390.jpg` |
| 1 Barra fija y hero | `muestra-01-barra-y-hero-escritorio.png` | `muestra-01-barra-y-hero-movil.png` |
| 2 Cifras y logos | `muestra-02-cifras-y-logos-escritorio.png` | `muestra-02-cifras-y-logos-movil.png` |
| 3 Tarjetas de servicio | `muestra-03-tarjetas-servicio-escritorio.png` | `muestra-03-tarjetas-servicio-movil.png` |
| 4 Caso y testimonio | `muestra-04-caso-testimonio-escritorio.png` | `muestra-04-caso-testimonio-movil.png` |
| 5 CTA final y pie | `muestra-05-cta-final-y-pie-escritorio.png` | `muestra-05-cta-final-y-pie-movil.png` |
| 6 Paleta | `muestra-06-paleta-escritorio.png` | `muestra-06-paleta-movil.png` |

HTML de la muestra: `C:/dev/sitios/since-web/_plans/material/capturas-diseno/muestra-paleta.html`.
