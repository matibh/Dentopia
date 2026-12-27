# 31. DENTOPIA Asset Studio — Visión y MVP

**Estado:** propuesta de herramienta de producción  
**Versión:** 0.1  
**Fecha:** 27 de diciembre de 2026  
**Objetivo:** crear, importar, ordenar, revisar y exportar todos los assets de DENTOPIA desde una herramienta web propia

DENTOPIA Asset Studio será el taller visual del proyecto. Su función no es solamente generar imágenes: debe administrar el ciclo completo de un asset, desde el brief y la referencia hasta la aprobación y la exportación preparada para el juego.

La herramienta se piensa para una producción individual, con **presupuesto objetivo USD 0**, alojamiento estático y procesamiento local en el navegador cuando sea posible. La IA podrá ayudar a producir conceptos y variantes mediante proveedores externos compatibles, pero el Studio no dependerá de una API paga ni debe necesitar una cuenta para organizar y exportar assets.

## 1. Visión del producto

Una sola biblioteca central para todas las familias visuales de DENTOPIA:

- Criaturas jugables.
- Enemigos y jefes.
- NPCs.
- Tilesets y terrenos.
- Edificios y prefabs.
- Objetos y props.
- Efectos visuales.
- Iconos y símbolos de combate.
- UI, botones y marcos.
- Fondos y escenas.
- Spritesheets y animaciones cortas.

Cada asset tendrá un identificador, categoría, referencias, paleta, dimensiones, estado de aprobación, procedencia y archivos exportados.

El principio central:

**Generar o dibujar una vez, validar con las reglas visuales y reutilizar en todo el juego.**

## 2. Qué significa «generar» dentro del Studio

El Studio combina tres vías, sin confundirlas:

### A. Crear dentro de la herramienta
- Lienzo de pixel art con zoom por bloques.
- Dibujo de píxel, líneas, rectángulos, relleno y borrador.
- Capas y transparencia.
- Aplicación manual de paleta.
- Duplicado y edición de variantes.
- Recorte, alineación y composición de spritesheets.
- Edición de mapas de tiles y máscaras de colisión.

### B. Generar con ayuda externa
- Constructor de prompts por tipo de asset.
- Inyección de paleta, silueta, perspectiva y reglas del proyecto.
- Paquete de referencias aprobadas para mantener consistencia.
- Exportación del prompt y de sus referencias para usar en el generador elegido.
- Importación posterior de la imagen generada.
- Registro del proveedor, modelo, fecha, prompt y condiciones de uso.

El flujo base prepara el brief y el prompt para que el usuario genere la imagen fuera e importe el resultado. Además, la primera implementación incorpora una conexión experimental y opcional a Pollinations Free API Classic, sin cuenta ni clave, para generar conceptos con límites estrictos. No se considera una integración estable ni un sustituto de la revisión manual; sus condiciones y restricciones están en [Generación de imágenes experimental — Pollinations Free Classic](33-free-image-generation-pollinations-classic.md).

### C. Preparar y validar assets importados
- Recortar y limpiar transparencias.
- Ajustar dimensiones mediante escalado de vecino más cercano.
- Mostrar transparencia, grilla y fondo de contraste.
- Revisar cantidad de colores y uso de la paleta.
- Detectar dimensiones o formatos no válidos.
- Preparar variantes, atlas y paquetes de exportación.

**No convertir automáticamente una ilustración en pixel art y declararla terminada.** Reducir resolución o cantidad de colores no garantiza pixel art coherente. La limpieza, los grupos de píxeles, la silueta y la aprobación siguen siendo pasos visuales.

## 3. Restricciones de producción

- Presupuesto objetivo: USD 0.
- Aplicación web estática, alojable en GitHub Pages.
- Sin backend obligatorio.
- Sin cuentas ni base de datos remota en el MVP.
- Procesamiento y almacenamiento de proyecto local cuando sea viable.
- Importación y exportación mediante archivos del usuario.
- Evitar servicios pagos como dependencia.
- No guardar claves de API dentro del repositorio ni del código publicado.
- No bloquear el flujo principal cuando no hay conexión a internet.
- Mantener el control humano sobre la aprobación final.

GitHub Pages puede servir la interfaz estática, pero no permite por sí solo escribir directamente en el repositorio del usuario. Por eso el primer flujo exporta un paquete ZIP que después puede incorporarse al repo del juego. Una futura integración con GitHub deberá diseñarse de forma segura y explícita; nunca se debe incrustar un token personal en el frontend público.

## 4. Módulos principales

### 4.1. Project Hub

Vista inicial con:
- Proyectos y paquetes de assets.
- Progreso de producción.
- Assets pendientes de revisión.
- Últimos assets aprobados.
- Avisos de archivos faltantes.
- Acceso rápido a cada familia.

El MVP puede manejar un solo proyecto: DENTOPIA.

### 4.2. Asset Library

Biblioteca central con filtros por:
- Categoría.
- Región o escena.
- Personaje/especie.
- Estado.
- Paleta.
- Tipo de archivo.
- Aprobado / pendiente / rechazado.

Cada elemento muestra una miniatura, nombre, ID y estado. No duplicar un archivo solo porque se utiliza en varias zonas: un asset puede tener varias referencias de uso.

### 4.3. Asset Brief Builder

Formulario breve para describir qué hay que crear. Plantillas por categoría:

**Personaje**
- Nombre y especie.
- Rol.
- Personalidad.
- Silueta.
- Pose.
- Paleta.
- Vista y orientación.
- Escala relativa.
- Referencia maestra.
- Elementos prohibidos o que no deben cambiar.

**Tile o prop**
- Material.
- Uso dentro del mapa.
- Perspectiva.
- Dimensiones o huella lógica.
- Colisión.
- Variantes necesarias.
- Paleta de región.
- Estado visual/interactivo.

**UI o símbolo**
- Función.
- Silueta.
- Tamaño de lectura.
- Estado normal y destacado.
- Contraste requerido.
- Relación con los otros símbolos.

El brief alimenta tanto el generador de prompts como los metadatos del asset.

### 4.4. Prompt Builder

Crea prompts consistentes a partir de:
- Guía visual global de DENTOPIA.
- Guía visual de la región.
- Ficha maestra del personaje o material.
- Tipo de asset.
- Vista y pose deseadas.
- Fondo/transparencia solicitada.
- Restricciones de composición.
- Lista de errores que debe evitar.

Debe ofrecer plantillas para:
- Criatura neutral.
- Pose de ataque.
- NPC.
- Enemigo.
- Tile individual.
- Grupo de tiles coherentes.
- Prop aislado.
- Edificio.
- Icono/UI.
- Efecto.

El prompt debe ser editable. El Studio no debe inventar rasgos incompatibles con la ficha maestra.

### 4.5. Pixel Editor

Editor de píxeles para crear y corregir:
- Lienzo configurable.
- Zoom alto y vista 1:1.
- Rejilla.
- Lápiz, borrador, línea, rectángulo y relleno.
- Cuentagotas.
- Capas simples.
- Transparencia.
- Paleta bloqueada o libre.
- Deshacer/rehacer.
- Duplicar y reflejar.
- Importar una imagen como referencia en una capa aparte.
- Exportar PNG.

La dimensión del lienzo será configurable por tipo de asset. No asumir que todos los personajes, tiles, edificios e iconos deben tener el mismo tamaño.

### 4.6. Sprite & Animation Lab

- Importar imágenes y separar poses.
- Organizar frames en una tira o grilla.
- Reproducir una animación en vista previa.
- Definir orden, duración y frame de referencia.
- Exportar PNG individual y spritesheet.
- Revisar transparencia y alineación entre cuadros.

Para DENTOPIA, el valor por defecto será una animación mínima: una pose neutral, una pose de ataque y una pose de daño opcional. La herramienta permitirá más cuadros, pero no los exigirá.

### 4.7. Tileset & Map Lab

- Crear tiles individuales y agruparlos por familia.
- Previsualizar conexiones entre bordes y esquinas.
- Componer mapas con la grilla lógica de cada escena.
- Definir terreno, obstáculos, decoración, interactivos y primer plano.
- Pintar y editar máscaras de colisión.
- Colocar puntos de aparición, salidas y objetos.
- Probar estados como portón abierto/cerrado o molino quieto/activo.
- Exportar mapa, atlas y metadatos.

La grilla 24×14 de las Tierras de Trigo será un preset de blockout, no una dimensión universal del Studio ni una resolución de píxeles.

### 4.8. Palette Manager

- Crear paletas maestras y regionales.
- Guardar colores con nombre, HEX y función.
- Asignar una paleta a un asset o escena.
- Cambiar una entrada y revisar qué assets usan ese color.
- Comparar el asset con la paleta aprobada.
- Permitir excepciones registradas para criaturas, jefes o efectos especiales.

La paleta regional de Tierras de Trigo comienza con la propuesta del [documento 30](30-wheatlands-visual-style-guide.md).

### 4.9. Quality & Approval

Checklist configurable:
- Dimensiones correctas.
- Transparencia válida.
- Paleta y contraste.
- Perspectiva y luz coherentes.
- Silueta reconocible a tamaño real.
- Alineación y punto de apoyo.
- Colisión coherente con el sprite.
- Consistencia con referencia maestra.
- Procedencia y licencia registradas.

Estados:
1. **Brief:** asset solicitado, todavía sin arte.
2. **Concept:** referencia o primera generación.
3. **Revision:** requiere correcciones.
4. **Approved:** listo para exportar.
5. **Archived:** reemplazado o descartado, pero conservado.

Solo los assets Approved aparecen en el paquete de exportación de producción por defecto.

### 4.10. Export Manager

El Studio exporta:
- PNG con transparencia.
- Spritesheets.
- Mapas de tiles.
- Máscaras de colisión.
- JSON de metadatos.
- Archivo de paletas.
- Registro de procedencia y licencias.
- Índice de assets y sus identificadores.

El usuario selecciona una estructura de exportación compatible con el repositorio del juego. Se genera un ZIP descargable con carpetas y nombres estables.

## 5. Flujo principal de trabajo

1. Crear un asset brief.
2. Seleccionar categoría, región y paleta.
3. Construir el prompt y reunir referencias.
4. Crear el recurso dentro del Studio o generarlo externamente.
5. Importarlo al proyecto.
6. Corregir transparencias, píxeles, colores y encuadre.
7. Revisar la consistencia con la referencia aprobada.
8. Aprobar o devolver a revisión.
9. Asociar el asset con un mapa, personaje o escena.
10. Exportar el paquete listo para incorporar al juego.

Un asset no se considera terminado solo porque una IA generó una imagen. Debe pasar por validación y quedar registrado.

## 6. Modelo de datos mínimo

Cada asset debe tener un manifiesto similar a:

```json
{
  "id": "wheatlands-mill-blades-still",
  "name": "Aspas del molino — quietas",
  "category": "world-prop",
  "region": "wheatlands",
  "status": "approved",
  "format": "png",
  "dimensions": { "width": null, "height": null },
  "palette": "wheatlands-v01",
  "pivot": "bottom-center",
  "collision": null,
  "variants": ["turn-a", "turn-b"],
  "source": {
    "kind": "created-or-imported",
    "tool": null,
    "prompt": null,
    "license": "to-be-recorded"
  },
  "used_in": ["mill-alto"],
  "version": 1
}
```

Los campos de dimensiones quedan vacíos hasta que la escala final se defina. El ejemplo ilustra la estructura de metadatos, no un asset ya existente.

## 7. Organización de exportación propuesta

```text
dentopia-assets/
  manifest/
    asset-index.json
    palettes/
      global.json
      wheatlands-v01.json
  characters/
    playable/
      spaghetti/
      ravioli/
      fusilli/
    npcs/
      bruno-trigal/
  enemies/
    tomato-soldier/
    cheese-slug/
    pepper-goblin/
    king-meatball/
  world/
    regions/
      wheatlands/
        terrain/
        paths/
        crops/
        fences/
        vegetation/
        props/
        buildings/
        interactables/
        maps/
  combat/
    symbols/
    effects/
    backgrounds/
  ui/
    icons/
    frames/
    buttons/
  sources/
    references/
    licenses/
```

El Studio debe permitir cambiar la carpeta raíz y las categorías sin alterar los IDs de los assets.

## 8. MVP del DENTOPIA Asset Studio

**No construir todas las funciones desde la primera versión.** El MVP debe resolver el circuito de producción real de una persona.

### MVP 0.1 — Biblioteca y producción básica
1. Proyecto local y Asset Library.
2. Asset Brief Builder.
3. Palette Manager.
4. Prompt Builder con plantillas para criaturas, tiles y props.
5. Importación de PNG.
6. Pixel Editor básico para correcciones.
7. Vista previa de sprites y spritesheets.
8. Estados de revisión y aprobación.
9. Exportación ZIP con PNG, JSON y créditos.
10. Generación experimental de conceptos con Pollinations Free API Classic, guardados en estado Concept y sin aprobación automática.

### MVP 0.1.1 — Character Workshop
- Biblia visual de personajes separada de la biblioteca de imágenes.
- Referencia maestra por personaje y reglas de identidad.
- Control de consistencia y aprobación con referencia aprobada.
- Cuatro poses estáticas iniciales: neutral, ataque, daño y victoria.
- Briefs de pose vinculados al ID del personaje.
- Hoja visual y Character Pack exportables.
- Backup compatible con la estructura previa del Studio.

### MVP 0.2 — Escenarios
- Editor de tileset.
- Compositor de mapas.
- Colisiones y capas.
- Prefabs y variantes.
- Exportación del mapa con sus metadatos.

### MVP 0.3 — Animación y generación asistida
- Timeline simple de pocos frames.
- Generación de spritesheets a partir de cuadros aprobados.
- Adaptadores opcionales para proveedores de generación compatibles con presupuesto cero.
- Comparación de variantes y referencias.
- Herramientas extra de consistencia y detección de problemas.

Los números de versión describen el orden propuesto, no fechas de entrega.

## 9. Arquitectura recomendada

**Recomendación inicial:** aplicación web estática con Vite, TypeScript y React, alojada en GitHub Pages. Utilizar Canvas 2D para el pixel editor y almacenamiento local del navegador (IndexedDB) para proyectos y miniaturas.

Principios:
- El núcleo debe funcionar sin servicios externos.
- El proyecto puede exportarse y volver a importarse como paquete.
- Los archivos originales se conservan separados de las versiones editadas.
- Los metadatos se guardan como JSON legible.
- Las operaciones destructivas requieren duplicar o crear una nueva versión.
- No depender de una base de datos remota para abrir el Studio.
- No publicar claves secretas ni tokens de GitHub en el frontend.

La estructura final del proyecto se decidirá al iniciar su repositorio. El Studio será independiente del motor del juego: debe exportar PNG y datos que pueda adaptar el runtime elegido.

## 10. Integración de IA: reglas importantes

Las APIs gratuitas cambian sus límites, condiciones y disponibilidad. Por eso:
- No elegir un proveedor como dependencia central sin probar su acceso actual.
- Mantener proveedores detrás de adaptadores independientes.
- La primera versión puede preparar prompts y aceptar imágenes importadas sin integrar APIs.
- No pedir ni guardar claves dentro de la aplicación pública.
- Nunca prometer generación ilimitada o gratuita si el proveedor tiene límites.
- Registrar qué herramienta produjo cada imagen y qué licencia/condiciones aplican.
- No utilizar una imagen externa como arte final sin revisión y permiso de uso comercial compatible con el proyecto.

El Studio debe seguir funcionando aunque todos los proveedores externos desaparezcan.

## 11. Navegación de la interfaz

Propuesta de secciones principales:

- **Home:** estado del proyecto y tareas pendientes.
- **Library:** todos los assets.
- **Create:** brief y prompt.
- **Pixel Editor:** dibujo y corrección.
- **Sprites:** poses y animaciones.
- **Tilesets:** terrenos, piezas y mapas.
- **Palettes:** colores.
- **Review:** control de calidad y aprobación.
- **Export:** paquetes listos para el juego.

La interfaz debe ser compacta, visual y de uso directo. Evitar paneles explicativos permanentes y formularios enormes. Los datos avanzados aparecen en un inspector contextual.

## 12. Qué queda fuera del primer Studio

- Generación ilimitada de imágenes desde un modelo integrado.
- Entrenamiento de modelos propios.
- Hosting de modelos de IA.
- Backend y cuentas de usuario.
- Colaboración en tiempo real.
- Marketplace de assets.
- Editor de animación avanzado.
- Rigging 2D.
- Motor de juego completo.
- Publicación automática de assets al repositorio mediante token embebido.

## 13. Primer proyecto de prueba

La primera colección que se producirá con el Studio será el paquete de las Tierras de Trigo:

1. Pasto y tierra.
2. Caminos y bordes.
3. Trigo y cercos.
4. Árboles y props.
5. Molino y granero.
6. Carteles y mojón.
7. Portones cerrado/abierto.
8. Aspas quietas/activas.
9. Una hoja maestra de Bruno Trigal.
10. Una hoja maestra de Babosa de Queso.

Esto permite probar terreno, props, arquitectura, estados, personajes y enemigos sin intentar producir todo el juego de una vez.

## 14. Criterios de éxito

El Studio demuestra su valor cuando:
- Se puede crear un brief y localizar el asset desde una biblioteca.
- Los prompts reutilizan la guía visual y la paleta correctas.
- Las imágenes importadas pueden corregirse a nivel de píxel.
- Se pueden comparar variantes junto a una referencia.
- El estado de aprobación es visible y verificable.
- Los tiles pueden componerse en un mapa.
- Los assets pueden exportarse con nombres y metadatos consistentes.
- No se necesita backend ni una API paga para usar las funciones principales.
- El mismo flujo sirve para criaturas, NPCs, enemigos, edificios, tiles, props y UI.

## 15. Relación con otros documentos

- [Dirección artística](07-art-direction.md)
- [Pipeline de producción de arte](13-art-production-pipeline.md)
- [Guía visual — Tierras de Trigo](30-wheatlands-visual-style-guide.md)
- [Tileset modular — Tierras de Trigo](29-wheatlands-modular-tileset.md)
- [Planos de pantalla — Tierras de Trigo](28-wheatlands-screen-layouts.md)
- [Primera región explorable](27-first-playable-region-wheatlands.md)
- [Arquitectura técnica](12-technical-design.md)
- [Implementación MVP 0.1](32-asset-studio-implementation-mvp-0.1.md)
- [Character Workshop — Biblia visual y producción](34-character-workshop-production.md)


La primera implementación funcional, su ubicación en el repositorio, funciones verificadas y limitaciones actuales están registradas en [Implementación MVP 0.1](32-asset-studio-implementation-mvp-0.1.md).
