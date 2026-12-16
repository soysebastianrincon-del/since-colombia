# Animaciones e interacciones: fichas (skill interactividad-wow-seo)

Registro de since-web. El movimiento común del tema (`.aparece`, pasos, pie, panel de paquetes) vive en la capa `movimiento` de `since-tema`; aquí va lo que se decide para este sitio. Todo deja el estado final visible sin JS y con `prefers-reduced-motion: reduce`.
Antecedente de la marca: en since-mexico (`_plans/animaciones.md`, 2-dic) el tilt 3D quedó descartado en una lista general; en Colombia se usa porque Julián pidió un modelo de 21st con sus animaciones (2026-12-16).

### Tarjetas de precios en movimiento (paquetes y tarifas), 2026-12-16
- Referencia: 21st Pricing Plan Tilt 46292 (https://21st.dev/@vovalopuh13/components/pricing-plan-tilt), reescrito sin React ni framer-motion en `since-tema` v0.11.7 (`_sass/since/precios.css`, `assets/tema/precios.js`).
- Objetivo: conversión. El plan destacado (efecto de compromiso) se lleva la mirada con la luz del borde, y la tarjeta que responde al mouse invita a leerla hasta el botón.
- Patrón:
  - luz que recorre el borde del destacado (`@property --giro` y `conic-gradient` con máscara, 6 s en bucle, solo en esa tarjeta y solo mientras se ve: `precios.js` le pone `.en-vista` con un IntersectionObserver): Nivel 1 con encendido en JS;
  - con mouse desde 900 px, inclinación 3D de hasta 5°, elevación de 6 px y brillo en el destacado, con vuelta a reposo en 0,25 s (`precios.js` pone `--rx`, `--ry`, `--gx` y `--gy` con `requestAnimationFrame`): Nivel 2.
- Presupuesto de interacción: luz e inclinación son una sola micro-interacción de apoyo sobre el bloque de precios. Las páginas de servicio ya tenían su firma (piezas del hero) y el movimiento común del tema (`.aparece`, pasos, pie, carrusel, cruce de paneles); por eso quedó fuera la cascada de ítems del modelo (revisión de eq-revisor, 2026-12-16).
- Descartado del modelo: el selector mensual/anual y los dígitos que ruedan (Since no tiene precio anual, y su sello «Save» es un descuento, que este sitio no usa); la selección con atenuado de los otros planes (el botón va directo a WhatsApp); la cascada de ítems (presupuesto); el brillo en las tarjetas claras (sobre el papel se veía como una mancha gris).
- Métrica: clics en los botones de cada plan por `data-location` (`plan-redes-*`, los de Ads, branding y web) en GA4, 28 días antes y después del despliegue, cruzados con `_plans/registro-cambios-seo.md`.
- Presupuesto: `precios.css` 1,3 KB y `precios.js` 0,9 KB con gzip, solo en las páginas con `css: [precios]`; el script sale una vez por página. La luz pausada fuera de pantalla no suma recálculos; los ~120 recálculos cada 2 s que se miden arriba en redes, Ads y branding son del botón flotante de WhatsApp y de las piezas del hero, que ya estaban.
- Plan B: sin JS, en táctil o con movimiento reducido, las tarjetas quedan quietas con todo el contenido; si empeora el INP o el CLS, se quita `precios.js` y queda la parte de CSS.
