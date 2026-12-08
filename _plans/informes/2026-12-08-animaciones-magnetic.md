# Animaciones de Magnetic Podcasting y qué se lleva Since

> Fecha: 2026-12-08 · Autor: web-animacion (lector) · Orden: `C:/dev/claude-personal/planes/2026-12-08-since-rediseno-estudio-de-diseno-de-magnetic-podcasting-y-pa.md`, casilla 2.
> Fuente: código de `C:/dev/sitios/podcast-agency` (`_includes/css/`, `_js/`, `assets/js/`, `_layouts/`, `_includes/`, `_plans/design/Magnetic Home.dc.html`) comparado con https://magneticpodcasting.co en vivo (Chromium con Playwright, perfil aparte, 390 y 1280 px, con y sin `prefers-reduced-motion`).

## Hallazgo principal

Magnetic anima muy poco. El CSS en vivo (47,9 KB, 9,2 KB con gzip) trae 4 `@keyframes` (`floaty`, `wave`, `marquee-scroll`, `fade-up`), 12 declaraciones `transition` y ningún `animation-timeline`, ningún `@view-transition`, ningún `IntersectionObserver` de movimiento y ningún WAAPI. No hay reveals por scroll ni contadores. El CSS en vivo es idéntico al del repo (diferencia de 2 bytes por saltos de línea). El efecto de agrado viene de la composición (tarjeta de hero con foto, degradado azul y círculo naranja, etiquetas que sobresalen del marco, botones con borde inferior sólido) y de dos movimientos pequeños, la onda del hero y la etiqueta flotante. Para Since eso es una buena noticia: lo que le gustó es barato y se puede reinterpretar sin importar peso.

No sé qué comentó el dueño de Since de forma concreta. Lo de abajo se infiere del código y de lo que se ve. Conviene preguntarle a Julián qué dijeron para afinar la elección.

Medidas en vivo (Chromium sin estrangular, sin caché, 390 px):

| Medida | Con movimiento normal | Con `reduce` |
|---|---|---|
| Animaciones CSS activas en la home (`document.getAnimations()`) | 8 (`wave`, todas `running`) | 8 (`wave`, todas `running`) |
| CLS | 0 | 0 |
| LCP (laboratorio, sin estrangular) | 908 ms | 1096 ms |
| `@view-transition` o meta `view-transition` | no | no |

La etiqueta flotante (`floaty`) existe en 1280 px y se oculta con `display:none` en móvil (`styles-home.css` línea 1737). El resultado con `reduce` confirma el incumplimiento de abajo.

## 1. Inventario

Costos: bytes sin comprimir (crudo) y con gzip, medidos sobre el CSS minificado en vivo. El JS de movimiento de Magnetic es 0 KB. `canales.js` (13,9 KB crudo, 5,3 KB gzip) es medición de contactos y no es movimiento, salvo el fundido del cuadro de WhatsApp (ítem 14).

Presupuesto de referencia de `interactividad-wow-seo`: 6 KB de CSS de movimiento y 15 KB de JS, con gzip. Magnetic gasta unos 2,2 KB gzip de CSS de movimiento (6,0 KB crudo en total, sumando los grupos de la tabla) y 0 KB de JS de movimiento.

| # | Qué hace | Disparador | Dónde | Técnica | Duración y curva | Costo CSS (crudo / gzip) | `prefers-reduced-motion` | Rol |
|---|---|---|---|---|---|---|---|---|
| 1 | Ocho barras de audio suben y bajan (`scaleY` 0,35 a 1) con retraso distinto cada una, en amarillo y blanco, sobre la foto del hero | Carga, en bucle | `_includes/css/animations.css` (`@keyframes wave`, `.wave-bar`); `styles-home.css` (`.hero__wave-bar:nth-child(1..8)` con `animation-delay` 0 a 0,6 s); `index.html` líneas 61 a 68 | CSS, `transform` | 1,4 s, `ease-in-out`, infinito | ~0,9 KB las reglas animadas; con las barras estáticas de las tarjetas de servicio, 1,37 KB / 0,44 KB | No respeta: sigue corriendo con `reduce` (comprobado en vivo). No hay `@media` para `.wave-bar` | Vende: es el emblema del producto (audio) y marca que el sitio está vivo |
| 2 | Etiqueta blanca «3–5× output / from one recording» que sobresale de la esquina de la tarjeta y flota 14 px arriba y abajo | Carga, en bucle | `animations.css` (`@keyframes floaty`, `.animate-floaty-delay`); `styles-home.css` (`.hero__float-output`); `index.html` línea 75 | CSS, `transform` | 6 s, `ease-in-out`, infinito, retraso 0,6 s | 0,15 KB / 0,13 KB (más la caja, ya contada en el hero) | No respeta. Se oculta en móvil por `display:none`, así que solo afecta a escritorio | Vende: lleva una promesa cuantificada, y la animación hace que el ojo la encuentre. En el prototipo (`Magnetic Home.dc.html`) había una segunda etiqueta arriba a la izquierda (`floaty 5s`) que no llegó a producción |
| 3 | Marquee de temas en píldoras con máscara de degradado en los bordes; se pausa al pasar el ratón | Carga, en bucle; el hover pausa | `pages.css` (`.marquee`, `.marquee__track`, `@keyframes marquee-scroll`); solo en `blog.html` líneas 73 a 84 | CSS, `transform: translateX(-50%)`, segunda copia con `aria-hidden` | 34 s lineal, infinito | 0,97 KB / 0,47 KB | Respeta: con `reduce` apaga la animación y envuelve las píldoras en varias filas | Decora: da sensación de catálogo de temas; no ayuda a decidir ni a convertir. Solo está en el blog |
| 4 | Fundido con subida de 10 px del panel que se activa en el selector de precios audio / video | Clic en la pestaña (radio nativo) | `pages.css` (`.tabs__panel` y `@keyframes fade-up`); `pricing.html` líneas 63 a 122 | CSS, `opacity` y `transform`, sin JS (radios + `:checked`) | 0,4 s, `ease` | 1,1 KB / 0,49 KB con las pestañas | No respeta | Guía la vista: confirma que el panel cambió |
| 5 | Elevación al pasar el ratón: botones suben 1 px y su borde inferior sólido crece (accent 2 a 4 px, deep 3 a 5 px); tarjetas de blog 4 px, testimonios 3 px con sombra más fuerte, filas de complementos 3 px | Hover y foco (`testimonial-card-link` también `:focus-visible`) | `button.css` (`.btn`, `.btn--accent:hover`, `.btn--deep:hover`); `styles-home.css` (`.testimonial-card-link`); `pages.css` (`.post-card`, `.addon-row`) | CSS, `transform` más `box-shadow` | 0,15 s a 0,25 s, `ease` | Entra en los 2,4 KB / 0,8 KB de transiciones | No respeta, pero son desplazamientos de 1 a 4 px que no mueven el diseño | Guía: dice que la tarjeta o el botón es clicable. Los botones con sombra sólida inferior dan la sensación de pulsador físico. No hay estado `:active` |
| 6 | Menú desplegable de servicios: fundido con 4 px de subida; el caret gira 180° | Hover y `:focus-within` | `header.css` (`.nav__submenu`, `.nav__caret`) | CSS, `opacity`, `transform` y `visibility` | 0,15 s a 0,2 s | incluido en el grupo de transiciones | No respeta | Guía |
| 7 | Hamburguesa que se vuelve X | Clic en el checkbox del menú móvil | `header.css`, líneas 255 a 290 (`.nav__checkbox:checked ~ .nav__burger span`) | CSS, `transform` y `opacity`, sin JS | 0,3 s, `ease` | incluido | No respeta | Guía |
| 8 | Cambio de color del enlace del menú, del pie y de los textos al pasar el ratón; opacidad en los logos de clientes y enlaces de pilares | Hover | `header.css`, `footer.css`, `styles-home.css`, `universal.css` | CSS, `color` y `opacity` | 0,15 s a 0,2 s | incluido | No respeta; no mueve nada | Decora y avisa que es un enlace |
| 9 | Desplazamiento suave de los anclajes | Clic en un enlace con `#` | `critical.css` línea 51 y `universal.css` línea 21: `html { scroll-behavior: smooth }` | CSS | Del navegador | ~0 | No respeta: no está envuelto en `@media (prefers-reduced-motion: no-preference)` (incumple el criterio WCAG 2.3.3, Nivel AAA, y la regla del equipo) | Guía la vista (anclajes de la página) |
| 10 | Barra fija con desenfoque del fondo (`backdrop-filter: blur(10px)`) | Scroll (siempre visible) | `header.css` línea 11 (`position: sticky`) | CSS | Sin transición | ~0 | No aplica | Marca: aire de producto. En Safari antes de la 18 hace falta `-webkit-backdrop-filter` (no se vio con prefijo) |
| 11 | Pestañas de precio: píldora de la opción elegida pasa a azul oscuro con sombra | Clic | `pages.css` (`.tabs__label`, `transition: all 0.25s ease`) | CSS | 0,25 s | incluido en ítem 4 | No respeta | Guía. `transition: all` es un anti-patrón (anima propiedades que no se pretendían) |
| 12 | Cuadro de WhatsApp: fundido de 0,2 s y subida de 12 px de la tarjeta | Clic en un enlace de WhatsApp en escritorio (primera vez) | `_js/canales.js` líneas 284 a 303 (CSS inyectado) | CSS inyectado por JS, `opacity` y `transform` con clase `is-open` | 0,2 s `ease-out` | ~0,25 KB dentro de `canales.js` | Respeta: `@media (prefers-reduced-motion:reduce)` apaga transición y desplazamiento | Vende: reduce la fricción del primer clic en WhatsApp |
| 13 | Botón flotante de WhatsApp oculto mientras se ve el hero | Scroll, con `IntersectionObserver` | `_js/canales.js` líneas 609 a 626 (`[data-flotante]`, `[data-hero]`, `data-oculto`, `inert`) | JS, `IntersectionObserver` con umbral 0,05 | Sin animación propia | dentro de los 5,3 KB gzip de `canales.js` | No aplica | Vende. **Latente en Magnetic**: ni la home en vivo ni el repo llevan `data-flotante` ni `data-hero`, así que el código no hace nada hoy |
| 14 | Barras estáticas de audio en las tarjetas de servicio (siete alturas fijas) | Ninguno | `styles-home.css` líneas 554 a 577 (`.service-card__wave*`); `index.html` líneas 181 a 187, `services.html` | CSS, sin animación | — | ~0,5 KB / ~0,2 KB | No aplica | Marca: repite el motivo del hero y da unidad al sitio sin costo de movimiento |
| 15 | FAQ con respuestas siempre visibles | — | `pages.css` línea 351, `_includes/faq.html` | Sin animación | — | — | No aplica | Vende y ayuda al SEO: nada oculto detrás de un acordeón |

No existen en Magnetic (verificado con búsqueda en CSS, JS, layouts e includes): `animation-timeline`, `view-timeline`, `@view-transition`, `@starting-style`, `will-change`, WAAPI, reveals al entrar en pantalla, contadores, parallax, carruseles, comparadores y lottie.

### Lo que falla en Magnetic (no se hereda)

1. Las animaciones infinitas (`wave`, `floaty`) y los cambios de 0,25 s a 0,4 s no tienen cobertura con `prefers-reduced-motion`. Solo el marquee y el cuadro de WhatsApp la tienen. Comprobado en vivo: con `reduce`, las 8 barras siguen en `running`.
2. `scroll-behavior: smooth` va fuera de la media query.
3. `transition: all 0.25s` en las pestañas.
4. Bucle infinito en el hero: consume CPU de forma continua, aunque sea poco.
5. La foto del hero (la imagen de LCP en escritorio) lleva `loading="lazy"` en `index.html` (comprobado en el fragmento de la línea 47). Es un riesgo de LCP ajeno a la animación; no se toca aquí, pero que no pase al rediseño de Since.
6. Código latente: el flotante de WhatsApp está programado y sin marcado.

## 2. Las 5 que más explican por qué gustó el sitio

Se ordenan por peso estimado. El criterio es qué se ve, se recuerda y se siente al usar el sitio, y no cuánto CSS lleva.

1. **Las barras de audio del hero (ítem 1).** Es el único movimiento llamativo en la primera pantalla y es el producto mismo: un podcast. Convierte una foto de estudio en un reproductor «en vivo» (se lee «NOW PRODUCING · EP 24»). Una imagen estática diría lo mismo con menos fuerza. Es la firma de Magnetic y, por eso, no se repite en Since.
2. **La etiqueta que sobresale del marco y flota (ítem 2).** Rompe el rectángulo de la tarjeta y mete una cifra concreta («3–5× output») justo donde cae el ojo después del titular. El movimiento lento (6 s) casi no se percibe como animación: se percibe como profundidad.
3. **Botones con borde inferior sólido que se levantan (ítem 5, botones).** El `box-shadow: 0 2px 0` que crece a `0 4px 0` más el `translateY(-1px)` da un botón táctil, físico. Es la microinteracción que más se toca en todo el sitio. Falta el estado pulsado (`:active`), que Since puede añadir.
4. **Tarjetas que se elevan y cambian de sombra (ítem 5, tarjetas).** Blog, testimonios y complementos suben 3 o 4 px. Todas con el mismo gesto: el visitante aprende en una tarjeta lo que valdrá para todas. Es consistencia más que efecto.
5. **El motivo de las barras repetido en las tarjetas de servicio (ítem 14), más las pestañas de precios con fundido (ítems 4 y 11).** Aquí juntan dos cosas que dan la sensación de sitio cuidado: un motivo que se repite sin moverse (unidad de marca) y un cambio de panel que confirma cada clic. No es una animación vistosa, pero explica que el sitio no se sienta plano.

Quedan fuera del cinco: el marquee del blog (solo está en una página, decora), el menú desplegable y la hamburguesa (correctos y sin sorpresa), el desenfoque de la barra (patrón común).

## 3. Qué se lleva Since de cada animación

Contexto que condiciona la adaptación:

- El tema compartido ya tiene un registro de animaciones en `C:/dev/sitios/since-mexico/_plans/animaciones.md`: firma de rutas desde Bogotá que se dibujan con el scroll, cifras que se asientan (`view-timeline` con `sibling-index()`), selector de paquetes con radios y `:has()`, foco de luz en el hero, menú que se oculta al bajar y flotante de WhatsApp. Todo CSS (0 B de JS, salvo 0,8 KB del foco de luz). Ese registro descarta además los marquees, los titulares animados, las líneas que crecen con el scroll, los bucles sin fin y el `blur(260px)`.
- El presupuesto pide una sola firma por página. El rediseño decide si estas piezas se mantienen o se reemplazan; este informe no lo decide.
- La paleta de Since (amarillo del logo, blanco roto, negro roto, plateado, sin naranja) elimina el círculo naranja y el degradado azul de Magnetic.
- Regla de variedad: no se repite la firma de Magnetic (barras de audio). Tampoco las de otros clientes registrados (calculadora de overrun, comparador de cafeteras, hero con selector de familia, flotante de WhatsApp con latido y onda, trazo dorado de la caja «En resumen», visor con view transitions, carrusel, mapa de rutas).

Tabla de adaptación:

| Animación de Magnetic | Qué se conserva | Qué cambia en Since | Decisión |
|---|---|---|---|
| 1. Barras de audio del hero | El principio: un pequeño elemento animado que es la metáfora literal de lo que se vende, justo debajo del titular | Since no vende audio. Fuera las barras y fuera el bucle infinito. Si hay metáfora propia (por ejemplo, lo que «sube» en un servicio de marketing), pasa por el jurado, con un solo ciclo de entrada y no en bucle | No se copia. Es el candidato más claro a «firma distinta» |
| 2. Etiqueta que sobresale y flota | La composición: una pieza con una cifra o promesa real que rompe el marco de la imagen. Solo si la cifra sale de `_plans/ficha.md` | Etiqueta estática (sin `floaty`), en blanco roto con filete plateado y acento amarillo. Como mucho, una entrada de una vez al cargar (`opacity`/`translate`, 300 ms, `ease-out`) sin tocar el LCP. Nunca un dato inventado | Se conserva la idea, sin movimiento infinito |
| 3. Marquee del blog | Nada | El registro de Since ya lo descartó (movimiento sin fin) | Descartada |
| 4. Fundido del panel en pestañas de precios | El patrón de radios nativos con `:checked` y panel que cruza con fundido | Ya existe en Since (selector de paquetes con cruce de 220 ms). Se mantiene tal cual, bajo `@media (prefers-reduced-motion: no-preference)` | Se mantiene lo de Since, que es mejor |
| 5. Elevación de botones y tarjetas | El gesto único y consistente de «sube 1 a 4 px y gana sombra». Tarjetas completas clicables | En Since: solo con `@media (hover: hover)`, 150 a 200 ms `ease-out`, `transform` y sombra más fuerte, sombra sólida inferior en amarillo sobre negro roto. Añadir `:active` (baja 1 a 2 px y la sombra se encoge) para el efecto de pulsador. Misma regla para todas las tarjetas | Se conserva. Es el apoyo de más valor por costo (~0,3 KB gzip) |
| 6. Menú desplegable | Fundido con 4 px, caret que gira, apertura con `:focus-within` | Since ya oculta el menú al bajar: se une con esa lógica. Que abra con foco y teclado | Se conserva |
| 7. Hamburguesa a X | Sí, sin JS | Colores de Since; mantener 44 px de objetivo táctil | Se conserva |
| 8. Colores de enlaces | Sí | Con los tokens de Since y contraste AA | Se conserva |
| 9. `scroll-behavior: smooth` | No se copia como está | Dentro de `@media (prefers-reduced-motion: no-preference)` | Se corrige |
| 10. Barra con desenfoque | Opcional | Aporta poco para el costo de pintado. Preferir fondo sólido negro roto; el desenfoque solo si la dirección visual lo pide | Opcional |
| 12. Cuadro de WhatsApp | Fundido de 0,2 s con `reduce` apagado | Since tiene su flotante de WhatsApp y su `data-location`; no hay nada que importar | No aplica |
| 13. Flotante que se oculta con el hero | La idea ya está en Since (aparece cuando el CTA del hero pasa bajo la barra) | — | Ya resuelto |
| 14. Motivo estático repetido | El principio: un motivo gráfico que se repite quieto en las tarjetas | Un motivo de marca propio (por ejemplo, una barra de amarillo y plata) que una las tres versiones por país. Se decide con `web-ui` | Se conserva el principio |

### Candidatas a firma de Since para el jurado `jurado-animaciones`

Son 3 propuestas para llevar al jurado cuando se maquete. No decido yo la firma. Las tres difieren de las barras de Magnetic, entran en presupuesto y dejan el contenido en el HTML.

**A. Servicios que se apilan.** Cada tarjeta de servicio se queda fija (`position: sticky`) y la anterior se encoge un poco (`scale` de 1 a 0,96) y baja de opacidad (1 a 0,6) al cubrirla la siguiente, con `animation-timeline: view()`.
- Objetivo: comprensión (el visitante recorre la oferta una a una).
- Costo estimado: ~1 KB CSS, 0 KB de JS. Solo `transform` y `opacity`.
- Métrica: profundidad de scroll hasta el último servicio y `whatsapp_contact` desde la sección de servicios.
- Por qué: es una gesto que ordena la lectura y no se parece a los registrados. Riesgo: las tarjetas fijas necesitan altura bien calculada en 320 y 390 px, y Safari 26 admite `animation-timeline: view()`, pero conviene probarlo.

**B. Resaltador amarillo que marca la promesa.** La frase clave del titular y de cada sección (el `<span class="em">`) se pinta con una banda amarilla que crece de izquierda a derecha al entrar en pantalla (`scaleX` de 0 a 1 en un pseudo-elemento, 500 a 700 ms, una sola vez). El texto existe y se lee desde el primer fotograma.
- Objetivo: marca y comprensión (qué leer primero).
- Costo estimado: ~0,4 KB CSS, 0 KB de JS.
- Métrica: tiempo de interacción y clic en el CTA de la sección donde aparece, 28 días antes y después.
- Por qué: usa el amarillo del logo como identidad, no como decoración. Riesgo de variedad: hermes-gamba usa un trazo dorado con `scaleX` en la caja «En resumen»; el jurado de variedad lo tiene que pesar.

**C. Destello plateado sobre el logo y el CTA principal.** Una banda de brillo plateado cruza una vez el logo de Since y el botón amarillo principal al cargar, y de nuevo al pasar el ratón o recibir foco (`translate` de un pseudo-elemento con degradado, 700 ms, `ease-out`, una sola vez por vista).
- Objetivo: marca y conversión (el ojo va al botón).
- Costo estimado: ~0,3 KB CSS.
- Métrica: `whatsapp_contact` con `ubicacion=hero` frente al periodo anterior.
- Por qué: usa los dos colores que definen la paleta (amarillo y plateado) como idea de movimiento, sin literalidad de producto. Riesgo: si se repite en demasiados lugares se vuelve ruido; el hero no puede esperar al efecto para pintar el CTA (el efecto es un pseudo-elemento, no el botón).

Variantes que se descartan antes del jurado (por repetir lo ya registrado o lo descartado): rutas de mapa, cifras que se asientan, línea de progreso que crece, marquee, bucles infinitos, tilt 3D, desenfoque grande, titular animado, contador que parte de cero.

Apoyos transferibles de bajo costo (no son firma):
- Elevación unificada de botones y tarjetas con estado `:active` (ítem 5).
- Transición entre páginas con `@view-transition { navigation: auto; }` y nombre compartido solo en la barra con el logo (~0,3 KB). Funciona dentro de un mismo origen; entre los tres sitios de país (dominios distintos) no aplica. Chrome y Safari lo admiten; en Firefox la navegación es normal.
- Entrada de un solo uso de la etiqueta de cifra del hero, solo si la cifra existe en la ficha.

## 4. Riesgos

| Tema | Magnetic hoy | Para Since |
|---|---|---|
| LCP | 0,9 s a 1,1 s en laboratorio sin estrangular, 390 px. Las animaciones están en elementos que no son el LCP (barras y etiqueta son hijos de la tarjeta; el LCP es la foto o el H1). La foto del hero lleva `loading="lazy"`: no copiarlo | No animar nunca el H1 ni la imagen de LCP, ni empezar en `opacity: 0`. Candidata B y C actúan sobre pseudo-elementos, no sobre el texto ni el botón. Medir con `auditar <URL> 1` antes y después |
| CLS | 0 medido | Cuidar la reserva de espacio de la etiqueta que sobresale (posición absoluta, sin empujar) y las tarjetas apiladas de la candidata A (altura fija o `min-height`). Solo `transform` y `opacity` |
| INP | Sin JS de movimiento; no hay riesgo | Los tres candidatos son CSS puro: 0 ms de hilo principal. Lo único con JS en Since es el foco de luz del hero (0,8 KB, `requestAnimationFrame`): medir su INP |
| Contenido en el HTML servido | Todo el texto está en el HTML. El marquee duplica los elementos con `aria-hidden` (correcto) | Las tres candidatas dejan el texto, el H1 y los enlaces en el HTML; la animación es solo una capa visual |
| `prefers-reduced-motion` | Falla en `wave`, `floaty`, `fade-up`, `transition` y `scroll-behavior` | Todo el movimiento va dentro de `@media (prefers-reduced-motion: no-preference)`, con el estado final como base. Se comprueba con `reduce` en 390 px |
| Safari | No pude abrir WebKit con Playwright (versión de navegador no coincide con la instalada), así que no verifiqué en Safari con una corrida. Todas las propiedades de Magnetic son estándar y compatibles: `transform`, `opacity`, `@keyframes`, `@layer`, `:has()`, `:focus-within` | A: `animation-timeline: view()` con `@supports` y estado final como base. B y C: `transform` y `@keyframes`, sin riesgo. `-webkit-backdrop-filter` si se usa el desenfoque. Verificar las tres en Safari real (iOS y macOS) antes de aprobar |
| Rendimiento de pintado | `box-shadow` en la transición del botón pinta pero es pequeño; `backdrop-filter` en la barra pinta más | Preferir `transform` y `opacity`; evitar `blur` grande y bucles sin fin |
| Mismo tema en tres sitios | — | Un cambio de firma llega a los tres países con la misma etiqueta de `since-tema`. Si la firma lleva texto o cifras por país, salen de cada `_config.yml` y de cada ficha, no del tema |

## Capturas

Guardadas en `C:/dev/sitios/since-web/_plans/material/capturas-diseno/` (todas por debajo de 200 KB, para el celular):

- `anim-01-hero-ondas-390.png`: cuatro fotogramas de la tarjeta del hero a 390 px; se ven las barras en distinto punto del ciclo.
- `anim-02-hero-flotante-desktop.png`: cuatro fotogramas del hero a 1280 px con la etiqueta «3–5× output» en distintos puntos del flote.
- `anim-03-hover-tarjeta-testimonio.png`: la tarjeta de testimonio sin hover y con hover (sube 3 px y gana sombra).
- `anim-04-marquee-blog-0s-y-4s.png`: el marquee del blog en el segundo 0 y en el 4.

## Verificado y sin verificar

Verificado: código completo de los archivos citados; CSS en vivo idéntico al del repo; recuento de animaciones, CLS y LCP con Playwright en Chromium; `reduce` no detiene `wave` (8 animaciones `running`); cuatro capturas.

Sin verificar: Safari y WebKit (no abrió el navegador de pruebas); medición con estrangulado de red y CPU y con CrUX (las cifras son de laboratorio); cuánto y qué comentó el cliente de Since sobre el sitio; las tres candidatas, que son propuestas sin prototipo.

## Mejoras propuestas

- A la regla del equipo: el jurado debería registrar también las animaciones heredadas de un sitio de referencia que incumplen `reduce`, para no copiarlas por inercia.
- A `interactividad-wow-seo`: añadir a la lista de anti-patrones `scroll-behavior: smooth` fuera de `no-preference` y `transition: all`.
- Hallazgo de Magnetic (no lo toca este encargo): su `reduced-motion` incumple en `wave`, `floaty`, `fade-up`, transiciones y `scroll-behavior`; y la imagen del hero lleva `loading="lazy"`. Va a Julián como mejora del sitio de Magnetic.
