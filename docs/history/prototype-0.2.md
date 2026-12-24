# DENTOPIA — Registro del prototipo anterior 0.2

**Fecha de registro:** 2026-12-24  
**Fuente:** README.md del repositorio antes de la actualización de la documentación.

Este archivo conserva el resumen del prototipo que ya existía en el repositorio. No representa el nuevo diseño del MVP.

## Descripción anterior

El prototipo estaba planteado como un juego de colección y combate automático. El jugador reclutaba criaturas inspiradas en alimentos y elegía tres campeones para luchar en equipos de 3 contra 3.

## Funciones documentadas

- Reclutamiento de criaturas con estadísticas variables.
- Rarezas común, raro y épico.
- Rasgos y nombres individuales.
- Colección persistente mediante localStorage.
- Selección de tres criaturas para el escuadrón.
- Rivales generados automáticamente.
- Arena 3D procedural con Three.js.
- Combate automático con vida, daño y derrotas.
- Registro de victorias y bajas.
- Pausa, velocidad 1× / 2× y reinicio.
- Interfaz adaptable a escritorio y móvil.
- Experiencia y progresión individual.
- Archivo de Leyendas con información de criaturas.
- Muerte permanente registrada en el Archivo de Leyendas.

## Tecnología anterior

- React
- TypeScript
- Vite
- Three.js

## Diferencia respecto de la nueva dirección

La documentación nueva plantea una revisión importante del concepto:
- Se abandona el autobattle como mecánica central.
- Se prioriza el combate manual por turnos.
- Cada criatura tendrá rodillos propios que el jugador manipula.
- Se explora una identidad visual de pixel art moderno.
- El MVP se reduce para validar primero el sistema de rodillos.

El código existente no se modifica mediante este documento. Este registro evita perder la referencia de lo que ya se había construido y permite decidir más adelante si alguna parte puede reutilizarse.
