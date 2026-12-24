# DENTOPIA — Dirección artística

**Versión:** 0.2  
**Estado:** dirección visual elegida; parámetros técnicos por validar

---

## 1. Dirección elegida

**Pixel art moderno, detallado y colorido.**

La dirección debe combinar la legibilidad y el encanto del pixel art clásico con una presentación más rica: personajes expresivos, escenarios con profundidad, iluminación controlada, efectos de combate y una interfaz de fantasía.

No buscamos:
- Pixel art de muy baja resolución como requisito estético.
- Gráficos vectoriales que imiten píxeles.
- Filtros automáticos sobre imágenes de alta resolución.
- Una mezcla de estilos distintos entre personajes y escenarios.
- Efectos tan brillantes que oculten el resultado de los rodillos.

La meta es que todos los elementos parezcan creados para el mismo videojuego.

## 2. Referencia de calidad

El estilo objetivo es el de un RPG indie moderno:
- Personajes pequeños pero muy reconocibles.
- Siluetas claras.
- Volúmenes sugeridos mediante grupos de píxeles.
- Paletas cuidadas y sombras coherentes.
- Animaciones cortas con buen ritmo.
- Escenarios que se sienten habitados.
- Interfaces ornamentadas sin perder legibilidad.

La calidad debe provenir de la consistencia, la composición y las decisiones de pixel art, no solo de acumular detalle.

## 3. Lenguaje visual del mundo

### Materiales
Usar patrones visuales coherentes para:
- Pasta seca o cocida.
- Queso.
- Salsa.
- Harina y masa.
- Hierbas y especias.
- Madera, piedra y metal de las arenas.

Cada material debe tener una paleta y un patrón reconocible. Por ejemplo, el queso puede usar luces cálidas y cortes de sombra amarillos; el metal de los rodillos puede usar reflejos fríos y bordes definidos.

### Formas
- Criaturas: siluetas redondeadas y expresivas, con diferencias de especie.
- Arquitectura: construcciones fantásticas que incorporen formas gastronómicas sin perder lógica arquitectónica.
- Interfaz: marcos de madera, metal, piedra o cerámica, con ornamentación gastronómica moderada.
- Símbolos: formas simples y de alto contraste.

### Color
La paleta general puede ser cálida y saturada, pero cada zona debe tener una identidad cromática. No usar todos los colores saturados al mismo tiempo.

Las señales de combate deben diferenciarse también por forma, icono y movimiento; no depender únicamente del color.

## 4. Personajes

### Reglas de diseño
- Silueta reconocible en tamaño reducido.
- Anatomía basada en la forma de la pasta o ingrediente.
- Ojos y expresiones visibles.
- Accesorios que apoyen el rol, no que oculten la especie.
- Detalles suficientes para transmitir personalidad, pero sin ruido visual.
- Diferencia de escala entre criatura normal y jefe.

### Guía de lectura
Al reducir un sprite, deben seguir identificándose:
1. La especie.
2. La dirección hacia la que mira.
3. Su estado (normal, atacando, defendiendo o recibiendo daño).
4. Su personalidad.

### Consistencia
Cada criatura debe tener una hoja de referencia con:
- Vista principal.
- Paleta.
- Proporciones.
- Expresiones.
- Accesorios.
- Poses.
- Animaciones aprobadas.

No producir variantes nuevas sin revisar la hoja maestra.

## 5. Animación

La animación debe ser expresiva y económica.

### Animaciones comunes
- Idle.
- Anticipación.
- Ataque.
- Impacto/daño.
- Defensa.
- Victoria.
- Derrota.

### Principios
- La anticipación debe permitir entender qué está haciendo el personaje.
- El impacto debe tener un cuadro o momento claro.
- La recuperación no debe ser excesivamente larga.
- El idle puede tener movimiento sutil para evitar personajes estáticos.
- Los efectos de combo deben ser especiales, pero breves.
- Reutilizar efectos cuando la acción sea la misma.

No fijar cantidad de cuadros por animación todavía. Primero se debe probar escala y velocidad de juego.

## 6. Escenarios

El MVP necesita una arena principal. Debe tener suficiente detalle para dar contexto, pero no competir con el combate.

### Composición propuesta
- Fondo lejano: arquitectura o paisaje del reino.
- Plano medio: elementos que agregan profundidad.
- Plano de combate: superficie clara y limpia donde se posicionan las criaturas.
- Elementos decorativos animados discretos: banderas, antorchas, vapor, hojas o público simplificado.

### Reglas
- Mantener espacio libre detrás de los rodillos.
- Evitar contrastes muy fuertes bajo la información de vida.
- No esconder las criaturas con decoraciones.
- Los fondos deben funcionar en la relación de aspecto elegida.
- Los elementos animados no deben competir con los efectos del combate.

## 7. Interfaz y rodillos

Los rodillos son el elemento visual central del juego.

### Dirección
- Marco ornamental inspirado en metal, madera o cerámica.
- Ventana central muy clara donde se ve el símbolo seleccionado.
- Movimiento vertical o de carrete consistente.
- Detención con un pequeño impacto visual.
- Estado de cada rodillo claramente visible.
- Controles separados para detener cada uno.

### Símbolos
Los cinco símbolos iniciales deben tener:
- Silueta distinta.
- Versión normal y destacada.
- Lectura clara en tamaño pequeño.
- Animación breve al activarse.
- Mismo lenguaje de píxeles que los personajes.

### Feedback
- Símbolo normal: brillo o movimiento discreto.
- Triple: marco y efecto especiales.
- Habilidad: tratamiento visual propio de la criatura.
- Resultado inválido o acción bloqueada: señal clara, sin castigar al jugador con mensajes ambiguos.

## 8. HUD y legibilidad

El HUD debe mostrar primero la información necesaria para decidir:
- Vida del jugador.
- Vida del enemigo.
- Intención del enemigo.
- Tres símbolos/rodillos.
- Recursos disponibles.
- Estados activos.

La información secundaria, como historial detallado o estadísticas, puede aparecer en un panel auxiliar.

## 9. Producción de arte para un equipo de una persona

Priorizar:
- Spritesheets reutilizables.
- Animaciones por estado.
- Fondos con capas.
- Iconos independientes.
- Efectos reutilizables.
- Paletas controladas.
- Documentos de referencia de cada personaje.

No producir una ilustración diferente para cada ataque si el mismo efecto puede reutilizarse.

Se pueden evaluar herramientas gratuitas y flujos de trabajo asistidos para generar ideas o referencias. Los assets finales deben mantener consistencia, ser legibles y tener permisos de uso adecuados. La generación de una imagen no garantiza por sí sola una animación coherente entre poses.

## 10. Resolución y especificaciones técnicas pendientes

No fijar una resolución base ni un tamaño de sprite hasta hacer una escena de prueba con el HUD y los rodillos.

Pendientes:
- Resolución interna.
- Relación de aspecto objetivo.
- Tamaño de sprite de cada criatura.
- Escala de los rodillos.
- Tamaño de tile, si se usan mapas modulares.
- Paleta maestra.
- Tipografía.
- Método de escalado sin blur.
- Compatibilidad con pantallas táctiles.
- Formato final de spritesheets.

## 11. Prueba visual de dirección

Antes de producir todo el arte, crear una escena que contenga:
1. Spaghetti en idle, ataque y daño.
2. Soldado Tomate en idle y ataque.
3. Arena principal.
4. HUD de ambas criaturas.
5. Tres rodillos.
6. Cinco símbolos.
7. Un combo triple y su efecto.

Esta escena debe servir para aprobar la dirección visual y descubrir problemas de escala y legibilidad.
