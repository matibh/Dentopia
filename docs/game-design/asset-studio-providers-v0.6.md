# DENTOPIA Asset Studio — proveedores de generación v0.6

Fecha: 27 diciembre 2026

Esta versión conecta las credenciales de cuenta que el usuario introduce manualmente en la pestaña de Asset Studio. **No se incluyen claves reales en el repositorio, en backups ni en IndexedDB/LocalStorage.**

## Proveedores

| Proveedor | Integración | Credencial | Referencias visuales |
|---|---|---|---|
| AI Horde | API v2 asíncrona; clave aplicada al envío, consulta de cola y descarga de resultado | API key opcional; sin ella usa modo anónimo | No implementadas en este cliente |
| Pollinations | API actual `https://gen.pollinations.ai/image/{prompt}`, modelo `black-forest-labs/flux.1-schnell`; fallback Classic sin clave | Secret key `sk_` | No implementadas en este cliente |
| Cloudflare Workers AI | REST API, modelo `@cf/black-forest-labs/flux-1-schnell` | Account ID + API Token Workers AI | No implementadas en este cliente |
| NVIDIA NIM | REST API, modelo `black-forest-labs/flux-3-image-klein`; solo una imagen por request | NVIDIA API key | El endpoint Preview documenta imágenes de ejemplo predefinidas, no referencias arbitrarias cargadas por el usuario |
| Runware | FLUX 3 Image Klein; el cliente puede adjuntar una referencia del Asset Library | Runware API key | Sí, referencia desde Asset Library |

## Dónde cargar las claves

Abrir Asset Studio → Fábrica de sprites → Motores de generación. Desplegar el bloque correspondiente e introducir la credencial en el campo de contraseña.

- AI Horde: API key opcional. Con cuenta autenticada se prioriza sobre el modo anónimo.
- Pollinations API: secret key actual. Si queda vacío, se intenta el endpoint Classic legado y se respeta su espera local de 45 segundos.
- Cloudflare: Account ID y API Token con permisos para Workers AI.
- NVIDIA: API key del portal NVIDIA Developer / Build.

Las credenciales permanecen en variables en memoria durante esa pestaña. Al recargar la página habrá que ingresarlas nuevamente. El estado del lote se guarda sin las claves.

## Seguridad importante

El sitio es una aplicación estática de GitHub Pages. Las llamadas directas salen del navegador. Aunque las claves no se guardan en el código fuente ni en el almacenamiento local, quien controla esa misma sesión puede ver las solicitudes y sus encabezados en DevTools / Network. No usar desde equipos compartidos ni entregar una sesión abierta a terceros.

Para publicar el Studio a otras personas o permitir que genere cualquiera, la siguiente evolución debe ser un gateway de servidor (por ejemplo Cloudflare Worker) con las API keys como secrets y un control de acceso propio. No se deben copiar claves en JavaScript, HTML, GitHub Actions logs, issues, commits ni URLs.

**Claves que ya fueron pegadas en una conversación deben considerarse expuestas y revocarse antes de volver a usarlas.** Esta actualización no copia ni reutiliza esos valores.

## Límites y comportamiento

- AI Horde depende de máquinas voluntarias: cola, worker disponible, modelo y tiempos no están garantizados.
- Pollinations API actual requiere Bearer secret key para generar imágenes nuevas. El coste/límite depende del modelo y del presupuesto configurado en la cuenta. El fallback Classic es experimental.
- Cloudflare Workers AI tiene límites de cuota y consumo dependientes del plan/modelo.
- NVIDIA NIM es un endpoint de prueba / Preview; la disponibilidad y sus límites pueden cambiar. FLUX 3 Image Klein acepta una sola imagen de salida por request y dimensiones de al menos 512 px en múltiplos de 16.
- Las cuatro integraciones de texto a imagen no bloquean identidad con una Master Reference arbitraria. Para el flujo de identidad de Spaghetti, Runware es actualmente el proveedor integrado que admite referencia cargada desde Asset Library.

## Fuentes oficiales consultadas

- AI Horde API: https://aihorde.net/api/
- AI Horde source image modes: https://aihorde.net/docs/image/settings/source/
- Pollinations Image API: https://gen.pollinations.ai/docs/tag/image
- Pollinations Authentication: https://gen.pollinations.ai/docs/tag/authentication
- Cloudflare Workers AI REST API: https://developers.cloudflare.com/workers-ai/get-started/rest-api/
- NVIDIA FLUX 3 Image Klein API: https://build.nvidia.com/black-forest-labs/flux-3-image-klein/apireference
- Runware API keys: https://runware.ai/docs/models-api/api-keys
