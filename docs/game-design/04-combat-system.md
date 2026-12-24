# DENTOPIA — Sistema de combate y rodillos

**Versión:** 0.1  
**Estado:** reglas iniciales para prototipar; balance pendiente

## 1. Principio

Cada criatura posee tres rodillos independientes. Los rodillos comparten el lenguaje básico de símbolos, pero cada especie puede tener una distribución de probabilidades y efectos propios.

El jugador debe manipular los rodillos y elegir entre resultados posibles. La mecánica tiene que dar agencia real, no simular una tragamonedas sobre la que el jugador no tiene control.

## 2. Símbolos iniciales propuestos

| Símbolo | Función base |
|---|---|
| Espada | daño directo |
| Escudo | protección o reducción de daño |
| Fuego | daño adicional o efecto de quemadura |
| Corazón | recuperación de vida |
| Estrella | habilidad especial de la criatura |

Los valores, fórmulas y efectos exactos están pendientes de prueba.

## 3. Flujo tentativo de un turno

1. El enemigo comunica su intención, cuando aplique.
2. El jugador inicia los tres rodillos.
3. Los rodillos se detienen individualmente.
4. Se revela el resultado final de cada rodillo.
5. Se interpretan los tres símbolos como una combinación.
6. Se aplican los efectos.
7. El enemigo resuelve su acción.

El orden preciso de confirmación, resolución y animaciones debe validarse con el prototipo.

## 4. Control del jugador

### Detener
El jugador puede detener cada rodillo por separado. Debe sentirse como una decisión importante y clara.

### Repetir
**Propuesta:** permitir repetir un rodillo gastando un recurso limitado. Para el primer prototipo se puede probar una repetición por turno, pero el valor y la frecuencia no están decididos.

### Guardar
Guardar un símbolo para una tirada posterior se reserva para una versión futura. No es necesario para validar el primer prototipo.

## 5. Combinaciones

Las combinaciones triples pueden otorgar efectos especiales:
- Tres espadas: ataque potenciado.
- Tres escudos: defensa reforzada.
- Tres fuegos: ataque incendiario.
- Tres corazones: recuperación mayor.
- Tres estrellas: habilidad exclusiva.

Los resultados mixtos deben seguir siendo útiles. Ejemplos:
- Espada + Escudo + Corazón: daño moderado, protección y recuperación.
- Espada + Fuego + Estrella: ataque con efecto adicional.
- Escudo + Escudo + Espada: defensa con contraataque, si se valida esa regla.

La tabla de combos final debe ser pequeña, clara y equilibrada.

## 6. Identidad por criatura

Las especies pueden diferenciarse mediante:
- Distribución distinta de símbolos.
- Un símbolo o efecto exclusivo.
- Una pasiva sencilla.
- Un patrón de mejoras propio.

Ejemplo de dirección:
- Spaghetti: cadenas de ataques y daño constante.
- Ravioli: escudos, curación y contraataques.
- Fusilli: velocidad, críticos y efectos de combo.

Estos perfiles son propuestas de identidad, todavía no reglas definitivas.

## 7. Enemigos y lectura táctica

Los enemigos deben tener patrones visibles para que el jugador pueda responder:
- Un enemigo puede anunciar un golpe fuerte.
- Otro puede acumular defensa.
- Otro puede atacar rápido o aplicar un estado.

No hace falta una IA compleja. Un conjunto pequeño de patrones claros es suficiente para el MVP.

## 8. Riesgo de diseño: azar versus control

Hay una pregunta técnica y de diseño que no puede quedar implícita:

**¿En qué medida detener un rodillo cambia el resultado?**

Si el símbolo ya está predeterminado y el momento de detenerlo no cambia nada, el control puede sentirse falso. Si depende de reflejos puros, puede resultar injusto o difícil en móvil.

El prototipo debe comparar al menos dos variantes:
- Detención con resultado aleatorio y control de selección/gestión limitado.
- Detención con una ventana de habilidad visual que modifique el resultado de forma comprensible.

La solución elegida debe ser justa, accesible y fácil de explicar.

## 9. Reglas que no se deben fijar todavía

- Probabilidades de cada símbolo.
- Duración de giro y velocidad de rodillos.
- Si existe una ventana de timing.
- Coste y regeneración de la repetición.
- Orden exacto de efectos.
- Daño, defensa, críticos y estados.
- Fórmulas de combo.
- Cantidad máxima de efectos simultáneos.

Todo esto se decide con pruebas jugables, no solo en una tabla.
