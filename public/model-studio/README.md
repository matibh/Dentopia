# DENTOPIA 3D Model Studio

**Aplicación:** https://matibh.github.io/Dentopia/model-studio/  
**Ubicación:** `public/model-studio/`  
**Versión:** 1.3.0

## Para qué sirve

Es el taller de modelos tridimensionales de DENTOPIA. La biblioteca permite trabajar en fichas independientes. Están habilitados **Spaghetti, el protagonista jugable**, y **Rey Albóndiga, jefe del Campeonato del Caldero**. No es Spaghetti Monster: la entidad gigante extradimensional sigue siendo un jefe futuro independiente.

## Funciones incluidas

- Visor 3D interactivo con rotación, zoom, grilla y vista de silueta.
- Seis variantes independientes para Spaghetti: A — Nudo vertical, B — Haz suelto, C — Espiral enrollada, D — Nido de hebras, E — Enroscado en tenedor y F — Modelo A + tenedor vertical. El Rey Albóndiga tiene cuatro conceptos independientes e historiales separados: A — Rey clásico (v001–v003 preservadas), B — Rey del Caldero (dos masas fusionadas), C — Rey Bocón (C v001–v003 preservadas) y D — Rey Chispa (D v001–v003 preservadas), dirección infantil y colorida con cuerpo mandarina, manto violeta, corona de tres puntas y rostro de mayor lectura.
- Controles paramétricos por personaje: Spaghetti conserva volumen, altura, hebras, enroscado, rostro, rugosidad y colores; Rey Albóndiga añade controles de corona, capa o fajín según el concepto, cejas, cantidad de grasa, tuco, tostado y definición del grano de carne picada. En C, estos controles modifican la geometría de boca, mandíbula, cejas y corona. En D, ajustan la silueta, la expresión, el ancho del manto, los ojos, los brazos y la corona. D v003 elimina las deformaciones del cuerpo que desalineaban la cara: boca, labios, dientes y mejillas se proyectan sobre la misma superficie elipsoidal; suma un manto violeta con ribete dorado, botas cortas y corona de tres puntas. La boca se construye con una cavidad adaptada a la superficie, dos encías continuas y dientes de geometría redondeada con las raíces enterradas. F reutiliza las hebras y el rostro de A; el tenedor pasa por el centro del espiral y las hebras lo rodean. El mango es largo, propio de un tenedor grande, y sobresale ampliamente por arriba. Las cuatro púas son largas, separadas y visibles por debajo de los pies. El utensilio es simple, low-poly y de acero metálico reflectante.
- Guardado local de las variantes y sus versiones.
- Historial que conserva cada iteración y permite volver a una versión anterior.
- Comparación lado a lado con cámara e iluminación equivalentes.
- Estados Concept, Revision, Candidate y Approved.
- Checklist explícito para la aprobación de la identidad maestra.
- Exportación del modelo como GLB y de una captura PNG.
- Backup e importación de la biblioteca en JSON.

## Cómo trabajar

1. Abrí la aplicación en el mismo navegador y perfil en el que vas a seguir trabajando.
2. Elegí **Spaghetti** o **Rey Albóndiga** en Model Library. Spaghetti conserva sus seis variantes; Rey Albóndiga abre una ficha separada. La iteración 3 de A aumenta de forma visible los trozos de carne picada, la grasita integrada, las marcas de tostado y las líneas de tuco sin cubrir la albóndiga. C v002 queda preservada como estudio anterior. C v003 mantiene la masa rojiza única, pero reconstruye la boca y la mandíbula para que las piezas dentales nazcan de las encías y no parezcan accesorios flotantes. C v001 y v002 permanecen en el historial.
3. Arrastrá el modelo para rotarlo; utilizá la rueda para acercar o alejar.
4. Cambiá una variable por vez cuando estés comparando una hipótesis visual.
5. Escribí qué querés probar y usá **Guardar como nueva versión**. Las versiones anteriores se conservan.
6. Compará A/B/C/D/E/F para Spaghetti y A/B/C/D para Rey Albóndiga. Elegí una candidata solo cuando la silueta, la cara y los materiales funcionen como conjunto.
7. Exportá GLB para conservar el modelo tridimensional y JSON para respaldar todo el historial.

## Alcance y límites honestos

- La geometría de esta primera versión se construye de manera procedural con parámetros editables de Three.js. No es un generador de texto-a-3D ni un escultor libre tipo Blender.
- No requiere API key, backend, cuenta ni servicio pago. El navegador sí necesita conexión para cargar Three.js desde jsDelivr y debe tener WebGL habilitado.
- Las variantes D, E y F de Spaghetti y los conceptos del Rey Albóndiga (A v001–v003, B v001, C v001–v003 y D v001–v003) son propuestas de diseño todavía no aprobadas. C cambia la silueta, la pose y la identidad culinaria; no reemplaza ni sobrescribe A o B. F reutiliza los fideos y el rostro de A, pero libera el soporte interior para que el tenedor atraviese el centro del espiral y quede rodeado por las hebras. El mango es mucho más alto y largo; las cuatro púas se prolongan ampliamente por debajo de los pies y quedan visibles de frente. El tenedor usa geometría simple low-poly y metal reflectante.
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

1. Hacer revisión visual del render D v003 a tamaño normal y de combate; comprobar uniones, dientes, corona, manto y lectura de silueta. La compilación por sí sola no equivale a una revisión visual.
2. Incorporar importación de GLB para revisar o continuar modelos externos.
3. Revisar y comparar A/B/C/D del Rey Albóndiga. Evaluar especialmente la dirección infantil y colorida de D en escala de combate; inspeccionar el render real desde frente y tres cuartos antes de aprobarla.
4. Agregar componentes reutilizables, materiales y presets para las demás criaturas.
5. Integrar modelos aprobados al runtime 3D del juego.
