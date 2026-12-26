# DENTOPIA — Progresión y recompensas

**Versión:** 0.1  
**Estado:** propuesta para el MVP

---

## 1. Objetivo de progresión

La progresión debe hacer que cada encuentro tenga consecuencias positivas para el siguiente. El jugador no debería sentir que pelea solamente para ver otra pantalla de combate: cada victoria debe abrir una decisión o una mejora.

Para el MVP se prioriza la progresión **dentro de una partida**. La progresión permanente entre partidas, la economía extensa y el coleccionismo avanzado quedan para después.

## 2. Dos capas de progresión

### Progresión de recorrido
Ocurre dentro de una partida del Campeonato del Caldero:
- Se derrota un enemigo.
- Se recibe una recompensa.
- Se elige una mejora.
- La mejora permanece durante el resto del recorrido.
- El siguiente rival presenta un nuevo desafío.

Esta es la capa obligatoria para el MVP.

### Progresión permanente
Podría incluir criaturas desbloqueadas, entradas en una colección, cosméticos o récords. No es necesaria para demostrar que el combate funciona.

Para la primera versión de prueba, las tres criaturas candidatas pueden estar disponibles desde el menú de selección. No hace falta implementar reclutamiento, rarezas, probabilidades de obtención ni guardado complejo.

## 3. Recompensas después de un combate

La pantalla de recompensa debe ser breve y fácil de leer.

Flujo propuesto:
1. Mostrar victoria y rival derrotado.
2. Entregar una recompensa simple.
3. Presentar dos opciones de mejora.
4. Mostrar claramente qué cambia cada opción.
5. Confirmar la elección.
6. Continuar al siguiente encuentro.

La primera versión puede ofrecer una mejora garantizada por victoria. No se necesita una tienda ni varias monedas.

## 4. Categorías de mejora

Las mejoras deben modificar una parte comprensible del sistema.

### A. Potencia
Aumenta el efecto de un símbolo.
- Espada más fuerte.
- Escudo más resistente.
- Corazón con mayor recuperación.

### B. Afinidad
Modifica la distribución de símbolos de un rodillo.
- Más presencia de un símbolo.
- Menor presencia de otro.
- Mejor oportunidad de obtener una combinación concreta.

La afinidad debe cambiar probabilidades de manera transparente. No debe ocultar una alteración de resultados después de que el jugador detuvo el rodillo.

### C. Combo
Mejora el bonus por una combinación.
- Triple espada con mayor potencia.
- Triple escudo que también devuelve una pequeña ventaja.
- Triple estrella con una versión mejorada de la habilidad.

### D. Supervivencia
Aumenta la capacidad de aguantar.
- Pequeño aumento de vida máxima.
- Protección inicial limitada.
- Recuperación puntual al comenzar un encuentro.

### E. Control
En una etapa posterior, puede habilitar una repetición adicional o una herramienta de control. No debe agregarse hasta validar que la mecánica base necesita esa capa.

## 5. Seis mejoras iniciales candidatas

La siguiente lista sirve como primer contenido de prueba. Los nombres, valores y efectos pueden cambiar.

| Mejora | Efecto conceptual | Categoría |
|---|---|---|
| Filo de trigo | La espada gana potencia | Potencia |
| Corteza firme | El escudo protege más | Potencia |
| Salsa ardiente | El fuego añade daño | Potencia |
| Relleno extra | El corazón recupera más vida | Supervivencia |
| Afinidad al dente | Aumenta la presencia de espada | Afinidad |
| Estrella guía | Refuerza la habilidad especial | Combo |

No es necesario que todas estén disponibles en cada elección. El juego puede presentar dos opciones compatibles con la criatura utilizada.

## 6. Reglas para que una mejora sea buena

Cada mejora debe cumplir:
- Cambiar una decisión o un resultado futuro.
- Poder explicarse en una frase.
- Tener una representación visual.
- Ser útil sin ser obligatoria.
- No invalidar una criatura o una estrategia.
- No depender de información oculta.

Evitar mejoras del tipo "+1 a todo" como única recompensa; las mejoras deben ayudar a crear estilos.

## 7. Economía

**Fuera del primer prototipo:** monedas, tienda, precios, vendedores y economía persistente.

Si una tienda se incorpora después:
- Usar una sola moneda al principio.
- Mostrar el costo antes de comprar.
- Evitar consumibles que hagan el juego imposible de balancear.
- No introducir apuestas ni dinero real.
- No convertir los rodillos en una mecánica de casino: el giro es una acción de combate, no una apuesta económica.

## 8. Derrota y pérdida

Para el MVP:
- La derrota termina el recorrido actual.
- Las mejoras temporales del recorrido se reinician.
- No se elimina una criatura de forma permanente.
- No se borran registros o contenido desbloqueado.
- El jugador puede volver a intentar con otra criatura.

La muerte permanente fue parte de una idea o prototipo anterior, pero no se considera una regla del nuevo MVP.

## 9. Repetición y rejugabilidad

Las razones iniciales para repetir son:
- Probar otra criatura.
- Buscar una combinación distinta.
- Comparar mejoras.
- Aprender los patrones enemigos.
- Superar el recorrido con menos errores.

No se necesita generar mapas infinitos ni crear cientos de mejoras para ofrecer una segunda partida interesante.

## 10. Posibles capas futuras

Solo después de validar el MVP:
- Colección permanente de criaturas.
- Desbloqueo de especies nuevas.
- Cosméticos.
- Registro de campeonatos.
- Tienda de objetos.
- Mejoras permanentes cuidadosamente balanceadas.
- Desafíos alternativos.
- Variantes de rodillos o habilidades.

## 11. Misiones y encargos futuros

Los encargos locales pueden ofrecer recompensas de progreso, recursos, mejoras o historia, pero no se debe implementar una economía ni un inventario solo para sostener misiones. El marco propuesto está en [Sistema de misiones y encargos](25-missions-and-errands.md). Estas misiones pertenecen a una expansión posterior y no cambian la progresión obligatoria del MVP.

## 12. Criterios de aceptación

La progresión inicial funciona cuando:
- El jugador entiende la recompensa.
- La elección entre mejoras tiene una consecuencia.
- La mejora se nota en el combate posterior.
- Ninguna opción es claramente inútil.
- La derrota no destruye el incentivo a volver a jugar.
