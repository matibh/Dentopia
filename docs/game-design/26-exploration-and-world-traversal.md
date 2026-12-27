# 26. Exploración y estructura del mundo

**Estado:** propuesta de diseño  
**Versión:** 0.1  
**Fecha:** 26 de diciembre de 2026

Este documento define cómo podría recorrerse Dentopia cuando el juego se expanda más allá del Campeonato del Caldero. La propuesta busca que el mundo se sienta conectado y explorable, pero que siga siendo viable para una producción individual.

La exploración, las rutas y los controles descritos aquí son propuestas para etapas posteriores. No forman parte del MVP de combate.

## 1. Objetivo de la exploración

La exploración debe permitir que el jugador:

- Conozca regiones con paisajes y comunidades diferentes.
- Encuentre NPCs, encargos y personajes memorables.
- Descubra caminos, lugares ocultos y pequeñas historias.
- Encuentre criaturas y decida cuándo combatir.
- Consiga acceso a nuevas zonas mediante acciones y descubrimientos.
- Regrese a asentamientos que funcionen como puntos de descanso y progreso.

El mundo no debe ser grande porque sí. Cada camino tiene que conectar lugares que aporten algo al jugador.

## 2. Estructura recomendada: centro y regiones conectadas

**Recomendación:** usar una estructura de centro y ramificaciones regionales, en lugar de un mundo abierto enorme y continuo.

### Centro — Valle del Caldero

La Ciudad del Caldero funciona como punto central de la aventura. Desde allí se accede progresivamente a las regiones exteriores.

Funciones del centro:
- Presentar personajes y servicios importantes.
- Mostrar rutas conocidas y nuevas rutas disponibles.
- Permitir volver a consultar encargos.
- Conectar los distintos recorridos regionales.
- Dar una sensación de progreso al regresar después de una aventura.

### Regiones exteriores

Las cinco regiones propuestas rodean el Valle del Caldero:

1. Tierras de Trigo — norte.
2. Aldeas de Pasta — noreste.
3. Cuevas de Queso — este.
4. Volcanes de Salsa — sur.
5. Bosques de Hierbas — oeste.

Cada región debe tener un asentamiento principal y varios lugares secundarios, pero no todos necesitan estar disponibles al inicio.

### Estructura interna de una región

Una región se compone de pequeñas zonas conectadas:

- **Entrada:** transición desde una ruta o región cercana.
- **Camino principal:** conecta con el asentamiento y los puntos importantes.
- **Asentamiento:** NPCs, servicios y encargos.
- **Puntos de interés:** cuevas, molinos, ruinas, puentes o miradores.
- **Desvíos opcionales:** recompensas, secretos o encuentros que no bloquean la historia.

No es necesario que cada región tenga decenas de pantallas. Un conjunto pequeño de lugares distintos y reutilizables puede dar una buena sensación de descubrimiento.

## 3. Cómo se representa el mundo

Se proponen dos escalas complementarias:

### A. Mapa general

Una representación sencilla de Dentopia muestra:
- La ubicación relativa de las regiones.
- Los asentamientos principales.
- Los caminos conocidos.
- Las rutas bloqueadas o todavía no descubiertas.
- El lugar en el que se encuentra el jugador.

El mapa general sirve para orientarse y elegir un destino conocido. No necesita ser un mapa táctico con coordenadas ni mostrar cada árbol o edificio.

### B. Zonas explorables

Al entrar en un lugar, el jugador recorre una pequeña zona de juego con personajes, caminos, obstáculos y puntos de interacción.

**Dirección recomendada para probar:** exploración 2D con cámara superior, mapas compactos y transiciones entre zonas. Esta solución aprovecha el pixel art y permite reutilizar piezas de escenario.

No se recomienda construir desde el inicio un mundo continuo con cámara que recorra kilómetros, múltiples alturas y decenas de edificios interiores.

## 4. Movimiento y controles

Propuesta inicial para validar:

- Movimiento en cuatro direcciones como base.
- Teclado en computadora y controles táctiles sencillos si se publica en dispositivos móviles.
- Interacción contextual al acercarse a un NPC, puerta, cartel u objeto.
- Salidas claramente reconocibles para cambiar de zona.
- Cámara fija por zona o seguimiento suave del personaje cuando el tamaño del mapa lo justifique.

No hace falta saltar, trepar, nadar ni desplazarse por múltiples superficies para que la exploración sea interesante. Cada acción adicional agrega animaciones, colisiones, pruebas y posibles bloqueos.

Las acciones especiales de movimiento se incorporarán solo si una región necesita una mecánica propia y esa mecánica aporta una decisión real.

## 5. Ciclo de exploración

El ciclo general propuesto es:

1. **Elegir destino:** consultar el mapa o seguir la ruta principal.
2. **Recorrer:** caminar por un área compacta y reconocer sus puntos de interés.
3. **Descubrir:** encontrar un NPC, objeto, camino, criatura o evento.
4. **Interactuar:** hablar, aceptar un encargo, investigar o entrar a un lugar.
5. **Resolver:** superar un obstáculo, un combate o una pequeña condición.
6. **Obtener resultado:** recibir una recompensa, abrir un acceso o conocer una historia.
7. **Continuar o regresar:** seguir la ruta o volver al asentamiento.

No todos los recorridos deben incluir combate. A veces una conversación, una ruta alternativa o un hallazgo puede ser suficiente.

## 6. Encuentros con criaturas

**Propuesta:** que los enemigos visibles formen parte del escenario y que el jugador pueda reconocerlos antes de iniciar un combate.

Reglas recomendadas:
- Las criaturas hostiles deben tener una señal visual o de comportamiento que permita identificarlas.
- Entrar en contacto o activar una zona de encuentro inicia una batalla separada.
- Al terminar, el jugador regresa al área explorada.
- Los enemigos importantes pueden bloquear temporalmente un camino.
- Los encuentros opcionales deben poder evitarse cuando el diseño lo permita.
- No usar encuentros aleatorios invisibles como sistema principal.

La batalla sigue usando su propia pantalla y reglas. La exploración no debe intentar resolver el combate mediante animaciones en tiempo real.

## 7. Bloqueos y desbloqueos

El progreso por el mundo debe surgir de acciones comprensibles. Se proponen cuatro tipos de bloqueo:

| Tipo | Cómo se abre | Ejemplo |
|---|---|---|
| Historia | Completar un acontecimiento principal | Recibir autorización para viajar a otra región |
| Encargo | Resolver una necesidad local | Reparar el puente que conecta dos pueblos |
| Objeto | Encontrar o conseguir una herramienta concreta | Usar una lámpara para explorar una cámara oscura |
| Desafío | Superar un encuentro o prueba | Convencer a una guardiana tras ganar su combate |

No usar el nivel del personaje como única llave de acceso. El sistema de niveles y experiencia todavía no está definido, y los bloqueos narrativos o de exploración son más fáciles de entender.

Cada bloqueo debe explicar qué falta. Evitar puertas que parecen interactivas pero no dan ninguna pista de cómo abrirlas.

## 8. Regreso a los asentamientos y viaje rápido

Los asentamientos son puntos de referencia y lugares donde se puede descansar, hablar con NPCs y revisar encargos.

**Propuesta de viaje rápido:**
- Al descubrir un asentamiento y activar su punto de llegada, queda disponible en el mapa general.
- El viaje rápido conecta solamente lugares ya descubiertos.
- Los lugares desconocidos siempre requieren llegar por exploración.
- Las zonas peligrosas o eventos especiales pueden requerir completar una condición antes de permitir el viaje rápido.
- El viaje rápido no debe saltarse una escena importante ni una decisión del jugador.

No hace falta implementar transporte, monturas o una red compleja de vehículos desde el principio. Los caminos y las transiciones pueden representar el viaje.

## 9. Cómo conectar exploración y misiones

Las misiones deben aprovechar zonas que ya existen, no exigir crear un escenario único para cada encargo.

Ejemplos:
- La herramienta perdida de Lía Trenza se busca en una zona de camino existente.
- Salino puede marcar un punto de interés que el jugador todavía no descubrió.
- Brasa puede habilitar un paso al completar una prueba.
- Vera puede pedir un ingrediente de un área que ya forma parte de la región.

Los encargos locales y sus reglas están definidos en [Sistema de misiones y encargos](25-missions-and-errands.md).

Una misión es mejor cuando guía al jugador hacia una parte interesante del mundo, no cuando lo hace recorrer varias veces el mismo camino sin motivo.

## 10. Identidad de las regiones

Cada región debe sentirse distinta por su composición, ritmo, sonido y obstáculos, no solamente por cambiar el color del suelo.

| Región | Sensación de exploración | Elementos característicos posibles |
|---|---|---|
| Valle del Caldero | Punto de encuentro y orientación | Plazas, puentes, caminos y actividad urbana |
| Tierras de Trigo | Espacios abiertos y viento | Molinos, campos, carretas y colinas |
| Aldeas de Pasta | Rutas cortas y zonas artesanales | Canales, pasarelas, talleres y ruedas de agua |
| Cuevas de Queso | Exploración y orientación subterránea | Cámaras, túneles, vetas minerales y luces naturales |
| Volcanes de Salsa | Rutas peligrosas y pasos estrechos | Vapor, roca caliente, puentes y forjas |
| Bosques de Hierbas | Desvíos, secretos y senderos | Vegetación, claros, niebla y pequeños refugios |

La identidad visual completa de cada zona debe apoyarse en el documento [Regiones y geografía del mundo](22-world-regions-and-geography.md) y en el [Atlas de asentamientos](23-settlements-and-landmarks.md).

## 11. Tamaño recomendado y control de alcance

Para una primera expansión explorable, se propone empezar pequeño:

- Una ciudad central con una plaza principal y pocos interiores útiles.
- Una región exterior completa.
- Un asentamiento regional.
- Dos o tres zonas de camino.
- Uno o dos puntos de interés.
- Un pequeño conjunto de criaturas visibles.
- Un puñado de NPCs con funciones distintas.
- Algunas misiones breves que reutilicen esos lugares.

Solo después de probar ese circuito se agrega otra región.

No construir las cinco regiones explorables en paralelo. Primero debe comprobarse que una región pequeña resulta agradable de recorrer y que los encuentros se integran bien con las batallas.

## 12. Qué queda fuera del MVP

El MVP actual demuestra el combate manual y el recorrido corto del Campeonato del Caldero. Por eso quedan fuera:

- Mapa general navegable.
- Movimiento libre del personaje.
- Regiones explorables.
- Viaje rápido.
- Colisiones y obstáculos de exploración.
- Enemigos visibles en el mapa.
- Recolección y objetos de entorno.
- Puertas, interiores y acertijos.
- Desbloqueo de rutas regionales.
- Misiones opcionales conectadas a la exploración.

El MVP puede utilizar la Arena del Gran Caldero como escenario único. No necesita ciudad explorable ni mapa exterior funcional.

## 13. Secuencia de producción futura

1. **Prueba de movimiento:** un personaje camina por una zona pequeña y puede interactuar con un objeto.
2. **Prueba de transición:** salir de una zona y entrar en otra conservando la posición y el estado necesarios.
3. **Prueba de encuentro:** tocar una criatura visible abre el combate y luego regresa al mismo lugar.
4. **Prueba de asentamiento:** hablar con un NPC y activar un encargo corto.
5. **Prueba de ruta:** completar un objetivo abre un camino que antes estaba bloqueado.
6. **Prueba regional:** conectar un asentamiento con dos o tres zonas de interés.
7. **Expansión:** aplicar la estructura a otra región solo después de validar el circuito anterior.

## 14. Criterios de calidad

La exploración funciona cuando:

- El jugador entiende adónde puede ir.
- Los caminos tienen un propósito y no son pasillos vacíos.
- Los puntos de interés se distinguen visualmente.
- Las interacciones se entienden sin tutoriales largos.
- Los encuentros visibles se pueden anticipar.
- Volver a un asentamiento aporta valor.
- Los bloqueos muestran cómo avanzar.
- Una región se siente distinta sin exigir una cantidad enorme de arte nuevo.
- La exploración no interrumpe innecesariamente el ritmo del combate.

## 15. Decisiones pendientes

- Confirmar si la cámara superior es la dirección definitiva.
- Definir si los mapas serán pantallas independientes o zonas conectadas con desplazamiento continuo.
- Determinar el tamaño interno de cada zona y la resolución de referencia.
- Definir si habrá movimiento diagonal.
- Establecer qué elementos del entorno podrán bloquearse, activarse o recogerse.
- Decidir qué criaturas podrán evitarse y cuáles serán encuentros obligatorios.
- Elegir qué asentamiento será la primera región exterior explorable.
- Diseñar el mapa general cuando estén validadas las conexiones.
- Determinar qué destinos habilitan viaje rápido.

## 16.1. Primera prueba de blockout

Para la excursión por las Tierras de Trigo se propone probar cuatro pantallas de cámara fija, cada una con una grilla lógica provisional de 24×14 unidades. Las conexiones, coordenadas y condiciones del atajo están descritas en [Planos de pantalla — Tierras de Trigo](28-wheatlands-screen-layouts.md).

Esta propuesta se limita a esa primera prueba. No determina que todos los mapas futuros deban usar el mismo tamaño ni resuelve la decisión global entre pantallas independientes y zonas con desplazamiento.

## 16. Relación con otros documentos

- [Regiones y geografía del mundo](22-world-regions-and-geography.md)
- [Asentamientos y lugares memorables](23-settlements-and-landmarks.md)
- [Personajes secundarios y NPCs](24-npc-cast-and-roles.md)
- [Sistema de misiones y encargos](25-missions-and-errands.md)
- [Estructura del primer recorrido](19-first-route-structure.md)
- [Arquitectura técnica](12-technical-design.md)
- [Registro de decisiones](08-decisions-log.md)
