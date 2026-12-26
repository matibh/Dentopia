# 25. Sistema de misiones y encargos

**Estado:** propuesta de diseño  
**Versión:** 0.1  
**Fecha:** 26 de diciembre de 2026

Este documento define una primera estructura para las misiones de Dentopia. La intención es dar propósito a los NPCs y a los asentamientos sin transformar el juego en un RPG de tareas repetitivas. El combate y el recorrido del Campeonato del Caldero siguen siendo el centro de la experiencia.

Los sistemas, recompensas y ejemplos de este documento son propuestas. No están aprobados como contenido definitivo ni forman parte del MVP.

## 1. Principios del sistema

1. **Cada misión debe tener un motivo.** El jugador debe entender por qué alguien necesita su ayuda y qué cambia al completarla.
2. **Objetivos claros y breves.** El jugador debería poder explicar qué tiene que hacer después de leer una frase.
3. **El combate sigue siendo el núcleo.** Muchas misiones pueden terminar en un combate, pero no todas deben hacerlo.
4. **Pocas tareas activas.** Priorizar una misión opcional a la vez antes de crear listas largas.
5. **Sin obligaciones artificiales.** No depender de temporizadores, rachas diarias ni castigos por dejar de jugar.
6. **Recompensas útiles.** Cada premio debe desbloquear algo, mejorar una decisión o revelar algo interesante.
7. **No crear sistemas antes de necesitarlos.** No hacen falta inventario, materiales, tiendas o mapa interactivo para validar el primer combate.

## 2. Capas de misiones

### 2.1. Objetivos principales

Son los pasos que permiten avanzar por la aventura. No necesitan un sistema de aceptación: el juego presenta el siguiente objetivo de forma natural.

Ejemplos:
- Participar en el Campeonato del Caldero.
- Derrotar al rival asignado.
- Superar la siguiente prueba del torneo.
- Enfrentarse al Rey Albóndiga.

El recorrido del MVP ya funciona como una secuencia de objetivos principales. No debe duplicarse con un tablón de misiones o una lista de tareas.

### 2.2. Encargos locales

Son peticiones opcionales de los NPCs de cada asentamiento. Dan motivos para explorar, conocer personajes y volver a lugares anteriores.

Ejemplos:
- Recuperar una herramienta perdida.
- Entregar un paquete entre dos habitantes.
- Conseguir un material concreto.
- Ayudar a preparar un camino.
- Probar una herramienta en un combate.
- Investigar un lugar cercano.

Los encargos deben ser cortos y estar conectados con la vida del asentamiento.

### 2.3. Desafíos de combate

Son pruebas opcionales que modifican la forma de jugar un encuentro.

Ejemplos:
- Ganar usando al menos una vez el símbolo de escudo.
- Conseguir un triple durante el combate.
- Derrotar al rival sin perder toda la vida.
- Superar a un enemigo que anuncia sus ataques con más presión.

No todos los desafíos deben imponer restricciones. Algunos pueden premiar una acción concreta sin castigar otros estilos de juego.

### 2.4. Exploración y descubrimiento

Se incorporan cuando las regiones sean recorribles.

Ejemplos:
- Encontrar un punto de interés.
- Descubrir una entrada a una cueva.
- Registrar un camino alternativo.
- Visitar un asentamiento nuevo.

No implementar misiones de exploración antes de que exista algo interesante que descubrir.

## 3. Flujo de una misión

El ciclo básico propuesto es:

1. **Descubrir:** el NPC, un lugar o la historia presenta una necesidad.
2. **Revisar:** el jugador ve el objetivo y la recompensa antes de aceptar.
3. **Aceptar:** la misión pasa a estar activa.
4. **Progresar:** los combates, interacciones o descubrimientos actualizan el objetivo.
5. **Completar:** el juego confirma que se cumplió la condición.
6. **Recompensar:** el premio se entrega automáticamente o al regresar con el NPC, según el contexto.

No todas las misiones necesitan que el jugador vuelva al NPC. Si el objetivo se resuelve frente a él o en una actividad inmediata, entregar el premio en el momento evita viajes innecesarios.

## 4. Objetivos permitidos

Para mantener la variedad sin desarrollar un sistema demasiado complejo, los objetivos iniciales pueden limitarse a:

| Tipo | Condición | Ejemplo |
|---|---|---|
| Derrotar | Vencer a un enemigo o grupo definido | Derrotar al rival que bloquea el camino |
| Acción de combate | Realizar una acción durante un combate | Activar un triple de espada |
| Recolección | Obtener una cantidad concreta de un recurso existente | Conseguir 3 hierbas de niebla |
| Entrega | Llevar un objeto de un NPC a otro | Entregar una caja de herramientas |
| Interacción | Hablar o interactuar con un personaje o lugar | Consultar al cartógrafo |
| Descubrimiento | Encontrar un punto señalado | Descubrir la Cámara del Eco |

No crear objetivos de recolección hasta que los recursos existan dentro del juego. No pedir cantidades grandes de objetos comunes solo para alargar una misión.

## 5. Cantidad y seguimiento

**Propuesta para la primera implementación futura:**

- Un objetivo principal visible, administrado por el flujo de la aventura.
- Una sola misión opcional activa al comienzo.
- Posibilidad de aceptar más encargos cuando el diseño y la interfaz demuestren que hacen falta.
- No mostrar un panel permanente de misiones durante el combate.
- Mostrar el progreso fuera de combate con una línea breve, por ejemplo: Encontrar la herramienta perdida · 1/2.
- Un registro sencillo puede guardar misiones disponibles, activas y completadas.

La interfaz de combate debe conservar el HUD minimalista. El seguimiento de misiones pertenece a las pantallas de exploración, diálogo o pausa, no al espacio ocupado por los rodillos.

## 6. Duración, abandono y repetición

- Un encargo común debería resolverse en pocos minutos o en una pequeña secuencia de encuentros.
- Una misión puede tener hasta tres pasos cortos; más etapas deberían reservarse para una misión principal importante.
- El jugador puede abandonar un encargo opcional y retomarlo después.
- Las misiones opcionales no deberían caducar.
- Fallar un combate no debería borrar el progreso de exploración o recolección.
- Un desafío de combate puede volver a intentarse.
- Las misiones únicas de historia solo se completan una vez.

No utilizar encargos diarios como requisito de progreso. La posibilidad de volver a jugar debe surgir de la variedad de criaturas, combates y decisiones, no de una obligación de conectarse cada día.

## 7. Recompensas

Las recompensas posibles se dividen en cuatro grupos:

### A. Progreso y acceso
- Abrir un camino.
- Desbloquear un lugar.
- Habilitar el servicio de un NPC.
- Permitir participar en un desafío o combate especial.

### B. Recursos y objetos
- Materiales necesarios para una mejora.
- Un objeto de uso limitado, si existe un sistema de consumibles.
- Una pieza o herramienta que habilite una opción concreta.

### C. Mejoras de combate
- Una mejora de rodillo o símbolo.
- Una opción de personalización de una criatura.
- Una habilidad o variante que haya sido probada y balanceada.

### D. Recompensas narrativas
- Conocer una historia del asentamiento.
- Desbloquear una conversación.
- Obtener una entrada de colección o registro.
- Cambiar la reacción de un personaje.

Una misión debería tener **un premio principal**. Se pueden sumar recompensas menores, pero no llenar todas las misiones de monedas, objetos y puntos simultáneamente.

La moneda, los materiales permanentes, el inventario y las mejoras entre aventuras siguen pendientes. No deben darse por implementados por aparecer como ejemplos aquí. Ver [Progresión y recompensas](09-progression-and-rewards.md).

## 8. Cómo aprovechar el elenco de NPCs

Los siguientes encargos son ejemplos para orientar el diseño, no misiones aprobadas:

| NPC provisional | Encargo posible | Qué aporta |
|---|---|---|
| Tilo, comerciante | Entregar un paquete a otro habitante del mercado | Presenta relaciones y comercio |
| Nona Miga, posadera | Averiguar qué viajero dejó un objeto olvidado | Permite conocer historias de visitantes |
| Bruno Trigal, molinero | Recuperar una pieza del molino en un camino cercano | Presenta el entorno y un pequeño obstáculo |
| Lía Trenza, artesana | Probar una herramienta nueva durante un combate | Conecta misiones con el sistema central |
| Salino, cartógrafo | Encontrar un punto de referencia para completar un mapa | Motiva la exploración |
| Brasa, guardiana | Superar una prueba para obtener permiso de paso | Convierte una barrera narrativa en un desafío |
| Vera, herbolaria | Recolectar un ingrediente de una zona concreta | Introduce recursos del entorno |

No es necesario que todos los NPCs tengan misiones desde el primer momento. Un personaje también puede aportar historia, comercio o ambientación sin entregar tareas.

## 9. Ejemplo de misión completa

### La herramienta desaparecida

**NPC:** Lía Trenza (nombre provisional).  
**Lugar:** Taller de las Formas, en Trenzal.  
**Tipo:** encargo local.  
**Objetivo:** recuperar una herramienta que no llegó al taller.

**Inicio:** Lía explica que una caja de herramientas se perdió durante el último traslado. Señala el tramo del camino donde se vio por última vez.

**Desarrollo:**
1. Aceptar el encargo.
2. Llegar al punto indicado.
3. Resolver un obstáculo sencillo o un combate breve.
4. Recuperar la herramienta.
5. Volver al taller.

**Recompensa posible:** Lía habilita un servicio de mejora o entrega una pieza útil para una mejora futura.

**Por qué funciona:** presenta un lugar, aprovecha un NPC existente, incluye una actividad jugable y deja un cambio visible en el asentamiento. No requiere una cinemática ni una cadena larga.

## 10. Qué queda fuera del MVP

El MVP se concentra en el prototipo de combate y el recorrido breve del Campeonato del Caldero. Por lo tanto, quedan fuera:

- Sistema general de misiones y registro.
- Encargos opcionales de NPCs.
- Recolección de materiales.
- Entregas entre asentamientos.
- Tablones de encargos.
- Misiones diarias o temporizadas.
- Reputación por región.
- Cadenas extensas de misiones.
- Inventario y economía persistente necesarios para sostener esos encargos.

El presentador de la Arena puede comunicar el objetivo principal del campeonato con textos breves. Eso no requiere implementar un sistema de misiones completo.

## 11. Datos mínimos de una misión

Cuando llegue el momento de implementarlo, una misión puede definirse con estos campos:

| Campo | Propósito |
|---|---|
| ID | Identificador único y estable |
| Título | Nombre visible |
| NPC / origen | Quién la ofrece o dónde aparece |
| Región | Lugar asociado |
| Tipo | Principal, encargo, desafío o exploración |
| Resumen | Explicación corta |
| Requisitos | Condiciones para que esté disponible |
| Objetivos | Una a tres condiciones concretas |
| Recompensa | Premio principal y extras opcionales |
| Estado | Disponible, activa o completada |

El formato exacto y la persistencia se definirán en el diseño técnico cuando el sistema esté cerca de implementarse.

## 12. Criterios de calidad

Una misión está lista para entrar al juego cuando:

- El motivo para realizarla se entiende.
- El objetivo puede expresarse en una frase.
- El jugador sabe dónde continuar o cómo encontrar la respuesta.
- La recompensa se anuncia antes de aceptar.
- La actividad aporta algo al combate, al mundo o a un personaje.
- No exige repetición innecesaria.
- No agrega sistemas que solo se usan en esa misión.
- Puede completarse sin una cantidad desproporcionada de diálogo o arte nuevo.

## 13. Decisiones pendientes

- Definir si una misión opcional activa a la vez será suficiente.
- Decidir si ciertos encargos requieren volver al NPC o entregan la recompensa automáticamente.
- Confirmar qué recursos e inventario existirán.
- Definir si habrá recompensas permanentes entre partidas.
- Diseñar la pantalla o registro de misiones cuando exista exploración.
- Elegir cuáles NPCs tendrán encargos y cuáles solo funciones narrativas.
- Determinar si algunas misiones podrán resolverse de varias maneras.

## 14. Relación con otros documentos

- [Progresión y recompensas](09-progression-and-rewards.md)
- [Estructura del primer recorrido](19-first-route-structure.md)
- [Personajes secundarios y NPCs](24-npc-cast-and-roles.md)
- [Asentamientos y lugares memorables](23-settlements-and-landmarks.md)
- [UX e interfaz](11-ux-and-screens.md)
- [Exploración y estructura del mundo](26-exploration-and-world-traversal.md)
- [Registro de decisiones](08-decisions-log.md)
