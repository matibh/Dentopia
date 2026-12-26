# DENTOPIA — Arquitectura técnica propuesta

**Versión:** 0.1  
**Estado:** guía de evaluación; motor pendiente

---

## 1. Objetivo

Definir una arquitectura pequeña y mantenible para construir el prototipo de combate y, si funciona, transformarlo en el MVP.

El diseño debe permitir cambiar probabilidades, símbolos, criaturas y enemigos sin reescribir la lógica central.

## 2. Principios técnicos

- Separar reglas del combate de la presentación visual.
- Mantener símbolos, criaturas y enemigos como datos configurables.
- Evitar dependencias pagas.
- Reutilizar animaciones y componentes.
- Hacer que cada turno sea reproducible durante las pruebas.
- Mantener el código simple hasta que exista una necesidad real de complejidad.

## 3. Motor: decisión pendiente

Candidatos principales:

### Phaser 3
Puede ser una buena opción si la prioridad es:
- Juego 2D web.
- Distribución en navegador.
- Integración directa con HTML y JavaScript/TypeScript.
- Escenas, sprites, input, tweens y audio 2D.

### Godot
Puede ser una buena opción si la prioridad es:
- Herramientas integradas de juego 2D.
- Escenas y nodos visuales.
- Exportaciones de juego más tradicionales.
- Un editor centralizado para organizar contenido.

### Criterio de elección
No seleccionar el motor por preferencia abstracta. Crear una prueba mínima con:
- Tres rodillos independientes.
- Un sprite animado.
- Una intención enemiga.
- Resolución de un turno.
- Escalado correcto en la pantalla objetivo.

Elegir el motor que permita implementar y depurar ese caso con menos fricción para el desarrollador.

## 4. Separación de responsabilidades

### Capa de reglas
Debe resolver:
- Fases de combate.
- Turnos.
- Estado de jugador y enemigo.
- Símbolos obtenidos.
- Efectos individuales.
- Detección de combos.
- Daño, protección y curación.
- Victoria y derrota.

Esta capa no debe depender de animaciones ni de elementos visuales.

### Capa de presentación
Debe resolver:
- Dibujar personajes.
- Animar rodillos.
- Mostrar símbolos.
- Reproducir efectos.
- Actualizar barras y textos.
- Gestionar botones, teclado o toque.

La animación presenta un resultado ya resuelto, no decide el resultado.

### Capa de datos
Debe contener configuraciones de:
- Criaturas.
- Distribuciones de rodillos.
- Símbolos.
- Habilidades.
- Enemigos.
- Patrones.
- Mejoras.
- Escenarios.

## 5. Modelo conceptual de datos

Ejemplo conceptual, no contrato definitivo de código:

```ts
type SymbolId =
  | "sword"
  | "shield"
  | "fire"
  | "heart"
  | "star";

type CreatureDefinition = {
  id: string;
  name: string;
  maxHp: number;
  reelStrips: SymbolId[][];
  passiveId: string;
  specialId: string;
};

type EnemyDefinition = {
  id: string;
  name: string;
  maxHp: number;
  pattern: EnemyAction[];
};

type ReelResult = {
  reelIndex: number;
  symbolId: SymbolId;
};

type BattleState = {
  phase: "enemy-intent" | "player-spin" | "player-resolve"
      | "enemy-resolve" | "victory" | "defeat";
  turn: number;
  playerHp: number;
  enemyHp: number;
  results: ReelResult[];
};
```

La estructura puede cambiar según el motor elegido. Lo importante es que los datos no queden mezclados con los componentes visuales.

## 6. Máquina de estados

El combate debe tener fases explícitas para evitar acciones fuera de orden.

Estados conceptuales:
1. `INTRO` — presentación del rival.
2. `ENEMY_INTENT` — mostrar qué hará el enemigo.
3. `PLAYER_SPIN` — permitir iniciar y detener rodillos.
4. `PLAYER_RESOLVE` — calcular efectos del jugador.
5. `ENEMY_RESOLVE` — ejecutar intención enemiga.
6. `TURN_END` — actualizar estados y preparar el siguiente turno.
7. `VICTORY` — combate ganado.
8. `DEFEAT` — combate perdido.

Cada transición debe validar que las acciones permitidas correspondan al estado actual.

## 7. Aleatoriedad y reproducibilidad

El prototipo debe permitir registrar la secuencia o semilla aleatoria utilizada durante una prueba. Esto facilita reproducir un resultado inesperado y comparar cambios de balance.

La interfaz no debe poder modificar el estado interno de un combate directamente. Debe enviar acciones, por ejemplo:
- Iniciar giro.
- Detener rodillo 0.
- Detener rodillo 1.
- Detener rodillo 2.
- Confirmar repetición, si existe.

La lógica devuelve el nuevo estado y los efectos que deben mostrarse.

## 8. Animación y sincronización

- La lógica registra el resultado cuando se pulsa detener.
- La animación termina mostrando exactamente ese resultado.
- Los efectos visuales se disparan por eventos de resolución.
- Un efecto no debe cambiar vida ni aplicar daño por su cuenta.
- Saltar o acelerar una animación no debe alterar el resultado del turno.

## 9. Persistencia

El prototipo de combate puede funcionar completamente en memoria.

En el MVP, si se necesita guardar:
- Configuración.
- Preferencias de sonido y velocidad.
- Récords o progreso local mínimo.

No construir backend, cuentas ni sincronización en la nube sin una necesidad validada.

## 10. Pruebas técnicas

Pruebas mínimas:
- Cada símbolo produce su efecto correcto.
- Un triple se detecta solo cuando los tres símbolos coinciden.
- Un resultado mixto resuelve todos sus efectos.
- El enemigo no actúa antes de que termine la resolución del jugador.
- No se puede detener un rodillo dos veces.
- La victoria o derrota bloquea nuevas acciones.
- Acelerar una animación no cambia el estado.
- La misma secuencia de prueba reproduce el mismo resultado.

## 11. Organización sugerida

La estructura final dependerá del motor, pero se recomienda separar:
- `battle/` — reglas y estado.
- `data/creatures/` — fichas de criaturas.
- `data/enemies/` — fichas y patrones.
- `data/symbols/` — efectos de símbolos.
- `data/upgrades/` — mejoras.
- `scenes/` o `screens/` — pantallas.
- `ui/` — HUD y controles.
- `assets/characters/` — sprites.
- `assets/enemies/` — enemigos.
- `assets/reels/` — marcos y símbolos.
- `assets/backgrounds/` — escenarios.
- `assets/audio/` — música y efectos.
- `tests/` — pruebas de reglas y balance.

## 12. Lo que no se debe construir todavía

- Backend.
- Multijugador.
- Inventario online.
- Mercado.
- Servidor de partidas.
- Sincronización de progreso.
- Herramientas de administración de contenido.
- Un editor de criaturas dentro del juego.

## 13. Exploración futura

La arquitectura del prototipo de combate no necesita incluir movimiento ni mapas. Si se desarrolla la exploración en una etapa posterior, mantener las zonas recorribles separadas de la lógica de combate y describir sus conexiones mediante datos: identificador de zona, salidas, destino, requisitos y punto de retorno. La propuesta de navegación está en [Exploración y estructura del mundo](26-exploration-and-world-traversal.md).

## 14. Criterio de decisión técnica

La arquitectura es suficiente cuando permite agregar un símbolo, una criatura o un enemigo editando datos y reglas acotadas, sin tener que duplicar la escena completa.
