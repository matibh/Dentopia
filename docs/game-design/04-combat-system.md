# DENTOPIA — Sistema de combate y rodillos

**Versión:** 0.2  
**Estado:** diseño de referencia para el prototipo; cifras y balance pendientes

Este documento define una primera implementación de referencia. Los principios de agencia, claridad y diferencias entre criaturas son decisiones de diseño; velocidades, probabilidades, ventanas de timing y valores de daño deben calibrarse jugando.

---

## 1. Objetivo del sistema

El combate debe combinar:
- Lectura táctica de la intención enemiga.
- Azar visible y comprensible.
- Control del jugador sobre tres rodillos.
- Efectos útiles incluso cuando no aparece un combo.
- Identidad propia de cada criatura.
- Resolución rápida y satisfactoria.

Los rodillos no deben ser un simple botón de ataque aleatorio. Tampoco deben convertirse en una prueba de reflejos tan estricta que la estrategia deje de importar.

## 2. Modelo del combate

**Formato del MVP:** un jugador controla una criatura contra un enemigo.

No se utiliza un equipo de tres criaturas ni un autobattle en el nuevo diseño inicial. La elección de una criatura determina el perfil de los rodillos y la habilidad disponible.

### Datos visibles
- Vida actual y máxima del jugador.
- Vida actual y máxima del enemigo.
- Intención del enemigo.
- Tres rodillos.
- Símbolos finales de cada rodillo.
- Combo obtenido.
- Recursos disponibles, si se habilitan.
- Estados activos.

## 3. Estructura de un turno

### Paso 1 — Intención enemiga
Antes de que el jugador gire, el rival muestra una señal legible de lo que intenta hacer:
- Preparar un ataque.
- Defenderse.
- Aplicar un estado.
- Recuperarse o potenciarse.

Enemigos simples pueden usar patrones fijos. La intención no debería revelar siempre todos los detalles, pero sí proporcionar una pista útil.

### Paso 2 — Giro
El jugador activa los tres rodillos. Cada uno muestra una secuencia de símbolos en movimiento.

### Paso 3 — Detención individual
El jugador detiene los rodillos uno por uno. Puede elegir el orden: por ejemplo, asegurar primero un escudo porque el enemigo prepara un golpe fuerte, o buscar primero una espada para cerrar la pelea.

**Principio obligatorio:** la acción de detener debe influir de forma real y visible en el símbolo seleccionado. No se debe predecir un resultado oculto y reproducir una animación que simule control.

### Paso 4 — Confirmación y lectura
Los tres símbolos quedan visibles. La interfaz comunica:
- Efectos individuales.
- Combo detectado.
- Daño o protección esperados, cuando sea posible.
- Cualquier condición especial de la criatura.

La confirmación puede ser automática al detener el tercer rodillo para mantener el ritmo. Un botón adicional solo debe agregarse si las pruebas demuestran que mejora la comprensión.

### Paso 5 — Resolución
Orden recomendado:
1. Resolver efectos de ataque del jugador.
2. Aplicar protección o curación del jugador.
3. Aplicar bonus de combinación.
4. Actualizar estados y vida.
5. Comprobar si el enemigo fue derrotado.
6. Si sigue vivo, resolver la acción enemiga anunciada.
7. Aplicar protección del jugador y actualizar su vida.
8. Comenzar el siguiente turno o terminar el combate.

El orden final entre curación, daño y bonus puede ajustarse por balance, pero debe ser consistente y estar explicado en la interfaz.

## 4. Cómo deben funcionar los rodillos

Cada criatura tiene tres rodillos independientes. Cada rodillo está compuesto por una tira de posiciones con símbolos. La cantidad de veces que aparece un símbolo dentro de la tira determina su frecuencia relativa.

### Propuesta de funcionamiento para el primer prototipo
- Cada rodillo tiene una tira de símbolos definida.
- Al iniciar el giro, la tira se desplaza visualmente detrás de una marca central.
- El jugador pulsa **Detener** para congelar el símbolo que cruza esa marca.
- El resultado seleccionado es exactamente el símbolo que quedó bajo la marca.
- Los rodillos pueden tener velocidades o secuencias diferentes solo si eso ayuda a diferenciar la criatura y no perjudica la legibilidad.

### Justicia y transparencia
- La interfaz debe mostrar claramente qué símbolo quedó seleccionado.
- El resultado no debe cambiar después de pulsar detener.
- No debe existir un sistema oculto que fuerce combos o evite resultados buenos.
- Si se usa una ventana de timing, debe ser consistente y entrenable.
- Las distribuciones de símbolos deben ser datos configurables y testeables.

### Riesgo de diseño: esperar el símbolo perfecto
Si el jugador puede dejar girar el rodillo indefinidamente, no existe una decisión real: simplemente espera el símbolo más conveniente.

Por eso el prototipo debe comparar estas variantes:
- **Variante A — Sin presión:** se permite observar el giro y detener sin límite, para comprobar primero la legibilidad.
- **Variante B — Presión temporal suave:** existe una ventana de decisión compartida; al agotarse, los rodillos restantes se detienen automáticamente.
- **Variante C — Recurso de control:** se permite pausar, frenar o repetir con un recurso limitado en lugar de usar un reloj estricto.

No fijar todavía segundos, velocidad ni tamaño de ventana. Se elegirán después de probar la sensación de control en escritorio y móvil.

## 5. Símbolos universales iniciales

Los cinco símbolos propuestos deben tener funciones distintas y reconocibles.

| Símbolo | Efecto base | Lectura visual |
|---|---|---|
| Espada | Inflige daño directo | Ataque inmediato |
| Escudo | Genera protección para el siguiente ataque recibido | Defensa |
| Fuego | Inflige daño adicional o prepara quemadura, si se incorpora el estado | Daño persistente/agresivo |
| Corazón | Recupera una cantidad limitada de vida | Supervivencia |
| Estrella | Activa o potencia la habilidad propia de la criatura | Identidad de especie |

**Regla de diseño:** los símbolos se deben entender por forma y animación, no solo por color. Deben tener siluetas diferentes incluso a tamaño pequeño.

## 6. Resultados individuales y combos

Cada símbolo debe tener un efecto individual. Luego, si los tres símbolos coinciden, se aplica un bonus de combinación.

Esto evita que un turno sin triple sea un turno perdido.

### Combos triples propuestos
- **Espada + Espada + Espada:** ataque potenciado.
- **Escudo + Escudo + Escudo:** protección reforzada.
- **Fuego + Fuego + Fuego:** ataque incendiario o quemadura.
- **Corazón + Corazón + Corazón:** recuperación mayor.
- **Estrella + Estrella + Estrella:** habilidad especial reforzada.

Los valores y condiciones exactas no están fijados.

### Resultados mixtos
- Espada + Escudo + Corazón: daño, protección y recuperación.
- Espada + Fuego + Estrella: ofensiva con efecto de criatura.
- Escudo + Escudo + Espada: defensa y un pequeño contraataque, solo si se valida como regla.
- Fuego + Corazón + Escudo: combinación de supervivencia y presión.

No es necesario diseñar una regla especial para cada permutación. La primera versión puede resolver cada símbolo de forma independiente y aplicar un bonus solamente a los triples. Esto reduce la complejidad y facilita el balance.

## 7. Distribución de símbolos por criatura

Los símbolos universales se comparten, pero cada especie tiene su propia distribución. La diferencia debe ser visible en la colección o ficha de criatura.

La tabla de probabilidades es un dato de diseño, no una regla escrita dentro del código.

Ejemplo conceptual, sin probabilidades definitivas:
- Spaghetti: más presencia de espada y combinaciones de ataque.
- Ravioli: más escudo y corazón.
- Fusilli: más estrella y oportunidades de crítico.

Los tres rodillos pueden tener distribuciones idénticas dentro de una misma criatura en el primer prototipo. Si se demuestra que una distribución distinta por columna crea decisiones mejores, se podrá agregar después.

## 8. Habilidades de criatura

Cada criatura tiene una habilidad o pasiva, no un árbol complejo.

Propuesta:
- **Spaghetti — Cadena al dente:** recompensa una secuencia ofensiva o un triple de espada.
- **Ravioli — Relleno protector:** convierte una combinación defensiva en una protección mayor.
- **Fusilli — Giro veloz:** potencia la frecuencia de críticos o el efecto de una combinación de estrellas.

No implementar todas antes de validar el primer combate. Spaghetti es suficiente para la primera prueba.

## 9. Acción de repetir

La repetición de un rodillo es una opción experimental, no un requisito del primer prototipo.

Si se incorpora:
- Debe poder utilizarse después de ver el resultado, no antes de entenderlo.
- Debe tener un límite claro por turno o por combate.
- Su coste debe mostrarse antes de activarla.
- Debe cambiar la estrategia, no borrar todo riesgo.
- La criatura no debe quedar sin recursos por una decisión inexplicable.

No definir todavía si consume energía, una ficha o una carga. Probar primero el combate sin repetición.

## 10. Guardar símbolos

Guardar un símbolo para un turno posterior queda fuera del primer prototipo. Es una mecánica más compleja porque exige almacenamiento, vencimiento, interfaz y reglas para evitar que se acumulen resultados perfectos.

Se puede considerar una mejora desbloqueable o habilidad de criatura en una versión futura.

## 11. Enemigos e intenciones

Los enemigos se construyen con patrones simples y reconocibles:
- Preparar ataque fuerte y luego ejecutarlo.
- Alternar ataque y defensa.
- Aplicar presión con ataques rápidos.
- Cambiar de patrón al perder una parte de su vida.

El jugador debe poder inferir qué tipo de respuesta conviene, sin tener que memorizar una IA compleja.

## 12. Estados y efectos

Para el prototipo, mantener pocos estados:
- **Protección:** absorbe o reduce el siguiente daño recibido; luego se consume.
- **Quemadura:** puede causar daño al final del turno durante un número limitado de rondas; se agrega solo si Fuego necesita una identidad más clara.

Evitar veneno, congelación, debuffs acumulables y efectos en cadena hasta que el combate básico esté balanceado.

## 13. Fórmulas y balance

No fijar cifras definitivas en el documento de diseño. La implementación deberá centralizar valores en una configuración para poder experimentar sin reescribir la lógica.

Variables a medir:
- Daño por espada.
- Valor de protección.
- Curación por corazón.
- Daño o duración de fuego.
- Bonus de triples.
- Probabilidad de cada símbolo en cada criatura.
- Velocidad de rodillos.
- Ventana de timing.
- Duración de turno.
- Vida y daño de cada rival.

Las pruebas deben evitar dos extremos: que el jugador gane siempre con triples fáciles o que el resultado dependa casi exclusivamente del azar.

## 14. Accesibilidad y controles

- Cada rodillo debe tener un botón o zona de detención clara.
- Debe poder detenerse con clic, toque o tecla asignada.
- El área táctil debe ser cómoda.
- El color nunca debe ser el único indicador del símbolo.
- Se debe evitar que la velocidad sea el único factor de éxito.
- Considerar una opción de menor velocidad o mayor tolerancia si la versión final requiere timing.

## 15. Pruebas obligatorias del prototipo

Comparar al menos:
1. Timing libre y sin presión.
2. Timing con límite suave.
3. Gestión de recursos sin límite estricto de tiempo.

Registrar qué variante produce mayor sensación de control, menor frustración y mejor ritmo.

## 16. Fuera del primer sistema

No incluir todavía:
- Rodillos compartidos por equipos.
- Tres criaturas simultáneas.
- Combos entre criaturas.
- Símbolos exclusivos para cada enemigo.
- Cientos de efectos aleatorios.
- Apuestas o economía de casino.
- Reglas ocultas que cambien el resultado.
- Autocombate.

## 17. Criterio de éxito

El sistema funciona cuando el jugador puede explicar:
- Qué quería obtener.
- Por qué detuvo cada rodillo en ese momento.
- Qué efecto produjo cada símbolo.
- Qué cambió el combo.
- Qué hará diferente en el próximo turno.


## 18. Especificación del primer prototipo

La versión concreta para implementar la primera batalla está en [Combat Prototype Specification v1.0](17-combat-prototype-spec-v1.md).

Ese documento establece un punto de partida para:
- Spaghetti contra Soldado Tomate.
- Timing híbrido con detención individual.
- Ventana temporal inicial de prueba de cuatro segundos.
- Tiras de símbolos configurables.
- Efectos iniciales y combos triples.
- Valores de prueba para vida, daño, protección y carga especial.
- Patrón de ataque del Soldado Tomate.
- Animación mínima y criterios de aceptación.

Los valores de ese documento sirven para construir y probar. No son balance definitivo.
