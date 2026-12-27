# 34. Character Workshop — Biblia visual y producción de personajes

**Estado:** implementación funcional en la rama de trabajo; pendiente de publicación  
**Versión:** 0.1  
**Fecha:** 27 de diciembre de 2026  
**Ubicación:** módulo Character Workshop de DENTOPIA Asset Studio

## 1. Objetivo

Character Workshop administra la identidad visual de cada personaje por separado de sus imágenes y poses. La ficha maestra funciona como referencia de continuidad: permite recordar qué hace reconocible al personaje, qué elementos no pueden alterarse y cómo deben producirse sus variantes.

No es un generador automático de personajes ni declara canon por sí mismo. Las fichas, poses y conceptos nuevos son propuestas de producción hasta que se revisan y aprueban.

## 2. Flujo principal

1. Crear una ficha con nombre, especie, tipo de personaje, región y rol.
2. Definir identidad, materiales, silueta, anatomía, proporciones, expresión y rasgos distintivos.
3. Registrar reglas innegociables, elementos que deben evitarse y referencia de escala.
4. Vincular una paleta del proyecto.
5. Importar una imagen maestra o seleccionar un asset visual existente de la Asset Library.
6. Producir únicamente las poses necesarias para el uso previsto.
7. Revisar las seis condiciones de identidad.
8. Aprobar la referencia maestra en Quality Review y luego aprobar la ficha del personaje.
9. Exportar ficha JSON, hoja visual PNG o Character Pack ZIP.

## 3. Modelo de datos

Los personajes se almacenan en un object store propio llamado `characters` dentro de IndexedDB. Cada registro conserva:

- ID estable, nombre, especie, tipo, región y rol.
- Frase de identidad.
- Materiales y superficie.
- Silueta maestra.
- Anatomía y proporciones.
- Expresión y personalidad.
- Rasgos distintivos permanentes.
- Reglas innegociables y elementos que deben evitarse.
- Referencia de escala y paleta vinculada.
- ID del asset que funciona como referencia maestra.
- Estado, versión, notas e historial básico de revisión.
- Colección de poses y sus IDs de assets vinculados.
- Seis controles de consistencia.

Las imágenes originales continúan viviendo en Asset Library. La ficha de personaje guarda referencias por ID y no duplica los PNG. Esto mantiene una única fuente de verdad para cada imagen.

## 4. Estados y aprobación

- **Draft:** ficha creada, todavía en definición.
- **Revision:** requiere cambios o volvió a revisión después de una modificación.
- **Approved:** identidad maestra validada.
- **Archived:** personaje retirado del roster activo.

La aprobación requiere:
1. Una referencia maestra con imagen vinculada.
2. Que ese asset también esté aprobado en Quality Review.
3. Los seis controles de identidad marcados:
   - Silueta.
   - Proporciones y anatomía.
   - Materiales y texturas.
   - Paleta y valores.
   - Rasgos distintivos.
   - Referencia maestra disponible y revisada.

Editar un campo de identidad de un personaje aprobado devuelve su estado a Revision y elimina la marca de aprobación anterior. Cambiar una pose no redefine automáticamente la identidad maestra.

## 5. Pose Library

El set inicial evita animaciones extensas y secuencias con muchos cuadros. Propone cuatro poses estáticas reutilizables:

| Clave | Pose | Uso |
|---|---|---|
| `idle` | Neutral / Idle | Referencia base de postura y lectura |
| `attack` | Attack | Silueta de ataque |
| `hurt` | Damage / Hurt | Reacción breve al recibir daño |
| `victory` | Victory | Resultado o celebración |

Se pueden añadir poses personalizadas. Cada pose crea un brief de asset vinculado al personaje, reutiliza sus reglas de identidad y conserva su propio prompt, notas y referencia visual.

Una pose no debe convertirse en un rediseño. Mantiene la anatomía, proporciones, materiales, accesorios permanentes, paleta y ángulo de cámara del personaje maestro.

## 6. Prompts y generación externa

El Workshop construye prompts en inglés a partir de la ficha maestra y la pose seleccionada. Los prompts insisten en que la imagen de referencia maestra es la fuente de verdad y enumeran los elementos que deben permanecer constantes.

El prompt puede copiarse para utilizarse en herramientas externas. Esta versión no adjunta automáticamente el archivo maestro a un modelo de imagen y no promete consistencia visual automática. Cuando se utilice un generador externo, el usuario debe adjuntar manualmente la referencia visual cuando el proveedor lo permita.

Los resultados se importan como assets y deben pasar por edición y revisión humana.

## 7. Referencias e importación

- Una imagen maestra puede importarse directamente desde la ficha.
- Una pose puede recibir un PNG nuevo o reemplazar el archivo ya vinculado.
- La importación crea o actualiza el asset en Asset Library.
- El asset queda marcado con el ID del personaje y la clave de pose.
- Las imágenes se normalizan a PNG cuando corresponde y se conserva la procedencia del archivo.
- La importación mantiene los límites de tamaño de la biblioteca.

## 8. Exportaciones

### Ficha JSON
Incluye identidad, reglas, paleta, estado, notas, poses y metadatos de los assets vinculados. No duplica imágenes.

### Hoja visual PNG
Genera una hoja de consulta con cabecera, identidad, referencia maestra y hasta cuatro previews de pose. Es una hoja de revisión, no un spritesheet de runtime.

### Character Pack ZIP
Incluye `character.json`, la referencia maestra disponible, los PNG de poses vinculadas y la hoja visual. El paquete conserva los estados y la procedencia para diferenciar material en revisión de material aprobado.

El backup general del Studio incorpora el object store `characters` y mantiene compatibilidad de importación con backups anteriores que no contengan personajes.

## 9. Persistencia y migración

La base local pasa de IndexedDB versión 1 a versión 2. La actualización agrega el object store `characters` sin borrar ni recrear `assets`, `palettes` o `maps`.

Los registros de personaje se guardan en el mismo navegador que el resto del Studio. Exportar un backup JSON es necesario para trasladarlos a otro navegador o perfil.

## 10. Límites conocidos de 0.1

- No hay rigging, esqueleto, animación por huesos ni timeline.
- No hay comparación de imágenes por visión computacional ni detección automática de cambios de silueta.
- No hay generación de imagen con la referencia adjunta de forma directa.
- El prompt ayuda a repetir reglas, pero no garantiza que un modelo externo respete la identidad.
- La consistencia se verifica mediante la referencia y los controles humanos.
- La hoja visual exportada incluye la referencia maestra y hasta cuatro poses; para poses adicionales se utiliza Character Pack.
- La ficha no cambia por sí misma el lore aprobado del juego.

## 11. Criterios de aceptación

- Crear y editar fichas sin perder assets previos.
- Vincular una referencia maestra ya existente o importarla desde el Workshop.
- Crear un brief de pose que conserva el ID del personaje y su prompt de identidad.
- Importar o reemplazar la imagen de una pose y verla en la ficha.
- Aprobar solo si la referencia maestra ya está aprobada y se completaron los seis controles.
- Revertir a Revision al cambiar campos de identidad de un personaje aprobado.
- Exportar JSON, PNG y ZIP con enlaces y metadatos consistentes.
- Incluir personajes en backup/restauración sin romper backups anteriores.
- Mantener el flujo local-first sin APIs pagas obligatorias.

## 12. Relación con otros documentos

- [Biblia de especies y criaturas](20-species-and-creature-bible.md)
- [Dirección artística](07-art-direction.md)
- [DENTOPIA Asset Studio — Visión y MVP](31-dentopia-asset-studio.md)
- [Implementación Asset Studio MVP 0.1](32-asset-studio-implementation-mvp-0.1.md)
- [Generación experimental con Pollinations](33-free-image-generation-pollinations-classic.md)
- [Pipeline de producción de arte](13-art-production-pipeline.md)
