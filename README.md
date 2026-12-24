# DENTOPIA

**Un reino de criaturas comestibles. Tres rodillos. Una aventura por conquistar el Caldero.**

DENTOPIA es un juego indie de criaturas coleccionables y combates por turnos. Cada criatura tiene sus propios rodillos de símbolos y el jugador los manipula para crear ataques, defensas y combinaciones especiales.

## Dirección actual del proyecto

- **Combate:** manual y por turnos; no autobattle.
- **Mecánica distintiva:** tres rodillos propios por criatura, con símbolos y combinaciones.
- **Arte:** pixel art moderno, detallado y colorido.
- **Mundo:** fantasía gastronómica protagonizada por criaturas de pasta y alimentos.
- **Objetivo inicial:** validar un prototipo de combate pequeño antes de ampliar el juego.
- **Planificación:** comenzar el desarrollo durante 2027.

## Documentación

La documentación vigente está en **[docs/game-design](docs/game-design/README.md)**.

| Documento | Contenido |
|---|---|
| [Visión del juego](docs/game-design/01-game-vision.md) | Pitch, pilares y experiencia buscada |
| [Alcance del MVP](docs/game-design/02-mvp-scope.md) | Qué entra y qué queda fuera |
| [Loop principal](docs/game-design/03-core-loop.md) | Ciclo de combate y progresión |
| [Combate y rodillos](docs/game-design/04-combat-system.md) | Reglas iniciales para prototipar |
| [Lore y mundo](docs/game-design/05-lore.md) | Dentopia y el Campeonato del Caldero |
| [Personajes y criaturas](docs/game-design/06-mvp-roster.md) | Roster candidato |
| [Dirección artística](docs/game-design/07-art-direction.md) | Pixel art moderno |
| [Registro de decisiones](docs/game-design/08-decisions-log.md) | Decisiones, propuestas y preguntas abiertas |

## Estado del repositorio

Este repositorio ya contenía un prototipo anterior basado en React, TypeScript, Vite y Three.js, con reclutamiento y combate automático 3 contra 3.

Ese prototipo se conserva como referencia. La nueva dirección de diseño cambia el enfoque hacia el combate manual con rodillos y pixel art moderno. El registro del prototipo previo está en [docs/history/prototype-0.2.md](docs/history/prototype-0.2.md).

**Importante:** la documentación describe la dirección de diseño actual; no significa que el código del prototipo anterior ya haya sido migrado o adaptado.

## Próximo hito

Construir un prototipo de combate con:
- Una criatura: Spaghetti.
- Un enemigo: Soldado Tomate.
- Tres rodillos independientes.
- Cinco símbolos básicos.
- Detención individual y resolución de combinaciones.

El objetivo es comprobar que la mecánica central es divertida antes de producir el contenido completo del MVP.
