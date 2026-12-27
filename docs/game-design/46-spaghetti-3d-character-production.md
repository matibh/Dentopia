# 46. Spaghetti — Producción del primer personaje 3D

**Estado:** primera construcción procedural disponible; identidad NO aprobada  
**Versión:** 0.1  
**Fecha:** 27 de diciembre de 2026  
**Herramienta:** [DENTOPIA 3D Model Studio](https://matibh.github.io/Dentopia/model-studio/)

## 1. Identidad que debe respetarse

Spaghetti es el protagonista jugable: una criatura individual formada por hebras de pasta larga que se agrupan para formar un cuerpo flexible.

No es:
- El Spaghetti Monster gigante de otra dimensión.
- Una versión pequeña de ese jefe.
- Un humano con una peluca de fideos.
- Un personaje que necesite ropa, armas o accesorios para ser reconocible.

La personalidad de partida es curiosa, valiente, impulsiva y persistente. Estos rasgos son una guía de expresión, no una obligación para exagerar la cara.

## 2. Base de construcción 3D

El modelo debe resolverse como una agrupación orgánica de curvas y volúmenes continuos.

Principios:
- Una masa principal única; no separar cabeza, cuello y torso humanos.
- Las hebras visibles construyen la anatomía.
- Un cruce o agrupación central ayuda a comunicar el nudo.
- La cara se integra directamente en la superficie superior/frontal.
- Brazos cortos nacen como prolongaciones de hebras.
- Dos apoyos inferiores breves sostienen el conjunto.
- Las terminaciones de las hebras deben tener intención; evitar ruido visual y demasiados fideos sueltos.

El modelo debe parecer pasta cocida satinada, no plástico brillante, cabello ni metal.

## 3. Variantes iniciales

Las tres alternativas son conceptos para comparar, no diseños aprobados.

| ID | Nombre | Hipótesis visual | Riesgo a revisar |
|---|---|---|---|
| `spg-3d-a-vertical-knot` | A — Nudo vertical | Cuerpo compacto, vertical, hebras agrupadas y nudo central | Puede parecer una madeja genérica si no se entiende la anatomía |
| `spg-3d-b-loose-bundle` | B — Haz suelto | Masa más ancha, asimétrica y con algunas puntas abiertas | Puede parecer cabello o perder lectura a distancia |
| `spg-3d-c-spiral-wrap` | C — Espiral enrollada | Una curva dominante envuelve el cuerpo | Puede confundirse con Fusilli |

## 4. Orden de iteración

No cambiar todo a la vez. La revisión de identidad se divide en etapas:

### A. Silueta
Comparar las tres formas en monocromo desde la misma cámara. Evaluar:
- Lectura inmediata como criatura de pasta.
- Forma compacta y reconocible.
- Diferencia frente a Fusilli.
- Diferencia frente a Spaghetti Monster.
- Centro de gravedad y apoyo inferior.
- Claridad desde la cámara de combate.

### B. Anatomía
Una vez elegida una candidata:
- Ajustar el volumen central.
- Resolver cómo se cruzan las hebras.
- Unificar sus puntos de unión.
- Ajustar longitud y origen de brazos.
- Ajustar apoyos inferiores.
- Evitar piezas que parezcan ropa o extremidades humanas.

### C. Rostro
Probar ojos ovalados y una boca pequeña. La cara debe integrarse sobre la masa de pasta; no debe parecer una máscara colocada en una cabeza separada.

### D. Material
Comparar:
- Pasta cocida satinada.
- Pasta más mate.
- Acabado suave/fresco.

No cambiar silueta ni proporciones durante esta comparación.

### E. Paleta
Probar amarillos dorados cálidos con luces y sombras legibles. No usar el color para compensar una silueta débil.

### F. Escala y combate
Colocar el modelo frente al blockout 3D del Soldado Tomate. Validar:
- Tamaño relativo.
- Lectura facial.
- Siluetas diferentes.
- Encuadre.
- Capacidad de recibir una pose de ataque sin romper identidad.

## 5. Poses y animación

El primer paquete de producción debería contener:
- Un modelo neutral completo.
- Una pose o transformación de ataque.
- Hurt opcional, solo si el retroceso y el destello programados no alcanzan.

Para el primer combate, preferir movimientos programados y cortos: inclinación, anticipación, desplazamiento, impacto, squash/stretch y recuperación. No producir ciclos largos de locomoción.

## 6. Reglas de aprobación

Spaghetti permanece en Draft hasta que:
- Silueta elegida explícitamente.
- Anatomía y unión de hebras aprobadas.
- Cara integrada y consistente.
- Material y paleta elegidos.
- Modelo legible desde la cámara de combate.
- Comparación con Soldado Tomate satisfactoria.
- GLB exportado y revisado.
- Versión maestra identificada y respaldada.

La versión del Model Studio no se convierte en canon por ser la primera que funciona. La aprobación es una decisión del usuario después de ver y comparar las variantes.

## 7. Registro de iteraciones

Usar el historial de Model Studio y mantener las convenciones:

- `spg-3d-a-vertical-knot-v001`
- `spg-3d-a-vertical-knot-v002`
- `spg-3d-b-loose-bundle-v001`
- `spg-3d-c-spiral-wrap-v001`

Cada nueva versión debe registrar qué cambió y qué problema intenta resolver. Las versiones anteriores nunca se sobrescriben.
