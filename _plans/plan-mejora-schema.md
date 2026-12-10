# Plan de Mejora de Datos Estructurados (Schema.org)

> **Estado 2026-09-03:** plan histórico/superado como lista de ejecución. Las correcciones críticas previas ya estaban resueltas y en esta sesión se añadió `ProfessionalService`, `Service`, `geo` y `areaServed` por página de ciudad. La fuente vigente de seguimiento es `../../pendientes-since-colombia-sep2026.md`.

> Auditoría del estado actual y plan de acción priorizado. El objetivo no es "poner más schema", sino **un grafo de entidades limpio, sin duplicados ni conflictos, mantenible desde una sola fuente**, que apoye SEO local multi-país, E-E-A-T y la nueva estrategia de contenido por sectores.

---

## 1. Cómo está implementado hoy

Hay **dos capas de schema que se pisan entre sí**:

1. **Centralizada** — [_includes/schema.html](../_includes/schema.html), incluida en el `<head>` de **todas** las páginas vía [_includes/head.html:236](../_includes/head.html#L236). Emite un `@graph` con:
   - `Organization` + `LocalBusiness` (con `@id` `#organization`)
   - `WebSite` (con `@id` `#website`)
   - Condicional según `page.layout`: `BlogPosting` (post) · `Service` + `WebPage` + `BreadcrumbList` (servicios) · `WebPage` + `BreadcrumbList` (resto).

2. **Inline, copiada a mano** en ~20 páginas (servicios, ciudades, `gracias.html`). Cada una vuelve a emitir su **propio** `@graph` con `Service`, `FAQPage`, `OfferCatalog`/`Offer`, `BreadcrumbList`, `WebPage`, e incluso `Product` + `AggregateRating`.

Conteo de tipos en el sitio: 42 `Question`, 10 `FAQPage`, 14 `Service`, 18 `Offer`, 7 `Organization`, 4 `WebPage`, 3 `BreadcrumbList`, 1 `Product`, 1 `AggregateRating`.

**Consecuencia de fondo:** en una página de servicio conviven **dos `Service`, dos `WebPage`, dos `BreadcrumbList` y dos `Organization`** (la del include + la inline), muchos sin `@id` consistente, por lo que Google no puede deduplicarlos. Es la raíz de casi todos los problemas de abajo.

---

## 2. Problemas detectados (ordenados por severidad)

### 🔴 Críticos — corregir ya (dañan o arriesgan indexación)

1. **`@id` a un dominio ajeno (bug de copy-paste).** En [_servicios/branding.html](../_servicios/branding.html) el `WebPage.about` apunta a `https://revisemos.com/branding#service`. Rompe el enlazado de entidades y filtra otro proyecto. Hay que auditar **todos** los inline por referencias a `revisemos.com` u otros dominios.

2. **`AggregateRating` falso / riesgoso.** [_servicios/creacion-paginas-web.html:367](../_servicios/creacion-paginas-web.html#L367) declara `ratingValue: 5`, `reviewCount: 47` **sin nodos `Review` reales ni reseñas verificables**, y colgado de un `@type: Product` (tipo equivocado para un servicio). Esto viola las políticas de reseñas de Google y expone a **acción manual por spam**. Quitar hasta tener reseñas reales y verificables.

3. **`priceValidUntil: "2025-12-31"` vencido** (hoy es 2026-06-16) en los 3 `Offer` de branding. Un `Offer` con fecha pasada se marca inválido en Search Console. Si se mantienen precios, la fecha debe ser dinámica/futura.

4. **Duplicación de entidades por doble capa.** Service/WebPage/Breadcrumb/Organization emitidos dos veces por página, con `@id` inconsistentes (unos con `#organization`, otros como `Organization` suelto sin `@id`). Google ve entidades en conflicto.

### 🟠 Altos — limitan resultados y coherencia

5. **`@id`/URL inconsistentes.** El `Service` de branding usa `@id` `.../branding#service` y `url` `/branding`, pero la ruta real (según CLAUDE.md) es `/servicios/branding/`. Mismo problema con breadcrumb `/servicios` vs `/servicios/` del include. URLs canónicas y `@id` deben coincidir exactamente con las reales.

6. **`LocalBusiness` incompleto → sin rich result.** Falta `image`, `priceRange`, `geo`, `streetAddress`/`postalCode` (solo hay `addressLocality` + `addressCountry`). Sin esos campos no genera resultado enriquecido y, sin sede física atendiendo público, conviene migrar a `ProfessionalService`/`Organization` en vez de `LocalBusiness`.

7. **Negocio multipaís modelado como solo-Colombia.** El sitio opera CO/EC/VE/PA y tiene teléfonos `+593…` y `+584…`, pero el schema solo declara un `telephone` CO, un `contactPoint` CO y `areaServed: Colombia`. Se pierde señal geográfica de Ecuador, Venezuela y Panamá.

8. **`BlogPosting` con E-E-A-T débil.** El `author` es solo un string; no hay entidad `Person` con `@id`, `url`, ni `sameAs` (LinkedIn). Además [_layouts/post.html:43](../_layouts/post.html#L43) declara un `Person` en **microdata** aparte, no enlazado al JSON-LD. Dos representaciones del autor sin conectar.

9. **Páginas de ciudad desaprovechadas (la mayor oportunidad local).** Las `publicidad-digital-[ciudad].html` (layout `general`) solo reciben del include un `WebPage` + `Breadcrumb` genérico, y añaden inline únicamente un `FAQPage`. No hay `Service` con `areaServed: City`, ni `geo`, ni señal de servicio local — justo lo que da fuerza al SEO de intención local.

### 🟡 Medios — eficiencia y futuro

10. **FAQPage como estrategia central ya no rinde rich result.** Desde 2023 Google solo muestra FAQ enriquecido para sitios gov/salud autorizados. Las 10 `FAQPage` siguen siendo útiles para **LLMs/AI Overviews y comprensión semántica**, pero no hay que tratarlas como fuente de estrellas/acordeón en SERP.

11. **Mantenibilidad: JSON copiado a mano en 20+ archivos.** Es la causa directa de los bugs 1–3 (typos, fechas vencidas, drift). No existe fuente única de verdad ni data files.

12. **Imágenes con dimensiones hardcodeadas** (1200×630, 1920×1080) que no siempre corresponden a la imagen real declarada.

---

## 3. Principios de la mejora

- **Una sola fuente de verdad.** Todo el schema sale de includes parametrizados + data files (`_data/`), nunca copiado a mano en cada página.
- **Grafo único por página con `@id` estables.** Un solo `@graph`; cada entidad con `@id` canónico (`#organization`, `#website`, `<url>#service`, `<url>#webpage`, `#person-sebastian`) para que todo enlace y deduplique.
- **`@id` = URL real.** Coinciden con la ruta canónica final (con su trailing slash).
- **Arreglar antes de ampliar.** Primero se eliminan duplicados y bugs; recién después se añaden tipos nuevos.
- **Solo schema verificable.** Nada de reseñas/ratings inventados ni ofertas con datos falsos.

---

## 4. Plan por fases

### Fase 1 — Correcciones críticas (esta semana)
- [ ] Eliminar el `AggregateRating` de [creacion-paginas-web.html](../_servicios/creacion-paginas-web.html) y cambiar `Product` → `Service`.
- [ ] Corregir el `@id` `revisemos.com` en branding y **grep global** de dominios ajenos en todos los inline.
- [ ] Quitar/automatizar `priceValidUntil`; decidir si se exponen precios en schema (recomendado: solo `priceRange` a nivel Organization, sin `Offer` con fecha).
- [ ] Auditar con Rich Results Test las páginas tipo (1 servicio, 1 ciudad, 1 post, home) para inventario de errores/warnings actuales.

### Fase 2 — Consolidar arquitectura (de-duplicar)
- [ ] Definir que **`schema.html` es el único emisor del grafo base** (Organization, WebSite, Person, WebPage, Breadcrumb).
- [ ] Mover el contenido específico (Service, Offer, FAQ) de los inline a **parámetros de frontmatter / data files**, y que `schema.html` los renderice condicionalmente. Borrar los `<script ld+json>` inline de las 20+ páginas.
- [ ] Crear `_data/servicios.yml` (nombre, @id, serviceType, areaServed, precio_rango, faqs) y `_data/ciudades.yml` (ciudad, geo, faqs).
- [ ] Unificar todos los `@id` y breadcrumbs con la URL canónica real.

### Fase 3 — Enriquecer entidades y E-E-A-T
- [ ] Modelar `Organization` (o `ProfessionalService`) completa: `image`, `priceRange`, `sameAs` validado, `areaServed` multi-país (CO/EC/VE/PA), y un `contactPoint` por país con su teléfono.
- [ ] Crear entidad `Person` única para el autor (Sebastián Rincón) con `@id`, `url`, `jobTitle`, `sameAs` (LinkedIn), y enlazar `BlogPosting.author` a ese `@id`. Eliminar el microdata `Person` suelto de [post.html](../_layouts/post.html) o alinearlo.
- [ ] `BlogPosting`: añadir `mainEntityOfPage`, `dateModified` real (usar `last_modified_at`), `publisher` enlazado, `inLanguage`, y `image` con dimensiones reales.

### Fase 4 — Nuevas oportunidades (alineadas con el plan de contenido por sectores)
- [ ] **Páginas de sector** (salud, inmobiliaria, B2B, etc. del plan de embudo): `Service` con `serviceType` del sector + `areaServed` + `audience` (`Audience.audienceType` = el gremio) + `FAQPage` con las dudas profundas → ideal para AI Overviews.
- [ ] **Páginas de ciudad**: `Service`/`ProfessionalService` con `areaServed: {City + geo}` y `provider` enlazado a `#organization`. Convierte cada ciudad en señal local fuerte.
- [ ] **Testimonios reales**: si se recopilan reseñas verificables (los `testimonios` del frontmatter), modelar `Review` individuales con autor real → habilita `AggregateRating` legítimo.
- [ ] **`OfferCatalog` a nivel Organization**: catálogo de servicios enlazado, en vez de Offers con precio por página.
- [ ] Evaluar `BreadcrumbList` autogenerado por la jerarquía de URL (un solo include).

---

## 5. QA y validación (proceso permanente)
- Validar cada plantilla en **Rich Results Test** y **Schema Markup Validator** antes de desplegar.
- Revisar el informe de **Mejoras / Datos estructurados de Search Console** mensualmente (errores, ítems válidos por tipo).
- Checklist por plantilla: ¿un solo `@graph`? ¿`@id` = URL canónica? ¿sin entidades duplicadas? ¿sin precios/ratings no verificables? ¿`dateModified` real?

---

## 6. Priorización

| Prioridad | Acción | Por qué |
|---|---|---|
| **1** | Quitar AggregateRating falso + `Product`→`Service` | Riesgo de penalización manual. |
| **2** | Arreglar `@id` de dominio ajeno + auditoría de typos | Rompe el grafo y filtra otro dominio. |
| **3** | Eliminar duplicación (Fase 2: una sola capa) | Causa raíz de conflictos y de futuros bugs. |
| **4** | Multi-país + Person/E-E-A-T | Señal geográfica y de autoría que hoy se pierde. |
| **5** | Schema por sector y por ciudad | Apalanca la nueva estrategia de contenido y el SEO local. |
| **6** | Review reales + VideoObject + OfferCatalog | Mejoras incrementales una vez la base esté limpia. |

---

## 7. Resumen ejecutivo
El schema actual **existe y es ambicioso, pero está duplicado y tiene bugs activos** (ID a otro dominio, rating inventado, ofertas vencidas) por haberse copiado a mano en 20+ archivos. La mejora se resume en tres movimientos: **(1) apagar incendios** (rating/typos/fechas), **(2) centralizar en una sola capa parametrizada** para que no vuelvan a aparecer, y **(3) enriquecer** con autoría (E-E-A-T), cobertura multipaís y schema por sector/ciudad que acompañe el plan de contenido por embudo.
