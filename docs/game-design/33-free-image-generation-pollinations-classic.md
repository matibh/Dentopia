# 33. Generación de imágenes experimental — Pollinations Free Classic

**Estado:** integración de código publicada en Pages; disponibilidad del proveedor no garantizada  
**Versión:** 0.1  
**Fecha:** 27 de diciembre de 2026  
**Objetivo:** permitir generar conceptos visuales desde el navegador con un servicio gratuito opcional, sin almacenar claves ni añadir backend

Esta integración agrega una vía real de generación a DENTOPIA Asset Studio. Se utiliza el endpoint Free API Classic de Pollinations para crear **conceptos de referencia**, que después se importan a la biblioteca como assets en estado Concept.

No es un generador ilimitado, no garantiza disponibilidad y no produce assets listos para el juego. El servicio puede cambiar o retirar el endpoint.

## 1. Proveedor y modalidad

- **Proveedor:** Pollinations.
- **Ruta:** `https://image.pollinations.ai/prompt/{prompt}`.
- **Autenticación:** Free API Classic no requiere cuenta, clave ni pago según la guía actual del proveedor.
- **Modelo:** `sana`.
- **Formato máximo documentado:** imagen ajustada dentro de un área de 768×768, manteniendo la relación de aspecto solicitada.
- **Límite:** una generación nueva cada 45 segundos por IP.
- **Marca de agua:** el wordmark de Pollinations queda incrustado en la imagen; el parámetro `nologo` no lo elimina.
- **Disponibilidad:** best effort; pueden aparecer respuestas 402, 403, 429 o 503, cambios de endpoint o errores temporales.

Referencias del proveedor:
- [Guía oficial Pollinations API — ruta Free API Classic](https://github.com/pollinations/pollinations/blob/main/.claude/skills/pollinations-api/SKILL.md)
- [Quick start oficial de Pollinations](https://github.com/pollinations/pollinations/blob/main/gen.pollinations.ai/src/docs/quick-start.md)
- [Términos de Pollinations](https://pollinations.ai/terms)
- [Ayuda y límites de uso](https://enter.pollinations.ai/help)

## 1.1. Advertencia de disponibilidad y contradicción documental

La disponibilidad de esta ruta no debe tratarse como garantizada. La documentación oficial actual mantiene una sección Free API Classic sin clave y continúa describiendo la ruta `image.pollinations.ai/prompt`, el límite de una imagen cada 45 segundos por IP y el modelo Sana. Sin embargo, en el issue oficial #17776 un comentario del mantenedor indicó que el hostname Classic reportado por el usuario era un endpoint antiguo/retirado y que la ruta nueva `gen.pollinations.ai/image/{prompt}` requiere clave. La documentación actual del nuevo endpoint también especifica que, sin clave, solo devuelve una URL exacta que ya está en caché; una generación nueva requiere autorización.

Fuentes oficiales consultadas el 27 de diciembre de 2026:
- [Quick Start actual — Pollinations](https://github.com/pollinations/pollinations/blob/main/gen.pollinations.ai/src/docs/quick-start.md) (todavía enumera Classic sin clave).
- [Skill REST API — Pollinations](https://github.com/pollinations/pollinations/blob/main/.claude/skills/pollinations-api/SKILL.md) (distingue Classic de las generaciones nuevas en `gen.pollinations.ai`).
- [Issue #17776 — comentario del mantenedor](https://github.com/pollinations/pollinations/issues/17776) (advierte que el hostname Classic era antiguo/retirado).
- [Image Generation actual](https://github.com/pollinations/pollinations/blob/main/gen.pollinations.ai/src/docs/image-generation.md) (la ruta nueva necesita clave para generar imágenes nuevas; sin clave solo responde desde caché).

Por esa contradicción, el Studio conserva el botón únicamente como **best effort experimental**. No se afirma que esté activo para todas las IPs ni que vaya a permanecer disponible. Si devuelve 401, 403, 404, 410, 402, 429, 503, CORS o una respuesta que no sea imagen, se debe usar el Prompt Builder y la importación manual. No agregar proxies, rotación de IPs ni claves compartidas.

## 2. Flujo dentro de Asset Studio

1. Completar un brief con nombre, categoría, región, descripción y restricciones.
2. Actualizar o revisar el prompt que prepara el Studio.
3. Elegir una proporción: 1:1, 3:2 o 2:3.
4. Pulsar manualmente **Generar concepto gratis**.
5. El navegador envía el prompt al endpoint Classic.
6. El Studio verifica el estado HTTP y que el tipo de contenido sea realmente una imagen.
7. Si la respuesta es válida, la guarda como Blob en IndexedDB.
8. Se crea una ficha nueva en Asset Library con estado **Concept**.
9. El usuario puede abrirla en Pixel Editor, compararla y corregirla.

No se generan imágenes al abrir el Studio, cambiar de pantalla o escribir en el brief. La llamada se produce solamente tras una acción explícita del usuario.

## 3. Parámetros y dimensiones

El Studio utiliza estas combinaciones dentro del límite documentado:

| Opción | Ancho | Alto |
|---|---:|---:|
| Cuadrado | 768 | 768 |
| Horizontal | 768 | 512 |
| Vertical | 512 | 768 |

Se genera una semilla para cada solicitud y se guarda en los metadatos para poder identificar el intento. El servicio puede devolver dimensiones finales distintas; el Studio registra las dimensiones reales leídas del archivo.

## 4. Manejo de errores y límites

- **HTTP 402 / FREE_LIMIT:** informar que se alcanzó el límite gratuito por IP y mostrar el valor de `Retry-After`, cuando el servidor lo envía.
- **HTTP 401 o 403:** informar que el endpoint Classic no está disponible o fue restringido; dejar funcionando el Prompt Builder y la importación manual.
- **HTTP 503:** indicar que el servicio está temporalmente ocupado.
- **Respuesta que no es imagen:** no guardarla como PNG/JPEG; mostrar un error y conservar el brief.
- **Error de red o CORS:** no guardar datos incompletos.

El Studio no intenta esquivar límites con proxies, rotación de IPs ni claves de terceros.

## 5. Tratamiento de los resultados

Toda salida de este proveedor se guarda inicialmente con:
- Estado: `concept`.
- Tags: `ai-generated`, `pollinations-classic`, `concept`.
- Fuente: `Pollinations Free API Classic`.
- Modelo: `sana`.
- Prompt, semilla, URL de solicitud y fecha.
- Advertencia: revisar la licencia específica del modelo antes de uso comercial.
- Advertencia: la marca de agua puede estar incrustada y el fondo puede no ser transparente.

La imagen no puede ser aprobada automáticamente. Debe pasar por revisión humana, limpieza y verificación de licencia/procedencia.

## 6. Uso en DENTOPIA

Esta vía es útil para:
- Explorar ideas visuales rápidamente.
- Buscar variantes de composición.
- Obtener referencias para dibujar manualmente.
- Probar la dirección artística antes de producir el sprite final.

No se recomienda utilizar directamente un resultado con marca de agua como sprite final. Tampoco se debe asumir que todos los modelos del servicio tienen la misma licencia o condiciones de uso comercial. Verificar la licencia de la versión concreta del modelo y cualquier condición del proveedor antes de incorporar el recurso a una publicación comercial.

## 7. Privacidad y datos

El prompt completo se envía a Pollinations para producir la imagen. No enviar contraseñas, tokens, datos personales, material confidencial ni contenido que no se quiera compartir con un proveedor externo.

El Studio no adjunta las imágenes de la biblioteca ni otros archivos del proyecto a esta generación. Solo transmite el prompt y los parámetros de tamaño/semilla.

## 8. Alternativas y continuidad

Si Pollinations Classic deja de funcionar:
- El Prompt Builder continúa preparando prompts.
- La biblioteca, Pixel Editor, paletas, mapas, revisión, backups y exportación siguen funcionando.
- El usuario puede importar resultados generados en cualquier otro servicio o dibujados manualmente.
- Una integración con el endpoint autenticado moderno de Pollinations se considerará por separado, con autorización propia del usuario y sin exponer claves privadas.

No integrar un secreto compartido en el código público ni ofrecer generación ilimitada bajo el plan USD 0.

## 9. Criterios de aceptación

- La generación se inicia solo al hacer clic.
- El Studio envía el prompt actual y la proporción seleccionada.
- Las respuestas que no sean imágenes se rechazan.
- Las respuestas válidas se guardan como Concepts y conservan metadatos.
- Se muestran errores de límite, autenticación y disponibilidad.
- Ninguna generación se marca como Approved.
- El resto del Studio sigue funcionando cuando el proveedor externo falla.

## 10. Relación con otros documentos

- [DENTOPIA Asset Studio — Visión y MVP](31-dentopia-asset-studio.md)
- [DENTOPIA Asset Studio — Implementación MVP 0.1](32-asset-studio-implementation-mvp-0.1.md)
- [Guía visual — Tierras de Trigo](30-wheatlands-visual-style-guide.md)
- [Pipeline de producción de arte](13-art-production-pipeline.md)
