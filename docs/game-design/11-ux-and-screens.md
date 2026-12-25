# DENTOPIA — UX e interfaz

**Versión:** 0.3  
**Estado:** dirección de experiencia con HUD minimalista

---

## 1. Objetivo de UX

La interfaz debe permitir que el jugador entienda el combate mirando la escena, no leyendo paneles.

Durante un turno, la pantalla prioriza solamente:
1. Vida del jugador y del enemigo.
2. Próxima intención del enemigo.
3. Tres rodillos y su resultado.

El resto de la información aparece solo cuando es necesaria.

## 2. Flujo de pantallas

Flujo principal propuesto:

**Inicio → Selección de criatura → Introducción breve → Combate → Recompensa → Siguiente encuentro → Resultado.**

Pantallas del MVP:
- Menú inicial.
- Selección de criatura.
- Tutorial contextual.
- Combate.
- Recompensa/mejora.
- Victoria final del recorrido.
- Derrota.
- Pausa y configuración básica.

No se requiere inventario completo, mapa explorable ni tienda para el primer prototipo.

## 3. Principio de interfaz minimalista

La pantalla de combate no debe parecer un tablero de estadísticas ni una pantalla de gestión.

Evitar:
- Paneles laterales permanentes.
- Leyendas de símbolos.
- Tablas de efectos.
- Número de turno.
- Retratos duplicados.
- Estadísticas avanzadas.
- Textos explicativos permanentes.
- Etiquetas que repitan lo que ya comunica un icono.
- Marcos y adornos que compitan con los personajes.

Cada elemento debe justificar su presencia por una decisión que ayude a tomar.

## 4. Pantalla de combate

La composición detallada está en [Battle Screen Layout v1.1](18-battle-screen-layout.md).

### Información persistente
- Nombre y barra de vida compacta de cada combatiente.
- Una señal breve de la próxima intención enemiga.
- Tres rodillos grandes.
- Tres marcas pequeñas para la carga especial de Spaghetti, integradas junto a su vida.

No mostrar paneles de inventario, estados extensos, registro de acciones ni estadísticas secundarias.

### Rodillos y controles
- Los tres rodillos empiezan juntos.
- Cada ventana de rodillo funciona como su propio control de detención.
- Antes del giro aparece un solo control general **GIRAR**.
- Durante el giro, cada ventana puede detenerse directamente.
- Una barra fina compartida comunica el tiempo restante, sin un contador grande.

Esta interacción integrada es la dirección de interfaz para el primer prototipo y debe comprobarse con una prueba de usabilidad.

## 5. Lectura de intenciones

La intención aparece cerca del enemigo mediante un icono y una frase corta.

Ejemplos:
- **GOLPE BÁSICO**
- **PREPARA EMBESTIDA**
- **EMBESTIDA**

No mostrar una lista de movimientos futuros ni un panel grande. La señal debe ser suficientemente clara para que el jugador pueda elegir sus símbolos.

## 6. Feedback de acciones

El feedback aparece en el lugar donde ocurre y dura lo necesario:
- Daño: pequeño movimiento, destello y número breve.
- Defensa: escudo visual.
- Curación: partículas o brillo breve.
- Fuego: llama corta; icono pequeño si queda Quemadura activa.
- Combo: una señal visual y un mensaje breve sobre los rodillos.

No sumar paneles nuevos durante la resolución.

## 7. Tutorial contextual

El tutorial enseña una acción por vez:
1. Leer la intención enemiga.
2. Pulsar GIRAR.
3. Detener cada rodillo tocando su ventana.
4. Entender los efectos y los combos.

Las indicaciones aparecen junto al elemento correspondiente y desaparecen una vez aprendidas. No mostrar una explicación completa del turno durante el combate.

## 8. Menú y selección de criatura

### Menú inicial
- Logo DENTOPIA.
- Fondo sencillo del mundo.
- Botón de empezar.
- Opciones básicas.
- Créditos cuando correspondan.

### Selección
Cada criatura muestra:
- Sprite.
- Nombre.
- Descripción de una línea.
- Rol de combate.
- Una habilidad distintiva.

Evitar listas extensas de estadísticas. Para el primer prototipo se puede comenzar directamente con Spaghetti.

## 9. Recompensas

Mostrar únicamente:
- Recompensa obtenida.
- Opciones de mejora disponibles.
- Consecuencia resumida de cada mejora.
- Confirmar y continuar.

No agregar submenús ni inventario amplio.

## 10. Escritorio y móvil

La plataforma inicial continúa pendiente. La interfaz debe diseñarse para que:
- Los tres rodillos permanezcan visibles en la composición principal.
- Las zonas táctiles sean amplias.
- Los botones no dependan de hover.
- El texto se mantenga legible.
- La detención no exija precisión de pocos milisegundos.

La orientación horizontal 16:9 es una referencia inicial para diseñar, no una decisión definitiva de plataforma.

## 11. Accesibilidad y comodidad

Considerar:
- Sonido desactivable.
- Opción de reducir la velocidad de los rodillos.
- Diferencias de símbolos por forma además de color.
- Tutorial que pueda revisarse.
- Pausa durante las fases que no requieren decisión.
- Efectos visuales breves y no excesivos.

## 12. Criterios de aceptación

- El jugador identifica a ambos combatientes.
- Las dos barras de vida se leen sin dominar la escena.
- La intención enemiga se entiende con un icono y pocas palabras.
- Los tres rodillos son el foco de atención.
- Cada rodillo se puede detener directamente.
- El resultado de cada rodillo es inequívoco.
- El feedback no tapa personajes ni símbolos.
- No hacen falta paneles laterales ni explicaciones permanentes para jugar.

## 13. Animación mínima

Para el primer combate, cada personaje utiliza una imagen neutral, una pose de ataque y una pose de daño como máximo. Los desplazamientos, retrocesos, rebotes y efectos se resuelven mediante código siempre que sea suficiente.

No se requiere caminar, correr ni saltar. La animación debe apoyar la lectura de las acciones, no convertirse en un trabajo de producción independiente.
