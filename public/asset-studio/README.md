# DENTOPIA Asset Studio

Aplicación web estática y local-first incluida en el repositorio DENTOPIA.

## Abrir

La aplicación está publicada en GitHub Pages:

- URL: https://matibh.github.io/Dentopia/asset-studio/
- Código fuente: `public/asset-studio/`

También puede abrirse localmente sirviendo esta carpeta con cualquier servidor estático.

## Qué incluye el MVP

- Biblioteca de assets con filtros, inspector y estados.
- Brief Builder y generación de prompts de referencia.
- Importación PNG/JPG/WebP con límite de 15 MB por archivo.
- Pixel Editor con lápiz, borrador, relleno, línea, rectángulo, cuentagotas, undo/redo y exportación PNG.
- Pixel Art Processor para reducir dimensiones con vecino más cercano y cuantizar colores a una paleta del proyecto, conservando transparencia y permitiendo deshacer.
- Palette Manager con paletas iniciales de Dentopia y Tierras de Trigo.
- Sprite Lab para secuencias cortas y spritesheets horizontales.
- Tileset & Maps con blockout lógico de 24×14.
- Quality Review y aprobación mediante checklist.
- Exportación ZIP de assets aprobados, manifest, paletas, mapas y registro de licencias.
- Backup JSON portable e importación para restaurar el proyecto.
- Caché offline de la aplicación mediante service worker.

## Almacenamiento y privacidad

Los proyectos se guardan en IndexedDB del navegador. Los datos no se sincronizan con GitHub ni se suben a ningún servidor. Exportá backups JSON periódicamente y guardalos en un lugar seguro.

Borrar los datos del sitio o cambiar de navegador/perfil puede eliminar el workspace local si no existe un backup.

## Generación asistida

El Prompt Builder prepara prompts para distintos generadores. También hay una integración experimental opcional con Pollinations Free API Classic: no requiere cuenta ni clave, permite una imagen nueva cada 45 segundos por IP y limita la salida a un área de 768×768. El servicio usa el modelo Sana y puede incrustar una marca de agua. Los resultados quedan guardados como Concept, nunca como Approved. Revisá la licencia específica del modelo antes de uso comercial. El endpoint puede cambiar o dejar de estar disponible; la importación manual sigue funcionando.

La generación envía el prompt a Pollinations. No incluyas información privada o confidencial.

## Límites conocidos de MVP 0.1

- Editor de píxeles de una sola capa; sin capas múltiples.
- Map Lab permite componer blockouts con colores y tipos de celda; todavía no importa/exporta tile atlases con reglas automáticas de autotiling.
- Sprite Lab arma una tira horizontal básica a partir de imágenes de la biblioteca; no es un editor de animación avanzado.
- No hay conexión directa con GitHub para publicar assets.
- Los estados de revisión son locales al navegador y al backup del proyecto.
- Los tamaños de lienzo son configurables; el valor inicial 32×32 es solo un punto de partida del editor, no una resolución aprobada para el juego.
