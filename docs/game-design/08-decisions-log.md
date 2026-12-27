# DENTOPIA — Registro de decisiones

**Versión:** 2.8  
**Última actualización:** 2026-12-27

Este documento separa las decisiones confirmadas de las propuestas que todavía deben probarse. Si una decisión cambia, actualizar también los documentos relacionados.

## 1. Estados

- **DECIDIDO:** dirección expresamente elegida.
- **PROPUESTA:** recomendación que puede cambiar.
- **PENDIENTE:** todavía no hay decisión.
- **VALIDAR:** requiere prototipo o prueba.
- **LEGACY 2D:** implementación o propuesta conservada por compatibilidad; no guía la nueva producción 3D.

## 2. Decisiones confirmadas

| ID | Tema | Estado | Decisión |
|---|---|---|---|
| D-001 | Nombre | DECIDIDO | DENTOPIA. |
| D-002 | Arte | DECIDIDO | 3D estilizado, colorido y de aspecto artesanal. Los modelos se aprueban individualmente; no se usará pixel art como dirección activa. |
| D-003 | Combate | DECIDIDO | El jugador interviene activamente; el autobattle no será el núcleo del nuevo diseño. |
| D-004 | Mecánica distintiva | DECIDIDO | Cada criatura tiene sus propios rodillos y el jugador puede manipularlos para buscar combos. |
| D-005 | Desarrollo | DECIDIDO como restricción | Alcance viable para una persona; priorizar herramientas y recursos gratuitos. |
| D-006 | Inicio | DECIDIDO | Planificación de desarrollo orientada a 2027. |
| D-007 | Jefe final definitivo | DECIDIDO como concepto | Spaghetti Monster gigante, procedente del espacio y de otra dimensión. Es distinto del Spaghetti jugable y queda fuera del MVP. Los detalles narrativos siguen pendientes. |
| D-008 | Interfaz de combate | DECIDIDO como dirección | HUD minimalista: vida, intención enemiga y tres rodillos. Evitar paneles laterales, leyendas, estadísticas y explicaciones permanentes. |
| D-009 | Producción 3D | DECIDIDO | Crear los modelos principales uno por uno en DENTOPIA 3D Model Studio, generar varias variantes, conservar el historial e iterar antes de aprobar. |
| D-010 | Tecnología web | DECIDIDO para el prototipo | React + TypeScript + Vite + Three.js, GitHub Pages para publicación estática y GLB como formato principal de intercambio de modelos. |
| D-011 | 3D Model Studio | IMPLEMENTADO — MVP 0.1 | Aplicación local-first en `public/model-studio/`, con tres variantes de Spaghetti, parámetros editables, historial, comparación, aprobación manual y exportación GLB/JSON/PNG. No requiere API key ni backend. Los datos permanecen en el navegador y deben respaldarse como JSON. |

## 3. Propuestas de diseño

| ID | Tema | Estado | Propuesta |
|---|---|---|---|
| P-001 | Formato de combate | PROPUESTA | Un jugador contra un enemigo, por turnos. |
| P-002 | Rodillos | PROPUESTA | Tres rodillos independientes por criatura. |
| P-003 | Primer personaje | PROPUESTA | Spaghetti. |
| P-004 | Roster de MVP | PROPUESTA | Spaghetti, Ravioli y Fusilli. |
| P-005 | Enemigos | PROPUESTA | Soldado Tomate, Babosa de Queso y Duende de Pimienta. |
| P-006 | Jefe del primer recorrido | PROPUESTA | Rey Albóndiga cierra el Campeonato del Caldero inicial; no es el jefe final definitivo de toda la aventura. |
| P-007 | Símbolos | PROPUESTA | Espada, escudo, fuego, corazón y estrella. |
| P-008 | Combos | PROPUESTA | Efectos base individuales más bonus por tres símbolos iguales. |
| P-009 | Repetir | PROPUESTA | Repetición limitada de un rodillo, posiblemente con recurso. |
| P-010 | Guardar símbolo | FUERA DEL PRIMER PROTOTIPO | Considerarlo para más adelante. |
| P-011 | Recorrido | PROPUESTA | Tres encuentros como primer objetivo de contenido. |
| P-012 | Progresión | PROPUESTA | Elegir mejoras sencillas entre combates. |
| P-013 | Lore inicial | PROPUESTA | Campeonato del Caldero y Rey Albóndiga. |
| P-014 | Control de rodillos | PROPUESTA PARA PROTOTIPO | El timing determina el símbolo; herramientas limitadas se reservan para una iteración posterior. |
| P-015 | Ventana de giro | VALIDAR | Empezar probando una ventana compartida de 4 segundos con detención automática al agotarse. |
| P-016 | Detención integrada | VALIDAR | Cada ventana de rodillo funciona como su propio control, evitando una fila extra de botones DETENER. |
| P-017 | Temporizador visual | VALIDAR | Una barra fina compartida reemplaza el contador grande durante el giro. |
| P-018 | Diseño de especies | PROPUESTA | Distinguir especie, personaje y rol; diseñar cada criatura desde su silueta, material, personalidad y verbo de combate. Ver Biblia de especies y criaturas. |
| P-019 | Presupuesto de animación 3D | PROPUESTA | Aprobar un modelo neutral y una acción de ataque por personaje; Hurt queda opcional. Los demás movimientos se resuelven por código cuando sea suficiente. |
| P-020 | Origen mítico | PROPUESTA | Explorar El Primer Caldero como leyenda fundacional: agua, harina, calor y sal despiertan la vida en distintas regiones. No está aprobado como verdad histórica. |
| P-021 | Organización social | PROPUESTA | Favorecer comunidades mixtas y oficios compartidos; especie, profesión y alineamiento no son equivalentes. |
| P-022 | Geografía general | PROPUESTA | Organizar las regiones alrededor de un Valle del Caldero central con Ciudad del Caldero y cinco zonas exteriores. Ver Regiones y geografía del mundo. |
| P-023 | Rutas regionales | PROPUESTA | Conectar las regiones mediante caminos de comercio y pasos naturales; nombres y trazados siguen pendientes. |
| P-024 | Asentamientos | PROPUESTA | Dar a cada región un asentamiento principal, lugares secundarios y puntos de interés con funciones propias. Ver Atlas de asentamientos. |
| P-025 | Arena del campeonato | PROPUESTA | Usar la Arena del Gran Caldero como escenario reutilizable del primer recorrido en la Ciudad del Caldero. |
| P-026 | Elenco de NPCs | PROPUESTA | Mantener un elenco inicial acotado de 6 a 8 NPCs recurrentes para la primera expansión; no más de dos NPCs interactivos en la primera ruta del MVP. El presentador de la Arena es suficiente para introducir el torneo. Ver Personajes secundarios y NPCs. |
| P-027 | Misiones y encargos | PROPUESTA | Separar el objetivo principal de la aventura de los encargos opcionales. Para la primera implementación futura, probar una misión opcional activa a la vez; no incluir misiones, inventario ni economía persistente en el MVP. Ver Sistema de misiones y encargos. |
| P-028 | Exploración del mundo | PROPUESTA | Organizar Dentopia con Ciudad del Caldero como centro y regiones conectadas por rutas; reinterpretar las zonas compactas como áreas 3D conectadas, sin construir un mundo abierto continuo. Probar una única región exterior y mantener la exploración fuera del MVP. Ver Exploración y estructura del mundo. |
| P-029 | Primera región explorable | PROPUESTA | Probar primero una excursión compacta desde Ciudad del Caldero hacia las Tierras de Trigo: Camino de los Molinos, Campos del Viento, Molino Alto y Granero del Viento. Usar a Bruno Trigal, una misión breve, un encuentro visible y un atajo como cambio del mundo. Esta expansión queda después de validar el combate del MVP. Ver [Primera región explorable: Tierras de Trigo](27-first-playable-region-wheatlands.md). |
| P-030 | Planos de la primera región | PROPUESTA | Usar cuatro pantallas de cámara fija con una grilla lógica provisional de 24×14 para bloquear Camino de los Molinos, Campos del Viento, Molino Alto y Granero del Viento. Registrar coordenadas, colisiones y transiciones; no fijar aún resolución, tamaño de tile ni cámara global. Ver [Planos de pantalla — Tierras de Trigo](28-wheatlands-screen-layouts.md). |
| P-031 | Tileset de Tierras de Trigo | PROPUESTA | Producir un kit modular de suelo, caminos, cultivos, cercos, vegetación, props, edificios y objetos interactivos, con colisiones y estados visuales separados. Reutilizar piezas y prefabs; mantener pendientes resolución, tamaño de tile y formato de exportación. Ver [Tileset modular — Tierras de Trigo](29-wheatlands-modular-tileset.md). |
| P-032 | Guía visual de Tierras de Trigo | PROPUESTA | Usar una paleta regional HEX, perspectiva superior 3/4, luz desde arriba a la izquierda y escala relativa consistente. Validar los colores dentro de una escena antes de declararlos definitivos. Ver [Guía visual — Tierras de Trigo](30-wheatlands-visual-style-guide.md). |
| P-033 | DENTOPIA Asset Studio 2D | LEGACY 2D | Diseñar una herramienta web estática y local-first para crear, importar, corregir, catalogar, aprobar y exportar todos los assets. Presupuesto objetivo USD 0; generación externa mediante prompts/importación inicialmente, sin depender de APIs pagas ni guardar claves en frontend público. Ver [DENTOPIA Asset Studio — Visión y MVP](31-dentopia-asset-studio.md). |
| P-034 | Implementación Asset Studio MVP 0.1 | LEGACY 2D — CONSERVADO | Alojar el Studio en `public/asset-studio/` dentro del repositorio DENTOPIA para que el workflow de GitHub Pages lo sirva en `/Dentopia/asset-studio/`. Usar HTML/CSS/JS local, IndexedDB, editor Canvas, biblioteca, prompts, paletas, sprite lab, blockout 24×14, checklist, backup y ZIP. La generación por IA es opcional; el flujo manual de prompts e importación siempre queda disponible. Ver [Implementación MVP 0.1](32-asset-studio-implementation-mvp-0.1.md). |
| P-035 | Generación de imágenes sin clave 2D | LEGACY 2D — EXPERIMENTAL | Integrar Pollinations Free API Classic de forma experimental y bajo acción explícita; una imagen por 45 segundos/IP, salida máxima dentro de 768×768, modelo Sana y marca de agua incrustada. Guardar toda salida como Concept, nunca aprobarla automáticamente y exigir revisión de licencia antes de uso comercial. Mantener Prompt Builder e importación manual si el endpoint falla. Ver [Generación experimental con Pollinations](33-free-image-generation-pollinations-classic.md). |
| P-036 | Pixel Art Processor | LEGACY 2D — CONSERVADO | Agregar al Pixel Editor una conversión local que reduzca dimensiones con vecino más cercano y cuantice los colores al valor más cercano de una paleta DENTOPIA, conservando transparencia y permitiendo deshacer/restaurar dimensiones. La conversión es un punto de partida, no aprobación de arte final. |
| P-037 | Character Workshop 2D | LEGACY 2D — CONSERVADO | Crear fichas maestras separadas de los PNG, con identidad, silueta, proporciones, materiales, rasgos innegociables, paleta, referencia principal, checklist y cuatro poses base mínimas. Vincular los briefs de poses al personaje y exigir que la referencia maestra esté aprobada antes de aprobar la identidad. Exportar JSON, hoja visual y Character Pack ZIP. Ver [Character Workshop](34-character-workshop-production.md). |
| P-038 | Ficha maestra de Spaghetti 2D | LEGACY 2D — REFERENCIA | Registrar en una ficha única los acuerdos generales, propuestas visuales heredadas, restricciones de consistencia y decisiones pendientes de Spaghetti. No aprobar una silueta ni convertir propuestas en canon sin revisión explícita. Ver [Spaghetti — Ficha maestra de identidad](35-spaghetti-character-master.md). |
| P-039 | Silueta de Spaghetti 2D | LEGACY 2D — REFERENCIA | Comparar tres propuestas: nudo vertical, haz suelto y espiral enrollada. Recomendar probar primero el nudo vertical por legibilidad y facilidad de producción, sin aprobarlo hasta revisar una prueba monocromática. Ver [Estudio de silueta de Spaghetti](36-spaghetti-silhouette-study.md). |
| P-040 | Anatomía y proporciones de Spaghetti 2D | LEGACY 2D — REFERENCIA | Usar una masa principal de hebras, cara integrada, extremidades cortas derivadas del cuerpo y proporciones relativas para la prueba monocromática. Mantener sin definir el número de hebras, anatomía facial, material y tamaño en píxeles. Ver [Anatomía y proporciones](37-spaghetti-anatomy-proportions.md). |
| P-041 | Rostro y expresiones de Spaghetti 2D | LEGACY 2D — REFERENCIA | Comparar rostro simple y expresivo, ojos pequeños y rostro integrado entre hebras. Recomendar probar dos ojos ovalados y una boca pequeña; limitar la producción a neutral y ataque, dejando daño y victoria como opcionales. Ver [Rostro y expresiones](38-spaghetti-face-and-expressions.md). |

## 4. Decisiones técnicas pendientes

| ID | Tema | Estado | Observación |
|---|---|---|---|
| T-001 | Motor | DECIDIDO para el prototipo web | Three.js, dentro de React + TypeScript + Vite. Revalidar solo si una limitación concreta aparece durante la implementación. |
| T-002 | Plataforma | DECIDIDO para el prototipo | Web, alojado en GitHub Pages; escritorio como objetivo inicial de pruebas y adaptación táctil a validar. |
| T-003 | Viewport y cámara | PENDIENTE DE VALIDAR EN 3D | Definir dimensiones, relación de aspecto, proyección, escala y distancia según las escenas de combate y exploración. |
| T-004 | Persistencia | PENDIENTE | El prototipo puede no necesitar guardado; el MVP puede usar almacenamiento local mínimo. |
| T-005 | Audio | PENDIENTE | Definir herramientas, formatos y licencias de recursos. |

## 5. Sistemas que requieren validación

| ID | Tema | Estado | Pregunta |
|---|---|---|---|
| V-001 | Timing | VALIDAR | ¿La detención se basa en precisión visual, estrategia o una combinación? |
| V-002 | Temporizador | VALIDAR | ¿Cuatro segundos ofrecen suficiente tiempo para elegir? |
| V-003 | Repetición | VALIDAR | ¿La repetición agrega decisiones o elimina demasiado el riesgo? |
| V-004 | Probabilidades | VALIDAR | ¿Qué distribución produce resultados interesantes sin combos demasiado frecuentes? |
| V-005 | Símbolos mixtos | VALIDAR | ¿Cada símbolo debe ejecutar su efecto de forma independiente? |
| V-006 | Habilidades | VALIDAR | ¿Una pasiva por criatura alcanza para diferenciarlas? |
| V-007 | Duración | VALIDAR | ¿Cuánto debería durar un turno y un combate normal? |
| V-008 | Dificultad | VALIDAR | ¿Los patrones de enemigos son claros sin ser triviales? |
| V-009 | HUD | VALIDAR | ¿La interfaz mínima comunica todo lo necesario sin agregar paneles? |

## 6. Preguntas abiertas prioritarias

1. ¿El jugador puede anticipar qué símbolos vienen o solo reconoce el que atraviesa la marca?
2. ¿Cuatro segundos ofrecen suficiente tiempo para elegir?
3. ¿La detención integrada se entiende sin botones con texto?
4. ¿La carga especial se lee con tres marcas pequeñas?
5. ¿Qué recompensa genera una decisión interesante después de cada combate?
6. ¿El Campeonato del Caldero será lineal o tendrá bifurcaciones?
7. ¿Qué motor y plataforma simplifican más la producción en solitario?
8. ¿Qué proporciones, materiales, iluminación y cámara producen una escena 3D legible?
9. ¿Cómo se anticipará al Spaghetti Monster sin revelar demasiado pronto su presencia?
10. ¿El origen de la vida será un mito común, un proceso natural o una receta perdida?
11. ¿Qué comunidades, oficios y organizaciones aparecerán en el primer arco?
12. ¿Se aprueba el Valle del Caldero como región central?
13. ¿La distribución cardinal de las regiones resulta clara y memorable?
14. ¿Qué asentamientos y nombres provisionales se conservan?
15. ¿La Ciudad del Caldero es neutral, capital o sede de una autoridad regional?
16. ¿Una misión opcional activa a la vez alcanza para la primera versión del sistema?
17. ¿Qué cámara y estructura de áreas 3D ofrecen una exploración cómoda sin ampliar demasiado el alcance?
18. ¿Las Tierras de Trigo son la mejor primera región exterior para validar la exploración?
19. ¿Qué medidas físicas y módulos 3D permiten probar el blockout de Tierras de Trigo con un recorrido claro?
20. ¿El kit modular mantiene variedad visual suficiente sin producir demasiadas piezas?
21. ¿La paleta regional comunica bien las Tierras de Trigo y mantiene contraste suficiente a tamaño real?
22. ¿El flujo local-first del 3D Model Studio cubre el ciclo de producción y la conservación de variantes sin backend ni API paga?

## 7. Cambios respecto al prototipo previo

El prototipo anterior estaba basado en reclutamiento, equipos de tres, arena 3D procedural y autobattle.

La nueva dirección:
- Abandona el autobattle como mecánica central.
- Propone combate manual por turnos.
- Pone los tres rodillos de cada criatura en el centro.
- Prioriza modelos 3D estilizados.
- Reduce el primer objetivo a una criatura y un enemigo.
- No asume muerte permanente ni multijugador.
- Separa al Spaghetti jugable del Spaghetti Monster gigante de otra dimensión.

El resumen del prototipo anterior se conserva en [docs/history/prototype-0.2.md](../history/prototype-0.2.md).

## 8. Historial

### 2026-12-24 — Revisión de diseño 0.2
- Se amplían visión, alcance, loop y combate.
- Se formaliza que detener un rodillo debe afectar el símbolo real.
- Se documentan variantes para probar timing, presión y gestión de recursos.
- Se agregan documentos de progresión, enemigos, interfaz, producción, arquitectura y pruebas.

### 2026-12-25 — Especificación y dirección de interfaz
- Se define la primera especificación implementable de combate.
- Se registra el Rey Albóndiga como jefe del primer recorrido, no como jefe final definitivo.
- Se incorpora el Spaghetti Monster gigante extradimensional como concepto de jefe final futuro.
- Se simplifica la pantalla de combate y se eliminan paneles y ayudas permanentes.
- Se establece como dirección que cada rodillo sea también su propio control de detención, pendiente de validación.
- Se crea la Biblia de especies y criaturas como guía de identidad para el elenco.
- Se refuerza un presupuesto de dos imágenes base por criatura y una tercera pose de daño opcional.
- Se documentan tres posibles explicaciones del origen de la vida y se recomienda explorar el mito del Primer Caldero sin declararlo canon.
- Se propone que las comunidades de Dentopia sean mixtas y que la profesión no dependa de la especie.
- Se crea un mapa geográfico conceptual con un valle central y cinco regiones exteriores conectadas por rutas provisionales.
- Se propone un atlas de pueblos, talleres, fortalezas y puntos de interés; la Arena del Gran Caldero queda como escenario reutilizable del primer recorrido.
- Se diseña un primer elenco de NPCs con funciones de comercio, oficio, exploración, guardia, conocimiento y presentación del campeonato; se limita su presencia en el MVP para no ampliar el alcance.

### 2026-12-26 — Misiones y exploración
- Se define una separación entre objetivos principales del recorrido y encargos locales opcionales.
- Se proponen misiones breves de combate, recolección, entrega, interacción y descubrimiento.
- Se propone comenzar con una sola misión opcional activa y sin misiones temporizadas.
- Se propone una estructura de mundo con Ciudad del Caldero como centro y regiones conectadas por rutas.
- La propuesta inicial de zonas 2D compactas queda como antecedente; debe reinterpretarse mediante áreas conectadas en 3D.
- Se define una primera excursión regional propuesta por las Tierras de Trigo, conectando Ciudad del Caldero, Camino de los Molinos, Campos del Viento, Molino Alto y Granero del Viento.
- Se propone a Bruno Trigal como NPC principal de la excursión y "La pieza del molino" como primer encargo regional de prueba.
- Se limita la prueba a una criatura regional ya existente, un secreto ambiental y un atajo como recompensa; no se amplía el MVP de combate.

### 2026-12-27 — Planos de pantalla regionales
- Se propone una grilla lógica temporal de 24×14 para el blockout de cada una de las cuatro pantallas de Tierras de Trigo.
- Se especifican las coordenadas aproximadas de salidas, NPC, encuentro, objeto de misión y secreto.
- Se define un atajo bidireccional entre Granero del Viento y Camino de los Molinos que se abre al completar el encargo.
- Se mantiene pendiente la resolución interna, el tamaño de tile y la decisión de cámara para el resto del mundo.

### 2026-12-27 — Tileset de Tierras de Trigo
- Se define un kit modular por familias: suelo, caminos, cultivos, cercos, vegetación, props, edificios e interacciones.
- Se separan las capas visuales y la colisión, y se definen variantes cerradas/abiertas para los portones.
- Se propone animar las aspas del molino con pocas orientaciones de imagen y cambios programados.
- Se mantiene pendiente el tamaño de tile en píxeles y el formato final de exportación.

### 2026-12-27 — Guía visual y Asset Studio
- Se propone una paleta regional HEX con familias separadas para cielo, pasto, trigo, tierra, madera, piedra, metal y harina.
- Se recomienda perspectiva superior 3/4 y luz principal desde arriba a la izquierda.
- Se diseña DENTOPIA Asset Studio como herramienta web local-first para todo el ciclo de assets.
- Se propone un MVP sin backend ni APIs pagas obligatorias, con briefs, prompts, editor de píxeles, biblioteca, revisión, tilesets y exportación ZIP.

### 2026-12-27 — Implementación Asset Studio MVP 0.1
- Se construye una aplicación web estática dentro de `public/asset-studio/`, servida por el workflow de GitHub Pages existente.
- Se implementan biblioteca, briefs/prompts, importación de imágenes, Pixel Editor, paletas, Sprite Lab, compositor de mapas, revisión y exportación.
- Se incorpora persistencia IndexedDB, backup/restauración JSON y caché offline mediante service worker.
- Se valida sintaxis del JavaScript principal y del service worker, y la estructura del ZIP generado.
- El workflow de GitHub Pages termina con build y deploy exitosos; el sitio base reporta éxito. Run: [GitHub Actions #52119906430](https://github.com/matibh/Dentopia/actions/runs/52119906430).


### 2026-12-27 — Generador gratuito experimental
- Se integra Pollinations Free API Classic como proveedor opcional sin clave.
- La salida se guarda como Concept con metadatos, semilla, prompt, proveedor y advertencias; no se aprueba automáticamente.
- Se informa el límite de una imagen cada 45 segundos por IP, el tamaño máximo documentado de 768×768 y la marca de agua incrustada.
- Se registra la contradicción entre el Quick Start que aún anuncia Classic y el comentario oficial que señala el hostname antiguo como retirado; el botón queda documentado como best effort sin disponibilidad garantizada.
- Se requiere revisar la licencia de modelo antes de uso comercial y se mantiene el flujo manual como alternativa.


### 2026-12-27 — Procesador Pixel Art
- Se agrega al Pixel Editor un procesador local de vecino más cercano y cuantización de paleta.
- Se actualiza el historial de deshacer/rehacer para restaurar dimensiones y contenido del lienzo.
- Se mantiene la conversión como ayuda inicial que requiere revisión y limpieza manual.


### 2026-12-27 — Character Workshop
- Se integra Character Workshop en el Studio y se publica en GitHub Pages.
- La migración IndexedDB v2 agrega `characters` sin recrear los stores existentes.
- Se valida creación de briefs de pose, importación vinculada, checklist de identidad, bloqueo de aprobación y exportaciones de Character Pack.
- Se mantiene el modelo local-first sin backend ni API paga obligatoria.


### 2026-12-27 — Identidad maestra de Spaghetti
- Se crea una ficha central para el personaje jugable de prueba.
- Se separan los acuerdos generales de las propuestas visuales heredadas de la biblia de criaturas.
- Se documenta expresamente la separación entre Spaghetti y Spaghetti Monster.
- Se mantienen pendientes la silueta definitiva, anatomía, cara, material, paleta, escala y resolución.
- Se prioriza una referencia neutral y una pose de ataque; el resto de las poses no bloquea el primer combate.
- La ficha permanece en Draft hasta que exista una referencia visual revisada y aprobada.


### 2026-12-27 — Estudio de silueta de Spaghetti
- Se comparan tres alternativas conceptuales: nudo vertical, haz suelto y espiral enrollada.
- Se recomienda probar primero el nudo vertical por su lectura a tamaño pequeño, diferenciación frente a Fusilli y facilidad de producción.
- Ninguna alternativa se aprueba como diseño definitivo. La selección queda pendiente de una prueba monocromática.


### 2026-12-27 — Propuesta anatómica de Spaghetti
- Se documenta una construcción proporcional relativa para la alternativa de nudo vertical.
- Se propone una masa corporal única de hebras, con cara integrada y extremidades cortas conectadas directamente al cuerpo.
- Se definen criterios para derivar la pose de ataque desde la pose neutral sin rediseñar la anatomía.
- Se mantiene pendiente la prueba monocromática; la propuesta no aprueba el diseño ni fija resolución de píxeles, materiales o paleta.


### 2026-12-27 — Rostro y expresiones de Spaghetti
- Se documentan tres tratamientos faciales con sus ventajas y riesgos.
- Se recomienda probar dos ojos ovalados y una boca pequeña, integrados en la masa corporal y sin nariz ni cabeza separada.
- Se limita el set inicial a neutral e instante de ataque; daño se resolverá primero mediante efectos programados.
- La forma definitiva de ojos, pupilas, boca, cejas y colores permanece pendiente de una comparación visual.


### 2026-12-27 — Estudio de paleta cromática de Spaghetti
- Se proponen tres direcciones cromáticas: pasta dorada cocida, pasta crema y pasta ámbar.
- Se recomienda probar primero la paleta dorada de seis colores, con valores HEX provisionales.
- Se establecen pruebas de contraste junto al Soldado Tomate, en escala de grises y a tamaño real de combate.
- Ningún color queda aprobado; la paleta debe validarse sobre el sprite y el escenario antes de vincularla en Character Workshop.


### 2026-12-27 — Especificación maestra de referencia visual de Spaghetti
- Se consolida en un documento la identidad establecida y las propuestas de silueta, anatomía, rostro, material y paleta.
- Se recomienda una primera prueba con nudo vertical, cara integrada, acabado satinado y paleta dorada, manteniendo todas esas opciones como propuestas no aprobadas.
- Se define un método de comparación por etapas para evitar cambiar demasiadas variables a la vez.
- Se establece el mínimo de producción: referencia neutral y pose de ataque; el resto se resuelve con efectos programados o queda para más adelante.
- Se documenta el flujo de importación, revisión y aprobación en DENTOPIA Asset Studio.
- La resolución, el tamaño de sprite y todas las decisiones visuales definitivas permanecen pendientes.


### 2026-12-27 — Plan de producción de la primera referencia de Spaghetti
- Se define una secuencia controlada para producir la referencia neutral: silueta, anatomía, rostro, material, paleta y comparación de combate.
- Se establece nomenclatura estable para estudios, variantes y revisiones.
- Se documentan metadatos de procedencia/licencia, backups del Studio y una estructura recomendada para exportar el paquete del personaje.
- Se limita el entregable a referencia neutral y pose de ataque; animaciones adicionales se resuelven por código o quedan fuera de esta etapa.
- La aprobación sigue dependiendo de Quality Review y de los seis controles de Character Workshop; las propuestas visuales no se convierten en canon por estar documentadas.


### 2026-12-27 — Sprite Factory multiestilo
- Se amplía DENTOPIA Asset Studio con una sección Sprite Factory para producir conceptos de sprites 2D desde prompts construidos con la ficha de Character Workshop y las reglas documentadas de identidad.
- Se incorpora un preset guiado de Spaghetti con información de los documentos 35–42 y paleta dorada provisional en Palette Manager.
- Se habilitaron ocho direcciones visuales para comparar en la etapa 2D; esa dirección dejó de estar vigente al adoptarse 3D estilizado.
- Se integran proveedores opcionales: AI Horde sin clave con workers voluntarios, Pollinations Classic sin clave en modo best effort y Cloudflare Workers AI con token propio y cuota gratuita diaria.
- Se registran límites: resultados como Concept, ausencia de referencia visual adjunta automáticamente, transparencia no garantizada, colas/cuotas/caídas posibles y revisión manual de licencias.
- Se mantiene la restricción de USD 0: no se habilitan proveedores que requieran consumo pago ni se guardan tokens personales en IndexedDB o backups.


### 2026-12-27 — Controles de variantes de diseño en Sprite Factory
- Se agregan selectores independientes para las tres siluetas del documento 36, los tres tratamientos faciales del 38 y los tres acabados de material del 39.
- Se incorporan las tres paletas candidatas A/B/C del documento 40 a Palette Manager, con sus seis valores HEX provisionales.
- Cada generación conserva en metadatos la silueta, rostro, material, paleta, pose, estilo y proveedor elegidos.
- Se refuerza la protección de identidad: un concepto vinculado a otro personaje no puede asociarse accidentalmente a una ficha distinta.
- En esa etapa se mantenía Pixel Art moderno; la decisión posterior del 27/12/2026 lo reemplaza por 3D estilizado. Las variantes de Spaghetti aún requieren revisión.


### 2026-12-27 — Sprite Factory Batch Production Center
- Se reemplaza la generación de una imagen por un sistema de lotes que cruza proveedores, estilos, poses y cantidad por combinación.
- Los proveedores trabajan en carriles concurrentes e independientes. AI Horde permite hasta cuatro solicitudes simultáneas dentro del lote; Runware hasta dos; otros motores respetan su límite operativo.
- El monitor muestra estado, cola, ETA informada por el proveedor, tiempo transcurrido, cantidad recibida/guardada, disponibilidad de workers, modelo, destino, costos reportados y vigencia de AI Horde cuando aplica.
- AI Horde conserva el ID remoto y se retoma tras recargar la página. Se evita esperar ciegamente una ETA mayor que la vida de la solicitud: si no se asignó worker y la ETA supera los 20 minutos restantes, se cancela esa solicitud para evitar su expiración sin resultados.
- El lote puede pausarse, reanudarse, cancelarse y reintentar resultados faltantes. Los trabajos síncronos que pierdan su pestaña pueden requerir reintento; las imágenes ya guardadas no se pierden.
- La selección de poses permite generar Neutral, Attack y Hurt como PNG individuales. Cada variante se guarda en Asset Library con trazabilidad completa.
- Sprite Lab puede incorporar candidatos individuales y exportar un ZIP con PNG individuales, spritesheet horizontal de una fila y frames.json con coordenadas/alineación.
- Se refuerza que solo Runware recibe la imagen maestra como referencia en esta versión; los otros motores principales usan prompt textual y no garantizan identidad exacta. No se aprueba una imagen de IA automáticamente.
- Se documentan las distintas condiciones de gratuidad: AI Horde depende de workers voluntarios, Cloudflare de su cuota diaria, NVIDIA NIM es Preview sujeto a habilitación, Pollinations Classic es legado experimental y Runware puede generar cargos.


### 2026-12-27 — Cambio oficial a 3D y primer Model Studio
- Se reemplaza la dirección activa de pixel art por 3D estilizado, colorido y de aspecto artesanal.
- Se decide trabajar los modelos principales de a uno, con varias variantes por personaje, historial permanente de iteraciones y aprobación humana.
- Se elige React + TypeScript + Vite + Three.js para el prototipo web y GitHub Pages como alojamiento estático.
- Se crea DENTOPIA 3D Model Studio en `public/model-studio/`, con geometría procedural editable de Spaghetti, comparador A/B/C, controles de forma y material, versiones, checklist, exportación GLB, captura PNG y backup JSON.
- Se conserva el antiguo Asset Studio 2D para recuperar proyectos, sprites y documentos previos; deja de ser la herramienta activa de producción.
- Se mantiene a Spaghetti Monster gigante como jefe extradimensional futuro, independiente del protagonista jugable Spaghetti.
- Se define el orden inicial: Spaghetti, Soldado Tomate, prueba de cámara y escala conjunta, y recién entonces integración con el combate 3D.
