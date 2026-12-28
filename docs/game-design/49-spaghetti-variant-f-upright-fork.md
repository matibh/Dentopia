# 49. Spaghetti — Variante F: Modelo A + tenedor vertical

**Estado:** nueva opción procedural para revisión; NO aprobada  
**Versión:** 0.2  
**Fecha:** 27 de diciembre de 2026  
**Herramienta:** [DENTOPIA 3D Model Studio](https://matibh.github.io/Dentopia/model-studio/)

## 1. Decisión de diseño

F utiliza el **mismo constructor y los mismos parámetros de la variante A — Nudo vertical**. Conserva el recorrido de las hebras y el rostro de A, pero libera el pequeño volumen de soporte interior en F para abrir un canal central. Ese canal permite que el tenedor atraviese el espiral y que los fideos de A lo rodeen visiblemente.

El tenedor debe pasar **por el centro del espiral**, no delante de la pasta, no detrás y nunca a un costado. El eje central atraviesa el cuerpo de arriba hacia abajo. Las hebras de spaghetti se enrollan alrededor de ese eje y lo cruzan visualmente por delante y por detrás, como una espiral que atrapa el utensilio. El mango es largo, de tamaño de un tenedor grande, y sobresale ampliamente por encima de la cabeza de pasta. Las cuatro púas son largas, están separadas, atraviesan la parte baja del cuerpo y sobresalen claramente por debajo de ambos pies. A no cambia y E se conserva como otra alternativa.

## 2. Orientación obligatoria del tenedor

El tenedor debe estar parado, en posición vertical:
- **Mango hacia arriba.**
- **Puente/cabezal en la parte inferior.**
- **Las cuatro púas apuntan hacia abajo**, hacia el suelo.
- El mango debe ser largo, como el de un tenedor grande: una sección visible amplia por encima de Spaghetti, no un cabito corto.
- Las cuatro púas son largas y separadas; atraviesan la parte inferior del personaje y sobresalen claramente por debajo de los pies.
- Las púas tienen un pequeño desplazamiento hacia el frente para que no queden tapadas por las piernas de fideos.

No invertir la orientación: las púas nunca deben quedar arriba. No inclinar el tenedor en diagonal en la pose neutral inicial.

El tenedor queda centrado en el eje del espiral, completamente dentro de la silueta de pasta salvo el mango superior y las puntas inferiores. Debe parecer un utensilio de mesa de acero inoxidable cromado, de gran pulido, no un arma ni una pieza fantástica.

### Tenedor low-poly

- Silueta simple y reconocible: mango recto, cuello corto, cabezal y cuatro púas.
- Geometría deliberadamente facetada, con cilindros de pocos lados y púas cónicas.
- Nada de anillos decorativos, remates ornamentales ni piezas innecesarias.
- Metal inoxidable brillante, con reflejos del entorno, pero manteniendo la lectura low-poly.
- El tenedor debe seguir siendo secundario: los fideos enrollados son los que dominan la silueta.

## 3. Conservación de la variante A

El modelo A debe permanecer visual y geométricamente intacto:
- No modificar el número, forma o recorrido de sus hebras.
- No cambiar sus ojos ni su expresión.
- No añadir una nueva cara, masa de pasta ni un nido alternativo.
- No cambiar brazos, apoyos, altura o ancho.
- No reemplazar la paleta de A.

F referencia el constructor de A en tiempo de generación y suma el tenedor como un grupo de geometría separado. Esto evita duplicar el modelo y permite iterar el accesorio sin cambiar al protagonista base.

## 4. Revisión visual

Comprobar:
1. La disposición de fideos y el rostro de F coinciden con A; solo se libera el soporte interno para abrir el paso central.
2. El mango queda claramente arriba.
3. Las cuatro púas apuntan hacia abajo.
4. El accesorio se entiende como tenedor a primera vista.
5. El tenedor atraviesa físicamente el centro de la espiral.
6. Las hebras rodean el mango y las púas, pasando por delante y por detrás; no parece un objeto pegado al frente.
7. El diseño del tenedor es low-poly, simple y reconocible.
8. El metal mantiene reflejos visibles sin exceso de adornos.
9. La composición sigue siendo legible en cámara de tres cuartos y a escala de combate.

F es una opción nueva de presentación, no una aprobación de A ni de Spaghetti como identidad maestra.

## 5. Historial

El historial de F es independiente. Cada nueva iteración guarda sus parámetros y estado bajo F sin reemplazar los registros de A, B, C, D o E. El lenguaje de fideos y el rostro proceden de A; F adapta el centro de la pasta para que el tenedor atraviese el espiral y queda una variante independiente en su historial.
