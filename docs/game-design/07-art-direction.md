# DENTOPIA — Dirección artística 3D

**Versión:** 1.0  
**Estado:** dirección 3D decidida; diseños de personajes en iteración  
**Fecha:** 27 de diciembre de 2026

---

## 1. Dirección elegida

**3D estilizado, colorido y de aspecto artesanal.**

DENTOPIA se construirá como un RPG de criaturas comestibles en tres dimensiones. Los personajes deben tener volumen, siluetas simples y expresivas, materiales reconocibles y una identidad propia. No buscamos realismo fotográfico ni figuras genéricas de juguete.

La producción debe poder sostenerse con una sola persona y presupuesto objetivo USD 0. La calidad tiene que venir de la forma, la composición, los materiales y la consistencia, no de una cantidad innecesaria de polígonos o animaciones.

## 2. Reglas de diseño de personajes

- La especie se reconoce por la silueta antes de ver accesorios.
- El material forma parte de la anatomía: pasta, queso, salsa, masa, vegetal, etc.
- No cubrir un diseño débil con ropa, armas o adornos.
- Evitar proporciones humanas si la criatura no las necesita.
- Cada personaje debe mantener una escala y un lenguaje de materiales coherentes.
- La cara debe integrarse con el volumen; no pegar una máscara plana.
- Los modelos deben funcionar desde la cámara de combate y poder inspeccionarse alrededor en el Model Studio.
- La complejidad geométrica debe ser razonable para navegador.

## 3. Lenguaje de forma y materiales

### Criaturas

- Volúmenes claros, con curvas y uniones intencionales.
- Diferencias anatómicas visibles entre especies.
- Asimetría controlada para evitar figuras excesivamente perfectas.
- Pocos elementos secundarios.
- Siluetas legibles desde el encuadre real de juego.

### Materiales

Crear familias reutilizables:
- Pasta cocida, pasta seca y masa.
- Queso fresco, queso curado y corteza.
- Salsa, tomate, vegetales y hierbas.
- Harina, pan y migas.
- Madera, piedra y metales de arenas y edificios.

Los reflejos deben ayudar a explicar el material, no convertir cada objeto en plástico brillante. La rugosidad, el brillo y el color se revisan por separado para no cambiar demasiadas variables a la vez.

### Color

Usar paletas cálidas, saturadas y controladas. Mantener contraste suficiente entre personajes, escenario y UI. Las paletas son recursos de coherencia, no límites de cantidad de colores como ocurría en pixel art.

## 4. Cámaras y composición

La cámara pertenece al tipo de escena:

**Combate:** cámara fija de tres cuartos o perspectiva equivalente. El jugador y el enemigo permanecen en posiciones legibles. La prioridad es leer la cara, la silueta, la intención enemiga y la acción.

**Exploración:** mundo 3D. La cámara, proyección, distancia y seguimiento del jugador se deciden al probar un blockout tridimensional; no se hereda automáticamente el plano 2D anterior.

**Model Studio:** cámara orbital para revisar el modelo desde frente, perfil, espalda y tres cuartos. Esta cámara es una herramienta de inspección y no determina la cámara del juego.

## 5. Animación: pocos movimientos

Pasar a 3D no significa construir rigs complejos ni ciclos largos.

Objetivo inicial:
1. Una pose neutral o rig base.
2. Una acción de ataque.
3. Hurt o Victory solo si los efectos programados no alcanzan.

Resolver por código cuando sea suficiente:
- Respiración o rebote corto.
- Inclinación y anticipación.
- Desplazamiento hacia el rival.
- Squash/stretch moderado.
- Retroceso, sacudida y destello de impacto.
- Recuperación a la pose base.

No crear locomoción continua antes de que la exploración 3D la necesite.

## 6. Escenarios y objetos

El mundo se construirá con geometría, materiales y módulos 3D reutilizables. Los documentos de Tierras de Trigo siguen siendo útiles para rutas, distribución, puntos de interés, proporciones relativas y composición; sus tiles 2D y píxeles no son requisitos activos.

Separar:
- Terreno y caminos.
- Vegetación y cultivos.
- Edificios y prefabs.
- Props e interactivos.
- Colisiones.
- Capas de fondo y elementos de escena.

La grilla lógica puede seguir usándose para posicionar contenido, pero no implica que la producción final sea un tileset de sprites.

## 7. Referencia maestra y aprobación

Cada personaje debe tener:
- ID estable.
- Brief e identidad.
- Variantes comparables.
- Historial de iteraciones.
- Modelo neutral seleccionado.
- Materiales y paleta.
- Escala y cámara de validación.
- Registro de procedencia y licencia.
- Exportación GLB y backup de parámetros.

Una versión solo se aprueba después de una revisión humana. Que un modelo se vea, se exporte o complete sus campos no significa que sea un diseño terminado.

## 8. Dirección de referencia para Spaghetti

Spaghetti es una criatura de hebras de pasta larga agrupadas en un único cuerpo. Las hebras son su anatomía, no cabello sobre un cuerpo humano. La cara se integra a la masa; los brazos nacen como prolongaciones de pasta y los apoyos son cortos.

Spaghetti Monster es otra entidad: gigante y extradimensional, jefe definitivo futuro. No debe confundirse con el protagonista.

El primer estudio 3D compara tres hipótesis de silueta:
- Nudo vertical.
- Haz suelto.
- Espiral enrollada.

Ninguna se considera aprobada por anticipado.

## 9. Herramienta central

La creación, comparación e iteración se realiza primero en [DENTOPIA 3D Model Studio](45-3d-model-studio.md). El taller utiliza Three.js y geometría procedural con parámetros editables. El formato de entrega preferido para modelos es GLB.

La antigua herramienta 2D permanece como referencia histórica. No debe ser la base de nuevos personajes ni de la producción de arte 3D.

## 10. Criterio de calidad

Antes de aprobar un asset:
- ¿La silueta se reconoce desde la cámara real?
- ¿Se entiende la especie y el material?
- ¿Las piezas se unen anatómicamente?
- ¿La cara y los detalles siguen integrados?
- ¿La escala funciona junto a otros personajes?
- ¿El modelo se mantiene legible en el tamaño de combate?
- ¿La geometría y los materiales son razonables para navegador?
- ¿Existe una versión fuente/backup?
- ¿La procedencia y la licencia están registradas?

La guía de transición y sus decisiones están en [Dirección artística 3D](44-3d-art-direction-decision.md).
