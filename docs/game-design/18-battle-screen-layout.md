# DENTOPIA — Battle Screen Layout v1.1

**Versión:** 1.1  
**Estado:** blueprint funcional de interfaz simplificada  
**Pantalla:** combate de Spaghetti contra Soldado Tomate  
**Dirección:** pixel art moderno; HUD mínimo y animación económica

---

## 1. Objetivo

La pantalla debe permitir jugar sin tener que leerla. La atención principal estará en los personajes y los tres rodillos.

El jugador solo necesita identificar tres cosas durante un turno:
1. Cuánta vida queda a cada combatiente.
2. Qué acción prepara el enemigo.
3. Qué símbolo va a elegir al detener cada rodillo.

Todo lo demás aparece únicamente cuando hace falta.

## 2. Principio visual: menos interfaz, más combate

La pantalla anterior tenía demasiados marcos, paneles, rótulos y explicaciones. La nueva dirección elimina los elementos que repiten información o compiten con la acción.

**Regla:** ningún elemento permanece en pantalla solo para decorar o explicar algo que el jugador ya puede entender por contexto.

No incluir en la pantalla de combate:
- Panel lateral de tutorial o flujo de turno.
- Leyenda permanente de símbolos.
- Tabla o panel de efectos.
- Número de turno.
- Estadísticas detalladas.
- Retratos duplicados junto a personajes que ya están visibles.
- Etiquetas repetidas debajo de cada símbolo.
- Paneles separados para combos.
- Textos de ayuda permanentes.
- Indicadores decorativos que parezcan controles.

## 3. Composición general

**Orientación de referencia:** horizontal 16:9 para diseñar el primer prototipo. No fija todavía la plataforma ni la resolución interna.

La escena se divide visualmente en dos áreas:

| Área | Función |
|---|---|
| Arena superior | Personajes, vida e intención del enemigo |
| Rodillos inferior | Los tres rodillos y sus controles |

La arena debe ocupar la mayor parte de la pantalla. Los rodillos deben ser grandes y claros, pero no convertirse en una máquina enorme llena de adornos.

## 4. HUD mínimo

### Vida del jugador
- Nombre pequeño: SPAGHETTI.
- Una barra de vida compacta.
- Valor actual/máximo en tamaño discreto.

### Vida del enemigo
- Nombre pequeño: SOLDADO TOMATE.
- Una barra de vida compacta.
- Valor actual/máximo en tamaño discreto.

No agregar retratos porque los personajes ya aparecen en la arena. No usar marcos grandes alrededor de las barras.

### Intención enemiga
Mostrar una sola señal compacta cerca de la zona del enemigo:
- Icono claro.
- Una frase corta, por ejemplo: **PREPARA EMBESTIDA**.

No usar un panel central grande. No mostrar una lista de acciones futuras. El daño esperado puede comunicarse con el icono o la animación; el número exacto se omite salvo que sea necesario para una prueba.

### Carga especial
La carga de Spaghetti se representa con tres pequeñas marcas de estrella junto a su barra de vida. No lleva un título, contador grande ni panel independiente. Si todavía no tiene carga, debe ocupar el mínimo espacio posible.

## 5. Arena y personajes

- Spaghetti aparece a la izquierda mirando hacia la derecha.
- Soldado Tomate aparece a la derecha mirando hacia la izquierda.
- Los personajes son los elementos visuales principales.
- El fondo aporta contexto, pero usa contraste y detalle moderados.
- Mantener espacio libre entre ambos para que los ataques y efectos se lean.

La arena puede tener identidad gastronómica y fantástica, pero no necesita carteles, espectadores detallados, objetos animados ni múltiples capas de decoración que distraigan.

## 6. Rodillos: controles integrados

Los tres rodillos ocupan una franja inferior limpia, con el mismo tamaño y jerarquía.

Cada rodillo contiene:
- Ventana vertical con el símbolo central claramente identificado.
- Símbolos vecinos visibles solo como parte del movimiento.
- Zona de interacción integrada en el propio marco.
- Estado visual: listo, girando o detenido.

**La ventana completa de cada rodillo funciona como control para detenerlo.** Al pulsarla durante el giro, se congela ese rodillo. No se agrega una fila externa de tres botones DETENER si la propia ventana ya permite realizar la acción.

Antes de girar, el jugador ve un único botón **GIRAR** centrado debajo o integrado en el conjunto de rodillos. Después de iniciar, ese botón desaparece o queda inactivo y los rodillos pasan a ser los controles principales.

Los tres rodillos deben empezar simultáneamente y poder detenerse en cualquier orden.

## 7. Temporizador y lectura del giro

El límite inicial de cuatro segundos sigue siendo un valor de prueba de la especificación de combate.

En vez de mostrar un contador grande:
- Utilizar una barra fina compartida que se vacía durante el giro.
- Ubicarla pegada al borde superior del conjunto de rodillos.
- No repetir el tiempo en cada rodillo.
- Al llegar a cero, detener automáticamente los rodillos que continúen girando.

La animación debe permitir reconocer los símbolos. No acelerar el movimiento para crear presión artificial.

## 8. Feedback durante la resolución

Los efectos se muestran en el lugar donde ocurren y desaparecen rápido.

- **Daño:** movimiento corto, destello y número breve cerca del objetivo.
- **Defensa:** efecto de escudo alrededor de Spaghetti; la protección restante no necesita un panel.
- **Curación:** partículas o brillo breve y actualización de vida.
- **Fuego/Quemadura:** llama breve; si el estado sigue activo, un icono pequeño junto a la vida enemiga.
- **Combo triple:** una señal visual corta sobre los rodillos y un texto breve. No abrir un panel nuevo.

Evitar mostrar simultáneamente un mensaje, una tabla de efectos, números grandes y múltiples iconos para la misma acción.

## 9. Tutorial contextual

El tutorial no forma parte del HUD permanente.

En el primer encuentro puede aparecer una indicación breve junto a la acción que debe realizarse. Una vez aprendida, desaparece. El jugador puede volver a consultar las reglas desde pausa o ayuda.

No mostrar instrucciones de los siete pasos del turno durante el combate.

## 10. Estilo visual

- Pixel art moderno, detallado y colorido.
- Fondo menos contrastado que los personajes.
- Personajes con silueta y expresión legibles.
- Tres rodillos con ventanas grandes y símbolos reconocibles.
- Decoración reducida en los marcos.
- Una sola familia de paneles y bordes, sin ornamentación excesiva.
- Tipografía clara; los textos de combate deben ser cortos.

La calidad debe venir del arte y la composición, no de acumular elementos de interfaz.

## 11. Estados de pantalla

La misma composición sirve para todos los estados:
1. Encuentro listo: botón GIRAR visible.
2. Giro activo: barra temporal fina; cada rodillo puede detenerse.
3. Resultado: símbolos congelados y feedback breve.
4. Acción enemiga: animación del rival y actualización de vida.
5. Victoria o derrota: mensaje central breve y opción de continuar/reiniciar.

No cambiar toda la composición ni abrir paneles adicionales entre estados.

## 12. Elementos fuera de la pantalla de combate

- Menú principal.
- Selección de criaturas.
- Inventario y tienda.
- Mapa.
- Historial de turnos.
- Estadísticas avanzadas.
- Chat o multijugador.
- Leyenda de símbolos.
- Panel de instrucciones.
- Panel de efectos.
- Información narrativa extensa.

## 13. Criterios de aceptación

La pantalla simplificada está bien resuelta cuando:
- En pocos segundos se identifica quién combate.
- Ambas vidas se ven sin dominar la pantalla.
- La intención enemiga se entiende sin un panel grande.
- Los tres rodillos son el foco de interacción.
- Cada rodillo se puede detener directamente.
- El botón GIRAR solo aparece cuando corresponde.
- El temporizador no compite con los símbolos.
- Los efectos no ocultan personajes ni resultados.
- No hay paneles laterales ni explicaciones permanentes.
- La pantalla mantiene aire visual y espacio vacío intencional.

## 14. Próximo paso de producción

Implementar primero esta composición con formas y controles provisionales, sin producir arte definitivo. Probar la jerarquía visual a tamaño real antes de dibujar marcos, símbolos finales o poses adicionales.

La siguiente revisión debe responder:
- ¿Se entiende la intención enemiga con un solo icono y frase corta?
- ¿La ventana completa del rodillo funciona como control?
- ¿La barra fina alcanza para comunicar los cuatro segundos?
- ¿La carga especial se lee sin agregar ruido?
- ¿Qué elemento de la pantalla puede quitarse todavía?

