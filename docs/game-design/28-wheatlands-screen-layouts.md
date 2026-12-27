# 28. Planos de pantalla — Tierras de Trigo

**Estado:** propuesta de blockout jugable  
**Versión:** 0.1  
**Fecha:** 27 de diciembre de 2026  
**Dependencia:** [Primera región explorable: Tierras de Trigo](27-first-playable-region-wheatlands.md)

Este documento traduce la primera excursión regional a una distribución concreta de pantallas. Define conexiones, caminos, puntos de interacción, obstáculos y coordenadas de referencia para construir primero un blockout con formas provisionales.

No es arte final ni fija la resolución interna, el tamaño en píxeles de los tiles o el motor. La prioridad es que el recorrido funcione antes de producir sprites definitivos.

## 1. Convenciones del plano

### Grilla lógica provisional

Para dibujar y probar las cuatro zonas se propone usar una grilla de **24 columnas × 14 filas** por pantalla.

- Coordenada `(0, 0)`: esquina superior izquierda.
- `x` aumenta hacia la derecha.
- `y` aumenta hacia abajo.
- Los puntos indicados se expresan en unidades de tile, no en píxeles.
- Las salidas se ubican en los bordes de la grilla.
- La grilla sirve para el blockout; puede cambiarse si la resolución, la relación de aspecto o el motor elegido lo requieren.

**No se decide todavía** si cada tile final medirá 16×16, 24×24, 32×32 u otra cantidad de píxeles. Tampoco se fija una resolución interna.

### Capas del mapa

Cada pantalla debe separar sus elementos en capas simples:

1. **Suelo:** tierra, pasto, senderos y superficies caminables.
2. **Decoración baja:** flores, piedras pequeñas, huellas y detalles que no bloquean.
3. **Colisión:** cercos, troncos, paredes, bases de edificios, agua u obstáculos sólidos.
4. **Objetos interactivos:** carteles, mojón, pieza del molino y puertas.
5. **Personajes y criaturas:** jugador, NPCs y encuentros visibles.
6. **Primer plano:** hojas, fardos o aspas que pueden dibujarse delante del jugador sin alterar su colisión.

Un objeto decorativo no debe bloquear al personaje por accidente. La colisión se configura de forma explícita.

### Cámara y lectura

- Cada una de las cuatro zonas cabe inicialmente en una cámara fija.
- No usar seguimiento de cámara ni scroll en la primera prueba.
- Mantener los caminos principales visualmente despejados.
- Las salidas deben reconocerse por el camino que continúa, no por una flecha permanente en pantalla.
- Un breve fundido puede acompañar cada transición; duración pendiente de validar.
- El jugador reaparece en una posición definida al cruzar de zona y en la posición guardada después de volver de un combate.

## 2. Mapa general de conexiones

La ruta forma un circuito. El jugador puede regresar por el camino conocido al principio; al completar el encargo del molino se abre un atajo entre el Granero y el Camino de los Molinos.

```text
                         [MOLINO ALTO]
                               |
                               | norte
                               |
[CAMINO DE LOS MOLINOS] -- [CAMPOS DEL VIENTO]
          |                    |
          |                    | oeste
          |                    |
          +-- atajo -- [GRANERO DEL VIENTO]
          |
          | sur
          |
  [CIUDAD DEL CALDERO]
```

El dibujo expresa conexiones, no distancias ni proporciones. El acceso del Granero al atajo queda bloqueado hasta completar la misión.

## 3. Pantalla A — Camino de los Molinos

**Función:** enseñar la transición entre Ciudad del Caldero y una región exterior.

### Composición

- Camino ancho de tierra en el centro.
- Campos y cercos a ambos lados.
- Cartel de madera cerca de la salida norte.
- Una señal de ruta y algunos elementos de ambiente.
- Sin combate obligatorio ni NPC con diálogo.

### Puntos de referencia

| Elemento | Coordenada aproximada | Tipo |
|---|---:|---|
| Entrada desde Ciudad del Caldero | (12, 13) | Salida |
| Salida a Campos del Viento | (12, 0) | Salida |
| Acceso del atajo al Granero | (0, 8) | Salida bloqueada al inicio |
| Cartel de Molino Alto | (16, 9) | Interacción |
| Jugador al entrar desde Ciudad | (12, 12) | Aparición |

### Caminabilidad y colisiones

- Mantener libre una franja central de al menos tres tiles de ancho a lo largo del camino.
- Los cercos laterales bloquean el paso, excepto en aperturas visuales que no sean salidas reales.
- El cartel no bloquea; la interacción se activa desde delante o desde un costado cercano.
- El extremo oeste contiene un portón de servicio cerrado. Es la salida del atajo; no mostrarlo como puerta activa antes de completar la misión.

### Lectura del recorrido

Desde el inicio, el jugador debe ver el camino hacia el norte. El cartel refuerza el destino, pero no es obligatorio leerlo para avanzar.

## 4. Pantalla B — Campos del Viento

**Función:** primera zona de exploración, con una ruta principal, un desvío opcional y el primer encuentro visible.

### Composición

- Sendero principal entre campos de trigo.
- Molino Alto visible al fondo del camino norte como referencia.
- Desvío oeste hacia el Granero del Viento.
- Mojón antiguo al este del sendero.
- Babosa de Queso en una zona donde se la pueda ver y rodear.

### Puntos de referencia

| Elemento | Coordenada aproximada | Tipo |
|---|---:|---|
| Entrada desde Camino de los Molinos | (12, 13) | Salida |
| Salida norte a Molino Alto | (12, 0) | Salida |
| Desvío oeste al Granero | (0, 7) | Salida |
| Babosa de Queso | (7, 8) | Encuentro opcional |
| Mojón de las caravanas | (18, 5) | Secreto/interacción |
| Jugador al entrar desde Camino | (12, 12) | Aparición |

### Caminabilidad y colisiones

- El sendero central debe mantener al menos dos tiles libres en sus tramos más estrechos.
- Los cultivos altos forman bordes sólidos o zonas no caminables; no deben invadir el sendero.
- La zona alrededor de la Babosa tiene una ruta de rodeo por el lado este.
- El mojón queda fuera del camino directo, pero debe ser visible desde una posición cercana.
- No utilizar arbustos idénticos para ocultar paredes invisibles.

### Encuentro con la Babosa

La criatura permanece visible en el mapa. Acercarse permite mostrar una interacción breve, por ejemplo **«Enfrentar»**. La batalla comienza al confirmar, no por tocar accidentalmente el sprite.

- Si el jugador la evita, puede continuar hacia el molino o el granero.
- Al derrotarla, desaparece durante la sesión o queda marcada como vencida según la persistencia que se implemente.
- Al volver de la batalla, el personaje reaparece cerca del punto donde inició el encuentro.
- No generar encuentros aleatorios adicionales en esta primera pantalla.

### Secreto

El Mojón de las Caravanas muestra una frase breve sobre los viajeros que usaban el camino. No entrega materiales ni activa otra misión.

## 5. Pantalla C — Molino Alto

**Función:** presentar el asentamiento regional, a Bruno Trigal y el objetivo del encargo.

### Composición

- Molino en el centro o ligeramente hacia el fondo, como silueta dominante.
- Plaza abierta delante del edificio.
- Casa baja y depósito en los laterales.
- Sacos y herramientas como decoración agrupada.
- Bruno en un espacio despejado frente al taller, fácil de localizar al entrar.

### Puntos de referencia

| Elemento | Coordenada aproximada | Tipo |
|---|---:|---|
| Entrada desde Campos del Viento | (12, 13) | Salida |
| Regreso a Campos del Viento | (12, 13) | Salida |
| Base del molino | (9–14, 4–7) | Edificio/colisión |
| Bruno Trigal | (8, 10) | NPC |
| Plaza de interacción | (9–15, 9–12) | Zona caminable |
| Depósito secundario | (17–21, 5–8) | Edificio/colisión |
| Jugador al entrar | (12, 12) | Aparición |

La entrada y la salida utilizan el mismo borde sur. El jugador llega desde Campos y puede volver por el mismo camino.

### Caminabilidad y colisiones

- Dejar un espacio abierto entre la entrada y Bruno.
- La base del molino y los edificios laterales bloquean el paso.
- Las aspas se dibujan como elemento visual en primer plano o capa superior; no generan colisiones dinámicas.
- Permitir rodear el molino por ambos lados si el espacio lo permite, pero no crear un callejón que parezca transitable y termine bloqueado sin indicación.
- Bruno debe tener espacio libre delante para activar diálogo.

### Estado visual del molino

- Antes de completar el encargo: aspas inmóviles.
- Después de entregar la pieza: aspas en movimiento programado, sin secuencia larga de sprites.
- No es necesario animar toda la estructura ni cambiar el mapa completo.

## 6. Pantalla D — Granero del Viento

**Función:** desvío de la misión, recuperación de la pieza y apertura del atajo.

### Composición

Esta pantalla representa el exterior y cobertizo abierto del granero; no hace falta crear un interior separado.

- Granero de madera en el lado norte/central.
- Fardos apilados en los bordes.
- Zona despejada para caminar hasta el objeto.
- Pasaje de servicio al sur, cerrado antes de completar la misión.
- Acceso al campo por el borde este.

### Puntos de referencia

| Elemento | Coordenada aproximada | Tipo |
|---|---:|---|
| Entrada desde Campos del Viento | (23, 7) | Salida |
| Regreso a Campos del Viento | (23, 7) | Salida |
| Atajo a Camino de los Molinos | (12, 13) | Salida bloqueada al inicio |
| Granero/cobertizo | (6–15, 2–9) | Edificio/colisión |
| Fardos de heno | (16–20, 7–10) | Obstáculos |
| Pasador del molino | (17, 5) | Objeto de misión |
| Jugador al entrar desde Campos | (21, 7) | Aparición |

### Caminabilidad y colisiones

- Dejar un corredor desde la entrada este hasta el frente del cobertizo.
- Los fardos forman un borde irregular, pero no deben encerrar el pasador.
- El pasador se ve desde el espacio caminable; no debe quedar escondido detrás de una pila que obligue a probar cada tile.
- El pasaje sur tiene un portón cerrado, claramente distinguible del fondo.
- Una vez abierto, el jugador puede atravesarlo y aparecer junto al portón oeste de Camino de los Molinos.

### Atajo

Antes de completar la misión, el jugador debe volver a Campos por el borde este.

Después de entregar el pasador a Bruno:
- El portón del Granero se abre.
- Se abre también el portón de servicio de Camino de los Molinos.
- Las dos salidas quedan conectadas de forma bidireccional.
- El atajo permite llegar al camino de regreso sin repetir los Campos del Viento.

## 7. Matriz de transiciones

| Zona de origen | Salida | Zona de destino | Aparición de destino | Condición |
|---|---|---|---|---|
| Camino de los Molinos | Norte (12, 0) | Campos del Viento | (12, 12) | Siempre |
| Campos del Viento | Sur (12, 13) | Camino de los Molinos | (12, 1) | Siempre |
| Campos del Viento | Norte (12, 0) | Molino Alto | (12, 12) | Siempre |
| Molino Alto | Sur (12, 13) | Campos del Viento | (12, 1) | Siempre |
| Campos del Viento | Oeste (0, 7) | Granero del Viento | (22, 7) | Siempre |
| Granero del Viento | Este (23, 7) | Campos del Viento | (1, 7) | Siempre |
| Granero del Viento | Sur (12, 13) | Camino de los Molinos | (1, 8) | Atajo desbloqueado |
| Camino de los Molinos | Oeste (0, 8) | Granero del Viento | (12, 12) | Atajo desbloqueado |

Las apariciones deben colocarse un tile hacia dentro de la salida para evitar que el personaje reaparezca sobre el borde y vuelva a cruzar inmediatamente.

## 8. Interacciones y estados

Mantener solo las interacciones necesarias para completar el recorrido:

| ID | Objeto/personaje | Acción | Resultado |
|---|---|---|---|
| I-01 | Cartel del camino | Leer | Mostrar dirección a Molino Alto |
| I-02 | Bruno Trigal | Hablar | Iniciar o entregar el encargo |
| I-03 | Babosa de Queso | Enfrentar | Abrir combate separado |
| I-04 | Mojón de las Caravanas | Examinar | Mostrar una frase opcional |
| I-05 | Pasador del molino | Recoger | Cambiar el objetivo a «Volver con Bruno» |
| I-06 | Portones del atajo | Abrir/atravesar | Habilitar la conexión entre Granero y Camino |

Estados mínimos del encargo:
1. **No iniciado:** el pasador no puede recogerse.
2. **Activo:** Bruno pide recuperar la pieza.
3. **Pieza recuperada:** el pasador puede entregarse.
4. **Completado:** molino activo y atajo abierto.

Si el jugador encuentra el pasador antes de hablar con Bruno, puede verlo pero no recogerlo. No crear un sistema general de inventario para un único objeto.

## 9. Reglas de movimiento y presentación

- Movimiento en cuatro direcciones para este blockout.
- Las colisiones deben detener al personaje con suavidad y sin dejarlo atrapado en esquinas.
- Una interacción contextual aparece solo cuando el jugador está cerca y orientado al objeto o NPC.
- No dejar marcadores, flechas ni paneles permanentes sobre cada elemento.
- Los diálogos usan una caja breve y desaparecen al cerrar la interacción.
- Los sprites de habitantes ambientales no necesitan IA ni rutinas complejas.
- El jugador no puede caminar detrás de edificios sólidos; la capa de primer plano se usa solo para elementos que visualmente se superponen.

## 10. Orden de blockout y prueba

Construir con colores planos, rectángulos y sprites temporales:

1. Dibujar las cuatro grillas y marcar las salidas.
2. Conectar las transiciones y comprobar que no haya bucles involuntarios.
3. Implementar movimiento y colisiones.
4. Probar la legibilidad del camino principal sin decoración.
5. Añadir a Bruno y las interacciones.
6. Incorporar el pasador y los cuatro estados de misión.
7. Incorporar la Babosa como encuentro confirmado por interacción.
8. Activar el molino y los dos portones del atajo.
9. Añadir el mojón opcional.
10. Recién después, producir tiles y sprites definitivos.

## 11. Criterios de aceptación del mapa

El blockout está listo cuando:

- Las cuatro pantallas se pueden recorrer sin quedarse atrapado.
- Todas las transiciones llevan a la coordenada correcta.
- El camino principal se entiende sin flechas.
- La Babosa se ve y puede evitarse.
- Bruno se encuentra fácilmente al entrar en Molino Alto.
- El pasador es visible y accesible una vez activado el encargo.
- La misión abre ambos lados del atajo.
- El jugador puede completar el recorrido sin leer el secreto.
- Volver desde el Granero resulta más corto después de abrir el portón.
- Ninguna medida del blockout obliga todavía a cerrar la resolución o el tamaño de tile final.

## 12. Dependencias y límites

Este mapa pertenece a una expansión posterior. No modifica el alcance del MVP actual, que sigue priorizando validar un combate con Spaghetti y Soldado Tomate.

Quedan pendientes de validación:
- Grilla definitiva y tamaño real de tile.
- Resolución y relación de aspecto.
- Cámara fija frente a cámara con seguimiento para mapas futuros.
- Motor y formato de tilemap.
- Velocidad del personaje y radio de interacción.
- Persistencia del estado del encuentro y de la misión.

## 13. Relación con otros documentos

- [Exploración y estructura del mundo](26-exploration-and-world-traversal.md)
- [Primera región explorable: Tierras de Trigo](27-first-playable-region-wheatlands.md)
- [Dirección artística](07-art-direction.md)
- [Pipeline de arte](13-art-production-pipeline.md)
- [Arquitectura técnica](12-technical-design.md)
- [Sistema de misiones y encargos](25-missions-and-errands.md)
- [NPCs](24-npc-cast-and-roles.md)
- [Tileset modular — Tierras de Trigo](29-wheatlands-modular-tileset.md)
