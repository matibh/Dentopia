# DENTOPIA — Dirección artística

**Versión:** 0.4  
**Estado:** dirección visual elegida; parámetros técnicos por validar

---

## 1. Dirección elegida

**Pixel art moderno, detallado y colorido.**

La dirección debe combinar la legibilidad y el encanto del pixel art clásico con personajes expresivos, escenarios con profundidad e iluminación controlada. La interfaz mantiene una fantasía gastronómica, pero con pocos elementos y aire visual.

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
- Escenarios con detalle, pero sin movimiento constante.
- Animaciones muy cortas, reservadas para acciones importantes.
- Interfaz minimalista con ornamentación moderada y subordinada a la acción.

La calidad debe provenir de la consistencia, la composición y las decisiones de pixel art, no de acumular cuadros de animación.

## 3. Principio de animación: pocos movimientos

**Preferencia de producción:** los personajes deben permanecer mayormente quietos durante el combate. No buscamos un juego de plataformas ni un RPG de acción con movimiento continuo.

La pantalla de combate presenta a las criaturas enfrentadas en posiciones fijas. Los movimientos aparecen solo cuando comunican una acción o dan feedback al jugador.

### Animaciones que sí necesitamos
1. **Ataque:** una sola pose de ataque; anticipación, desplazamiento y recuperación por código.
2. **Daño:** efecto de impacto y retroceso por código; una pose alternativa solo si resulta necesaria.
3. **Idle:** preferentemente una imagen fija con un pequeño movimiento programado, como subir y bajar unos píxeles.

### Efectos que se pueden resolver por código
- Pequeño rebote o respiración.
- Desplazamiento hacia adelante durante un ataque.
- Regreso a la posición original.
- Sacudida al recibir daño.
- Destello breve al recibir un golpe.
- Escala comprimida y recuperación (*squash and stretch*).
- Movimiento corto de celebración.
- Desplazamiento o vibración de elementos accesorios.

### Movimientos que no necesitamos para el MVP
- Caminar.
- Correr.
- Saltar como movimiento independiente.
- Esquivar con una secuencia extensa.
- Ciclos de movimiento continuo.
- Animaciones de locomoción en ocho direcciones.
- Una animación diferente para cada combinación de símbolos.

Un salto ocasional de victoria o ataque especial puede realizarse con movimiento programado, sin crear una secuencia completa de salto.

## 4. Lenguaje visual del mundo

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
- Interfaz: pocos marcos de madera, metal, piedra o cerámica; la ornamentación gastronómica es un acento, no el foco.
- Símbolos: formas simples y de alto contraste.

### Color
La paleta general puede ser cálida y saturada, pero cada zona debe tener una identidad cromática. No usar todos los colores saturados al mismo tiempo.

Las señales de combate deben diferenciarse también por forma, icono y movimiento; no depender únicamente del color.

## 5. Personajes

### Reglas de diseño
- Silueta reconocible en tamaño reducido.
- Anatomía basada en la forma de la pasta o ingrediente.
- Ojos y expresiones visibles.
- Accesorios que apoyen el rol, no que oculten la especie.
- Detalles suficientes para transmitir personalidad, pero sin ruido visual.
- Diferencia de escala entre criatura normal y jefe.
- Pose neutral que se entienda sin animación.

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
- Pose neutral.
- Una pose de ataque.
- Pose de daño opcional.
- Movimientos programados aprobados.

No producir variantes nuevas sin revisar la hoja maestra.

## 6. Cantidad objetivo de cuadros

Los siguientes valores son orientativos para limitar el trabajo artístico. Los movimientos programados no cuentan como cuadros nuevos.

| Acción | Arte dibujado | Movimiento adicional |
|---|---:|---|
| Idle | 1 imagen neutral | leve rebote o respiración por código |
| Ataque | 1 pose de ataque | anticipación, avance, impacto y regreso por código |
| Daño | 0–1 pose opcional | sacudida, destello y breve retroceso por código |
| Defensa | 0 poses nuevas | efecto de escudo y pequeño desplazamiento |
| Victoria | 0 poses nuevas al inicio | rebote breve usando poses existentes |
| Derrota | 0 poses nuevas al inicio | inclinación, caída simple o desvanecimiento |

El objetivo es que cada criatura requiera muy pocos dibujos distintos. No se deben generar seis animaciones completas por personaje.

## 7. Escenarios

El MVP necesita una arena principal. Debe tener suficiente detalle para dar contexto, pero no competir con el combate.

### Composición propuesta
- Fondo lejano: arquitectura o paisaje del reino.
- Plano medio: elementos que agregan profundidad.
- Plano de combate: superficie clara y limpia donde se posicionan las criaturas.
- Elementos decorativos preferentemente estáticos.
- Solo uno o dos detalles ambientales con movimiento muy sutil, si aportan vida.

### Reglas
- Mantener espacio libre detrás de los rodillos.
- Evitar contrastes muy fuertes bajo la información de vida.
- No esconder las criaturas con decoraciones.
- Los fondos deben funcionar en la relación de aspecto elegida.
- Los elementos animados no deben competir con los efectos del combate.

## 8. Interfaz y rodillos

Los rodillos son el elemento visual central del juego. La interfaz de combate debe ser limpia y no competir con los personajes.

### Dirección
- Marco sencillo inspirado en metal, madera o cerámica.
- Ventana central clara donde se ve el símbolo seleccionado.
- Movimiento vertical o de carrete consistente.
- Detención con un pequeño impacto visual.
- Estado de cada rodillo claramente visible.
- Cada ventana de rodillo funciona como su propio control de detención; no sumar una fila externa de botones si la ventana ya es interactiva.
- Un solo botón general GIRAR antes de iniciar el turno.

### Símbolos
Los cinco símbolos iniciales deben tener:
- Silueta distinta.
- Versión normal y destacada.
- Lectura clara en tamaño pequeño.
- Efecto breve al activarse.
- Mismo lenguaje de píxeles que los personajes.

Los rodillos se animan principalmente por código; no necesitan spritesheets de movimiento para cada símbolo.

## 9. HUD y legibilidad

El HUD de combate muestra únicamente la información necesaria para decidir:
- Vida del jugador y del enemigo, en barras compactas.
- Intención enemiga, con icono y frase breve.
- Los tres rodillos y sus símbolos.
- Carga especial, solo como tres marcas pequeñas junto a la vida del jugador.

No mostrar paneles laterales, tablas de símbolos, historiales, estadísticas ni recursos que no intervengan en la decisión del turno. Las ayudas aparecen de forma contextual o fuera del combate.

## 10. Producción de arte para un equipo de una persona

Priorizar:
- Una imagen maestra por criatura.
- Muy pocas poses alternativas.
- Sprites reutilizables.
- Movimientos programados.
- Efectos compartidos.
- Fondos mayormente estáticos.
- Paletas controladas.
- Documentos de referencia de cada personaje.

No producir una ilustración diferente para cada ataque si el mismo efecto puede reutilizarse.

Se pueden evaluar herramientas gratuitas y flujos de trabajo asistidos para generar ideas o referencias. Los assets finales deben mantener consistencia, ser legibles y tener permisos de uso adecuados. La generación de una imagen no garantiza por sí sola una animación coherente entre poses.

## 11. Resolución y especificaciones técnicas pendientes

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
- Formato final de imágenes y spritesheets.

## 12. Prueba visual de dirección

Antes de producir todo el arte, crear una escena que contenga:
1. Spaghetti en pose neutral.
2. Spaghetti con una única pose de ataque.
3. Una pose de daño opcional, solo si hace falta.
4. Soldado Tomate en pose neutral y ataque.
5. Arena principal.
6. HUD de ambas criaturas.
7. Tres rodillos.
8. Cinco símbolos.
9. Un combo triple con efecto programado.

Esta escena debe servir para aprobar la dirección visual y descubrir problemas de escala y legibilidad.


## 13. Escenarios modulares y tilesets

Para producir regiones explorables sin dibujar cada pantalla como una ilustración única, utilizar kits modulares de suelo, caminos, vegetación, arquitectura y objetos. Los tilesets deben conservar la dirección de pixel art moderno y priorizar la lectura del personaje y de las rutas.

La primera aplicación está definida en [Tileset modular — Tierras de Trigo](29-wheatlands-modular-tileset.md). El documento separa piezas repetibles, prefabs de edificios, objetos interactivos y elementos con colisión.

El tamaño de tile en píxeles, la resolución interna y el formato de exportación permanecen pendientes hasta probar una escena con la escala del personaje. La grilla lógica de blockout no debe confundirse con una resolución de arte final.

Reglas para los escenarios regionales:
- Repetir materiales y piezas de forma controlada, con variantes suficientes para evitar patrones obvios.
- Usar prefabs para edificios grandes y mantener su colisión ajustada a la base.
- Separar suelo, decoración, obstáculos, interacciones y primer plano.
- Mantener los objetos interactivos visualmente distinguibles.
- Resolver pequeños movimientos ambientales con código o muy pocas variantes de imagen.


## 14. Guía visual regional

La primera guía de aplicación concreta está en [Guía visual — Tierras de Trigo](30-wheatlands-visual-style-guide.md). Define una paleta de trabajo con valores HEX, perspectiva superior 3/4, dirección de luz, agrupación de píxeles, escala relativa y reglas de composición para las cuatro pantallas.

Los colores son una propuesta para validar en contexto. No fijan la paleta definitiva de todas las regiones ni la resolución del juego.

## 15. Herramienta de producción

Se propone centralizar briefs, prompts, biblioteca, edición de píxeles, revisión, tilesets y exportación en [DENTOPIA Asset Studio](31-dentopia-asset-studio.md). Su MVP debe funcionar sin backend ni API paga y conservar un flujo de aprobación manual.
