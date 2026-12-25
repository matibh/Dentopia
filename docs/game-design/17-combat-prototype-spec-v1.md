# DENTOPIA — Combat Prototype Specification v1.0

**Versión:** 1.0  
**Estado:** especificación inicial para construir el primer prototipo  
**Alcance:** Spaghetti contra Soldado Tomate  
**Importante:** los valores numéricos son parámetros de prueba, no balance definitivo.

---

## 1. Propósito

Este documento convierte la idea de combate con tres rodillos en una especificación implementable. Su objetivo es que el primer prototipo pueda construirse sin tener que inventar reglas esenciales durante la programación.

El prototipo debe responder una pregunta: **¿es divertido leer la intención del enemigo, detener tres rodillos y resolver el resultado como una decisión táctica?**

La dirección seleccionada para probar es un modelo híbrido:
- El jugador detiene cada rodillo mediante timing.
- El símbolo que está bajo la marca central al pulsar queda seleccionado.
- Más adelante se pueden agregar herramientas limitadas para alterar el giro.
- La primera prueba valida el timing antes de sumar herramientas adicionales.

No se considera que todas las cifras estén aprobadas. Las cifras de esta especificación son valores iniciales editables.

## 2. Alcance exacto del prototipo

| Elemento | Definición |
|---|---|
| Personaje jugador | Spaghetti |
| Enemigo | Soldado Tomate |
| Formato | 1 contra 1, por turnos |
| Rodillos | 3 independientes |
| Símbolos | Espada, Escudo, Fuego, Corazón y Estrella |
| Detención | Individual, en cualquier orden |
| Modelo | Timing como control principal; herramientas limitadas en una etapa posterior |
| Combos | Tres símbolos iguales |
| Persistencia | Ninguna necesaria |
| Resultado | Victoria, derrota o reinicio |

No incluir en esta etapa selección de criaturas, colección, tienda, recompensas, progresión, guardado, mapa, muerte permanente ni multijugador.

## 3. Estructura de la pantalla

La pantalla se divide en tres zonas:

### Zona superior — Información
- Nombre de Spaghetti y barra de vida.
- Nombre del Soldado Tomate y barra de vida.
- Intención enemiga actual.

### Zona central — Arena
- Spaghetti a la izquierda.
- Soldado Tomate a la derecha.
- Fondo de arena.
- Efectos de ataque, defensa, curación y daño.

Los personajes se mantienen casi estáticos. Para el primer prototipo cada uno necesita como máximo:
- Sprite neutral.
- Pose de ataque.
- Pose de daño.

El desplazamiento de ataque, el retroceso, los rebotes y los destellos se pueden resolver mediante código. No se necesita una animación extensa ni una secuencia de salto.

### Zona inferior — Rodillos
- Tres ventanas de símbolos.
- Una marca central por rodillo.
- Cada ventana funciona como control independiente para detener su rodillo.
- Un único botón general para iniciar el giro.
- Una barra temporal fina y compartida.
- Tres marcas pequeñas para la carga especial de Spaghetti.

La interfaz debe permitir identificar de inmediato qué rodillos siguen girando y cuáles ya están bloqueados.

## 4. Flujo de un turno

1. **Intención:** el Soldado Tomate muestra qué acción realizará al terminar el turno del jugador.
2. **Preparación:** el jugador pulsa GIRAR; los tres rodillos empiezan a moverse.
3. **Detención:** el jugador pulsa directamente la ventana de cada rodillo, en el orden que quiera.
4. **Cierre:** cuando los tres están detenidos, se muestran los símbolos definitivos.
5. **Resolución del jugador:** se aplican los tres efectos y el bonus de combo, si existe.
6. **Comprobación:** si el enemigo llega a cero de vida, termina el combate y no ataca.
7. **Respuesta enemiga:** si sigue vivo, ejecuta la intención anunciada.
8. **Nuevo turno:** se actualizan vida, protección y estados y se muestra la próxima intención.

No se necesita un botón adicional de confirmar resultado. La detención del tercer rodillo cierra automáticamente la fase del jugador.

## 5. Modelo híbrido de los rodillos

### 5.1. Principio

Los rodillos son una secuencia visual de símbolos que se desplaza detrás de una marca central. El jugador puede detener cada uno en un momento distinto.

**La detención debe determinar realmente el símbolo seleccionado.** No se debe sortear el símbolo por detrás y luego reproducir una animación que aparente que el jugador lo eligió.

### 5.2. Secuencia de símbolos

Cada rodillo usa una tira circular de posiciones. Los símbolos pueden repetirse en ella. La cantidad de apariciones determina su frecuencia relativa a lo largo de la tira.

Para el prototipo inicial, los tres rodillos de Spaghetti utilizan la misma tira ordenada de 12 casillas. Cada rodillo empieza desde un índice aleatorio independiente:

| Símbolo | Casillas en una tira de 12 | Frecuencia teórica |
|---|---:|---:|
| Espada | 3 | 25 % |
| Escudo | 3 | 25 % |
| Fuego | 2 | 16,7 % |
| Corazón | 2 | 16,7 % |
| Estrella | 2 | 16,7 % |
| **Total** | **12** | **100 %** |

**Orden inicial propuesto de la tira:** Espada → Escudo → Fuego → Espada → Corazón → Escudo → Estrella → Espada → Fuego → Corazón → Escudo → Estrella. La secuencia es circular y vuelve a empezar después de la última casilla.

La tira debe tener un orden explícito en los datos. No se debe construir una probabilidad independiente después de pulsar detener.

Las frecuencias teóricas describen la composición de la tira; no garantizan la frecuencia observada en una partida, porque la selección depende de la posición inicial, la velocidad y el momento de detención.

### 5.3. Inicio de cada giro

- Cada rodillo comienza desde una posición inicial independiente.
- La posición inicial se elige al comenzar el giro.
- Los tres rodillos empiezan al pulsar GIRAR.
- Cada rodillo recorre su tira circular de forma continua.
- La posición y el orden de los símbolos deben poder reproducirse en pruebas mediante una semilla aleatoria.

### 5.4. Detención

- La ventana completa de cada rodillo funciona como su propio control de detención.
- Se pueden detener en cualquier orden.
- Al pulsar la ventana del rodillo, el símbolo más cercano al centro de la marca queda seleccionado.
- Se utiliza una pequeña tolerancia de ajuste para que no sea necesario acertar un píxel exacto.
- Una vez detenido, el resultado no cambia.
- Un rodillo detenido no vuelve a girar durante ese turno.
- No hay una calificación adicional de PERFECT, GOOD o MISS en la primera prueba.

La habilidad está en leer la secuencia, elegir el momento y distribuir la atención entre los tres rodillos, no en acertar una ventana microscópica.

### 5.5. Ventana temporal inicial

Para evitar que el jugador pueda esperar indefinidamente a que aparezca un símbolo, el prototipo tendrá una ventana compartida de giro.

**Valor inicial de prueba: 4 segundos.**

- La barra temporal empieza a vaciarse al pulsar GIRAR.
- El jugador puede detener los rodillos antes de que termine.
- Si el contador llega a cero, los rodillos restantes se detienen automáticamente bajo la marca central.
- Si los tres rodillos se detienen antes, el turno se resuelve inmediatamente.
- El valor debe ser configurable, no estar repartido por el código.

Los cuatro segundos son un punto de partida para experimentar. Se probarán ventanas más largas o más cortas si el ritmo se siente demasiado exigente o demasiado permisivo.

### 5.6. Velocidad

La velocidad de desplazamiento será un parámetro configurable. La primera implementación debe priorizar que los símbolos se puedan leer. No debe acelerarse para crear dificultad artificial.

**Velocidad inicial de prueba: 2 casillas por segundo.** A esa velocidad, la ventana de cuatro segundos deja pasar aproximadamente ocho posiciones de una tira de doce, lo que permite una decisión de timing sin exponer necesariamente toda la secuencia.\n\nLa duración, velocidad, ventana temporal y posición inicial deben poder cambiarse desde una configuración central.

### 5.7. Herramientas híbridas futuras

No se implementan en la primera prueba básica. Se deja previsto un espacio para una herramienta limitada, por ejemplo:
- FRENAR: ralentiza temporalmente un rodillo.
- ENFOCAR: amplía durante un instante la ventana de lectura.
- REPETIR: vuelve a girar un rodillo ya detenido, con un recurso limitado.

Se elegirá como máximo una de estas herramientas para una prueba posterior. No agregar las tres juntas.

## 6. Símbolos y efectos iniciales

Los siguientes valores sirven para que el prototipo sea jugable. Deben estar centralizados en datos y ser fáciles de modificar.

| Símbolo | Efecto por aparición |
|---|---|
| Espada | Inflige 4 puntos de daño al enemigo |
| Escudo | Añade 5 puntos de protección para la próxima respuesta enemiga |
| Fuego | Inflige 3 puntos de daño al enemigo |
| Corazón | Recupera 4 puntos de vida, sin superar la vida máxima |
| Estrella | Añade 1 punto a la carga especial de Spaghetti |

Los efectos mixtos se suman. Por ejemplo, Espada + Escudo + Corazón produce 4 de daño, 5 de protección y 4 de curación.

## 7. Combos triples

Solo se reconocen triples exactos en el primer prototipo. No hay combos de pares ni reglas especiales para cada permutación.

| Resultado | Efecto base | Bonus de triple propuesto |
|---|---|---|
| 3 Espadas | 12 de daño | +6 de daño |
| 3 Escudos | 15 de protección | +5 de protección |
| 3 Fuegos | 9 de daño | Aplica Quemadura |
| 3 Corazones | 12 de curación | +4 de curación |
| 3 Estrellas | 3 cargas | Activa la habilidad especial |

### Quemadura

Cuando se obtiene triple Fuego, el enemigo recibe Quemadura. La quemadura causa 2 puntos de daño al inicio de las próximas dos respuestas enemigas. La duración y el daño son valores de prueba.

### Carga especial de Spaghetti

- Cada Estrella añade una carga.
- La carga se conserva durante el combate.
- Al alcanzar 3 cargas, Spaghetti ejecuta automáticamente REMOLINO AL DENTE.
- REMOLINO AL DENTE inflige 8 puntos de daño adicional.
- Después de ejecutarse, la carga vuelve a cero.

Un triple Estrella suma tres cargas y activa la habilidad inmediatamente.

## 8. Orden de resolución

Para evitar resultados ambiguos, el orden del prototipo es:

1. Aplicar el daño de Espada y Fuego.
2. Aplicar la curación de Corazón.
3. Sumar la protección de Escudo.
4. Sumar las cargas de Estrella.
5. Detectar el triple y aplicar el bonus correspondiente.
6. Activar la habilidad especial si la carga llegó a tres.
7. Actualizar la vida del enemigo.
8. Si el enemigo está derrotado, cerrar la batalla.
9. Si sigue vivo, comenzar la respuesta enemiga.
10. Aplicar Quemadura pendiente al inicio de la respuesta enemiga.
11. Si la Quemadura derrota al enemigo, cancelar su ataque.
12. Si sigue vivo, ejecutar su acción.
13. La protección absorbe el daño recibido y luego se consume.
14. Actualizar vida y estados; comenzar el turno siguiente.

La protección que no se utiliza durante una respuesta enemiga expira al terminar esa respuesta. No se acumula indefinidamente entre turnos.

La curación nunca puede superar la vida máxima.

## 9. Estadísticas iniciales de prueba

| Participante | Vida inicial | Acción |
|---|---:|---|
| Spaghetti | 30 | Controlado por el jugador |
| Soldado Tomate | 24 | Patrón simple |

No se fijan todavía ataque, defensa, velocidad ni atributos adicionales de criatura. La primera prueba utiliza únicamente vida, símbolos y patrón enemigo.

## 10. Soldado Tomate — Patrón

El enemigo debe enseñar a leer intenciones, no sorprender con daño arbitrario.

Patrón inicial:
1. **Golpe básico:** anuncia y ejecuta 4 puntos de daño.
2. **Preparación:** anuncia PREPARANDO EMBESTIDA; no causa daño durante esa respuesta.
3. **Embestida:** anuncia y ejecuta 8 puntos de daño.
4. Vuelve al golpe básico.

El indicador debe aparecer antes de que el jugador gire. La señal de la embestida debe ser más intensa que la del golpe básico.

Este patrón puede modificarse si la batalla de prueba resulta demasiado fácil o difícil.

## 11. Victoria, derrota y reinicio

### Victoria
- El enemigo llega a cero de vida.
- Se cancela cualquier acción enemiga pendiente.
- Se muestra una pantalla o mensaje simple de victoria.
- Se habilita reiniciar el combate.

### Derrota
- Spaghetti llega a cero de vida.
- Se detienen las acciones y animaciones de combate.
- Se muestra un mensaje simple de derrota.
- Se habilita reiniciar.

No hay muerte permanente, pérdida de criatura ni persistencia de datos en este prototipo.

## 12. Animación mínima

La animación de los personajes debe ser económica.

### Spaghetti
- Neutral/idle: imagen principal; puede tener un pequeño rebote por código.
- Ataque: una pose alternativa y un desplazamiento corto.
- Daño: una pose alternativa o un destello con retroceso.

### Soldado Tomate
- Neutral/idle: imagen principal.
- Ataque: pose alternativa y pequeño desplazamiento.
- Daño: pose alternativa o destello.

### Efectos

Los números de daño, partículas, escudos, corazones, fuego y movimientos de cámara pueden hacerse mediante código. Los rodillos se animan programáticamente y los símbolos son imágenes independientes.

No se necesitan animaciones de caminar, correr ni saltar para la batalla inicial.

## 13. Requisitos de interfaz

- Cada ventana de rodillo es un control de detención independiente.
- Un rodillo detenido queda visualmente bloqueado.
- El símbolo seleccionado se distingue claramente.
- La barra temporal fina se ve sin tapar la arena.
- Los combos se anuncian después de resolver el resultado.
- Los efectos mixtos se pueden leer por separado.
- La barra de vida coincide con el estado de combate.
- El jugador siempre sabe qué acción prepara el enemigo.
- Los controles pueden utilizarse con mouse y, si la plataforma lo requiere, con toque.

## 14. Requisitos técnicos

- El resultado del rodillo se calcula a partir de la posición real de la tira al detenerse.
- La animación no decide las reglas del combate.
- Las tiras de símbolos se configuran mediante datos.
- Velocidades y ventana temporal son parámetros configurables.
- La semilla aleatoria debe poder fijarse en pruebas.
- No se permite detener un rodillo dos veces.
- No se permite girar durante una fase de resolución.
- La victoria y la derrota bloquean nuevos comandos.
- Reiniciar genera un estado limpio.
- Saltar o acelerar animaciones no modifica el resultado.

## 15. Pruebas de aceptación

El prototipo cumple su objetivo cuando:
1. Se puede completar un combate de inicio a fin.
2. Cada rodillo se detiene independientemente.
3. El símbolo mostrado coincide con el resultado aplicado.
4. Los cinco símbolos funcionan.
5. Los cinco triples se detectan correctamente.
6. Los resultados mixtos aplican sus efectos.
7. El patrón del Soldado Tomate se muestra antes de actuar.
8. El escudo absorbe daño y expira correctamente.
9. La habilidad de Spaghetti se activa al alcanzar tres cargas.
10. Se puede ganar, perder y reiniciar sin errores.

## 16. Qué debe responder la prueba

Después de probar, responder:
- ¿Cuatro segundos es demasiado poco o demasiado?
- ¿Se alcanzan a leer los símbolos?
- ¿Los tres rodillos generan suficiente tensión?
- ¿El jugador siente que eligió los resultados?
- ¿La presión temporal agrega diversión o solo apuro?
- ¿Los resultados mixtos se sienten útiles?
- ¿El jugador entiende la intención del enemigo?
- ¿La especial de Spaghetti se activa con una frecuencia satisfactoria?

## 17. Fuera de esta especificación

No se especifican aquí:
- Reglas de reclutamiento.
- Rarezas o generación aleatoria de criaturas.
- Equipos de tres.
- Sinergias entre criaturas.
- Tienda.
- Mapa del mundo.
- Progresión persistente.
- Multijugador.
- Muerte permanente.
- Arte final de todas las criaturas.

Esos sistemas se diseñarán después de validar la batalla base.
