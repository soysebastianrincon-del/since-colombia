---
name: copywriter
description: Creación de contenido NUEVO (posts, páginas de servicio, landing pages). Se activa con "escribe post", "crea contenido", "redacta página", "nuevo artículo", "/new-post", o cuando necesitas generar texto desde cero.
---

# Copywriter Skill

## Propósito

Crear contenido NUEVO optimizado para SEO y persuasión. Esta skill genera contenido desde cero, NO optimiza contenido existente.

## Cuándo ejecutar

**✅ USAR esta skill para:**

- Crear nuevo post de blog
- Redactar página de servicio
- Escribir landing page
- Generar contenido para sección del sitio

**❌ NO usar para:**

- Optimizar contenido existente → eso es `seo-onpage` skill
- Investigar keywords → eso es `keyword-research` skill (hacer ANTES de copywriter)
- Maquetación HTML → eso es `dev-jekyll` skill (hacer DESPUÉS de copywriter)

## Input requerido

**Obligatorio:**

- Keyword principal objetivo
- Tipo de contenido (blog post / página servicio / landing page)
- Cliente específico (leer `.claude/CLAUDE.md` del proyecto para contexto)

**Altamente recomendado:**

- Keywords secundarias (de keyword-research)
- Análisis de competencia (de competitor-analysis)
- Tono/voz del cliente (referencia `.claude/assets/ejemplos/tono-voz.md`)

**Opcional:**

- Longitud objetivo (si no se especifica, usar análisis de competencia)
- CTAs específicos
- Datos o estadísticas a incluir

## Assets del proyecto a consultar

**SIEMPRE revisar antes de escribir:**

```
.claude/assets/ejemplos/
├── post-ejemplo-1.md       ← Estilo de posts del cliente
├── post-ejemplo-2.md       ← Más ejemplos de redacción
├── servicio-ejemplo.md     ← Estilo de páginas de servicio
└── tono-voz.md             ← Guía de tono y voz del cliente
```

**Propósito:** Replicar el estilo, tono y estructura que el cliente ya usa exitosamente.

## Proceso de creación

### 1. Investigación previa (antes de escribir)

**Checklist pre-escritura:**

```markdown
- [ ] ¿Ya se hizo keyword-research? (Si NO → hacer primero)
- [ ] ¿Ya se analizó competencia? (Recomendado para contenido estratégico)
- [ ] ¿Revisé ejemplos del cliente en .claude/assets/ejemplos/?
- [ ] ¿Leí el CLAUDE.md del proyecto para entender nicho?
- [ ] ¿Tengo claro el search intent de la keyword?
```

**Si falta información crítica, PREGUNTAR antes de escribir:**

```
"Antes de escribir, necesito:
1. ¿Ya hiciste keyword research? Si no, ejecuta /keyword-research primero
2. ¿Quieres que analice la competencia? Puedo hacer /competitor-analysis
3. ¿Qué tono prefieres: profesional, cercano, educativo?"
```

---

### 2. Estructura del contenido

**Para BLOG POST:**

````markdown
---
layout: post
title: "[Keyword Principal]: [Beneficio Claro] | [Año]"
description: "[Meta description 150-155 chars con keyword + CTA]"
date: [YYYY-MM-DD]
author: [Nombre del autor]
categories: [categoria-principal]
tags: [keyword1, keyword2, keyword3]
image: /assets/images/[keyword-slug]-featured.webp
---

# [H1: Keyword Principal con Beneficio]

[INTRO: 150-200 palabras]

- Primeras 50 palabras: Respuesta DIRECTA a la búsqueda
- Hook emocional o dato sorprendente
- Preview de lo que encontrará en el artículo
- Keyword principal en primeras 100 palabras

## [H2: Subtema Principal #1]

[Contenido 300-400 palabras]

- Párrafos cortos (3-4 líneas máx)
- Bullet points para listas
- Keyword secundaria en H2 naturalmente
- Ejemplo o dato concreto

### [H3: Aspecto Específico]

[Contenido 150-200 palabras]

- Profundizar en punto específico
- Usar LSI keywords (relacionadas)

## [H2: Subtema Principal #2]

[Contenido 300-400 palabras]

- Continuar estructura lógica
- Internal link relevante insertado naturalmente
- Imagen ilustrativa

### [H3: Aspecto Específico]

[Contenido 150-200 palabras]

## [H2: Tabla Comparativa o Lista] ← DIFERENCIADOR

[Tabla HTML o lista numerada]

- Agregar valor con comparación visual
- Elemento que competencia no tiene

## [H2: Preguntas Frecuentes]

### ¿[Pregunta relacionada con keyword]?

[Respuesta 80-100 palabras concisa y directa]

### ¿[Pregunta relacionada con keyword]?

[Respuesta 80-100 palabras concisa y directa]

[Mínimo 5 FAQs, ideal 8-10 para schema FAQ]

## [H2: Conclusión]

[150-200 palabras]

- Resumen de puntos clave
- Beneficio principal reiterado
- **CTA claro**: Siguiente paso concreto

[Enlace a servicio relevante o contacto]

---

**Agregar al final del archivo (después del contenido):**

```liquid
{% raw %}
{% include schema-article.html %}
{% if page.faq %}
  {% include schema-faq.html faqs=page.faq %}
{% endif %}
{% endraw %}
```
````

````

**Longitud objetivo post:**
- Mínimo: 1,000 palabras (thin content)
- Ideal: 1,500-2,500 palabras (según competencia)
- Máximo: 3,500 palabras (más largo = mejor solo si agrega valor)

---

**Para PÁGINA DE SERVICIO:**

```markdown
---
layout: page
title: "[Servicio] en [Ciudad] | [Nombre Cliente]"
description: "[Servicio] profesional en [Ciudad]. [Beneficio principal]. Solicita cotización gratis →"
permalink: /servicios/[servicio-slug]/
image: /img/[servicio-slug]-hero.webp
---

# [H1: Servicio + Beneficio Único]

[INTRO: 100-150 palabras]
- Qué es el servicio (50 palabras)
- Por qué elegir este profesional/empresa (beneficio diferencial)
- Keyword principal presente

## [H2: ¿Qué incluye nuestro servicio de [Keyword]?]

[Lista de características o paquetes]
- Bullet points concretos
- Evitar vaguedades ("servicio de calidad" NO, "atención en 24hrs" SÍ)

## [H2: Beneficios de contratar [Servicio] profesional]

[3-5 beneficios con H3]

### [H3: Beneficio #1]
[100 palabras explicando beneficio]

### [H3: Beneficio #2]
[100 palabras explicando beneficio]

## [H2: Proceso / ¿Cómo funciona?]

[Paso a paso numerado]

1. **Paso 1**: [Descripción]
2. **Paso 2**: [Descripción]
3. **Paso 3**: [Descripción]

## [H2: Precios de [Servicio] en [Ciudad]]

[Tabla de precios o rangos]
- Transparencia genera confianza
- Si no puede mostrar precios, explicar por qué ("depende de X factores")

## [H2: Preguntas Frecuentes]

[5-8 FAQs]

## [H2: Solicita tu cotización gratis]

[CTA FUERTE]
- Formulario embebido
- Teléfono/WhatsApp visible
- Horario de atención

---

**Agregar schema LocalBusiness o Service:**

```liquid
{% raw %}
{% include schema-local-business.html %}
{% endraw %}
````

````

---

### 3. Estilo de redacción

**PRINCIPIOS FUNDAMENTALES (del userPreferences):**

**🚫 NUNCA ofrecer:**
- Descuentos o promociones
- Nada gratis (salvo cotización o consulta)
- "Primera sesión gratis", "50% off"

**✅ SIEMPRE usar:**
- Técnicas de persuasión probadas
- Sesgos psicológicos (escasez, autoridad, prueba social)
- Ganchos emocionales
- Neuromarketing

**❌ EVITAR estilos comunes/repetidos:**
- "Queremos ayudarte a..." (muy genérico)
- "En [Empresa] nos enorgullece..." (corporativo aburrido)
- Frases hechas de SEO ("en este artículo aprenderás...")

**✅ PREFERIR:**
- Datos concretos sobre vagüedades
- Beneficios específicos sobre características genéricas
- Storytelling cuando aplique
- Voz activa sobre pasiva

---

### 4. Técnicas de persuasión a aplicar

**Según tipo de contenido:**

**Blog Post Informacional:**
- **Autoridad:** Citar estudios, estadísticas, expertos
- **Prueba social:** Mencionar "X personas ya han..." si aplica
- **Claridad:** Resolver la duda del lector RÁPIDO

**Página de Servicio:**
- **Escasez:** "Agenda limitada", "Solo X cupos por mes"
- **Urgencia:** "Contáctanos hoy", "Reserva tu cita ahora"
- **Prueba social:** Testimonios (si cliente los proporciona)
- **Autoridad:** Certificaciones, años de experiencia
- **Reciprocidad:** Cotización gratuita (sin compromisos)

**Landing Page:**
- **Beneficio > Característica:** "Recupera tu sonrisa" > "Tratamiento de ortodoncia"
- **CTA específico:** "Agenda tu evaluación" > "Contáctanos"
- **Eliminar fricción:** Formulario corto, WhatsApp directo

---

### 5. Optimización SEO integrada

**Mientras escribes, asegurar:**

```markdown
✅ Keyword principal en:
- [ ] Title tag (front matter)
- [ ] H1
- [ ] Primeras 100 palabras
- [ ] URL (permalink)
- [ ] Meta description
- [ ] Alt de imagen hero
- [ ] Al menos 2 H2s (variaciones)

✅ Keywords secundarias en:
- [ ] H2s o H3s (naturalmente)
- [ ] Distribuidas en el texto (no forzadas)
- [ ] Alt text de otras imágenes

✅ Enlaces:
- [ ] 3-5 enlaces internos a contenido relacionado
- [ ] 1-2 enlaces externos a fuentes autoritativas (si aplica)
- [ ] Anchor text descriptivo

✅ CTAs:
- [ ] Al menos 1 CTA intermedio (si artículo es largo)
- [ ] 1 CTA final claro y específico
````

---

### 6. Post-escritura: Validación

**Checklist antes de entregar:**

```markdown
## Validación de contenido

- [ ] Keyword research fue base de la redacción
- [ ] Intención de búsqueda resuelta en primeros 200 palabras
- [ ] Longitud cumple objetivo (o supera promedio de competencia)
- [ ] Tono consistente con ejemplos del cliente
- [ ] Sin errores de ortografía o gramática
- [ ] Sin "alucinaciones" (datos inventados)
- [ ] FAQs incluidas con schema preparado
- [ ] Front matter completo y correcto
- [ ] CTAs claros y específicos
- [ ] Sin ofertas de descuentos o gratis (salvo cotización)
```

---

## Output format

**El contenido debe entregarse como:**

```markdown
1. **Archivo completo listo para publicar**
   - Front matter correcto
   - Contenido formateado en markdown
   - Includes de schema comentados
   - Nombre de archivo: `YYYY-MM-DD-titulo-del-post.md`

2. **Resumen ejecutivo:**
   - Longitud: [N palabras]
   - Keyword principal: [keyword]
   - Keywords secundarias: [lista]
   - Schema incluido: [Article / FAQ / ambos]
   - CTAs: [descripción de CTAs usados]

3. **Próximos pasos:**
   - Agregar imagen hero en `/assets/images/[nombre].webp`
   - Revisar y publicar en `_posts/`
   - (Opcional) Maquetar con `dev-jekyll` si necesita diseño custom
```

---

## Ejemplos de aplicación

### Ejemplo 1: Blog post informacional

**Input:**

```
Keyword: "recuperación de rinoplastia"
Cliente: Cirujano plástico en Cali
Intent: Informacional
Competencia: Promedio 1,800 palabras
```

**Estructura generada:**

```markdown
---
title: "Recuperación de Rinoplastia: Cronograma Completo 2026"
description: "Recuperación de rinoplastia día a día. Descubre cuánto dura, cuidados esenciales y qué esperar en cada etapa. Guía completa →"
---

# Recuperación de Rinoplastia: Qué Esperar en Cada Etapa

La recuperación de rinoplastia es el periodo más importante después de tu cirugía. Los primeros 7 días determinarán el 70% del resultado final, y seguir las indicaciones al pie de la letra puede reducir la inflamación hasta en 40%.

En esta guía encontrarás el cronograma exacto de recuperación, cuidados esenciales para cada etapa, y señales de alerta que debes conocer.

## Cronograma de Recuperación: Semana a Semana

[Contenido detallado...]

## Cuidados Esenciales en los Primeros 7 Días

[Contenido detallado...]

## Preguntas Frecuentes sobre Recuperación

### ¿Cuánto dura la inflamación después de una rinoplastia?

[Respuesta concisa...]

[8 FAQs más]

## Tu Siguiente Paso

Si estás considerando una rinoplastia en Cali, agenda una valoración con cirujanos certificados. [Enlace a página de servicios]
```

---

### Ejemplo 2: Página de servicio

**Input:**

```
Servicio: "Abogado laboral en Bogotá"
Cliente: Firma de abogados
Intent: Transaccional
```

**Estructura generada:**

```markdown
---
title: "Abogado Laboral Bogotá: Defensa Profesional | [Firma]"
description: "Abogado laboral en Bogotá con 15 años de experiencia. Despidos injustificados, liquidaciones y más. Primera consulta sin costo →"
---

# Abogado Laboral en Bogotá: Protege tus Derechos

¿Te despidieron sin justa causa? ¿Tu liquidación no te parece correcta? En [Firma], defendemos a trabajadores en Bogotá desde 2009, con un 94% de casos ganados en conciliaciones.

## ¿Qué Incluye Nuestra Asesoría Laboral?

- Análisis completo de tu caso en 24 horas
- Cálculo exacto de tu liquidación
- Representación en conciliaciones y demandas
- Sin honorarios hasta ganar tu caso\*

## Casos que Manejamos

[Lista de casos específicos con resultados...]

## Proceso de Trabajo

1. **Consulta inicial gratuita**: Revisamos tu caso [...]
2. **Estrategia legal**: Diseñamos plan de acción [...]
3. **Ejecución**: Representamos tus intereses [...]

## Agenda tu Consulta Gratuita

[Formulario + WhatsApp + Teléfono]
```

---

## Reglas obligatorias

### ✅ SIEMPRE hacer:

- Leer assets de ejemplo del cliente antes de escribir
- Resolver intención de búsqueda en primeros 200 palabras
- Usar persuasión basada en psicología (no manipulación)
- Entregar contenido listo para publicar (front matter + markdown)
- Incluir CTAs específicos (no genéricos)

### ❌ NUNCA hacer:

- Ofrecer descuentos, promociones o "gratis" (salvo cotización)
- Copiar estructuras genéricas de IA (sonar a ChatGPT)
- Inventar datos o estadísticas (alucinaciones)
- Usar frases hechas ("en conclusión", "en este artículo")
- Ignorar el tono del cliente (revisar ejemplos)

### ⚠️ Advertencias:

- **Keyword research primero:** No escribir sin keywords objetivo
- **Competencia como guía:** Usar análisis para superar, no copiar
- **Tono del cliente > tono genérico:** Cada cliente es único
- **Persuasión ≠ Manipulación:** Sesgos psicológicos éticos

## Anti-patterns comunes

❌ **Escribir sin investigación previa**
✅ **Correcto:** "Basándome en keyword research (keyword X, 2,400 búsquedas/mes) y análisis de competencia (promedio 1,800 palabras), escribo 2,000 palabras..."

❌ **"En este artículo aprenderás..." (intro genérica de IA)**
✅ **Correcto:** "La rinoplastia en Cali tiene un costo promedio de $8M-$15M. Esta guía te mostrará..."

❌ **"¡Aprovecha nuestra promoción del 50%!"**
✅ **Correcto:** "Agenda tu valoración profesional. Disponibilidad limitada este mes."

❌ **Contenido genérico que aplica a cualquier cliente**
✅ **Correcto:** "Dr. [Nombre] ha realizado más de 300 rinoplastias en Cali, con certificación XYZ" (específico del cliente)
