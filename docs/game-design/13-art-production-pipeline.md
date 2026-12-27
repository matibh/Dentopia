# DENTOPIA — Producción de modelos y pipeline de assets 3D

**Versión:** 1.0  
**Estado:** pipeline 3D inicial decidido; reglas a validar con los primeros modelos  
**Fecha:** 27 de diciembre de 2026

---

## 1. Objetivo

Crear una producción 3D consistente, económica y manejable por una sola persona. Cada personaje se trabaja individualmente, con varias hipótesis visuales, versiones comparables y aprobación humana.

La producción no se considera terminada al generar la primera malla. Primero se define la identidad, después se construye, revisa, exporta y prueba en el juego.

## 2. Principio de producción

**Un personaje a la vez; varias variantes; ninguna versión se sobrescribe.**

Cada identidad sigue este flujo:
1. Brief y reglas de identidad.
2. Variantes de silueta.
3. Anatomía y proporciones.
4. Rostro y expresiones.
5. Materiales y paleta.
6. Escala en cámara de combate.
7. Aprobación de la versión maestra.
8. Exportación GLB y datos fuente.
9. Pose/acción de ataque y efectos programados.

## 3. Qué se modela

Cada criatura debe tener:
- Geometría 3D con una silueta reconocible.
- Materiales separados cuando aporten valor.
- Pivote y punto de apoyo coherentes.
- Escala relativa documentada.
- Identificador estable.
- Versión y estado de aprobación.
- Metadatos de procedencia y licencia.

No se obliga a usar el mismo número de polígonos, materiales ni piezas para todas las especies.

## 4. Qué se mueve por código

Priorizar transformaciones y efectos cortos:
- Rebote o respiración mínima.
- Inclinación y anticipación.
- Desplazamiento hacia delante.
- Giro o deformación breve.
- Impacto, retroceso y sacudida.
- Squash/stretch moderado.
- Recuperación a la posición neutral.

No construir ciclos de locomoción para el combate si los personajes permanecen en posiciones fijas. La exploración 3D tendrá necesidades de animación propias que se validarán más adelante.

## 5. Model Studio

El primer taller está en [DENTOPIA 3D Model Studio](https://matibh.github.io/Dentopia/model-studio/). Su MVP utiliza Three.js y geometría procedural editable.

Funciones del pipeline:
- Biblioteca de personajes.
- Variantes de silueta.
- Parámetros editables.
- Historial de versiones.
- Notas de iteración.
- Comparación en condiciones equivalentes.
- Revisión y aprobación.
- Exportación GLB.
- Backup JSON.

La versión inicial no es un escultor libre ni un generador de texto-a-3D. Se podrán integrar herramientas externas de modelado o IA en el futuro, pero no serán una dependencia para usar el taller.

## 6. Revisión de calidad

Antes de aprobar un modelo:
- Silueta reconocible desde frente, perfil y tres cuartos.
- Lectura correcta desde la cámara real del combate.
- Anatomía coherente con la especie.
- Rostro integrado en el volumen.
- Material y color reconocibles.
- Escala comparada con el roster.
- Pivote y base correctos.
- Geometría razonable para navegador.
- GLB reimportable y revisado.
- Fuente y licencia registradas.

Una versión puede estar marcada como Concept, Revision o Candidate sin convertirse en identidad maestra. Approved requiere revisión humana explícita.

## 7. Producción de escenarios 3D

Los mapas y regiones pasan a utilizar módulos tridimensionales:
- Terreno, caminos y bordes.
- Cultivos, vegetación y rocas.
- Cercos, puentes y props.
- Edificios y prefabs.
- Interactivos y puntos de acceso.
- Colisiones y límites.
- Capas y composición de escena.

Los layouts 2D anteriores pueden servir para conservar las rutas, las conexiones, los puntos de interés y el ritmo del recorrido. La geometría, la cámara y las dimensiones físicas se vuelven a validar en el blockout 3D.

## 8. Formatos y organización

Formato de entrega preferido: GLB para geometría, materiales y futuras animaciones empaquetadas. Guardar además JSON de metadatos y backup de parámetros cuando el modelo provenga del Model Studio.

Estructura orientativa:

```
assets/
  characters/
    playable/
      spaghetti/
        spaghetti-master.glb
        metadata.json
        source/
    enemies/
      tomato-soldier/
    bosses/
      king-meatball/
  world/
    regions/
    buildings/
    props/
  materials/
  effects/
  ui/
```

Separar:
- Fuente/parametrización editable.
- Modelo exportado para el juego.
- Capturas de revisión.
- Registro de versiones y aprobación.

## 9. Poses y acción

La identidad neutral se aprueba antes de producir acciones. La pose de ataque debe conservar silueta, rostro, material y proporciones. Si el primer prototipo necesita una pose modelada distinta, se deriva de la referencia maestra.

No producir animaciones complejas antes de validar el primer combate.

## 10. Procedencia y licencias

Registrar:
- Nombre y versión del recurso.
- Autor o proveedor.
- URL de origen.
- Herramienta de creación.
- Cambios realizados.
- Licencia o condiciones de uso.
- Uso en el juego.

No incluir modelos descargados o generados si no se puede verificar una licencia compatible con el uso previsto.

## 11. Orden inicial de producción

1. Spaghetti: protagonista jugable.
2. Soldado Tomate: primer enemigo, comparación de escala y silueta.
3. Rey Albóndiga: jefe del primer recorrido.
4. Babosa de Queso y enemigos restantes del MVP.
5. NPCs y props necesarios para las primeras escenas.
6. Entornos modulares de la primera región.

No iniciar muchos modelos en paralelo. El objetivo es aprender del primer personaje y reutilizar lo que funcione en el siguiente.
