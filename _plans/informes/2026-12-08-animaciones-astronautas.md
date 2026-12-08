# Animaciones de marketing para las placas negras con astronautas de Since

Fecha: 2026-12-08. Autor: web-animacion (escritor del informe y del prototipo; no toca muestra, tema ni orden).
Prototipo: `C:/dev/sitios/since-web/_plans/material/capturas-diseno/astronautas/prototipo.html` (6 opciones sobre las placas reales, más el astronauta flotante). La firma la elige el jurado `jurado-animaciones` al maquetar.

## Reglas con las que se juzgó

- Una firma y 2 o 3 apoyos por página; 6 KB de CSS de movimiento y 15 KB de JS, con gzip. Se movió solo `transform` y `opacity` (propiedades individuales `translate`, `rotate`, `scale`).
- Las placas son recortes con fondo transparente sobre `#14161A`: se puede poner capa detrás y capa delante del astronauta.
- Sin cifras: nada de números en las gráficas. Los iconos no llevan logos de marca (las fichas «G, M, T, in» son letras; el logo real de cada red lo decide Julián o el cliente).
- Firmas ya usadas que no se repiten: barras de audio (Magnetic); rutas desde Bogotá, cifras que se asientan, selector de paquetes y foco de luz (since-mexico); barras antes→después de juli; calculadora, comparador, flotante de WhatsApp con onda y los demás de `*/_plans/animaciones.md`. Dos roces: «Barras de inversión» (17) se parece a las barras de juli y a las de Magnetic, y «Pulso de engagement» (13) se parece a las barras de sonido. Van al final.
- «Movimiento que se note» (memoria de Julián): las seis prototipadas se ven sin acercarse; las otras se anotan con su nivel de presencia.

## 1. Catálogo de 17 opciones

Columnas comunes a todas, salvo excepción anotada en la segunda tabla: contenido en el HTML = la placa y la tarjeta quedan completas sin la animación (la animación es una capa `aria-hidden`); `prefers-reduced-motion` = estado final estático, el movimiento solo existe dentro de `@media (prefers-reduced-motion: no-preference)`; pausa fuera de pantalla con un `IntersectionObserver` de 5 líneas.

### 1.1 Qué es y cómo se hace

| # | Opción | Metáfora de marketing | Qué se ve | Técnica | Posición | Referencia |
|---|---|---|---|---|---|---|
| 1 | Gráfica que sube (proto 01) | Crecimiento de ventas o ROAS | Una curva amarilla se dibuja de izquierda a derecha, con su área tenue y rejilla; la punta brilla y late al llegar | SVG estático de la curva; una tapa del color de la placa se desliza con `translate` (en vez de animar `stroke-dashoffset`); la punta sigue la curva con 17 puntos de `translate` | Detrás | [Animated Chart](https://21st.dev/@abui/components/animated-chart), [Dither Growth Chart](https://21st.dev/@su2491251/components/dither-growth-chart) |
| 2 | Órbitas de canales (02) | Todos los canales girando alrededor de la marca | Dos elipses punteadas; cuatro fichas (G, M, T, in) las recorren, pasan por detrás y por delante del astronauta; dos chispas amarillas en la órbita interior van en sentido contrario | 25 puntos de `translate`, `scale` y `opacity` por ficha (falso 3D); `z-index` entra y sale del astronauta | Alrededor, detrás y delante | [Orbit Rotation](https://21st.dev/@karthikmudunuri/components/orbit-rotation), [Orbiting Circles with Globe](https://21st.dev/@shadcnspace/components/orbiting-circles-02) |
| 3 | Radar de audiencia (03) | Audiencia detectada | Tres ondas nacen del centro, un barrido cónico amarillo gira y enciende seis puntos de audiencia | `scale`+`opacity` en tres aros; capa `conic-gradient` con `rotate`; puntos con retardo por ángulo | Detrás | [Radar Effect](https://21st.dev/@manuarora700/components/radar-effect), [Sonar Grid](https://21st.dev/@n1m4mz/components/sonar-grid) |
| 4 | Likes y avisos que suben (04) | Interacciones y notificaciones | Corazones, comentarios y estrellas suben balanceándose; tres avisos (círculo amarillo y dos líneas, sin texto) entran en cascada a la derecha | `translate`/`scale`/`opacity` con `--dx` por elemento; símbolos `<use>` de un sprite | Corazones delante, avisos detrás | [Animated List](https://21st.dev/@dillionverma/components/animated-list), [Notification List](https://21st.dev/@skyleen77/components/components-community-notification-list) |
| 5 | Constelación que forma una gráfica (05) | Datos que crecen, en lenguaje espacial | Siete estrellas nacen una a una a la altura de una serie creciente y se unen con líneas; la última, amarilla, late; polvo de estrellas titila | `scale`+`opacity` por estrella, segmentos con `rotate` fijo y `scale: 0 1 → 1 1` desde el origen izquierdo, titileo con `box-shadow` estático y `opacity` | Detrás | [Constellation Field](https://21st.dev/@mengto/components/constellation-field), [Gravity Stars](https://21st.dev/@educalvolpz/components/gravity-stars) |
| 6 | Cursor, clic y mapa de calor (06) | Clic que se vuelve conversión | Un cursor cruza la placa, pulsa un botón amarillo con flecha; sale una onda, crece un resplandor de calor, aparecen puntos de otros clics y una marca de visto bueno sube | 12 puntos de `translate` del cursor, `scale` de pulsación, `scale`+`opacity` de onda y calor | Cursor delante, botón y calor detrás | [Ripple Wave Cursor](https://21st.dev/@felix-au/components/ripple-wave-cursor), [Cursor](https://21st.dev/@unlumen/components/cursor) |
| 7 | Embudo que se llena | Ventas por etapas | Un embudo horizontal; puntos plata entran por la izquierda, atraviesan tres compuertas y salen pocos, amarillos y más grandes (clientes) | `translate`+`opacity` de ~14 puntos; compuertas estáticas con pulso de `opacity` | Detrás | [Funnel Chart](https://21st.dev/@noahgdev/components/dashboardcn-funnel-chart), [Conversion Funnel Area Chart](https://21st.dev/@ahmedmayara/components/conversion-funnel-area-chart) |
| 8 | Medidor de ROAS | Retorno de la pauta | Un arco de segmentos; la aguja sube de bajo a alto y los segmentos se encienden en amarillo hasta donde llega; sin números en el dial | `rotate` de la aguja, `opacity` por segmento | Detrás | [Gauge](https://21st.dev/@xevrion/components/xevrion-gauge), [Radial Progress](https://21st.dev/@kanchanasw/components/radial-progress) |
| 9 | Estela de cohete | Trayectoria de crecimiento | Una estela amarilla curva sube detrás del astronauta y deja chispas | Misma tapa deslizante de la opción 1 sobre una curva con degradado; chispas con `translate`+`opacity` | Detrás | [Shooting Stars](https://21st.dev/@manuarora700/components/shooting-stars) |
| 10 | Cuadrícula de anuncios | Pruebas A/B de creatividades | Seis tarjetas-anuncio tenues; se encienden una a una; una gana, crece y deja un halo amarillo | `opacity` y `scale` por tarjeta con retardos | Detrás | [Grid Pulse](https://21st.dev/@carolinaraulino/components/grid-pulse), [Grid Bloom](https://21st.dev/@chamaac/components/grid-bloom) |
| 11 | Gráfica que se dibuja con el scroll | Crecimiento al avanzar la página | Igual que la 1, pero la tapa avanza según el scroll de la sección, una sola vez | `animation-timeline: view()` dentro de `@supports`; sin soporte, estado final | Detrás | La misma de la 1 |
| 12 | Señal de alcance | Alcance que crece | Cinco barras de «señal» que se encienden de 1 a 5 y dejan ondas que salen del astronauta | `scaleY`+`opacity` en cinco barras; aros con `scale`+`opacity` | Detrás o al costado | [Energy Meter](https://21st.dev/@educalvolpz/components/energy-meter) |
| 13 | Pulso de engagement | Latido de la audiencia | Una línea de electrocardiograma recorre la placa | `translate` en bucle de una línea SVG repetida | Detrás | [Line Chart](https://21st.dev/@luv-jeri/components/line-chart) |
| 14 | Leads que van al astronauta | Captación | Puntos nacen en los bordes, viajan curvando hasta el astronauta y se «absorben» con un destello | `translate`+`scale`+`opacity` por punto, trayectorias de 3 keyframes | Detrás y delante | [Gravity Stars Background](https://21st.dev/@infiniterraetincelle/components/gravity-stars-background) |
| 15 | Meteoros de alcance | Contenido viral | Estelas amarillas cruzan en diagonal, a ritmos distintos | `translate` diagonal con cola de `linear-gradient`, `opacity` | Detrás | [Shooting Stars Grid](https://21st.dev/@support_596fe4b8/components/shooting-stars-grid) |
| 16 | Conversación de WhatsApp | El CTA real de Since: escribir por WhatsApp | Una burbuja gris entra, tres puntos de «escribiendo» saltan, una burbuja amarilla responde; sin texto | `translate`+`scale`+`opacity` por burbuja; puntos con `translate` escalonado | Delante o al costado | [Animated List](https://21st.dev/@dillionverma/components/animated-list) |
| 17 | Barras de inversión y retorno | La inversión que sube (idea de Julián) | Una columna de inversión y otra de retorno crecen; una flecha sube entre ellas | `scaleY` desde la base | Detrás | [Active Users Area Chart](https://21st.dev/@olewandowski1/components/charts-2) |

Las referencias de 21st.dev se estudiaron por su vista previa y su video; no se descargó ni copió código de ninguna.

### 1.2 Costo y comportamiento

El KB es gzip del CSS de la animación más el HTML de su capa (medido en las seis prototipadas; estimado con `~` en las demás). El núcleo común (capas de la placa, `.lienzo`, flotante) pesa 1,07 KB gzip y el JS de pausa unos 0,35 KB.

| # | KB gzip | Riesgo de rendimiento | En 390 px | Safari | Bucle o una vez | Excepción de HTML o reduced-motion |
|---|---|---|---|---|---|---|
| 1 | 0,78 + 0,34 | Bajo: capa que se desliza más una punta | La curva ocupa el ancho de la placa, legible | Comprobado en WebKit de Playwright | Bucle de 8 s con pausa | Reduce: curva completa y punta fija |
| 2 | 1,07 + 0,17 | Bajo-medio: `z-index` cambia de forma discreta cada medio giro (repinta una zona pequeña); 6 elementos | Fichas de 28 px, legibles; se ven bien | Comprobado | Bucle de 16 s | Reduce: fichas quietas en la órbita |
| 3 | 0,61 + 0,12 | Bajo: capa cónica que gira queda en la GPU | Círculo de 154 px, claro | Comprobado el CSS; no se vio la placa en Safari real | Bucle de 4,5 s | Reduce: aros y puntos fijos, sin barrido |
| 4 | 0,77 + 0,17 + sprite ~0,4 | Bajo: 10 elementos | Avisos de 88 px; los corazones se ven pequeños | Comprobado | Bucle de 5,6 y 8 s | Reduce: iconos y avisos estáticos |
| 5 | 0,84 + 0,12 | Muy bajo: 17 elementos, sin imágenes | Estrellas de 6 px, finas pero visibles; el polvo se pierde | Comprobado | Bucle de 9 s | Reduce: constelación completa |
| 6 | 0,95 + 0,23 | Bajo: `drop-shadow` estático en el cursor | Botón de 88 px, pulsable a la vista | Comprobado | Bucle de 6 s | Reduce: cursor sobre el botón |
| 7 | ~1,2 | Bajo-medio: ~14 puntos | Se simplifica a 2 compuertas | Previsible | Bucle de 7 s | Reduce: embudo con puntos fijos |
| 8 | ~0,9 | Bajo | Dial de 150 px | Previsible | Una vez al entrar a pantalla, o bucle corto | Reduce: aguja arriba |
| 9 | ~1,0 | Bajo | Estela legible | Previsible | Bucle de 7 s | Reduce: estela dibujada |
| 10 | ~1,3 | Bajo: 6 elementos con `opacity` | Tarjetas de 40 px, se pierde el detalle | Previsible | Bucle de 8 s | Reduce: una ganadora fija |
| 11 | ~0,9 | Bajo y sin bucle; sin hilo principal | Igual que la 1 | `animation-timeline` en Safari 26; dentro de `@supports`, sin él sale el estado final | Una vez, atada al scroll | Reduce: curva completa |
| 12 | ~0,8 | Muy bajo | Barras de 8 px | Previsible | Bucle de 5 s | Reduce: 5 barras encendidas |
| 13 | ~0,6 | Bajo; bucle continuo | Línea fina | Previsible | Bucle de 3 s | Reduce: línea quieta |
| 14 | ~1,1 | Bajo-medio: 8 puntos con trayectoria | Se ve apretado | Previsible | Bucle de 6 s | Reduce: puntos sin viaje |
| 15 | ~0,7 | Muy bajo | Se ve bien | Previsible | Bucle de 6 s | Reduce: sin meteoros |
| 16 | ~0,8 | Muy bajo | Burbujas de 70 px, legibles | Previsible | Bucle de 7 s | Reduce: conversación completa |
| 17 | ~0,5 | Muy bajo | Muy legible | Previsible | Una vez al entrar o bucle | Reduce: columnas altas |

«Previsible» significa solo `transform`, `opacity` y `@keyframes`, sin haberlo probado en Safari. En todas, el HTML solo gana una capa `aria-hidden` por placa.

## 2. Prototipo (6 opciones)

- **Archivo:** `C:/dev/sitios/since-web/_plans/material/capturas-diseno/astronautas/prototipo.html`. Se abre con doble clic; usa las imágenes reales de `since-web/img/` y parte del CSS de la muestra, con una capa `@layer animacion` al final. Sin `style=` en el cuerpo, sin librerías, JS solo para pausar fuera de pantalla.
- **Estructura de cada placa:** `.placa` > `.placa__fondo` (recortada por el radio) + `<img>` (z 2, `pointer-events: none`) + `.placa__frente` (opcional). Dentro, un `.lienzo` de 2:1 con `container-type: inline-size`; todas las posiciones están en `cqw`, así la misma animación sirve en el hero y en las tarjetas, a 390 y a 1440 px.
- **Peso total si se usaran las seis:** 6,1 KB de CSS gzip (núcleo incluido), un poco sobre el presupuesto de 6 KB. Una página con una firma y tres apoyos queda en 3,5 a 4 KB.
- **Combinación sugerida en el prototipo:** las cuatro tarjetas con astronauta flotante llevan likes (redes), gráfica (publicidad), radar (SEO) y cursor (web); el hero flotante lleva órbitas.
- **Lo que no hice:** no medí LCP ni INP con `auditar`, porque no hay build; no medí fotogramas por segundo. Todo lo que se mueve es compuesto por la GPU, pero cuando se maquete hay que correr `auditar <URL> 1` antes y después.

## 3. Astronauta que flota y sobresale: medido

Viable. No hay cambio de maqueta y no apareció ningún problema que obligue a descartarlo. Cómo está hecho: la tarjeta pasa de `overflow: hidden` a `visible`, la placa lleva su propio radio superior (`radio-card` menos 1 px, el borde de la tarjeta), la capa de fondo recorta las animaciones con ese radio y la imagen usa `scale: 1.16`, `translate` y un `rotate` de ±1,4° en un vaivén de 5,6 a 7,3 s (desfasado por tarjeta). La imagen conserva su caja de 190 px y su `grid` de 200 px: ocupa el mismo espacio.

Medido con Playwright (Chromium 1254 y WebKit 2388), sección `#flotante` con las cuatro tarjetas:

| Medida | 1440 px | 390 px | 320 px | WebKit (3 anchos) |
|---|---|---|---|---|
| CLS en 8 s con animación activa | 0 | 0 | 0 | 0 |
| `getBoundingClientRect` de tarjetas, rejilla, placas, títulos, enlaces y hero en t = 0 y t = 3,5 s | idéntico | idéntico | idéntico | idéntico |
| `scrollHeight` en t = 0 y t = 3,5 s | 6483 = 6483 | 11382 = 11382 | 12095 = 12095 | igual |
| Misma sección con y sin la clase `servicio--flota`: rectángulos de las 4 tarjetas y alto del documento | idéntico | idéntico | n/d | n/d |
| Desborde horizontal | no | no | no | no |
| Cuánto sobresale por arriba de la placa (caja de la imagen en 15 instantes, con transparencia incluida) | 25,8 a 25,9 px | igual | igual | igual |
| Cuánto baja por debajo de la placa | 7,1 a 9,9 px | igual | igual | igual |
| Solapes de la caja del astronauta con el título de su tarjeta o con el texto del enlace de la tarjeta de arriba (15 instantes) | 0 | 0 | 0 | 0 |
| `elementFromPoint` en el centro del astronauta | devuelve la placa (`servicio__visual`), nunca la imagen | igual | n/d | n/d |

Detalles:
- La caja de la imagen incluye márgenes transparentes; lo que se ve sobresalir es menos (unos 9 a 14 px, según el astronauta). En 390 px el hueco entre tarjetas es de 16 px: la caja pisa unos 10 px la tarjeta de arriba, pero solo su relleno inferior (28 px), nunca su texto (0 solapes medidos).
- Con `reduce`: 0 animaciones activas (se midió en 390 px); la pose con `scale`, `translate` y sobresalir queda fija, porque es una pose y no movimiento.
- El hero flotante (panel de 440 px) sube entre 4 y 16 px sin escalar; sube hasta el espacio del `padding-top` del hero (40 a 72 px). Rectángulo del panel y del H1 idéntico en t = 0 y t = 3,5 s.
- Recorte: con `overflow: hidden` en la tarjeta no se puede sobresalir; hay que quitarlo y mover el recorte a la placa. No hace falta `clip-path`. Si se quisiera recortar un lado, `clip-path: inset(-30px 0 0 0)` en la placa permite sobresalir solo hacia arriba.
- Riesgos: (1) la sombra y el borde de la tarjeta ya no recortan al astronauta, así que no se debe rotar por encima de ±2°; (2) en la tarjeta de la fila 2, el astronauta cubre el borde inferior de la de arriba, a propósito; (3) si el equipo cambia el hueco entre tarjetas por menos de 12 px habría que bajar el `translate` base de −9 px.
- WebKit de Playwright no decodifica AVIF en Windows: las imágenes salieron como icono roto en las capturas de WebKit, pero las medidas de layout y la renderización de las animaciones no dependen de eso. Hay que mirar el sitio en un Safari real.

## 4. Evidencia visual

Carpeta: `C:/dev/sitios/since-web/_plans/material/capturas-diseno/astronautas/`. Fotogramas deterministas (20 por segundo, 5 s) con Chromium aparte de Playwright, sin tocar el Chrome de Julián. Todo pesa menos de 270 KB. Cada animación tiene MP4 a 390 y a 1440 px (muestran hero y tarjeta), captura fija, y en 390 un GIF del hero y otro de la tarjeta (10 fps, 5 s, 55 a 200 KB). El MP4 es H.264 y suena a pocos KB; el GIF es para pegar en un chat.
Los MP4 muestran 5 s: el de órbitas es parte de un bucle de 16 s.

## 5. Recomendación (ordenada; el jurado decide la firma)

| Puesto | Opción | Papel posible | Motivo |
|---|---|---|---|
| 1 | 2 Órbitas de canales | Firma del hero | La que más se nota y la que mejor dice «agencia que mueve todos los canales»; usa el astronauta como centro; 1,2 KB; las fichas pasan por detrás y por delante. Cuidado: las letras no son logos de marca |
| 2 | 5 Constelación que forma una gráfica | Firma del hero (alternativa) o de la sección de cifras | Une el tema espacial con el crecimiento, es la más ligera de las seis y no se parece a nada ya usado en otros sitios. Se nota menos a 390 px |
| 3 | 1 Gráfica que sube | Apoyo en la tarjeta de publicidad (o firma si Julián la quiere) | Es la idea de Julián y se entiende sola. Roce de forma con barras de juli; difiere porque es una curva |
| 4 | 4 Likes y avisos | Apoyo en la tarjeta de redes sociales | Metáfora literal del servicio; tamaño pequeño en móvil |
| 5 | 6 Cursor, clic y mapa de calor | Apoyo en la tarjeta de páginas web y tiendas | Cuenta el recorrido visitante a conversión; se puede medir junto al clic real del botón |
| 6 | 3 Radar de audiencia | Apoyo en la tarjeta de posicionamiento web | Buena para «lo que ya buscan te encuentran»; la menos original |
| 7 | 16 Conversación de WhatsApp | Apoyo en el cierre de la página, junto al CTA | El CTA real de Since es WhatsApp; no prototipada |
| 8 a 15 | 11, 9, 7, 8, 10, 12, 14, 15 | Reserva | Buenas ideas sin prototipo; 11 es la mejor si se quiere una firma atada al scroll |
| 16 a 17 | 17 Barras de inversión y 13 Pulso de engagement | Evitar | Se parecen a firmas ya usadas (barras de juli y de Magnetic) |

Una página no debe llevar las seis a la vez: presupuesto de una firma y 2 o 3 apoyos. Propuesta para llevar al jurado: firma del hero con 2 o 5; apoyos en las tarjetas con 4, 1 y 6 (y 3 si hay cuatro tarjetas con animación, que aun así es mucho: se puede dejar una tarjeta sin).

## 6. Hecho, verificado y pendiente

**Hecho:** informe, `prototipo.html` y evidencias en la carpeta `astronautas/`.

**Evidencia:** las medidas de la sección 3 (scripts en la carpeta temporal de la sesión, no entregados); tamaños de CSS por animación; capturas de Chromium en 390 y 1440 px de las seis y de WebKit en 390 px de cuatro.

**Verificado:** CLS 0; rectángulos idénticos en dos momentos; sin desborde en 1440, 390 y 320 px; `reduce` deja 0 animaciones; fuera de pantalla las animaciones quedan en pausa (`paused`) y la visible en `running`; el centro del astronauta no recibe clics; solo `transform` y `opacity` en lo que se mueve (con una excepción: `z-index` de las fichas de órbitas, que cambia discretamente).

**Sin verificar:** LCP e INP (no se corrió `auditar`); fotogramas por segundo en un móvil de gama baja; Safari real (el WebKit de Playwright mostró las animaciones bien, pero sin AVIF); pulsación con teclado (las capas son decorativas y no reciben foco); el texto de las fichas de órbitas «G, M, T, in», que es una letra y no un logo; cómo se ve en otros astronautas de la carpeta `img/` fuera de los cinco usados.

**Pendiente o bloqueado:** la firma la decide el jurado `jurado-animaciones` al maquetar; Julián decide si las fichas de órbitas llevan los logos reales de cada red; el CSS final debe entrar al tema `since-tema` para los tres países. Si una animación lleva eventos GA4, solo la 5 y la 6 se podrían medir (con el clic al botón real), el resto es decorativo y no necesita evento.

## 7. Mejoras propuestas

- A `interactividad-wow-seo`: documentar el truco de la «tapa deslizante» para dibujar una línea con solo `transform`, y las unidades `cqw` dentro de un `container-type: inline-size` para que una animación escale entre placas de tamaños distintos.
- A las reglas del equipo: Playwright WebKit en Windows no decodifica AVIF; para probar Safari hay que comparar con un PNG o usar otro formato en la prueba.
- Al sitio: el `ffmpeg` completo no está en el PC; se usó el de `apps/remotion-reels`, que no trae los filtros `crop` ni `fps` (los GIF se recortaron con Pillow). Conviene instalar uno completo si se van a editar más videos.
