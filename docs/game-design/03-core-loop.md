# DENTOPIA — Loop principal

**Versión:** 0.1  
**Estado:** propuesta para prototipado

## 1. Loop de alto nivel

1. Elegir una criatura.
2. Entrar en un encuentro.
3. Leer la intención o patrón del enemigo.
4. Girar los tres rodillos de la criatura.
5. Detener cada rodillo y decidir si conviene repetir alguno.
6. Resolver símbolos, efectos y combinaciones.
7. Ejecutar el turno del enemigo.
8. Ganar o perder el combate.
9. Recibir una recompensa o terminar el recorrido.
10. Elegir una mejora y continuar al siguiente encuentro.

Representación resumida:

**Elegir criatura → combatir → manipular rodillos → resolver combo → recibir recompensa → mejorar → siguiente combate.**

## 2. Loop de un combate

Cada combate alterna entre la fase del jugador y la resolución del enemigo.

### Fase del jugador
- Se muestra el estado de ambas criaturas.
- Se comunica la intención del enemigo cuando corresponda.
- El jugador activa los rodillos.
- El jugador detiene los rodillos individualmente.
- Se muestran los símbolos resultantes y las combinaciones posibles.
- El jugador confirma o deja que se resuelva la acción, según el diseño final.

### Resolución
- Se calculan los efectos de cada símbolo.
- Se aplican las combinaciones especiales.
- Se ejecutan animaciones, daño, protección y recuperación.
- Se actualizan vida, recursos y estados.

### Fase del enemigo
- El enemigo ejecuta la acción que anunció o elige una acción según su patrón.
- Se actualizan los estados.
- Se inicia el siguiente turno, salvo que el combate haya terminado.

## 3. Qué debe aportar cada decisión

Los rodillos deben generar una tensión breve:
- ¿Busco daño ahora o preparo defensa?
- ¿Intento una combinación o aseguro un resultado mixto útil?
- ¿Gasto el recurso de repetición o lo guardo para después?
- ¿Me conviene responder al ataque anunciado del enemigo?

La decisión nunca debería reducirse a esperar que aparezca una combinación perfecta.

## 4. Loop de progresión

Después de un combate:
- Se entregan recompensas sencillas.
- El jugador puede elegir una mejora.
- La mejora modifica estadísticas, símbolos o una regla de la criatura.
- El siguiente encuentro presenta una dificultad o patrón diferente.

Para el MVP, las mejoras deben ser pocas y fáciles de entender. No hace falta implementar un árbol de habilidades extenso.

## 5. Estructura del primer recorrido

**Propuesta:** tres encuentros por recorrido:
1. Soldado Tomate — tutorial y reglas básicas.
2. Babosa de Queso o Duende de Pimienta — prueba de adaptación.
3. Rey Albóndiga — jefe final.

El orden y la composición deberán ajustarse cuando se defina el comportamiento de cada enemigo.

## 6. Métrica principal de diversión

Durante las pruebas observar:
- ¿El jugador piensa antes de detener los rodillos?
- ¿Puede explicar por qué eligió una combinación?
- ¿Siente que controló el resultado, aunque haya azar?
- ¿Quiere volver a probar con otra criatura o mejora?

Si el jugador solo pulsa un botón y espera, el loop todavía no está resuelto.
