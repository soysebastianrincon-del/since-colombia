# 2026-10-07 — Revisión de la landing de Houston antes de indexar

Página: `/agencia-marketing-digital-houston/` (creada por Julián, commit `6409638`). Revisión pedida por Sofi; hecha en local (`jekyll serve`, http://127.0.0.1:4000) con vista móvil de 390 px.

## Cambios

- **Caso Haskell con cifras que contradecían el post enlazado.** La landing decía "ROAS promedio de 5,1x, 22 leads cualificados al día, USD 64.760 en ventas" y "cerraba el 80% de sus ventas por WhatsApp", pero enlaza a `/blog/caso-haskell-venezuela/`, cuya tabla de métricas finales dice ROAS 8,2x, USD 120.120 y 290 leads en 6 meses, y que el 95% de los clientes prefería WhatsApp. Se reescribió el párrafo usando solo lo que el post enlazado afirma en su título y resumen: ROAS de 5x y más de 20 leads cualificados al día; y "casi todos sus clientes preferían cotizar por WhatsApp". No se inventó ninguna cifra.
- **Grid de servicios.** La landing tenía 4 tarjetas dentro de `.text-left.flow` y 1 fuera; las demás páginas de ciudad (ej. Cali) usan 1 tarjeta + `.flow` con 3 + 1 tarjeta. Se sacó "Google Ads en español en Houston" antes del `.flow` para igualar la maquetación.
- **`/ciudades/`**: el grid automático (`site.pages` con `ciudad`) metía Houston bajo el H1 "Marketing digital por ciudad en Colombia". Ahora el grid de Colombia filtra `geo_region == nil` y se añadió la sección "Marketing digital en español fuera de Colombia" con las páginas que sí tienen `geo_region`. Esto además le da a Houston su primer enlace interno entrante. `last_modified_at` de `/ciudades/` → 2026-10-07 (cambio real de contenido).

## Verificado en local

- Title, H1, `robots: index, follow`, canonical absoluto correcto, en `sitemap.xml`.
- JSON-LD parsea sin errores: `Organization/ProfessionalService`, `WebSite`, `WebPage`, `Service` (areaServed City Houston → Country Estados Unidos, geo 29.7604/-95.3698) y `FAQPage` con 4 preguntas.
- Móvil 390 px: sin scroll horizontal; CTA "Cotiza por WhatsApp" de 249×50 px visible en el primer pantallazo con mensaje prellenado de Houston; precios (USD 800/mes, pauta USD 500–1.500, mes a mes) coherentes en excerpt, bloque 3, sección de precios, FAQ y meta description.
- Todos los enlaces internos de la página responden 200.

## Pendiente

- El formulario de Kommo no carga en local (es un script externo con lazy-load); confirmar en producción que aparece en la sección "Cotiza".
- **Inconsistencia previa del caso Haskell en el sitio** (no es de Houston): `caso-haskell-venezuela` dice 5x en el título y 8,2x / USD 120.120 en la tabla; `marketing-digital-venezuela`, `agencia-de-marketing-digital-caracas`, `marketing-empresas-b2b` y `marketing-b2b-estrategias-leads-cualificados` dicen 5,1x / USD 64.760 / 22 leads diarios. Julián debe confirmar cuáles son las cifras reales para unificarlas.
- Tras el deploy: Rich Results Test (solo validará FAQ; `Service` no es tipo de resultado enriquecido de Google → validar en validator.schema.org) y solicitar indexación en GSC.
