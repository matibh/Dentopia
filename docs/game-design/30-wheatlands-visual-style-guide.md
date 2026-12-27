# 30. Guía visual — Tierras de Trigo

**Estado:** propuesta de dirección visual regional  
**Versión:** 0.1  
**Fecha:** 27 de diciembre de 2026  
**Alcance:** guía de estilo para escenarios, personajes y objetos de Tierras de Trigo

Este documento establece una guía visual concreta para que los assets de las Tierras de Trigo parezcan parte de un mismo videojuego. La dirección es **pixel art moderno, detallado y colorido**, con una lectura clara de RPG de aventura y una producción viable para una sola persona.

Los colores HEX son una primera paleta de trabajo. Deben probarse dentro del juego y pueden ajustarse antes de declararse definitivos. No se fija todavía la resolución interna ni el tamaño de tile.

## 1. Identidad visual de la región

Las Tierras de Trigo deben transmitir:
- Un paisaje fértil, abierto y cálido.
- Caminos rurales transitados, no campos vacíos.
- Una comunidad de trabajo alrededor del molino.
- Sensación de viento y movimiento suave.
- Un tono fantástico, amable y aventurero, sin parecer un simulador agrícola realista.

La región utiliza una paleta dorada y verde, pero no debe ser completamente amarilla. El verde del pasto, el marrón de la tierra y el azul suave del cielo separan los planos y evitan que todo se mezcle.

## 2. Técnica y perspectiva

**Propuesta:** pixel art de vista superior con perspectiva 3/4 suave.

Reglas:
- Se ve claramente la superficie donde camina el personaje.
- Los techos y copas de árboles ocupan la parte superior de los objetos.
- Las fachadas pueden mostrar una cara frontal y una cara lateral sencilla.
- La base de un edificio u objeto determina su colisión, no todo su volumen dibujado.
- El punto de apoyo de personajes y objetos altos se ubica en la parte inferior del sprite.
- La cámara mantiene una inclinación consistente entre suelo, edificios, props y personajes.

Evitar mezclar una perspectiva lateral de plataforma con una vista superior de RPG. No inclinar un objeto de manera aislada para hacerlo más espectacular si rompe la lectura del resto del escenario.

## 3. Paleta maestra regional

### 3.1. Contorno y tonos globales

| Uso | Color | HEX |
|---|---|---|
| Contorno principal | Marrón tinta | `#352A28` |
| Contorno suave / sombra profunda | Cacao oscuro | `#58423A` |
| Sombra cálida | Marrón tostado | `#76513A` |
| Luz crema | Crema cálida | `#FFF0D1` |
| Papel / interfaz secundaria | Pergamino | `#E8D9B8` |
| Acento cálido | Dorado | `#D99B3D` |

Usar el contorno oscuro con moderación. No rodear cada píxel interior con una línea negra gruesa. Los grupos de sombra pueden separar materiales sin convertir todos los sprites en pegatinas.

### 3.2. Cielo y distancia

| Uso | Color | HEX |
|---|---|---|
| Cielo base | Azul cielo suave | `#9BCBD8` |
| Cielo iluminado | Celeste claro | `#C8E3DF` |
| Nubes / luz | Crema clara | `#F2E8C9` |
| Vegetación distante | Verde grisáceo | `#8DAE83` |

La distancia debe tener menos contraste y menos detalle que el primer plano. En las pantallas de cámara fija, el fondo puede ser una banda superior sencilla; no necesita una ilustración panorámica compleja.

### 3.3. Pasto y vegetación

| Uso | Color | HEX |
|---|---|---|
| Sombra profunda | Verde bosque | `#3F603B` |
| Sombra | Verde hoja oscuro | `#557A42` |
| Base | Verde pasto | `#759D4F` |
| Luz | Verde fresco | `#9FC365` |
| Brillo puntual | Verde pálido | `#C2D77C` |

El pasto base debe ser el color dominante del suelo exterior. Los tonos más claros aparecen en grupos irregulares, no como ruido distribuido uniformemente.

### 3.4. Trigo y paja

| Uso | Color | HEX |
|---|---|---|
| Sombra | Ocre profundo | `#98672F` |
| Sombra media | Dorado tostado | `#B98237` |
| Base | Trigo dorado | `#D6A64E` |
| Luz | Amarillo cosecha | `#F0C96D` |
| Brillo | Paja clara | `#FFE29A` |

El trigo debe destacar respecto del pasto, pero no utilizar el tono más claro en todos los tallos. Las parcelas maduras alternan masas oscuras y claras para crear volumen.

### 3.5. Tierra y caminos

| Uso | Color | HEX |
|---|---|---|
| Sombra | Tierra oscura | `#744B35` |
| Sombra media | Marrón camino | `#91603F` |
| Base | Tierra cálida | `#B47A4D` |
| Luz | Tierra seca | `#D39A65` |
| Polvo / grava | Beige tierra | `#E4BD87` |

Los caminos deben tener contraste suficiente contra el pasto y un borde irregular. No necesitan una línea oscura perfecta alrededor de todo el recorrido.

### 3.6. Madera y construcciones

| Uso | Color | HEX |
|---|---|---|
| Sombra profunda | Madera oscura | `#51362C` |
| Sombra | Madera tostada | `#704833` |
| Base | Madera cálida | `#95613D` |
| Luz | Madera clara | `#BB8755` |
| Brillo | Madera soleada | `#D9AB70` |

Usar la misma familia para molino, granero, cercos, carteles, cajas y puertas. Los edificios pueden tener acentos de color propios, pero deben seguir pareciendo construidos con materiales compartidos.

### 3.7. Piedra, metal y harina

| Material / uso | HEX |
|---|---|
| Piedra sombra | `#58645F` |
| Piedra base | `#788579` |
| Piedra luz | `#A9AE98` |
| Metal oscuro | `#47545A` |
| Metal base | `#71818A` |
| Metal luz | `#B1C1C0` |
| Harina sombra | `#BBAE91` |
| Harina base | `#E4D7B9` |
| Harina luz | `#FFF0D4` |

El metal debe ser un acento frío y limitado. La harina y la paja se diferencian por textura y forma, no solo por color.

## 4. Reglas de color

- Usar entre 2 y 4 tonos por material; no sombrear cada objeto con una paleta distinta.
- Mantener un máximo orientativo de 16–24 colores visibles en una composición pequeña, compartiendo tonos entre materiales.
- Reservar los tonos más claros para puntos de luz, bordes expuestos y objetos importantes.
- Evitar saturar al máximo el pasto y el trigo al mismo tiempo.
- El camino debe ser fácil de seguir sin usar flechas.
- Los personajes deben separarse del fondo por silueta y valor, no solamente por un contorno grueso.
- Los objetos interactivos pueden tener un pequeño acento de luz o una forma distintiva, pero no un halo permanente.

## 5. Luz y sombras

**Dirección propuesta:** luz principal desde arriba a la izquierda.

- Las superficies superiores reciben luz.
- Las caras orientadas hacia abajo/derecha reciben sombra.
- Los objetos apoyados en el suelo tienen una sombra corta hacia abajo/derecha.
- Las sombras mantienen el tono cálido del material; evitar negro puro.
- No usar sombras borrosas ni gradientes suaves que destruyan el pixel art.
- Los interiores de cobertizos, aleros y bases de edificios pueden ser más oscuros, siempre dejando claro dónde se puede caminar.

La luz debe ser consistente en las cuatro pantallas. Los cambios de clima o de hora del día quedan fuera de esta primera región.

## 6. Textura y agrupación de píxeles

La calidad debe provenir de grupos de píxeles deliberados:
- Siluetas limpias y escalonadas.
- Luces y sombras agrupadas, no ruido de píxeles sueltos.
- Detalles pequeños colocados donde explican un material o una función.
- Bordes coherentes y sin líneas de un píxel innecesarias en todos los contornos.
- Repetición de patrones con variaciones de forma y orientación.

Evitar:
- Filtros de pixelado sobre ilustraciones de alta resolución como solución final.
- Texturas generadas con ruido aleatorio por toda la superficie.
- Antialiasing borroso o escalado fraccionario.
- Mezclar sprites con diferente densidad de detalle.
- Dibujar cada brizna de trigo individualmente.

El escalado del pixel art debe utilizar vecino más cercano (*nearest neighbor*) y factores enteros cuando la plataforma lo permita.

## 7. Escala relativa

Las dimensiones siguientes son proporciones visuales de partida, no dimensiones finales de archivo:

| Elemento | Altura o huella orientativa |
|---|---|
| Personaje controlable | 1,2–1,4 unidades de tile de alto |
| NPC adulto | 1,2–1,5 unidades de tile de alto |
| Babosa de Queso | 0,8–1,0 de alto; 1,0–1,3 de ancho |
| Arbusto bajo | 0,5–0,9 unidades |
| Árbol mediano | 2,5–3,5 unidades de alto |
| Cerco | 0,5–0,8 unidades de alto visible |
| Molino | 5–7 unidades de alto visual |
| Granero | 4–5 unidades de alto visual |

Un edificio puede ocupar visualmente varias filas, pero la colisión solo debe cubrir la base y las paredes. Los árboles deben tener un punto de apoyo en el tronco para ordenar correctamente el dibujo del jugador delante o detrás.

## 8. Diseño de materiales

### Pasto
- Manchas amplias y suaves.
- Pequeñas variaciones de tono y dirección.
- No introducir puntos brillantes por toda la superficie.

### Trigo
- Tallos agrupados en abanicos o mechones.
- Diferencia visible entre cultivo alto y bajo.
- Bordes orgánicos y huecos que permitan leer caminos.

### Tierra
- Grupos irregulares de piedra o polvo.
- Variaciones sutiles, evitando caminos completamente lisos.
- No confundir el borde del camino con una colisión.

### Madera
- Vetas cortas y estructurales.
- Contraste en vigas, uniones y bordes.
- No llenar toda la superficie de rayas.

### Piedra
- Planos grandes con una o dos grietas.
- Bordes irregulares y sombra inferior.
- No agregar textura fina que se confunda con el suelo.

## 9. Personajes dentro del escenario

- El jugador y los NPCs deben tener silueta legible sobre pasto, camino y madera.
- Bruno Trigal usa ropa de trabajo en tonos que contrasten con trigo y madera; evitar vestirlo completamente de dorado o marrón.
- La Babosa de Queso necesita una silueta ancha y clara, con el queso legible en el material y no solo en su color.
- La escala del enemigo no debe cambiar al entrar en combate; la pantalla de batalla puede adaptar el tamaño de presentación mediante composición, no deformación.
- Las criaturas no deben compartir la misma sombra, brillo u ojos por accidente: conservar sus fichas maestras.

## 10. Composición de las cuatro pantallas

### Camino de los Molinos
La ruta de tierra es el foco. Mantener bordes simples y mostrar la salida al norte. Cartel y cercos aportan identidad, pero no deben estrechar el recorrido.

### Campos del Viento
Las parcelas doradas enmarcan un camino verde/tierra fácil de leer. El molino aparece como referencia de distancia con menos detalle y contraste. La Babosa debe destacar como forma separada del cultivo.

### Molino Alto
El molino es el punto focal. La plaza debe quedar despejada alrededor de Bruno. No colocar sacos, cercos o props delante del punto donde el jugador necesita hablar con él.

### Granero del Viento
La madera y la paja dominan. El pasador debe ser visible una vez que la misión está activa. Los fardos crean composición y obstáculo, pero no deben ocultar el objeto ni bloquear el paso por sorpresa.

## 11. UI y elementos interactivos

Aunque la exploración tenga más elementos que el combate, mantener una presentación limpia:
- Un indicador contextual pequeño junto al personaje u objeto cercano.
- Caja de diálogo compacta.
- No dejar nombres y descripciones flotando sobre todos los objetos.
- El objeto de misión se distingue por silueta o ubicación; el brillo solo se usa de forma breve al estar cerca.
- Los textos usan el mismo lenguaje tipográfico y de marcos que la interfaz principal.
- Evitar paneles laterales permanentes durante la exploración.

## 12. Checklist visual antes de aprobar un asset

- ¿Pertenece a la paleta de materiales definida?
- ¿Tiene la misma dirección de luz?
- ¿Mantiene la perspectiva superior 3/4?
- ¿Su escala coincide con los demás elementos?
- ¿La silueta se reconoce en tamaño real?
- ¿Los grupos de píxeles son deliberados?
- ¿Se distingue del fondo sin contorno excesivo?
- ¿La colisión, si existe, coincide con su base?
- ¿Tiene un nombre e identificador consistentes?
- ¿Cuenta con referencia, fuente y licencia registradas?

## 13. Qué no se fija aún

- Resolución interna del juego.
- Tamaño del tile en píxeles.
- Dimensión final de los sprites.
- Paleta global definitiva para todas las regiones.
- Paleta de combate y UI definitiva.
- Formato final de atlas/spritesheets.
- Herramienta final de dibujo.

La guía se valida montando una pantalla de prueba con el personaje, un árbol, un tramo de camino, un grupo de trigo, un edificio y un objeto interactivo. Ajustar la paleta en contexto antes de producir el resto.

## 14. Relación con otros documentos

- [Dirección artística](07-art-direction.md)
- [Tileset modular — Tierras de Trigo](29-wheatlands-modular-tileset.md)
- [Planos de pantalla — Tierras de Trigo](28-wheatlands-screen-layouts.md)
- [Pipeline de producción de arte](13-art-production-pipeline.md)
- [Biblia de especies y criaturas](20-species-and-creature-bible.md)
- [Plan de prototipo y pruebas](14-prototype-test-plan.md)
