# 49. Spaghetti — Variante F: Modelo A + tenedor vertical

**Estado:** nueva opción procedural para revisión; NO aprobada  
**Versión:** 0.1  
**Fecha:** 27 de diciembre de 2026  
**Herramienta:** [DENTOPIA 3D Model Studio](https://matibh.github.io/Dentopia/model-studio/)

## 1. Decisión de diseño

F utiliza el **mismo constructor y los mismos parámetros de la variante A — Nudo vertical**. El cuerpo, el rostro, las hebras, los brazos, los apoyos y la paleta base no se rediseñan para esta opción.

El único elemento nuevo es un tenedor metálico grande, integrado dentro de la silueta del conjunto de spaghetti. El tenedor ya no debe quedar apoyado al costado: su eje entra entre las hebras y queda visualmente rodeado por la pasta, manteniendo visible el mango que sobresale por arriba y las púas que continúan hacia abajo. A no cambia y E se conserva como otra alternativa.

## 2. Orientación obligatoria del tenedor

El tenedor debe estar parado, en posición vertical:
- **Mango hacia arriba.**
- **Puente/cabezal en la parte inferior.**
- **Las cuatro púas apuntan hacia abajo**, hacia el suelo.
- El mango queda visible por encima de la silueta de Spaghetti.
- Las púas se extienden hacia abajo y deben distinguirse claramente.

No invertir la orientación: las púas nunca deben quedar arriba. No inclinar el tenedor en diagonal en la pose neutral inicial.

El tenedor queda centrado hacia el frente-derecho del cuerpo, pero dentro de la silueta de pasta y no separado como un objeto lateral. Debe parecer un utensilio de mesa de acero inoxidable cromado, de gran pulido, no un arma ni una pieza fantástica.

### Acabado metálico

- Mango más largo y grueso, con terminación ovalada suave.
- Cabezal más ancho y cuatro púas más largas y claramente separadas.
- Acero tipo cromo: metalness alto, rugosidad muy baja y clearcoat casi perfecto.
- El visor utiliza un entorno de reflexión HDR/PMREM para que el tenedor refleje paneles claros y oscuros, y no quede como una pieza gris mate.
- La comparación entre variantes usa el mismo entorno de reflexión.
- Los brillos deben formar reflejos definidos y elegantes sin quemar toda la superficie a blanco.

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
1. El cuerpo de F coincide con A cuando se oculta el tenedor.
2. El mango queda claramente arriba.
3. Las cuatro púas apuntan hacia abajo.
4. El accesorio se entiende como tenedor a primera vista.
5. El tenedor parece insertado dentro del spaghetti, no separado al costado.
6. El acabado refleja el entorno como acero cromado pulido, con reflejos visibles y sin apariencia plástica.
7. La ubicación no tapa los ojos ni la boca.
8. La composición completa sigue siendo legible en cámara de tres cuartos y a escala de combate.

F es una opción nueva de presentación, no una aprobación de A ni de Spaghetti como identidad maestra.

## 5. Historial

El historial de F es independiente. Cada nueva iteración guarda sus parámetros y estado bajo F sin reemplazar los registros de A, B, C, D o E. La geometría del personaje procede de A; la diferencia de F reside en la posición, tamaño y acabado reflectante del tenedor.
