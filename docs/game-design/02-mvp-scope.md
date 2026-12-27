# DENTOPIA — Alcance del MVP

**Versión:** 0.2  
**Estado:** propuesta de alcance para preproducción  
**Objetivo:** validar el combate con rodillos y producir un recorrido corto completo

---

## 1. Objetivo del MVP

El MVP debe demostrar que DENTOPIA funciona como juego, no como una colección de conceptos. La prioridad es construir una experiencia corta donde el jugador entienda los rodillos, tome decisiones, venza enemigos y tenga una razón para continuar.

El alcance se divide en dos entregas:

- **Prototipo de combate:** comprueba la mecánica principal con contenido mínimo.
- **MVP de contenido:** convierte esa mecánica en un recorrido pequeño, con distintas criaturas, enemigos y recompensas.

No se debe desarrollar la segunda etapa hasta que el prototipo responda satisfactoriamente las preguntas centrales del combate.

## 2. Etapa A — Prototipo de combate

### Contenido
| Elemento | Cantidad | Propósito |
|---|---:|---|
| Criatura jugable | 1 — Spaghetti | Probar el control del jugador |
| Enemigo | 1 — Soldado Tomate | Probar el turno enemigo |
| Rodillos | 3 | Núcleo de la mecánica |
| Símbolos | 5 | Ataque, defensa, fuego, curación y especial |
| Arena | 1 pantalla | Contextualizar el combate |
| Habilidad de repetir | Experimental | Evaluar control adicional, no obligatoria |
| Resultado | Victoria/derrota | Cerrar un combate y poder reiniciarlo |

### Funciones obligatorias
- Iniciar un combate.
- Mostrar vida y estado de ambas criaturas.
- Mostrar la intención del enemigo antes de actuar.
- Girar tres rodillos independientes.
- Detener cada rodillo por separado.
- Mostrar con claridad el símbolo seleccionado.
- Resolver efectos individuales.
- Detectar una combinación triple.
- Ejecutar la acción enemiga.
- Terminar en victoria o derrota.
- Reiniciar rápidamente.

### Funciones experimentales
- Temporizador general de la fase de rodillos.
- Una repetición limitada.
- Ventana de timing con precisión variable.
- Mostrar una pequeña porción de la secuencia de símbolos antes de detenerse.

Estas opciones deben probarse de a una. No se deben sumar todas antes de saber si la acción básica de detener funciona. La especificación inicial utiliza una ventana compartida de cuatro segundos y detención automática de los rodillos restantes al agotarse; ambos parámetros son configurables y deben validarse.

### Criterio de salida
Una persona puede completar varios turnos y describir decisiones reales que tomó. Si la mejor estrategia siempre es pulsar los botones al azar o esperar un resultado perfecto, el sistema todavía necesita trabajo.

## 3. Etapa B — MVP jugable

### Contenido propuesto
| Elemento | Cantidad propuesta |
|---|---:|
| Criaturas jugables | 3 |
| Enemigos normales | 3 |
| Jefes | 1 |
| Símbolos universales | 5 |
| Rodillos por criatura | 3 |
| Escenarios de combate | 1 principal |
| Mejoras seleccionables | 6 iniciales |
| Recorridos | 1 |
| Encuentros por recorrido | 3 como objetivo inicial |
| Tutorial | 1 |
| Idioma inicial | Español |

### Criaturas
- Spaghetti: equilibrio y cadenas de ataque.
- Ravioli: defensa y recuperación.
- Fusilli: velocidad y críticos.

### Enemigos
- Soldado Tomate: enseña los fundamentos.
- Babosa de Queso: introduce defensa y desgaste.
- Duende de Pimienta: introduce presión y estados.

### Jefe
- Rey Albóndiga: jefe del Campeonato del Caldero y cierre del primer recorrido, con una fase base y una posible fase de enfurecimiento. No es el jefe final definitivo de toda la aventura.

La inclusión exacta de todos los enemigos dentro de tres encuentros debe resolverse al diseñar el orden del recorrido. No es obligatorio mostrar todos en la misma partida si el contenido resulta demasiado corto.

## 4. Funciones incluidas

### Juego
- Menú inicial sencillo.
- Selección de criatura.
- Recorrido individual.
- Combate manual por turnos.
- Tres rodillos individuales.
- Cinco símbolos básicos.
- Combos triples.
- Intenciones enemigas visibles.
- Vida y estados básicos.
- Recompensas entre encuentros.
- Mejoras de partida.
- Pantallas de victoria y derrota.
- Tutorial contextual.

### Presentación
- Dirección 3D estilizada.
- Modelos GLB para criaturas y enemigos.
- Arena 3D con cámara fija de combate.
- Interfaz minimalista integrada con la escena.
- Animaciones breves o movimientos programados.
- Efectos visuales reutilizables de ataque, defensa, curación y combo.
- Música y efectos básicos, aunque inicialmente pueden ser temporales.

### Persistencia
Para el primer MVP se puede guardar el progreso local mínimo (por ejemplo, configuración o récord personal) si no complica el desarrollo. No se requiere cuenta, nube ni sincronización.

## 5. Fuera del MVP

No implementar en la primera versión:
- Multijugador o PvP.
- Mundo abierto explorable.
- Navegación entre aldeas.
- Crianza, genética o fusión.
- Mercado o intercambio.
- Decenas de especies.
- Equipo simultáneo de tres criaturas.
- Sinergias entre los rodillos de varias criaturas.
- Inventario amplio de equipamiento.
- Árboles de habilidades complejos.
- Campaña extensa con muchas regiones.
- Spaghetti Monster gigante y cualquier combate relacionado con otras dimensiones; es el jefe final definitivo de largo plazo, no contenido del MVP.
- Cuentas, backend o sincronización entre dispositivos.
- Muerte permanente como regla obligatoria.
- Generación procedural de criaturas.
- Eventos diarios o juego como servicio.

La muerte permanente y el Archivo de Leyendas forman parte del prototipo anterior y no pasan automáticamente al nuevo diseño.

## 6. Criterios de aceptación

### Combate
- El jugador comprende cuándo empieza y termina su turno.
- Los tres rodillos pueden detenerse de forma independiente.
- El resultado coincide con lo que la interfaz muestra.
- Cada símbolo produce un efecto fácil de entender.
- Las combinaciones se detectan correctamente.
- Los resultados mixtos no son turnos inútiles.
- El enemigo ejecuta una intención legible.
- Victoria y derrota se resuelven sin errores.

### Diferenciación
- Spaghetti, Ravioli y Fusilli tienen identidades reconocibles.
- Su distribución de símbolos cambia la manera de jugar.
- Cada habilidad especial tiene una explicación visual y textual.

### Experiencia
- El tutorial explica el sistema sin un texto excesivo.
- El jugador puede reiniciar una partida rápidamente.
- Las decisiones y los resultados son legibles.
- No hay bloqueos que impidan completar un encuentro.

### Producción
- Los modelos 3D están organizados y tienen nombres consistentes.
- Los GLB aprobados cargan en Three.js y mantienen escala y orientación coherentes.
- La escena se puede compilar desde un entorno limpio.
- La interfaz se puede utilizar en el tamaño de pantalla objetivo.
- No depende de recursos pagos para ejecutar la versión de prueba.

## 7. Orden de implementación

1. Estado de combate y turnos sin arte final.
2. Tres rodillos funcionales.
3. Resultado de símbolos y combinaciones.
4. Enemigo con patrón.
5. Interfaz provisional.
6. Prueba de diversión y ajustes.
7. Segunda y tercera criatura.
8. Enemigos adicionales y jefe.
9. Recompensas y mejoras.
10. Integración de los modelos 3D aprobados, animación breve, audio y tutorial final.
11. Pruebas de compatibilidad y correcciones.

## 8. Regla de control del alcance

Toda nueva idea debe responder:
- ¿Hace más interesante el combate con rodillos?
- ¿Ayuda a diferenciar criaturas?
- ¿Es necesaria para completar el recorrido inicial?

Si las tres respuestas son no, se registra como idea futura y no entra en el MVP.
