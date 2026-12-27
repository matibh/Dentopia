# DENTOPIA — Roadmap de desarrollo 2027

**Versión:** 0.1  
**Estado:** planificación inicial; depende de la disponibilidad semanal

---

## 1. Enfoque

El desarrollo está pensado para una persona. El cronograma se organiza por hitos y entregables, no como una promesa de fechas exactas.

La prioridad es reducir incertidumbre:
1. Definir el juego y la dirección 3D.
2. Construir el Model Studio y aprobar los modelos principales.
3. Validar la escena y la cámara de combate 3D.
4. Implementar y validar el combate manual con rodillos.
5. Producir el contenido mínimo, pulir y publicar.

## 2. Etapa 0 — Preproducción

**Objetivo:** llegar a un diseño suficientemente claro para comenzar a programar.

Entregables:
- Visión y pilares.
- MVP y lista de exclusiones.
- Loop principal.
- Primera definición de combate.
- Roster inicial.
- Lore mínimo.
- Dirección artística.
- Decisiones técnicas abiertas.

**Criterio de salida:** las preguntas esenciales están documentadas y el prototipo puede implementarse sin inventar reglas sobre la marcha.

## 3. Etapa 1 — Modelos 3D principales

**Objetivo:** crear y aprobar las identidades maestras antes de producir el resto del arte.

Entregables:
- DENTOPIA 3D Model Studio funcional en GitHub Pages.
- Spaghetti con variantes comparables e historial de iteraciones.
- Soldado Tomate como segundo modelo.
- Prueba de escala, cámara, materiales y lectura conjunta.
- Exportaciones GLB y backups JSON.

**Criterio de salida:** ambos modelos están aprobados y funcionan juntos en una escena de prueba.

## 4. Etapa 2 — Prototipo técnico

**Objetivo:** demostrar que los rodillos y el combate funcionan con dos modelos 3D.

Entregables:
- Escena de combate temporal.
- Una criatura.
- Un enemigo.
- Tres rodillos.
- Cinco símbolos.
- Estados de turno.
- Resultado, daño, defensa y curación.
- Victoria y derrota.

**Criterio de salida:** se puede jugar un combate de principio a fin y repetirlo.

## 5. Etapa 3 — Validación del sistema

**Objetivo:** decidir cómo funciona el timing y qué control tiene el jugador.

Entregables:
- Variantes de detención.
- Comparación de ventana temporal y control por recursos.
- Pruebas de legibilidad.
- Ajuste de probabilidades.
- Patrones del primer enemigo.
- Primeras observaciones de jugadores.

**Criterio de salida:** se elige una variante de rodillos con razones documentadas.

## 6. Etapa 4 — Vertical slice

**Objetivo:** tener una porción corta del juego que represente su calidad final aproximada.

Entregables:
- Spaghetti con arte y animaciones básicas.
- Soldado Tomate con arte y patrón.
- Arena principal.
- HUD.
- Rodillos y símbolos con arte final o casi final.
- Sonidos temporales o iniciales.
- Combate completo y pulido.

**Criterio de salida:** una batalla sirve como muestra real del producto.

## 7. Etapa 5 — Contenido del MVP

**Objetivo:** ampliar el vertical slice sin cambiar su núcleo.

Entregables:
- Ravioli.
- Fusilli.
- Babosa de Queso.
- Duende de Pimienta, si se mantiene en el alcance.
- Rey Albóndiga.
- Mejoras entre combates.
- Recorrido del Campeonato del Caldero.
- Tutorial y pantallas de resultado.

**Criterio de salida:** el recorrido corto se completa de inicio a fin.

## 8. Etapa 6 — Pulido y publicación

**Objetivo:** preparar una versión pública estable.

Entregables:
- Balance.
- Corrección de errores.
- Controles y escalado.
- Audio.
- Tutorial revisado.
- Créditos y licencias.
- Build final.
- Página o presentación del juego.
- Registro de feedback.

**Criterio de salida:** una persona externa puede jugar sin instrucciones del desarrollador.

## 8. Secuencia mensual orientativa

La secuencia siguiente sirve como mapa de trabajo para 2027. Debe ajustarse a las horas reales disponibles y a lo que revelen las pruebas.

| Periodo orientativo | Foco |
|---|---|
| Enero | Cerrar la identidad visual 3D y terminar Spaghetti |
| Febrero | Modelar Soldado Tomate y validar la escena de combate |
| Marzo | Implementar el prototipo manual de rodillos en 3D |
| Abril | Experimentos de timing, control y balance |
| Mayo | Vertical slice y pruebas externas iniciales |
| Junio | Incorporar segunda y tercera criatura |
| Julio | Enemigos, jefe y progresión de partida |
| Agosto | Recorrido completo, tutorial, sonido y pulido |
| Septiembre | Pruebas externas y correcciones |
| Octubre en adelante | Margen para re-trabajo, contenido faltante o lanzamiento inicial |

Este calendario no garantiza una fecha de publicación. Si el combate necesita cambios importantes, se debe mover el contenido y no saltar la validación.

## 9. Riesgos de cronograma

- Demasiado tiempo en arte antes de validar el combate.
- Cambiar de motor después de construir sistemas.
- Agregar especies y regiones sin necesidad.
- Intentar resolver timing, economía y progresión al mismo tiempo.
- Hacer animaciones demasiado complejas para el alcance.
- No probar el juego con otras personas.

## 10. Regla de producción

Cada etapa debe terminar con algo ejecutable o verificable. No pasar meses acumulando documentos sin una prueba jugable, ni construir contenido antes de cerrar la mecánica que lo sostiene.

## 11. Próximo hito inmediato

Completar el modelo maestro de Spaghetti en [DENTOPIA 3D Model Studio](https://matibh.github.io/Dentopia/model-studio/), comparando y documentando varias versiones antes de aprobarlo. Después se modela Soldado Tomate y recién entonces se integra la primera escena de combate 3D con rodillos.
