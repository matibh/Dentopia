# DENTOPIA Asset Studio

Aplicación web estática y local-first incluida en el repositorio DENTOPIA.

## Abrir

La aplicación está publicada en GitHub Pages:

- URL: https://matibh.github.io/Dentopia/asset-studio/
- Código fuente: `public/asset-studio/`

También puede abrirse localmente sirviendo esta carpeta con cualquier servidor estático.

## Qué incluye el MVP 0.4

- **Sprite Factory**: generación y comparación de sprites 2D en ocho direcciones visuales; preset Spaghetti integrado con documentos 35–42; selectores independientes para las tres siluetas, tres rostros, tres materiales y tres paletas candidatas; selección de pose, proveedor y modelo; historial con metadatos y conexión con Character Workshop / Pixel Editor.
- Proveedores experimentales: AI Horde (sin cuenta, cola voluntaria), Pollinations Classic (sin clave, best effort) y Cloudflare Workers AI (token personal en memoria de pestaña; cuota gratuita diaria sujeta a límites).

## Qué incluye el MVP 0.1

- Biblioteca de assets con filtros, inspector y estados.
- Character Workshop para fichas maestras, referencias, reglas de identidad, checklist, cuatro poses base y variantes personalizadas.
- Brief Builder y generación de prompts de referencia.
- Importación PNG/JPG/WebP con límite de 15 MB por archivo.
- Pixel Editor con lápiz, borrador, relleno, línea, rectángulo, cuentagotas, undo/redo y exportación PNG.
- Pixel Art Processor para reducir dimensiones con vecino más cercano y cuantizar colores a una paleta del proyecto, conservando transparencia y permitiendo deshacer.
- Palette Manager con paletas iniciales de Dentopia y Tierras de Trigo.
- Sprite Lab para secuencias cortas y spritesheets horizontales.
- Tileset & Maps con blockout lógico de 24×14.
- Quality Review y aprobación mediante checklist.
- Exportación ZIP de assets aprobados, manifest, paletas, mapas, personajes y registro de licencias.
- Exportación de ficha JSON, hoja visual PNG y Character Pack ZIP por personaje.
- Backup JSON portable e importación para restaurar el proyecto.
- Caché offline de la aplicación mediante service worker.

## Almacenamiento y privacidad

Los proyectos (incluidas las fichas de Character Workshop) se guardan en IndexedDB del navegador. Los datos no se sincronizan con GitHub ni se suben a ningún servidor. Exportá backups JSON periódicamente y guardalos en un lugar seguro.

Borrar los datos del sitio o cambiar de navegador/perfil puede eliminar el workspace local si no existe un backup.

## Generación asistida

El Prompt Builder prepara prompts para distintos generadores. También hay un botón experimental para Pollinations Free API Classic. La documentación oficial todavía describe una ruta sin clave, pero la disponibilidad del hostname es contradictoria: un comentario de un mantenedor señaló que la ruta antigua pudo haber sido retirada, mientras el endpoint nuevo necesita clave para generar imágenes nuevas. Por eso el botón es best effort y puede fallar. Cuando la ruta Classic responda, el límite documentado es una imagen cada 45 segundos por IP, dentro de un área 768×768, con modelo Sana y marca de agua. Los resultados quedan como Concept, nunca Approved. Revisá la licencia del modelo antes de uso comercial. Prompt Builder e importación manual siempre están disponibles.

La generación envía el prompt y el brief al proveedor elegido. AI Horde utiliza workers voluntarios y puede tener cola; Pollinations Classic es best effort; Cloudflare Workers AI requiere que ingreses tu token personal en la pestaña. El token de Cloudflare no se guarda en IndexedDB ni en backups, pero se transmite desde tu navegador al proveedor. No uses tokens en equipos compartidos ni envíes información privada o confidencial.

## Límites conocidos de MVP 0.3

- **Referencia real:** solo Runware recibe la imagen maestra como `inputs.referenceImages` en esta versión.
- Los proveedores se invocan directamente desde el navegador. Las claves BYOK quedan en memoria, pero siguen siendo visibles en el tráfico de red y DevTools; esta modalidad es para uso personal, no para publicar un Studio con claves compartidas. Runware recomienda llamar su API desde un servidor.
- Cloudflare y NVIDIA pueden rechazar llamadas directas desde GitHub Pages por políticas CORS/preflight o restricciones de su endpoint. En ese caso la tarea fallará con un mensaje de conexión; se necesita un gateway propio en un Worker/servidor con secretos para una integración pública más robusta. AI Horde, Cloudflare y Pollinations trabajan desde texto; el endpoint Preview de NVIDIA solo permite imágenes de ejemplo predefinidas, no el archivo del usuario.
- Los trabajos activos necesitan que la pestaña permanezca abierta para consultar y almacenar resultados. El estado del lote se conserva localmente; al reabrir, las solicitudes asíncronas de AI Horde pueden retomarse por ID. Las llamadas síncronas interrumpidas deben reintentarse.
- La galería de Sprite Factory muestra todos los resultados guardados con la etiqueta `sprite-factory`; un lote grande puede consumir memoria del navegador al mostrar miniaturas.
- No se garantiza transparencia real en las salidas de IA; comprobar y limpiar el fondo en Pixel Editor.
- AI Horde puede ser lento, tener pocos workers o no tener disponible un modelo determinado. Las solicitudes sin worker asignado tienen una vida normal de cola aproximada de 20 minutos; se cancelan preventivamente cuando la ETA supera la vigencia restante, porque consultar su estado no renueva la vida de la solicitud. Pollinations Classic puede cambiar o fallar.
- Cloudflare Workers AI es opcional, requiere cuenta y token propio, y la cuota gratuita puede agotarse diariamente. El token solo vive en memoria mientras la pestaña está abierta.
- Los estilos distintos de Pixel Art moderno son estudios experimentales y no cambian la dirección artística oficial del juego.

## Límites conocidos de MVP 0.1

- Editor de píxeles de una sola capa; sin capas múltiples.
- Map Lab permite componer blockouts con colores y tipos de celda; todavía no importa/exporta tile atlases con reglas automáticas de autotiling.
- Sprite Lab arma una tira horizontal básica a partir de imágenes de la biblioteca; no es un editor de animación avanzado.
- No hay conexión directa con GitHub para publicar assets.
- Los estados de revisión son locales al navegador y al backup del proyecto.
- Las fichas de personaje agregan un object store IndexedDB propio; la migración conserva los assets y demás datos existentes.
- Los tamaños de lienzo son configurables; el valor inicial 32×32 es solo un punto de partida del editor, no una resolución aprobada para el juego.
