# DENTOPIA — Loop principal

**Versión:** 0.2  
**Estado:** propuesta de flujo jugable

---

## 1. Loop de alto nivel

El loop principal conecta la decisión de elegir una criatura con el aprendizaje del combate y la mejora de esa criatura.

**Elegir criatura → entrar al encuentro → leer al enemigo → girar rodillos → detenerlos → resolver símbolos y combos → recibir recompensa → elegir mejora → siguiente encuentro.**

Al finalizar el recorrido, el jugador puede comenzar otro e intentar una estrategia diferente.

## 2. Los tres niveles del loop

### Loop de segundos — La decisión del turno
1. El jugador observa la intención enemiga.
2. Decide qué necesita: daño, defensa, recuperación o una habilidad.
3. Gira los tres rodillos.
4. Detiene cada uno individualmente.
5. Evalúa el resultado y, si la versión lo incluye, utiliza una repetición limitada.
6. Resuelve el turno y observa las consecuencias.

Este es el loop más importante. Debe ser claro, ágil y suficientemente interesante como para repetirse muchas veces.

### Loop de minutos — El combate
1. Se presenta al rival y su patrón.
2. El jugador administra vida y recursos.
3. Los patrones del enemigo cambian la prioridad de los símbolos.
4. El jugador busca una combinación que le permita cerrar la pelea.
5. La victoria entrega una recompensa; la derrota termina el recorrido.

### Loop de una partida — El campeonato
1. Se elige una criatura.
2. Se completan varios encuentros.
3. Se eligen mejoras entre peleas.
4. Las mejoras cambian la distribución o el valor de los símbolos.
5. El jugador llega al jefe y prueba la build creada durante el recorrido.

## 3. Flujo de un turno

### Fase A — Inicio
- Se revisan estados activos.
- Se muestra la vida de ambas criaturas.
- El enemigo comunica su próxima acción, si su patrón lo permite.
- Se habilita la fase del jugador.

### Fase B — Rodillos
- El jugador inicia el giro.
- Los rodillos se mueven de forma independiente.
- El jugador detiene uno, dos o los tres según el orden que prefiera.
- La interfaz muestra el símbolo final de cada rodillo.
- Si queda una acción de repetición disponible, puede usarse según las reglas habilitadas.

### Fase C — Resolución del jugador
- Se aplican los efectos base de los tres símbolos.
- Se calcula el bonus de combinación, si corresponde.
- Se actualizan vida, protección y estados.
- Se reproducen animaciones y sonidos.
- Si el enemigo queda derrotado, el turno termina inmediatamente.

### Fase D — Respuesta enemiga
- El enemigo ejecuta la acción anunciada.
- Se aplica protección antes de la vida.
- Se actualizan estados.
- Si el jugador sobrevive, empieza un nuevo turno.

## 4. Qué decisiones debe generar el loop

El jugador debería hacerse preguntas concretas:
- ¿Necesito bloquear el golpe que está preparando el enemigo?
- ¿Puedo arriesgarme a buscar una triple espada?
- ¿Me conviene conseguir curación aunque pierda daño?
- ¿Qué rodillo debería detener primero?
- ¿Uso la repetición ahora o la guardo para un turno más peligroso?
- ¿Qué símbolo tiene más valor para esta criatura?

La intención enemiga convierte los símbolos defensivos en decisiones tácticas y no en resultados pasivos.

## 5. Loop de recompensa

Después de una victoria:
1. Se muestra un resumen corto del combate.
2. Se entrega una recompensa.
3. El jugador elige una mejora o recibe una opción simple.
4. La mejora queda activa para los encuentros restantes del recorrido.
5. Se presenta el siguiente rival.

La recompensa debe tener relación con el combate. Ejemplo: una mejora que aumenta la presencia de corazones en un rodillo debe explicar qué cambia y permitir que el jugador lo note en la pelea siguiente.

## 6. Estructura propuesta del recorrido inicial

**Objetivo:** tres encuentros claros y con funciones diferentes.

| Encuentro | Rival | Función de diseño |
|---|---|---|
| 1 | Soldado Tomate | Enseñar ataque, defensa y lectura de intención |
| 2 | Babosa de Queso o Duende de Pimienta | Exigir adaptación a un patrón diferente |
| 3 | Rey Albóndiga | Evaluar lo aprendido y las mejoras elegidas |

El rival del segundo encuentro puede seleccionarse de una pequeña lista o fijarse para que el balance sea sencillo. No se requiere generación procedural.

## 7. Derrota y repetición

La derrota debe terminar la partida actual con una explicación clara, sin pérdida permanente de criaturas en el MVP.

El jugador debe poder:
- Ver un resumen de la batalla.
- Entender qué acción lo derrotó.
- Volver al menú o reiniciar.
- Elegir otra criatura para probar una estrategia distinta.

No se incorpora muerte permanente ni castigo que elimine contenido desbloqueado.

## 8. Ritmo

- Las animaciones no deben bloquear innecesariamente las decisiones.
- El jugador puede acelerar o saltar animaciones repetidas después de verlas una vez.
- Los rodillos necesitan tiempo suficiente para crear expectativa, pero no deben alargar cada turno.
- El tutorial debe enseñar una regla por vez.
- Las peleas comunes deben ser más cortas que el enfrentamiento final.

## 9. Señales de que el loop funciona

Durante las pruebas registrar:
- Cuántas veces el jugador cambia su plan al ver la intención enemiga.
- Si detiene los rodillos en un orden deliberado.
- Si usa defensa y curación por necesidad, no solo por azar.
- Si entiende los combos.
- Si considera útil una mejora.
- Si quiere repetir el recorrido con otra criatura.

Si el jugador solo espera animaciones, el loop es demasiado pasivo. Si cada turno exige demasiados cálculos, el loop es demasiado pesado.


## 10. Timing del primer prototipo

La primera prueba utiliza el modelo híbrido descrito en [Combat Prototype Specification v1.0](17-combat-prototype-spec-v1.md).

- Los tres rodillos empiezan al mismo tiempo.
- Cada uno se puede detener individualmente y en cualquier orden.
- El símbolo que queda bajo la marca central es el resultado aplicado.
- La ventana de giro inicial es de cuatro segundos y se puede ajustar.
- Si el tiempo se agota, los rodillos que sigan girando se detienen automáticamente.
- El timing define la elección; las herramientas para alterar los resultados se reservan para una iteración posterior.

Los cuatro segundos son un valor de prototipo, no una regla final. Se ajustarán según la legibilidad, la sensación de control y la comodidad al jugar.
