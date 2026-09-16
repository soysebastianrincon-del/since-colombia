# 2026-08-07 — Limpieza de plans/ + schema multipaís + creación del sistema de historial

## Contexto
Auditoría completa de `plans/` (16 documentos) para saber qué estaba implementado, qué faltaba, y qué era basura/duplicado. Auditoría hecha con un subagente que leyó todos los .md y los comparó contra el estado real del repo (`index.html`, `_posts/`, `_servicios/`, `_includes/schema.html`, `AGENTS.md`, git log).

## Qué se hizo

**Limpieza:**
- Borrado `plans/03_ESTRATEGIA_SEO_OPTIMIZADA.md` (copia corrupta/mojibake de `03_ESTRATEGIA_SEO_COMPLETA.md`, byte por byte el mismo contenido).
- Borrado `plans/10_PROMPT_OPTIMIZADO.md` (versión con clientes inventados — "Cartagena Birding Festival", "Insoluciones Tunja", "KanduArte Bogotá" — que no existen en ningún otro documento ni en el sitio real; parece un borrador abandonado).
- Borrado `plans/Diseño sin título.png` (imagen de 3.9MB sin relación con ningún plan).
- Borrado `plans/temas/colombia_backup.csv` (duplicado casi idéntico de `colombia.csv`).
- Borrado `autor/julian-franco.html.tmp.9324.a4b9aca49eae` (archivo temporal huérfano de una edición anterior).

**Schema multipaís (`plan-mejora-schema.md`, Fase 3):**
- `_includes/schema.html`: agregado `areaServed` (Colombia, Ecuador, Venezuela, Panamá) al bloque `Organization`.
- `_includes/schema.html`: agregados dos `ContactPoint` nuevos (Ecuador con `site.telefono_ec`, Venezuela con `site.telefono_ve`), además del de Colombia que ya existía. Panamá no tiene `ContactPoint` propio porque no existe ningún teléfono de Panamá registrado en `_config.yml` ni en el sitio — se dejó fuera para no inventar un dato.
- `_includes/schema.html`: el campo `BlogPosting.author` dejó de ser un string plano y ahora enlaza por `@id` a la página de autor correspondiente (`/autor/sebastian-rincon/#person` o `/autor/julian-franco/#person`) usando un `case` de Liquid sobre `page.author`. Si el autor no está mapeado, cae a un `Person` inline con solo el nombre (fallback seguro, no rompe si se agrega un autor nuevo sin actualizar el mapeo).
- `autor/sebastian-rincon.html` y `autor/julian-franco.html`: se agregó `"@id": "{{ site.url }}/autor/<slug>/#person"` al bloque `Person` existente, para que el enlace desde `BlogPosting.author` resuelva a una entidad real del `@graph`.

**Verificación:** no hay Jekyll/Ruby con gems instaladas en este entorno (sin acceso a rubygems.org), así que no se pudo hacer `jekyll build` real. Se verificó balance de tags `{% if/elsif/else/endif %}` y balance de llaves `{ }` en el archivo final — ambos correctos. Recomendado: correr `bundle exec jekyll build` localmente o en CI antes de deploy para confirmar que renderiza sin errores, y validar el JSON-LD resultante en el [Rich Results Test de Google](https://search.google.com/test/rich-results) sobre una página de post real después del deploy.

**Sistema de historial:** se creó `plans/history/` con este log y `ESTADO_ACTUAL.md` (ver ese archivo para el detalle de qué se decidió y por qué). Se referenció desde `.claude/CLAUDE.md`.

## Qué falta (ver ESTADO_ACTUAL.md para el detalle completo)
- Las 10 páginas de sector BOFU (`plan-contenido-embudo-cliente.md`) — el hueco de contenido más grande, no se tocó en esta sesión.
- MOFU de dudas profundas (dinero, agencia vs. interno, control/confianza).
- Pilares de autoridad (3 guías ancla).
- Schema `Service` por sector y `geo`/`ProfessionalService` por ciudad (Fase 4 de `plan-mejora-schema.md`), pendiente de las páginas de sector.
