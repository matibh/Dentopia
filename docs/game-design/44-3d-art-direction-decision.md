# 44. DENTOPIA — Decisión de dirección artística 3D

**Estado:** DECIDIDO  
**Versión:** 1.0  
**Fecha:** 27 de diciembre de 2026

## 1. Cambio de dirección

DENTOPIA deja de tener pixel art 2D como dirección visual principal. A partir de esta decisión, el objetivo de producción es un **videojuego 3D estilizado**.

La decisión afecta a:
- Personajes jugables.
- Enemigos y jefes.
- NPCs.
- Escenarios y regiones.
- Edificios, objetos y elementos interactivos.
- Arenas, efectos y elementos de interfaz que necesiten representación espacial.

Los documentos de diseño anteriores se conservan como antecedentes de ideas, siluetas, proporciones, lore, distribución y composición. Sus resoluciones, spritesheets, tiles 2D y requisitos de pixel art no son restricciones para la nueva producción.

## 2. Lenguaje visual objetivo

La dirección será 3D estilizado, colorido y de formas claras. Los personajes deben parecer criaturas diseñadas para DENTOPIA, no comida realista ni figuras humanas cubiertas de ingredientes.

Principios:
- Siluetas legibles desde la cámara real de juego.
- Volúmenes simples pero reconocibles.
- Materiales diferenciados: pasta, salsa, queso, masa, vegetales, madera, piedra y metal.
- Colores saturados y cálidos, con contraste controlado.
- Superficies con suavidad artesanal; evitar realismo fotográfico y plástico genérico.
- Detalles secundarios subordinados a la forma principal.
- Modelos con complejidad razonable para navegador y producción individual.

## 3. Cámara y puesta en escena

La cámara se define según el tipo de escena y no se fuerza un único encuadre para todo el juego.

**Combate:** cámara fija de tres cuartos o perspectiva equivalente, con posiciones claras para jugador y enemigo. Debe permitir leer expresiones, ataques y diferencias de escala sin girar la cámara.

**Exploración:** mundo tridimensional. La cámara exacta, el movimiento, la proyección y la distancia se validarán con un blockout 3D antes de cerrar la implementación.

**Model Studio:** cámara orbital libre para inspeccionar el modelo desde todos los ángulos. Esta libertad pertenece a la herramienta, no implica que la cámara de combate sea móvil.

## 4. Animación

La producción seguirá priorizando pocos movimientos. El paso a 3D no implica crear ciclos largos ni rigs complejos para todas las criaturas.

Objetivo inicial por personaje:
- Modelo neutral aprobado.
- Una pose o acción de ataque.
- Hurt y Victory opcionales, solo si el feedback programado no alcanza.
- Respiración, inclinación, anticipación, desplazamiento, retroceso, squash/stretch y recuperación mediante código cuando sea viable.

El esqueleto, los controles de deformación o las animaciones importadas se incorporarán solo cuando mejoren claramente el resultado.

## 5. Tecnología y formato

Para el prototipo web se utilizará Three.js dentro de la base actual React + TypeScript + Vite. Los modelos de producción se organizarán como recursos externos al código del combate y se exportarán preferentemente en glTF binario (.glb).

El formato GLB permite transportar geometría, materiales, escenas y, cuando existan, esqueletos y animaciones. El pipeline no debe atarse a un generador específico.

## 6. Presupuesto y producción individual

El presupuesto objetivo continúa en USD 0:
- GitHub Pages para alojar el Studio y el prototipo.
- Three.js para la visualización y geometría procedural.
- Herramientas locales del navegador para crear, iterar, revisar y exportar.
- APIs de terceros solo si son opcionales, gratuitas de forma verificable y reemplazables.
- Ninguna clave secreta dentro del frontend público.

El Studio debe poder organizar, revisar y exportar modelos aunque no exista ningún proveedor de generación con IA.

## 7. Qué se conserva del trabajo 2D

Se conservan:
- Lore y personalidad de las criaturas.
- Nombres, funciones y roles de combate.
- Relaciones entre personajes, enemigos y jefes.
- Conceptos de silueta que sigan siendo útiles.
- Proporciones relativas como hipótesis iniciales.
- Layouts, secuencias, mapas lógicos y composición como referencias de diseño.

Se dejan de usar como requisitos activos:
- Resolución de sprites.
- Tamaño de píxel.
- Spritesheets como formato principal.
- Tiles 2D como única forma de construir regiones.
- Paletas limitadas por número de colores.
- Reglas de pixel clusters.
- Poses dibujadas cuadro por cuadro como pipeline principal.

## 8. Orden de producción

1. Crear y validar el Model Studio 3D.
2. Iterar el modelo de Spaghetti hasta aprobar su identidad maestra.
3. Modelar el Soldado Tomate y comprobar el contraste entre ambos.
4. Aprobar materiales, escala y cámara de combate.
5. Incorporar los modelos al primer combate 3D manual por turnos.
6. Migrar gradualmente escenarios, enemigos y resto del roster.

No se migrará todo el juego en una única sustitución sin validar antes un combate completo con dos modelos aprobados.

## 9. Documentos que concretan esta decisión

- [DENTOPIA 3D Model Studio](45-3d-model-studio.md)
- [Spaghetti — Producción del primer personaje 3D](46-spaghetti-3d-character-production.md)
- [Registro de decisiones](08-decisions-log.md)
- [Arquitectura técnica](12-technical-design.md)
- [Producción de modelos y assets 3D](13-art-production-pipeline.md)
