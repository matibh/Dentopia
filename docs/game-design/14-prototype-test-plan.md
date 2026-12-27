# DENTOPIA — Plan de prototipado y validación

**Versión:** 0.1  
**Estado:** plan de pruebas de diseño y tecnología

---

## 1. Objetivo

Validar los riesgos más importantes antes de invertir tiempo en arte final y contenido:
1. ¿Detener los rodillos se siente como control real?
2. ¿El jugador toma decisiones o simplemente espera símbolos?
3. ¿Los resultados mixtos son satisfactorios?
4. ¿El enemigo genera decisiones tácticas?
5. ¿La mecánica funciona con mouse y toque?

## 2. Prototipo cero — Reglas sin presentación

### Construir
- Una criatura con vida.
- Un enemigo con vida.
- Tres rodillos.
- Cinco símbolos.
- Un botón para iniciar.
- Un botón individual para detener cada rodillo.
- Efectos de daño, protección y curación.
- Combate que termina en victoria o derrota.

### No construir
- Menú completo.
- Colección.
- Mejoras.
- Historia extensa.
- Escenarios finales.
- Varias criaturas.
- Audio final.
- Guardado.

El prototipo puede utilizar figuras y colores temporales. Su objetivo es comprobar la lógica.

## 3. Experimentos prioritarios

### Experimento A — Detención sin límite
Permitir que el jugador observe el giro y detenga cada rodillo sin límite de tiempo.

**Pregunta:** ¿la decisión de timing resulta interesante por sí sola o el jugador simplemente espera el símbolo ideal?

### Experimento B — Ventana temporal suave
Agregar una ventana compartida. Al terminar, los rodillos restantes se detienen automáticamente.

**Pregunta:** ¿genera tensión sin provocar ansiedad o frustración?

### Experimento C — Gestión de control
Probar una repetición limitada o una herramienta de control sin temporizador estricto.

**Pregunta:** ¿el recurso agrega estrategia o elimina el riesgo de los rodillos?

Los experimentos se comparan en sesiones separadas. No activar todas las variantes al mismo tiempo.

## 4. Sesión de prueba

Una sesión breve debería incluir:
1. Explicar solo el objetivo del combate.
2. Dejar que el jugador realice un turno.
3. Preguntar qué cree que hace cada símbolo.
4. Dejar que complete varios turnos.
5. Observar cuándo detiene cada rodillo.
6. Preguntar por qué eligió ese resultado.
7. Probar un enemigo que anuncie un golpe fuerte.
8. Preguntar qué cambiaría en otra partida.

No corregir de inmediato al jugador. Primero observar si la interfaz y las reglas se explican solas.

## 5. Preguntas para registrar

### Comprensión
- ¿Entendió qué puede detener?
- ¿Entendió qué símbolo obtuvo?
- ¿Comprendió el efecto?
- ¿Entendió el combo?

### Agencia
- ¿Sintió que su timing importó?
- ¿Pudo mejorar un resultado con una decisión?
- ¿Tuvo opciones útiles cuando no consiguió símbolos iguales?

### Ritmo
- ¿Los rodillos tardan demasiado?
- ¿El enemigo espera demasiado?
- ¿El combate tiene pausas innecesarias?
- ¿Se entiende cuándo termina el turno?

### Emoción
- ¿Qué momento fue más satisfactorio?
- ¿Qué resultado fue frustrante?
- ¿Quiso repetir?
- ¿Qué criatura le gustaría probar después?

## 6. Datos de prueba

Registrar por sesión:
- Variante de rodillos utilizada.
- Cantidad de turnos.
- Duración aproximada del combate.
- Cantidad de combos.
- Cantidad de resultados mixtos.
- Uso de repetición, si existe.
- Daño recibido.
- Causa de derrota.
- Dudas o errores observados.
- Comentarios textuales relevantes.

Estos datos sirven para comparar versiones. No deben convertirse en métricas de éxito arbitrarias antes de tener una base de pruebas.

## 7. Criterios para aprobar el combate

El prototipo puede avanzar cuando:
- La mayoría de los jugadores entiende las acciones básicas sin explicación constante.
- El jugador puede explicar al menos una decisión de detener un rodillo.
- Los resultados mixtos siguen aportando valor.
- El timing no exige precisión extrema.
- La intención enemiga modifica la estrategia.
- El combate mantiene un ritmo ágil.
- No hay confusión sobre qué resultado quedó registrado.

Si no se cumplen, no agregar personajes o contenido: ajustar primero el sistema.

## 8. Pruebas de regresión

Cada cambio debe comprobar:
- Los tres rodillos se detienen una sola vez.
- El resultado se conserva al terminar la animación.
- Los efectos se aplican una sola vez.
- Los combos se detectan correctamente.
- La intención enemiga se resuelve en el momento correcto.
- Las barras de vida coinciden con el estado real.
- Victoria y derrota bloquean acciones posteriores.
- Reiniciar genera un combate limpio.

## 9. Prueba de criaturas

Cuando se agreguen Ravioli y Fusilli:
- Jugar el mismo encuentro con las tres criaturas.
- Comparar qué símbolos busca el jugador.
- Observar si cambia la estrategia.
- Identificar si alguna criatura parece una elección estrictamente superior.
- Ajustar distribuciones antes de agregar más especies.

## 10. Prueba de modelos 3D y legibilidad

Con Spaghetti y Soldado Tomate:
- Cargar ambos GLB en una misma escena Three.js.
- Revisar frente, perfil y tres cuartos.
- Comparar altura, base, pivote y escala relativa.
- Comprobar que las siluetas se distinguen sin depender del color.
- Revisar que la cara siga legible desde la cámara fija de combate.
- Comprobar que los materiales distinguen pasta y tomate sin brillos excesivos.
- Verificar que los modelos no tapan los rodillos ni el HUD.
- Probar contraste y rendimiento en un navegador de escritorio.

## 11. Registro de decisiones posterior a cada prueba

Después de cada sesión:
- Registrar qué variante se probó.
- Resumir lo observado.
- Indicar qué cambió.
- Actualizar el registro de decisiones.
- Mantener un historial de por qué se eligió una regla.

El objetivo es que el diseño evolucione con evidencia y no por intuición solamente.
