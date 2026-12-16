# Safari: animaciones de scroll movidas por JavaScript

> Estado: en curso
> Director: web · Creada: 2026-12-16 · Sitio: since-web
> Tamaño: pequeno

## Pedido

Julián: «las animaciones en mac mini en safari se ven mal», con dos capturas de Safari: arriba del todo se veía el final de la portada sobre el H1, y preguntas frecuentes ya en pantalla seguían en gris. Eligió que en Safari las animaciones las mueva JavaScript en vez de apagarlas. Plan aprobado: `planes/2026-12-16-safari-animaciones-de-scroll-con-js-plan.md`.

## Terminado significa

- [x] En WebKit, el avance de cada animación con el script coincide con el CSS nativo (≤ 0,02) en home, servicios, nosotros y contacto, a 1440 y 390 px · evidencia: diferencia máxima 0,003 (Playwright WebKit 27.2 sobre el build local con since-tema v0.11.9)
- [x] Bajar y subir con la rueda deja el H1 visible y la frase final oculta arriba; FAQ visibles opacas · evidencia: h1=1, fraseFinal=0 al volver; FAQ [1,1,1,1]
- [x] Chrome y Edge sin cambios; con «reducir movimiento» nada escondido · evidencia: Chromium sigue con 317 animaciones nativas; WebKit reduce: 0 animaciones, 0 elementos invisibles
- [x] Coste por cuadro p95 ≤ 2 ms · evidencia: p95 2 ms en la home y 1 ms en servicios (WebKit sin pantalla); la medición completa tarda 30-64 ms y solo corre al cargar o al cambiar el alto
- [x] Tema v0.11.9 y Gemfile de since-web subidos · evidencia: etiqueta v0.11.9 (e38dfff) y since-web c39dba0 en main; Cloudflare sirvió scroll-safari.js a los ~70 s, idéntico al del tema; en vivo, WebKit con H1 visible arriba y FAQ opacas
- [ ] Probado en Safari del Mac mini · bloqueado: solo se puede en un Mac (WebKit de Windows no tiene el camino con fallos de Safari) · destraba: Julián

## Reparto

- [x] 1 · sesión principal · escritor · `assets/tema/scroll-safari.js` en since-tema (commit e38dfff, etiqueta local v0.11.9) → `since-tema/assets/tema/scroll-safari.js`

## Bitácora

- 2026-12-16 13:45 · director · orden creada
- 2026-12-16 · director · el tema pasó de v0.11.4 a v0.11.8 mientras se trabajaba (otra sesión); el cambio quedó encima como v0.11.9. La línea 0.9 ya no está en vivo en since-web, así que no hubo v0.9.8.
- 2026-12-16 · director · Julián pidió subirlo directo a `main` en vez de la vista previa. Tema: rama y etiqueta v0.11.9 en GitHub (e38dfff). since-web: Gemfile en v0.11.9, build correcto con el Gemfile real; testimonios y home coinciden con el CSS nativo de WebKit (máx. 0,004).
