# 43. Sprite Factory — Generación y comparación multiestilo

**Estado:** IMPLEMENTADO EN DENTOPIA ASSET STUDIO 0.4  
**Fecha:** 27 de diciembre de 2026  
**Alcance:** producción de conceptos de sprites 2D mediante prompts documentados, comparación de estilos y proveedores externos opcionales.

---

## 1. Objetivo

Incorporar una fábrica de sprites al Studio para crear variantes desde el propio navegador sin instalar software ni asumir un gasto obligatorio. El flujo utiliza las fichas y reglas de DENTOPIA, permite cambiar el estilo visual sin cambiar la identidad y conserva cada salida como concepto revisable.

La fábrica no sustituye al Pixel Editor. Los generadores producen una base visual; la limpieza, el recorte, la reducción de resolución, la cuantización de paleta y la aprobación siguen siendo parte del proceso local.

## 2. Integración con los documentos de diseño

El preset de Spaghetti incorpora el contenido operativo de los documentos:

- **35 — Ficha maestra:** criatura jugable formada por hebras, separada de Spaghetti Monster y todavía en Draft.
- **36 — Silueta:** nudo vertical, haz suelto y espiral; ninguna alternativa aprobada.
- **37 — Anatomía:** masa central, hebras agrupadas, cara integrada y extremidades cortas como propuesta.
- **38 — Rostro:** explorar dos ojos ovalados y boca pequeña; tratamiento definitivo pendiente.
- **39 — Material:** comparar pasta cocida satinada, mate seca y suave/fresca.
- **40 — Paleta:** paleta dorada A provisional: `#FFF0B8`, `#F6D77A`, `#DDA642`, `#A96B2D`, `#70452B`, `#38251F`.
- **41 — Especificación maestra:** identidad, límites y controles para comparar neutral y ataque.
- **42 — Plan de producción:** variantes con escala, orientación e iluminación constantes; nomenclatura y revisión.

Cuando el usuario elige otro personaje de Character Workshop, el prompt utiliza sus campos de identidad, materiales, silueta, proporciones, expresión, rasgos distintivos, reglas y elementos a evitar.

El preset de Spaghetti es un punto de partida. Sus decisiones visuales permanecen explícitamente como candidatas, no como canon.

## 3. Estilos disponibles

| ID | Estilo | Estado dentro de DENTOPIA |
|---|---|---|
| `modern-pixel` | Pixel art moderno, clusters limpios y paleta controlada | Dirección vigente del juego |
| `16bit-rpg` | Pixel art RPG 16-bit | Estudio comparativo |
| `handheld-pixel` | Pixel art portátil de baja resolución | Estudio comparativo |
| `hd-pixel` | Pixel art HD indie | Estudio comparativo |
| `2d-cartoon` | Cartoon 2D dibujado | Estudio comparativo, no pixel |
| `2d-cel` | 2D cel-shaded | Estudio comparativo, no pixel |
| `2d-painted` | Ilustración 2D pintada | Estudio comparativo, no pixel |
| `2d-vector` | Vectorial 2D | Estudio comparativo, no pixel |

Cambiar el estilo modifica únicamente la presentación solicitada en el prompt. No altera la dirección artística decidida ni convierte una alternativa en canon.

## 4. Proveedores y restricciones

### AI Horde — opción gratuita principal

- API pública de generación asíncrona.
- Solicitudes anónimas con la clave pública de uso anónimo de AI Horde.
- El cálculo se realiza en workers voluntarios; la prioridad anónima es inferior y la espera depende de workers y modelos disponibles.
- La aplicación consulta modelos con workers activos cuando el usuario lo solicita, y permite modo automático.
- Se consulta el endpoint de estado hasta terminar y luego se descarga el resultado.
- El servicio es gratuito, pero no ofrece velocidad ni disponibilidad garantizadas.

### Pollinations Classic — fallback experimental

- La ruta Classic está documentada sin API key, sin inicio de sesión y sin pago.
- La documentación describe una imagen cada 45 segundos por IP, con salida ajustada a un área de 768×768 y modelo Sana.
- La nueva API `gen.pollinations.ai` es diferente: requiere una clave secreta. Sus modelos con etiqueta Free todavía exigen saldo elegible positivo y tienen límites compartidos.
- Por eso el Studio usa solamente la ruta Classic como intento sin clave. No se debe confundir con una cuota gratuita permanente de la API nueva.

### Cloudflare Workers AI — opción con cuenta propia

- Modelo integrado: `@cf/black-forest-labs/flux-1-schnell`.
- El plan Free ofrece una asignación de 10.000 Neurons por día; el límite se restablece diariamente y las solicitudes posteriores al límite pueden fallar.
- Requiere Account ID y un API token con los permisos adecuados.
- El token se mantiene únicamente en la memoria de la pestaña. No se guarda en IndexedDB, backups ni archivos del repositorio.
- La llamada se realiza desde el navegador del usuario. Para un despliegue multiusuario o un Studio público compartido se debe reemplazar esta modalidad por un proxy propio con secreto en servidor.

No se incluye Hugging Face Inference Providers como proveedor gratuito permanente: su tabla actual de precios indica que las cuentas Free no reciben créditos mensuales de Inference Providers.

## 5. Seguridad y privacidad

- No escribir claves de usuario en el código del repositorio.
- No incluir tokens en prompts, metadatos, backups, archivos exportados ni capturas.
- El token de Cloudflare solo se utiliza en la llamada HTTPS iniciada por el propio usuario y permanece en memoria hasta que se recarga o se cierra la pestaña.
- No utilizar esta opción en un equipo compartido.
- Los prompts y la descripción del personaje se envían al proveedor seleccionado. No introducir información privada o confidencial.
- La biblioteca de assets y las fichas del proyecto continúan almacenándose en IndexedDB local.

## 6. Flujo de producción

1. Elegir un personaje del Character Workshop o el preset documental de Spaghetti.
2. Elegir uno de los ocho estilos.
3. Elegir pose neutral, ataque o daño opcional.
4. Seleccionar proveedor, modelo cuando corresponda y tamaño de generación.
5. Revisar el prompt completo que incorpora los límites de identidad.
6. Generar una variante.
7. Comparar resultados en el historial Sprite Factory.
8. Abrir la imagen en Pixel Editor para limpiar el fondo, recortar, pixelar y cuantizar la paleta.
9. Mantener el asset como Concept o vincularlo manualmente a la ficha maestra/pose.
10. Aprobar únicamente tras Quality Review y los seis controles de Character Workshop.

La referencia maestra existente se representa en las reglas textuales, pero los proveedores integrados en esta versión son text-to-image y no reciben automáticamente la imagen maestra como referencia visual. La comparación humana sigue siendo obligatoria.

## 7. Estados y aceptación

Cada generación se guarda en Asset Library como `concept`, con prompt, proveedor, modelo, seed cuando existe, estilo, pose, dimensiones y notas de revisión.

Nunca se aprueba automáticamente.

Criterios de aceptación:
- Crear variantes de las ocho direcciones visuales.
- Mantener la misma identidad textual y modificar solo la instrucción de estilo.
- Guardar resultados en Asset Library sin sobrescribir variantes anteriores.
- Abrir cada resultado en Pixel Editor.
- Vincular una variante neutral como candidata a Master Reference o una pose a la ficha seleccionada.
- Mantener el personaje en Draft/Revision hasta la aprobación manual.
- No perder assets existentes ni fichas guardadas al actualizar el Studio.
- No requerir un proveedor pago para utilizar el resto del Studio.

## 8. Límites conocidos

- Los modelos pueden incumplir las reglas de anatomía, texto, número de personajes o estilo.
- Un prompt de transparencia no garantiza canal alpha real.
- AI Horde depende del número, estado y capacidades de sus workers voluntarios.
- Pollinations Classic puede quedar indisponible o cambiar sus restricciones.
- Cloudflare Workers AI requiere una cuenta propia y cuota disponible; sus tokens no deben compartirse.
- La imagen maestra no se adjunta automáticamente en los endpoints text-to-image de esta integración.
- Los estudios de material, paleta y silueta requieren evaluación visual en Pixel Editor y en la composición de combate.
- El resultado de IA es un concepto, no un sprite de runtime aprobado.

## 9. Referencias oficiales

- AI Horde: https://api.stablehorde.net/docs/image/
- AI Horde API integration: https://github.com/Haidra-Org/AI-Horde/blob/main/README_integration.md
- Pollinations Classic / nueva API: https://gen.pollinations.ai/docs/tag-group/generation
- Pollinations ayuda y modelos Free: https://enter.pollinations.ai/help
- Cloudflare Workers AI pricing: https://developers.cloudflare.com/workers-ai/platform/pricing/
- Cloudflare FLUX.1 schnell: https://developers.cloudflare.com/workers-ai/models/flux-1-schnell/
- Hugging Face Inference Provider pricing: https://huggingface.co/docs/inference-providers/pricing


## 10. Selectores de variantes para Spaghetti

La fábrica ahora permite elegir por separado las alternativas descritas en los estudios originales. No se mezclan todas las alternativas en un único prompt; solo se incorpora la opción seleccionada para cada variable.

### Silueta — documento 36
- **A. Nudo vertical:** cuerpo compacto, vertical y ligeramente asimétrico, con hebras agrupadas y pocos extremos reconocibles.
- **B. Haz suelto:** masa central más ancha o equilibrada, algunos extremos grandes y abiertos, asimetría deliberada y sin ruido de decenas de fideos.
- **C. Espiral enrollada:** flujo de hebras curvo o en S, conectado al cuerpo; no debe confundirse con Fusilli ni parecer un adorno separado.

### Rostro — documento 38
- **A. Simple y expresivo:** dos ojos ovalados legibles, pupilas dirigidas hacia el enemigo y boca pequeña integrada.
- **B. Mínimo:** dos ojos pequeños y boca casi imperceptible, siempre legibles a tamaño real de combate.
- **C. Integrado entre hebras:** cara situada en un espacio natural del cruce de hebras, sin máscara ni parche facial.

### Material — documento 39
- **A. Pasta cocida satinada:** superficie cálida y lisa, brillo muy controlado y sombras de contacto cálidas.
- **B. Pasta seca mate:** acabado firme, mate y con variación tonal discreta.
- **C. Pasta fresca suave:** curvas compactas, sombras redondeadas y brillo mínimo, sin parecer masa, goma o gelatina.

### Paleta — documento 40
- **A. Dorada cocida:** `#FFF0B8`, `#F6D77A`, `#DDA642`, `#A96B2D`, `#70452B`, `#38251F`.
- **B. Crema:** `#FFF4D8`, `#F2DDAA`, `#D8B879`, `#A98250`, `#654A35`, `#30231D`.
- **C. Ámbar:** `#FFE0A0`, `#F4B95F`, `#C98235`, `#8F512A`, `#593323`, `#2C1E1A`.

Las tres paletas están disponibles también en Palette Manager como muestras editables. Sus seis colores siguen siendo provisionales.

### Registro y comparación

Cada imagen guarda las claves de silueta, rostro, material y paleta junto al estilo, pose, proveedor, modelo y prompt. La tarjeta del historial muestra la combinación aplicada. Así se puede comparar una sola variable cada vez o explorar combinaciones nuevas sin perder la trazabilidad.

Para la selección final, seguir el orden controlado del documento 42. Una combinación generada no se convierte en canon ni modifica la identidad guardada en Character Workshop.


## 11. Batch Production Center

La fábrica produce un lote cruzando cuatro dimensiones: proveedores, estilos, poses y cantidad por combinación. La interfaz muestra la cantidad total antes de iniciar y solicita confirmación para lotes superiores a 120 imágenes.

- Proveedores independientes: AI Horde, Pollinations Classic, Cloudflare Workers AI, Runware y NVIDIA NIM Preview.
- Estilos: uno, varios o todos los ocho estilos del proyecto.
- Poses: Neutral, Attack y Hurt opcional, seleccionables juntas.
- Cantidad: de 1 a 20 imágenes por combinación.
- Tamaños de salida: 512×512, 768×768 y 768×512. Runware en modo referencia toma el tamaño de la imagen de referencia por la dependencia de parámetros de su modelo.
- Se guardan todas las imágenes individuales recibidas en Asset Library como Concept.

### Colas y concurrencia

Cada proveedor trabaja en su propio carril. AI Horde puede procesar hasta cuatro trabajos del lote en paralelo; Runware hasta dos; Cloudflare, Pollinations y NVIDIA avanzan de forma serial en cada carril. Pollinations aplica un límite compartido de 45 segundos entre llamadas del navegador/IP.

El monitor muestra:
- estado local: pendiente, en cola externa, procesando, terminado, fallido o bloqueado;
- imágenes guardadas y progreso reportado remotamente;
- posición de cola, espera estimada, workers compatibles, esperando y procesando cuando el proveedor lo informa;
- tiempo transcurrido por trabajo y por lote;
- destino remoto, modelo, worker cuando está disponible y costo devuelto por el proveedor;
- vigencia restante de AI Horde antes de que expire una solicitud aún no asignada.

La ETA es información del proveedor, no una promesa. AI Horde mantiene normalmente una vida de solicitud de 20 minutos desde su creación/refresco; consultar su estado no renueva esa vigencia. Cuando la solicitud aún no fue asignada y la ETA informada supera el tiempo de vida restante, la fábrica la cancela preventivamente y presenta un error reintentable. Si ya se asignó un worker, el monitor continúa observando el mismo ID remoto.

### Controles del lote

- **Pausar:** detiene la asignación de trabajos aún no iniciados; las llamadas ya enviadas continúan.
- **Reanudar:** vuelve a procesar los trabajos pendientes y desbloquea proveedores que ya se hayan configurado.
- **Cancelar:** solicita la cancelación de los trabajos de AI Horde y detiene nuevos trabajos locales. Una llamada síncrona ya enviada puede terminar igualmente.
- **Reintentar:** reencola los trabajos fallidos, bloqueados o cancelados que todavía tengan imágenes pendientes, sin borrar los resultados que ya fueron guardados.

El estado del lote se conserva en localStorage del navegador, sin incluir claves ni blobs de imagen. Las imágenes permanecen en IndexedDB. La pestaña debe permanecer abierta para el seguimiento en vivo y para guardar las respuestas. Al volver a abrir, AI Horde puede retomarse con su ID remoto; los trabajos síncronos interrumpidos se marcan para reintento.

## 12. Consistencia y exportación de spritesheets

La consistencia se trabaja en dos etapas diferentes:

1. **Referencia maestra:** elegir la mejor imagen neutral, limpiarla en Pixel Editor y aprobarla como referencia de identidad tras los controles de Character Workshop.
2. **Variantes de pose:** generar Neutral, Attack y Hurt de forma individual usando la misma referencia visual cuando el proveedor permita image-to-image/reference input.

En Asset Studio 0.4, Runware FLUX 3 Image Klein es el proveedor integrado que recibe la imagen maestra real como referencia (hasta cuatro referencias según su contrato). AI Horde, Cloudflare y Pollinations utilizan solo el prompt; NVIDIA NIM Preview expone imágenes de ejemplo predefinidas, no la imagen maestra propia. Por eso las variantes de los proveedores de solo texto pueden apartarse del diseño y deben compararse antes de aprobar.

Los candidatos se agregan de forma individual al Sprite Lab. Al exportar el **Sprite Bundle ZIP** se incluyen:
- `spritesheet.png`: hoja horizontal de una fila, una celda por imagen, sin escalado, alineada al centro y a la base;
- `individual/*.png`: archivos originales por separado;
- `frames.json`: ID de asset, título, pose, estilo, proveedor, posición del frame, tamaño de imagen, tamaño de celda y reglas de alineación.

La hoja horizontal es un atlas de poses seleccionadas; no equivale a una secuencia de animación temporal. Para Spaghetti MVP se priorizan Neutral y Attack. Hurt puede añadirse si las pruebas lo justifican; la reacción de daño puede resolverse con movimiento y efectos programados.

## 13. Política de proveedores y presupuesto

- **AI Horde:** generación comunitaria gratuita sin cuenta, basada en workers voluntarios. El Studio permite agregar una API key opcional de cuenta gratuita para mejorar prioridad; la clave queda en memoria. La prioridad anónima y la cola pueden ser lentas; una solicitud puede expirar.
- **Pollinations Classic:** endpoint legado sin clave en modo best effort; no debe tratarse como una API con disponibilidad garantizada.
- **Cloudflare Workers AI:** cuota gratuita compartida de 10.000 Neurons por día en el plan Free. Al agotarla, las nuevas solicitudes Free fallan; el Studio no fuerza un upgrade ni habilita cobros.
- **NVIDIA NIM Preview:** el modelo anuncia un endpoint gratuito de prototipo, pero el acceso y los cupos pueden variar por cuenta/modelo. Su endpoint integrado no acepta el archivo de referencia del usuario.
- **Runware:** la opción más directa para reference-to-image y lotes de hasta veinte imágenes, pero es de pago por uso una vez agotada cualquier promoción. El Studio solicita confirmación explícita antes de incluirlo en un lote.

Para mantener presupuesto USD 0, usar primero AI Horde con key gratuita, Cloudflare dentro de su cuota Free y NVIDIA NIM Preview si la cuenta tiene acceso; dejar Runware desmarcado. No existe garantía de producir cantidades grandes con buena velocidad y calidad usando únicamente APIs gratuitas; las colas comunitarias y cuotas tienen límites reales.

### Seguridad y CORS desde GitHub Pages
La versión actual envía solicitudes directamente desde el navegador. Aunque las claves personales no se escriben en archivos ni en localStorage, quien controla esa pestaña puede verlas en DevTools y en el tráfico de red. Esta arquitectura es solo para uso personal/BYOK; Runware recomienda realizar llamadas desde un servidor. Además, algunos proveedores pueden bloquear solicitudes de origen cruzado o preflight CORS desde GitHub Pages. Si eso ocurre, el trabajo se marcará como fallido y deberá integrarse un gateway propio (por ejemplo, un Cloudflare Worker con secretos) para hacer la llamada server-side y devolver CORS limitado al origen del Studio.

## 14. Referencias técnicas oficiales

- AI Horde status and generation API: https://aihorde.net/api
- AI Horde integration guide: https://github.com/Haidra-Org/AI-Horde/blob/main/README_integration.md
- Cloudflare Workers AI pricing: https://developers.cloudflare.com/workers-ai/platform/pricing/
- NVIDIA FLUX 3 Image Klein Preview: https://build.nvidia.com/black-forest-labs/flux-3-image-klein
- Runware FLUX 3 Image Klein: https://runware.ai/docs/models/bfl-flux-3-image-klein
- Runware API authentication and output delivery: https://runware.ai/docs/models-api/authentication
- ComfyUI local HTTP/WebSocket routes (posible proveedor local futuro): https://github.com/Comfy-Org/docs/blob/main/development/comfyui-server/comms_routes.mdx
