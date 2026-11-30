# Plan de enlazado interno de agenciasincemarketing.com

Versión 2 (2026-11-07). Sustituye a una copia del plan de SR Expertos en Piel. Método completo: skill `metodo-web`, `references/03-arquitectura.md` §6. Dueños de keyword por URL: `_plans/estrategia/2026-09-28-mapa-keywords-subtitulos.md` (actualizar: aún cita `/publicidad-digital-cali/` y `/publicidad-digital-medellin/`, que ahora son `/marketing-digital-*/`).

## Recorrido: artículo → servicio o sector → contacto

- 6 servicios en `/servicios/<slug>/`, listados en el hub `/servicios/` (agente IA incluido desde 2026-11-07).
- 11 páginas de ciudad (`ciudad:` en front matter, hub `/ciudades/`) y 10 de sector (`sector:`, hub `/sectores/`).
- Cada artículo declara `related_services` y enlaza en el texto a un solo servicio o sector como destino principal, con su keyword como ancla, más 1–2 artículos hermanos. Mínimo 3 enlaces internos por artículo.
- Si el artículo nombra una ciudad o un sector con página propia, enlaza esa página donde sea verdad.

## Enlaces automáticos (no se escriben a mano)

| Dónde | Qué enlaza | Archivo |
|---|---|---|
| Artículo | 3 relacionados: primero los que comparten `related_services`, luego la categoría; rotan desde la posición del artículo (estables entre builds) | `_includes/blog-related-posts.html` |
| Artículo | Tarjetas de los servicios de `related_services` | `_layouts/post.html` |
| Servicio | Los 3 servicios siguientes, rotando | `_layouts/servicios.html` |
| `/sectores/` y `/ciudades/` | Toda página con `sector:` o `ciudad:` | `sectores.html`, `ciudades.html` |

Los conteos de enlaces se hacen sobre el `_site` construido: los bloques anteriores no aparecen en un grep del código.

## Formato de enlace

`[ancla]({{ '/ruta/' | relative_url }} "Título descriptivo")`. Nunca "ver más" ni "clic aquí". Los `title` existentes no se quitan. WhatsApp y teléfono solo desde includes. Este repo va en LF: editar con Python (`newline="
"`), no con la herramienta Edit.

## Desde dónde enlazar: Search Console

```
uv run --script ~/.claude/skills/metodo-web/scripts/enlazado-gsc.py . --propiedad https://agenciasincemarketing.com/ --marca since --salida <carpeta>
```

Lista las páginas en posición 4–20 con pocos enlaces entrantes y las páginas que ya tienen impresiones para su keyword: se enlaza desde esas.

## Pendientes (2026-11-07)

- Sin artículo que hable de la ciudad: `/marketing-digital-barranquilla/` (1.754 impresiones, posición 30) y `/publicidad-digital-villavicencio/` (491, posición 8,5).
- Sectores con 3–5 enlaces: constructoras, clínicas, colegios, ecommerce.
- `/blog/optimizacion-resultados/`: categoría sin artículos.
- `_posts/2025-10-08-agencia-marketing-digital-guayaquil-ecuador.md` tiene canonical hacia agenciamarketingecuador.com.
