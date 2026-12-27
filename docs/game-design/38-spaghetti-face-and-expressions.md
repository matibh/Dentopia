# 38. Spaghetti — Rostro y expresiones

**Estado:** PROPUESTAS PARA REVISIÓN — rostro todavía no aprobado  
**Versión:** 0.1  
**Fecha:** 27 de diciembre de 2026  
**Personaje:** Spaghetti  
**Base anatómica:** [37. Anatomía y proporciones](37-spaghetti-anatomy-proportions.md)

---

## 1. Objetivo

Definir cómo integrar una cara expresiva en la masa corporal de hebras de Spaghetti, sin convertirlo en un humanoide con cabello de pasta.

La cara debe:
- Leerse en el tamaño pequeño de combate.
- Reforzar una personalidad curiosa, valiente e impulsiva.
- Mantener la anatomía de una criatura formada por hebras.
- Funcionar en una pose neutral y una de ataque.
- Requerir muy pocas variantes de arte.

Este documento presenta alternativas y una recomendación. Ninguna está aprobada como diseño final.

## 2. Reglas anatómicas de la cara

La cara se integra directamente en la parte superior de la masa principal. No hay cabeza separada, cuello ni una pieza de piel o máscara.

Reglas de trabajo:
- Ojos y boca pertenecen a la superficie del cuerpo.
- La cara se orienta hacia el enemigo, a la derecha en el layout del primer combate.
- La orientación debe funcionar en una vista de tres cuartos.
- El área facial debe estar despejada lo suficiente para no perder los rasgos entre las hebras.
- Las hebras pueden enmarcar la cara, pero no deben parecer flequillo o cabello.
- La expresión se construye con pocos rasgos grandes y legibles.
- No agregar nariz, orejas ni otros rasgos humanos por defecto.

La ubicación precisa y el tamaño relativo deben ajustarse durante la prueba monocromática y la prueba a escala real.

## 3. Tres tratamientos faciales posibles

### A. Rostro simple y expresivo — recomendado para la primera prueba

**Idea:** dos ojos ovalados claramente legibles y una boca pequeña. Los ojos se integran en la masa de pasta sin separar una cabeza.

Características propuestas:
- Dos ojos de forma simple, con pupilas que puedan dirigir la mirada hacia el enemigo.
- Separación suficiente para reconocer ambos ojos en la vista de tres cuartos.
- Boca pequeña debajo de los ojos.
- Sin nariz.
- Sin orejas.
- Cejas solo si fueran necesarias para hacer legible la expresión de ataque.
- Sin dientes ni lengua en la primera versión.

**Ventajas**
- Se entiende rápidamente.
- Permite expresar curiosidad, determinación y daño con pocos cambios.
- No requiere detalles faciales numerosos.
- Es sencillo de mantener consistente entre poses.

**Riesgos**
- Puede resultar demasiado genérico si los ojos y la boca se colocan como una cara humana sobre un cuerpo cualquiera.
- La posición debe seguir la superficie y el volumen de la madeja.

**Control:** la cara tiene que parecer parte de la criatura, no un sticker pegado.

### B. Ojos pequeños y rostro mínimo

**Idea:** dos ojos muy pequeños y una boca casi imperceptible.

**Ventajas**
- Mantiene la atención en la forma de pasta.
- Reduce la cantidad de píxeles dedicados al rostro.
- Puede resultar simpático y discreto.

**Riesgos**
- Puede perderse a tamaño real de combate.
- Limita la expresión de personalidad.
- Obliga a usar más movimiento corporal o efectos para comunicar emociones.

**Control:** si los ojos dejan de leerse al reducir la imagen, esta alternativa no sirve para el MVP.

### C. Rostro parcialmente integrado entre las hebras

**Idea:** los ojos y la boca aparecen en un espacio visual formado por el cruce de las hebras principales. El contorno facial no se dibuja como una zona separada.

**Ventajas**
- Refuerza la idea de que el personaje está hecho completamente de pasta.
- Puede darle una identidad más propia.
- Evita una cabeza redonda independiente.

**Riesgos**
- Las hebras pueden cruzarse visualmente con ojos y boca.
- La expresión podría perder claridad.
- Es más difícil mantener el rostro consistente entre la pose neutral y la de ataque.

**Control:** solo avanzar con esta alternativa si la cara sigue siendo legible en una silueta y miniatura simples.

## 4. Recomendación

Probar primero **A. Rostro simple y expresivo**, con ojos ovalados y boca pequeña.

La recomendación no fija todavía:
- Color de ojos.
- Forma exacta de pupilas.
- Grosor o estilo de contorno.
- Forma definitiva de la boca.
- Presencia de cejas.
- Valores de tamaño en píxeles.

Primero validar que la cara se integra en el cuerpo y se reconoce a tamaño pequeño. Después se podrán elegir los detalles.

## 5. Ubicación y proporciones relativas

Tomando la masa corporal principal como referencia:

- La cara ocupa una zona compacta del frente de la parte superior.
- Los ojos se ubican en una misma región visual, siguiendo la orientación de la superficie.
- La boca se sitúa debajo, sin acercarse tanto a los ojos como para confundirse con ellos.
- El conjunto facial debe quedar dentro del volumen del cuerpo, sin sobresalir como una máscara.
- El rostro no debe ocupar tanta superficie que la pasta deje de ser el rasgo dominante.

No se fijan porcentajes ni dimensiones exactas. Se resolverán al probar la cara sobre una silueta real, primero en negro y luego con valores de luz y sombra.

## 6. Expresiones necesarias

Para el MVP, limitarse a una expresión neutral y una de ataque. La reacción de daño se resuelve inicialmente con efectos programados; solo se crea una variante facial si las pruebas demuestran que hace falta.

| Estado | Ojos | Boca | Producción |
|---|---|---|---|
| Neutral / Idle | Abiertos, mirada dirigida hacia el enemigo | Cerrada, pequeña y tranquila | Integrada en la referencia maestra |
| Attack | Mirada concentrada; se pueden estrechar ligeramente | Pequeña abertura o gesto firme | Incluida en la única pose de ataque |
| Hurt | Cerrados o comprimidos brevemente | Gesto corto de impacto | Opcional; probar primero destello, retroceso y squash por código |
| Victory | Abiertos y relajados | Sonrisa leve opcional | Fuera de la primera producción |

No hace falta crear un sprite independiente para cada expresión. El objetivo es que las expresiones requeridas queden integradas en las dos imágenes principales, o que el juego use efectos programados cuando sea suficiente.

## 7. Personalidad comunicada por la cara

La personalidad propuesta en la biblia de criaturas es curiosa, valiente, impulsiva y persistente.

La cara debería comunicar:
- **Curiosidad:** mirada atenta, abierta y orientada hacia lo que sucede.
- **Valentía:** no transmitir miedo permanente ante el enemigo.
- **Impulso:** determinación visible al comenzar el ataque.
- **Persistencia:** incluso después de recibir daño, volver a la expresión neutral sin quedar abatido.

Evitar que Spaghetti tenga siempre una sonrisa enorme o una expresión de enojo. Debe poder cambiar de emoción durante el combate.

## 8. Reglas de consistencia facial

Cuando se apruebe la referencia maestra:
1. La separación y ubicación de los ojos no cambian entre poses.
2. La cara conserva su posición respecto de la masa corporal.
3. La orientación de la mirada responde a la acción, pero los ojos no migran por el cuerpo.
4. La boca puede cambiar para expresar ataque o daño sin alterar la anatomía.
5. No se agregan rasgos nuevos en una pose que no existan en la ficha maestra.
6. El rostro debe conservar legibilidad en tamaño pequeño.
7. No usar accesorios para resolver una cara que no funciona.

## 9. Prueba visual pendiente

Antes de aprobar el rostro se debe preparar una comparación sin color con:
- La misma silueta base.
- Alternativa A, B y C aplicadas en la misma posición.
- Una miniatura de cada cara a tamaño de combate.
- Una vista de tres cuartos orientada a la derecha.

La comparación debe responder:
- ¿Qué cara se reconoce primero?
- ¿Cuál parece pertenecer al cuerpo de pasta?
- ¿Cuál transmite curiosidad sin verse infantil en exceso?
- ¿Cuál permite leer determinación durante el ataque?
- ¿Cuál requiere menos píxeles y variantes?

Si A resulta legible y coherente, no seguir agregando detalles.

## 10. Qué queda pendiente

- Forma definitiva de ojos y pupilas.
- Separación y tamaño de los ojos.
- Forma de la boca.
- Si hacen falta cejas.
- Expresión neutral final.
- Expresión de ataque final.
- Si el daño requiere expresión dibujada o alcanza con efectos.
- Contraste y colores faciales, a decidir con la paleta general.
- Tamaño y resolución de producción.

## 11. Criterio de aprobación

El rostro podrá aprobarse cuando:
- Se vea integrado en la masa de hebras.
- No parezca una cara humana pegada a una peluca.
- Se entienda en tamaño real de combate.
- Exprese neutralidad y determinación con pocos rasgos.
- Mantenga consistencia entre la imagen maestra y la pose de ataque.
- No requiera una secuencia larga de expresiones.

---

## 12. Documentos relacionados

- [Ficha maestra de Spaghetti](35-spaghetti-character-master.md)
- [Estudio de silueta](36-spaghetti-silhouette-study.md)
- [Anatomía y proporciones](37-spaghetti-anatomy-proportions.md)
- [Biblia de especies y criaturas](20-species-and-creature-bible.md)
- [Dirección artística](07-art-direction.md)
- [Battle Screen Layout](18-battle-screen-layout.md)
