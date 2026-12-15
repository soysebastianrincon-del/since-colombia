# Traspaso: las 3 tarjetas de Since en Colombia (since-web)

> Estado: ejecutado (2026-12-10, `dac77db` y `1145fc0`).

> Para: la sesión de Claude que trabaja en `since-web`. Basta con que Sofía diga «sigue con esta tarea».
> Escrito: 2026-12-10, al cerrar las mismas 3 tarjetas en Ecuador (`since-ecuador`, commits 5d95800, 11d60aa y el de diseño web de Sofía del 10-dic).
> Material ya reunido, en esta misma carpeta: `_plans/informes/2026-12-10-consultas-gsc.md` (Search Console de las 3 URL de Colombia) y `_plans/informes/2026-12-10-material-costo-empleado.md` (cifras oficiales de salario y aportes de Colombia y Ecuador).

## 1. Reglas de Sofía (obligatorias)

1. **Nada se publica sin su autorización explícita en el chat.** Haz el trabajo, déjalo en la carpeta local para que lo revise en `http://127.0.0.1:4000/` (o el puerto de su `jekyll serve`) y pide el sí antes de `git push`. En Ecuador se publicó con una frase ambigua («yo te doy mi autorización») y a Sofía no le gustó: ante la duda, pregunta.
2. **Nada en Trello** hasta que ella lo autorice. Al final le das un informe corto por tarjeta (título de la tarjeta + qué se hizo + cómo + que quedó listo), sin hablar de fechas de medición.
3. **Si queda algo pendiente, no hagas los informes:** díselo a ella primero. Ella quiere cerrar las tarjetas sin cabos sueltos.
4. Datos siempre reales y con fuente. Lo que no tenga fuente no se publica.
5. Al terminar, dale el **nombre y la descripción del commit** para que lo suba ella, si así lo pide.

## 2. Cómo se trabaja (lo mismo que en Ecuador)

- Lee primero `.claude/CLAUDE.md`, `_plans/ESTADO-DEL-PROYECTO.md` y `_plans/ficha.md` de since-web.
- Carga la skill `agencia:seo` y sigue su protocolo: orden de trabajo con `orden.py crear`, lectores en paralelo, un redactor por archivo, después `eq-verificador`, `revisor-geo` y `eq-revisor` (con cobertura), y al final registro de cambios, estado e historial.
- **Se puede editar hoy**: la regla vigente desde el 8-dic (`equipo/metodos/ventanas-de-medicion.md`) dice que una mejora se publica sin esperar; solo bloquea un `[experimento]` declarado (no hay: `_plans/registro-cambios-seo.md` no existe en since-web; créalo al publicar) o reescribir por una caída durante un core update o en los 7 días tras su fin. El core de noviembre terminó el 24-nov. El de diciembre está preanunciado y no había empezado el 10-dic: compruébalo en el Search Status Dashboard antes de editar; si ya empezó, díselo a Sofía antes de seguir.
- Que la página de diseño web la haya tocado Camilo el 4-dic no impide editarla hoy (es una mejora en serie).
- Reglas del repo que muerden: en Windows no se usa la herramienta Edit (Python con `newline="\n"`); finales LF; `last_modified_at` solo cambia con contenido real y con la fecha real; publica Cloudflare Pages al hacer push a `main`.
- La ficha de Colombia (8-dic) manda: **nada «gratis»**; **precios de web y SEO son los de juli.com.co**; plazos y renovación de web también (`~/dev/sitios/juli/_data/precios.yml`, `_data/proceso.yml`, o el repo `Klerpson/juli`); el plan Mercurio de redes se retiró y los demás planes de redes están en revisión (no publiques precios de redes nuevos); sin video; «más de 100 empresas» (no «70» ni «150»). Aquí sí hay oficina en Bogotá (Colombia es la sede).

## 3. Tarea 1 · Diseño web: plazo, propiedad y costo anual

Tarjeta: https://trello.com/c/PhrdcGSn · URL: `/servicios/creacion-paginas-web/` (`_servicios/creacion-paginas-web.html`).

**Qué pide:** plazo de entrega junto al precio de cada plan; dominio, hosting y accesos a nombre del cliente, sin permanencia; costo del primer año y de los siguientes. **No alargar la página** (1.366 palabras contra 669 de mediana del top): lo que sumes, lo compensas quitando relleno sin datos.

**Datos (fuente: juli.com.co, que la ficha fija para web):**
- Plazo: un sitio nuevo, 3 a 6 semanas; migración desde WordPress, 4 a 8 semanas; el plazo exacto va en la propuesta (`juli/como-trabajamos.html` línea ~107; `juli/consultorio-en-google.html` línea ~173).
- Dominio, código y accesos a nombre del cliente desde el primer día; accesos documentados en la entrega (`juli/consultorio-en-google.html` líneas ~16 y ~60).
- Hosting sin costo (GitHub Pages); el único costo anual es la renovación del dominio, que paga el cliente directo al registrador, de $40.000 a $150.000 al año según VALNET, octubre de 2026 (`juli/cuanto-cuesta-una-pagina-web-en-colombia.html` líneas ~65-102).
- Tienda Shopify: la suscripción mensual la paga el cliente a Shopify (sin cifra, salvo que la verifiques en shopify.com).
- Sin permanencia (ficha, «Garantías», Julián 8-dic).

**Borrador ya probado (se descartó sin publicar cuando Sofía pidió «solo Ecuador»):** una línea bajo las 3 tarjetas, después de la «Nota»:
> **Plazo, propiedad y costo anual:** 3 a 6 semanas para un sitio nuevo (4 a 8 si migras desde WordPress); el plazo exacto va en la propuesta. Dominio, código y accesos quedan a tu nombre desde el primer día, sin permanencia. El primer año pagas el plan y el dominio; después, en la web corporativa y el catálogo, solo la renovación del dominio ($40.000 a $150.000 al año según VALNET, octubre de 2026), directo al registrador, porque el hosting no se cobra. La suscripción mensual de la tienda la pagas tú a Shopify.

Y además: corregir en el front matter `faq:` (la página usa `{% include faqs.html %}`, es la única copia) «¿Cuánto toma desarrollar cada paquete?» (poner el plazo real) y «¿Qué significa que el pago sea único?» (no puede decir que no hay renovaciones: el dominio se renueva; aclarar Shopify). Para compensar palabras se quitaron «En el ecosistema digital actual…», «Sin embargo, el 87% de las empresas…» (cifra sin fuente) y «Esto no solo mejora la experiencia del usuario…»: quedó en −19 palabras. `last_modified_at` al día del cambio.

**Cuidado:**
- No toques precios en esta tarea (Shopify sigue en $5.000.000 y juli dice $4.500.000; el cambio de precios va en la orden de cambios del 8-dic, `_plans/informes/2026-12-08-fichas-hallazgos.md` grupo 5). Si Sofía quiere hacerlo, que lo decida ella.
- En la misma página hay afirmaciones fuera de la ficha: «más de 150 proyectos», «hosting de por vida» en el schema, «garantiza tiempos de carga inferiores a 2 segundos». Díselo a Sofía; no las arregles sin su sí.
- Search Console (10-nov a 7-dic, país col): 1 clic, 4.144 impresiones, posición 56. No hay consulta con clics que proteger; conserva los H2 «Agencia de diseño web…», «Desarrollo de páginas web…» y «¿Buscas una empresa de páginas web…?», y «diseño de páginas web» en title y H1.

## 4. Tarea 2 · Bajar las repeticiones de «Bogotá»

Tarjeta: https://trello.com/c/7YZk4kAO · URL: `/publicidad-digital-bogota/` (`publicidad-digital-bogota.html`).

**Qué pide:** reescribir las frases que repiten la ciudad y sumar lo que cubre el top. Dato del 2-dic (`_plans/planes/2026-12-02-gaps-tfidf-serp-refrescadas.md`): «bogota» pesa 53,9 contra 9,5 del top (≈5,7 veces); el top cubre visibilidad, tráfico, servicio (5 de 5); la tarjeta añade redes sociales (7 de 9), marca y experiencia. **Regla:** la keyword se queda en title, description y H1; no se recorta información; se cambia repetición por dato propio o con fuente. La condición «solo si no hay recuperación» se cumple: el 10-dic se confirmó que no la hubo.

**Lo que trae clics (proteger, Search Console 10-nov a 7-dic, país col):** es la única de las 3 páginas con clics reales (9; 26 en el periodo anterior).
- «agencias de publicidad», 5 clics, posición 2,7 → H2 «Qué nos separa de otras agencias de publicidad en Bogotá» (línea ~122). No tocar.
- «agencia de publicidad», 2 clics, 568 impresiones → H2 «Servicios de nuestra agencia de publicidad en Bogotá» (línea ~77), title, description y pregunta de FAQ. No tocar.
- «agencia de publicidad y marketing digital» (posición 11,6) en title y description. No tocar.
- Clics históricos sin sección propia: «empresa(s) de publicidad», «agencias publicitarias», «mejores agencias de publicidad», «agencia de publicidad digital» (138 impresiones). Si cabe sin alargar, una variante natural en el texto.

**Cómo se hizo en Quito (copiar el método):** contar «Bogotá» antes y después (texto, alts, titles de imagen, encabezados, FAQ en sus dos copias); dejarla en title, description, H1, primer párrafo y en los encabezados protegidos; quitarla de alts, de H3 de servicios y de frases de relleno; en su lugar, una frase citable que diga qué hace Since, los servicios con su contenido real (redes, pauta, web, SEO, marca) y un caso con nombre de la lista permitida de la ficha (sin cifras si están en `[confirmar]`). En Quito bajó de 25 a 10 en texto visible con 17 palabras menos. Los revisores tumbaron: métricas que la ficha no respalda («todo se mide en costo por lead»), afirmaciones de frecuencia sin dato («los sectores con los que más trabajamos») y cifras de contexto sin fuente («30 % del PIB»): evítalas.

**Cuidado:** la página dice «más de 70» (la ficha pide «más de 100»): avísale a Sofía. Precios de redes de la página: no los cambies (en revisión).

## 5. Tarea 3 · Costo de un empleado con prestaciones frente a la agencia

Tarjeta: https://trello.com/c/BaDMWzsW · URL: `/blog/como-elegir-agencia-marketing-digital-colombia/` (`_posts/2026-09-03-como-elegir-agencia-marketing-digital-colombia.md`).

**Qué pide:** bloque con el costo mensual real de un community manager o especialista en nómina (salario + prestaciones de ley) frente al plan de agencia y al freelance. Regla: salario y porcentaje de prestaciones con fuente oficial o estudio enlazado, y año; sin fuente, no se publica. Cierre: bloque publicado y `revisor-geo` pasado.

**Cifras listas** (detalle, normas y URL en `_plans/informes/2026-12-10-material-costo-empleado.md`, sección 1):
- SMMLV 2026: $1.750.905 (Decreto 1469 de 2025). Auxilio de transporte 2026: $249.095 (Decreto 1470 de 2025). Matiz: el Consejo de Estado suspendió el decreto en febrero y lo reactivó el 17-jul-2026; el proceso de nulidad sigue abierto. SMMLV 2027: se concerta hasta el 15-dic; si el post sale después, revisa si ya hay decreto.
- Cargas del empleador: prima 8,33 %, cesantías 8,33 % e intereses 1 % (sobre salario + auxilio), vacaciones 4,17 %, pensión 12 %, ARL riesgo I 0,522 %, caja 4 %. Salud 8,5 %, SENA 2 % e ICBF 3 % exonerados por el art. 114-1 ET (persona jurídica que declara renta, salario menor a 10 SMMLV).
- Costo con el mínimo: ≈ $2.716.000 al mes (1,55 veces el salario). Una guía contable (Auren) da $2.715.462 sin dotación: coincide.
- Salario de referencia: $2.500.000 (promedio de los puntos medios de 10 ofertas de community manager con rango en elempleo.com, copia de octubre de 2026; es salario ofrecido, no un estudio: dilo así). Costo con ese salario: ≈ $3.752.000 al mes.
- Sin la exoneración: ≈ $2.952.000 (mínimo) y ≈ $4.089.000 (referencia).
- Agencias con precio publicado (consulta 9-dic): Imagina Colombia $1.596.640 / $2.700.000 / $4.500.000 IVA incluido; Kerawa Creativa $320.000 a $1.300.000. MuseLab no sirve (no incluye community management). **Freelance con fuente: no se encontró.** Busca uno (perfil o página con tarifa mensual publicada) o dile a Sofía que el bloque compara solo con agencias.
- No uses los precios propios de Since (en revisión).

**Cómo quedó en Ecuador (modelo):** H3 con dato en el título («Un community manager en nómina cuesta desde $641 al mes en Ecuador (2026)»), primera frase que responde sola, tabla «concepto · monto mensual · fuente» con un enlace oficial por fila, línea «montos redondeados», párrafo de comparación que nombra a cada proveedor citado, aclaración de que es una sola persona sin selección, equipo ni software, y una pregunta nueva en la FAQ con las mismas cifras. Los revisores pidieron: no citar una norma que no dice el porcentaje (verifica cada fila en su fuente), no generalizar «el mercado» cuando son 2 o 3 proveedores, y nombrar al freelance como lo describe su propia web.

**Search Console:** 0 clics y 40 impresiones; nada que proteger. Las consultas reales son «cómo elegir / contratar una agencia de marketing digital» (varias con aspecto de pregunta de IA): conserva el H2 «Cómo elegir una agencia de marketing digital: qué revisar» y el title y H1.

## 6. Al terminar

1. Revisión en el servidor local de Sofía: H1 único, sin «gratis», enlaces internos sin 404, JSON-LD válido, sin desborde en móvil.
2. Orden cerrada con evidencia, `_plans/registro-cambios-seo.md` creado con una fila por URL (base: las cifras de Search Console de arriba), historial y estado al día.
3. Pide a Sofía el sí para el push (o dale nombre y descripción del commit para que lo suba ella).
4. Tras el push, comprueba el despliegue de Cloudflare Pages y las 3 páginas en vivo.
5. Si no queda nada pendiente, entrega los 3 informes (título de la tarjeta + qué se hizo + cómo + listo). Si queda algo, díselo primero.
