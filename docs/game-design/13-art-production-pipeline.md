# DENTOPIA — Producción de arte y pipeline de assets

**Versión:** 0.1  
**Estado:** propuesta de producción para desarrollo individual

---

## 1. Objetivo

Crear una producción visual consistente, económica y organizada. El objetivo no es hacer la mayor cantidad de sprites posible, sino producir primero los recursos que permiten validar el combate y reutilizarlos a lo largo del juego.

## 2. Principios

- Pixel art real: los píxeles forman parte del diseño.
- Una misma criatura debe conservar proporciones y rasgos entre poses.
- No crear arte final antes de validar la escala en pantalla.
- Priorizar spritesheets y recursos reutilizables.
- Mantener archivos fuente editables.
- Registrar el origen y la licencia de cada recurso externo.
- Evitar depender de herramientas o servicios pagos.

## 3. Orden de producción

### Etapa 1 — Prueba visual
- Spaghetti: pose neutral, ataque y daño.
- Soldado Tomate: pose neutral y ataque.
- Una arena provisional.
- Los cinco símbolos.
- Un marco de rodillos.

### Etapa 2 — Personajes MVP
- Ravioli.
- Fusilli.
- Animaciones adicionales para Spaghetti.
- Enemigos restantes.
- Rey Albóndiga.

### Etapa 3 — Pulido
- Variaciones de expresiones.
- Efectos de combos.
- Animaciones de victoria y derrota.
- Detalles ambientales.
- Transiciones y UI final.

## 4. Ficha maestra por personaje

Cada criatura debe tener un documento o imagen de referencia con:
- Nombre y especie.
- Silueta aprobada.
- Paleta principal y de sombras.
- Proporciones.
- Rasgos faciales.
- Accesorios.
- Vista frontal o de combate.
- Poses de animación.
- Escala relativa frente a otras criaturas.
- Lista de cambios aprobados.

Las nuevas poses deben comparar con esta referencia para evitar cambios accidentales de diseño.

## 5. Animaciones mínimas

| Animación | Objetivo |
|---|---|
| Idle | Mantener al personaje vivo visualmente |
| Anticipación | Preparar un movimiento |
| Ataque | Comunicar ofensiva |
| Daño | Mostrar recepción de impacto |
| Defensa | Mostrar bloqueo o protección |
| Victoria | Recompensar el resultado |
| Derrota | Cerrar el combate |

Para el primer prototipo, solo hacen falta Idle, Ataque y Daño para ambos personajes. Las demás se agregan cuando el loop esté aprobado.

## 6. Producción de símbolos

Los cinco símbolos deben diseñarse como una familia:
- Espada.
- Escudo.
- Fuego.
- Corazón.
- Estrella.

Cada símbolo requiere:
- Versión normal.
- Versión resaltada.
- Versión de activación o impacto, si aporta legibilidad.
- Silueta legible en la ventana del rodillo.

Se debe probar cada icono en el tamaño real de uso, no solo ampliado.

## 7. Escenario modular

Para el MVP, la arena puede componerse de capas:
- Cielo o fondo lejano.
- Arquitectura o paisaje intermedio.
- Elementos laterales.
- Piso de combate.
- Decoración animada reutilizable.

El fondo no debe tener más contraste que los personajes ni competir con el HUD.

## 8. Organización de archivos

Estructura orientativa:

```
assets/
  characters/
    spaghetti/
      reference/
      sprites/
      animations/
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
- Sufijos claros para estado o animación.

Ejemplo:
- `spaghetti-idle`
- `spaghetti-attack`
- `tomato-soldier-damage`
- `symbol-sword`
- `reel-frame-main`

## 9. Herramientas y recursos

Se pueden evaluar editores 2D gratuitos o de código abierto para dibujar, ajustar píxeles y organizar spritesheets. La elección debe basarse en:
- Exportación transparente.
- Control de paleta.
- Edición cuadro por cuadro.
- Organización de capas.
- Exportación de spritesheets.
- Facilidad de uso sin una instalación compleja.

La generación de imágenes puede ayudar a crear referencias visuales o explorar ideas. Sin embargo, una imagen generada no garantiza consistencia entre cuadros ni un spritesheet utilizable. Las poses y los píxeles finales deben revisarse y corregirse.

## 10. Licencias y procedencia

Mantener un archivo de créditos o registro de assets:
- Nombre del recurso.
- Autor o fuente.
- URL de origen.
- Licencia.
- Cambios realizados.
- Uso dentro del juego.

No incluir en el juego recursos con licencias incompatibles ni copiar sprites, personajes o interfaces de otros títulos.

## 11. Revisión de calidad

Antes de aprobar un recurso:
- ¿Se reconoce a tamaño real?
- ¿Mantiene el diseño aprobado?
- ¿Tiene píxeles y contornos consistentes?
- ¿Se distingue del fondo?
- ¿Funciona junto a la interfaz?
- ¿La animación se ve fluida y no cambia la anatomía?
- ¿Se sabe de dónde proviene y qué licencia tiene?

## 12. Regla de producción

No dibujar veinte criaturas antes de probar dos. La primera arena con Spaghetti, Soldado Tomate y tres rodillos es la prueba de calidad y escala para el resto del proyecto.
