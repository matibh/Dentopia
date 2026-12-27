# 42. Spaghetti — Plan de producción de la primera referencia

**Estado:** PLAN DE PRODUCCIÓN — identidad visual en DRAFT  
**Versión:** 1.0  
**Fecha:** 27 de diciembre de 2026  
**Personaje:** Spaghetti  
**Herramienta central:** DENTOPIA Asset Studio

---

## 1. Objetivo y resultado

Este plan convierte la especificación visual del documento 41 en una secuencia de trabajo ejecutable para producir la primera referencia neutral de Spaghetti.

El resultado de esta etapa no es una colección de imágenes finales. Es un proceso de pruebas controladas que debe terminar con:

1. Una silueta elegida mediante comparación.
2. Una construcción anatómica y facial coherente.
3. Un material y una paleta seleccionados.
4. Una referencia neutral candidata.
5. Una revisión junto al Soldado Tomate.
6. Una decisión registrada: aprobar, iterar o descartar.

La identidad seguirá en **Draft** hasta que la referencia maestra esté vinculada a Character Workshop, pase Quality Review y cumpla los seis controles de consistencia.

## 2. Reglas de producción

- Trabajar con una variable principal por etapa.
- Mantener iguales escala, encuadre, orientación, línea de apoyo y dirección de luz dentro de cada comparación.
- No agregar detalles para ocultar problemas de silueta.
- No producir poses derivadas antes de estabilizar la referencia neutral.
- Guardar los descartes útiles como Concept; no borrarlos ni confundirlos con aprobados.
- No fijar todavía resolución de sprite, tamaño de tile ni tamaño definitivo de lienzo.
- No depender de APIs pagas ni de generación automática. El dibujo, la importación y la corrección manual deben alcanzar para completar el proceso.

## 3. Preparación del proyecto en Asset Studio

Abrir el Studio y trabajar en la biblioteca local del navegador que se vaya a utilizar para producir los assets.

Crear un brief para la tarea con este identificador recomendado:

`SPG-REF-001`

**Título:** Spaghetti — primera referencia neutral  
**Tipo de trabajo:** Concept / Character Reference  
**Estado inicial:** Draft  
**Personaje relacionado:** Spaghetti  
**Documento guía:** 41 — Especificación maestra de referencia visual

Guardar una copia de seguridad JSON del Studio antes de iniciar y otra al cerrar cada etapa importante. La biblioteca y las fichas viven localmente en IndexedDB; no se sincronizan automáticamente entre navegadores o dispositivos.

### Metadatos mínimos por asset

- ID estable.
- Nombre legible.
- Personaje: Spaghetti.
- Pose: Study / Neutral / Attack según corresponda.
- Etapa y variante.
- Estado: Concept, In Review o Approved, según el flujo disponible.
- Fecha.
- Fuente: dibujo en Studio, importación o proveedor externo.
- Autor/proveedor y URL de origen, cuando corresponda.
- Licencia o condición de uso conocida.
- Notas de revisión.
- Referencia a la variante anterior, si deriva de otra.

No inventar autoría o licencia. Cuando un dato se desconozca, registrarlo expresamente como pendiente de verificación.

## 4. Nomenclatura y estructura de exportación

Usar nombres estables, en minúsculas y con guiones. Los nombres de archivo no deben depender de palabras como "final-final" o "nuevo".

### IDs de los estudios

| ID | Uso |
|---|---|
| `spg-sil-a-vertical-knot` | Silueta candidata A: nudo vertical |
| `spg-sil-b-loose-bundle` | Silueta candidata B: haz suelto |
| `spg-sil-c-spiral` | Silueta candidata C: espiral |
| `spg-anatomy-a` | Primera construcción anatómica |
| `spg-face-a` | Primera variante facial |
| `spg-material-a` | Prueba de material A |
| `spg-palette-a` | Prueba de paleta A |
| `spg-neutral-v001` | Primera referencia neutral candidata |
| `spg-attack-v001` | Primera pose de ataque candidata |

Los sufijos `a`, `b`, `c` identifican alternativas; `v001`, `v002` identifican revisiones sucesivas del mismo entregable. Nunca sobrescribir una versión que ya fue evaluada.

### Paquete de exportación recomendado

Al exportar el material revisado, organizarlo de esta manera:

```
dentopia-character-spaghetti/
  README.md
  character/
    reference/
      spg-neutral-v001.png
      silhouette/
        spg-sil-a-vertical-knot.png
        spg-sil-b-loose-bundle.png
        spg-sil-c-spiral.png
    studies/
      anatomy/
      face/
      material/
      palette/
    poses/
      attack/
  review/
    comparison-sheet.png
    review-log.md
  metadata/
    character.json
    asset-manifest.json
```

La estructura describe el paquete de entrega, no una función de carpetas automáticas del Studio. Usar ZIP, manifest y exportaciones disponibles; completar manualmente la organización del paquete cuando sea necesario.

## 5. Etapa A — Comparación de siluetas

**Objetivo:** elegir qué forma exterior comunica mejor que Spaghetti es una criatura formada por hebras de pasta.

Producir tres estudios monocromáticos:

- A — nudo vertical.
- B — haz suelto.
- C — espiral enrollada.

### Condiciones de comparación

- Sin cara, accesorios, textura ni brillos.
- Un único color de relleno y fondo neutro.
- Mismo encuadre, altura visual, orientación y línea de apoyo.
- Mostrar las tres alternativas juntas en una hoja comparativa.
- No agregar sombras que alteren artificialmente el contorno.

### Criterios de revisión

| Criterio | Pregunta |
|---|---|
| Lectura de pasta | ¿Se entiende que el cuerpo está formado por hebras? |
| Reconocimiento | ¿Se distingue de una bola, un humano o una madeja genérica? |
| Lectura reducida | ¿El contorno sigue siendo identificable a tamaño de combate? |
| Espacio para la cara | ¿La forma permite una expresión sin parecer una cabeza humana separada? |
| Producción | ¿Se puede repetir en otra pose sin redibujar todo el concepto? |

Registrar ventajas, problemas y elección provisional. Si ninguna funciona, modificar las alternativas y repetir; no elegir una por obligación.

## 6. Etapa B — Anatomía y rostro

Solo después de elegir una silueta provisional, estudiar la construcción interna.

Resolver en este orden:

1. Cómo se agrupan y conectan las hebras.
2. Qué zona constituye la masa central del cuerpo.
3. Cómo se integran las extremidades.
4. Dónde se ubican los ojos y la boca.
5. Qué elementos deben permanecer reconocibles en la pose de ataque.

No comparar anatomías diferentes con caras, materiales o colores distintos al mismo tiempo. Primero comprobar proporciones en monocromo. Después comparar las opciones de rostro manteniendo intacta la construcción corporal.

La recomendación inicial de dos ojos ovalados y boca pequeña es una candidata, no un requisito aprobado.

## 7. Etapa C — Material

Aplicar las alternativas del documento 39 sobre la misma versión anatómica y facial.

Comparar acabado cocido satinado, mate seco y suave/fresco sin cambiar la silueta, la iluminación ni la paleta base durante la prueba.

Revisar:
- Si la pasta parece pasta y no plástico, goma o metal.
- Si los brillos ayudan al volumen sin llenar el sprite de píxeles sueltos.
- Si las sombras separan hebras sin ensuciar la masa.
- Si el material puede mantenerse en una pose de ataque con pocos cambios.

Elegir un acabado provisional y dejar registradas las razones.

## 8. Etapa D — Paleta

Aplicar las paletas candidatas del documento 40 sobre exactamente el mismo diseño y material.

La primera tanda compara las tres paletas completas. Luego se pueden corregir valores específicos, sin rediseñar la forma.

Revisar:
- Diferencia suficiente entre luces, base y sombras.
- Lectura de las hebras a tamaño real.
- Expresión facial legible.
- Separación frente a fondos claros y oscuros.
- Coherencia cuando se coloca junto al Soldado Tomate.

La paleta dorada A es la primera recomendada para probar, no una decisión de color definitiva.

## 9. Etapa E — Prueba de combate con Soldado Tomate

Colocar a Spaghetti y al Soldado Tomate en una hoja de comparación que reproduzca la relación visual de la pantalla de batalla.

Mantener una escala relativa y una línea de apoyo coherentes. No agrandar a Spaghetti solo para hacerlo más simpático ni reducir al enemigo para resolver el contraste.

Revisar:
- Ambos personajes se identifican de inmediato.
- Sus siluetas no se confunden.
- Los colores principales se distinguen entre sí.
- La cara de Spaghetti continúa legible.
- El personaje no desaparece frente al escenario.
- Los dos caben dentro del encuadre de combate previsto.

Si todavía no existe una referencia visual aprobada del Soldado Tomate, utilizar su blockout o concepto provisional y marcar el contraste final como pendiente.

## 10. Etapa F — Referencia neutral y pose de ataque

Cuando las etapas anteriores tengan una dirección consistente, producir:

### Referencia neutral
- Cuerpo completo.
- Postura equilibrada y legible.
- Orientación y encuadre que puedan reutilizarse.
- Sin acción exagerada.
- Fondo transparente para el asset de personaje.
- Sin efectos, texto ni elementos de interfaz.

### Pose de ataque
- Mismo personaje y anatomía.
- Mismos rasgos faciales, material y paleta.
- Cambio de postura suficiente para comunicar el golpe.
- Sin accesorios ni poderes nuevos.
- Mismo encuadre y escala general que permitan comparar ambas poses.

No producir todavía hurt o victory. El impacto, la anticipación, el avance y la recuperación se resolverán primero con movimiento programado, de acuerdo con el pipeline del documento 13.

## 11. Hoja de revisión

Por cada etapa, conservar una hoja de comparación con:

| Campo | Registro |
|---|---|
| Etapa | Silueta / Anatomía / Rostro / Material / Paleta / Combate |
| Fecha | Día de revisión |
| Variantes | IDs exactos comparados |
| Condiciones | Escala, encuadre y luz utilizados |
| Mejor opción | ID de la candidata |
| Motivo | Qué mejora y por qué |
| Problemas | Qué no funciona |
| Decisión | Aprobar para la siguiente prueba / Iterar / Descartar |
| Pendientes | Qué falta validar |

Una opción puede avanzar a la siguiente etapa sin convertirse en canon. Usar el estado **seleccionada para prueba** cuando todavía no exista aprobación final.

## 12. Quality Review y Character Workshop

La referencia neutral solo puede proponerse para aprobación cuando:

- La silueta fue elegida y documentada.
- La anatomía y las proporciones están definidas.
- Rostro y rasgos distintivos son consistentes.
- Material y paleta fueron seleccionados.
- El sprite se entiende a tamaño de combate.
- La comparación con el Soldado Tomate no revela problemas graves.
- La procedencia y licencia están registradas.

Después:

1. Importar el PNG neutral a Asset Library.
2. Mantenerlo como Concept mientras se revisa.
3. Vincular el asset como Master Reference en Character Workshop.
4. Completar los seis controles del personaje.
5. Aprobar primero el asset en Quality Review.
6. Aprobar la identidad solo cuando la referencia y los controles estén validados.
7. Crear el brief de ataque a partir de la identidad aprobada.
8. Exportar un Character Pack para respaldar la versión.

No marcar la ficha Approved antes de cumplir las condiciones del documento 34.

## 13. Qué no hacer en esta etapa

- No fijar una resolución universal para todos los personajes.
- No producir animaciones largas ni spritesheets de locomoción.
- No sumar accesorios para diferenciar versiones.
- No mezclar pruebas de silueta, cara, material y color en una única comparación.
- No descartar los estudios que no ganaron si aportan información útil.
- No tratar una imagen generada como arte aprobado.
- No confiar en que el prompt externo adjuntará automáticamente la referencia maestra.
- No suponer que los registros de IndexedDB se sincronizan con GitHub o con otro navegador.

## 14. Criterio de cierre de esta etapa

La etapa se considera cerrada cuando existe una referencia neutral seleccionada, revisada y documentada; una pose de ataque coherente; una comparación de combate legible; y un registro claro de las decisiones aprobadas y pendientes.

**La resolución y el tamaño final de sprite se definirán al validar esta referencia dentro de la composición real de combate**, no por anticipado.

## 15. Documentos relacionados

- [Especificación maestra de referencia visual](41-spaghetti-master-visual-reference.md)
- [Ficha maestra de identidad](35-spaghetti-character-master.md)
- [Estudio de silueta](36-spaghetti-silhouette-study.md)
- [Anatomía y proporciones](37-spaghetti-anatomy-proportions.md)
- [Rostro y expresiones](38-spaghetti-face-and-expressions.md)
- [Material y superficie](39-spaghetti-material-surface.md)
- [Paleta cromática](40-spaghetti-color-palette.md)
- [Pipeline de producción de arte](13-art-production-pipeline.md)
- [Character Workshop](34-character-workshop-production.md)
- [DENTOPIA Asset Studio](31-dentopia-asset-studio.md)
- [Plan de combate](17-combat-prototype-spec-v1.md)
