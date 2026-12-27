# 45. DENTOPIA 3D Model Studio — Diseño e implementación inicial

**Estado:** MVP 0.1 implementado en GitHub Pages; herramienta en iteración  
**Versión:** 0.2.0  
**Fecha:** 27 de diciembre de 2026  
**Ruta:** `public/model-studio/`

## 1. Objetivo

Crear un taller propio, gratuito y accesible desde navegador para construir, comparar, iterar, aprobar y exportar modelos 3D de DENTOPIA. Se prioriza una criatura por vez para poder revisar su identidad antes de ampliar el roster.

El primer sujeto es Spaghetti, el protagonista jugable.

## 2. Acceso

- Aplicación: https://matibh.github.io/Dentopia/model-studio/
- Código: `public/model-studio/`
- Guía: [README del Studio](../../public/model-studio/README.md)

## 3. Enfoque técnico

El MVP utiliza Three.js r187.0, fijado en el import map de la aplicación. La geometría de Spaghetti se construye proceduralmente con mallas, curvas y tubos 3D. Los controles modifican parámetros de volumen, altura, hebras, giro, irregularidad, rostro, extremidades, color y rugosidad.

Esto es un modelador paramétrico específico para el lenguaje visual de DENTOPIA. No se presenta como escultura libre, IA de texto-a-3D ni reemplazo de Blender.

## 4. Funciones verificadas en el código del MVP

- Visor 3D con rotación por arrastre y zoom por rueda.
- Vista de silueta y grilla.
- Cuatro variantes de Spaghetti: A — Nudo vertical, B — Haz suelto y C — Espiral enrollada (conservadas), más D — Nido de hebras (nuevo constructor independiente).
- Controles para modificar parámetros de forma, rostro y material.
- Comparación paralela de las tres variantes.
- Historial de versiones por variante sin sobrescribir las iteraciones previas.
- Nota de revisión por versión.
- Estados Concept, Revision, Candidate y Approved.
- Checklist de identidad maestra que habilita aprobación explícita.
- Persistencia local en el navegador.
- Backup e importación del estado del Studio como JSON.
- Exportación de modelo GLB mediante GLTFExporter.
- Captura de vista previa PNG.

## 5. Flujo de trabajo

1. Elegir una variante.
2. Revisar la silueta desde varios ángulos.
3. Cambiar una variable principal por vez.
4. Guardar la modificación como una nueva versión, explicando qué se cambió.
5. Comparar versiones y variantes en las mismas condiciones.
6. Marcar una candidata cuando exista una mejora concreta.
7. Completar la revisión y aprobar manualmente solo después de validar la identidad.
8. Exportar el GLB y un backup JSON.

Las versiones descartadas se conservan. Una iteración no sobrescribe la anterior.

## 6. Persistencia y límites

- Los parámetros e historiales se guardan en localStorage del navegador.
- El guardado no sincroniza con GitHub ni con otros dispositivos.
- El usuario debe descargar backups JSON periódicos.
- La aplicación necesita cargar Three.js desde jsDelivr; no necesita API key.
- WebGL debe estar disponible en el navegador.
- El primer MVP exporta la geometría y materiales del modelo, pero no incluye rig, skinning ni clips de animación.
- La comparación paralela es una ayuda de revisión, no una evaluación automática de calidad.

## 7. Reglas para la siguiente iteración del Studio

- No construir varios personajes al mismo tiempo.
- La variante D no modifica el código ni el historial geométrico de A, B y C.
- No aprobar D hasta revisar la silueta, la lectura de fideos y la cara desde varios ángulos.
- No aprobar Spaghetti solo porque el modelo se visualice o exporte correctamente.
- Priorizar lectura de silueta, carácter, anatomía y reconocimiento como pasta.
- No agregar accesorios para ocultar una forma débil.
- Mantener separada la identidad del protagonista y Spaghetti Monster.
- Incorporar importación de GLB en una etapa posterior para recibir modelos externos.
- Mantener una exportación JSON portable para que el trabajo no quede encerrado en el navegador.

## 8. Siguientes entregables

1. Iterar D: fideos individuales, cara caricaturesca 3D, integración de ojos y boca, volumen y extremidades.
2. Elegir una silueta y documentar por qué supera a las demás.
3. Probar materiales y colores sin alterar la anatomía ya seleccionada.
4. Exportar un GLB candidato y revisar proporciones en la cámara del combate.
5. Solo después comenzar Soldado Tomate.
