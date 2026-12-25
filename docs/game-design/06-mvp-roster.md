# DENTOPIA — Personajes y criaturas del MVP

**Versión:** 0.4  
**Estado:** roster candidato y briefs de diseño

---

## 1. Objetivo del roster

Las reglas compartidas para diseñar especies, personajes y roles están en [Biblia de especies y criaturas](20-species-and-creature-bible.md). Este documento conserva los briefs específicos del roster candidato.

El primer elenco debe demostrar que la mecánica de rodillos puede producir estilos diferentes. Tres criaturas bien diferenciadas valen más que diez criaturas que solo cambian de apariencia.

Cada ficha de criatura debe definir:
- Silueta y material.
- Personalidad.
- Rol de combate.
- Distribución conceptual de símbolos.
- Pasiva o habilidad distintiva.
- Una pose neutral y una pose de ataque; una tercera pose de daño solo si hace falta.
- Fortalezas y debilidades.
- Lectura clara en el HUD.

## 2. Criterios de diseño

Aplicar primero las reglas de silueta, material, personalidad y verbo de combate de la biblia de especies.

### Diferenciación mecánica
Cambiar de criatura debe modificar:
- Qué resultados aparecen con mayor frecuencia.
- Qué símbolos conviene buscar.
- Qué combinaciones son más valiosas.
- Cómo responde a distintos patrones enemigos.

### Diferenciación visual
Cada criatura necesita una silueta identificable, incluso sin color. No debe depender únicamente de accesorios para distinguirse.

### Simplicidad de implementación
Para el MVP, cada especie comparte el mismo sistema base de tres rodillos y cambia datos, distribución y una habilidad. No crear un subsistema completamente distinto por criatura.

### Animación mínima
Las criaturas permanecen en posiciones fijas durante el combate. No necesitan caminar, correr ni saltar como movimientos constantes. El motor resuelve los pequeños desplazamientos y efectos; se dibujan únicamente las poses que cambian de verdad la silueta.

## 3. Criatura jugable 1 — Spaghetti

**Rol propuesto:** equilibrio ofensivo y cadenas de ataque.  
**Dificultad:** inicial.  
**Función en el prototipo:** primera criatura controlable.

### Concepto
Una criatura formada por un conjunto de fideos unidos en un cuerpo flexible. Debe verse como una especie propia del mundo, no como una persona con cabello de espagueti.

### Personalidad
Energética, curiosa, algo impulsiva y valiente. Sus fideos pueden oscilar levemente, pero no necesita un ciclo de movimiento complejo.

### Silueta
- Cuerpo estrecho y flexible.
- Fideos visibles como parte de la anatomía.
- Extremidades simplificadas.
- Accesorio de aventurero opcional, sin ocultar el material principal.

### Identidad mecánica
- Buen acceso a espada y fuego.
- Capacidad para producir daño constante.
- Bonificación relacionada con encadenar resultados ofensivos.

### Habilidad candidata — Cadena al dente
Cuando obtiene una combinación ofensiva específica, aumenta el daño o agrega un impacto adicional. La condición exacta se decidirá con el prototipo.

### Debilidad de diseño
No debe ser la mejor opción para atacar, defenderse y curarse al mismo tiempo. Su perfil debe tener una ventaja clara, pero dejar espacio para las otras especies.

### Arte mínimo
- Una imagen neutral.
- Una única pose de ataque.
- Una pose de daño opcional, solo si el efecto programado no alcanza.
- Idle, avance, retroceso y rebote realizados por código.

## 4. Criatura jugable 2 — Ravioli

**Rol propuesto:** defensa, protección y recuperación.  
**Dificultad:** media.

### Concepto
Una criatura cuadrada con bordes ondulados y relleno visible en detalles puntuales. El cuerpo debe leerse claramente como un ravioli.

### Personalidad
Paciente, firme, orgullosa y confiable. La sensación de peso puede comunicarse con un desplazamiento corto y una pausa al bloquear.

### Silueta
- Cuerpo cuadrado y bajo.
- Bordes ondulados.
- Brazos y piernas cortos.
- Escudo o accesorio defensivo que no tape la forma de pasta.

### Identidad mecánica
- Mayor presencia de escudos y corazones.
- Combos que prolongan la supervivencia.
- Contraataque o protección extra como recompensa de jugar defensivamente.

### Habilidad candidata — Relleno protector
Una combinación defensiva refuerza la protección o convierte parte del bloqueo en recuperación. La versión exacta debe ser fácil de explicar.

### Debilidad de diseño
Su daño directo debe ser más limitado o depender de una buena oportunidad. No debe ganar automáticamente por resistir.

### Arte mínimo
- Una imagen neutral.
- Una única pose de ataque.
- Una pose de daño opcional, solo si es necesaria.
- Escudo, rebote y movimiento corto realizados por código y efectos.

## 5. Criatura jugable 3 — Fusilli

**Rol propuesto:** velocidad, críticos y combinaciones técnicas.  
**Dificultad:** alta.

### Concepto
Una criatura formada por una pasta espiralada. Su cuerpo helicoidal debe ser el elemento principal de la silueta.

### Personalidad
Inquieta, confiada, competitiva y algo impredecible. Puede girar brevemente al atacar, sin necesitar un ciclo de locomoción.

### Silueta
- Cuerpo espiralado.
- Perfil más compacto que Spaghetti.
- Extremidades simples.
- Elementos de vestuario mínimos.

### Identidad mecánica
- Más oportunidades de crítico o efectos de alto impacto.
- Mayor valor de determinadas combinaciones de estrellas.
- Menor consistencia defensiva.

### Habilidad candidata — Giro veloz
Una combinación especial puede aumentar el crítico o repetir parte de un efecto. Evitar acciones adicionales difíciles de implementar en el primer MVP.

### Debilidad de diseño
Debe poder sufrir más cuando el jugador prioriza solo la ofensiva. El riesgo tiene que ser visible y comprensible.

### Arte mínimo
- Una imagen neutral.
- Una pose de ataque.
- Una pose de daño alternativa si resulta necesaria.
- Giro, sacudida y pequeño desplazamiento realizados por código.

## 6. Jefe — Rey Albóndiga

**Rol:** jefe del Campeonato del Caldero y del primer gran recorrido; no es el jefe final definitivo de toda la aventura.  
**Tipo:** enemigo grande con presentación propia.

### Concepto
Una albóndiga robusta, coronada y teatral. Su tamaño, silueta y animación deben marcar una diferencia respecto de los enemigos comunes.

### Personalidad
Orgulloso, dominante y amante de los grandes discursos. Puede resultar gracioso, pero su entrada debe transmitir que el jugador llegó al desafío final del campeonato.

### Identidad de combate
- Vida superior a la de un enemigo común.
- Ataque fuerte anunciado.
- Una acción defensiva o de preparación.
- Posible segunda fase al llegar a un umbral de vida.
- La fase final debe alterar el ritmo, no sumar sistemas completamente nuevos.

### Arte mínimo
- Imagen neutral de jefe.
- Una única pose de ataque característica.
- Una pose de daño opcional.
- Cambio de fase, entrada y caída resueltos principalmente con efectos y movimiento programado.

## 7. Jefe final definitivo futuro — Spaghetti Monster gigante

**Estado:** concepto confirmado por el usuario; diseño detallado pendiente.  
**Alcance:** fuera del MVP y del Campeonato del Caldero inicial.

Una entidad gigantesca de origen espacial y de otra dimensión, concebida como el jefe final definitivo de DENTOPIA.

No es la criatura jugable Spaghetti, no es una evolución del protagonista y no debe mezclarse con su ficha, estadísticas ni arte. Son personajes distintos.

Por ahora solo se fija su lugar en la historia. Su silueta, personalidad, dimensión, motivación, fases y mecánica de combate quedan pendientes. No producir sus assets durante la primera etapa.

## 8. Enemigos normales candidatos

Los enemigos normales se desarrollan en [Enemigos y jefes](10-enemies-and-bosses.md).

- Soldado Tomate: primer enemigo y tutorial.
- Babosa de Queso: defensa y desgaste.
- Duende de Pimienta: presión y estados.

## 9. Matriz comparativa

| Criatura | Fortaleza | Debilidad | Aprendizaje |
|---|---|---|---|
| Spaghetti | daño consistente | defensa media | entender ataques y triples |
| Ravioli | protección y curación | menor presión ofensiva | leer la intención enemiga |
| Fusilli | alto potencial ofensivo | resultados más variables | gestionar riesgo y combos |
| Rey Albóndiga | presión y resistencia | patrones que el jugador puede leer | examen final del sistema |

## 10. Orden de producción

1. Spaghetti: imagen neutral, una pose de ataque y daño opcional.
2. Soldado Tomate: imagen neutral y una pose de ataque.
3. Ravioli: imagen neutral y una pose de ataque.
4. Fusilli: imagen neutral y una pose de ataque.
5. Babosa de Queso y Duende de Pimienta.
6. Rey Albóndiga y su pose característica.

## 11. Reglas de consistencia

- Ninguna criatura debe depender de texto para ser reconocida.
- Las poses deben mantener proporciones y colores.
- Los símbolos deben ser legibles junto a los personajes.
- Los efectos no deben tapar permanentemente la silueta.
- No producir secuencias extensas de cuadros si un movimiento programado comunica lo mismo.
- No agregar rasgos, rarezas o atributos aleatorios hasta validar las tres identidades base.
