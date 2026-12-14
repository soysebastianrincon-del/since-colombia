# 2026-10-07 — Refuerzo de la página de Caracas y enlace a Houston (punto 7)

Página: `/blog/agencia-de-marketing-digital-caracas/` (`_posts/2026-05-28-agencia-de-marketing-digital-caracas.md`). Visto bueno de Sofi: 2026-10-07.

## Datos de partida (Search Console, propiedad URL-prefix, últimos 3 meses al 2026-10-04)
- 37 clics · 4.030 impresiones · CTR 0,9 % · posición media 13,4 · 179 consultas.
- Venezuela: 14 clics / 2.436 impresiones. España 59, México 35, EE. UU. 25 impresiones.
- Consultas con más impresiones: "agencia de marketing" (283, pos. 16,7), "agencia de marketing digital en venezuela" (250, pos. 21,6), "agencia de marketing digital" (222, pos. 13,1), "agencia de marketing caracas" (98, pos. 11,7), "agencia de marketing en caracas" (85, pos. 10,8), "agencia de marketing digital en caracas" (78, pos. 9,8), "agencias de marketing en caracas" (58, pos. 10,5, 3 clics), "agencia digital caracas" (55, pos. 6,9), "agencias de publicidad caracas" (54, pos. 14,9), "agencia de branding en caracas" (38, pos. 14,4), "mejor agencia de marketing en caracas" (27, pos. 10,3).
- Sin canibalización: para consultas con "caracas" solo rankea esta URL (`/blog/marketing-digital-venezuela/` tuvo 1 impresión, pos. 94).
- La página está en el borde de la primera página (pos. 10–12) para el clúster "agencia de marketing en Caracas": el objetivo es subirla al top 10.

## Cambios
1. **Cifras del caso Haskell alineadas con el caso enlazado.** Decía "ROAS 5.1x, 22 leads diarios, USD $64,760, cerraban el 80% de sus ventas por WhatsApp". El caso (`/blog/caso-haskell-venezuela/`) solo confirma ROAS 5x y 20+ leads diarios (título y resumen), CTR Meta Ads 4,1 % (tabla) y que el 95 % de sus clientes prefería WhatsApp. Se dejaron solo esas. Mismo criterio que en la landing de Houston. Se quitó "(industria: 1-1.5%)" por no tener fuente.
2. **Datos sin fuente fuera.** "Caracas concentra el 40% del PIB" (resumen e intro) → "principal centro económico y corporativo de Venezuela". "En Caracas, el 95% de las transacciones comerciales digitales pasan por WhatsApp" era el dato de los clientes de Haskell atribuido a toda la ciudad → ahora se atribuye a Haskell.
3. **Sección nueva "Cómo elegir una agencia de marketing digital en Caracas"** (5 criterios). Cubre la intención de "mejor agencia de marketing en caracas", "agencias de publicidad caracas" y enlaza a `/servicios/branding/` (consulta "agencia de branding en caracas").
4. **Sección nueva "Si también vendes a clientes hispanos en Estados Unidos"** con enlace a `/agencia-marketing-digital-houston/` (anchor: "agencia de marketing digital en Houston"). Es el primer enlace contextual a Houston desde un post. Houston ya enlazaba a Caracas, así que el enlace queda en ambos sentidos.
5. **FAQ al front matter** (`faq` + `faq_visible: true` + `faq_titulo`), como en los otros posts con FAQ: mismo texto, ahora se pinta con `<h2>`/`<h3>` desde `post.html` y genera `FAQPage` en `_includes/schema.html`. Antes eran negritas sin schema.
6. `last_modified_at`: 2026-07-10 → 2026-10-07 (cambio real de contenido).

Sin cambios: title, description, H1, URL, imágenes.

## Verificación
- Front matter YAML parsea (5 preguntas). Los destinos de los enlaces nuevos existen (`agencia-marketing-digital-houston.html`, `_servicios/branding.html`).
- No se pudo compilar con Jekyll en esta sesión (el servidor local no estaba encendido). Pendiente revisar en `http://127.0.0.1:4000/blog/agencia-de-marketing-digital-caracas/`.

## Pendiente
- Tras el deploy: Rich Results Test (FAQ) y solicitar indexación de Caracas y Houston en GSC.
- Medir en GSC a 28 días la posición del clúster "agencia de marketing (digital) en Caracas" (base: 9,8–11,7).
- Sigue abierta la inconsistencia de cifras de Haskell en `marketing-digital-venezuela`, `marketing-empresas-b2b` y `marketing-b2b-estrategias-leads-cualificados` (ver log de Houston).
