# DENTOPIA

**Un reino de criaturas comestibles. Tres rodillos. Una aventura por conquistar el Caldero.**

DENTOPIA es un juego indie de criaturas coleccionables y combates por turnos. Cada criatura tiene sus propios rodillos de símbolos y el jugador los manipula para conseguir ataques, defensas, curaciones y combinaciones especiales.

## Dirección actual

- **Combate:** manual y por turnos; el autobattle no es el núcleo del nuevo diseño.
- **Mecánica central:** tres rodillos propios por criatura, detenidos de forma individual.
- **Arte:** pixel art moderno, detallado y colorido.
- **Mundo:** fantasía gastronómica con criaturas de pasta e ingredientes.
- **Estructura:** recorrido corto del Campeonato del Caldero.
- **Jefe del primer recorrido:** Rey Albóndiga.
- **Jefe final definitivo futuro:** Spaghetti Monster gigante de otra dimensión (fuera del MVP).
- **Planificación:** preproducción y desarrollo orientados a 2027.
- **Restricción:** alcance viable para una persona y preferencia por herramientas y recursos gratuitos.

## Documentación completa

La documentación está en **[docs/game-design](docs/game-design/README.md)**.

Incluye 38 documentos de diseño: visión, MVP, loop principal, combate y rodillos, lore, personajes, biblia de especies, origen del mundo y sociedades, regiones y geografía, asentamientos y lugares memorables, elenco de NPCs, sistema de misiones y encargos, exploración, primera región explorable, dirección artística, registro de decisiones, progresión, enemigos, interfaz, arquitectura, pipeline de assets, plan de pruebas, roadmap 2027 y glosario.

[**Abrir índice de documentación**](docs/game-design/README.md)

La especificación del primer combate está en [Combat Prototype Specification v1.0](docs/game-design/17-combat-prototype-spec-v1.md), y el diseño de su interfaz está en [Battle Screen Layout v1.1](docs/game-design/18-battle-screen-layout.md).

La primera excursión regional propuesta está documentada en [Primera región explorable: Tierras de Trigo](docs/game-design/27-first-playable-region-wheatlands.md). Es contenido futuro y no amplía el MVP de combate. Su blockout de cuatro pantallas está especificado en [Planos de pantalla — Tierras de Trigo](docs/game-design/28-wheatlands-screen-layouts.md); las medidas son grilla lógica provisional, no resolución final. El kit de terreno y objetos reutilizables está definido en [Tileset modular — Tierras de Trigo](docs/game-design/29-wheatlands-modular-tileset.md), sin fijar aún el tamaño de tile. La paleta y las reglas de estilo regional están en [Guía visual — Tierras de Trigo](docs/game-design/30-wheatlands-visual-style-guide.md). El diseño de la herramienta para producir y administrar todos los assets está en [DENTOPIA Asset Studio](docs/game-design/31-dentopia-asset-studio.md).

**Abrir DENTOPIA Asset Studio:** [aplicación web](https://matibh.github.io/Dentopia/asset-studio/) · [código fuente](public/asset-studio/) · [guía de uso](public/asset-studio/README.md). La primera implementación funcional está documentada en [Implementación MVP 0.1](docs/game-design/32-asset-studio-implementation-mvp-0.1.md). La generación de conceptos sin clave, con límites y marca de agua, está documentada en [Generación experimental con Pollinations](docs/game-design/33-free-image-generation-pollinations-classic.md). El flujo de identidades maestras y producción de poses está definido en [Character Workshop](docs/game-design/34-character-workshop-production.md). La [ficha maestra de Spaghetti](docs/game-design/35-spaghetti-character-master.md) organiza las propuestas existentes y las decisiones visuales pendientes; permanece en Draft hasta aprobar una referencia maestra. El [estudio de silueta](docs/game-design/36-spaghetti-silhouette-study.md) compara tres alternativas sin declarar todavía un diseño definitivo. La [propuesta de anatomía y proporciones](docs/game-design/37-spaghetti-anatomy-proportions.md) prepara una prueba monocromática de la alternativa recomendada. El [estudio de rostro y expresiones](docs/game-design/38-spaghetti-face-and-expressions.md) compara tratamientos faciales sin aprobar todavía uno definitivo.

## Próximo objetivo de producción

Construir y validar un prototipo de combate con:
- Una criatura: Spaghetti.
- Un enemigo: Soldado Tomate.
- Tres rodillos independientes.
- Cinco símbolos básicos.
- Detención individual de cada rodillo.
- Efectos individuales y combos.
- Intención enemiga visible.
- HUD minimalista, sin paneles laterales ni leyendas permanentes.
- Victoria y derrota.

El prototipo debe comprobar que detener los rodillos es una decisión real. No se debe avanzar a un roster grande ni al arte completo antes de validar esa mecánica.

## Estado del código existente

Este repositorio ya contenía un prototipo anterior basado en React, TypeScript, Vite y Three.js, con reclutamiento, arena 3D procedural y combate automático 3 contra 3.

Ese prototipo se conserva como antecedente. La nueva documentación define una dirección distinta: combate manual por turnos, rodillos manipulables, pixel art moderno e interfaz de combate minimalista. También separa el cierre del primer campeonato del jefe final extradimensional de largo plazo.

**Importante:** actualizar la documentación no significa que el código del prototipo anterior ya haya sido migrado o adaptado. El resumen histórico está en [docs/history/prototype-0.2.md](docs/history/prototype-0.2.md).

## Estado de las decisiones

Los documentos distinguen entre:
- **DECIDIDO:** dirección acordada.
- **PROPUESTA:** solución sugerida para el MVP.
- **PENDIENTE:** falta decidir.
- **VALIDAR:** necesita pruebas jugables.

Las probabilidades, velocidades, valores de daño, duración de estados, resolución interna y motor siguen abiertos hasta su validación.
