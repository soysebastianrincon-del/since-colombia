# 2026-10-08 — Espacio negativo uniforme

## Problema
El aire vertical lo decidía cada módulo. Medido en el build local a 1440 px: entre dos secciones había de ~130 a ~400 px. Causas:
- `.wrapper` con 8em/4em (asimétrico y en `em`);
- bandas con padding propio (testimonios 80, `.space-services` 80, `.slider` 52, `.contact-options-section` 48, `.bg_cta` 64) y `.wrapper` anidado dentro, que sumaba los dos paddings;
- márgenes finales sueltos (`.three_columns` 4em, `.highlighted-title` 2em, `table` 4em, `p` 1rem);
- `gap` de rejillas de 24, 32, 48 y 64 px.

## Cambio
Escala en `:root` (`_includes/css/critical.css`):
- `--space-s` (1rem): ritmo de texto (`.flow`);
- `--space-m` (24–32 px): `gap` de rejillas y tarjetas;
- `--space-l` (32–48 px): cabecera de sección → contenido, pila `.section`, bandas finas;
- `--space-xl` (56–96 px): padding de sección.

Tres clases mandan:
1. `.wrapper`: `padding-block: var(--space-xl)` simétrico. Ningún último hijo, a cualquier profundidad, suma margen al cierre (`:is(.wrapper, .wrapper_no_padding, .highlight-card) :last-child`). Un `.wrapper` dentro de una banda con fondo propio (`.bg_cta`, `.space-services`, `.contact-options-section`, `.recursos-*`) no lleva padding.
2. `.section`: `gap: var(--space-l)` con hijos sin margen.
3. `.flow`: `margin-top: var(--space-s)`.

`.two_columns` usa `gap: var(--space-l)` y sus hijos van sin margen. Las rejillas (`tarjetas-*`, `three_columns`, `precios-grid`, `paquetes-container`, `contact-options-grid`, `blog-posts-grid`, `equipo-grid`, `.space-services .services`) usan `--space-m`. Las cabeceras (`.highlighted-title`, `.section-header`, intro de testimonios-video) dejan `--space-l` hasta el contenido.

HTML:
- `/blog/`: los filtros y la rejilla de posts pasan a ser una sola sección;
- `/nosotros/`: la sección del CTA es ahora `.wrapper` con `.highlighted-title` dentro.

Tokens que se usaban sin estar definidos y quedaron corregidos: `--space-lg` → `--space-xl` y `--radius-cards` → `--radius-card`.

## Resultado medido
Medido con iframes sobre el Jekyll local en home, SEO, creación web, Medellín, blog, contacto, nosotros y recursos:
- de sección a sección hay 192 px a 1440 y 112 px a 390/320;
- cuando el bloque es una tarjeta con borde, se suman los 24 px de su padding;
- la biografía del autor en los posts queda a 112 px del bloque anterior en móvil (antes la tarjeta sumaba su margen de 8em).

Excepciones a propósito:
- `.space-services-individual` (sección parallax de alto completo);
- `.bg_cta`, con `min-height: 500px` y el contenido centrado.

`jekyll build` sin errores y sin desborde horizontal a 390 px.

## Pendiente
- Paddings internos de componentes (tarjetas, botones, `summary`) siguen con valores propios.
- Tokens que se usan sin estar definidos y vienen de antes: `--accion`, `--blanco`, `--grey-1`, `--gris2`, `--secundario`.
- `.wrapper` tiene un selector inválido (`&:not:has(.post_content)`) que nunca aplica `overflow: hidden`. Se dejó igual porque corregirlo puede recortar contenido.
- El CSS del sitio no usa `@layer`. Migrarlo es otro pase.
