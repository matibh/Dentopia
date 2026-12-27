# 29. Tileset modular — Tierras de Trigo

**Estado:** propuesta de producción de arte  
**Versión:** 0.1  
**Fecha:** 27 de diciembre de 2026  
**Dependencia:** [Planos de pantalla — Tierras de Trigo](28-wheatlands-screen-layouts.md)

Este documento define el kit de piezas gráficas necesario para construir las cuatro pantallas de las Tierras de Trigo. La meta es crear un conjunto pequeño y reutilizable de terrenos, caminos, bordes, vegetación, construcciones y objetos, en lugar de dibujar cada pantalla como una ilustración independiente.

El estilo sigue la dirección elegida para DENTOPIA: **pixel art moderno, detallado, colorido y legible**. Los assets son propuestas de producción; todavía no se fija el tamaño en píxeles de cada tile ni la resolución del juego.

## 1. Objetivo del tileset

El tileset debe permitir construir:

1. Camino de los Molinos.
2. Campos del Viento.
3. Molino Alto.
4. Granero del Viento.

Con el mismo kit también se deben poder crear variaciones pequeñas de esas zonas sin dibujar nuevamente cada elemento.

### Principios

- Construir escenarios con piezas repetibles y algunos objetos grandes ensamblados.
- Variar el suelo y la vegetación para evitar patrones de tablero.
- Mantener las rutas principales fáciles de leer.
- Separar claramente decoración, colisión e interacción.
- Reutilizar árboles, cercos, sacos, herramientas y materiales en otras regiones cuando corresponda.
- Evitar detalles decorativos que no se distingan al tamaño real de juego.
- Diseñar primero el conjunto mínimo y sumar variantes solo cuando se vea repetitivo.

## 2. Lo que todavía no se define

La grilla lógica de los planos es de 24×14 unidades por pantalla, pero esas unidades no establecen la resolución de imagen.

Quedan pendientes:
- Tamaño de píxel de cada tile: no decidir todavía entre 16×16, 24×24, 32×32 u otra medida.
- Resolución interna del juego.
- Relación de aspecto definitiva.
- Escala exacta del personaje frente al escenario.
- Formato final de atlas, spritesheet o archivos individuales.
- Motor y formato de tilemap.

El arte debe mantener una proporción coherente entre piezas, pero no se debe generar el lote final hasta validar una escena de prueba.

## 3. Familias del tileset

### 3.1. Suelo y terreno

| ID | Pieza | Variantes iniciales | Uso |
|---|---|---:|---|
| GR-01 | Pasto base | 1 | Suelo principal de las zonas exteriores |
| GR-02 | Pasto con detalle | 3 | Variaciones pequeñas de textura |
| GR-03 | Manchas de tierra | 3 | Desgaste irregular en zonas transitadas |
| GR-04 | Tierra de camino | 2 | Base del sendero |
| GR-05 | Borde pasto/tierra | Set modular | Unir el camino con el campo sin cortes rectos repetitivos |
| GR-06 | Tierra compactada | 2 | Entradas, plaza del molino y sectores de trabajo |
| GR-07 | Huellas o marcas | 2 | Acentos decorativos, no navegación obligatoria |

El suelo base no debe tener contraste alto. El jugador, las criaturas y los objetos interactivos deben destacarse sobre él.

### 3.2. Caminos y transiciones

El camino principal debe poder trazarse sin pintar una textura completa distinta para cada pantalla.

Piezas necesarias:
- Tramo recto horizontal.
- Tramo recto vertical.
- Esquina interior.
- Esquina exterior.
- Unión en T.
- Cruce.
- Borde irregular de tierra.
- Entrada ensanchada a Molino Alto.
- Entrada secundaria al Granero.
- Umbral de salida de zona.

Se recomienda que las transiciones pasto/tierra se resuelvan con un pequeño conjunto de bordes y esquinas conectables. La implementación puede usar autotiling o colocación manual; esa decisión depende del motor.

**Regla visual:** el sendero tiene que leerse como una superficie continua, no como una línea fina pintada sobre el césped.

### 3.3. Trigo y cultivos

| ID | Pieza | Variantes iniciales | Colisión |
|---|---|---:|---|
| WH-01 | Grupo bajo de trigo | 2 | No |
| WH-02 | Grupo alto de trigo | 3 | Sí, según ubicación |
| WH-03 | Borde de cultivo | 2 | Sí |
| WH-04 | Parcela madura | 2 | Sí, como zona no caminable |
| WH-05 | Rastrojo o cultivo cortado | 2 | No |
| WH-06 | Paja suelta | 2 | No |

Los campos deben combinar parcelas de trigo y huecos visibles. Evitar una pared continua de cultivo que encierre al jugador o esconda los caminos.

Los cultivos altos se agrupan en manchas grandes para que no haya que dibujar cientos de tallos individuales. Se puede variar la orientación o el patrón de los grupos para reducir repeticiones evidentes.

### 3.4. Cercos y límites

| ID | Pieza | Función |
|---|---|---|
| FC-01 | Cerco recto horizontal | Borde de campo o camino |
| FC-02 | Cerco recto vertical | Borde lateral |
| FC-03 | Esquina de cerco | Cambiar dirección |
| FC-04 | Poste aislado | Final de tramo o soporte |
| FC-05 | Cerco roto | Variante ambiental sin abrir una salida jugable |
| FC-06 | Portón cerrado | Bloqueo visual y físico |
| FC-07 | Portón abierto | Estado desbloqueado del atajo |

Las piezas de cerco deben conectarse con continuidad de altura y perspectiva. El portón cerrado y abierto deben conservar el mismo marco y ubicación para cambiar de estado sin mover el mapa.

### 3.5. Vegetación, piedras y elementos naturales

Kit inicial:
- Arbusto bajo: 2 variantes.
- Árbol mediano: 2 siluetas.
- Árbol pequeño o joven: 1 variante.
- Piedra pequeña: 3 variantes.
- Roca mediana: 2 variantes.
- Grupo de flores silvestres: 3 variantes.
- Tocón o rama caída: 2 variantes.
- Hierba ornamental baja: 2 variantes.

Los árboles y rocas medianas funcionan como objetos de escenario con punto de apoyo y colisión propios, no como simples tiles de suelo.

No sumar docenas de flores o plantas distintas. Las variantes de color y posición pueden aportar variedad con pocas piezas base.

### 3.6. Objetos de ambiente y ruta

| ID | Objeto | Uso |
|---|---|---|
| PR-01 | Cartel de madera | Indica Molino Alto |
| PR-02 | Poste de ruta | Señal ambiental en cruces |
| PR-03 | Mojón de caravanas | Secreto opcional de Campos del Viento |
| PR-04 | Carretilla | Decoración del camino o del molino |
| PR-05 | Barril | Exterior de depósitos y cobertizos |
| PR-06 | Caja de madera | Decoración de trabajo |
| PR-07 | Saco de harina | Decoración; puede agruparse en pilas |
| PR-08 | Herramientas de molino | Ambientación del asentamiento |
| PR-09 | Montón de paja | Ambientación del granero |
| PR-10 | Cubo o recipiente | Detalle secundario |

Los objetos deben tener una escala consistente. No usar cada caja o saco como tile de suelo; tratarlos como props colocables con una posición y, cuando corresponda, una colisión independiente.

## 4. Construcciones como prefabs modulares

Los edificios principales no deben componerse de cientos de tiles diminutos si se pueden reutilizar como conjuntos grandes. La propuesta es combinar una base gráfica o prefab de edificio con puertas, techos, ventanas y accesorios reemplazables.

### 4.1. Molino Alto

Piezas necesarias:
- Base del edificio del molino.
- Techo y estructura de madera.
- Puerta principal.
- Ventanas.
- Rueda/aspas en estado inmóvil.
- Aspas en dos o tres orientaciones alternativas para simular movimiento mediante cambios de imagen.
- Sacos y herramientas de trabajo como props independientes.

**Huella provisional en el mapa:** aproximadamente 6×4 unidades lógicas para la base, de acuerdo con el plano del documento 28. La parte visual del techo y las aspas puede sobresalir de la huella de colisión.

Las aspas no deben tener colisión. El cuerpo del molino sí.

Estados:
- **Antes de reparar:** aspas detenidas.
- **Después de reparar:** alternancia breve entre orientaciones de aspas, sin necesitar una spritesheet larga.

### 4.2. Granero del Viento

Piezas necesarias:
- Fachada/base del granero.
- Techo de madera o paja.
- Puerta o abertura del cobertizo.
- Ventana pequeña o respiradero.
- Fardos de heno en 2 o 3 agrupaciones.
- Pila de herramientas.
- Portón del atajo.

**Huella provisional:** alrededor de 10×8 unidades lógicas para el conjunto de edificio y entorno inmediato según el plano. La colisión real debe cubrir únicamente paredes, postes y objetos sólidos, no toda la ilustración.

No hace falta diseñar un interior completo. La zona de recuperación del pasador puede estar al aire libre, junto al cobertizo.

### 4.3. Casas y depósitos menores

Para Molino Alto alcanza con:
- Una casa pequeña reutilizable.
- Un depósito o cobertizo pequeño.
- Variantes de puerta y ventana.
- Dos variantes de techo o fachada si el conjunto se repite.

No construir interiores para estas estructuras durante la primera prueba.

## 5. Objetos interactivos y estados

Estos objetos pertenecen al mundo, pero necesitan estados visuales que respondan a las acciones del jugador.

| ID | Objeto | Estados necesarios | Interacción |
|---|---|---|---|
| IN-01 | Cartel de camino | Normal | Leer |
| IN-02 | Mojón de caravanas | Normal / examinado opcional | Examinar |
| IN-03 | Bruno Trigal | Pose neutral / expresión al hablar | Conversar |
| IN-04 | Pasador de madera | En el suelo / recogido | Recoger |
| IN-05 | Portón del Granero | Cerrado / abierto | Atravesar cuando se habilita |
| IN-06 | Portón de Camino de los Molinos | Cerrado / abierto | Atravesar cuando se habilita |
| IN-07 | Molino | Aspas quietas / aspas girando | Cambio al completar la misión |

La Babosa de Queso es una criatura, no una pieza del tileset. Se produce como sprite de enemigo y se coloca sobre el mapa con una posición y un estado propios.

Bruno también es un sprite de personaje separado del tileset, aunque su posición y punto de interacción se definan en el mapa.

## 6. Paleta y materiales de la región

La región debe sentirse cálida, fértil y abierta. La paleta se organiza por familias; los tonos exactos y sus valores quedan para la hoja de estilo final.

| Familia | Aplicación | Criterio |
|---|---|---|
| Verdes de pasto | Suelo y vegetación baja | Variación moderada, sin competir con los cultivos |
| Dorados de trigo | Campos maduros | Color distintivo de la región, legible desde lejos |
| Marrones de tierra | Senderos y caminos | Contraste suficiente respecto al pasto |
| Maderas cálidas | Molino, granero, cercos y carteles | Mantener un material común |
| Beige y crema | Harina, paja y sacos | Separar visualmente los objetos de trabajo |
| Cielo azul suave | Fondos o espacios lejanos | Dar aire y profundidad sin saturar |

No aplicar un filtro de color uniforme a todos los sprites. Cada material debe conservar luces y sombras propias.

## 7. Capas de dibujo, colisión y orden visual

Cada asset debe indicar su comportamiento:

- **Ground:** suelo caminable.
- **Overlay:** detalle sobre el suelo, sin colisión.
- **Obstacle:** elemento que bloquea el movimiento.
- **Interactable:** objeto o puerta con acción.
- **Actor:** personaje o criatura independiente.
- **Foreground:** elemento que se dibuja por delante del jugador en una parte de su recorrido.

### Reglas de colisión

- Los edificios bloquean por su base y paredes.
- Los techos y aspas no generan colisión por toda su superficie visual.
- Los cultivos altos se agrupan en rectángulos o polígonos simples.
- Las flores y detalles bajos no bloquean.
- Los cercos bloquean salvo en aperturas explícitas.
- Los props sólidos grandes (rocas, cajas apiladas, fardos grandes) tienen una colisión ajustada a su base.
- Los objetos interactivos usan un área de interacción pequeña delante de ellos; no hace falta que el sprite completo sea una zona de activación.

En objetos altos, el punto de apoyo se coloca en la base. El orden de dibujo debe usar ese punto para que el personaje pueda pasar delante o detrás cuando corresponda.

## 8. Animación ambiental mínima

La preferencia del proyecto es reducir la cantidad de cuadros y resolver pequeños movimientos con código o cambios de estado.

Para las Tierras de Trigo:
- **Aspas del molino:** 2–3 orientaciones dibujadas que se alternan mediante código después de completar la misión.
- **Trigo:** como máximo dos estados visuales de inclinación; se pueden alternar solo en pequeños grupos.
- **Bandera del cartel o del molino:** 2 estados opcionales si se nota demasiado estática.
- **Árboles, rocas, edificios y props:** estáticos.
- **Partículas de polvo o polen:** opcionales y programadas; no requieren spritesheet grande.

No hacer que toda la vegetación se mueva a la vez. La animación ambiental debe ser sutil y no dificultar la lectura del mapa.

## 9. Organización de archivos propuesta

Mantener los recursos de la región separados de los personajes y del combate:

```text
assets/
  world/
    regions/
      wheatlands/
        terrain/
        paths/
        crops/
        fences/
        vegetation/
        props/
        buildings/
        interactables/
        foreground/
        source/
  characters/
    bruno-trigal/
  enemies/
    cheese-slug/
```

Nombres recomendados:
- Minúsculas.
- Guiones para separar términos.
- Prefijos estables por familia.
- Estado al final del nombre cuando haya variantes.

Ejemplos:
- `wheatlands-ground-grass-base`
- `wheatlands-path-dirt-straight`
- `wheatlands-crop-wheat-cluster-a`
- `wheatlands-fence-gate-closed`
- `wheatlands-fence-gate-open`
- `wheatlands-mill-blades-still`
- `wheatlands-mill-blades-turn-a`
- `wheatlands-mill-blades-turn-b`
- `wheatlands-marker-caravan`

El formato final de exportación (PNG individual, atlas o spritesheet) se decide al conocer el motor y el pipeline de mapas.

## 10. Paquete mínimo de producción

No hace falta producir todas las variantes antes de montar la primera pantalla. El primer paquete debe incluir:

### Bloque A — Navegación
- Pasto base.
- Tierra de camino.
- Bordes y esquinas pasto/tierra.
- Rectas, curvas y unión en T.
- Cerco recto, esquina y poste.
- Cartel de camino.

### Bloque B — Identidad regional
- Dos o tres agrupaciones de trigo.
- Árbol mediano.
- Arbustos.
- Piedras pequeñas y medianas.
- Flores silvestres.
- Mojón de caravanas.

### Bloque C — Asentamiento
- Molino Alto.
- Aspas quietas y orientaciones de movimiento.
- Casa pequeña.
- Depósito.
- Sacos y herramientas.

### Bloque D — Misión y atajo
- Granero del Viento.
- Fardos de heno.
- Pasador de madera.
- Portones cerrado y abierto.
- Pila de herramientas.

Con esos elementos se puede montar el blockout visual de las cuatro zonas. Las variantes extra se agregan solo cuando una prueba revele repetición evidente.

## 11. Presupuesto y control de alcance

No definir ahora un número rígido de sprites. El recuento real depende de cuántas variantes de terreno sean necesarias y de si los edificios se exportan como prefabs grandes o piezas separadas.

Mantener estos límites:
- No dibujar una textura distinta para cada pantalla.
- No construir el molino y el granero como interiores.
- No generar una animación larga para aspas o cultivos.
- No agregar props que no mejoren navegación, identidad o misión.
- No crear personajes ambientales con diálogo propio.
- No producir el arte final de las cinco regiones a la vez.

La prueba de Tierras de Trigo sirve para definir un estándar reutilizable para las demás regiones.

## 12. Criterios de aceptación del tileset

El kit está listo para usarse cuando:

- Se pueden construir las cuatro pantallas sin piezas dibujadas exclusivamente para un único rincón.
- Los caminos conectan sin huecos visuales.
- Los límites entre pasto, cultivos y tierra se leen claramente.
- La colisión coincide con la base real de edificios y props.
- Los portones se distinguen en estado cerrado y abierto.
- El molino puede cambiar de estado con pocas imágenes.
- Las zonas principales siguen siendo legibles al tamaño real de juego.
- El jugador y la Babosa no se confunden con la vegetación.
- El resultado mantiene coherencia de paleta, perspectiva, escala y agrupación de píxeles.
- Los archivos conservan su origen y licencia.

## 13. Relación con otros documentos

- [Dirección artística](07-art-direction.md)
- [Pipeline de arte](13-art-production-pipeline.md)
- [Primera región explorable: Tierras de Trigo](27-first-playable-region-wheatlands.md)
- [Planos de pantalla — Tierras de Trigo](28-wheatlands-screen-layouts.md)
- [Especies y criaturas](20-species-and-creature-bible.md)
- [Arquitectura técnica](12-technical-design.md)
