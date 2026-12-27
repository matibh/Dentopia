# 39. Spaghetti — Material y superficie

**Estado:** PROPUESTAS PARA REVISIÓN — material todavía no aprobado  
**Versión:** 0.1  
**Fecha:** 27 de diciembre de 2026  
**Personaje:** Spaghetti  
**Bases:** [Ficha maestra](35-spaghetti-character-master.md) · [Anatomía](37-spaghetti-anatomy-proportions.md) · [Rostro y expresiones](38-spaghetti-face-and-expressions.md) · [Dirección artística](07-art-direction.md)

---

## 1. Objetivo

Definir cómo debe leerse visualmente la pasta que forma el cuerpo de Spaghetti. El material debe comunicar pasta de manera inmediata, funcionar en pixel art moderno y mantener una superficie legible a tamaño pequeño.

Este documento compara tres direcciones. No establece todavía si la pasta está seca, cocida o fresca, y no aprueba una apariencia definitiva.

## 2. Principios de material

- El material es pasta, no piel, pelo, goma ni tela.
- La superficie debe seguir la forma de las hebras y de la masa corporal.
- Los grupos de píxeles deben describir volumen; no llenar el cuerpo de ruido o puntos aislados.
- Los brillos deben ayudar a separar las hebras, no convertirlas en plástico.
- La textura no puede competir con la cara ni romper la lectura de la silueta.
- El mismo material debe mantenerse entre neutral y ataque.
- La iluminación seguirá la dirección general de la escena y no cambiará entre poses.
- No usar blur, filtros fotográficos ni degradados suaves que contradigan el pixel art.

## 3. Tres direcciones posibles

### A. Pasta cocida con brillo suave — recomendada para la primera prueba

**Idea:** hebras flexibles, de superficie lisa y con un brillo cálido muy controlado.

Características:
- Volumen redondeado, pero con curvas y bandas que sugieren hebras.
- Luces pequeñas y agrupadas en las zonas orientadas hacia la luz.
- Sombras cálidas en los cruces y zonas internas.
- Brillo satinado, nunca efecto plástico o mojado exagerado.
- Separación entre hebras mediante cambios de valor y contorno, no mediante líneas negras en cada fideo.

Ventajas:
- Se reconoce como pasta cocida.
- Puede reforzar la idea de criatura flexible.
- Permite una lectura cálida y amigable.
- Los brillos pueden resolverse con pocos clusters reutilizables.

Riesgos:
- Demasiado brillo puede parecer aceite, caramelo o plástico.
- Una superficie demasiado lisa puede ocultar que el cuerpo está compuesto por hebras.

**Control:** la pasta debe parecer cocida y flexible, no cubierta de una capa líquida.

### B. Pasta seca — alternativa mate

**Idea:** hebras firmes, de acabado mate y con una textura muy sutil.

Características:
- Superficie poco reflectante.
- Luces amplias y discretas.
- Variaciones de valor pequeñas para sugerir material seco.
- Contorno firme y menos sensación de flexibilidad.

Ventajas:
- Diferencia claramente el material de superficies húmedas o gelatinosas.
- Puede producir una silueta firme y fácil de leer.
- Reduce la cantidad de brillos necesarios.

Riesgos:
- Puede parecer madera, cartón o fideos crudos rígidos.
- La criatura podría perder parte de su personalidad flexible.
- El detalle mate puede desaparecer al reducir el sprite.

**Control:** no simular rugosidad con ruido pixel a pixel; usar pocos clusters de textura.

### C. Pasta fresca — alternativa suave y ligeramente húmeda

**Idea:** hebras más blandas, con una superficie lisa y un brillo apenas visible.

Características:
- Curvas suaves y agrupaciones más compactas.
- Sombras redondeadas.
- Brillos pequeños, menos definidos que en la opción A.
- Sensación de masa flexible, sin aspecto líquido.

Ventajas:
- Puede comunicar elasticidad y vida.
- Encaja con una criatura formada por pasta.
- Permite transiciones suaves entre cuerpo y extremidades.

Riesgos:
- Puede confundirse con masa, plastilina o goma.
- La identidad de pasta larga podría depender demasiado de la silueta.
- Puede requerir más trabajo para separar hebras sin ruido.

**Control:** las hebras deben seguir siendo identificables; no convertir el cuerpo en una masa uniforme.

## 4. Comparación preliminar

| Criterio | A. Cocida satinada | B. Seca mate | C. Fresca suave |
|---|---|---|---|
| Lectura inmediata como pasta | Alta | Alta | Media |
| Sensación de flexibilidad | Alta | Baja | Alta |
| Riesgo de parecer plástico | Medio | Bajo | Medio |
| Riesgo de parecer masa o goma | Bajo | Bajo | Alto |
| Lectura a tamaño pequeño | Alta | Alta | Media |
| Complejidad de pixel clusters | Media | Baja | Media |
| Coherencia con una criatura expresiva | Alta | Media | Alta |

La tabla expresa una hipótesis de diseño; debe validarse en una prueba monocromática y luego con valores de luz y sombra.

## 5. Recomendación de producción

Probar primero **A. Pasta cocida con brillo suave**, manteniendo el brillo muy discreto.

La elección es provisional. Se recomienda porque combina:
- Lectura clara de hebras.
- Sensación de flexibilidad.
- Volumen reconocible a tamaño pequeño.
- Compatibilidad con el lenguaje cálido y colorido de DENTOPIA.

Si la primera prueba parece aceitosa o plástica, reducir el brillo antes de cambiar la dirección completa del material.

## 6. Construcción en pixel art

Para la primera prueba:
- Usar pocos grupos de hebras grandes y reconocibles.
- Separar luces, medios tonos y sombras mediante clusters limpios.
- Reservar los brillos para las curvas que reciben luz.
- Usar sombras en los cruces para explicar qué hebra pasa por encima.
- Evitar contornear cada hebra de forma independiente.
- Mantener una zona facial despejada.
- No agregar poros, migas, manchas ni textura aleatoria.
- Revisar siempre la imagen al tamaño real de combate y ampliada con vecino más cercano.

No se fija aún cantidad de colores ni valores HEX. La paleta se definirá después de aprobar la silueta y el material.

## 7. Relación con luz y sombra

La referencia maestra deberá usar una sola dirección de luz, coherente con la dirección artística general del juego.

Reglas:
- La luz principal define las caras superiores y curvas expuestas.
- Los cruces de hebras generan sombras de contacto pequeñas.
- La sombra propia debe conservar el volumen sin oscurecer toda la masa.
- Los brillos no deben invadir los rasgos faciales.
- La pose de ataque conserva el mismo esquema de iluminación.

No agregar un contorno luminoso permanente ni una iluminación de estudio distinta a la de la arena.

## 8. Consistencia entre poses

La referencia neutral y la pose de ataque deben conservar:
- El mismo acabado superficial.
- El mismo grosor aparente de las hebras.
- La misma relación entre luces y sombras.
- La misma dirección de iluminación.
- El mismo nivel de textura.
- La misma paleta una vez aprobada.

La pose de ataque puede cambiar qué superficies reciben luz por su orientación, pero no debe parecer otro material.

## 9. Prueba pendiente

Cuando se produzca la primera referencia, comparar tres recortes del mismo cuerpo y la misma silueta:
1. Cocida satinada con brillo mínimo.
2. Seca mate.
3. Fresca suave.

Las tres pruebas deben compartir encuadre, volumen, cara provisional y escala. Solo cambia el tratamiento del material.

Evaluar:
- ¿Se reconoce como pasta sin depender del color?
- ¿Se distinguen las hebras sin dibujarlas una por una?
- ¿El brillo parece natural y no plástico?
- ¿La textura sigue legible a tamaño pequeño?
- ¿La cara continúa siendo el foco expresivo?
- ¿Se puede reutilizar el material en la pose de ataque sin redibujar todo?

## 10. Qué sigue pendiente

- Elección entre pasta cocida, seca o fresca.
- Intensidad exacta del brillo.
- Cantidad de clusters de luz, medio tono y sombra.
- Grosor visual de cada hebra.
- Paleta y valores HEX.
- Relación exacta entre contorno y sombras internas.
- Resolución y tamaño final del sprite.

No aprobar el material hasta comparar las tres pruebas en el mismo tamaño de uso.

## 11. Documentos relacionados

- [Ficha maestra de Spaghetti](35-spaghetti-character-master.md)
- [Estudio de silueta](36-spaghetti-silhouette-study.md)
- [Anatomía y proporciones](37-spaghetti-anatomy-proportions.md)
- [Rostro y expresiones](38-spaghetti-face-and-expressions.md)
- [Dirección artística](07-art-direction.md)
- [Character Workshop](34-character-workshop-production.md)
