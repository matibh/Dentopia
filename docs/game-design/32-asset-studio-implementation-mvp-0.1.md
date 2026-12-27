# 32. DENTOPIA Asset Studio — Implementación MVP 0.1

**Estado:** implementado en `main` y publicado en GitHub Pages  
**Versión:** 0.1.0  
**Fecha:** 27 de diciembre de 2026  
**Ubicación:** `public/asset-studio/`

Este documento registra lo que está implementado en el primer corte funcional del Studio y distingue esas funciones de las capacidades avanzadas que siguen pendientes. La visión completa del producto continúa en [DENTOPIA Asset Studio — Visión y MVP](31-dentopia-asset-studio.md).

## 1. Cómo abrirlo

La aplicación base ya está publicada y su URL es:

**https://matibh.github.io/Dentopia/asset-studio/**

El Studio vive dentro de `public/asset-studio/`. El workflow actual de GitHub Pages compila el proyecto principal y copia el directorio `public` a `dist`; el módulo Character Workshop se publica con la siguiente actualización del Studio.

## 2. Arquitectura utilizada

- Interfaz independiente en HTML, CSS y JavaScript nativo.
- Sin nuevas dependencias npm.
- Canvas 2D para dibujo, preview y composición de mapas.
- IndexedDB para guardar assets (incluidos PNG como Blob), paletas, mapas y fichas de personajes en un object store independiente.
- ZIP generado localmente en el navegador con archivos sin compresión.
- Backup/restauración JSON con imágenes embebidas como Data URLs.
- Manifest web app y service worker para instalación/caché offline.
- Fuentes del sistema y assets de interfaz locales; no requiere CDN de fuentes.

Las funciones locales no necesitan backend, claves ni APIs. La generación opcional de conceptos envía el prompt a Pollinations cuando el usuario la solicita; no transmite los PNG de la biblioteca.

## 3. Funciones disponibles

### Asset Library
- 12 briefs iniciales de referencia de DENTOPIA.
- Categorías, regiones, estados, búsqueda y filtros.
- Inspector para modificar nombre, categoría, descripción, estado y licencia.
- Importación de PNG, JPG y WebP de hasta 15 MB.
- Identificadores estables y metadatos por asset.
- Archivo de elementos reemplazados mediante estado Archived.

### Brief Builder y Prompt Builder
- Ficha de nuevo asset con categoría, región, paleta, pose, descripción y restricciones.
- Prompt de referencia en inglés según la categoría y las reglas regionales.
- Generador experimental Pollinations Free API Classic: genera conceptos bajo demanda, sin cuenta ni clave, y los guarda como Concept con metadatos. Límite documentado de una imagen por 45 segundos/IP, tamaño máximo 768×768 y marca de agua incrustada; ver [documento 33](33-free-image-generation-pollinations-classic.md).
- Copiar prompt y descargarlo como TXT.
- Guardar briefs en la biblioteca antes de disponer de arte final.

### Pixel Editor
- Lienzo configurable de 8 a 512 píxeles por lado.
- Tamaño inicial de 32×32 únicamente como preset del editor; no define el tamaño de sprite de DENTOPIA.
- Lápiz, borrador, relleno, línea, rectángulo y cuentagotas.
- Color HEX, paleta rápida, transparencia y visualización de grilla.
- Deshacer/rehacer con historial limitado.
- Importación de imagen, edición sobre el lienzo y guardado como PNG en la biblioteca.
- Exportación PNG.
- Procesador Pixel Art: redimensionado con vecino más cercano, reducción de resolución y cuantización al color más cercano de una paleta del proyecto, conservando transparencia. Undo/Redo restaura también las dimensiones anteriores.

### Palette Manager
- Paletas iniciales Dentopia Core y Tierras de Trigo.
- Edición de HEX y creación/eliminación de colores.
- Crear nuevas paletas y asignarles región.
- Exportar una paleta como JSON.

### Sprite Lab
- Agregar imágenes de la biblioteca a una secuencia.
- Preview con duración por frame configurable.
- Quitar y reordenar mediante agregar en el orden deseado.
- Exportar una tira horizontal PNG con celdas de tamaño uniforme y centrado.

### Tileset & Maps
- Blockout de 24×14 unidades lógicas.
- Pinceles de pasto, pasto sombra, camino, camino claro, trigo, trigo alto, cerco, agua, piedra, edificio y borrar.
- Guardar y reabrir mapas localmente.
- Exportar mapa JSON y preview PNG.
- Los colores del blockout no son el tileset final ni fijan una resolución interna.

### Quality Review
- Cola de assets Concept y Revision.
- Checklist de silueta, paleta, escala, transparencia y fuente/licencia.
- Notas de revisión.
- Aprobar solo cuando existe imagen y se completaron los cinco controles.
- Solicitar correcciones o guardar la revisión.

### Export Manager
- ZIP de producción con PNGs aprobados.
- Manifest con los metadatos de la biblioteca.
- Paletas y mapas JSON.
- Registro de fuentes y licencias.
- Backup JSON completo e importación para restaurar el workspace.

## 3.1. Character Workshop 0.1 — módulo adicional

El módulo adicional está especificado en [Character Workshop — Biblia visual y producción](34-character-workshop-production.md) y se integra en esta iteración del Studio.

- Fichas maestras con identidad, especie, rol, materiales, silueta, proporciones, expresión, rasgos fijos, restricciones, escala y paleta.
- Referencia maestra vinculada por ID a Asset Library.
- Cuatro poses base de baja complejidad: neutral, ataque, daño y victoria; se permiten poses personalizadas.
- Cada pose genera un brief de asset vinculado al ID del personaje y un prompt que repite las reglas de identidad.
- Importación de la imagen maestra y de cada pose desde la misma ficha.
- Checklist de seis puntos; la ficha solo se aprueba cuando la imagen maestra también está aprobada en Quality Review.
- Cambiar campos de identidad de un personaje aprobado lo devuelve a revisión.
- Exportación de ficha JSON, hoja visual PNG y Character Pack ZIP.
- IndexedDB pasa a versión 2 y agrega el object store `characters`; los assets, paletas y mapas existentes se conservan.
- Backup/restauración incorpora los registros de personajes y mantiene compatibilidad con backups previos sin ese campo.

## 4. Persistencia, backups y seguridad

Los assets, paletas, mapas y personajes se guardan en IndexedDB del perfil/navegador utilizado. No existe sincronización con GitHub ni una copia en la nube.

**Hacer backups con frecuencia.** Borrar los datos del sitio, usar otro navegador o abrir otro perfil no mueve automáticamente el workspace. El backup JSON permite restaurar assets, paletas, mapas y fichas de personajes en otro entorno compatible. Las versiones anteriores del backup, que no incluyen personajes, siguen siendo importables.

No incluir tokens personales ni claves secretas en archivos públicos. El Studio no contiene una integración de escritura al repositorio.

## 5. Límites conocidos de esta versión

El MVP 0.1 ofrece un flujo de producción real, pero todavía no equivale a todas las funciones de un editor profesional:

- Pixel Editor de una sola capa; no hay sistema de capas múltiples, máscaras o selección avanzada. El Pixel Art Processor es una aproximación automática que necesita corrección manual; no reemplaza el dibujo o limpieza profesional.
- No hay herramientas avanzadas de recorte, cuantización de paleta ni limpieza automática de pixel art.
- Sprite Lab es una tira simple; no tiene timeline por capas, onion skin, eventos ni animación avanzada.
- Tileset & Maps es un compositor de blockout; faltan autotiling, atlas de tiles, prefabs editables y máscaras de colisión detalladas.
- No hay vista comparativa automática contra una referencia maestra.
- La única generación integrada es Pollinations Free API Classic en modalidad experimental; no hay un generador multi-modelo ni una integración autenticada estable. El Prompt Builder y la importación manual siguen disponibles si el proveedor falla.
- No hay integración directa con GitHub para enviar assets al repositorio.
- No hay sincronización multi-dispositivo o colaboración.

Estas funciones pueden añadirse en iteraciones futuras, manteniendo el principio local-first y USD 0 como objetivo.

## 6. Verificación técnica del primer corte

- JavaScript principal analizado con el parser de V8: sintaxis correcta.
- Service worker analizado con el parser de V8: sintaxis correcta.
- Manifest JSON parseado correctamente.
- Se retiró la dependencia de Google Fonts para que la interfaz no necesite red externa.
- El workflow `Deploy DENTOPIA to GitHub Pages` terminó con build y deploy exitosos el 27 de diciembre de 2026. Run: [GitHub Actions #52119906430](https://github.com/matibh/Dentopia/actions/runs/52119906430).
- GitHub Pages reportó éxito para el sitio base `https://matibh.github.io/Dentopia/`; la aplicación está ubicada en `/asset-studio/`.

La verificación de sintaxis no reemplaza una sesión completa de pruebas visuales e interacción en navegador. Los primeros usos deben validar importación de imágenes grandes, persistencia, restauración de backups, edición y apertura del ZIP exportado.

## 7. Próxima etapa recomendada

Después de probar esta versión en Pages:
1. Pulir ergonomía y accesibilidad del Pixel Editor.
2. Agregar capas, selección, recorte y paleta indexada.
3. Convertir Map Lab en editor de tileset/autotiling y colisiones.
4. Añadir una timeline básica con onion skin.
5. Incorporar comparación lado a lado con referencias maestras.
6. Validar estabilidad, calidad y condiciones de Pollinations Classic; evaluar integraciones adicionales solo si mantienen un presupuesto real de USD 0 y autorización segura.

No sumar integraciones externas antes de comprobar el circuito completo con los assets reales de Tierras de Trigo.

## 8. Relación con otros documentos

- [Visión y MVP de Asset Studio](31-dentopia-asset-studio.md)
- [Guía visual — Tierras de Trigo](30-wheatlands-visual-style-guide.md)
- [Tileset modular — Tierras de Trigo](29-wheatlands-modular-tileset.md)
- [Pipeline de producción de arte](13-art-production-pipeline.md)
- [Dirección artística](07-art-direction.md)
