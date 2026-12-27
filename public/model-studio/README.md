# DENTOPIA 3D Model Studio

**Aplicación:** https://matibh.github.io/Dentopia/model-studio/  
**Ubicación:** `public/model-studio/`  
**Versión:** 0.3.0

## Para qué sirve

Es el taller de modelos tridimensionales de DENTOPIA. La primera ficha activa es **Spaghetti, el protagonista jugable**. No es Spaghetti Monster: la entidad gigante extradimensional sigue siendo un jefe futuro independiente.

## Funciones incluidas

- Visor 3D interactivo con rotación, zoom, grilla y vista de silueta.
- Cinco variantes comparables: A — Nudo vertical, B — Haz suelto, C — Espiral enrollada y D — Nido de hebras (conservadas); E — Enroscado en tenedor (nueva construcción independiente).
- Controles paramétricos de volumen, altura, cantidad y grosor de hebras, enroscado, irregularidad, ojos, separación, tamaño de boca (D/E), rugosidad y colores.
- Guardado local de las variantes y sus versiones.
- Historial que conserva cada iteración y permite volver a una versión anterior.
- Comparación lado a lado con cámara e iluminación equivalentes.
- Estados Concept, Revision, Candidate y Approved.
- Checklist explícito para la aprobación de la identidad maestra.
- Exportación del modelo como GLB y de una captura PNG.
- Backup e importación de la biblioteca en JSON.

## Cómo trabajar

1. Abrí la aplicación en el mismo navegador y perfil en el que vas a seguir trabajando.
2. Elegí A, B, C, D o E y revisá la silueta en el visor. D introduce hebras largas y separadas; E muestra el spaghetti enrollado en las púas de un tenedor. Son construcciones independientes y no modifican A/B/C.
3. Arrastrá el modelo para rotarlo; utilizá la rueda para acercar o alejar.
4. Cambiá una variable por vez cuando estés comparando una hipótesis visual.
5. Escribí qué querés probar y usá **Guardar como nueva versión**. Las versiones anteriores se conservan.
6. Compará A/B/C/D/E y elegí una candidata solo cuando su forma funcione mejor.
7. Exportá GLB para conservar el modelo tridimensional y JSON para respaldar todo el historial.

## Alcance y límites honestos

- La geometría de esta primera versión se construye de manera procedural con parámetros editables de Three.js. No es un generador de texto-a-3D ni un escultor libre tipo Blender.
- No requiere API key, backend, cuenta ni servicio pago. El navegador sí necesita conexión para cargar Three.js desde jsDelivr y debe tener WebGL habilitado.
- Las variantes D y E son conceptos procedurales nuevos: aún no están aprobadas como identidad maestra y pueden necesitar correcciones de proporciones, solapamiento de hebras, expresión facial y lectura del tenedor.
- Los datos se guardan en el almacenamiento local del navegador. No se sincronizan con GitHub ni con otros dispositivos; exportá backups JSON con frecuencia.
- Exporta geometría y materiales del modelo como GLB. No incluye rig esquelético ni ciclos de animación en esta primera versión.
- Una versión marcada Approved es una decisión explícita del usuario; el Studio no certifica automáticamente la calidad del modelo.
- Los personajes aún no habilitados en la biblioteca no se presentan como modelos terminados.

## Tecnología

- Three.js r187.0, versión fijada para mantener estable el entorno.
- GLTFExporter para exportación glTF 2.0 binaria (.glb).
- HTML, CSS y JavaScript ES modules.
- GitHub Pages, sin build adicional para esta carpeta.

## Próximas mejoras

1. Revisar visualmente D y E: calidad de hebras, rostro, lectura del tenedor y composición.
2. Incorporar importación de GLB para revisar o continuar modelos externos.
3. Construir el modelo del Soldado Tomate con la misma guía visual.
4. Agregar componentes reutilizables, materiales y presets para las demás criaturas.
5. Integrar modelos aprobados al runtime 3D del juego.
