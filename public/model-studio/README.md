# DENTOPIA 3D Model Studio

**Aplicación:** https://matibh.github.io/Dentopia/model-studio/  
**Ubicación:** `public/model-studio/`  
**Versión:** 0.2.0

## Para qué sirve

Es el taller de modelos tridimensionales de DENTOPIA. La primera ficha activa es **Spaghetti, el protagonista jugable**. No es Spaghetti Monster: la entidad gigante extradimensional sigue siendo un jefe futuro independiente.

## Funciones incluidas

- Visor 3D interactivo con rotación, zoom, grilla y vista de silueta.
- Cuatro variantes comparables: A — Nudo vertical, B — Haz suelto y C — Espiral enrollada (conservadas); D — Nido de hebras (nueva construcción independiente).
- Controles paramétricos de volumen, altura, cantidad y grosor de hebras, enroscado, irregularidad, ojos, separación, brazos, tamaño de boca (solo D), rugosidad y colores.
- Guardado local de las variantes y sus versiones.
- Historial que conserva cada iteración y permite volver a una versión anterior.
- Comparación lado a lado con cámara e iluminación equivalentes.
- Estados Concept, Revision, Candidate y Approved.
- Checklist explícito para la aprobación de la identidad maestra.
- Exportación del modelo como GLB y de una captura PNG.
- Backup e importación de la biblioteca en JSON.

## Cómo trabajar

1. Abrí la aplicación en el mismo navegador y perfil en el que vas a seguir trabajando.
2. Elegí A, B, C o D y revisá la silueta en el visor. La variante D introduce hebras largas y separadas y un rostro caricaturesco 3D; no modifica los modelos A/B/C.
3. Arrastrá el modelo para rotarlo; utilizá la rueda para acercar o alejar.
4. Cambiá una variable por vez cuando estés comparando una hipótesis visual.
5. Escribí qué querés probar y usá **Guardar como nueva versión**. Las versiones anteriores se conservan.
6. Compará A/B/C/D y elegí una candidata solo cuando su forma funcione mejor.
7. Exportá GLB para conservar el modelo tridimensional y JSON para respaldar todo el historial.

## Alcance y límites honestos

- La geometría de esta primera versión se construye de manera procedural con parámetros editables de Three.js. No es un generador de texto-a-3D ni un escultor libre tipo Blender.
- No requiere API key, backend, cuenta ni servicio pago. El navegador sí necesita conexión para cargar Three.js desde jsDelivr y debe tener WebGL habilitado.
- La variante D es un nuevo concepto procedural: aún no está aprobada como identidad maestra y puede necesitar correcciones de proporciones, solapamiento de hebras y expresión facial.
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

1. Iterar la variante D con revisión visual de fideos, ojos, párpados y boca.
2. Incorporar importación de GLB para revisar o continuar modelos externos.
3. Construir el modelo del Soldado Tomate con la misma guía visual.
4. Agregar componentes reutilizables, materiales y presets para las demás criaturas.
5. Integrar modelos aprobados al runtime 3D del juego.
