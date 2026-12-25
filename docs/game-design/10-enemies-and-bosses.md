# DENTOPIA — Enemigos y jefes

**Versión:** 0.1  
**Estado:** roster de combate propuesto

---

## 1. Objetivo del diseño de enemigos

Los enemigos no deben ser únicamente barras de vida que reciben daño. Su función es enseñar al jugador a leer intenciones y cambiar el valor de los símbolos.

Cada rival debe tener:
- Una silueta reconocible.
- Una personalidad.
- Un patrón de acciones sencillo.
- Una intención visible antes de actuar.
- Una respuesta táctica posible.
- Una dificultad diferente a la del rival anterior.

No hace falta una inteligencia artificial compleja para el MVP. Un patrón fijo o una pequeña máquina de estados es suficiente.

## 2. Lenguaje de intenciones

La intención debe comunicarse mediante icono, animación y texto breve.

| Intención | Señal | Qué comunica |
|---|---|---|
| Ataque normal | arma levantada o gesto de embestida | daño esperado |
| Ataque fuerte | preparación larga, brillo o postura especial | conviene priorizar defensa |
| Defensa | postura cerrada o escudo | el daño directo será menos eficiente |
| Preparación | aura o acción de carga | el siguiente turno puede ser peligroso |
| Estado | nube, especia o efecto visible | puede aplicar una condición |
| Recuperación | gesto o efecto de curación | puede alargar la pelea |

La señal debe ser consistente. El mismo icono no puede significar acciones diferentes sin una explicación.

## 3. Enemigo 1 — Soldado Tomate

**Función:** rival introductorio.  
**Dificultad:** baja.  
**Encuentro recomendado:** primero.

### Concepto visual
Un tomate pequeño con armadura o equipo de soldado. Su diseño debe ser simpático y legible, con una silueta redonda, hojas visibles y algún elemento militar.

### Personalidad
Disciplinado, orgulloso y algo torpe. Se toma muy en serio su puesto de guardia.

### Patrón propuesto
1. Ataque normal.
2. Ataque normal.
3. Preparación o defensa sencilla.
4. Repetir el patrón.

No necesita aplicar estados ni tener varias fases.

### Aprendizaje que enseña
- Cómo detener los rodillos.
- Qué hacen espada, escudo y corazón.
- Que la intención enemiga permite anticipar el próximo daño.
- Que un resultado mixto puede ser útil.

### Reglas de balance
Debe ser suficientemente débil para que el jugador experimente. No castigar de forma severa un error de aprendizaje.

## 4. Enemigo 2 — Babosa de Queso

**Función:** enseñar paciencia y respuesta a rivales defensivos.  
**Dificultad:** media.

### Concepto visual
Una criatura viscosa de queso, con cuerpo ancho y movimiento lento. Debe tener una silueta distinta a la de una albóndiga o un ravioli.

### Personalidad
Perezosa, testaruda y difícil de mover.

### Patrón propuesto
1. Levanta una capa de queso protector.
2. Mantiene defensa durante un turno.
3. Intenta un ataque lento.
4. Repite o cambia a defensa si tiene poca vida.

### Aprendizaje que enseña
- No todos los turnos requieren buscar el máximo daño.
- El jugador debe aprovechar una ventana ofensiva.
- Los combos ofensivos pueden valer más cuando el rival baja su protección.

### Riesgo a evitar
Una pelea defensiva no debe volverse interminable. La protección tiene que ser limitada o temporal.

## 5. Enemigo 3 — Duende de Pimienta

**Función:** introducir presión, rapidez y un estado sencillo.  
**Dificultad:** media/alta.

### Concepto visual
Una criatura pequeña y nerviosa, inspirada en una especia o fruto picante. Puede llevar una bolsa de condimentos o un accesorio de lanzador.

### Personalidad
Provocador, inquieto y tramposo, pero no cruel.

### Patrón propuesto
1. Prepara un ataque rápido.
2. Ejecuta un golpe de daño moderado.
3. Intenta aplicar un efecto de picor o distracción.
4. Se expone brevemente después de su acción especial.

### Aprendizaje que enseña
- Reconocer una señal de estado.
- Decidir si conviene atacar para cerrar el combate o protegerse.
- Valorar la consistencia frente a un enemigo impredecible.

### Estado opcional: Picor
Si se implementa, debe ser simple y temporal. Por ejemplo, podría reducir una pequeña parte de la precisión de timing durante un turno. Si complica la mecánica principal, se elimina del MVP.

## 6. Jefe — Rey Albóndiga

**Función:** examen final del Campeonato del Caldero y del primer gran recorrido. No es el jefe final definitivo de toda la aventura.  
**Dificultad:** alta.

### Presentación
- Entrada con una animación propia.
- Nombre y título visibles.
- Barra de vida destacada.
- Frase breve de presentación.
- Música o efecto sonoro distintivo.

### Concepto visual
Albóndiga grande, robusta y con corona. Su diseño debe tener más detalle, contraste y presencia que los enemigos comunes. La corona y la capa no deben dificultar que se lea su silueta redonda.

### Personalidad
Orgulloso, teatral y seguro de que nadie puede quitarle el título. Puede hablar como un monarca exagerado.

### Fase 1 — El monarca
Patrón simple:
1. Ataque normal.
2. Preparación de golpe fuerte.
3. Golpe fuerte anunciado.
4. Turno de recuperación o postura defensiva.

El objetivo es que el jugador lea la secuencia y use los rodillos de forma consciente.

### Fase 2 — Furia del Caldero (propuesta)
Al bajar de un umbral de vida, el Rey cambia su ritmo:
- La señal de ataque se vuelve más intensa.
- Puede encadenar una acción más rápida.
- Sus ataques tienen mayor presión.
- Debe existir una oportunidad para responder.

La segunda fase no debe agregar cinco reglas nuevas. Su función es cambiar el ritmo y hacer que el jugador aplique lo aprendido.

### Derrota
- Animación breve.
- Resolución del torneo.
- Pantalla de victoria.
- Resumen de la criatura y las mejoras utilizadas.

## 7. Amenaza final futura: Spaghetti Monster gigante

Existe un concepto confirmado de una entidad gigantesca procedente del espacio y de otra dimensión, conocida provisionalmente como **Spaghetti Monster gigante**. Está destinada a ser el jefe final definitivo de DENTOPIA, más allá del primer recorrido.

No es el Spaghetti jugable ni una transformación del protagonista. No pertenece al roster de enemigos del MVP y no se diseña ni implementa en esta etapa. Su origen detallado, motivación, presentación y combate permanecen pendientes.

## 8. Tabla de patrones

| Rival | Patrón principal | Lección |
|---|---|---|
| Soldado Tomate | ataque básico repetido | fundamentos |
| Babosa de Queso | defensa y golpe lento | paciencia y ventana ofensiva |
| Duende de Pimienta | ataques rápidos y posible estado | reacción y gestión del riesgo |
| Rey Albóndiga | ataques anunciados y fase final | dominio del sistema |

## 9. Dificultad y justicia

- Las acciones fuertes deben anunciarse.
- Los estados deben tener duración y efecto visibles.
- Los patrones pueden repetirse para permitir aprendizaje.
- El enemigo no debe elegir una acción imposible de contrarrestar.
- La dificultad debe surgir de las decisiones y no de daño arbitrario.
- El jefe puede sorprender una vez, pero sus reglas deben poder aprenderse.

## 10. Alcance de implementación

Para el primer prototipo:
- Solo Soldado Tomate.
- Un patrón de dos o tres acciones.
- Una intención visible.
- Ataque y daño.

Para el MVP de contenido:
- Agregar Babosa de Queso.
- Agregar Duende de Pimienta si no excede el alcance.
- Incorporar Rey Albóndiga con una fase base y una transición simple.

## 11. Criterios de aceptación

Un enemigo está listo cuando:
- Su silueta se reconoce.
- Se entiende qué está intentando hacer.
- Su patrón puede explicarse.
- Obliga al jugador a tomar al menos una decisión diferente.
- No depende de azar oculto para parecer difícil.
