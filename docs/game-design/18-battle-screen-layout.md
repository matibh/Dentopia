# DENTOPIA — Battle Screen Layout v1.0

**Versión:** 1.0  
**Estado:** blueprint funcional para el primer mockup visual  
**Pantalla:** combate de Spaghetti contra Soldado Tomate  
**Dirección:** pixel art moderno; personajes casi estáticos y animación mínima

---

## 1. Objetivo de esta pantalla

Diseñar una única pantalla de combate donde se entiendan inmediatamente:
1. Quién pelea y cuánta vida tiene.
2. Qué acción prepara el enemigo.
3. Qué símbolos muestran los tres rodillos.
4. Cómo y cuándo detener cada rodillo.
5. Qué resultado produjo la jugada.

La pantalla debe parecer parte de un videojuego terminado, pero el primer prototipo puede utilizar arte provisional y elementos simples.

## 2. Composición general

**Orientación de referencia:** horizontal, proporción 16:9 para el primer mockup de escritorio. Es una referencia de composición, no una decisión definitiva de plataforma.

Dividir la pantalla en tres franjas:

| Zona | Altura orientativa | Contenido |
|---|---:|---|
| Superior | 18–22 % | Identidad, vida e intención enemiga |
| Central | 40–45 % | Arena y personajes |
| Inferior | 33–38 % | Máquina de rodillos y controles |

Dejar márgenes de seguridad alrededor de toda la interfaz. No colocar información importante pegada al borde.

## 3. Zona superior — Estado del combate

### Lado izquierdo: jugador
- Nombre: SPAGHETTI.
- Retrato o sprite pequeño.
- Barra de vida.
- Valor actual y máximo.
- Carga especial representada por tres marcas de estrella.

### Lado derecho: enemigo
- Nombre: SOLDADO TOMATE.
- Sprite o retrato pequeño.
- Barra de vida.
- Valor actual y máximo.

### Centro: intención enemiga
Un panel pequeño pero visible muestra la próxima acción:
- Icono grande.
- Nombre breve de la acción.
- Daño esperado si la acción tiene un valor fijo.

Ejemplo: icono de espada y texto **PREPARA UNA EMBESTIDA**.

La intención debe mantenerse visible durante la fase de rodillos. No debe tapar a los personajes.

## 4. Zona central — Arena

### Posicionamiento
- Spaghetti aparece a la izquierda, mirando hacia la derecha.
- Soldado Tomate aparece a la derecha, mirando hacia la izquierda.
- Ambos personajes tienen una escala visual similar, aunque el jefe podrá ser más grande en futuras pantallas.
- Debe existir suficiente espacio entre ambos para visualizar el impacto y los efectos.

### Fondo
Una arena fantástica gastronómica:
- Piso de piedra o ladrillo.
- Banderines, antorchas o detalles culinarios.
- Elementos de Dentopia en segundo plano.
- Paleta cálida.
- Contraste moderado detrás de los personajes.

El fondo debe ser decorativo. No necesita ser explorable ni animarse de forma compleja.

### Animación mínima
Los personajes permanecen casi quietos:
- Imagen neutral como estado base.
- Pose de ataque o un pequeño desplazamiento programado.
- Pose de daño o retroceso programado.
- Rebote corto mediante código para dar vida al sprite.

No se requiere caminar, correr, saltar continuamente ni animación cuadro por cuadro para cada acción.

## 5. Zona inferior — Panel de rodillos

Este panel es el foco de interacción y debe ser el elemento más claro de la pantalla.

### Estructura
- Un marco decorativo común.
- Tres ventanas de tamaño idéntico.
- Una marca central por ventana.
- Una columna vertical de símbolos en movimiento.
- Un botón DETENER debajo de cada rodillo.
- Un botón GIRAR visible antes de iniciar el turno.
- Temporizador compartido de la fase de giro.

### Jerarquía visual
1. Símbolo que cruza la marca central.
2. Botón individual de detención.
3. Estado del rodillo.
4. Temporizador.

Los botones no deben ser pequeños ni confundirse con el marco decorativo.

### Estados por rodillo
- **LISTO:** todavía no comenzó el giro.
- **GIRANDO:** símbolos en movimiento y botón disponible.
- **DETENIDO:** símbolo seleccionado visible y botón bloqueado.
- **RESUELTO:** el símbolo produjo su efecto.

Cuando un rodillo se detiene:
- Se congela en el símbolo seleccionado.
- El símbolo se resalta con un borde o brillo.
- Se reproduce un sonido breve.
- El botón cambia de estado.
- El resultado no puede alterarse.

## 6. Botón general GIRAR

Antes de iniciar:
- Mostrar los tres rodillos quietos.
- Mostrar el botón **GIRAR**.
- Mostrar el aviso breve **DETENÉ CADA RODILLO PARA ELEGIR TU SÍMBOLO**.

Al pulsarlo:
- Los tres rodillos comienzan simultáneamente.
- El botón GIRAR se deshabilita.
- Aparece el temporizador de cuatro segundos, valor inicial de prueba.
- Se habilitan los tres botones DETENER.

Al detener el tercer rodillo:
- Se cierra la fase de control.
- Se calcula la jugada.
- Se presenta la resolución.

Si el tiempo llega a cero:
- Los rodillos restantes se detienen automáticamente.
- Se utiliza el símbolo que queda bajo su marca central.
- La jugada se resuelve.

## 7. Feedback de la resolución

### Ataque
- Spaghetti realiza un pequeño movimiento hacia delante.
- Aparece el efecto o proyectil correspondiente.
- El enemigo cambia brevemente a pose de daño.
- La barra de vida baja.
- Aparece un número de daño breve.

### Defensa
- Aparece un escudo visual alrededor de Spaghetti.
- Se muestra la cantidad de protección.
- El efecto puede mantenerse como icono hasta consumir la protección.

### Curación
- Aparecen partículas o corazones.
- La barra de vida aumenta.
- Se muestra la cantidad recuperada.

### Fuego
- Un pequeño efecto de llama acompaña el daño.
- Si se activa Quemadura, aparece un icono de estado sobre la barra enemiga.

### Combo triple
- Se resalta el marco de los tres rodillos.
- Aparece el nombre del combo.
- Se reproduce un efecto corto.
- No tapar el resultado ni las barras de vida.

## 8. Estados de pantalla

La pantalla debe soportar:
1. Presentación del encuentro.
2. Intención enemiga.
3. Espera antes de girar.
4. Rodillos activos.
5. Uno o dos rodillos detenidos.
6. Los tres rodillos detenidos.
7. Resolución de símbolos.
8. Resolución de combo.
9. Acción enemiga.
10. Victoria.
11. Derrota.

El jugador no puede pulsar controles de rodillos mientras se resuelve el daño ni durante la acción enemiga.

## 9. Estilo visual

- Pixel art moderno, detallado y colorido.
- Personajes con contornos y paletas consistentes.
- Marcos de interfaz con inspiración medieval/gastronómica.
- Símbolos grandes y legibles.
- Efectos brillantes pero breves.
- Tipografía pixel legible; evitar fuentes excesivamente ornamentadas para números y controles.

El arte debe priorizar la legibilidad antes que el detalle decorativo.

## 10. Paleta y jerarquía de color

La paleta maestra todavía está pendiente. Para el primer mockup:
- Fondo de arena: tonos cálidos y apagados.
- Panel de rodillos: madera oscura, metal o piedra.
- Espada: plata/acero con acento cálido.
- Escudo: azul o cian.
- Fuego: naranja/rojo.
- Corazón: rojo/rosa.
- Estrella: amarillo/dorado.

El significado no debe depender únicamente del color: cada símbolo debe tener una silueta propia.

## 11. Resolución y escalado

No fijar todavía una resolución interna definitiva. El primer mockup debe mostrar:
- Una composición horizontal completa.
- Tres rodillos visibles simultáneamente.
- Personajes suficientemente grandes para reconocer sus expresiones.
- Textos y números legibles a tamaño real.

Más adelante se comprobará:
- Escalado a distintas resoluciones.
- Pixel perfect / escalado entero cuando sea posible.
- Versión móvil o adaptación táctil.
- Qué información puede reordenarse en pantallas estrechas.

## 12. Elementos que no entran en el primer mockup

- Menú principal.
- Selección de criaturas.
- Inventario.
- Tienda.
- Mapa.
- Chat o multijugador.
- Paneles de estadísticas extensos.
- Animaciones largas.
- Efectos de cámara complejos.

El objetivo es una sola escena de batalla clara y atractiva.

## 13. Checklist del mockup

El mockup está listo para usarse como referencia cuando:
- Se entiende quién es el jugador y quién el enemigo.
- Ambas barras de vida se leen con facilidad.
- La intención enemiga destaca.
- Los tres rodillos son el foco de atención.
- Los botones de detención se asocian claramente a cada rodillo.
- Los símbolos se distinguen a tamaño real.
- El fondo no compite con los personajes ni la interfaz.
- La pantalla refleja el pixel art moderno elegido.
- Se entiende la jerarquía sin leer un documento externo.

## 14. Siguiente entregable

Crear una imagen de referencia estática de esta pantalla con:
- Spaghetti neutral a la izquierda.
- Soldado Tomate neutral a la derecha.
- Intención enemiga visible.
- Tres rodillos con símbolos distintos.
- Botón GIRAR y tres botones DETENER.
- Vida de ambos personajes.
- Pixel art moderno de alta calidad.

Esa imagen será una guía visual, no un asset final ni un spritesheet. Los personajes, símbolos, marcos y fondos finales se producirán luego como recursos separados.
