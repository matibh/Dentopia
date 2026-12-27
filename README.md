# DENTOPIA

**Un reino de criaturas comestibles. Tres rodillos. Una aventura por conquistar el Caldero.**

DENTOPIA es un juego indie de criaturas coleccionables y combates por turnos. Cada criatura tiene sus propios rodillos de símbolos y el jugador los manipula para conseguir ataques, defensas, curaciones y combinaciones especiales.

## Dirección actual

- **Combate:** manual y por turnos; el autobattle no es el núcleo del nuevo diseño.
- **Mecánica central:** tres rodillos propios por criatura, detenidos de forma individual.
- **Arte:** videojuego 3D estilizado, colorido y de aspecto artesanal.
- **Mundo:** fantasía gastronómica con criaturas de pasta e ingredientes.
- **Estructura:** recorrido corto del Campeonato del Caldero.
- **Jefe del primer recorrido:** Rey Albóndiga.
- **Jefe final definitivo futuro:** Spaghetti Monster gigante de otra dimensión (fuera del MVP).
- **Planificación:** preproducción y desarrollo orientados a 2027.
- **Restricción:** alcance viable para una persona y preferencia por herramientas y recursos gratuitos.

## Documentación completa

La documentación está en **[docs/game-design](docs/game-design/README.md)**.

Incluye 49 documentos de diseño: visión, MVP, loop principal, combate y rodillos, lore, personajes, biblia de especies, origen del mundo y sociedades, regiones y geografía, asentamientos y lugares memorables, elenco de NPCs, sistema de misiones y encargos, exploración, primera región explorable, dirección artística, registro de decisiones, progresión, enemigos, interfaz, arquitectura, pipeline de assets, plan de pruebas, roadmap 2027 y glosario.

[**Abrir índice de documentación**](docs/game-design/README.md)

La especificación del primer combate está en [Combat Prototype Specification v1.0](docs/game-design/17-combat-prototype-spec-v1.md), y el diseño de su interfaz está en [Battle Screen Layout v1.1](docs/game-design/18-battle-screen-layout.md).

La primera excursión regional propuesta está documentada en [Primera región explorable: Tierras de Trigo](docs/game-design/27-first-playable-region-wheatlands.md). Es contenido futuro y no amplía el MVP de combate. Su blockout de cuatro pantallas está especificado en [Planos de pantalla — Tierras de Trigo](docs/game-design/28-wheatlands-screen-layouts.md); las medidas son grilla lógica provisional, no resolución final. El kit de terreno y objetos reutilizables está definido en [Tileset modular — Tierras de Trigo](docs/game-design/29-wheatlands-modular-tileset.md), sin fijar aún el tamaño de tile. La paleta y las reglas de estilo regional están en [Guía visual — Tierras de Trigo](docs/game-design/30-wheatlands-visual-style-guide.md). La herramienta activa para producir modelos 3D es [DENTOPIA 3D Model Studio](https://matibh.github.io/Dentopia/model-studio/); el Asset Studio del documento 31 queda como herramienta 2D histórica.

**Studio activo: [DENTOPIA 3D Model Studio](https://matibh.github.io/Dentopia/model-studio/)** · [código fuente](public/model-studio/) · [guía de uso](public/model-studio/README.md). Permite construir variantes paramétricas 3D de Spaghetti, inspeccionarlas desde distintos ángulos, guardar iteraciones, comparar siluetas, aprobar una identidad y exportar GLB. Su diseño e implementación están descritos en [45 — 3D Model Studio](docs/game-design/45-3d-model-studio.md), y el brief del protagonista en [46 — Spaghetti 3D](docs/game-design/46-spaghetti-3d-character-production.md). Las variantes nuevas [D — Nido de hebras](docs/game-design/47-spaghetti-variant-d-noodle-nest.md), [E — Enroscado en tenedor](docs/game-design/48-spaghetti-variant-e-fork-twirl.md) y [F — Modelo A + tenedor vertical](docs/game-design/49-spaghetti-variant-f-upright-fork.md) amplían el estudio visual sin reemplazar las anteriores. La decisión oficial de dirección artística 3D está en [44 — Dirección artística 3D](docs/game-design/44-3d-art-direction-decision.md).

**Herramienta 2D anterior:** [DENTOPIA Asset Studio](https://matibh.github.io/Dentopia/asset-studio/) · [código fuente](public/asset-studio/) · [guía de uso](public/asset-studio/README.md). Se conserva como legado para consultar y recuperar trabajo previo; no es la herramienta de producción de nuevos modelos 3D. Los documentos 31–43 describen la etapa 2D y sus propuestas, que se mantienen como referencia histórica, no como arte aprobado.

## Próximo objetivo de producción

**Primero: terminar los modelos principales en 3D, uno por uno.**

1. Iterar el modelo de Spaghetti en el 3D Model Studio hasta aprobar su identidad maestra.
2. Modelar al Soldado Tomate con el mismo lenguaje visual.
3. Comparar ambos modelos en escala, cámara y materiales.
4. Exportar e integrar los GLB en una escena de combate 3D.
5. Rehacer el combate manual por turnos y los tres rodillos sobre esa base visual.
6. Ampliar el roster y los escenarios solo después de validar el primer combate.

No se debe dar por aprobado un modelo por ser la primera versión visible o exportable.

## Estado del código existente

Este repositorio ya contenía un prototipo anterior basado en React, TypeScript, Vite y Three.js, con reclutamiento, arena 3D procedural y combate automático 3 contra 3.

Ese prototipo se conserva como antecedente técnico: ya tenía una arena 3D procedural, pero el flujo de reclutamiento y combate automático 3 contra 3 no es el juego objetivo. La dirección acordada ahora es 3D estilizada, con combate manual por turnos y rodillos manipulables. El código del juego todavía debe migrarse; el nuevo 3D Model Studio es el primer paso de producción visual. También se mantiene separado el jefe final extradimensional del protagonista Spaghetti.

**Importante:** actualizar la documentación no significa que el código del prototipo anterior ya haya sido migrado o adaptado. El resumen histórico está en [docs/history/prototype-0.2.md](docs/history/prototype-0.2.md).

## Estado de las decisiones

Los documentos distinguen entre:
- **DECIDIDO:** dirección acordada.
- **PROPUESTA:** solución sugerida para el MVP.
- **PENDIENTE:** falta decidir.
- **VALIDAR:** necesita pruebas jugables.

Las probabilidades, velocidades, valores de daño, duración de estados, resolución interna y motor siguen abiertos hasta su validación.
