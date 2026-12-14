# 2026-09-17 — Fase 3: LCP, TBT y carga

Plan: `_plans/sofi/fase-3-lcp-tbt-carga.md` (eliminado al completarse; ver `_plans/history/informe-plan-seo-tecnico-since-2026-09-17.md`). Sin commit (Sofi hace commit al terminar las 4 fases).

## 3.1 Medición previa (PageSpeed Insights móvil, producción, 17-sep, código anterior)
| URL | LCP | TBT | CLS | Hallazgo |
|---|---|---|---|---|
| `/nosotros/` | 4,4 s | 260 ms | 1,004 | `lordicon.js`: **4.337 ms de CPU** (1.116 ms de script), 108 KB. GTM 488 ms. |
| `/blog/agencia-marketing-digital-guayaquil-ecuador/` | **8,0 s** | 60 ms | 0,918 | Hero `…guayaquil-ecuador.avif` 591 KB (sin variantes). |
| `/blog/crm-para-agencias-marketing-colombia/` | 3,3 s | 120 ms | 0,029 | FCP 0,9 s (el FCP ≈3 s del CSV no se reproduce: variación de laboratorio). |
| `/contacto/` | 5,6 s | 90 ms | 0,961 | Desglose LCP < 0,5 s → el retraso lo causa el re-render del CSS asíncrono (resuelto en Fase 2). Imagen `contacto-since.avif` 190 KB. |

TBT del CSV (8.430 ms en nosotros, 1.180 ms Guayaquil) no se reproduce hoy (260 / 60 ms), pero lordicon sigue siendo el mayor consumo de CPU del sitio.
Datos de campo (CrUX) del origen: LCP 1,7 s, CLS 0 (ver log de Fase 2). Search Console no se revisó (requiere cuenta del equipo).

## Causa principal del LCP del blog (confirmada)
Los heros de los posts se servían como **un único AVIF de 1920 px sin `srcset`**, de 300–808 KB, también en móvil. Las URLs de la tabla del CSV coinciden con los heros más pesados (Panamá 789 KB → LCP 7,4 s; Venezuela 808 KB → 7,2 s; empresas-marketing 791 KB → 7,2 s; SEO 756 KB → 6,7 s; influencers 764 KB → 6,7 s; Guayaquil 594 KB → 6,2 s…). Además `/blog/` y las categorías cargaban esos mismos 40 heros completos como miniaturas.

## Cambios
### Imágenes (3.4)
- **180 variantes nuevas** `-440/-768/-1024/-1440/-1920.avif` para los 36 heros de posts (Pillow `quality=50, speed=6`, sin ampliar). Revisión visual lado a lado: sin diferencia apreciable.
- `_includes/header.html` (post): `<img>` con `srcset` 440–1920w, `sizes="100vw"`, `fetchpriority="high"`, `decoding="async"`, `width/height`.
- `blog/index.html` (tarjetas): `-440` + `srcset` 440/768w + `decoding="async"`. `_layouts/categoria.html`: fondo `-768`. `_includes/blog-related-posts.html`: `-768` + `srcset` + `width/height`.
- 2 imágenes del cuerpo que eran el hero completo → variante `-1024` (sector 404 KB, cuánto-cuesta 307 KB).
- **Recompresión en su propio archivo** (mismas dimensiones, solo si baja > 20 %): 50 variantes de heros de ciudad/servicio (Cali, Bucaramanga, Bogotá, Manizales, Medellín, Tunja, Pereira, Zipaquirá, publicidad-ia, B2B) y 49 imágenes de contenido > 80 KB. Total 99 archivos: **22,5 MB → 4,8 MB**. Ej.: `publicidad-digital-medellin-440.avif` 189→28 KB, `-768` 396→59 KB; `contacto-since.avif` 190→24 KB.
  - ⚠️ Incidente corregido en la misma sesión: el primer intento recomprimió variantes de ciudad a partir del archivo base, que en Medellín es otra imagen (astronauta). Se restauraron las 45 variantes desde git y se recomprimieron sobre sí mismas. Verificación automática contra `HEAD`: diferencia media ≤ 3,2/255 y mismas dimensiones en las 45; revisión visual de Medellín-440, Cali-1920, Haskell y tabla de resultados (texto legible).
- Chequeo final: 2.164 referencias `/img/` en `_site/` → **0 archivos faltantes**.

### Scripts (3.2, 3.3)
- `/nosotros/`: `lordicon.js` ya no se carga con `defer` al inicio; se inyecta con `IntersectionObserver` (margen 300 px) cuando la sección de iconos se acerca. Verificado en local: antes del scroll no hay script ni `customElements.get('lord-icon')`; al acercarse se carga y los iconos renderizan (shadowRoot presente).
- `astronauts.js` solo en la portada (único lugar con `.space-services-individual`). Verificado: el controlador inicializa en `/`.
- Parallax de `#parallaxCta`: listener `{ passive: true }` + `requestAnimationFrame`, encapsulado (sin variable global). Verificado en `/servicios/branding/` (`--parallax-y` se actualiza).
- `head.html`: quitados los `preconnect` a `forms.kommo.com`, `piper.amocrm.com`, `gso.amocrm.com` (el formulario Kommo ya carga en diferido con IntersectionObserver); se conserva `dns-prefetch`. `preconnect` a `fonts.googleapis.com` sin `crossorigin` (la hoja de fuentes no es CORS).
- `code.js` (62 ms) y `lead-whatsapp.js`: sin tareas largas relevantes en PSI → sin cambios.
- GTM (≈250–490 ms de CPU, incluye Clarity): **no se tocó**; revisar disparadores con quien administra el contenedor.

### Documentación
- `.claude/CLAUDE.md`: los posts también requieren las 5 variantes del hero; codificar AVIF a `quality=50`.

## 3.6 Verificación antes/después (Lighthouse 12 móvil, simulado, mediana de 3, copia estática de `_site` servida en la nube; mismo entorno para ambos, terceros bloqueados)
| Página | Antes | Después |
|---|---|---|
| `/blog/marketing-digital-panama/` (hero original 789 KB vs variantes) | LCP **5,93 s**, perf 78, 946 KB | LCP **1,97 s**, perf 99, 177 KB |
| `/marketing-digital-cali/` (variantes antiguas vs recomprimidas) | LCP 2,72 s, perf 96, 291 KB | LCP **1,96 s**, perf 99, 176 KB |

"Antes" ya incluye el CSS de la Fase 2, así que la diferencia es solo de imágenes. Pendiente: re-medir en PageSpeed de producción tras el deploy (incluye nosotros, contacto, agente-ia-ventas).
