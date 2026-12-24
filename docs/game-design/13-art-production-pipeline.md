# DENTOPIA — Producción de arte y pipeline de assets

**Versión:** 0.2  
**Estado:** pipeline mínimo propuesto para desarrollo individual

---

## 1. Objetivo

Crear una producción visual consistente, económica y manejable por una sola persona. DENTOPIA no necesita decenas de cuadros por personaje: el combate utiliza posiciones fijas y movimientos puntuales.

El objetivo es producir pocas imágenes de calidad y aprovechar el motor para animar desplazamientos, impactos, rebotes y efectos.

## 2. Principio de producción

**Una imagen maestra + pocas poses clave + movimiento programado.**

No generar una imagen distinta para cada pequeño movimiento. Primero se crea una imagen base aprobada; después se producen solo las poses que realmente cambian la silueta o comunican una acción.

### Lo que se dibuja
- Pose neutral.
- Pose(s) de ataque.
- Pose de daño si la neutral no alcanza.
- Símbolos y efectos específicos que no puedan reutilizarse.

### Lo que se mueve por código
- Respiración o rebote mínimo.
- Avance y retroceso durante el ataque.
- Sacudida al recibir daño.
- Destello de impacto.
- Leve inclinación o giro.
- Efectos de escudo, fuego y curación.
- Animación de los rodillos.
- Rebote de victoria y transición de derrota.

## 3. Alcance mínimo de animación

| Recurso | Arte necesario | Solución de movimiento |
|---|---|---|
| Idle | 1 imagen neutral | pequeño rebote opcional por código |
| Ataque | 3 poses clave como objetivo inicial | desplazamiento y timing programados |
| Daño | 1 imagen alternativa opcional | sacudida, retroceso y destello |
| Defensa | sin pose nueva obligatoria | efecto de escudo |
| Victoria | sin pose nueva obligatoria | rebote breve |
| Derrota | sin pose nueva obligatoria | inclinación, caída simple o fade |
| Salto | sin spritesheet dedicado | movimiento vertical por código |

El objetivo es evitar spritesheets grandes. Un personaje puede funcionar inicialmente con una imagen neutral, dos o tres poses de ataque y, si hace falta, una pose de daño.

## 4. Orden de producción

### Etapa 1 — Prueba visual y jugable
- Spaghetti: imagen neutral.
- Spaghetti: tres poses de ataque.
- Spaghetti: una pose de daño si hace falta.
- Soldado Tomate: imagen neutral y una pose de ataque.
- Una arena provisional estática.
- Los cinco símbolos.
- Un marco de rodillos.

### Etapa 2 — Roster MVP
- Crear imagen neutral de Ravioli y Fusilli.
- Producir solo sus poses de ataque.
- Reutilizar el mismo lenguaje de impacto y efectos.
- Crear imágenes neutrales de enemigos restantes.
- Agregar poses especiales solo si la mecánica lo exige.
- Rey Albóndiga puede tener una pose de jefe y una pose de ataque distintiva.

### Etapa 3 — Pulido
- Corregir consistencia de sprites.
- Mejorar timing y transiciones.
- Agregar efectos puntuales de combos.
- Ajustar la interfaz.
- Incorporar detalles ambientales mínimos.

## 5. Ficha maestra por personaje

Cada criatura debe tener una referencia con:
- Nombre y especie.
- Silueta aprobada.
- Paleta principal y de sombras.
- Proporciones.
- Rasgos faciales.
- Accesorios.
- Pose neutral.
- Pose de ataque.
- Pose de daño, si existe.
- Escala relativa frente a otras criaturas.
- Lista de cambios aprobados.

Las nuevas poses deben compararse con esta referencia. No se aceptan cuadros que cambien accidentalmente ojos, proporciones, accesorios o colores.

## 6. Diseño de ataques con pocos cuadros

Un ataque puede sentirse completo con tres poses:
1. **Anticipación:** el personaje se prepara.
2. **Impacto:** adopta su pose más dinámica.
3. **Recuperación:** vuelve a una pose cercana a la neutral.

El motor puede completar el movimiento:
- Desplazar la imagen unos píxeles hacia adelante.
- Aplicar un pequeño squash al momento del impacto.
- Hacer una pausa breve en la pose de golpe.
- Regresar a la posición inicial.
- Reproducir un efecto reutilizable sobre el enemigo.

No necesitamos generar todas las posiciones intermedias.

## 7. Cómo resolver acciones sin nuevas poses

### Defensa
Mantener la imagen neutral. Mostrar un escudo, destello o marco protector por encima del personaje.

### Curación
Mantener la imagen neutral. Mostrar partículas o un icono de corazón que sube y desaparece.

### Fuego
Utilizar el mismo efecto de fuego reutilizable. No diseñar una animación nueva de cuerpo para cada criatura.

### Crítico o combo
Cambiar el efecto, el texto y el sonido. La criatura puede usar su pose de ataque habitual.

### Salto
Si una habilidad requiere un salto, utilizar la pose de ataque o neutral y mover el sprite verticalmente con una curva de desplazamiento. Solo crear poses adicionales si la acción queda visualmente pobre.

### Victoria y derrota
En la primera versión se resuelven mediante movimientos programados y efectos. No necesitan secuencias exclusivas por personaje.

## 8. Producción de símbolos

Los cinco símbolos deben diseñarse como una familia:
- Espada.
- Escudo.
- Fuego.
- Corazón.
- Estrella.

Cada símbolo requiere:
- Una imagen base.
- Una variante resaltada si mejora la lectura.
- Efecto de activación reutilizable, cuando corresponda.

No crear una spritesheet de movimiento para cada símbolo. La animación de los rodillos y el feedback se realiza por código.

## 9. Escenario modular

Para el MVP, la arena puede componerse de capas mayormente estáticas:
- Cielo o fondo lejano.
- Arquitectura o paisaje intermedio.
- Elementos laterales.
- Piso de combate.
- Uno o dos detalles animados discretos, solo si aportan vida.

El fondo no debe tener más contraste que los personajes ni competir con el HUD.

## 10. Organización de archivos

Estructura orientativa:

```
assets/
  characters/
    spaghetti/
      reference/
      neutral/
      attack/
      hurt/
    ravioli/
    fusilli/
  enemies/
    tomato-soldier/
    cheese-slug/
    pepper-goblin/
    king-meatball/
  reels/
    frames/
    symbols/
    effects/
  backgrounds/
    arena/
  ui/
    buttons/
    panels/
    icons/
  audio/
    music/
    sfx/
```

Nombres recomendados:
- Minúsculas.
- Guiones para separar palabras.
- Identificadores estables.
- Sufijos claros para estado o pose.

Ejemplo:
- `spaghetti-neutral`
- `spaghetti-attack-anticipation`
- `spaghetti-attack-impact`
- `spaghetti-hurt`
- `tomato-soldier-neutral`
- `symbol-sword`
- `reel-frame-main`

## 11. Herramientas y recursos

Se pueden evaluar editores 2D gratuitos o de código abierto para dibujar y ajustar píxeles. La herramienta debe facilitar:
- Transparencia.
- Control de paleta.
- Ajuste de pocos cuadros.
- Exportación PNG.
- Spritesheets cuando hagan falta.

La generación de imágenes puede ayudar a crear referencias o poses iniciales. Sin embargo, cada pose debe compararse con la imagen maestra, y los bordes y píxeles deben corregirse antes de utilizarla.

No se necesita un generador automático de esqueletos, rigging 2D ni modelos 3D para el pipeline mínimo.

## 12. Licencias y procedencia

Mantener un archivo de créditos o registro de assets:
- Nombre del recurso.
- Autor o fuente.
- URL de origen.
- Licencia.
- Cambios realizados.
- Uso dentro del juego.

No incluir recursos con licencias incompatibles ni copiar sprites, personajes o interfaces de otros títulos.

## 13. Revisión de calidad

Antes de aprobar un recurso:
- ¿Se reconoce a tamaño real?
- ¿Mantiene la imagen maestra?
- ¿Conserva proporciones y paleta?
- ¿Se distingue del fondo?
- ¿La pose comunica una acción clara?
- ¿El movimiento programado se ve natural?
- ¿Se sabe de dónde proviene y qué licencia tiene?

## 14. Regla de producción

No producir animaciones completas para cada estado. Primero crear Spaghetti y Soldado Tomate con pocas poses, probarlos dentro del combate y utilizar el mismo sistema para el resto del elenco.
