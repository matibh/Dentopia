# 27. Primera región explorable: Tierras de Trigo

**Estado:** propuesta de diseño para una primera expansión explorable  
**Versión:** 0.1  
**Fecha:** 26 de diciembre de 2026  
**Alcance:** primera excursión regional posterior al recorrido inicial

Este documento convierte la geografía conceptual de Dentopia en un primer recorrido concreto. La propuesta es visitar una porción pequeña de las **Tierras de Trigo**, saliendo desde Ciudad del Caldero y llegando a **Molino Alto**.

Los nombres, el trazado y la misión son provisionales. La región no forma parte del MVP de combate actual: sirve como primera unidad de exploración para diseñar y validar después del prototipo.

## 1. Objetivo de esta primera región

La región debe demostrar que recorrer Dentopia resulta interesante incluso fuera de la arena. En una experiencia corta, el jugador debería:

- Salir de Ciudad del Caldero y reconocer una ruta hacia otra región.
- Aprender a recorrer una zona 2D compacta e interactuar con el entorno.
- Encontrar un asentamiento con un habitante que tenga una función clara.
- Ver una criatura antes de decidir iniciar un combate.
- Completar un encargo local sencillo.
- Descubrir un pequeño detalle opcional del mundo.
- Abrir una conexión que haga más cómodo regresar.

La prioridad no es el tamaño. Es comprobar que caminar, descubrir, interactuar y combatir forman un ciclo agradable.

## 2. Elección de región: Tierras de Trigo

**Recomendación:** comenzar por las Tierras de Trigo y usar Molino Alto como primer asentamiento regional.

Razones:
- Su paisaje abierto permite construir una zona exterior fácil de leer.
- Los molinos, campos y caminos ofrecen siluetas reconocibles con pocos elementos.
- La región conecta de forma natural con el Camino de los Molinos y el comercio del Valle del Caldero.
- El molinero Bruno Trigal ya existe como NPC provisional en el elenco.
- Un problema local del molino puede impulsar la primera misión sin introducir una amenaza épica ni un sistema nuevo.

Esta elección es una propuesta de producción, no una decisión definitiva sobre el orden de todas las regiones.

## 3. Estructura del recorrido

La primera excursión conecta cuatro lugares. Ciudad del Caldero funciona como punto de partida y no forma parte del contenido regional que hay que construir desde cero.

```text
CIUDAD DEL CALDERO
        |
        | Salida norte
        v
CAMINO DE LOS MOLINOS
        |
        v
CAMPOS DEL VIENTO -------- GRANERO DEL VIENTO
        |                      (desvío opcional)
        |
        v
    MOLINO ALTO
        |
        | Atajo que se habilita al completar el encargo
        +--------------------> Regreso a Ciudad del Caldero
```

El recorrido tiene una ruta principal clara y un desvío corto. No necesita mapa abierto, múltiples pisos ni interiores explorables.

### 3.1. Camino de los Molinos

**Función:** transición entre la ciudad y la región.

Elementos:
- Camino de tierra que se aleja de la ciudad.
- Cercos bajos y señales de ruta.
- Campos visibles a ambos lados.
- Uno o dos elementos móviles de ambiente, como pasto mecido por el viento o una bandera.
- Un cartel que indique la dirección de Molino Alto.

Interacciones:
- Leer el cartel.
- Cruzar la salida hacia Campos del Viento.

Esta zona debe ser breve. No necesita un combate obligatorio ni un NPC nuevo.

### 3.2. Campos del Viento

**Función:** primera zona de exploración real y lugar donde se aprende a orientarse.

Elementos:
- Parcelas de trigo de distintas alturas.
- Sendero principal claramente legible.
- Un cruce que permite ver el desvío hacia Granero del Viento.
- Una referencia visual lejana del molino para orientar al jugador.
- Vegetación y polvo animados mediante movimiento sencillo, sin spritesheets extensas.

Interacciones:
- Examinar un mojón de camino.
- Seguir el sendero hacia Molino Alto.
- Tomar el desvío al Granero del Viento.

Encuentro:
- Una **Babosa de Queso** puede aparecer en una parte visible del sendero o cerca del desvío.
- El jugador la reconoce antes de iniciar la batalla.
- El combate se abre en la pantalla separada definida por el sistema de combate y, al terminar, devuelve al jugador al mismo lugar.
- El encuentro puede ser opcional en la primera prueba. No se agrega una especie nueva para completar esta región.

### 3.3. Molino Alto

**Función:** primer asentamiento regional y punto de interacción principal.

Identidad visual:
- Un molino grande como silueta dominante.
- Casas bajas y depósitos pequeños.
- Sacos de harina, cercos y herramientas.
- Una plaza o espacio común frente al molino.
- Pocos elementos en pantalla para que el personaje y los puntos de interacción se lean bien.

NPC principal:
- **Bruno Trigal** (nombre provisional), molinero.
- Personalidad paciente, trabajadora y algo obsesiva con el funcionamiento de sus máquinas.
- Su silueta se reconoce por la ropa de trabajo y una herramienta de mantenimiento.
- En esta primera visita solo necesita una conversación breve y la misión descrita en la sección 5.

No crear todavía tiendas, economía, inventario comercial ni interiores funcionales. El jugador puede hablar con Bruno en el exterior del molino.

### 3.4. Granero del Viento

**Función:** punto de interés pequeño asociado al encargo local.

Elementos:
- Un granero de madera y paja.
- Un cobertizo secundario.
- Una pila de herramientas y materiales de trabajo.
- Un rincón parcialmente oculto por fardos.

Debe poder recorrerse en una pantalla compacta o en una extensión pequeña de Campos del Viento. No requiere un edificio interior completo.

Interacción principal:
- Encontrar una pieza de madera del mecanismo del molino que quedó entre la paja.

Detalle opcional:
- Un antiguo mojón con marcas de caravanas recuerda que el camino se usaba antes de que Molino Alto creciera.
- Examinarlo revela una frase breve y una pequeña entrada de registro o texto contextual.
- No requiere crear una colección, inventario o sistema de lore complejo.

## 4. NPCs y criaturas de la primera región

### NPCs

| Personaje | Lugar | Función en esta región |
|---|---|---|
| Bruno Trigal | Molino Alto | Presentar el problema local y recibir la pieza recuperada |
| Habitantes sin nombre | Molino Alto | Dar vida visual al lugar; no requieren diálogo ni sistemas propios |

Maese Calderón puede aparecer en Ciudad del Caldero antes de la salida para mencionar que hay caminos más allá de la ciudad, pero no es necesario incorporarlo a la excursión.

No sumar un comerciante, guardia, artesano y posadero solo para llenar el asentamiento. Un NPC funcional alcanza para validar la experiencia.

### Criaturas

La primera versión debe reutilizar criaturas existentes:
- **Babosa de Queso:** encuentro regional opcional que permite probar un rival defensivo.
- **Soldado Tomate:** puede reutilizarse como encuentro de práctica más adelante, pero no es obligatorio en esta región.
- **Duende de Pimienta:** queda reservado hasta que exista una necesidad de introducir presión o estados.

No asignar una especie exclusivamente a las Tierras de Trigo. Las criaturas pueden desplazarse entre regiones y sus especies no determinan su oficio o personalidad.

## 5. Primera misión: La pieza del molino

**Tipo:** encargo local opcional.  
**NPC:** Bruno Trigal.  
**Lugar:** Molino Alto y Granero del Viento.  
**Objetivo:** recuperar el pasador de madera que permite asegurar una parte del mecanismo del molino.

### Inicio

Bruno explica que una ráfaga fuerte aflojó una pieza del mecanismo. El pasador salió despedido hacia el viejo granero. Sin él, el molino no puede volver a funcionar con normalidad.

El diálogo debe durar pocas líneas y mostrar con claridad el lugar al que hay que ir.

### Pasos

1. Hablar con Bruno en Molino Alto.
2. Ir al Granero del Viento siguiendo el desvío desde Campos del Viento.
3. Superar o evitar el encuentro visible con la Babosa de Queso.
4. Encontrar el pasador entre la paja e interactuar con él.
5. Volver con Bruno y entregárselo.

### Resolución y recompensa

Bruno vuelve a colocar el pasador y el molino comienza a girar.

Recompensa principal propuesta:
- Se abre un antiguo paso de servicio que conecta el entorno del granero con el camino de regreso.
- El jugador puede volver a Ciudad del Caldero sin repetir todo el recorrido.
- El molino queda visualmente activo, mostrando que la acción tuvo un efecto en el mundo.

No se necesita una recompensa monetaria, un inventario de materiales ni una tienda. La misión enseña que ayudar a un asentamiento puede cambiar el escenario y facilitar la exploración.

### Reglas de implementación

- Guardar solamente el estado de esta misión: no iniciada, activa, pieza recuperada y completada.
- El pasador puede ser un objeto de misión contextual; no hace falta un inventario general.
- No exigir derrotar a la Babosa si una ruta alternativa de evasión resulta viable.
- El encargo no tiene temporizador y puede abandonarse sin penalización.
- No crear una segunda misión hasta que este flujo se sienta claro.

## 6. Ritmo y duración

Referencia de duración para una primera prueba, no un objetivo definitivo:

| Tramo | Experiencia |
|---|---|
| Ciudad → Camino de los Molinos | Orientación y salida |
| Campos del Viento | Exploración, cruce y posible encuentro |
| Molino Alto | Conversación con Bruno |
| Granero del Viento | Desvío, descubrimiento y objetivo |
| Regreso a Bruno | Resolución y cambio visible |
| Atajo → Ciudad | Recompensa de exploración |

La excursión debe sentirse breve. Si el jugador repite demasiadas veces el mismo trayecto, reducir distancia, acercar los puntos de interés o habilitar el atajo antes.

## 7. Secretos y descubrimientos

Para esta primera región alcanza con un solo descubrimiento opcional:

**El mojón de las caravanas**
- Está en un rincón del Granero del Viento o junto al viejo sendero.
- Tiene marcas de distintos comerciantes que pasaron por la ruta.
- Al examinarlo aparece una frase corta sobre los antiguos viajes entre regiones.
- No revela el origen definitivo del mundo, no anticipa al Spaghetti Monster ni cambia la misión principal.

El secreto debe premiar la curiosidad sin obligar al jugador a recorrer cada rincón.

## 8. Arte, cámara y animación

Aplicar la dirección de pixel art moderno ya definida:
- Cámara superior y zonas 2D compactas como propuesta a validar.
- Lectura clara de caminos, bordes, obstáculos y salidas.
- Paleta cálida de trigo, tierra y cielo abierto, con contraste suficiente para personajes y objetos interactivos.
- Molino como punto de referencia visible desde más de una zona.
- Reutilizar tiles, cercos, pasto, fardos, carteles y herramientas.
- Animar el pasto, la bandera y las aspas principalmente mediante código.
- Bruno necesita una pose neutral y, solo si hace falta, una expresión alternativa.
- No producir secuencias extensas de movimiento ni interiores completos.

## 9. Orden de construcción recomendado

Construir en este orden para detectar riesgos temprano:

1. **Bloqueo de zonas:** dibujar el tamaño, caminos, salidas y límites de las cuatro áreas.
2. **Movimiento:** implementar desplazamiento, colisiones y transición entre zonas.
3. **Interacción:** permitir examinar carteles, hablar con Bruno y activar objetos.
4. **Encuentro visible:** colocar una Babosa de Queso y conectar con la pantalla de batalla existente.
5. **Misión:** implementar los cuatro estados mínimos del encargo y el pasador contextual.
6. **Cambio del mundo:** activar las aspas del molino y abrir el atajo al completar.
7. **Pulido visual y sonoro:** agregar detalles ambientales solo después de que el recorrido funcione.

No producir arte final antes de comprobar que el trayecto y sus interacciones tienen sentido con formas provisionales.

## 10. Qué no construir todavía

Queda fuera de esta primera región de prueba:
- Las otras cuatro regiones exteriores.
- Un mundo abierto continuo.
- Múltiples asentamientos regionales.
- Tiendas y economía.
- Inventario general y recolección repetitiva.
- Sistema completo de viaje rápido.
- Interiores explorables.
- Árboles de habilidades o niveles.
- Nuevas especies creadas solo para poblar el mapa.
- Ciclo día/noche, clima dinámico o estaciones.
- Cadenas largas de misiones y diálogos extensos.

## 11. Criterios de aceptación

La primera región funciona como prueba cuando:

- El jugador entiende cómo salir de Ciudad del Caldero.
- Puede orientarse sin depender de una explicación extensa.
- Reconoce visualmente el molino como destino.
- Comprende que la Babosa es un encuentro visible y no un combate aleatorio.
- Puede hablar con Bruno y entender el encargo.
- Encuentra el pasador sin buscar a ciegas.
- La misión cambia el mundo de forma visible.
- El atajo hace que el regreso sea más cómodo.
- El secreto es opcional y no bloquea el objetivo.
- El recorrido se siente compacto y no necesita una cantidad excesiva de sprites o animaciones.

## 12. Relación con otros documentos

- [Exploración y estructura del mundo](26-exploration-and-world-traversal.md)
- [Regiones y geografía del mundo](22-world-regions-and-geography.md)
- [Asentamientos y lugares memorables](23-settlements-and-landmarks.md)
- [Personajes secundarios y NPCs](24-npc-cast-and-roles.md)
- [Sistema de misiones y encargos](25-missions-and-errands.md)
- [Enemigos y jefes](10-enemies-and-bosses.md)
- [Progresión y recompensas](09-progression-and-rewards.md)
- [Dirección artística](07-art-direction.md)
- [Plan de prototipo y pruebas](14-prototype-test-plan.md)
- [Planos de pantalla — Tierras de Trigo](28-wheatlands-screen-layouts.md)
- [Tileset modular — Tierras de Trigo](29-wheatlands-modular-tileset.md)


Los planos de pantalla y coordenadas provisionales para construir el blockout están en [Planos de pantalla — Tierras de Trigo](28-wheatlands-screen-layouts.md).
