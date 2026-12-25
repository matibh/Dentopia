# DENTOPIA — Registro de decisiones

**Versión:** 0.2  
**Última actualización:** 2026-12-24

Este documento separa lo que el proyecto ya eligió de las propuestas que todavía deben probarse. Si una decisión cambia, actualizar el registro y los documentos relacionados.

## 1. Estados

- **DECIDIDO:** dirección expresamente elegida.
- **PROPUESTA:** recomendación para el diseño o el MVP; puede cambiar.
- **PENDIENTE:** todavía no hay decisión.
- **VALIDAR:** requiere prototipo o prueba con jugadores antes de fijarse.

## 2. Decisiones confirmadas

| ID | Tema | Estado | Decisión |
|---|---|---|---|
| D-001 | Nombre | DECIDIDO | DENTOPIA. |
| D-002 | Arte | DECIDIDO como dirección | Pixel art moderno. Falta definir resolución, escala, paleta y estilo final de sprites. |
| D-003 | Combate | DECIDIDO | El jugador interviene activamente; el autobattle no será el núcleo del nuevo diseño. |
| D-004 | Mecánica distintiva | DECIDIDO | Cada criatura tiene sus propios rodillos y el jugador puede manipularlos para buscar combos. |
| D-005 | Desarrollo | DECIDIDO como restricción | Alcance viable para una persona; priorizar herramientas y recursos gratuitos. |
| D-006 | Inicio | DECIDIDO | Planificación de desarrollo orientada a 2027. |

## 3. Propuestas de diseño

| ID | Tema | Estado | Propuesta |
|---|---|---|---|
| P-001 | Formato de combate | PROPUESTA | Un jugador contra un enemigo, por turnos. |
| P-002 | Rodillos | PROPUESTA | Tres rodillos independientes por criatura. |
| P-003 | Primer personaje | PROPUESTA | Spaghetti. |
| P-004 | Roster de MVP | PROPUESTA | Spaghetti, Ravioli y Fusilli. |
| P-005 | Enemigos | PROPUESTA | Soldado Tomate, Babosa de Queso y Duende de Pimienta. |
| P-006 | Jefe | PROPUESTA | Rey Albóndiga como jefe final del recorrido inicial. |
| P-007 | Símbolos | PROPUESTA | Espada, escudo, fuego, corazón y estrella. |
| P-008 | Combos | PROPUESTA | Efectos base individuales más bonus por tres símbolos iguales. |
| P-009 | Repetir | PROPUESTA | Repetición limitada de un rodillo, posiblemente con recurso. |
| P-010 | Guardar símbolo | FUERA DEL PRIMER PROTOTIPO | Considerarlo para más adelante. |
| P-011 | Recorrido | PROPUESTA | Tres encuentros como primer objetivo de contenido. |
| P-012 | Progresión | PROPUESTA | Elegir mejoras sencillas entre combates. |
| P-013 | Lore | PROPUESTA | Campeonato del Caldero y Rey Albóndiga. |\n| P-014 | Control de rodillos | PROPUESTA PARA PROTOTIPO | Modelo híbrido: el timing determina el símbolo; más adelante se puede sumar una herramienta limitada. |\n| P-015 | Ventana de giro | VALIDAR | Empezar probando una ventana compartida de 4 segundos con detención automática al agotarse. |

## 4. Decisiones técnicas pendientes

| ID | Tema | Estado | Observación |
|---|---|---|---|
| T-001 | Motor | PENDIENTE | Comparar Phaser 3, Godot u otra opción según el prototipo. |
| T-002 | Plataforma | PENDIENTE | Definir si el primer objetivo será web, desktop o ambos. |
| T-003 | Resolución interna | PENDIENTE | Resolver junto con escala de sprites y HUD. |
| T-004 | Persistencia | PENDIENTE | El prototipo puede no necesitar guardado; el MVP puede usar almacenamiento local mínimo. |
| T-005 | Audio | PENDIENTE | Definir herramientas, formatos y licencia de recursos. |

## 5. Decisiones de sistema que requieren validación

| ID | Tema | Estado | Pregunta |
|---|---|---|---|
| V-001 | Timing | VALIDAR | ¿La detención se basa en precisión visual, estrategia o una combinación? |
| V-002 | Temporizador | VALIDAR | ¿Conviene una presión temporal suave o un giro sin límite? |
| V-003 | Repetición | VALIDAR | ¿La repetición agrega decisiones o elimina demasiado el riesgo? |
| V-004 | Probabilidades | VALIDAR | ¿Qué distribución produce resultados interesantes sin combos demasiado frecuentes? |
| V-005 | Símbolos mixtos | VALIDAR | ¿Cada símbolo debe ejecutar su efecto de forma independiente? |
| V-006 | Habilidades | VALIDAR | ¿Una pasiva por criatura alcanza para diferenciarlas? |
| V-007 | Duración | VALIDAR | ¿Cuánto debería durar un turno y un combate normal? |
| V-008 | Dificultad | VALIDAR | ¿Los patrones de enemigos son claros sin ser predecibles de forma trivial? |

## 6. Preguntas abiertas prioritarias

1. ¿Cómo se ve y se siente detener un rodillo?
2. ¿El jugador puede anticipar qué símbolos vienen o solo reconoce el que atraviesa la marca?
3. ¿Se necesita una ventana temporal total para evitar que el jugador espere indefinidamente?
4. ¿Cómo se expresa la habilidad especial de cada criatura sin sumar complejidad?
5. ¿Qué recompensa genera una decisión interesante después de cada combate?
6. ¿El Campeonato del Caldero será lineal o tendrá bifurcaciones?
7. ¿Qué motor y plataforma simplifican más la producción en solitario?
8. ¿Qué parámetros técnicos de pixel art producen una escena legible?\n9. ¿La ventana inicial de cuatro segundos ofrece tensión sin exigir reflejos excesivos?\n10. ¿La tolerancia de ajuste al detener ayuda a que el timing sea justo?

## 7. Cambios de dirección respecto al prototipo previo

El prototipo previo estaba basado en reclutamiento, equipos de tres, arena 3D procedural y autobattle.

La nueva dirección de diseño:
- Abandona el autobattle como mecánica central.
- Propone combate manual por turnos.
- Pone los tres rodillos de cada criatura en el centro.
- Prioriza pixel art moderno.
- Reduce el primer objetivo a una criatura y un enemigo.
- No asume muerte permanente ni multijugador.

El resumen del prototipo anterior se conserva en [docs/history/prototype-0.2.md](../history/prototype-0.2.md).

## 8. Historial

### 2026-12-24 — Revisión de diseño 0.2
- Se amplían visión, alcance, loop y combate.
- Se formaliza que detener un rodillo debe afectar el símbolo real.
- Se documentan variantes para probar timing, presión y gestión de recursos.
- Se amplían lore, fichas de personajes y dirección artística.
- Se agregan documentos de progresión, enemigos, interfaz, producción, arquitectura y pruebas.


### 2026-12-25 — Especificación del primer combate
- Se toma el modelo híbrido como dirección de prueba: timing real en la detención y herramientas limitadas reservadas para una iteración posterior.
- Se propone una ventana compartida inicial de cuatro segundos, configurable y pendiente de validación.
- Se documentan efectos iniciales, combos triples y patrón del Soldado Tomate.
- Se crea Combat Prototype Specification v1.0 para implementar una primera batalla completa.
