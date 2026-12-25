# DENTOPIA — UX, interfaz y pantallas

**Versión:** 0.2  
**Estado:** propuesta funcional para el MVP

---

## 1. Objetivo de UX

La interfaz debe permitir que el jugador entienda tres cosas en todo momento:
1. Quién está combatiendo y cuánta vida tiene.
2. Qué intenta hacer el enemigo.
3. Qué puede conseguir el jugador al detener los rodillos.

El HUD no debe competir con la acción ni obligar al jugador a leer párrafos durante un turno.

## 2. Flujo de pantallas

Flujo principal propuesto:

**Inicio → Selección de criatura → Introducción del rival → Combate → Recompensa → Siguiente encuentro → Resultado final.**

Pantallas necesarias:
- Menú inicial.
- Selección de criatura.
- Tutorial contextual.
- Combate.
- Recompensa/mejora.
- Victoria final.
- Derrota.
- Pausa y configuración básica.

No se requiere un inventario completo, mapa explorable ni tienda para el primer prototipo.

## 3. Menú inicial

Debe tener:
- Logo DENTOPIA.
- Fondo con una escena del reino o arena.
- Botón de empezar.
- Acceso a opciones básicas.
- Créditos, cuando existan recursos externos que deban reconocerse.

El menú no debe retrasar al usuario con animaciones largas. El primer clic debe llevar rápidamente a la experiencia jugable.

## 4. Selección de criatura

Cada tarjeta debe mostrar:
- Retrato o sprite.
- Nombre.
- Descripción de una línea.
- Rol de combate.
- Una vista simplificada de sus afinidades de símbolos.
- Dificultad aproximada.

La selección debe explicar por qué una criatura es distinta. Evitar estadísticas extensas antes de que el jugador conozca el sistema.

Para el prototipo se puede omitir esta pantalla y comenzar directamente con Spaghetti.

## 5. Pantalla de combate

### Distribución conceptual

**Zona superior**
- Nombre del jugador y del enemigo.
- Barras de vida.
- Estados activos.
- Intención del enemigo.

**Zona central**
- Arena y fondo.
- Criatura del jugador a un lado.
- Enemigo al otro.
- Efectos de ataque y daño.

**Zona inferior**
- Panel principal de rodillos.
- Tres ventanas de símbolos.
- Controles para girar y detener.
- Indicador del recurso experimental, si se usa.

La distribución exacta se validará con una maqueta a la resolución objetivo.

## 6. Rodillos: estados visuales

Cada rodillo debe tener estados diferenciados:
- **Listo:** símbolo anterior o ventana inactiva.
- **Girando:** secuencia en movimiento.
- **Detenido:** símbolo seleccionado resaltado.
- **Bloqueado:** no admite otra acción.
- **Resultado:** muestra el efecto y el combo.

El jugador debe saber qué rodillo puede detener sin tener que adivinarlo.

### Controles
- Un botón general para iniciar el giro.
- Un control independiente por rodillo para detenerlo.
- Una indicación visual del símbolo central seleccionado.
- Una acción de repetir solamente si el sistema la incorpora.

Los controles deben tener etiquetas claras, iconos y respuesta al presionarlos.

## 7. Lectura de intenciones

La intención debe aparecer antes del giro y mantenerse visible durante la decisión.

Ejemplo de presentación:
- Icono de espada + texto "Ataque fuerte".
- Animación de anticipación en el enemigo.
- Indicador de daño aproximado, solo si el sistema puede calcularlo de manera fiable.

No anunciar valores exactos que puedan cambiar por modificadores no visibles.

## 8. Feedback de acciones

### Al detener un rodillo
- Detención breve y visible.
- Sonido distinto.
- Resalte del símbolo final.
- La señal debe ocurrir en el mismo momento que se registra el resultado.

### Al resolver un símbolo
- Mostrar daño, protección o curación.
- Usar icono y texto breve.
- Animar al personaje correspondiente.

### Al conseguir un combo
- Mensaje central breve.
- Efecto especial sin tapar los símbolos.
- Sonido diferente del efecto normal.
- Nombre del combo y consecuencia.

### Al recibir daño
- Animación de impacto.
- Número de daño si ayuda a la lectura.
- Actualización visible de la barra de vida.

## 9. Tutorial

El tutorial debe enseñar una cosa por paso:
1. El rival muestra su intención.
2. El jugador gira los rodillos.
3. El jugador detiene el primer rodillo.
4. Detiene el segundo y el tercero.
5. Se explican los efectos individuales.
6. Se explica un combo triple cuando ocurra o en un ejemplo guiado.

No introducir todas las reglas en una ventana larga. El jugador debe poder jugar mientras aprende.

## 10. Recompensas

Mostrar:
- Qué se ganó.
- Qué mejora se puede elegir.
- Qué cambia antes y después.
- Botón de confirmar.
- Botón de continuar.

Evitar menús con muchas subpantallas.

## 11. Escritorio y móvil

### Escritorio
- Controles grandes y accesibles con mouse.
- Atajos de teclado opcionales.
- Mantener los tres rodillos visibles simultáneamente.

### Móvil
- Áreas táctiles amplias.
- Evitar botones pegados.
- No depender de hover.
- No exigir precisión de pocos milisegundos.
- Mantener texto y símbolos legibles en orientación elegida.

La decisión sobre plataforma inicial se mantiene pendiente.

## 12. Accesibilidad y comodidad

Considerar:
- Opción para reducir velocidad de rodillos.
- Efectos visuales no excesivos.
- Diferencias por icono y forma además de color.
- Pausa durante las animaciones no decisorias.
- Sonido desactivable.
- Tutorial que pueda revisarse.
- No exigir acciones simultáneas de varios botones.

## 13. Errores y estados vacíos

La interfaz debe explicar:
- Por qué un botón no está disponible.
- Qué acción falta para iniciar el giro.
- Si el rodillo ya está detenido.
- Si el recurso de repetición no alcanza.
- Cuándo terminó el combate.

No utilizar mensajes técnicos para describir estados de juego.

## 14. Criterios de aceptación

- Un jugador nuevo puede identificar vida, intención y rodillos sin explicación externa.
- Los botones se distinguen entre sí.
- El resultado de cada rodillo no deja dudas.
- Los efectos no ocultan la información.
- La interfaz sigue siendo utilizable en la pantalla mínima elegida.


## 15. Blueprint de pantalla

La composición concreta del primer combate está documentada en [Battle Screen Layout v1.0](18-battle-screen-layout.md).

Ese blueprint define:
- Zona superior para vida e intención enemiga.
- Zona central para la arena y los dos personajes.
- Zona inferior para los tres rodillos y sus controles.
- Estados visuales de cada rodillo.
- Feedback para ataque, defensa, curación, fuego y combos.
- Distribución horizontal de referencia 16:9, todavía pendiente de validación técnica.

## 16. Animación mínima

Para la primera batalla, cada personaje utiliza una imagen neutral, una pose de ataque y una pose de daño. El desplazamiento, retroceso, rebotes y efectos se resuelven mediante código siempre que sea suficiente.

No se requiere caminar, correr ni saltar. La animación debe apoyar la lectura de las acciones y no convertirse en un trabajo de producción independiente.
