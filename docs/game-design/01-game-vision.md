# DENTOPIA — Visión del juego

**Versión:** 0.2  
**Estado:** documento de preproducción  
**Horizonte de desarrollo:** planificación durante 2027  
**Tipo de documento:** visión de producto y experiencia

---

## 1. Resumen ejecutivo

DENTOPIA es un juego indie de criaturas coleccionables y combates por turnos ambientado en un reino fantástico inspirado en pastas, ingredientes y comidas. Su rasgo distintivo es un sistema de **tres rodillos por criatura** que el jugador manipula durante cada turno para obtener ataques, defensas, curaciones y habilidades especiales.

El jugador no se limita a elegir un comando de una lista ni observa una batalla automática. Lee la intención del rival, hace girar los rodillos, decide cuándo detenerlos y adapta su estrategia a los símbolos obtenidos.

La dirección visual elegida es **pixel art moderno, detallado y colorido**. La prioridad de producción es mantener un alcance viable para un desarrollo individual y aprovechar recursos 2D, sin exigir modelos 3D, archivos GLB ni una cadena de producción basada en Blender.

## 2. Elevator pitch

> Reuní criaturas de pasta y alimentos, dominá sus tres rodillos y conquistá el Campeonato del Caldero. Cada turno es una combinación de azar, timing y decisiones tácticas.

## 3. Fantasía del jugador

El jugador es un aspirante que llega al Campeonato del Caldero con una criatura inicial. A medida que progresa, aprende el carácter de cada especie, descubre cómo se comportan sus rodillos y consigue mejoras para superar rivales más peligrosos.

La experiencia debe transmitir cuatro sensaciones:
1. **Descubrimiento:** conocer criaturas con apariencia, animaciones y maneras de jugar diferentes.
2. **Control:** sentir que la decisión de detener cada rodillo tiene consecuencias comprensibles.
3. **Satisfacción:** conseguir una combinación poderosa y ver cómo se representa en pantalla.
4. **Progreso:** notar que una criatura mejora y que el jugador aprende a utilizarla mejor.
5. **Descubrimiento a largo plazo:** empezar en un reino reconocible y descubrir gradualmente que existen amenazas más allá de Dentopia.

## 4. Identidad de género

**Dirección propuesta:** RPG ligero de combate por turnos, colección de criaturas y progresión por encuentros, con una mecánica de rodillos manipulables.

No se pretende construir un RPG tradicional enorme. El combate es el centro del producto; el lore, la colección, las mejoras y el campeonato lo sostienen. La amenaza extradimensional pertenece a la dirección narrativa de largo plazo y no debe ampliar el primer alcance jugable.

### Lo que DENTOPIA sí quiere ser
- Un juego de combates breves con decisiones frecuentes.
- Un juego de criaturas reconocibles y coleccionables.
- Un juego donde el azar genera tensión, pero el jugador conserva agencia.
- Un juego con humor, aventura y una identidad visual propia.
- Un proyecto cuyo primer lanzamiento pueda completarse sin un equipo grande.

### Lo que DENTOPIA no necesita ser en el MVP
- Un MMORPG o mundo abierto.
- Un simulador de crianza complejo.
- Un autobattler.
- Un juego de cartas con cientos de efectos.
- Un juego de acción que exija reflejos de precisión constante.
- Un proyecto que necesite animación 3D, rigging o modelos comerciales caros.

## 5. Pilares de diseño

### Pilar 1 — Rodillos con decisiones reales
Los tres rodillos constituyen el núcleo de cada turno. El jugador debe decidir cuándo detenerlos y cómo aceptar o mejorar el resultado. La animación debe comunicar el resultado real: no se debe fingir que el timing importa si el resultado ya fue decidido de forma invisible.

**Prueba:** después de una partida, el jugador puede explicar qué intentó conseguir y por qué detuvo cada rodillo.

### Pilar 2 — Criaturas con identidad mecánica
Cada criatura tiene una silueta, personalidad, distribución de símbolos y habilidad distintiva. Cambiar de criatura debe cambiar la estrategia, no solamente el color del personaje.

**Prueba:** dos criaturas no se sienten intercambiables después de varios turnos.

### Pilar 3 — Lectura táctica
El enemigo comunica sus intenciones de forma visual. El jugador dispone de información suficiente para elegir entre atacar, defenderse, curarse o buscar un combo.

**Prueba:** el jugador comprende por qué una decisión fue buena o mala y qué podía haber hecho diferente.

### Pilar 4 — Recompensas que cambian la partida
Las mejoras deben modificar una decisión futura: favorecer un símbolo, reforzar una combinación o aportar una ventaja concreta. No basta con entregar números sin una consecuencia visible.

**Prueba:** el jugador puede identificar qué cambió después de elegir una mejora.

### Pilar 5 — Mundo fantástico con humor
El universo es absurdo y gastronómico, pero no infantil ni aleatorio. Cada especie y región debe sentirse parte de un mundo con reglas y cultura.

**Prueba:** los nombres, diseños y escenarios parecen pertenecer al mismo reino.

### Pilar 6 — Producción sostenible
El MVP debe usar sistemas reutilizables, recursos 2D y contenido acotado. El objetivo es terminar una experiencia pequeña y pulida antes de ampliar la cantidad de criaturas o escenarios.

## 6. Público y experiencia buscada

La dirección apunta a jugadores que disfrutan:
- Sistemas de combate por turnos.
- Juegos de criaturas, colección y progresión.
- Mecánicas de azar con decisiones y riesgo controlable.
- Roguelites o recorridos por encuentros.
- Estéticas pixel art modernas y mundos de fantasía con humor.

La dificultad debe poder aprenderse en pocas batallas, pero permitir que el dominio de los rodillos produzca mejores resultados. No se busca exigir reflejos de arcade de alta precisión.

## 7. Estructura de experiencia

La propuesta para el primer contenido completo es un recorrido corto del Campeonato del Caldero:
1. Presentación de la criatura y tutorial de rodillos.
2. Primer rival que enseña la defensa y la lectura de intenciones.
3. Rival con un patrón distinto.
4. Encuentro final del primer recorrido contra el Rey Albóndiga.

El Rey Albóndiga cierra el primer gran arco, no toda la aventura. A largo plazo existe el concepto de un Spaghetti Monster gigante procedente del espacio y de otra dimensión, destinado a ser el jefe final definitivo. Es una entidad distinta de la criatura jugable Spaghetti y queda fuera del MVP.

Para mantener el primer MVP acotado, el número final de combates debe validarse durante el prototipo. La propuesta actual es un recorrido de tres encuentros, pudiendo incluir al jefe como tercer encuentro.

## 8. Dirección visual y sonora

### Visual
- Pixel art moderno, detallado y colorido.
- Personajes expresivos y legibles.
- Escenarios con profundidad por capas.
- Interfaz de fantasía gastronómica.
- Efectos de combate claros y breves.

### Sonido
- Sonidos diferenciados para cada rodillo.
- Señal sonora al detener un símbolo.
- Feedback distinto para combinación normal, combo y habilidad especial.
- Música aventurera con humor, sin competir con los efectos del combate.

La producción sonora exacta queda para una etapa posterior; el primer prototipo puede utilizar sonidos temporales.

## 9. Plataforma y tecnología

**Pendiente de decisión.** La primera versión puede apuntar a escritorio web, con una interfaz adaptable a pantallas táctiles si la tecnología elegida lo permite.

Phaser 3 es un candidato para una implementación 2D web; Godot también puede evaluarse si el objetivo cambia hacia una distribución más tradicional de juego. No se elige motor solamente por popularidad: se comparará la facilidad de implementar rodillos, animaciones, escalado, audio y exportación.

## 10. Definición de éxito

El prototipo central será prometedor si:
- El jugador entiende el ciclo de un turno.
- Detener los rodillos se siente como una decisión y no como un botón decorativo.
- Los resultados mixtos tienen valor.
- El jugador puede anticipar y responder a las acciones enemigas.
- Las criaturas se sienten distintas.
- Existe deseo de jugar otra partida para probar otra criatura o mejora.

El MVP estará listo para pruebas externas cuando el recorrido completo se pueda terminar, no haya bloqueos graves y un jugador nuevo pueda aprender el sistema con el tutorial.

## 11. Riesgos principales

| Riesgo | Consecuencia | Respuesta |
|---|---|---|
| El timing depende demasiado de reflejos | Frustración o dificultad en móvil | Ventanas generosas y pruebas con diferentes ritmos |
| El azar decide demasiado | El jugador siente falta de control | Telegráficos, repetición limitada o gestión de resultados |
| Los símbolos tienen poco impacto | Rodillos decorativos | Efectos claros y combos que cambien decisiones |
| Las criaturas son parecidas | La colección pierde interés | Distribuciones y habilidades distintas |
| Demasiado contenido antes de validar | Proyecto se alarga | Prototipo de una criatura y un enemigo |
| El arte exige demasiados cuadros | Producción lenta | Animaciones cortas y reutilización de efectos |

## 12. Relación con el prototipo anterior

El repositorio contiene un prototipo anterior basado en React, TypeScript, Vite y Three.js, con reclutamiento y combate automático 3 contra 3. Ese material se conserva como antecedente.

La dirección descrita en este documento es un cambio de diseño. No implica que el código anterior ya esté adaptado. Ver [Historial del prototipo 0.2](../history/prototype-0.2.md).
