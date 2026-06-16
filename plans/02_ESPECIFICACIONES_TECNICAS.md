# DOCUMENTO 2: ESPECIFICACIONES TÉCNICAS

## ARQUITECTURA DEL SITIO

### Stack Tecnológico
```
Jekyll (generador estático)
  ↓
Liquid (templating)
  ↓
HTML5 + CSS3 moderno
  ↓
GitHub Pages (hosting)
```

### Estructura de Directorios
```
/
├── _layouts/           # Plantillas base
│   ├── default.html
│   ├── general.html
│   ├── servicios.html
│   └── post.html
├── _includes/          # Componentes reutilizables
│   ├── head.html
│   ├── formulario.html
│   ├── button.html
│   └── testimonios.html
├── _posts/            # Posts del blog
├── servicios/         # Páginas de servicios
├── img/              # Imágenes (formato .avif prioritario)
├── css/              # Estilos
│   └── styles.css
├── _config.yml       # Configuración Jekyll
├── sitemap.xml       # Generado automáticamente
└── index.html        # Página principal
```

## CLASES CSS DISPONIBLES

### Contenedores y Layout
```css
.wrapper                 /* Contenedor principal con max-width */
.two_columns            /* Grid 2 columnas responsive */
.two_columns_left       /* Grid 2 columnas (reverse) */
.three_columns          /* Grid 3 columnas responsive */
.text_center            /* Centrado de texto */
.text-left              /* Texto alineado derecha */
```

### Componentes
```css
.highlighted-title      /* Título con barra amarilla */
.numbered-section       /* Sección con número gigante */
.background-number      /* Número decorativo fondo */
.highlight-card         /* Card con borde amarillo */
.card-content           /* Contenido dentro de card */
.logo-rating            /* Container logo + estrellas */
.stars                  /* Estrellas de rating */
```

### Elementos Interactivos
```css
.hover                  /* Elemento con efecto hover */
.btn-glitch-fill        /* Botón principal amarillo */
.boton-secundario       /* Botón secundario negro */
.service-link           /* Link para servicios */
```

### Utilidades
```css
.flow                   /* Espaciado vertical automático */
.center                 /* Centrado flex */
.text-black            /* Texto negro */
.text-primary          /* Texto color primario */
.lista-desordenada     /* Lista con bullets */
```

### Animaciones
```css
.scroll-animations     /* Container para animaciones scroll */
.animate-element       /* Elemento animable */
.slide-from-left      /* Entrada desde izquierda */
.slide-from-right     /* Entrada desde derecha */
.is-visible           /* Clase aplicada por JS */
```

## VARIABLES CSS DISPONIBLES

```css
:root {
  /* Colores principales */
  --color-primary: #DDB308;        /* Amarillo */
  --color-secondary: #FFD700;      /* Amarillo claro */
  --color-dark: #080807;           /* Negro */
  --color-white: #FFFFFF;          /* Blanco */
  
  /* Textos */
  --text-primary: #FFFFFF;         /* Texto principal */
  --text-black: #000000;           /* Texto negro */
  --text-grey-dark: #333333;       /* Texto gris oscuro */
  
  /* Backgrounds */
  --bg-grey: #F5F5F5;              /* Fondo gris */
  
  /* Tipografía */
  --font: sistema por defecto;
  --fw-black: 900;
  --fw-bold: 700;
  
  /* Espaciado */
  --radius-sm: 8px;
  --radius-lg: 16px;
  --radius-cards: 12px;
}
```

## FRONTMATTER TEMPLATES

### Template Blog Post Completo
```yaml
---
# === CONFIGURACIÓN BÁSICA ===
layout: post
title: "Título SEO optimizado (máximo 60 caracteres)"
description: "Meta descripción 150-160 caracteres con keyword principal"

# === CATEGORIZACIÓN ===
category: estrategias-marketing  # estrategias-marketing | casos-estudio | herramientas-profesionales | optimizacion-resultados
slug: url-amigable-seo           # Opcional, si no se usa title

# === AUTOR Y FECHAS ===
author: "Sebastián Rincón"
date: 2025-01-15 09:00:00 -0500
last_modified_at: 2025-01-16     # Solo si actualizas

# === IMÁGENES ===
jpg: /img/nombre-imagen-seo.avif
alt: "Alt text descriptivo para SEO"

# === DESTACADO ===
destacado: true                   # Solo máximo 3 activos

# === TAGS ===
tags: 
  - keyword-principal
  - keyword-secundaria
  - long-tail-keyword

# === SEO AVANZADO ===
sitemap:
  changefreq: weekly              # monthly | weekly
  priority: 0.9                   # 0.7-0.9
  exclude: false

# === SERVICIOS RELACIONADOS ===
related_services:
  - administracion-redes-sociales
  - campanas-ads-y-embudos-de-venta

# === CATEGORÍAS RELACIONADAS ===
related_categories:
  - casos-estudio
  - optimizacion-resultados
---
```

### Template Página General
```yaml
---
layout: general
title: "Título de la Página | Since Marketing Digital"
description: "Descripción meta de la página entre 150-160 caracteres"
hero: /img/hero-imagen.avif
h1: Título principal visible H1
excerpt: Subtítulo o descripción corta
---
```

### Template Página Servicio
```yaml
---
layout: servicios
title: "Nombre Servicio - Since Marketing Digital"
description: "Descripción del servicio entre 150-160 caracteres"
h1: Nombre del servicio
hero: /img/servicio-hero.avif
excerpt: Descripción corta del servicio
img-hero: img/servicio-imagen.avif
testimonios:
  - title: Sección de testimonios
    image: team-since-marketin-digital.avif
    alt: Testimonio 1
---
```

## ESTRUCTURA HTML RECOMENDADA

### Layout Típico 2 Columnas
```html
<section class="wrapper two_columns">
  <div>
    <h2>Título sección</h2>
    <p>Contenido izquierda</p>
  </div>
  <div>
    <img src="{{ 'img/imagen.avif' | relative_url }}" 
         width="600" 
         height="400" 
         alt="Descripción imagen" 
         loading="lazy">
  </div>
</section>
```

### Layout 3 Columnas con Hover
```html
<section class="wrapper">
  <div class="three_columns">
    <div class="hover">
      <h4>Título columna 1</h4>
      <p>Contenido</p>
    </div>
    <div class="hover">
      <h4>Título columna 2</h4>
      <p>Contenido</p>
    </div>
    <div class="hover">
      <h4>Título columna 3</h4>
      <p>Contenido</p>
    </div>
  </div>
</section>
```

### Título Destacado con Línea Amarilla
```html
<div class="highlighted-title">
  <h2>Título con efecto visual</h2>
  <p>Subtítulo opcional</p>
</div>
```

### Card de Testimonio
```html
<div class="highlight-card">
  <div class="card-content">
    <div class="logo-rating">
      <img src="{{ 'img/since-icon.avif' | relative_url }}" 
           width="48" 
           height="48" 
           alt="Logo de Since" 
           loading="lazy">
      <div class="stars">★★★★★</div>
    </div>
    <h3>Nombre Cliente</h3>
    <p class="client-title">Cargo - Empresa</p>
    <p>Testimonio del cliente...</p>
  </div>
  <img src="{{ 'img/team-since-marketin-digital.avif' | relative_url }}" 
       width="300" 
       height="248" 
       alt="Equipo" 
       class="team-img-card" 
       loading="lazy">
</div>
```

### Sección Numerada
```html
<div class="numbered-section">
  <div class="content">
    <h3>Título del paso</h3>
    <p>Descripción del paso...</p>
  </div>
  <div class="background-number" aria-hidden="true">1</div>
</div>
```

## CÓDIGO CSS MODERNO PERMITIDO

### Grid Layout
```css
/* ✅ USAR */
.container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
  gap: 2rem;
}

/* ❌ NO USAR */
.container {
  float: left;
  width: 33.33%;
}
```

### Flexbox Responsive
```css
/* ✅ USAR */
.flex-container {
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
}

.flex-item {
  flex: 1 0 280px;  /* grow shrink basis */
  max-width: 100%;
}

/* ❌ NO USAR */
@media (max-width: 768px) {
  .flex-item {
    width: 100%;
  }
}
```

### Selectores Avanzados
```css
/* ✅ USAR */
:is(h1, h2, h3) {
  color: var(--text-primary);
}

.section:not(.special) {
  margin-bottom: 2rem;
}

[data-theme="dark"] {
  background: var(--color-dark);
}

/* ✅ Anidaciones nativas */
.card {
  padding: 2rem;
  
  h3 {
    margin: 0;
  }
  
  &:hover {
    transform: translateY(-5px);
  }
}
```

## OPTIMIZACIÓN DE IMÁGENES

### Formato y Tamaños
```yaml
Formato principal: .avif
Fallback: .jpg (solo si avif no disponible)
Tamaños comunes:
  - Hero: 1920x1080
  - Card: 600x400
  - Thumbnail: 300x200
  - Icon: 48x48
```

### Atributos Obligatorios
```html
<img 
  src="{{ 'img/nombre.avif' | relative_url }}"
  width="600"           <!-- Ancho real -->
  height="400"          <!-- Alto real -->
  alt="Descripción SEO" <!-- Siempre descriptivo -->
  loading="lazy"        <!-- Lazy load excepto above fold -->
>
```

## ENLACES INTERNOS

### Sintaxis Liquid
```liquid
<!-- Página estática -->
<a href="{{ '/pagina/' | relative_url }}">Texto</a>

<!-- Post de blog -->
<a href="{{ '/blog/slug-post/' | relative_url }}">Texto</a>

<!-- Servicio -->
<a href="{{ '/servicios/nombre-servicio/' | relative_url }}">Texto</a>

<!-- Ancla en misma página -->
<a href="#seccion">Texto</a>

<!-- Ancla en otra página -->
<a href="{{ '/pagina/#seccion' | relative_url }}">Texto</a>
```

### Enlaces Externos
```html
<!-- Siempre con target="_blank" y rel="noopener" -->
<a href="https://instagram.com/perfil" 
   target="_blank" 
   rel="noopener">
  Ver perfil
</a>
```

## INCLUDES DISPONIBLES

### Botón CTA
```liquid
{% include button.html text="Texto del botón" %}
```

### Formulario de Contacto
```liquid
{% include formulario.html %}
```

### Sección Testimonios
```liquid
{% include testimonios.html testimonials=page.testimonios %}
```

### CTA con Gradiente
```liquid
{% include cta-gradient.html 
   title="Texto del llamado a la acción"
%}
```

## SCHEMA.ORG

### Implementación Automática
El schema se genera automáticamente en `schema.html` basado en el layout:

**Para posts (`layout: post`):**
- BlogPosting
- Author (Person)
- Publisher (Organization)
- Image
- MainEntityOfPage

**Para servicios (`layout: servicios`):**
- Service
- Provider (Organization)
- AreaServed (Country)

**Para páginas (`layout: general`):**
- WebPage
- IsPartOf (WebSite)

### Variables Usadas
```yaml
# Del frontmatter
title:        → headline / name
description:  → description
date:         → datePublished
jpg:          → image
author:       → author.name
```

## SITEMAP

### Configuración Actual
```xml
Priority por tipo:
- Homepage: 1.0
- Servicios: 0.9
- Posts: 0.8
- Páginas: 0.7

Changefreq:
- Homepage: daily
- Servicios: weekly
- Posts: monthly
- Páginas: monthly
```

### Exclusiones
```yaml
# En frontmatter del post/página
sitemap:
  exclude: true  # No incluir en sitemap
```

## PERFORMANCE

### Métricas Objetivo
```
First Contentful Paint: < 1.5s
Largest Contentful Paint: < 2.5s
Time to Interactive: < 3.5s
Cumulative Layout Shift: < 0.1
```

### Técnicas Aplicadas
- ✅ Lazy loading imágenes
- ✅ Formato .avif (mejor compresión)
- ✅ CSS minificado en producción
- ✅ HTML generado estático (no server-side)
- ✅ CDN automático GitHub Pages

## TESTING

### Checklist Pre-Deploy
```
□ Validar HTML (W3C validator)
□ Validar frontmatter (Jekyll build local)
□ Verificar enlaces internos
□ Comprobar imágenes (URLs correctas)
□ Revisar schema.org (Google Rich Results Test)
□ Validar sitemap.xml
□ Test responsive (móvil, tablet, desktop)
□ Lighthouse score > 90
```

### Comandos Útiles
```bash
# Build local
jekyll serve

# Build producción
jekyll build

# Ver errores
jekyll build --trace
```

## LIMITACIONES TÉCNICAS

### No Disponible
- ❌ Plugins Jekyll (GitHub Pages restrictions)
- ❌ Server-side processing
- ❌ Base de datos
- ❌ Formularios con backend (usar servicios externos)
- ❌ Búsqueda dinámica (solo estática)

### Soluciones Alternativas
- Búsqueda: Usar tags + filtrado client-side
- Formularios: Netlify Forms o Formspree
- Comentarios: Disqus o utterances
- Analytics: Google Analytics

## DEPLOYMENT

### Workflow
```
1. Commit a rama main
2. GitHub Actions build automático
3. Deploy a GitHub Pages
4. Disponible en dominio custom
```

### Tiempo Deploy
- Build: 1-2 minutos
- Propagación CDN: 5-10 minutos
- Total: ~10-15 minutos

---

**Última actualización:** Diciembre 2024  
**Versión:** 1.0
