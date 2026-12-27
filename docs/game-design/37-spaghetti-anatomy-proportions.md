# 37. Spaghetti — Propuesta de anatomía y proporciones

**Estado:** PROPUESTA PARA PRUEBA — no aprobada como diseño final  
**Versión:** 0.1  
**Fecha:** 27 de diciembre de 2026  
**Alternativa de partida:** A. Nudo vertical  
**Documentos base:** [Ficha maestra](35-spaghetti-character-master.md) · [Estudio de silueta](36-spaghetti-silhouette-study.md)

---

## 1. Objetivo

Convertir la silueta candidata de nudo vertical en una guía de construcción proporcional. El objetivo es que el personaje pueda dibujarse de forma consistente en una primera prueba monocromática, sin decidir todavía resolución, píxeles, paleta, textura ni arte final.

Todas las medidas de este documento son relativas. Se usan para comparar partes del cuerpo y no representan tamaños de sprite.

## 2. Principio anatómico

**El cuerpo es una única agrupación viva de hebras de pasta.**

Spaghetti no debe construirse como una cabeza, un torso y una peluca. La masa principal mantiene unida la identidad del personaje. Las extremidades aparecen como prolongaciones de esa masa, no como piezas humanas pegadas.

La forma debe recordar a una madeja organizada que adquirió vida:
- Un volumen central reconocible.
- Hebras principales agrupadas, no cientos de fideos individuales.
- Algunos extremos visibles para comunicar el material.
- Pocas separaciones entre partes.
- Sin cuello ni cintura humana marcada.

## 3. Caja proporcional de referencia

Usar una altura total de **100 unidades imaginarias**. No son píxeles ni fijan el tamaño del sprite.

### Distribución vertical de trabajo

| Zona | Rango orientativo | Función |
|---|---:|---|
| Contorno superior | 0–15 | Puntas o curvas de hebras que completan la silueta |
| Masa corporal | 15–82 | Volumen principal; contiene la cara y el punto de unión de las hebras |
| Apoyos inferiores | 82–100 | Dos apoyos cortos que sostienen al personaje |

La masa corporal debe dominar la lectura. Los apoyos y las puntas superiores no pueden competir con ella.

### Distribución horizontal de trabajo

Tomar el ancho total del personaje como 100 unidades:
- Masa principal: aproximadamente 68–78 unidades.
- Ancho máximo, contando extremos de hebras y brazos: aproximadamente 90–100 unidades.
- Evitar que ambos lados queden perfectamente simétricos.
- Mantener el centro de gravedad dentro de la masa principal.

La relación general debe sentirse vertical y compacta, no como una figura extremadamente delgada ni como una pelota ancha.

## 4. Masa central

### Forma propuesta

- Volumen ovalado, ligeramente irregular y más ancho en su zona media.
- Parte superior redondeada, construida por continuidad de hebras; no debe parecer una cabeza separada.
- Base algo más estrecha para unir visualmente la masa con los apoyos inferiores.
- Contorno compuesto por pocos grupos de hebras bien definidos.
- Un cruce o agrupación central puede sugerir el nudo que mantiene unido el cuerpo.

### Qué evitar

- Torso humano con hombros y cintura.
- Cabeza redonda colocada encima del cuerpo.
- Una esfera completamente lisa que ya no comunique pasta.
- Demasiados bucles pequeños en el contorno.
- Hebras que parecen cabello levantado por el viento.

### Punto de unión

La zona media-baja puede contener un cruce de hebras que explique la cohesión del conjunto. Debe integrarse en la masa corporal; no dibujar una bola, botón o núcleo separado salvo que una prueba posterior demuestre que hace falta.

## 5. Cara

La cara todavía no tiene diseño definitivo. Para la prueba anatómica se reserva una zona compacta en el frente de la parte superior de la masa.

**Ubicación candidata:**
- Dentro del tercio superior del cuerpo principal.
- Orientada hacia la derecha en el layout de combate.
- Integrada directamente sobre la superficie de las hebras.
- Sin cabeza, cuello ni hocico independientes.

En esta etapa no se definen:
- Forma ni tamaño de los ojos.
- Cantidad exacta de elementos faciales.
- Forma de la boca.
- Cejas, pestañas u otros detalles.
- Expresión neutral definitiva.

La cara debe poder agregarse después sin alterar el contorno exterior de la silueta.

## 6. Brazos

### Propuesta

Dos brazos cortos formados por prolongaciones de hebras que nacen de los costados de la masa central.

- No construir hombros humanos.
- No separar brazos del material principal con una articulación gruesa.
- Mantenerlos cerca del cuerpo en la pose neutral.
- Dejar una separación negativa pequeña entre brazo y cuerpo solo cuando ayude a leer el contorno.
- Evitar dedos detallados en la primera prueba.

La pose de ataque podrá extender uno de los brazos mediante una deformación de la misma prolongación y movimiento programado. La anatomía base no debe cambiar entre idle y ataque.

El número, longitud final y forma de terminación de los brazos siguen pendientes de aprobación.

## 7. Apoyos inferiores

### Propuesta

Dos apoyos breves, formados por grupos de hebras compactadas. Su función es sostener la masa, no convertir a Spaghetti en un humanoide.

- Nacen directamente de la parte inferior del cuerpo.
- Son cortos y relativamente anchos para sostener el volumen.
- Mantienen contacto visual claro con la masa central.
- No necesitan zapatos ni calzado.
- Pueden tener una ligera orientación hacia el enemigo.

Evitar piernas largas, rodillas marcadas, muslos separados o pies grandes que desplacen la atención del cuerpo de pasta.

La separación exacta entre los apoyos queda pendiente. Debe probarse si una pequeña abertura mejora la lectura a tamaño real.

## 8. Hebras visibles y nivel de complejidad

Para que el sprite no se convierta en un conjunto de líneas difíciles de leer:

- Representar las hebras mediante grupos o bandas visuales, no mediante cada fideo individual.
- Dar prioridad a unas pocas curvas principales.
- Usar los extremos sueltos como acentos del contorno.
- Evitar que todas las hebras tengan el mismo grosor aparente.
- Mantener el interior más simple que el contorno.
- No agregar espirales cerradas como rasgo dominante: esa lectura pertenece a la propuesta de Fusilli.

No se fija todavía un número definitivo de hebras. La cantidad se decidirá en la prueba monocromática según la legibilidad.

## 9. Centro de gravedad y postura neutral

La postura neutral debe sentirse estable y preparada para el combate:
- Masa corporal ligeramente inclinada hacia el enemigo.
- Apoyos inferiores debajo del volumen central.
- Brazos cerca del cuerpo.
- Extremos de hebras controlados, sin movimiento exagerado.
- Sin pose de carrera, salto o movimiento continuo.

Spaghetti puede transmitir curiosidad e impulso con la inclinación y la expresión futura, sin necesitar una postura excesivamente dinámica.

## 10. Relación entre neutral y ataque

La pose de ataque debe derivarse de la anatomía neutral.

Cambios permitidos:
- Inclinar brevemente la masa central hacia adelante.
- Extender una prolongación de brazo.
- Desplazar parte del peso hacia el apoyo delantero.
- Usar anticipación y regreso mediante movimiento programado.

Cambios que deben evitarse:
- Crear una cabeza nueva.
- Separar hebras que en neutral forman el cuerpo.
- Alargar de golpe todo el personaje.
- Cambiar el número o ubicación de extremidades.
- Convertir el cuerpo en una espiral.
- Agregar armas o accesorios para que el ataque se entienda.

## 11. Pruebas de lectura

La primera prueba debe realizarse con una forma negra sólida sobre fondo claro, sin detalles interiores.

Crear estas tres variantes de prueba:
1. Vista principal de tres cuartos, orientada hacia la derecha.
2. Perfil simple hacia la derecha.
3. Miniatura reducida a la escala tentativa de combate.

Evaluar cada una con estas preguntas:
- ¿Se reconoce una criatura hecha de pasta?
- ¿Se entiende una masa central única?
- ¿Las extremidades parecen prolongaciones del cuerpo?
- ¿La cara podrá integrarse sin crear una cabeza separada?
- ¿Se diferencia de Fusilli?
- ¿Se mantiene legible a tamaño reducido?
- ¿Puede adoptar una pose de ataque sin cambiar de anatomía?

Si la silueta falla, modificar primero el volumen principal y las separaciones; no resolver el problema agregando color, accesorios o detalles.

## 12. Elementos todavía abiertos

Esta propuesta no fija:
- Cantidad exacta de hebras.
- Cantidad definitiva de brazos o apoyos.
- Proporciones exactas de ojos y boca.
- Textura y acabado de la pasta.
- Si la pasta se ve seca, cocida o con otro acabado.
- Paleta y valores HEX.
- Accesorios.
- Resolución, tamaño de lienzo o escala en píxeles.
- Vista final de cámara.

## 13. Criterio para avanzar

La anatomía podrá pasar a la siguiente etapa cuando la prueba monocromática:
- Mantenga una masa central clara.
- No parezca un humano con cabello de fideos.
- Se lea como pasta sin depender de textura o color.
- Se distinga de Fusilli.
- Permita añadir una cara sin crear una cabeza separada.
- Permita una pose de ataque derivada de la neutral.

Solo después se resolverán cara, material, paleta y detalles.

---

El tratamiento facial todavía pendiente se desarrolla en [38. Rostro y expresiones](38-spaghetti-face-and-expressions.md). Esta referencia no modifica ni aprueba la anatomía propuesta.

## 14. Documentos relacionados

- [Ficha maestra de Spaghetti](35-spaghetti-character-master.md)
- [Estudio de silueta de Spaghetti](36-spaghetti-silhouette-study.md)
- [Biblia de especies y criaturas](20-species-and-creature-bible.md)
- [Dirección artística](07-art-direction.md)
- [Battle Screen Layout](18-battle-screen-layout.md)
