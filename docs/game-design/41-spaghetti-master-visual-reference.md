# 41. Spaghetti — Especificación maestra de referencia visual

**Estado:** DOCUMENTO DE PRODUCCIÓN — identidad visual aún en DRAFT  
**Versión:** 1.0  
**Fecha:** 27 de diciembre de 2026  
**Personaje:** Spaghetti  
**Alcance:** primera referencia neutral y pose de ataque para el prototipo de combate.

---

## 1. Objetivo

Convertir los estudios 35–40 en una guía única para preparar y evaluar la primera referencia visual de Spaghetti. Esta especificación evita contradicciones entre imágenes y reduce el trabajo de producción.

**Importante:** este documento no aprueba el diseño. Las opciones recomendadas siguen siendo hipótesis de trabajo hasta que exista una prueba visual revisada y una aprobación explícita.

## 2. Identidad que no debe alterarse

- Spaghetti es una criatura protagonista formada por hebras de pasta.
- Su anatomía debe leerse como pasta agrupada; las hebras no son cabello sobre un cuerpo humano.
- Spaghetti Monster es una entidad extradimensional gigante y un concepto separado. Spaghetti no es su versión pequeña, evolución, descendiente, fragmento ni miembro de su especie por defecto.
- La referencia neutral debe ser la fuente de verdad para las poses derivadas, una vez aprobada.

## 3. Dirección candidata a probar

Las siguientes opciones se recomiendan para la primera prueba por su coherencia con los estudios anteriores. **Ninguna está aprobada.**

| Área | Candidata para la primera prueba | Estado |
|---|---|---|
| Silueta | Nudo vertical de hebras agrupadas | PROPUESTA |
| Cuerpo | Masa central compacta; hebras visibles en el contorno | PROPUESTA |
| Cara | Dos ojos ovalados y boca pequeña integrados en el cuerpo | PROPUESTA |
| Extremidades | Cortas, simples y conectadas directamente a la masa | PROPUESTA |
| Material | Pasta cocida con brillo satinado moderado | PROPUESTA |
| Paleta | Dorada cocida, paleta A del documento 40 | PROPUESTA |
| Personalidad visual | Curioso, valiente, impulsivo y persistente | PROPUESTA heredada |
| Accesorios | Ninguno en la primera prueba | RECOMENDACIÓN |

No sumar nariz, ropa, armas, sombreros, calzado ni adornos para completar la silueta. Solo incorporarlos si una prueba demuestra que son necesarios y se aprueban por separado.

## 4. Reglas obligatorias para la prueba

1. Producir primero una silueta monocromática, sin textura, brillos ni accesorios.
2. La criatura debe reconocerse como pasta agrupada por su contorno y estructura.
3. La cara debe permanecer integrada en el cuerpo; no crear una cabeza humana separada.
4. Mantener una lectura clara en tamaño reducido, sin depender de detalles de un píxel que desaparezcan al escalar.
5. Usar una única dirección de luz y mantenerla entre todas las variantes.
6. No cambiar simultáneamente silueta, proporciones, pose, material y paleta durante una comparación.
7. La pose de ataque debe derivar del mismo cuerpo neutral; no rediseñar al personaje para hacer la acción.
8. Comparar a Spaghetti junto al Soldado Tomate en una composición de combate, no únicamente aislado sobre fondo vacío.

## 5. Entregables mínimos

| Orden | Entregable | Criterio |
|---:|---|---|
| 1 | Silueta neutral monocromática | Reconocible y equilibrada sin color |
| 2 | Referencia neutral candidata | Cuerpo completo, orientación consistente y encuadre limpio |
| 3 | Prueba de paleta y material | Aplicada sobre la misma silueta, sin cambiar anatomía |
| 4 | Comparación con Soldado Tomate | Ambos se leen con claridad y tienen jerarquía visual |
| 5 | Pose de ataque | Conserva identidad, proporciones y materiales |
| 6 | Registro de revisión | Decisión, observaciones y cambios pendientes |

No se exige todavía una resolución en píxeles, tamaño de lienzo, escala de cámara ni tamaño definitivo de sprite. Esos valores deben decidirse después de probar la composición real de combate.

## 6. Método de comparación

Para que las pruebas sean útiles:

- **Prueba A — silueta:** comparar las tres alternativas del documento 36 en monocromo, con escala y encuadre idénticos.
- **Prueba B — anatomía y cara:** usar la silueta seleccionada provisionalmente y comparar proporciones y tratamientos faciales sin cambiar la cámara.
- **Prueba C — material:** aplicar los acabados del documento 39 sobre la misma versión.
- **Prueba D — color:** aplicar las paletas del documento 40 sobre el mismo sprite y material.
- **Prueba E — combate:** ubicar la mejor candidata frente al Soldado Tomate y comprobar contraste, lectura y tamaño.

Registrar para cada variante: identificador, cambios realizados, ventajas, problemas y decisión. No elegir una variante por ser más detallada; priorizar lectura, personalidad y facilidad de mantener consistencia.

## 7. Animación y alcance

Para el primer combate, el objetivo de producción es deliberadamente pequeño:

- Una imagen neutral aprobada.
- Una pose de ataque aprobada.
- Movimiento corto, anticipación, retroceso, rebote, impacto y destello mediante programación cuando sea posible.
- Pose de daño solo si los efectos programados no comunican el impacto.
- Victoria y ciclos de locomoción quedan fuera de esta primera tanda.

No producir ciclos de caminar, correr o saltar, ni spritesheets extensos antes de validar que el combate los necesita.

## 8. Uso en DENTOPIA Asset Studio

Cuando exista una imagen candidata:

1. Importarla a Asset Library como **Concept**, no como arte aprobado.
2. Completar procedencia, autoría/proveedor, fecha y licencia conocida.
3. Vincularla como Master Reference en Character Workshop.
4. Crear los briefs de pose a partir de esta referencia y adjuntarla manualmente al generador externo si admite imágenes de referencia.
5. Ejecutar Quality Review a tamaño real y en composición de combate.
6. Aprobar el asset y la identidad solo después de la revisión humana.

El Studio es local-first: sus datos de IndexedDB pertenecen al navegador donde se cargan. Este documento no crea automáticamente registros ni imágenes en la biblioteca local.

## 9. Lista de aprobación

La identidad no pasa a producción hasta cumplir todos los puntos:

- [ ] Silueta elegida explícitamente.
- [ ] Construcción de hebras y masa corporal aprobada.
- [ ] Proporciones y extremidades aprobadas.
- [ ] Rostro aprobado.
- [ ] Material aprobado.
- [ ] Paleta aprobada.
- [ ] Referencia neutral completa y legible a tamaño real.
- [ ] Contraste comprobado junto al Soldado Tomate.
- [ ] Procedencia y licencia del asset registradas.
- [ ] Quality Review aprobado.
- [ ] Identidad aprobada en Character Workshop.

Si un cambio posterior altera silueta, anatomía, cara, material o paleta, volver a Revision y revisar las poses vinculadas.

## 10. Decisiones que siguen pendientes

- Silueta definitiva.
- Anatomía y proporciones definitivas.
- Forma exacta de ojos, pupilas y boca.
- Acabado de superficie.
- Paleta final.
- Resolución, tamaño de sprite y escala de presentación.
- Orientación y encuadre definitivos de la referencia.

## 11. Documentos relacionados

- [Ficha maestra de identidad](35-spaghetti-character-master.md)
- [Estudio de silueta](36-spaghetti-silhouette-study.md)
- [Anatomía y proporciones](37-spaghetti-anatomy-proportions.md)
- [Rostro y expresiones](38-spaghetti-face-and-expressions.md)
- [Material y superficie](39-spaghetti-material-surface.md)
- [Paleta cromática](40-spaghetti-color-palette.md)
- [Character Workshop](34-character-workshop-production.md)
- [Plan de combate](17-combat-prototype-spec-v1.md)

**Resultado esperado:** una referencia neutral consistente y una pose de ataque derivada, listas para revisión; no declarar arte final hasta superar la lista de aprobación.
