# 40. Spaghetti — Estudio de paleta cromática

**Estado:** PROPUESTA DE PALETA — no aprobada  
**Versión:** 0.1  
**Fecha:** 27 de diciembre de 2026  
**Personaje:** Spaghetti  
**Bases:** [Ficha maestra](35-spaghetti-character-master.md) · [Material y superficie](39-spaghetti-material-surface.md) · [Rostro y expresiones](38-spaghetti-face-and-expressions.md) · [Dirección artística](07-art-direction.md) · [Battle Screen Layout](18-battle-screen-layout.md)

---

## 1. Objetivo

Proponer una paleta compacta para que Spaghetti se lea como una criatura de pasta, conserve volumen y contraste, y se distinga del Soldado Tomate en la arena.

Los valores HEX de este documento son **muestras iniciales de trabajo**, no colores aprobados ni una paleta global del juego. Deben probarse sobre el sprite, el fondo de la arena y la interfaz antes de adoptarse.

## 2. Reglas cromáticas

- La identidad principal debe venir de tonos de pasta cálidos, no de rojos que compitan con el Soldado Tomate.
- El color base debe ocupar la mayor parte del cuerpo.
- Luces y sombras deben separar grupos de hebras y describir volumen.
- El brillo satinado será pequeño y controlado; no convertir la pasta en plástico aceitoso.
- La cara necesita contraste suficiente para leerse en miniatura.
- No usar negro puro para cada separación interna: reservar el contorno oscuro para el borde y las zonas profundas.
- La paleta debe funcionar con la iluminación general de la arena.
- Mantener los mismos colores entre neutral y ataque; solo cambia su distribución por la pose y la luz.

## 3. Paleta candidata A — pasta dorada cocida

**Dirección recomendada para la primera prueba.** Busca un amarillo cálido ligeramente dorado, separado del rojo del enemigo y con suficiente diferencia entre luz, base y sombra.

| Función | Muestra | HEX | Uso |
|---|---|---|---|
| Brillo máximo | Marfil cálido | `#FFF0B8` | Pocos píxeles en curvas superiores |
| Luz | Amarillo crema | `#F6D77A` | Superficies orientadas a la luz |
| Base | Dorado pasta | `#DDA642` | Mayor superficie del cuerpo |
| Sombra | Ocre tostado | `#A96B2D` | Curvas inferiores y cruces de hebras |
| Sombra profunda | Marrón cálido | `#70452B` | Separaciones puntuales y contorno interno |
| Rasgos faciales | Marrón muy oscuro | `#38251F` | Pupilas, boca y detalles mínimos |

La paleta evita el amarillo puro y el naranja rojizo. El objetivo es que el personaje parezca pasta dorada, no queso fundido ni una criatura de salsa.

## 4. Colores alternativos para comparar

No mezclar estas alternativas dentro de una misma versión. Cada una representa una dirección cromática distinta que debe probarse sobre la misma silueta.

### B. Pasta crema

| Función | HEX |
|---|---|
| Brillo | `#FFF4D8` |
| Luz | `#F2DDAA` |
| Base | `#D8B879` |
| Sombra | `#A98250` |
| Sombra profunda | `#654A35` |
| Rasgos faciales | `#30231D` |

Lectura: más suave y menos saturada. Riesgo: puede perder presencia sobre fondos cálidos o parecer masa de pan.

### C. Pasta ámbar

| Función | HEX |
|---|---|
| Brillo | `#FFE0A0` |
| Luz | `#F4B95F` |
| Base | `#C98235` |
| Sombra | `#8F512A` |
| Sombra profunda | `#593323` |
| Rasgos faciales | `#2C1E1A` |

Lectura: más intensa y contrastada. Riesgo: puede acercarse demasiado a tonos de salsa, caramelo o comida frita.

## 5. Cara y legibilidad

Para la primera prueba:
- Usar un tono oscuro cálido para pupilas y boca, evitando negro puro como primera opción.
- Mantener los ojos claramente separados del color base del cuerpo.
- Si los ojos necesitan una zona clara, probar marfil cálido sin agregar más colores a toda la cara.
- No introducir iris de varios colores, brillos múltiples, cejas ni dientes hasta demostrar que son necesarios.
- No colorear la boca de rojo: podría confundirse con salsa o con el enemigo.

La cara debe conservar la misma posición y proporciones definidas en la ficha maestra. La paleta no debe usarse para ocultar problemas de construcción facial.

## 6. Contraste frente al Soldado Tomate

La paleta de Spaghetti debe mantener una familia amarilla/dorada y marrón cálida. El Soldado Tomate debe conservar su lectura roja como enemigo.

Pruebas obligatorias:
1. Spaghetti y Soldado Tomate juntos en la arena.
2. Ambos sprites reducidos a tamaño de combate.
3. Ambos convertidos a escala de grises para revisar valores.
4. Siluetas negras sobre el mismo fondo.
5. Spaghetti sobre un fondo cálido y sobre uno frío.

Criterios:
- Spaghetti debe identificarse primero por su forma y material.
- No debe fundirse con el fondo ni con los efectos de fuego/salsa.
- Su cara debe seguir legible sin aumentar el tamaño de los ojos artificialmente.
- La separación entre personajes no puede depender solo del matiz: los valores de luz y sombra también deben distinguirlos.

## 7. Cantidad de colores y uso eficiente

La paleta candidata principal contiene seis colores. No agregar tonos intermedios automáticamente.

Reglas:
- Reutilizar el color base en todas las hebras que compartan iluminación.
- Usar la sombra profunda solo en zonas pequeñas.
- Evitar degradados automáticos y ruido de un píxel.
- Si una transición necesita un color adicional, justificarlo con una mejora visible a tamaño real.
- Mantener transparencia fuera de la paleta del personaje.
- Registrar cualquier color extra en Character Workshop y en el manifest de producción.

La cantidad de colores es una guía de control, no una restricción técnica definitiva.

## 8. Prueba comparativa requerida

Crear tres versiones del mismo sprite, con idéntica silueta, cara, iluminación y tamaño:
- A. Pasta dorada cocida.
- B. Pasta crema.
- C. Pasta ámbar.

No cambiar simultáneamente anatomía, expresión, textura ni cámara. La única variable de la comparación debe ser la paleta.

Evaluar:
- Lectura como pasta.
- Separación respecto del Soldado Tomate.
- Legibilidad de ojos y boca.
- Volumen de las hebras.
- Contraste en escala de grises.
- Coherencia con la arena y el estilo general de DENTOPIA.

## 9. Recomendación

Probar primero **A. Pasta dorada cocida**. Es la dirección que mejor equilibra identidad gastronómica, calidez y diferenciación cromática frente al enemigo rojo.

No marcarla como aprobada hasta verla en el contexto de combate. Si se pierde contra el fondo o se acerca demasiado al naranja del escenario, ajustar primero los valores de luz y sombra, no sumar colores sin criterio.

## 10. Qué queda pendiente

- Elección final entre A, B y C.
- Ajuste de HEX sobre el sprite real.
- Colores definitivos de ojos y boca.
- Contraste en la arena.
- Relación con los efectos de fuego, salsa y daño.
- Paleta final vinculada en Character Workshop.
- Revisión y aprobación de la referencia maestra.

## 11. Documentos relacionados

- [Ficha maestra de Spaghetti](35-spaghetti-character-master.md)
- [Estudio de silueta](36-spaghetti-silhouette-study.md)
- [Anatomía y proporciones](37-spaghetti-anatomy-proportions.md)
- [Rostro y expresiones](38-spaghetti-face-and-expressions.md)
- [Material y superficie](39-spaghetti-material-surface.md)
- [Dirección artística](07-art-direction.md)
- [Character Workshop](34-character-workshop-production.md)
